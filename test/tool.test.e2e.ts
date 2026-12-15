import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createToolExamples } from './fixtures/tool/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'

interface OpenOptions {
  // Holds the entry module, so the page stays as the server rendered it until the test releases it.
  hold?: Hold
  // Stops the page's clock once it hydrated, so the demos' timers run only when the test moves it on.
  clock?: boolean
}

// Pages open with reduced motion, so panels move in 0s and running titles
// don't shimmer.
async function open(t: TestContext, { hold, clock = false }: OpenOptions = {}) {
  let examples = await createToolExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  let errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  if (hold) await hold.attach(page, '**/entry.ts*')
  if (clock) await page.clock.install()
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  if (!hold) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  if (clock) await page.clock.pauseAt(Date.now() + 60_000)
  return { page, server, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

async function withoutJavaScript(t: TestContext, page: Page, baseURL: string) {
  let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL })
  t.after(() => context.close())
  let staticPage = await context.newPage()
  await staticPage.goto('/')
  return staticPage
}

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

/** A row's title, apart from the live region that may say the same words. */
function title(root: ReturnType<typeof example>, text: string) {
  return root.locator('[data-slot="trace-title"]').getByText(text, { exact: true })
}

/** The focused element's rendered text, such as the answer a question shows, without the one it hides. */
function focusedText(page: Page) {
  return page.evaluate(() => (document.activeElement as HTMLElement | null)?.innerText.trim())
}

/** The states the server renders, which hydration must keep: each row, each button, and each question. */
function states(page: Page) {
  return page
    .locator(
      '[data-tool-state], [data-slot="trace-line"], [data-slot="tool-trigger"], [data-slot="trace-trigger"], [data-slot="stack-trace-trigger"], [data-slot="tool-content"], [data-slot="trace-content"], [data-slot="stack-trace-content"], [data-confirmation], [data-slot="confirmation-status"], [data-slot="confirmation-answer"]',
    )
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.getAttribute('data-slot'),
          node.getAttribute('data-tool-state'),
          node.getAttribute('data-status'),
          node.getAttribute('data-confirmation'),
          node.getAttribute('aria-expanded'),
          node.getAttribute('hidden'),
          node.textContent?.trim().slice(0, 32),
        ].join(' '),
      ),
    )
}

