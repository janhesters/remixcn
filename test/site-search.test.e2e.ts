// The site search on the static build, as GitHub Pages serves it: titles,
// headings and article text, the article index it loads once, its shortcuts
// and its focus. test/site.ts holds the build and the helpers.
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
import { alignBusyFixture, readSignal, signal, waitForSignal } from './search-busy-signal.ts'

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

const fallbackTracePrefix = '[search-fallback-trace]'
const fallbackTraceLimit = 40
const fallbackStages = [
  'page observers listening',
  'response wait started',
  'test sends Ctrl+K',
  'page got Ctrl+K',
  'Ctrl+K press returned',
  'dialog opened',
  'search ready',
  'browser sent the index request',
  'route got the index request',
  'route fulfilled the 404',
  'browser saw the index response',
  'response wait returned',
  'fallback notice shown',
  'test saw the fallback notice',
]

/**
 * Temporary: remove with the repair of the fallback test's CI timeout,
 * https://github.com/janhesters/remixcn/issues/616.
 *
 * Records when the fallback test's stages happen, from listeners that only
 * watch: the test's own steps, the Ctrl+K and dialog the page sees, the index
 * request, the route's 404 and the response the browser gets. A try that
 * fails, also one that ends its worker process, prints the timeline to stderr
 * once, where the job log keeps it even when the retry passes. A try that
 * passes prints nothing. An observation that fails becomes a stage of its own,
 * so the test's own error stays its result.
 */
async function traceSearchFallback(t: TestContext, page: Page) {
  let start = Date.now()
  let stages: { at: number; name: string }[] = []
  let passed = false
  let printed = false
  let failedAt: number | undefined
  let note = (name: string, at = Date.now()) => {
    if (stages.length < fallbackTraceLimit) stages.push({ at: Number.isFinite(at) ? at : Date.now(), name })
  }
  let fail = () => {
    if (failedAt !== undefined) return
    failedAt = Date.now()
    note('try failed', failedAt)
  }
  let isIndex = (url: string) => {
    try {
      return new URL(url).pathname === searchIndexUrl
    } catch {
      return false
    }
  }

  let print = () => {
    if (passed || printed) return
    printed = true
    try {
      let ordered = stages.toSorted((a, b) => a.at - b.at)
      let before = ordered.filter((stage) => stage.name !== 'try failed' && stage.at <= (failedAt ?? Infinity))
      let missing = fallbackStages.filter((name) => !stages.some((stage) => stage.name.startsWith(name)))
      let lines = [
        `the fallback test's try failed; temporary trace for #616, ms since it started`,
        ...ordered.map((stage) => `+${Math.round(stage.at - start)}ms ${stage.name}`),
        `last stage reached: ${before.at(-1)?.name ?? 'none'}`,
        `stages not reached: ${missing.join(', ') || 'none'}`,
      ]
      process.stderr.write(lines.map((line) => `${fallbackTracePrefix} ${line}\n`).join(''))
    } catch {}
  }
  // A wait that rejects while the test awaits another ends the worker process
  // before any cleanup runs. The monitor only watches: the process still ends.
  let crashed = () => {
    fail()
    print()
  }
  process.on('uncaughtExceptionMonitor', crashed)
  t.signal.addEventListener('abort', fail, { once: true })
  t.after(() => {
    process.off('uncaughtExceptionMonitor', crashed)
    print()
  })

  page.on('console', (message) => {
    let [prefix, at, ...name] = message.text().split(' ')
    if (prefix === fallbackTracePrefix) note(`${name.join(' ')} (page)`, Number(at))
  })
  page.on('request', (request) => {
    if (isIndex(request.url())) note(`browser sent the index request ${searchIndexUrl}`)
  })
  page.on('response', (response) => {
    if (isIndex(response.url())) note(`browser saw the index response ${response.status()}`)
  })
  page.on('requestfailed', (request) => {
    if (isIndex(request.url())) note(`index request failed ${request.failure()?.errorText ?? 'without a reason'}`)
  })

  try {
    await page.evaluate((prefix) => {
      let say = (name: string) => console.log(`${prefix} ${performance.timeOrigin + performance.now()} ${name}`)
      let pressed = (event: KeyboardEvent) => {
        if (!event.ctrlKey || event.key.toLowerCase() !== 'k') return
        say('page got Ctrl+K')
        document.removeEventListener('keydown', pressed, true)
      }
      document.addEventListener('keydown', pressed, true)
      let opened = false
      let observer = new MutationObserver(() => {
        let footer = document.querySelector('[data-docs-search-footer]')
        if (!opened && footer?.closest('dialog')?.open) {
          opened = true
          say('dialog opened')
        }
        if (footer?.textContent?.includes('didn’t load')) {
          say('fallback notice shown')
          observer.disconnect()
        }
      })
      observer.observe(document.documentElement, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['open'],
      })
    }, fallbackTracePrefix)
    note('page observers listening')
  } catch {
    note('page observers failed to start')
  }

  return {
    note,
    /** Wraps the try, so a failure gets its time in the timeline and keeps its own error. */
    async run(body: () => Promise<void>) {
      try {
        await body()
        passed = true
      } catch (error) {
        fail()
        throw error
      }
    },
  }
}

