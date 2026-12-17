// The site search on the static build, as GitHub Pages serves it: titles,
// headings and article text, the article index it loads once, its shortcuts
// and its focus. test/site.ts holds the build and the helpers.
import { setTimeout as delay } from 'node:timers/promises'

import type { Response } from 'playwright'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { href, searchIndexUrl } from '../apps/docs/app/site.ts'
import {
  button,
  example,
  focusLeftDialogs,
  heading,
  isFocused,
  open,
  searchReady,
  useSiteBuild,
  waitForText,
} from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

function searchDialog(page: Page) {
  return page.getByRole('dialog', { name: 'Search the docs' })
}

/** The requests for the article index, and every request URL, as the page sends them. */
function watchRequests(page: Page) {
  let urls: string[] = []
  page.on('request', (request) => urls.push(request.url()))
  return {
    urls,
    indexLoads: () => urls.filter((url) => new URL(url).pathname === searchIndexUrl),
  }
}

/** A stage of a load that a listener settles, which never rejects. */
function stage<T>() {
  let settle!: (value: T) => void
  let reached = new Promise<T>((resolve) => (settle = resolve))
  return { reached, settle }
}

/**
 * Where the search stands, as the page shows it: whether the page hydrated,
 * whether the search started, which enables its button, and the state of its
 * article index, which its footer names once it rendered. A page that doesn't
 * answer within two seconds reads as such.
 */
async function searchState(page: Page) {
  let read = page
    .evaluate(() => {
      let trigger = document.querySelector<HTMLButtonElement>('[data-docs-search-trigger]')
      let index = document.querySelector('[data-docs-search-index]')?.getAttribute('data-docs-search-index')
      return [
        document.documentElement.hasAttribute('data-ready') ? 'hydrated' : 'not hydrated',
        !trigger ? 'no search button' : trigger.disabled ? 'search not started' : 'search started',
        `index ${index ?? 'not rendered'}`,
      ].join(', ')
    })
    .catch((error: Error) => `unreadable: ${error.message.split('\n')[0]}`)
  let stop = new AbortController()
  let late = delay(2_000, 'the page did not answer within 2s', { signal: stop.signal }).catch(() => '')
  try {
    return await Promise.race([read, late])
  } finally {
    stop.abort()
  }
}

/** What a stage's five seconds resolve with once they pass first. */
const missed = Symbol('missed')

/**
 * Follows the page's load of the article index stage by stage, from listeners
 * attached before anything asks for it: the shortcut, with where the search
 * stood as it was pressed, the request, the route's answer, then the response
 * or the failure the page gets. `response()` waits for the stages in order,
 * each for five seconds after the one before it came, and fails with the first
 * stage that didn't come, the time of each stage that did, and where the search
 * stood then.
 */
function watchIndexLoad(page: Page) {
  let start = Date.now()
  let seen: string[] = []
  let record = (event: string) => seen.push(`${event} at +${Date.now() - start}ms`)
  let isIndex = (url: string) => new URL(url).pathname === searchIndexUrl
  let requested = stage<void>()
  let answered = stage<void>()
  let settled = stage<Response | string>()
  page.on('request', (request) => {
    if (!isIndex(request.url())) return
    record('request')
    requested.settle()
  })
  page.on('response', (response) => {
    if (!isIndex(response.url())) return
    record(`response ${response.status()}`)
    settled.settle(response)
  })
  page.on('requestfailed', (request) => {
    if (!isIndex(request.url())) return
    let reason = request.failure()?.errorText ?? 'without a reason'
    record(`failure ${reason}`)
    settled.settle(`The article index request failed: ${reason}`)
  })

  async function next<T>(reached: Promise<T>, missing: string) {
    let timer: ReturnType<typeof setTimeout> | undefined
    let late = new Promise<typeof missed>((resolve) => (timer = setTimeout(() => resolve(missed), 5_000)))
    try {
      let result = await Promise.race([reached, late])
      if (result !== missed) return result as T
    } finally {
      clearTimeout(timer)
    }
    let then = await searchState(page)
    throw new Error(`${missing} within 5s (seen: ${seen.join(', ') || 'nothing'}; then: ${then})`)
  }

  return {
    /** Records where the search stands just before the test presses its shortcut. */
    async shortcut(keys: string) {
      record(`${keys} (${await searchState(page)})`)
    },
    /** Records that the route answered the request. */
    answered() {
      record('route answered')
      answered.settle()
    },
    async response() {
      await next(requested.reached, 'The search sent no request for the article index')
      await next(answered.reached, "The route didn't answer the article index request")
      let result = await next(settled.reached, 'The page got no response for the article index')
      if (typeof result === 'string') throw new Error(`${result} (seen: ${seen.join(', ')})`)
      return result
    },
  }
}

