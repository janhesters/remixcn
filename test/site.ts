// What the site's end-to-end tests share: the static build, served as GitHub
// Pages serves it, a page opened on it, and the helpers both test files use.
// The tests live in several files, such as test/site.test.e2e.ts,
// test/site-content.test.e2e.ts and test/site-home.test.e2e.ts, so the e2e
// lane runs them side by side.

import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { beforeAll } from 'remix/test'
import type { TestContext } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { buildSite } from '../apps/docs/build.ts'
import { createStaticSite } from '../apps/docs/preview.ts'
import type { Hold } from './held-entry.ts'
import { registeredAt } from './phases.ts'
import { departure } from './site-requests.ts'
import { siteBuild } from './site-run.ts'
import { createStepLog } from './timed-steps.ts'

let site = ''

let built: Promise<void> | undefined

/**
 * Builds the static site once before the file's first test. Every test reads
 * that build, so a module the build left out or named wrong fails here as it
 * would on GitHub Pages. The runner copies a file's top-level hooks into each
 * of its describe blocks, so a build in a plain beforeAll ran once per block,
 * up to eight times for one file, which kept WebKit's e2e step past its limit
 * on a slow CI runner (#168). The files of one test run share one build in the
 * run's folder, which test/setup.ts names (#219); a file run without it builds
 * its own and removes it when its process exits. The build gets five minutes,
 * and a file that waits for another's build waits as long: it shares the
 * runner's four cores with the lane's other files, and there a build missed a
 * one-minute deadline (#193), and a build of 72 seconds on a busy machine kept
 * a waiting file past two minutes (#219). A build that took about two minutes
 * in WebKit's e2e shard 2/3 took over three on a runner that ran every file of
 * that shard 1.6 times slower (#214). Each file logs how long it built or
 * waited for the build as `[site-setup]` lines, since the runner's file times
 * leave out its hooks (#366), each naming the file that calls it, so the
 * log shows which file built the site and which waited (#371).
 */
export function useSiteBuild() {
  let file = registeredAt(new Error().stack).replace(/:\d+$/, '')
  beforeAll(() => (built ??= prepareSite(file)), { timeout: 300_000 })
}

async function prepareSite(file: string) {
  site = await siteBuild(buildSite, undefined, createStepLog('site-setup', { file }))
}

type Clipboard = 'resolve' | 'reject'

interface OpenOptions {
  width?: number
  /** The window's height, in CSS pixels: 800 unless given. */
  height?: number
  javaScript?: boolean
  /** A context with a touch screen, so taps are touch input. */
  touch?: boolean
  clipboard?: Clipboard
  colorScheme?: 'light' | 'dark'
  reducedMotion?: 'reduce' | 'no-preference'
  /** A glob of the scripts that never load. The page then isn't waited on to hydrate. */
  block?: string
  /** Holds the page's entry module, and with it hydration, until its release(). The page is read once it commits. */
  hold?: Hold
  /**
   * The glob of the requests `hold` holds in place of the entry module, such as a frame's page, from the
   * first load on. A held frame holds the load event too, so the page is read once it commits as well.
   */
  holdPattern?: string
  /**
   * Gets the URL of every font file the page and its frames ask for, from the first load on. Routing
   * them turns off the browser's cache, so each load asks again, as no engine's own records promise:
   * Firefox fires no request event for a file its cache answers, and WebKit's resource timing can
   * list none for a face that loaded (#381).
   */
  fonts?: string[]
  /**
   * The paths of the pages that load as an empty document, such as the gallery's previews in a test of
   * the page around them: a same-origin frame runs on the page's main thread, and a block that
   * hydrates there can hold the page past an action's timeout (#542).
   */
  empty?: string[]
  /** Runs before the page's first navigation, such as to add an init script every document runs first. */
  before?: (page: Page) => Promise<unknown>
  /** Wraps the static site handler so tests can observe or gate real HTTP requests without disabling browser HTTP cache. */
  intercept?: (request: Request, next: (request: Request) => Promise<Response>) => Promise<Response>
  /** Needs the browser's HTTP cache. WebKit's private contexts have none, so there the page opens in a profile of its own on disk. */
  httpCache?: boolean
}

