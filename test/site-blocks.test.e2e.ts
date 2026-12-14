// The Blocks gallery on the static build, as GitHub Pages serves it: the
// header's way in, the hero and the categories' links, each gallery page and
// the old Dashboard page opened directly, each block's preview page opened
// directly, the toolbar's views, widths, new tab, reload and add command by
// pointer and keyboard, the frame's theme, and the pages on a phone and
// without JavaScript. test/site.ts holds the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { allBlocks, blockCategories, featuredBlocks } from '../apps/docs/app/blocks.ts'
import { href } from '../apps/docs/app/site.ts'
import { createHold } from './held-entry.ts'
import { reportMetric } from './metrics.ts'
import { heading, home, isFocused, open, themeButton, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const sidebar = href('blocks/sidebar/')
const login = href('blocks/login/')
const signup = href('blocks/signup/')
const dashboard = href('blocks/dashboard/')
const namesIn = (category: string) =>
  blockCategories.find((entry) => entry.name === category)!.blocks.map((block) => block.name)

function block(page: Page, name: string) {
  return page.locator(`[data-docs-block="${name}"]`)
}

/**
 * Checks that the entry shows a pane for each file, in order, titled with its install path, and
 * that each pane's source shows and holds the file's code, so a reader gets the code, not only its
 * name (https://github.com/janhesters/remixcn/pull/1013#pullrequestreview-6264417332).
 */
async function assertFilesShown(
  entry: ReturnType<typeof block>,
  files: ReadonlyArray<{ installsTo: string; code: string }>,
) {
  let titles = entry.locator('[data-docs-block-file] [data-slot="code-block-title"]')
  assert.deepEqual(
    (await titles.allTextContents()).map((title) => title.trim()),
    files.map((file) => file.installsTo),
  )
  for (let [index, file] of files.entries()) {
    let pane = entry.locator(`[data-docs-block-file="${index}"]`)
    let source = pane.locator('[data-slot="code-block-code"]')
    assert.ok(await pane.locator('[data-slot="code-block-title"]').isVisible(), `${file.installsTo} shows`)
    assert.ok(await source.isVisible(), `${file.installsTo}'s source shows`)
    assert.equal(await source.textContent(), file.code, `${file.installsTo}'s source holds its code`)
  }
}

/** The names of the blocks a gallery page shows, in its order. */
function shownBlocks(page: Page) {
  return page.locator('[data-docs-block]').evaluateAll((all) => all.map((node) => node.getAttribute('data-docs-block')))
}

/** The width of a block's frame, in CSS pixels. */
function frameWidth(page: Page, name: string) {
  return block(page, name)
    .locator('iframe')
    .evaluate((frame) => frame.getBoundingClientRect().width)
}

/** Copies a block's add command with its toolbar button, and returns what the clipboard got. */
async function copyCommand(page: Page, name: string) {
  await block(page, name)
    .getByRole('button', { name: `Copy npx shadcn add @remixcn/${name}` })
    .click()
  await block(page, name).getByRole('status').getByText(`Copied npx shadcn@latest add @remixcn/${name}`).waitFor()
  return page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
}

/**
 * The block's frame, in the window, once its page hydrated, loaded and ran two
 * animation frame callbacks. A click waits for its target to hold still for two
 * of the frame's animation frames within the 5s action timeout, and in WebKit on
 * a busy CI runner the first click into the frame ran out of it
 * (https://github.com/janhesters/remixcn/actions/runs/46868940047/job/143417835745).
 * The frame shares the page's main thread there, so a click on the page's own
 * links while the Dashboard's frame hydrated ran out of it too, after WebKit got
 * the click (https://github.com/janhesters/remixcn/actions/runs/47114054141/job/144280374999).
 * Scrolling the frame into view waits for it to hold still the same way, and in
 * a busier WebKit shard the first scroll ran out of the 5s action timeout before
 * the frame loaded (https://github.com/janhesters/remixcn/actions/runs/47175069143/job/144498909220).
 * So the scrolls, the frame's load and two of its own animation frames come
 * first, with their own limits, and a frame that never draws fails here, saying so. The count rises
 * inside requestAnimationFrame callbacks, and the wait polls on a timer, since a
 * predicate that is true at once returns before any frame draws
 * (https://github.com/janhesters/remixcn/pull/209#pullrequestreview-6150135084).
 */
async function frameOf(page: Page, name: string) {
  let element = block(page, name).locator('iframe')
  await element.scrollIntoViewIfNeeded({ timeout: 30_000 })
  let frame = element.contentFrame()
  await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  let document = await (await element.elementHandle())!.contentFrame()
  assert.ok(document, `${name}'s frame has a document`)
  await document.waitForLoadState('load')
  await element.scrollIntoViewIfNeeded({ timeout: 30_000 })
  await framesDrawn(element, name)
  return { element, frame }
}

/**
 * Waits, at most 30s, for Dashboard 01's frame to hydrate. In WebKit its hydration holds the gallery's main
 * thread too, for 2.1 to 2.9s alone and 4.2 to 7.8s at a shard's load, so a read of the gallery meanwhile ran
 * out of its 5s action timeout (https://github.com/janhesters/remixcn/issues/1086).
 */
function dashboardHydrated(page: Page) {
  return block(page, 'dashboard-01')
    .locator('iframe')
    .contentFrame()
    .locator('html[data-ready]')
    .waitFor({ state: 'attached', timeout: 30_000 })
}

/** Waits, at most `timeout` ms, for a block's frame to run two animation frame callbacks, as `frameOf` explains. */
async function framesDrawn(element: ReturnType<Page['locator']>, name: string, timeout = 30_000) {
  let document = await (await element.elementHandle())!.contentFrame()
  assert.ok(document, `${name}'s frame has a document`)
  await document.evaluate(() => {
    let drawn = window as unknown as { framesDrawn: number }
    drawn.framesDrawn = 0
    requestAnimationFrame(() => {
      drawn.framesDrawn++
      requestAnimationFrame(() => drawn.framesDrawn++)
    })
  })
  await document.waitForFunction(() => (window as unknown as { framesDrawn: number }).framesDrawn >= 2, undefined, {
    polling: 50,
    timeout,
  })
}

/** What a gallery focus test watches: the block holding focus, and the later block whose frame loads. */
interface Watched {
  focused: string
  later?: string
  /** Whether the test saw the later block's preview requested. */
  requested?: () => boolean
}

/**
 * What a gallery focus test found, for a failure message: the focused element, the window's scroll,
 * whether the page hydrated, whether the test saw the later preview requested, and for the focused
 * block whether its viewer hydrated, whether the test still holds the late-script fallback, and which
 * controls and fallback content show. For the later block, whether its frame hydrated, loaded, opened
 * its popover, drew its frames and shows. So a run tells a setup that wasn't ready from a reader who
 * lost focus.
 */
async function galleryState(page: Page, { focused, later, requested }: Watched) {
  let shown = await page.evaluate(
    ([focusedName, laterName]) => {
      let visible = (element: Element | null | undefined) =>
        element ? element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden' : 'absent'
      let entry = document.querySelector(`[data-docs-block="${focusedName}"]`)
      let part = (name: string) => visible(entry?.querySelector(`[data-docs-block-${name}]`))
      let { heldFallback } = window as unknown as { heldFallback?: CSSStyleSheet }
      let state: Record<string, unknown> = {
        focus: document.activeElement?.outerHTML.slice(0, 80) ?? 'nothing',
        scrollY: Math.round(window.scrollY),
        hydrated: document.documentElement.hasAttribute('data-ready'),
        [focusedName]: {
          hydrated: Boolean(entry?.querySelector('[data-docs-block-viewer][data-docs-ready]')),
          fallbackHeld: heldFallback ? document.adoptedStyleSheets.includes(heldFallback) : false,
          shows: { views: part('views'), widths: part('widths'), open: part('open'), command: part('command') },
          codeShows: part('code'),
        },
      }
      if (laterName) {
        let frame = document.querySelector<HTMLIFrameElement>(`[data-docs-block="${laterName}"] iframe`)
        let inner = frame?.contentDocument
        let rect = frame?.getBoundingClientRect()
        state[laterName] = {
          hydrated: Boolean(inner?.documentElement.hasAttribute('data-ready')),
          readyState: inner?.readyState ?? 'no document',
          popoverOpen: Boolean(inner?.querySelector('[aria-label="Page actions"]:popover-open')),
          framesDrawn: (frame?.contentWindow as unknown as { framesDrawn?: number } | null)?.framesDrawn ?? 0,
          inView: rect ? rect.top < window.innerHeight && rect.bottom > 0 : false,
        }
      }
      return state
    },
    [focused, later] as const,
  )
  return JSON.stringify(requested ? { requested: requested(), ...shown } : shown)
}

/** Reads the gallery's state for a failure message, and says so when the page can't answer. */
function stateOf(page: Page, watched: Watched) {
  return galleryState(page, watched).catch((reason: unknown) => `state unreadable: ${String(reason)}`)
}

/** Fails with what was expected and the gallery's state, read only once the check fails. */
async function check(passed: boolean, what: string, page: Page, watched: Watched) {
  if (!passed) assert.fail(`${what}: ${await stateOf(page, watched)}`)
}

/**
 * Fails, with the gallery's state, unless the target holds focus. It reads the target at once, so a
 * target that's missing fails here, saying so, rather than holding the locator until its timeout.
 */
async function checkFocus(target: ReturnType<Page['locator']>, what: string, page: Page, watched: Watched) {
  let found = await target.evaluateAll((nodes) => nodes.map((node) => node === document.activeElement))
  let problem = found.length === 0 ? 'the target is missing' : found.length > 1 ? `${found.length} targets match` : ''
  await check(found.length === 1 && found[0]!, problem ? `${what} (${problem})` : what, page, watched)
}

/** Fails, with the expected and observed offsets and the gallery's state, unless the gallery is within 2px of `expected`. */
async function checkPlace(observed: number, expected: number, what: string, page: Page, watched: Watched) {
  await check(
    Math.abs(observed - expected) <= 2,
    `${what}: expected ${expected}px, within 2px, observed ${observed}px`,
    page,
    watched,
  )
}

/** Awaits a bounded wait, and once it fails, says what it waited for and the gallery's state then. */
async function explained<T>(wait: Promise<T>, what: string, page: Page, watched: Watched) {
  try {
    return await wait
  } catch (error) {
    throw new Error(`${what}: ${await stateOf(page, watched)}`, { cause: error })
  }
}

/**
 * Holds the gallery's late-script fallback from the start of every document the page opens, until
 * `runFallback`. The fallback is a CSS animation in docs.css that hides a waiting viewer's controls
 * and shows its source two seconds after the page shows, so on a slow runner it ran before a test
 * read the state before it, or reached its Tab step
 * (https://github.com/janhesters/remixcn/pull/607#pullrequestreview-6206006038). Held, its two
 * seconds start when the test says.
 */
function holdFallback(page: Page) {
  return page.addInitScript(() => {
    let sheet = new CSSStyleSheet()
    sheet.replaceSync(`
      [data-docs-block-viewer] :is(
        [data-docs-block-views], [data-docs-block-separator], [data-docs-block-widths],
        [data-docs-block-reload], [data-docs-block-copy]
      ),
      [data-docs-block] > :is([data-docs-block-command], [data-docs-block-code]) {
        animation-play-state: paused !important;
      }
    `)
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
    Object.assign(window, { heldFallback: sheet })
  })
}

/** Lets the held fallback run its two seconds. */
function runFallback(page: Page) {
  return page.evaluate(() => {
    let { heldFallback } = window as unknown as { heldFallback?: CSSStyleSheet }
    if (!heldFallback) throw new Error('The fallback was never held')
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== heldFallback)
  })
}