/**
 * Waits until the page scrolled to the heading: it shows in the window, in
 * its upper half, or as high as the end of a short page lets it.
 */
async function waitForHeadingInView(page: Page, id: string) {
  await page.waitForFunction(
    (target) => {
      let box = document.getElementById(target)?.getBoundingClientRect()
      if (!box || box.top < 0 || box.bottom > window.innerHeight) return false
      let atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      return box.top < window.innerHeight / 2 || atEnd
    },
    id,
    { timeout: 5_000 },
  )
}

/**
 * Waits until an installation method's panel shows, its start in the upper
 * half of the window. Its heading hides while scripting runs, so the panel
 * itself has to come into view.
 */
async function waitForPanelInView(page: Page, value: string) {
  await page.waitForFunction(
    (method) => {
      let panel = document.querySelector(`[data-docs-install-panel="${method}"]`)
      if (!panel?.checkVisibility()) return false
      let box = panel.getBoundingClientRect()
      return box.top >= 0 && box.top < window.innerHeight / 2
    },
    value,
    { timeout: 5_000 },
  )
}

/**
 * Records, for each `/` the window gets, whether something canceled it on the
 * way, so a test can check that the page leaves the key to the browser.
 */
async function watchSlashes(page: Page) {
  await page.evaluate(() => {
    let presses: boolean[] = []
    Object.assign(window, { slashPresses: presses })
    window.addEventListener('keydown', (event) => {
      if (event.key === '/') presses.push(event.defaultPrevented)
    })
  })
  return () => page.evaluate(() => (window as unknown as { slashPresses: boolean[] }).slashPresses)
}

/**
 * Waits until the search footer offers the install command, and checks it's
 * exactly that one, not a command that only starts with it.
 */
async function searchInstall(search: ReturnType<Page['locator']>, expected: string) {
  let code = search.locator('[data-docs-search-install] code')
  await waitForText(code, expected)
  assert.equal(await code.textContent(), expected)
  return expected
}

/** The shadcn command the open component page's Installation panel shows. */
function installationCommand(page: Page) {
  return page
    .locator('[data-docs-install-panel="command"] [data-docs-source]')
    .first()
    .locator('[data-slot="code-block-code"]')
    .textContent()
}