export async function open(
  t: TestContext,
  path: string,
  {
    width = 1280,
    height = 800,
    javaScript = true,
    touch = false,
    clipboard = 'resolve',
    colorScheme = 'light',
    reducedMotion = 'reduce',
    block,
    hold,
    holdPattern = '**/entry.ts*',
    fonts,
    empty,
    before,
    intercept,
    httpCache = false,
  }: OpenOptions = {},
) {
  let staticHandler = createStaticSite(site)
  let server = await createTestServer(
    intercept ? (request) => intercept(request, (req) => Promise.resolve(staticHandler(req))) : staticHandler,
  )
  // The runner runs cleanups in the order they were added, and t.serve() adds the
  // close of its page and server. So the context a test opens beside that page
  // closes first: a connection it keeps open would hold the server's close (#93).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  if (!javaScript || touch) {
    let context = await page
      .context()
      .browser()!
      .newContext({ javaScriptEnabled: javaScript, hasTouch: touch, baseURL: server.baseUrl })
    contexts.push(context)
    page = await context.newPage()
  }
  let engine = page.context().browser()!.browserType()
  if (httpCache && engine.name() === 'webkit') {
    let profile = mkdtempSync(join(tmpdir(), 'remixcn-profile-'))
    let context = await engine.launchPersistentContext(profile, { baseURL: server.baseUrl })
    contexts.push(context)
    context.on('close', () => rmSync(profile, { recursive: true, force: true }))
    page = context.pages()[0] ?? (await context.newPage())
  }
  await page.setViewportSize({ width, height })
  await page.emulateMedia({ colorScheme, reducedMotion })

  if (block) await page.route(block, (route) => route.abort())
  if (empty) {
    await page.route(
      (url) => empty.includes(url.pathname),
      (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Empty</title>' }),
    )
  }
  if (hold) await hold.attach(page, holdPattern)
  if (fonts) {
    await page.route(/\.(woff2?|ttf|otf)(\?|$)/, (route) => {
      fonts.push(route.request().url())
      return route.continue()
    })
  }

  // Requests that fail and errors the page throws, apart from a 404 page itself.
  let problems: string[] = []
  page.on('response', (response) => {
    if (response.status() >= 400 && response.request().resourceType() !== 'document') {
      problems.push(`${response.status()} ${response.url()}`)
    }
  })
  page.on('pageerror', (error) => problems.push(error.message))

  await page.addInitScript((answer) => {
    let writes: string[] = []
    Object.assign(window, { clipboardWrites: writes })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        async writeText(text: string) {
          writes.push(text)
          if (answer === 'reject') throw new DOMException('Write permission denied.', 'NotAllowedError')
        },
        // A clipboard item's text may still be loading, as Copy Page's is: the write waits for it.
        async write(items: ClipboardItem[]) {
          let text = await (await items[0]!.getType('text/plain')).text()
          writes.push(text)
          if (answer === 'reject') throw new DOMException('Write permission denied.', 'NotAllowedError')
        },
      },
    })
  }, clipboard)

  // Every request to leave the site, such as an example's form or link going to its app's route: another
  // origin, another method than GET or HEAD, or a path the build holds no file for, also when the site is at the root.
  let departures: string[] = []
  let served = {
    origin: new URL(server.baseUrl).origin,
    basePath: href(),
    holds: (file: string) => existsSync(join(site, file)),
  }
  page.on('request', (request) => {
    let left = departure({ method: request.method(), url: request.url() }, served)
    if (left) departures.push(left)
  })

  await before?.(page)

  // A held entry module also holds the load event.
  if (hold) await page.goto(path, { waitUntil: 'commit' })
  else if (javaScript && !block) await visit(page, path)
  else await page.goto(path)
  return { page, problems, departures }
}

export type Page = Awaited<ReturnType<typeof open>>['page']

/**
 * Opens a page and waits until it hydrated every client entry, then for its load event, so every
 * asset it asks for has answered before a test reads its problems. A component page hydrates each
 * of its examples, and Chart's twelve took over the 5s action timeout in WebKit on a slow CI runner
 * (https://github.com/janhesters/remixcn/actions/runs/46799276283). Firefox holds the load event
 * until the entry's app.ready() settles, so the wait starts from the page's DOM.
 */
export async function visit(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  await hydrated(page)
}

/** Waits until the page in the window hydrated every client entry, then for its load event. */
export async function hydrated(page: Page) {
  await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await page.waitForLoadState('load')
}

/** The page's own heading, which comes before any heading an example renders, as Typography's do. */
export function heading(page: Page) {
  return page.getByRole('heading', { level: 1 }).first()
}

export function example(page: Page, name: string) {
  return page.locator(`[data-docs-example="${name}"]`)
}

export function exampleStatus(page: Page, name: string) {
  return example(page, name).locator('[data-docs-example-status]')
}

/** An example's View Code toggle, which opens and closes its source. */
export function viewCodeToggle(page: Page, name: string) {
  return example(page, name).locator('summary[data-docs-code-toggle]')
}

/** Opens an example's source with View Code, and waits until it shows. */
export async function viewCode(page: Page, name: string) {
  await viewCodeToggle(page, name).click()
  await example(page, name).locator('[data-docs-source]').waitFor()
}

export async function waitForText(locator: ReturnType<Page['locator']>, text: string | RegExp) {
  await locator.filter({ hasText: text }).first().waitFor()
}

