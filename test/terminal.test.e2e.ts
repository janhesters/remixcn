import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createTerminalExamples } from './fixtures/terminal/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'

const isModule = (url: URL) => /\.(ts|tsx|js)$/.test(url.pathname)

// Pages open with reduced motion, so panels move in 0s and running titles
// don't shimmer. With clock, page timers run only inside runFor. With hold,
// the page's modules wait for its release, so the test first reads the
// server's HTML.
async function open(t: TestContext, { clock = false, hold }: { clock?: boolean; hold?: Hold } = {}) {
  let examples = await createTerminalExamples()
  t.after(() => examples.close())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so a context the test opens closes first. In CI, the no-JavaScript test stalled in that close (#93, #198).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  if (clock) {
    await page.clock.install()
    await page.clock.pauseAt(Date.now() + 1000)
  }
  if (hold) {
    await hold.attach(page, isModule)
    // The module scripts wait, so the page never reaches DOMContentLoaded until they're released.
    await page.goto('/', { waitUntil: 'commit' })
    await page.waitForFunction(() => document.readyState !== 'loading')
  } else {
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  }
  async function newContext(options: BrowserContextOptions) {
    let context = await page
      .context()
      .browser()!
      .newContext({ baseURL: server.baseUrl, ...options })
    contexts.push(context)
    return context
  }
  return { page, server, newContext }
}

type Page = Awaited<ReturnType<typeof open>>['page']

/** The output of the demo's running command. */
const running = '[data-example="Terminal demo"] [data-slot="code-block-content"][aria-busy="true"]'

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function focusedText(page: Page) {
  return page.evaluate(() => document.activeElement?.textContent?.trim())
}

type Output = Awaited<ReturnType<ReturnType<Page['locator']>['elementHandle']>>

/**
 * The output a selector finds now, kept as that element. A selector for the
 * running output would find the next command's once this one ends.
 */
function pin(page: Page, selector: string): Promise<Output> {
  return page.locator(selector).elementHandle()
}

/** How far the element is scrolled from its last line, in pixels. */
function distanceFromEnd(output: Output) {
  return output.evaluate((node) => Math.round(node.scrollHeight - node.clientHeight - node.scrollTop))
}

function atEnd(page: Page, output: Output) {
  return page.waitForFunction((node) => node.scrollHeight - node.clientHeight - node.scrollTop <= 1, output)
}

/**
 * Waits from Node until `check` holds, for a page whose clock stands still,
 * where waitForFunction's animation frames never come.
 */
async function poll(check: () => Promise<boolean>, what: string) {
  for (let deadline = Date.now() + 5000; Date.now() < deadline;) {
    if (await check()) return
    await new Promise((resolve) => setTimeout(resolve, 20))
  }
  throw new Error(`Gave up waiting for ${what}`)
}

/** Releases the held clock a line's delay at a time, until `text` shows. */
async function streamUntil(page: Page, text: ReturnType<Page['getByText']>) {
  for (let step = 0; step < 100 && (await text.count()) === 0; step++) await page.clock.runFor(200)
  await text.waitFor()
}

/** The states the server renders, which hydration must keep. */
function states(page: Page) {
  return page
    .locator('[data-slot="trace-line"], [data-slot="trace-collapsible-trigger"], [data-slot="code-block-content"]')
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.getAttribute('data-slot'),
          node.getAttribute('data-status'),
          node.getAttribute('aria-expanded'),
          node.textContent?.trim().slice(0, 24),
        ].join(' '),
      ),
    )
}