/** Waits two animation frames, so a dialog a key press opened would have rendered. */
function settle(page: Page) {
  return page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

/**
 * Holds the page's animation frames until `release()`, as a browser does for a
 * busy page or one of several pages at once. The search's field takes focus
 * on the dialog's first frame, so keys typed meanwhile land where the browser
 * put focus as the dialog opened. Release lets every held frame run, and
 * later frames run as usual.
 */
async function holdFrames(page: Page) {
  await page.evaluate(() => {
    let request = window.requestAnimationFrame.bind(window)
    let cancel = window.cancelAnimationFrame.bind(window)
    let held = new Map<number, FrameRequestCallback>()
    let released = new Map<number, number>()
    let holding = true
    let next = -1
    window.requestAnimationFrame = (callback) => {
      if (!holding) return request(callback)
      let id = next--
      held.set(id, callback)
      return id
    }
    window.cancelAnimationFrame = (id) => {
      held.delete(id)
      cancel(released.get(id) ?? id)
    }
    Object.assign(window, {
      releaseFrames() {
        holding = false
        for (let [id, callback] of held) released.set(id, request(callback))
        held.clear()
      },
    })
  })
  return {
    release: () => page.evaluate(() => (window as unknown as { releaseFrames(): void }).releaseFrames()),
  }
}

/**
 * Holds one stage of the fallback each, for as long as the regression test
 * says: `shortcut` keeps the page's main thread busy as it takes Ctrl+K, as a
 * loaded runner's renderer can, and `answer` makes the route wait before it
 * answers the index request. Both stay bounded, and a failed try releases the
 * route at once.
 */
type FallbackHolds = { shortcut: number; answer: number }

async function holdShortcut(page: Page, ms: number) {
  if (ms <= 0) return
  await page.evaluate((busy) => {
    let held = (event: KeyboardEvent) => {
      if (!event.ctrlKey || event.key.toLowerCase() !== 'k') return
      window.removeEventListener('keydown', held, true)
      let end = performance.now() + busy
      while (performance.now() < end) {
        // Keeps the main thread busy before the search takes the key.
      }
    }
    window.addEventListener('keydown', held, true)
  }, ms)
}

/**
 * Opens the search with Ctrl+K while the article index answers 404, and
 * checks the reader still finds pages by their titles and is told why.
 */
async function checkTitleFallback(t: TestContext, holds: FallbackHolds = { shortcut: 0, answer: 0 }) {
  let { page, problems } = await open(t, button)
  let index = watchIndexLoad(page)
  let release = new AbortController()
  t.after(() => release.abort())
  await holdShortcut(page, holds.shortcut)
  await page.route(`**${searchIndexUrl}`, async (route) => {
    if (holds.answer > 0) await delay(holds.answer, undefined, { signal: release.signal }).catch(() => {})
    await route.fulfill({ status: 404, body: 'Not found' })
    index.answered()
  })

  // Each stage of the index load is watched from before Ctrl+K, so a fast 404
  // is never missed, and gets its own five seconds once the one before it
  // came. So the press and the dialog's render no longer use up the
  // response's time, and a failure names the first stage that didn't come.
  await index.shortcut('Control+k')
  await page.keyboard.press('Control+k')
  let search = await searchReady(page)
  let refused = await index.response()
  assert.equal(refused.status(), 404)
  await waitForText(search.locator('[data-docs-search-footer]'), 'the article index didn’t load')
  await page.keyboard.type('select')
  await waitForText(search.getByRole('option', { selected: true }), /^Select$/)
  assert.equal(await search.locator('[data-docs-search-result]').count(), 0)

  await page.keyboard.press('Control+a')
  await page.keyboard.type('the cascade layers')
  await waitForText(search.getByRole('status'), 'No results found.')
  assert.deepEqual(
    problems.map((problem) => problem.replace(/ https?:\/\/[^/]+/, ' ')),
    [`404 ${searchIndexUrl}`],
  )
}

describe('the search', () => {
  it('ranks Button first for its title, with its install command, and opens it', async (t) => {
    let { page, problems } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('button')
    await waitForText(search.getByRole('option', { selected: true }), /^Button$/)
    assert.equal(await search.getByRole('option').first().textContent(), 'Button')
    let install = await searchInstall(search, 'npx shadcn@latest add @remixcn/button')
    await waitForText(search.getByRole('group', { name: 'In the articles' }), 'Button')

    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Button')
    assert.equal(new URL(page.url()).pathname, button)
    assert.equal(await installationCommand(page), install)
    assert.deepEqual(problems, [])
  })

  it("shows Select's command with Field, which its usage installs too, whole at a phone's width, and opens Select", async (t) => {
    let { page, problems } = await open(t, href('docs/'), { width: 320 })

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('select')
    await waitForText(search.getByRole('option', { selected: true }), /^Select$/)
    let install = await searchInstall(search, 'npx shadcn@latest add @remixcn/select @remixcn/field')
    let code = search.locator('[data-docs-search-install] code')
    let fits = await code.evaluate((element) => {
      let box = element.getBoundingClientRect()
      let dialog = element.closest('dialog, [role="dialog"]')!.getBoundingClientRect()
      return {
        inDialog: box.left >= dialog.left && box.right <= dialog.right,
        inWindow: box.left >= 0 && box.right <= window.innerWidth,
        unclipped: element.scrollWidth <= element.clientWidth + 1,
      }
    })
    assert.deepEqual(fits, { inDialog: true, inWindow: true, unclipped: true })

    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Select')
    assert.equal(new URL(page.url()).pathname, href('docs/components/select/'))
    assert.equal(await installationCommand(page), install)
    assert.deepEqual(problems, [])
  })

  it('finds a phrase from the Installation article, marks it, and opens its section', async (t) => {
    let { page, problems } = await open(t, button)

    await page.getByRole('button', { name: /Search the docs/ }).click()
    let search = await searchReady(page)
    await page.keyboard.type('the cascade layers that let your styles win')
    let result = search.getByRole('option', { selected: true })
    await waitForText(result, 'Installation')
    await waitForText(result, 'Link the theme')
    assert.equal(await result.locator('mark').textContent(), 'the cascade layers that let your styles win')

    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Installation')
    assert.equal(new URL(page.url()).pathname, href('docs/installation/'))
    assert.equal(new URL(page.url()).hash, '#theme')
    await waitForHeadingInView(page, 'theme')
    assert.deepEqual(problems, [])
  })

  it("ranks a Registry page heading before text, and opens its anchor, also on the page it's on", async (t) => {
    let { page, problems } = await open(t, href('docs/registry/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type("with shadcn's tools")
    let result = search.getByRole('option', { selected: true })
    await waitForText(result, 'Registry')
    assert.equal(await result.locator('mark').first().textContent(), "With shadcn's tools")

    await page.keyboard.press('Enter')
    await search.waitFor({ state: 'hidden' })
    await page.waitForURL((url) => url.hash === '#with-shadcn')
    assert.equal(new URL(page.url()).pathname, href('docs/registry/'))
    await waitForHeadingInView(page, 'with-shadcn')

    assert.deepEqual(problems, [])
  })

  it('brings a section into view when its fragment is in the URL already, after the reader scrolled away', async (t) => {
    let { page, problems } = await open(t, `${href('docs/registry/')}#with-shadcn`)
    await waitForHeadingInView(page, 'with-shadcn')
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5_000 })

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type("with shadcn's tools")
    await waitForText(search.getByRole('option', { selected: true }), "With shadcn's tools")
    await page.keyboard.press('Enter')
    await search.waitFor({ state: 'hidden' })

    await waitForHeadingInView(page, 'with-shadcn')
    assert.equal(new URL(page.url()).hash, '#with-shadcn')
    assert.deepEqual(problems, [])
  })

  it("opens an installation method's result on its tab, also when its fragment is in the URL already and another tab shows", async (t) => {
    let { page, problems } = await open(t, href('docs/components/accordion/'))
    let methods = page.getByRole('tablist', { name: 'Installation method' })
    let choose = async () => {
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type('components/ui/accordion.tsx')
      let result = search.getByRole('option', { selected: true })
      await waitForText(result, 'Accordion')
      await waitForText(result, 'Manual')
      await page.keyboard.press('Enter')
      await search.waitFor({ state: 'hidden' })
    }

    await choose()
    await page.waitForURL((url) => url.hash === '#installation-manual')
    await methods.getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    await waitForPanelInView(page, 'manual')

    await methods.getByRole('tab', { name: 'Command' }).click()
    await page.locator('[data-docs-install-panel="manual"]').waitFor({ state: 'hidden' })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5_000 })

    await choose()
    await methods.getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    await waitForPanelInView(page, 'manual')
    assert.equal(new URL(page.url()).hash, '#installation-manual')
    assert.deepEqual(problems, [])
  })

  it('shows the install command of the highlighted result only, also for a section of a component page', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    let install = search.locator('[data-docs-search-install]')
    await page.keyboard.type('button')
    await searchInstall(search, 'npx shadcn@latest add @remixcn/button')

    await page.keyboard.press('Control+a')
    await page.keyboard.type('zzzz')
    await waitForText(search.getByRole('status'), 'No results found.')
    await install.waitFor({ state: 'detached' })

    await page.keyboard.press('Control+a')
    await page.keyboard.type('buttonGroup')
    let section = search.locator('[data-docs-search-result]').filter({ hasText: 'buttonGroup' }).first()
    await section.waitFor()
    // The page titled Button Group comes first, so the arrow keys move the highlight to the section.
    let above = await section.evaluate((option) => {
      let options = [...option.closest('[role="listbox"]')!.querySelectorAll('[role="option"]')]
      return options.indexOf(option)
    })
    for (let step = 0; step < above; step++) await page.keyboard.press('ArrowDown')
    let selected = search.getByRole('option', { selected: true })
    await waitForText(selected, 'buttonGroup')
    assert.equal(await selected.getAttribute('data-docs-search-result'), '')
    assert.equal(await selected.locator('mark').first().textContent(), 'buttonGroup')
    let command = await searchInstall(search, 'npx shadcn@latest add @remixcn/button-group @remixcn/button')

    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Button Group')
    let opened = new URL(page.url())
    assert.equal(opened.pathname, href('docs/components/button-group/'))
    assert.notEqual(opened.hash, '', 'the section result opens its section, not the top of the page')
    await waitForHeadingInView(page, decodeURIComponent(opened.hash.slice(1)))
    assert.equal(await installationCommand(page), command)
  })

  it('says when nothing matches, and moves through the results with the arrow keys', async (t) => {
    let { page } = await open(t, button)

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('zzzz')
    await waitForText(search.getByRole('status'), 'No results found.')
    assert.equal(await search.getByRole('option').count(), 0)

    await page.keyboard.press('Control+a')
    await page.keyboard.type('registry')
    await waitForText(search.getByRole('option', { selected: true }), /^Registry$/)
    await page.keyboard.press('ArrowDown')
    let second = search.getByRole('option').nth(1)
    assert.equal(await second.getAttribute('aria-selected'), 'true')
    await page.keyboard.press('ArrowUp')
    assert.equal(await search.getByRole('option').first().getAttribute('aria-selected'), 'true')
  })

  // Regression: keys typed right after the Search button opened the search,
  // before its field took focus on the dialog's first frame, went to the
  // results list, and the query stayed empty; #103.
  it('keeps the keys typed before its field takes focus, from the Search button and Ctrl+K, with their results', async (t) => {
    let { page } = await open(t, button)
    let trigger = page.getByRole('button', { name: /Search the docs/ })

    for (let opening of ['button', 'shortcut']) {
      let frames = await holdFrames(page)
      if (opening === 'button') await trigger.click()
      else {
        await trigger.focus()
        await page.keyboard.press('Control+k')
      }
      await page.keyboard.type('select')
      await frames.release()

      let search = searchDialog(page)
      await search.waitFor()
      await settle(page)
      let field = search.getByRole('combobox')
      assert.equal(await field.inputValue(), 'select', `${opening}: the query keeps every key`)
      await searchReady(page)
      await waitForText(search.getByRole('option', { selected: true }), /^Select$/)
      await page.keyboard.press('ArrowDown')
      let second = search.getByRole('option').nth(1)
      assert.equal(await second.getAttribute('aria-selected'), 'true', `${opening}: the arrow keys still move`)
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await focusLeftDialogs(page)
      assert.ok(await isFocused(trigger), `${opening}: focus returns to the button`)
    }
  })

  it('loads the index once, when it first opens, under the base path, and sends nothing typed', async (t) => {
    let { page, problems } = await open(t, button)
    let requests = watchRequests(page)
    // The page has loaded and hydrated: nothing asked for the index yet.
    await page.getByRole('button', { name: /Search the docs/ }).waitFor()
    assert.deepEqual(requests.indexLoads(), [])

    for (let term of ['cascade', 'registry']) {
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type(term)
      await search.locator('[data-docs-search-result]').first().waitFor()
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await focusLeftDialogs(page)
    }

    assert.deepEqual(
      requests.indexLoads().map((url) => new URL(url).search),
      [''],
    )
    // Ignore static /assets/registry/... module prefetches from adjacent viewport links;
    // any search query or /docs/registry/ request while merely typing would still fail here.
    let assetsPrefix = `${href()}assets/`
    assert.deepEqual(
      requests.urls.filter(
        (url) => !new URL(url).pathname.startsWith(assetsPrefix) && /cascade|registry\b/i.test(decodeURIComponent(url)),
      ),
      [],
    )
    assert.deepEqual(problems, [])
  })

  it('finds pages by their titles when the index fails to load, and says so', async (t) => {
    await checkTitleFallback(t)
  })

  // Regression: the 404 came within five seconds of its request, but the wait
  // counted from before Ctrl+K and timed out on a loaded CI runner; #616.
  it('finds pages by their titles when the shortcut and the 404 are each slow, within their own five seconds', async (t) => {
    await checkTitleFallback(t, { shortcut: 3_000, answer: 2_500 })
  })
})