/** The one live region where every Code Block copy button on the page says what it copied. */
export function codeCopyStatus(page: Page) {
  return page.getByRole('status').and(page.locator('[data-slot="copy-status"]'))
}

export const button = href('docs/components/button/')
export const home = href()

/**
 * Waits until focus has left every dialog. The search shortcut ignores keys
 * from inside a dialog, and a dialog that just closed, such as the search after
 * a chosen result, gives focus back late in WebKit on a busy runner, so a key
 * pressed before that is lost.
 */
export async function focusLeftDialogs(page: Page) {
  await page.waitForFunction(() => !document.activeElement?.closest('dialog, [role="dialog"]'), null, {
    timeout: 5_000,
  })
}

/**
 * Waits until the search dialog shows and its enabled field took focus on its
 * own, where typed keys go. The dialog focuses the field on its first frame,
 * which comes late on a busy machine; a key pressed before it lands on the
 * list, and the dialog then leaves focus where the user put it.
 */
export async function searchReady(page: Page) {
  let search = page.getByRole('dialog', { name: 'Search the docs' })
  await search.waitFor()
  let field = await search.getByRole('combobox').elementHandle()
  await page.waitForFunction(
    (input) => input instanceof HTMLInputElement && !input.disabled && input === document.activeElement,
    field,
    { timeout: 5_000 },
  )
  return search
}

/**
 * Clicks the middle of an element with the real mouse, as a reader would,
 * whatever covers it or keeps it from events. It clicks where the element
 * rests: a typed space scrolls the page, and Firefox scrolls smoothly, so a
 * place read during that scroll would click whatever passes there next.
 */
export async function clickWithMouse(page: Page, locator: ReturnType<Page['locator']>) {
  let { x, y } = await restingCenter(page, locator)
  await page.mouse.click(x, y)
}

/**
 * Where the middle of an element rests in the window. Each read follows a
 * scroll into view, which waits until the element holds still for two
 * animation frames, and brings it back when a scroll carried it out of the
 * window. A smooth scroll can pause for a frame or two on its way, so the
 * middle counts as resting once it stays in one place inside the window for
 * 150ms. Fails when it doesn't within five seconds, which bound the scrolls
 * and reads too, since a page without JavaScript has no action timeout.
 */
async function restingCenter(page: Page, locator: ReturnType<Page['locator']>, { rest = 150, timeout = 5_000 } = {}) {
  let deadline = Date.now() + timeout
  let { width, height } = page.viewportSize()!
  let places: string[] = []
  let resting: { x: number; y: number; since: number } | undefined

  let left = () => Math.max(1, deadline - Date.now())

  while (Date.now() < deadline) {
    let box: Awaited<ReturnType<typeof locator.boundingBox>>
    try {
      await locator.scrollIntoViewIfNeeded({ timeout: left() })
      box = await locator.boundingBox({ timeout: left() })
    } catch (error) {
      if (error instanceof Error && error.name === 'TimeoutError') break
      throw error
    }
    let now = Date.now()
    if (now >= deadline) break
    assert.ok(box, 'the element shows')
    let x = box.x + box.width / 2
    let y = box.y + box.height / 2
    places.push(`(${Math.round(x)}, ${Math.round(y)})`)

    let inWindow = x >= 0 && x < width && y >= 0 && y < height
    if (!inWindow) resting = undefined
    else if (resting?.x !== x || resting.y !== y) resting = { x, y, since: now }
    else if (now - resting.since >= rest) return { x, y }
  }

  assert.fail(
    `${locator} didn't come to rest in the window within ${timeout}ms; its middle was last at ${places.slice(-5).join(', then ') || 'no place'}`,
  )
}

/**
 * Clicks an example's submit button and link with the mouse, then opens
 * another page from the navigation. A form or link that got through would
 * have left the site before that page opened.
 */
export async function assertExamplesStayStill(page: Page, departures: string[]) {
  let form = example(page, 'ButtonForm')
  await clickWithMouse(page, form.getByRole('button', { name: 'Send reminder' }))
  await clickWithMouse(page, form.getByRole('button', { name: 'Save draft' }))
  await clickWithMouse(page, example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }))

  await page
    .locator('#docs-navigation')
    .getByRole('list', { name: 'Sections' })
    .getByRole('link', { name: 'CLI' })
    .click()
  await waitForText(heading(page), 'CLI')
  assert.equal(new URL(page.url()).pathname, href('docs/cli/'))
  assert.deepEqual(departures, [])
}

export function themeButton(page: Page, next: 'light' | 'dark') {
  return page.locator('[data-docs-header]').getByRole('button', { name: `Switch to ${next} theme` })
}

export function isFocused(locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => element === document.activeElement)
}