describe('the Blocks gallery', () => {
  it('opens from the header on Featured, with the hero, the categories and no docs sidebar or Copy Page', async (t) => {
    let { page, problems } = await open(t, home)

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Blocks' }).click()
    await page.waitForURL(`**${href('blocks/')}`)
    let hero = page.getByRole('region', { name: 'Building Blocks for the Web' })
    await hero.waitFor()
    await dashboardHydrated(page)
    assert.equal(await heading(page).innerText(), 'Building Blocks for the Web')
    assert.equal(await hero.getByRole('link', { name: 'Browse Blocks' }).getAttribute('href'), '#blocks')
    assert.equal(
      await hero.getByRole('link', { name: 'View Components' }).getAttribute('href'),
      href('docs/components/'),
    )
    let categories = page.getByRole('navigation', { name: 'Block categories' })
    assert.deepEqual(await categories.getByRole('link').allInnerTexts(), ['Featured', 'Sidebar', 'Login', 'Signup'])
    assert.equal(await categories.getByRole('link', { name: 'Featured' }).getAttribute('aria-current'), 'page')
    assert.deepEqual(
      await shownBlocks(page),
      featuredBlocks.map((entry) => entry.name),
    )
    assert.equal(await page.getByRole('link', { name: 'Browse all blocks' }).getAttribute('href'), sidebar)
    assert.equal(await page.getByRole('link', { name: 'Browse more blocks' }).getAttribute('href'), sidebar)
    assert.equal(await page.locator('[data-docs-sidebar]').isVisible(), false)
    assert.equal(await page.locator('[data-docs-copy-page]').count(), 0)

    // The viewers start first too: a loaded WebKit runner draws no frame meanwhile.
    await page
      .locator('[data-docs-block-viewer][data-docs-ready]')
      .nth(featuredBlocks.length - 1)
      .waitFor({ state: 'attached', timeout: 30_000 })
    await hero.getByRole('link', { name: 'Browse Blocks' }).click()
    await page.waitForFunction(() => {
      let top = document.getElementById('blocks')!.getBoundingClientRect().top
      return top >= 0 && top < 200
    })

    for (let [name, path] of [
      ['Sidebar', sidebar],
      ['Login', login],
      ['Signup', signup],
    ] as const) {
      await categories.getByRole('link', { name }).click()
      await page.waitForURL(`**${path}`)
      await categories.getByRole('link', { name }).and(page.locator('[aria-current="page"]')).waitFor()
      assert.equal(await heading(page).innerText(), 'Building Blocks for the Web')
      assert.deepEqual(await shownBlocks(page), namesIn(name.toLowerCase()))
    }
    assert.equal(await page.getByRole('region', { name: 'Your routes' }).count(), 1)
    assert.deepEqual(problems, [])
  })

  it('serves each gallery page, the old Dashboard page, block anchors and every preview page from a direct link', async (t) => {
    let { page, problems } = await open(t, `${dashboard}#dashboard-01`)
    await dashboardHydrated(page)
    assert.deepEqual(await shownBlocks(page), ['dashboard-01'])
    assert.equal(await page.locator('[data-docs-gallery-categories] [aria-current]').count(), 0)
    assert.ok((await page.locator('#dashboard-01').evaluate((node) => node.getBoundingClientRect().top)) < 200)

    await page.goto(`${login}#login-04`)
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    let top = await block(page, 'login-04').evaluate((node) => node.getBoundingClientRect().top)
    assert.ok(top >= 0 && top < 200, `login-04 sits at the window's top, at ${top}`)

    for (let entry of allBlocks) {
      await page.goto(entry.preview)
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      assert.equal(await page.title(), `${entry.title} block preview - RemixCN`)
      let form = entry.category === 'login' || entry.category === 'signup'
      let shows = form ? page.getByRole('textbox', { name: 'Email' }) : page.locator('[data-slot="sidebar"]')
      assert.ok(await shows.first().isVisible(), `${entry.name} shows its ${form ? 'form' : 'sidebar'}`)
    }
    assert.deepEqual(problems, [])
  })

  it("changes a frame's width by pointer and keyboard, keeping focus and the other frames, and reloads only it", async (t) => {
    let { page, problems } = await open(t, sidebar)
    let other = await frameOf(page, 'sidebar-01')
    await other.frame.locator('html').evaluate(() => Object.assign(window, { kept: true }))
    let { element, frame } = await frameOf(page, 'sidebar-07')
    let full = await frameWidth(page, 'sidebar-07')
    let otherWidth = await frameWidth(page, 'sidebar-01')
    let widths = block(page, 'sidebar-07').getByRole('group', { name: 'Preview width of Sidebar 07' })

    // Wide, the frame shows the sidebar beside the page, and its trigger collapses it to icons.
    assert.equal(
      await frame.locator('[data-slot="sidebar"][data-state]').first().getAttribute('data-state'),
      'expanded',
    )
    await frame.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' }).click()
    await frame.locator('[data-slot="sidebar"][data-state="collapsed"]').first().waitFor({ state: 'attached' })

    let mobile = widths.getByRole('button', { name: 'Mobile' })
    let focused = () => page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? '')
    let focusBefore = await focused()
    await mobile.click()
    assert.equal(await mobile.getAttribute('aria-pressed'), 'true')
    await page.waitForFunction((frame) => frame!.getBoundingClientRect().width < 400, await element.elementHandle())
    let narrow = await frameWidth(page, 'sidebar-07')
    assert.ok(Math.abs(narrow / (full + 12) - 0.3) < 0.02, `Mobile is 30% of the stage: ${narrow} of ${full + 12}`)
    // A click focuses the button, or in Firefox leaves focus in the frame the reader used last.
    assert.ok([focusBefore, 'Mobile'].includes(await focused()), 'the width keeps focus where the click left it')
    assert.equal(await frameWidth(page, 'sidebar-01'), otherWidth)

    // From the keyboard: the arrow keys move to Tablet, and Space picks it.
    await mobile.focus()
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Space')
    let tablet = widths.getByRole('button', { name: 'Tablet' })
    assert.equal(await tablet.getAttribute('aria-pressed'), 'true')
    await page.waitForFunction((frame) => frame!.getBoundingClientRect().width > 600, await element.elementHandle())
    assert.ok(Math.abs((await frameWidth(page, 'sidebar-07')) / (full + 12) - 0.6) < 0.02, 'Tablet is 60%')
    assert.ok(await isFocused(tablet), 'focus stays on Tablet')

    // The handle resizes the frame from the keyboard too, and Desktop gives it the whole width back.
    let handle = block(page, 'sidebar-07').getByRole('separator', { name: 'Width of the Sidebar 07 preview' })
    let before = await frameWidth(page, 'sidebar-07')
    await handle.focus()
    await page.keyboard.press('ArrowLeft')
    await page.waitForFunction(([frame, width]) => frame!.getBoundingClientRect().width < width, [
      await element.elementHandle(),
      before,
    ] as const)
    await widths.getByRole('button', { name: 'Desktop' }).click()
    await page.waitForFunction(([frame, width]) => Math.abs(frame!.getBoundingClientRect().width - width) < 1, [
      await element.elementHandle(),
      full,
    ] as const)

    // Reload loads only this block's page again, and the other frame keeps its state. The sidebar comes back
    // collapsed, as the sidebar_state cookie remembers it (#435).
    let reload = block(page, 'sidebar-07').getByRole('button', { name: 'Reload the Sidebar 07 preview' })
    await reload.focus()
    await page.keyboard.press('Enter')
    let reloaded = await frameOf(page, 'sidebar-07')
    await reloaded.frame.locator('[data-slot="sidebar"][data-state="collapsed"]').first().waitFor({ state: 'attached' })
    assert.ok(await isFocused(reload), 'focus stays on Reload')
    assert.equal(await other.frame.locator('html').evaluate(() => (window as unknown as { kept?: boolean }).kept), true)
    assert.equal(await frameWidth(page, 'sidebar-07'), full)

    // Open in New Tab lands on the same block, alone.
    let newTab = block(page, 'sidebar-07').getByRole('link', { name: 'Open Sidebar 07 in a new tab' })
    assert.equal(await newTab.getAttribute('target'), '_blank')
    let [tab] = await Promise.all([page.context().waitForEvent('page'), newTab.click()])
    await tab!.waitForLoadState('domcontentloaded')
    assert.equal(new URL(tab!.url()).pathname, href('blocks/view/sidebar-07/'))
    await tab!.close()

    assert.deepEqual(await copyCommand(page, 'sidebar-07'), ['npx shadcn@latest add @remixcn/sidebar-07'])
    assert.deepEqual(problems, [])
  })

  it('runs a block in its frame at the Mobile width as on a phone', async (t) => {
    let { page, problems } = await open(t, sidebar)
    let { element, frame } = await frameOf(page, 'sidebar-03')
    await block(page, 'sidebar-03').getByRole('button', { name: 'Mobile' }).click()
    await page.waitForFunction((frame) => frame!.getBoundingClientRect().width < 400, await element.elementHandle())

    // At a phone's width, the trigger opens the sidebar as a sheet, and Escape gives focus back to it.
    // The block switches to its sheet once the frame's own media query reports the phone's width, which a loaded Firefox runner delivers late.
    let trigger = frame.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
    await frame
      .getByRole('main')
      .locator('[data-slot="sidebar-trigger"][aria-haspopup="dialog"]')
      .waitFor({ state: 'attached', timeout: 30_000 })
    await trigger.focus()
    await trigger.press('Enter')
    let sheet = frame.getByRole('dialog')
    await sheet.waitFor()
    await sheet.press('Escape')
    await sheet.waitFor({ state: 'hidden' })
    await page.waitForFunction(
      (frame) =>
        (frame as HTMLIFrameElement).contentDocument?.activeElement?.getAttribute('data-slot') === 'sidebar-trigger',
      await element.elementHandle(),
    )
    assert.deepEqual(problems, [])
  })

  it("shows a block's files in the Code view, one at a time, chosen by keyboard", async (t) => {
    let { page, problems } = await open(t, login)
    let entry = block(page, 'login-02')
    let entryData = allBlocks.find((candidate) => candidate.name === 'login-02')!
    await entry.scrollIntoViewIfNeeded()
    assert.equal(await entry.locator('[data-docs-block-code]').isVisible(), false)

    await entry.getByRole('tab', { name: 'Preview' }).focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    let code = entry.getByRole('tab', { name: 'Code' })
    assert.equal(await code.getAttribute('aria-selected'), 'true')
    await entry.locator('[data-docs-block-code]').waitFor()
    assert.equal(await entry.locator('iframe').isVisible(), false)

    let files = entry.getByRole('navigation', { name: 'Files of Login 02' })
    let shown = () =>
      entry
        .locator('[data-docs-block-file]')
        .evaluateAll((panes) => panes.filter((pane) => pane.getClientRects().length > 0).map((pane) => pane.id))
    assert.deepEqual(await shown(), ['login-02-file-0'])
    let last = entryData.files.length - 1
    let button = files.getByRole('button', { name: entryData.files[last]!.installsTo })
    await button.focus()
    await page.keyboard.press('Enter')
    assert.equal(await button.getAttribute('aria-current'), 'true')
    await page.waitForFunction(
      (id) => document.getElementById(id)!.getClientRects().length > 0,
      `login-02-file-${last}`,
    )
    assert.deepEqual(await shown(), [`login-02-file-${last}`])
    assert.equal(
      await entry.locator(`#login-02-file-${last} [data-slot="code-block-code"]`).textContent(),
      entryData.files[last]!.code,
    )

    // A width brings the preview back.
    await entry.getByRole('button', { name: 'Tablet' }).click()
    await entry.locator('iframe').waitFor()
    assert.equal(await entry.getByRole('tab', { name: 'Preview' }).getAttribute('aria-selected'), 'true')
    assert.deepEqual(problems, [])
  })

  it('ties each view tab to its own panel, with ids no two blocks share, in step by keyboard and pointer', async (t) => {
    let { page, problems } = await open(t, login)
    let names = namesIn('login')
    await page
      .locator('[data-docs-block-viewer][data-docs-ready]')
      .nth(names.length - 1)
      .waitFor({ state: 'attached', timeout: 30_000 })

    let ids = await page.locator('[id]').evaluateAll((nodes) => nodes.map((node) => node.id))
    assert.deepEqual(
      ids.filter((id, index) => ids.indexOf(id) !== index),
      [],
    )
    for (let name of names) {
      let links = await block(page, name)
        .getByRole('tab')
        .evaluateAll((tabs) =>
          tabs.map((tab) => {
            let panel = document.getElementById(tab.getAttribute('aria-controls') ?? '')
            return {
              tab: tab.textContent,
              role: panel?.getAttribute('role'),
              labelledBy: panel?.getAttribute('aria-labelledby') === tab.id,
              inBlock: panel?.closest('[data-docs-block]')?.getAttribute('data-docs-block'),
            }
          }),
        )
      assert.deepEqual(
        links,
        ['Preview', 'Code'].map((tab) => ({ tab, role: 'tabpanel', labelledBy: true, inBlock: name })),
      )
    }

    let entry = block(page, 'login-02')
    let other = block(page, 'login-01')
    let preview = entry.getByRole('tab', { name: 'Preview' })
    let code = entry.getByRole('tab', { name: 'Code' })
    let shows = async (view: 'Preview' | 'Code') => {
      let hidden = view === 'Preview' ? 'Code' : 'Preview'
      await entry.getByRole('tabpanel', { name: view }).waitFor()
      assert.equal(await entry.getByRole('tabpanel', { name: hidden }).count(), 0)
      assert.equal(await entry.getByRole('tab', { name: view }).getAttribute('aria-selected'), 'true')
      assert.equal(await entry.getByRole('tab', { name: hidden }).getAttribute('aria-selected'), 'false')
    }
    await entry.scrollIntoViewIfNeeded()
    await shows('Preview')

    await preview.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await shows('Code')
    assert.ok(await isFocused(code))
    assert.ok(await other.getByRole('tabpanel', { name: 'Preview' }).isVisible())
    assert.equal(await other.getByRole('tabpanel', { name: 'Code' }).count(), 0)

    await preview.click()
    await shows('Preview')
    await code.click()
    await shows('Code')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Space')
    await shows('Preview')
    assert.deepEqual(problems, [])
  })

  it('runs a login in its frame from the keyboard, sending nothing, and shows how to give it your routes', async (t) => {
    let { page, problems } = await open(t, login)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let routes = page.getByRole('region', { name: 'Your routes' })
    let guide = await routes.innerText()
    assert.match(guide, /import \{ Document \} from '\.\.\/document\.tsx'/)
    assert.match(guide, /<LoginForm action=\{routes\.login\.action\.href\(\)\} forgotPasswordHref="\/forgot-password"/)
    assert.match(guide, /let userId = await signIn\(email, password\)/)
    assert.match(guide, /context\.session\.set\('userId', userId\)/)
    assert.match(guide, /Login 05 posts only email[\s\S]*takes no forgotPasswordHref/)

    let { frame } = await frameOf(page, 'login-03')
    await frame.getByRole('textbox', { name: 'Email' }).fill('reader@example.com')
    await frame.getByLabel('Password', { exact: true }).fill('a secret')
    await frame.getByLabel('Password', { exact: true }).press('Enter')
    await frame
      .getByRole('status')
      .getByText('Demo: nothing was sent. Your app would sign in reader@example.com here.')
      .waitFor()
    await frame.getByRole('button', { name: 'Login with Google' }).click()
    await frame.getByRole('status').getByText('Your app would continue with Google here.').waitFor()

    assert.deepEqual(await copyCommand(page, 'login-03'), ['npx shadcn@latest add @remixcn/login-03'])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it('runs a signup in its frame from the keyboard, sending nothing, and shows how to give it your routes', async (t) => {
    let { page, problems } = await open(t, signup)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let routes = page.getByRole('region', { name: 'Your routes' })
    assert.match(await routes.innerText(), /<SignupPage action="\/signup" signInHref="\/login" \/>/)
    assert.match(await routes.innerText(), /router\.post\('\/signup'/)

    let { frame } = await frameOf(page, 'signup-04')
    await frame.getByRole('textbox', { name: 'Email' }).fill('reader@example.com')
    await frame.getByLabel('Password', { exact: true }).fill('a long secret')
    await frame.getByLabel('Confirm Password', { exact: true }).fill('a long secret')
    await frame.getByLabel('Confirm Password', { exact: true }).press('Enter')
    await frame
      .getByRole('status')
      .getByText('Demo: nothing was sent. Your app would create an account for reader@example.com here.')
      .waitFor()
    await frame.getByRole('button', { name: 'Sign up with Meta' }).click()
    await frame.getByRole('status').getByText('Your app would continue with Meta here.').waitFor()

    assert.deepEqual(await copyCommand(page, 'signup-04'), ['npx shadcn@latest add @remixcn/signup-04'])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it('runs the dashboard in its frame: its chart, its table and a row reordered from the keyboard', async (t) => {
    let { page, problems } = await open(t, dashboard)
    let posts: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') posts.push(`${request.method()} ${request.url()}`)
    })
    let { frame } = await frameOf(page, 'dashboard-01')
    // At the Desktop width, the frame's chart card is wider than 48rem, so it picks its range with buttons.
    let card = frame.locator('[data-slot="chart-area-interactive"]')
    await card.getByRole('group', { name: 'Time range' }).getByRole('button', { name: 'Last 7 days' }).click()
    await card.locator('[data-slot="chart-table"] tbody tr:nth-child(8)').waitFor({ state: 'detached' })
    assert.equal(await card.locator('[data-slot="chart-table"] tbody tr').count(), 7)

    let table = frame.getByRole('table', { name: 'Document sections' })
    await table.getByRole('checkbox', { name: 'Select Cover page' }).check()
    await frame.getByText('1 of 68 row(s) selected.').waitFor()
    await table.getByRole('button', { name: 'Reorder Cover page' }).press('Space')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Space')
    await frame.getByRole('status').getByText('Dropped Cover page in row 2 of 10.').waitFor({ state: 'attached' })
    assert.deepEqual((await table.locator('tbody th[scope="row"]').allInnerTexts()).slice(0, 2), [
      'Table of contents',
      'Cover page',
    ])

    assert.deepEqual(await copyCommand(page, 'dashboard-01'), ['npx shadcn@latest add @remixcn/dashboard-01'])
    assert.deepEqual(posts, [])
    assert.deepEqual(problems, [])
  })

  it("follows the site's theme in each frame", async (t) => {
    let { page } = await open(t, sidebar)
    let { frame } = await frameOf(page, 'sidebar-01')
    let background = () => frame.getByRole('main').evaluate((main) => getComputedStyle(main).backgroundColor)
    let light = await background()

    await themeButton(page, 'dark').click()
    await frame.locator('html[data-theme="dark"]').waitFor({ state: 'attached' })
    assert.notEqual(await background(), light)
  })

  it('shows each block with its preview, its add command and every file without JavaScript', async (t) => {
    let { page } = await open(t, sidebar, { javaScript: false, width: 390 })
    let entry = block(page, 'sidebar-10')
    let data = allBlocks.find((candidate) => candidate.name === 'sidebar-10')!

    assert.ok(await entry.locator('iframe').isVisible())
    // Regression: getByText over the whole entry, which holds every source file's text, hit Firefox's recursion limit; https://github.com/janhesters/remixcn/pull/461#pullrequestreview-6180900770
    let command = entry.locator('[data-docs-block-command]')
    assert.ok(await command.isVisible())
    assert.equal((await command.textContent())?.trim(), 'npx shadcn@latest add @remixcn/sidebar-10')
    assert.equal(await entry.getByRole('tab', { name: 'Code' }).isVisible(), false)
    assert.equal(await entry.getByRole('group', { name: 'Preview width of Sidebar 10' }).isVisible(), false)
    assert.ok(await entry.getByRole('link', { name: 'Open Sidebar 10 in a new tab' }).isVisible())
    await assertFilesShown(entry, data.files)
  })

  it("fits a phone's width: the categories scroll in their row, and the page doesn't scroll sideways", async (t) => {
    let { page, problems } = await open(t, signup, { width: 320 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
    let categories = page.locator('[data-docs-gallery-categories]')
    assert.ok(await categories.evaluate((nav) => nav.scrollWidth > nav.clientWidth), 'the categories scroll sideways')
    // Tabbing from Login to Signup brings Signup whole into the row, with its focus ring.
    await categories.getByRole('link', { name: 'Login' }).focus()
    await page.keyboard.press('Tab')
    let current = categories.getByRole('link', { name: 'Signup' })
    assert.ok(await isFocused(current), 'Tab reaches Signup')
    let room = await current.evaluate((link) => {
      let row = link.closest('[data-docs-gallery-categories]')!.getBoundingClientRect()
      let box = link.getBoundingClientRect()
      return [box.left - row.left, row.right - box.right, box.top - row.top, row.bottom - box.bottom]
    })
    assert.ok(
      room.every((side) => side >= 4 - 0.5),
      `Signup and its 4px ring show whole in the row: ${room.join(', ')}`,
    )
    assert.equal(await page.getByRole('link', { name: 'Browse all blocks' }).isVisible(), false)
    let entry = block(page, 'signup-01')
    assert.equal(await entry.locator('[data-docs-block-summary]').innerText(), 'A simple signup form.')
    assert.equal(await entry.getByRole('group', { name: 'Preview width of Signup 01' }).isVisible(), false)
    assert.ok(await entry.getByRole('tab', { name: 'Code' }).isVisible())
    assert.deepEqual(problems, [])
  })

  it("shows the frame, the command and every file once the viewer's script is two seconds late", async (t) => {
    let { page } = await open(t, login, { block: '**/block-viewer.tsx.js', before: holdFallback })
    let entry = block(page, 'login-01')
    let data = allBlocks.find((candidate) => candidate.name === 'login-01')!
    let command = entry.locator('[data-docs-block-command]')

    // Until then, the toolbar waits for its script and the source stays out of the way.
    let watched = { focused: 'login-01' }
    await check(!(await command.isVisible()), 'Setup: the command waits while the fallback is held', page, watched)
    await check(
      await entry.getByRole('tab', { name: 'Code' }).isVisible(),
      'Setup: the views show while the fallback is held',
      page,
      watched,
    )
    await runFallback(page)
    await explained(
      command.waitFor({ timeout: 10_000 }),
      'The command shows within 10s once the fallback runs',
      page,
      watched,
    )
    assert.equal((await command.textContent())?.trim(), 'npx shadcn@latest add @remixcn/login-01')
    assert.ok(await entry.locator('iframe').isVisible())
    await assertFilesShown(entry, data.files)
    assert.ok(await entry.getByRole('link', { name: 'Open Login 01 in a new tab' }).isVisible())
    assert.equal(await entry.getByRole('tab', { name: 'Code' }).isVisible(), false)
    assert.equal(await entry.getByRole('group', { name: 'Preview width of Login 01' }).isVisible(), false)
    assert.equal(await entry.getByRole('button', { name: 'Reload the Login 01 preview' }).isVisible(), false)
    assert.equal(await entry.getByRole('navigation', { name: 'Files of Login 01' }).isVisible(), false)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 1280)
  })

  for (let width of [768, 390]) {
    it(`keeps the reader's place and focus at ${width}px when a later preview loads with Sidebar 10's popover open`, async (t) => {
      // Each width opens the gallery afresh, with Sidebar 10's page held from the first request, since its
      // frame starts to load at once. The reader reaches Sidebar 09's Code tab once the gallery hydrated:
      // until then the tab does nothing, and once a viewer's script is two seconds late its controls hide,
      // which took a tab focused before hydration out of focus on a busy WebKit runner
      // (https://github.com/janhesters/remixcn/actions/runs/47556019190/job/145786318022).
      let requested = false
      let hold = createHold(t, { limitMs: 30_000, record: (step) => (requested ||= step.endsWith(' held')) })
      let { page, problems } = await open(t, `${sidebar}#sidebar-09`, {
        width,
        height: 844,
        hold,
        holdPattern: '**/blocks/view/sidebar-10/**',
      })
      let watched = { focused: 'sidebar-09', later: 'sidebar-10', requested: () => requested }
      let code = block(page, 'sidebar-09').getByRole('tab', { name: 'Code' })
      await explained(
        block(page, 'sidebar-09')
          .locator('[data-docs-block-viewer][data-docs-ready]')
          .waitFor({ state: 'attached', timeout: 30_000 }),
        "Setup: Sidebar 09's viewer hydrates",
        page,
        watched,
      )
      await check(
        await code.isVisible(),
        "Setup: Sidebar 09's Code tab shows before the reader focuses it",
        page,
        watched,
      )
      await code.focus()
      let waited = Date.now() + 10_000
      while (!requested && Date.now() < waited) await page.waitForTimeout(100)
      await check(requested, "Setup: Sidebar 10's preview starts to load within 10s", page, watched)
      let place = () => page.evaluate(() => window.scrollY)
      let before = await place()
      await check(before > 0, 'Setup: the link to Sidebar 09 scrolls the gallery', page, watched)
      await checkFocus(code, "Setup: Sidebar 09's Code tab has focus before Sidebar 10 loads", page, watched)

      // Sidebar 10's frame is ready once its page hydrated and loaded and its Page actions popover opened.
      // The wait reads it from the gallery on a timer: WebKit doesn't run the animation frames of a frame
      // below the window, and drew this one's first two 16 to 19 seconds later
      // (https://github.com/janhesters/remixcn/issues/606#issuecomment-7444749010).
      hold.release()
      let released = Date.now()
      await explained(
        page.waitForFunction(
          () => {
            let inner = document.querySelector<HTMLIFrameElement>(
              '[data-docs-block="sidebar-10"] iframe',
            )?.contentDocument
            return (
              inner?.readyState === 'complete' &&
              inner.documentElement.hasAttribute('data-ready') &&
              inner.querySelector('[aria-label="Page actions"]:popover-open') !== null
            )
          },
          undefined,
          { polling: 50, timeout: 30_000 },
        ),
        "Sidebar 10's frame hydrates, loads and opens Page actions within 30s",
        page,
        watched,
      )
      reportMetric({
        name: `Sidebar 10's frame ready at ${width}px`,
        budgetMs: 30_000,
        observedMs: Date.now() - released,
        project: page.context().browser()?.browserType().name(),
      })
      let after = await place()
      await checkFocus(code, "Sidebar 09's Code tab keeps focus once Sidebar 10 is ready", page, watched)
      await checkPlace(after, before, 'the gallery stays where the reader was', page, watched)

      // The reader scrolls on to Sidebar 10 by wheel, which ends the link's hold on Sidebar 09's place, so
      // its frame runs the work it left for an animation frame, such as its popover's initial focus.
      // The place the wheel leaves is read once its whole scroll landed: WebKit animates it over several
      // frames, and on a busy runner held one place for two samples mid-scroll, then moved on another 579px
      // (https://github.com/janhesters/remixcn/issues/1083). Its scrollend can also come before the scroll
      // is over, so each wait reads the place, as message-scroller.test.e2e.ts does. Firefox scrolls one
      // wheel at most about a window's height, so the reader turns it in steps of 400px, each landing
      // where its distance puts it. A frame that moves the gallery meanwhile keeps a step from landing
      // there, which fails the wait. Each step starts from the place its wait accepted, and the last one is
      // the place the gallery must keep: a later read would take a shift since that wait as the baseline
      // (https://github.com/janhesters/remixcn/issues/1086).
      let frame = block(page, 'sidebar-10').locator('iframe')
      let target = await frame.evaluate((element) =>
        Math.min(
          window.scrollY + Math.round(element.getBoundingClientRect().top - 100),
          document.documentElement.scrollHeight - window.innerHeight,
        ),
      )
      await page.mouse.move(5, 5)
      let landed = await place()
      while (Math.abs(target - landed) > 2) {
        let from = landed
        let to = from + Math.max(-400, Math.min(400, target - from))
        await page.mouse.wheel(0, to - from)
        let accepted = await explained(
          page.waitForFunction(
            ({ to, last }) => {
              let rect = document.querySelector('[data-docs-block="sidebar-10"] iframe')!.getBoundingClientRect()
              let sample = window as unknown as { lastScrollY?: number }
              let still = sample.lastScrollY === window.scrollY
              sample.lastScrollY = window.scrollY
              let shows = rect.top < window.innerHeight && rect.bottom > 0
              return still && Math.abs(window.scrollY - to) <= 2 && (!last || shows)
                ? { scrollY: window.scrollY }
                : null
            },
            { to, last: Math.abs(target - to) <= 2 },
            { polling: 100, timeout: 10_000 },
          ),
          `The wheel lands each step within 10s and brings Sidebar 10's frame into the window: from ${from}px to ${to}px of ${target}px`,
          page,
          watched,
        )
        landed = (await accepted.jsonValue())!.scrollY
      }
      let shown = Date.now()
      await explained(
        framesDrawn(frame, 'Sidebar 10', 10_000),
        "Sidebar 10's frame draws two frames within 10s once it shows",
        page,
        watched,
      )
      reportMetric({
        name: `Sidebar 10's two frames once it shows at ${width}px`,
        budgetMs: 10_000,
        observedMs: Date.now() - shown,
        project: page.context().browser()?.browserType().name(),
      })
      await checkFocus(code, "Sidebar 09's Code tab keeps focus once Sidebar 10 draws", page, watched)
      await checkPlace(await place(), landed, 'the gallery stays where the wheel left it', page, watched)
      await page.keyboard.press('Enter')
      await block(page, 'sidebar-09').locator('[data-docs-block-code]').waitFor()
      assert.deepEqual(problems, [])
    })
  }

  const lateKeyboard = [
    {
      width: 390,
      controls: ['[data-docs-block-views]'],
      presses: 1,
      back: (entry: ReturnType<typeof block>) => entry.getByRole('tab', { name: 'Preview' }),
      backName: 'the views',
    },
    {
      width: 1280,
      controls: ['[data-docs-block-views]', '[data-docs-block-widths]'],
      presses: 2,
      back: (entry: ReturnType<typeof block>) =>
        entry.getByRole('group', { name: 'Preview width of Sidebar 09' }).getByRole('button', { name: 'Desktop' }),
      backName: 'the widths',
    },
  ]

  for (let { width, controls, presses, back, backName } of lateKeyboard) {
    it(`keeps a keyboard reader's focus at ${width}px while a viewer's script is late, and lets Shift+Tab reach ${backName} once it runs`, async (t) => {
      // Regression: Tab reached Sidebar 09's Code tab before the gallery hydrated, and once the script was two
      // seconds late the fallback hid the toolbar and focus fell to the page;
      // https://github.com/janhesters/remixcn/pull/607#pullrequestreview-6205767167
      // Only the viewer's module waits. A held entry module would hold the end of parsing too, where Chromium
      // and WebKit focus the fragment's target or clear focus, as on any page a link opens on a fragment, so
      // the title takes focus only to start Tab there.
      let hold = createHold(t, { limitMs: 30_000 })
      let { page, problems } = await open(t, `${sidebar}#sidebar-09`, {
        width,
        height: 844,
        hold,
        holdPattern: '**/block-viewer.tsx.js',
        before: holdFallback,
      })
      let watched = { focused: 'sidebar-09' }
      await explained(
        page.waitForLoadState('domcontentloaded'),
        'Setup: the gallery parses while its viewer waits',
        page,
        watched,
      )
      let entry = block(page, 'sidebar-09')
      for (let selector of controls) {
        await check(
          await entry.locator(selector).isVisible(),
          `Setup: ${selector} shows at the Tab step`,
          page,
          watched,
        )
      }
      await page.locator('#sidebar-09').evaluate((title: HTMLElement) => {
        title.tabIndex = -1
        title.focus()
      })
      for (let press = 0; press < presses; press++) {
        await page.keyboard.press('Tab')
        let inControls = await page.evaluate(() =>
          Boolean(document.activeElement?.closest('[data-docs-block-views], [data-docs-block-widths]')),
        )
        await check(!inControls, `Tab ${press + 1} skips the views and widths before they work`, page, watched)
      }
      await page.locator('#sidebar-09').evaluate((title) => title.removeAttribute('tabindex'))
      let target = entry.locator('[data-docs-block-open]')
      await checkFocus(target, 'Tab reaches the link to the preview page after the views and widths', page, watched)

      // Once the script is two seconds late, the command shows in place of the toolbar's controls.
      await runFallback(page)
      await explained(
        entry.locator('[data-docs-block-command]').waitFor({ timeout: 10_000 }),
        'The command shows within 10s once the fallback runs',
        page,
        watched,
      )
      for (let selector of controls) {
        await explained(
          entry.locator(selector).waitFor({ state: 'hidden', timeout: 10_000 }),
          `${selector} hides within 10s once the fallback runs`,
          page,
          watched,
        )
      }
      await checkFocus(target, 'the link keeps focus once the fallback shows', page, watched)

      hold.release()
      await explained(
        page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 }),
        'The gallery hydrates within 30s once its viewer loads',
        page,
        watched,
      )
      await checkFocus(target, 'the link keeps focus once the gallery hydrated', page, watched)
      await page.keyboard.press('Shift+Tab')
      await checkFocus(back(entry), `Shift+Tab reaches ${backName} once they work`, page, watched)
      assert.deepEqual(problems, [])
    })
  }

  it("keeps focus on a file of Sidebar 07's Code view and the reader's place while Sidebar 13 loads", async (t) => {
    let later = allBlocks.filter((entry) => entry.category === 'sidebar' && entry.name > 'sidebar-07')
    // Sidebar 13's page is held from the gallery's first load, since WebKit asks for it at once. A reload
    // would let Chromium and WebKit restore the reload's scroll position once the held frame lets the load
    // event through, as a script's scroll doesn't cancel that, so the test scrolls from a first visit.
    let requested = false
    let hold = createHold(t, { limitMs: 30_000, record: (step) => (requested ||= step.endsWith(' held')) })
    let { page, problems } = await open(t, sidebar, {
      empty: later.filter((entry) => entry.name !== 'sidebar-13').map((entry) => entry.preview),
      hold,
      holdPattern: '**/blocks/view/sidebar-13/**',
    })
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })

    let entry = block(page, 'sidebar-07')
    let entryData = allBlocks.find((candidate) => candidate.name === 'sidebar-07')!
    await entry.scrollIntoViewIfNeeded()
    await entry.getByRole('tab', { name: 'Preview' }).focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await entry.locator('[data-docs-block-code]').waitFor()
    let last = entryData.files.length - 1
    let file = entry
      .getByRole('navigation', { name: 'Files of Sidebar 07' })
      .getByRole('button', { name: entryData.files[last]!.installsTo })
    await file.focus()

    // The reader scrolls on towards Sidebar 13, keeping focus on the file, so its frame starts to load.
    let frame = block(page, 'sidebar-13').locator('iframe')
    await frame.evaluate((element) =>
      window.scrollBy(0, element.getBoundingClientRect().top - window.innerHeight + 100),
    )
    let waited = Date.now() + 10_000
    while (!requested && Date.now() < waited) await page.waitForTimeout(100)
    assert.ok(requested, "Sidebar 13's preview starts to load")
    let place = () => page.evaluate(() => window.scrollY)
    let before = await place()
    assert.ok(await isFocused(file), 'the file has focus before Sidebar 13 loads')

    hold.release()
    await frame.contentFrame().locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await (await (await frame.elementHandle())!.contentFrame())!.waitForLoadState('load')
    await framesDrawn(frame, 'Sidebar 13')

    let after = await place()
    let active = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 80) ?? 'nothing')
    let state = `focus on ${active}, scrolled from ${before} to ${after}`
    assert.ok(await isFocused(file), `the file keeps focus once Sidebar 13 is ready: ${state}`)
    assert.ok(Math.abs(after - before) <= 2, `the gallery stays where the reader was: ${state}`)
    await page.keyboard.press('Enter')
    assert.equal(await file.getAttribute('aria-current'), 'true')
    await page.waitForFunction(
      (id) => document.getElementById(id)!.getClientRects().length > 0,
      `sidebar-07-file-${last}`,
    )
    assert.deepEqual(problems, [])
  })

  it("opens Sidebar 13's settings from its button in the gallery, and on its own page from the start", async (t) => {
    let { page, problems } = await open(t, `${sidebar}#sidebar-13`, {
      empty: allBlocks.filter((entry) => entry.name !== 'sidebar-13').map((entry) => entry.preview),
    })
    let { element, frame } = await frameOf(page, 'sidebar-13')
    let trigger = frame.getByRole('button', { name: 'Open Dialog' })
    let dialog = frame.getByRole('dialog', { name: 'Settings' })
    assert.ok(await trigger.isVisible(), 'the frame starts at Open Dialog')
    assert.equal(await dialog.isVisible(), false)
    let inFrame = async (selector: string) =>
      page.waitForFunction(
        ([frame, selector]) => {
          let active = (frame as HTMLIFrameElement).contentDocument?.activeElement
          return Boolean(active?.matches(selector))
        },
        [await element.elementHandle(), selector] as const,
        { timeout: 5_000 },
      )
    // Focus is back on the Open Dialog button itself.
    let backOnTrigger = async () => {
      let content = await (await element.elementHandle())!.contentFrame()
      let opener = await trigger.elementHandle()
      await content!.waitForFunction((opener) => opener === document.activeElement, opener, { timeout: 5_000 })
    }

    // By keyboard, then by pointer: focus moves into the dialog, and Escape gives it back to the button.
    await trigger.focus()
    await page.keyboard.press('Enter')
    await dialog.waitFor()
    await inFrame('dialog[open] *')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await backOnTrigger()

    await trigger.click()
    await dialog.waitFor()
    await inFrame('dialog[open] *')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await backOnTrigger()

    // The toolbar's new tab and a direct visit open the block as it installs, with its settings showing.
    let newTab = block(page, 'sidebar-13').getByRole('link', { name: 'Open Sidebar 13 in a new tab' })
    let [tab] = await Promise.all([page.context().waitForEvent('page'), newTab.click()])
    await tab!.waitForLoadState('domcontentloaded')
    assert.equal(new URL(tab!.url()).pathname, href('blocks/view/sidebar-13/'))
    await tab!.getByRole('dialog', { name: 'Settings' }).waitFor()
    await tab!.close()
    await page.goto(href('blocks/view/sidebar-13/'))
    await page.getByRole('dialog', { name: 'Settings' }).waitFor()
    assert.deepEqual(problems, [])
  })

  it("keeps a later block and the route guide where their links put them once the viewer's script is late", async (t) => {
    let targets = [
      { path: `${login}#login-04`, id: 'login-04', width: 1280, before: 'login-03' },
      { path: `${signup}#your-routes`, id: 'your-routes', width: 390, before: 'signup-05' },
    ]
    let { page } = await open(t, targets[0].path, { block: '**/block-viewer.tsx.js' })
    for (let { path, id, width, before } of targets) {
      if (path !== targets[0].path) {
        await page.setViewportSize({ width, height: 800 })
        await page.goto(path)
      }
      await block(page, before).locator('[data-docs-block-command]').waitFor({ timeout: 10_000 })

      // Each block's source shows when its own timer ends, and the keeper puts the target back a frame later, so the target settles.
      let placement = () =>
        page.locator(`#${id}`).evaluate((target) => ({
          top: target.getBoundingClientRect().top,
          place:
            parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
            parseFloat(getComputedStyle(target).scrollMarginTop),
          scrolled: window.scrollY,
        }))
      let settled = Date.now() + 10_000
      let { top, place, scrolled } = await placement()
      while (Math.abs(top - place) > 2 && Date.now() < settled) {
        await page.waitForTimeout(100)
        ;({ top, place, scrolled } = await placement())
      }
      assert.ok(scrolled > 0, `${path} scrolls to its target`)
      assert.ok(Math.abs(top - place) <= 2, `${id} sits ${top}px from the top, where its link puts it at ${place}px`)
    }
  })
})