describe('the search shortcuts', () => {
  it('opens with Ctrl+K and ⌘K from the page, names only them on its button, and Escape returns focus where it was', async (t) => {
    let { page } = await open(t, button)

    let trigger = page.getByRole('button', { name: /Search the docs/ })
    assert.equal(await trigger.getAttribute('aria-keyshortcuts'), 'Control+K Meta+K')

    let link = page.locator('#docs-navigation').getByRole('link', { name: 'Select', exact: true })
    for (let shortcut of ['Control+k', 'Meta+k']) {
      await link.focus()
      await page.keyboard.press(shortcut)
      let search = await searchReady(page)
      assert.equal(await search.getByRole('combobox').inputValue(), '', `${shortcut} types nothing`)
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await page.waitForFunction(() => document.activeElement?.textContent === 'Select', null, { timeout: 5_000 })
      assert.ok(await isFocused(link))
    }
  })

  it('leaves / to the browser on the page, and to a text field, an example and the search query', async (t) => {
    let { page } = await open(t, button)
    let slashes = await watchSlashes(page)

    await page.locator('#docs-navigation').getByRole('link', { name: 'Select', exact: true }).focus()
    await page.keyboard.press('/')
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await page.keyboard.press('/')
    await settle(page)
    assert.equal(await searchDialog(page).isVisible(), false)

    let email = example(page, 'ButtonForm').getByLabel('Billing email')
    await email.scrollIntoViewIfNeeded()
    await email.fill('')
    await page.keyboard.press('/')
    assert.equal(await email.inputValue(), '/')
    await example(page, 'ButtonForm').getByRole('button').first().focus()
    await page.keyboard.press('/')
    await settle(page)
    assert.equal(await searchDialog(page).isVisible(), false)
    assert.deepEqual(await slashes(), [false, false, false, false])

    await page.locator('#docs-navigation').getByRole('link', { name: 'Select', exact: true }).focus()
    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('a/b')
    assert.equal(await search.getByRole('combobox').inputValue(), 'a/b')
  })

  it('leaves Ctrl+K to a dialog an example opens', async (t) => {
    let { page } = await open(t, href('docs/components/dialog/'))

    let trigger = page.locator('[data-docs-example] [data-docs-canvas]').getByRole('button').first()
    await trigger.scrollIntoViewIfNeeded()
    await trigger.click()
    let opened = page
      .getByRole('dialog')
      .filter({ hasNot: page.locator('[data-docs-menu]') })
      .first()
    await opened.waitFor()
    await page.keyboard.press('Control+k')
    await settle(page)
    assert.equal(await searchDialog(page).isVisible(), false)
  })

  it('opens with Ctrl+K and ⌘K at 390px, also from the open Menu, and gives focus back to the Menu button', async (t) => {
    let { page } = await open(t, button, { width: 390 })
    let slashes = await watchSlashes(page)
    assert.equal(await page.getByRole('button', { name: /Search the docs/ }).isVisible(), false)

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.press('Escape')
    await search.waitFor({ state: 'hidden' })

    let trigger = page.getByRole('button', { name: 'Menu' })
    let menu = page.getByRole('dialog', { name: 'Menu' })
    for (let shortcut of ['Meta+k', 'Control+k']) {
      await trigger.click()
      await menu.waitFor()
      await menu.getByRole('region', { name: 'Sections' }).getByRole('link').first().focus()
      await page.keyboard.press('/')
      await settle(page)
      assert.equal(await searchDialog(page).isVisible(), false, `/ leaves the Menu open before ${shortcut}`)
      assert.ok(await menu.isVisible())

      await page.keyboard.press(shortcut)
      search = await searchReady(page)
      await menu.waitFor({ state: 'hidden' })
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await page.waitForFunction(() => document.activeElement?.hasAttribute('data-docs-menu-trigger') === true, null, {
        timeout: 5_000,
      })
    }
    assert.deepEqual(await slashes(), [false, false])
  })
})