/**
 * Diagnostic for #616, observation only: records the fallback test's stages,
 * from the test, the browser's network events and the page itself, and writes
 * the timeline to the log once the test ends, whether it passed or failed.
 */
async function observeIndexLoad(t: TestContext, page: Page) {
  let start = Date.now()
  signal('search-start')
  let lines: string[] = []
  let note = (event: string, at = Date.now()) => lines.push(`${String(at - start).padStart(6)}ms ${event}`)
  t.after(() => {
    for (let name of alignBusyFixture ? ['busy-timer', 'busy-closed'] : ['busy-sent', 'busy-console']) {
      let seen = readSignal(name)
      if (seen) note(`busy fixture signal ${name} (as of the test's end)`, seen.at)
    }
    lines.sort((a, b) => parseInt(a) - parseInt(b))
    process.stderr.write(
      `[search-fallback-trace] ${new Date(start).toISOString()}\n${lines.map((line) => `[search-fallback-trace] ${line}`).join('\n')}\n`,
    )
  })
  page.on('console', (message) => {
    let text = message.text()
    if (!text.startsWith('[trace] ')) return
    let [at, ...rest] = text.slice(8).split(' ')
    note(`page: ${rest.join(' ')}`, Math.round(Number(at)))
  })
  let isIndex = (url: string) => new URL(url).pathname === searchIndexUrl
  page.on('request', (request) => isIndex(request.url()) && note(`request ${new URL(request.url()).pathname}`))
  page.on('response', (response) => isIndex(response.url()) && note(`response ${response.status()}`))
  page.on('requestfailed', (request) => isIndex(request.url()) && note(`requestfailed ${request.failure()?.errorText}`))
  page.on('requestfinished', (request) => isIndex(request.url()) && note('requestfinished'))
  page.on('pageerror', (error) => note(`pageerror ${error.message}`))
  page.on('crash', () => note('page crashed'))
  page.on('close', () => note('page closed'))
  await page.evaluate((indexPath) => {
    let say = (what: string) => console.log(`[trace] ${performance.timeOrigin + performance.now()} ${what}`)
    let active = () => {
      let element = document.activeElement
      return element ? `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}` : 'none'
    }
    say(
      `observing; ready=${document.documentElement.hasAttribute('data-ready')} active=${active()} visibility=${document.visibilityState} focus=${document.hasFocus()}`,
    )
    let captured = (event: KeyboardEvent) => {
      say(`keydown capture ${event.ctrlKey ? 'Ctrl+' : ''}${event.key} active=${active()}`)
      if (event.key === 'k') document.removeEventListener('keydown', captured, true)
    }
    let bubbled = (event: KeyboardEvent) => {
      say(`keydown bubbled ${event.ctrlKey ? 'Ctrl+' : ''}${event.key} handled=${event.defaultPrevented}`)
      if (event.key === 'k') window.removeEventListener('keydown', bubbled)
    }
    document.addEventListener('keydown', captured, true)
    window.addEventListener('keydown', bubbled)
    let fetchOf = window.fetch
    window.fetch = function (input: RequestInfo | URL, init?: RequestInit) {
      let url = new URL(input instanceof Request ? input.url : String(input), location.href)
      let index = url.pathname === indexPath
      if (index) {
        say(`fetch called ${url.pathname}`)
        window.fetch = fetchOf
      }
      let result = fetchOf.call(this, input, init)
      if (index)
        result.then(
          (response) => say(`fetch resolved ${response.status}`),
          (error) => say(`fetch rejected ${error}`),
        )
      return result
    }
    let seen = new Set<string>()
    let observer = new MutationObserver(() => {
      let dialog = document.querySelector('[role="dialog"][aria-label="Search the docs"], dialog[open]')
      let state = document.querySelector('[data-docs-search-index]')?.getAttribute('data-docs-search-index') ?? 'none'
      let footer = document.querySelector('[data-docs-search-footer]')?.textContent?.includes('didn’t load') ?? false
      for (let key of [`dialog=${Boolean(dialog)}`, `index=${state}`, `notice=${footer}`]) {
        if (seen.has(key)) continue
        seen.add(key)
        say(`dom ${key} active=${active()}`)
      }
      if (footer) observer.disconnect()
    })
    observer.observe(document, { subtree: true, childList: true, attributes: true, characterData: true })
  }, searchIndexUrl)
  note(`observing; aligned with the busy fixture=${alignBusyFixture}`)
  return { note: (event: string, at?: number) => note(event, at) }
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
    let { page, problems } = await open(t, href('docs/installation/'))
    let methods = page.getByRole('tablist', { name: 'Setup method' })
    let choose = async () => {
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type('every component needs the theme stylesheet')
      let result = search.getByRole('option', { selected: true })
      await waitForText(result, 'Installation')
      await waitForText(result, 'Manual')
      await page.keyboard.press('Enter')
      await search.waitFor({ state: 'hidden' })
    }

    await choose()
    await page.waitForURL((url) => url.hash === '#manual')
    await methods.getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    await waitForPanelInView(page, 'manual')

    await methods.getByRole('tab', { name: 'Command' }).click()
    await page.locator('[data-docs-install-panel="manual"]').waitFor({ state: 'hidden' })
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5_000 })

    await choose()
    await methods.getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    await waitForPanelInView(page, 'manual')
    assert.equal(new URL(page.url()).hash, '#manual')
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
    await page.keyboard.type('ButtonGroup')
    let section = search.locator('[data-docs-search-result]').filter({ hasText: 'ButtonGroup' }).first()
    await section.waitFor()
    // The page titled Button Group comes first, so the arrow keys move the highlight to the section.
    let above = await section.evaluate((option) => {
      let options = [...option.closest('[role="listbox"]')!.querySelectorAll('[role="option"]')]
      return options.indexOf(option)
    })
    for (let step = 0; step < above; step++) await page.keyboard.press('ArrowDown')
    let selected = search.getByRole('option', { selected: true })
    await waitForText(selected, 'ButtonGroup')
    assert.equal(await selected.getAttribute('data-docs-search-result'), '')
    assert.equal(await selected.locator('mark').first().textContent(), 'ButtonGroup')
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
    assert.deepEqual(
      requests.urls.filter((url) => /cascade|registry\b/i.test(decodeURIComponent(url))),
      [],
    )
    assert.deepEqual(problems, [])
  })

  it('finds pages by their titles when the index fails to load, and says so', async (t) => {
    let { page, problems } = await open(t, button)
    let trace = await traceSearchFallback(t, page)
    let timeline = await observeIndexLoad(t, page)
    await page.route(`**${searchIndexUrl}`, async (route) => {
      trace.note(`route got the index request ${searchIndexUrl}`)
      timeline.note('route handler entered')
      await route.fulfill({ status: 404, body: 'Not found' })
      trace.note('route fulfilled the 404')
      timeline.note('route.fulfill resolved')
    })
    timeline.note('route registered')
    if (alignBusyFixture) {
      signal('search-waiting')
      timeline.note('waiting for the busy fixture')
      let sent = await waitForSignal('busy-sent', 150_000)
      timeline.note(sent ? 'busy fixture evaluate sent' : 'busy fixture never started', sent?.at)
      let busy = await waitForSignal('busy-console', 1_000)
      timeline.note(busy ? 'busy fixture page said busy' : 'busy fixture page said nothing within 1 s', busy?.at)
    }
    await trace.run(async () => {
      // The notice can only show once the page has the 404, so its five seconds
      // start there: a stall before the answer fails on the response, a notice
      // that never renders fails on the footer (PR #270's CI run 46936221644).
      let refused = page.waitForResponse((response) => new URL(response.url()).pathname === searchIndexUrl)
      trace.note('response wait started')
      timeline.note('waitForResponse started')

      trace.note('test sends Ctrl+K')
      await page.keyboard.press('Control+k')
      trace.note('Ctrl+K press returned')
      timeline.note('keyboard.press resolved')
      let search = await searchReady(page)
      trace.note('search ready')
      timeline.note('searchReady resolved')
      assert.equal((await refused).status(), 404)
      trace.note('response wait returned')
      timeline.note('response awaited')
      await waitForText(search.locator('[data-docs-search-footer]'), 'the article index didn’t load')
      trace.note('test saw the fallback notice')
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
      timeline.note('test body done')
    })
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