describe('Terminal and Test Results examples', () => {
  it('open and close rows with Enter and Space, and scroll the output with the keyboard', async (t) => {
    let { page } = await open(t)
    let errorExample = example(page, 'Exit code')
    let lint = errorExample.getByRole('button', { name: 'pnpm lint exited with code 1' })
    let install = errorExample.getByRole('button', { name: 'Ran pnpm install' })

    await install.focus()
    await page.keyboard.press('Enter')
    assert.equal(await install.getAttribute('aria-expanded'), 'true')
    await errorExample.getByText('Lockfile is up to date').waitFor()
    await page.keyboard.press(' ')
    assert.equal(await install.getAttribute('aria-expanded'), 'false')

    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'pnpm lint exited with code 1 (failed)')
    assert.equal(await lint.getAttribute('aria-expanded'), 'true')

    // The output is the next tab stop. It starts at its last line, and the keyboard scrolls it.
    let output = await pin(page, `[id="${await lint.getAttribute('aria-controls')}"] [data-slot="code-block-content"]`)
    await page.keyboard.press('Tab')
    assert.equal(await output.evaluate((node) => node === document.activeElement), true)
    assert.ok((await distanceFromEnd(output)) <= 1)
    await page.keyboard.press('Home')
    await page.waitForFunction((node) => node.scrollTop === 0, output)
    await page.keyboard.press('End')
    await atEnd(page, output)

    let suites = example(page, 'Suites')
    let auth = suites.getByRole('button', { name: 'auth.test.ts, 3 tests' })
    await auth.focus()
    await page.keyboard.press('Enter')
    await suites.getByText('logs in with valid credentials').waitFor()
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'user-api.test.ts, 3 tests, 1 failed, 1 skipped')
  })

  it('keep a row open or closed when a listener cancels its change, before or after the row hears it', async (t) => {
    let { page } = await open(t)
    let rows = [
      example(page, 'Exit code').getByRole('button', { name: 'Ran pnpm install' }),
      example(page, 'Exit code').getByRole('button', { name: 'pnpm lint exited with code 1' }),
      example(page, 'Suites').getByRole('button', { name: /^Ran 8 tests/ }),
      example(page, 'Test results states').getByRole('button', { name: /^Ran 3 tests/ }),
    ]
    let before = await Promise.all(rows.map((row) => row.getAttribute('aria-expanded')))
    assert.deepEqual(before, ['false', 'true', 'true', 'false'])

    // A capture listener on the document runs before the row's own, and a bubbling one after it.
    for (let capture of [true, false]) {
      await page.evaluate((capture) => {
        let cancel = (event: Event) => event.preventDefault()
        document.addEventListener('remixcn:collapsible-change', cancel, { capture })
        Object.assign(window, {
          stopCancelling: () => document.removeEventListener('remixcn:collapsible-change', cancel, { capture }),
        })
      }, capture)
      for (let row of rows) {
        await row.click()
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      }
      await page.evaluate(() => (window as unknown as { stopCancelling: () => void }).stopCancelling())

      let after = await Promise.all(rows.map((row) => row.getAttribute('aria-expanded')))
      let phase = capture ? 'capture' : 'bubble'
      assert.deepEqual(after, before, `aria-expanded after clicks a ${phase} listener cancelled: ${after.join(', ')}`)
      assert.equal(await example(page, 'Exit code').getByText('Lockfile is up to date').isVisible(), false, phase)
      await example(page, 'Suites').getByText('Expected status 200, received 500').waitFor()
    }
  })

  it('stream the demo output, keep the place of a reader who scrolls back, and follow again from the end', async (t) => {
    // The clock holds the stream while each wheel scrolls. A line that follows while Chromium's compositor
    // still applies the wheel can undo the scroll on a busy machine; the browser tests cover those orders.
    let { page } = await open(t, { clock: true })
    let demo = example(page, 'Terminal demo')
    await demo.getByRole('button', { name: 'Replay' }).click()

    let test = demo.getByRole('button', { name: /^Running pnpm test/ })
    await streamUntil(page, demo.getByText('app/invoices/tax.test.ts'))
    assert.equal(await test.getAttribute('aria-expanded'), 'true')

    await streamUntil(page, demo.getByText('app/payments/reminders.test.ts'))
    let output = await pin(page, running)
    assert.ok((await distanceFromEnd(output)) <= 1)
    assert.ok(
      await output.evaluate((node) => node.scrollHeight - node.clientHeight > 4),
      'the output has older lines to scroll back to',
    )
    await output.hover()
    await page.mouse.wheel(0, -2000)
    await poll(async () => (await output.evaluate((node) => node.scrollTop)) === 0, 'the wheel to reach the top')

    await streamUntil(page, demo.getByText('app/reports/export.test.ts'))
    assert.equal(await output.evaluate((node) => node.scrollTop), 0)

    await page.mouse.wheel(0, 2000)
    await poll(async () => (await distanceFromEnd(output)) <= 1, 'the wheel to reach the end')
    await streamUntil(page, demo.getByText('Test Files  10 passed (10)'))
    await streamUntil(page, demo.getByText('Tests  57 passed (57)'))
    assert.ok((await distanceFromEnd(output)) <= 1)

    await streamUntil(page, demo.getByRole('button', { name: 'Ran pnpm build' }))
    await streamUntil(page, demo.getByText('Lint and tests pass'))
    let titles = await demo.locator('[data-slot="trace-title"]').allTextContents()
    assert.deepEqual(titles, ['Ran pnpm lint', 'Ran pnpm test', 'Ran pnpm build'])
  })

  it('stay back when a touch held at the end swipes toward older lines while output streams', async (t) => {
    let { page } = await open(t)
    if (page.context().browser()?.browserType().name() !== 'chromium') return // Touch input runs through Chromium's DevTools protocol only.
    let demo = example(page, 'Terminal demo')
    await demo.getByRole('button', { name: 'Replay' }).click()

    await demo.getByText('app/payments/reminders.test.ts').waitFor()
    let output = await pin(page, running)
    assert.ok((await distanceFromEnd(output)) <= 1)
    let box = (await output.boundingBox())!
    let from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }

    // The touch starts at the end, more lines arrive while it's held, then it swipes toward older lines.
    let cdp = await page.context().newCDPSession(page)
    try {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
      await demo.getByText('app/payments/matching.test.ts').waitFor()
      for (let step = 1; step <= 12; step++) {
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ ...from, y: from.y + step * 5 }],
        })
        await page.waitForTimeout(16)
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } finally {
      await cdp.detach()
    }

    let back = await distanceFromEnd(output)
    assert.ok(back > 20, `after the swipe, the output is ${back}px from the end`)
    await demo.getByText('Tests  57 passed (57)').waitFor()
    let distance = await distanceFromEnd(output)
    assert.ok(distance >= back, `the output went back to ${distance}px from the end`)
  })

  it('run the tests again, announce the results, and open on the failure', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Test results demo')
    let region = demo.locator('[data-slot="trace-announcer"]')
    assert.equal(await region.textContent(), '')

    await demo.getByRole('button', { name: 'Replay' }).click()
    await demo.getByRole('button', { name: 'Running pnpm test checkout (in progress)' }).waitFor()
    let results = demo.getByRole('button', { name: 'Ran 5 tests, 1 failed' })
    await results.waitFor({ timeout: 5_000 })
    assert.equal(await results.getAttribute('aria-expanded'), 'true')
    assert.equal(await region.textContent(), 'Ran 5 tests, 1 failed')
    await demo.getByText('Expected 2 charge attempts, received 1').waitFor()
  })

  it('render the first state on the server, keep it through hydration, and read without JavaScript', async (t) => {
    let hold = createHold(t)
    let { page, server, newContext } = await open(t, { hold })
    let before = await states(page)
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the first states come from the server')
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.deepEqual(await states(page), before)

    let staticPage = await (await newContext({ javaScriptEnabled: false })).newPage()
    await staticPage.goto('/')

    let terminal = example(staticPage, 'Terminal demo')
    await terminal.getByText('/invoices/:id').waitFor()
    // Replay is a plain button there: pressing it sends nothing and changes nothing.
    let replay = terminal.getByRole('button', { name: 'Replay' })
    assert.equal(await replay.getAttribute('type'), 'button')
    await replay.click()
    assert.equal(staticPage.url(), `${server.baseUrl}/`)
    await terminal.getByText('/invoices/:id').waitFor()

    let suites = example(staticPage, 'Suites')
    await suites.getByText('Expected status 200, received 500').waitFor()
    await suites.getByText('Exceeded timeout of 5000 ms for a test.').waitFor()
    assert.equal(await suites.getByRole('button', { name: /^Ran 8 tests/ }).getAttribute('type'), 'button')

    let serverOnly = example(page, 'Server only')
    let lint = serverOnly.getByRole('button', { name: /^pnpm lint exited/ })
    await lint.click()
    assert.equal(await lint.getAttribute('aria-expanded'), 'false')
  })

  it("pass axe's WCAG 2.2 A and AA rules in both color schemes, with rows open", async (t) => {
    let { page } = await open(t)
    await example(page, 'Terminal states')
      .getByRole('button', { name: /^pnpm typecheck exited/ })
      .click()
    await example(page, 'Test results states')
      .getByRole('button', { name: /^Ran 3 tests/ })
      .click()
    await example(page, 'Test results states')
      .getByRole('button', { name: /^Found no tests/ })
      .click()

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('keep the output left to right in right-to-left text', async (t) => {
    let { page } = await open(t)
    let output = page.locator('[aria-labelledby="direction"] [data-slot="code-block-content"]').first()
    assert.equal(await output.evaluate((node) => getComputedStyle(node).direction), 'ltr')
    let line = page.locator('[aria-labelledby="direction"] [data-slot="trace-line"]').first()
    assert.equal(await line.evaluate((node) => getComputedStyle(node).direction), 'rtl')
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let { width, overflowing } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
        }))
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
      }
    }
  })
})