describe('Tool, Confirmation and Stack Trace examples', () => {
  it('render the first state on the server, keep it through hydration without errors, and stay still without JavaScript', async (t) => {
    let hold = createHold(t)
    let { page, server, errors } = await open(t, { hold })
    // The parser has read the whole page once it leaves "loading", before the held module could run.
    await page.waitForFunction(() => document.readyState !== 'loading')
    let before = await states(page)
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the first sample reads the server HTML')
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.deepEqual(await states(page), before)
    assert.deepEqual(errors, [])

    let staticPage = await withoutJavaScript(t, page, server.baseUrl)
    let tools = staticPage.locator('[data-example="Tool states"]')
    for (let title of [
      'Ran git status --short',
      'Failed to run bun run dev',
      'Denied rm -rf dist',
      'Running bun run test',
      'Waiting for approval to run bun run deploy:preview',
      'Waiting to run bun run format',
    ]) {
      await tools.getByText(title, { exact: true }).waitFor()
    }
    // Each line and trigger carries its call's state and status, and a closed row's detail is in the page, hidden.
    let called = (selector: string) =>
      tools
        .locator(selector)
        .evaluateAll((nodes) =>
          nodes.map((node) => `${node.getAttribute('data-tool-state')} ${node.getAttribute('data-status')}`),
        )
    assert.deepEqual(await called('[data-slot="tool-trigger"]'), ['output-available null', 'output-error error'])
    assert.deepEqual(await called('[data-slot="trace-line"][data-tool-state]'), [
      'output-available null',
      'output-error error',
      'output-denied null',
      'input-available running',
      'approval-requested pending',
      'input-available pending',
    ])
    let detail = tools.getByText('Command timed out after 120 seconds.')
    assert.equal(await detail.count(), 1)
    assert.equal(await detail.isVisible(), false)
    let frames = staticPage.locator('[data-example="Frames"]')
    await frames.getByRole('link', { name: 'formatInvoice in app/lib/billing.ts:42' }).waitFor()
    let question = staticPage.locator('[data-example="Confirmation states"]')
    for (let name of ['Deny', 'Approve']) {
      assert.equal(await question.getByRole('button', { name }).isDisabled(), true, name)
    }
    // Each question is named by its title, described only when it has a description, and answered ones show their answer in place of buttons.
    let pending = question.getByRole('group', { name: 'Run bun run deploy:preview?' })
    await pending.waitFor()
    let pendingDescriptionId = await pending.getAttribute('aria-describedby')
    assert.ok(pendingDescriptionId)
    assert.equal(
      await staticPage.locator(`[id="${pendingDescriptionId}"]`).innerText(),
      'It uploads this branch to a preview server.',
    )
    for (let [name, answer] of [
      ['Run bun install?', 'Approved'],
      ['Run rm -rf dist?', 'Denied'],
    ] as const) {
      let answered = question.getByRole('group', { name })
      assert.equal(await answered.getAttribute('aria-describedby'), null, name)
      assert.equal(await answered.getByRole('status').innerText(), answer)
      assert.equal(await answered.getByRole('button').count(), 0, name)
    }

    // A question the page renders outside any client entry never runs, so its buttons stay disabled.
    let serverOnly = page.locator('[data-example="Server only"]')
    assert.equal(await serverOnly.getByRole('button', { name: 'Approve' }).isDisabled(), true)
    let row = serverOnly.getByRole('button', { name: /^Failed: TypeError/ })
    await row.click()
    assert.equal(await row.getAttribute('aria-expanded'), 'false')
    let frame = serverOnly.getByText('formatInvoice in app/lib/billing.ts:42')
    assert.equal(await frame.count(), 1, 'the closed frames stay in the page')
    assert.equal(await frame.isVisible(), false)
  })

  it('name each tool row by its title and status, and open it with Enter and Space to its input and result', async (t) => {
    let { page } = await open(t)
    let tools = example(page, 'Tool states')

    await tools.getByText('Running bun run test (in progress)', { exact: true }).waitFor()
    await tools.getByText('Waiting for approval to run bun run deploy:preview (not started)', { exact: true }).waitFor()
    let failed = tools.getByRole('button', { name: 'Failed to run bun run dev (failed)', exact: true })
    await failed.focus()
    await page.keyboard.press('Enter')
    assert.equal(await failed.getAttribute('aria-expanded'), 'true')
    await tools.getByText('Command timed out after 120 seconds.').waitFor()
    await page.keyboard.press(' ')
    assert.equal(await failed.getAttribute('aria-expanded'), 'false')

    let call = example(page, 'Input and output')
    let called = call.getByRole('button', { name: 'Called lookupInvoice' })
    assert.equal(await called.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(await call.locator('[data-slot="code-block-title"]').allTextContents(), ['Input', 'Output'])
    // The row's two Code Blocks scroll by keyboard, so they're the next tab stops.
    await called.focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-slot')), 'code-block-content')
  })

  it("keep a failed call's color on a trigger with its own text while the pointer is over it", async (t) => {
    let { page } = await open(t)
    let color = (locator: ReturnType<Page['locator']>) => locator.evaluate((node) => getComputedStyle(node).color)
    let done = page.locator('[data-server-done]')
    let failed = page.locator('[data-server-failed]')
    let destructive = await page.evaluate(() => {
      let probe = document.body.appendChild(document.createElement('span'))
      probe.style.color = 'var(--destructive)'
      let value = getComputedStyle(probe).color
      probe.remove()
      return value
    })

    let doneAtRest = await color(done)
    await done.hover()
    assert.notEqual(await color(done), doneAtRest, 'a done call brightens under the pointer')

    assert.equal(await color(failed), destructive)
    await failed.hover()
    assert.equal(await color(failed), destructive)
  })

  it('play the tool demo with an announcement per finished call, and play it again', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Tool demo')

    // Watch from before the click, so a slow round trip can't miss the first announcement.
    await demo.evaluate((root) => {
      let seen: string[] = []
      ;(window as unknown as { seen: string[] }).seen = seen
      new MutationObserver((records) => {
        let announcer = root.querySelector('[data-slot="trace-announcer"]')
        if (announcer && records.some((record) => announcer.contains(record.target))) {
          seen.push(announcer.textContent ?? '')
        }
      }).observe(root, { childList: true, characterData: true, subtree: true })
    })
    await demo.getByRole('button', { name: 'Send message' }).click()
    await demo.getByText('Node 24 and npm 11 are installed. pnpm is not.').waitFor({ timeout: 10_000 })
    await demo
      .locator('[data-slot="trace-announcer"]', { hasText: 'Failed to run pnpm --version (failed)' })
      .waitFor({ state: 'attached' })
    let seen = await page.evaluate(() => (window as unknown as { seen: string[] }).seen)
    assert.deepEqual(
      seen.filter((text) => text !== ''),
      ['Ran node --version', 'Ran npm --version', 'Failed to run pnpm --version (failed)'],
    )

    let failed = demo.getByRole('button', { name: 'Failed to run pnpm --version (failed)', exact: true })
    await failed.click()
    await demo.getByText('command not found: pnpm').waitFor()

    await demo.getByRole('button', { name: 'Replay' }).click()
    await demo.getByRole('button', { name: 'Running node --version (in progress)', exact: true }).waitFor()
    assert.equal(await demo.getByRole('button', { name: /^Ran / }).count(), 0)
  })

  it('send one decision for a real double click and for Enter pressed twice, and tie each to its approval', async (t) => {
    let { page } = await open(t)
    let log = example(page, 'Decision log')
    let decisions = log.getByRole('list', { name: 'Decisions' }).getByRole('listitem')
    let group = log.getByRole('group', { name: 'Run bun run deploy:preview (round 1)?' })

    assert.equal((await group.getAttribute('aria-describedby')) !== null, true)
    // The second press of a double click lands where the button was, so the page takes focus, as with any click there.
    await group.getByRole('button', { name: 'Approve' }).dblclick()
    assert.deepEqual(await decisions.allTextContents(), ['approval-1: approved'])
    assert.equal(await group.getAttribute('data-confirmation'), 'approved')
    assert.equal(await group.getByRole('status').innerText(), 'Approved')
    assert.equal(await group.getByRole('button').count(), 0, 'both buttons hide')

    await log.getByRole('button', { name: 'Ask again' }).click()
    let next = log.getByRole('group', { name: 'Run bun run deploy:preview (round 2)?' })
    await next.getByRole('button', { name: 'Deny' }).focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    assert.deepEqual(await decisions.allTextContents(), ['approval-1: approved', 'approval-2: denied'])
    assert.equal(await focusedText(page), 'Denied')
  })

  it('approve and deny in the confirmation demo with the keyboard, and run or skip the call', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Confirmation demo')

    await demo.getByRole('button', { name: 'Send message' }).click()
    let question = demo.getByRole('group', { name: 'Run rm -rf dist?' })
    await question.getByRole('button', { name: 'Approve' }).focus()
    await page.keyboard.press('Enter')
    await title(demo, 'Running rm -rf dist').waitFor()
    assert.equal(await focusedText(page), 'Approved')
    await demo.getByText('Removed the dist folder.').waitFor()
    await title(demo, 'Ran rm -rf dist').waitFor()

    await demo.getByRole('button', { name: 'Reset' }).click()
    await demo.getByRole('button', { name: 'Send message' }).click()
    await question.getByRole('button', { name: 'Deny' }).click()
    await title(demo, 'Denied rm -rf dist').waitFor()
    await demo.getByText('Okay, I left the dist folder in place.').waitFor()
    assert.equal(await demo.getByText(/^Running/).count(), 0)
  })

  it('open a stack to your frames, as links, then the framework frames, with the keyboard', async (t) => {
    let { page } = await open(t)
    let frames = example(page, 'Frames')

    let row = frames.getByRole('button', { name: /^Failed: TypeError: Cannot read properties/ })
    assert.equal(await row.getAttribute('aria-expanded'), 'true')
    let link = frames.getByRole('link', { name: 'formatInvoice in app/lib/billing.ts:42' })
    assert.equal(await link.getAttribute('href'), '#app/lib/billing.ts:42')

    await row.focus()
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'formatInvoice in app/lib/billing.ts:42')
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'InvoiceRow in app/ui/public/invoice-row.tsx:18')
    await page.keyboard.press('Tab')
    let framework = frames.getByRole('button', { name: '3 framework frames' })
    assert.equal(await framework.evaluate((node) => node === document.activeElement), true)
    await page.keyboard.press('Enter')
    await frames.getByText('at diffChildren').waitFor()

    await row.focus()
    await page.keyboard.press('Enter')
    assert.equal(await row.getAttribute('aria-expanded'), 'false')
    assert.equal(await link.count(), 0)
  })

  it('play the stack trace demo, where the failed call keeps the row a reader opened from the keyboard while it ran', async (t) => {
    let { page } = await open(t, { clock: true })
    let demo = example(page, 'Stack Trace demo')

    // The demo starts the reset at 300 ms, ends it at 1200 ms, starts the seed at 1500 ms and fails it at 2400 ms.
    await demo.getByRole('button', { name: 'Send message' }).click()
    await page.clock.runFor(1500)
    let running = await demo.getByRole('button', { name: /^Running bun run db:seed/ }).elementHandle()
    assert.ok(running)
    await running.focus()
    await page.keyboard.press('Enter')
    assert.equal(await running.getAttribute('aria-expanded'), 'true')
    assert.equal(await title(demo, 'Failed to run bun run db:seed').count(), 0, 'the seed still runs')

    await page.clock.runFor(900)
    await title(demo, 'Failed to run bun run db:seed').waitFor()
    assert.equal(await running.evaluate((node) => node.isConnected && node === document.activeElement), true)
    assert.equal(await running.getAttribute('aria-expanded'), 'true')
    await demo.getByText(/^TypeError: Cannot read properties of undefined/).waitFor()
    await demo.getByText('seedUsers in db/seed.ts:27').waitFor()
    await page.clock.runFor(300)
    await demo.getByText(/^The migrations ran/).waitFor()
    await demo.getByRole('button', { name: 'Ran bun run db:reset', exact: true }).waitFor()
    await demo.getByRole('button', { name: '4 framework frames' }).waitFor()
  })

  it("pass axe's WCAG 2.2 A and AA rules in both color schemes, with rows open and questions answered", async (t) => {
    let { page } = await open(t)
    await example(page, 'Tool states')
      .getByRole('button', { name: /^Ran git status/ })
      .click()
    await example(page, 'Decision log').getByRole('button', { name: 'Deny' }).click()
    await example(page, 'Frames').getByRole('button', { name: '3 framework frames' }).click()
    await example(page, 'Confirmation demo').getByRole('button', { name: 'Send message' }).click()

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await example(page, 'Tool states')
      .getByRole('button', { name: /^Ran git status/ })
      .click()
    await example(page, 'Frames').getByRole('button', { name: '3 framework frames' }).click()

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
