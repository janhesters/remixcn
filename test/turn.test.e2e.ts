import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createTurnExamples } from './fixtures/turn/server.tsx'
import { phase, probe, step, traceOnFailure, watchPage } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#423).
const it = probe('turn')

// Pages open with reduced motion. The clipboard records what it was asked to
// write, and the page records any dialog, which a script that ran from
// untrusted text would open. With clock, page timers run only inside runFor.
async function open(t: TestContext, { clock = false, hydrate = true } = {}) {
  phase(t, 'open: start')
  // First, so its teardown keeps a failed test's trace before the page closes.
  let trace = traceOnFailure(t)
  let examples = await step(t, 'create the turn examples', createTurnExamples)
  t.after(() => void examples.close())

  let server = await step(t, 'start the test server', () => createTestServer(examples.fetch))
  // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page
  // and server. So a context a test opens beside that page closes first: on Node 24.3.0 a connection
  // it keeps open, even one that never sent a request, holds the server's close (#423).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = watchPage(t, await step(t, "t.serve(): open the runner's page", () => t.serve(server)))
  let browser = page.context().browser()!
  /** Opens a page in a context of its own beside the runner's, recorded as `label`. */
  let newPage = async (label: string, options: BrowserContextOptions, { watchdog = true } = {}) => {
    let context = await step(t, `${label}: browser.newContext(${JSON.stringify(options)})`, () =>
      browser.newContext({ baseURL: server.baseUrl, ...options }),
    )
    contexts.push(context)
    return watchPage(t, await step(t, `${label}: context.newPage()`, () => context.newPage()), { label, watchdog })
  }
  await step(t, 'start the trace', () => trace.start(page))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    let writes: string[] = []
    Object.assign(window, { clipboardWrites: writes })
    navigator.clipboard.writeText = async (text: string) => void writes.push(text)
  })
  let dialogs: string[] = []
  page.on('dialog', (dialog) => {
    dialogs.push(dialog.message())
    void dialog.dismiss()
  })
  if (clock) {
    await page.clock.install()
    await page.clock.pauseAt(Date.now() + 1000)
  }
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  phase(t, 'open: navigated')
  if (hydrate) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    phase(t, 'open: hydrated')
  }
  return { page, newPage, dialogs }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, id: string) {
  return page.locator(`[data-example="${id}"]`).first()
}

function focusedLabel(page: Page) {
  return page.evaluate(() => {
    let element = document.activeElement
    return element?.getAttribute('aria-label') ?? element?.textContent?.trim() ?? null
  })
}

describe('AI Message, Checkpoint and Suggestion examples', () => {
  it('stream a reply that keeps its turn and the focus on Retry, then rate, copy and edit it from the keyboard', async (t) => {
    let { page, dialogs } = await open(t, { clock: true })
    let demo = example(page, 'AI Message demo')
    let reply = demo.locator('[data-from="assistant"]')
    let body = reply.locator('[data-slot="ai-message-body"]')

    await reply.getByRole('button', { name: 'Retry' }).focus()
    await page.keyboard.press('Enter')
    await page.clock.runFor(300)

    assert.equal(await body.getAttribute('aria-busy'), 'true')
    assert.equal(await reply.getByRole('button', { name: 'Good response' }).getAttribute('aria-disabled'), 'true')
    assert.equal(await focusedLabel(page), 'Retry')
    let partial = (await body.textContent()) ?? ''
    assert.ok(partial.length > 0 && !partial.includes('Esc closes it.'), partial)

    // A copy while it streams says so until its time is up, whatever chunks arrive.
    for (let index = 0; index < 3; index++) await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedLabel(page), 'Copy')
    await page.keyboard.press('Enter')
    let copied = reply.getByRole('button', { name: 'Copied' })
    await copied.waitFor()
    await page.clock.runFor(60)
    assert.notEqual(await body.textContent(), partial)
    assert.equal(await body.getAttribute('aria-busy'), 'true')
    assert.equal(await copied.count(), 1)
    assert.equal(await reply.locator('[data-slot="message-footer"] [role="status"]').first().textContent(), 'Copied')
    for (let index = 0; index < 3; index++) await page.keyboard.press('Tab')
    assert.equal(await focusedLabel(page), 'Retry')

    await page.keyboard.press('Enter')
    await page.clock.runFor(3000)
    assert.equal(await body.getAttribute('aria-busy'), null)
    assert.equal(await focusedLabel(page), 'Retry')
    // Markup in the text shows as text, and fenced code sits in a Code Block.
    assert.ok((await body.textContent())?.includes('Wrap the button in a <DialogTrigger>'))
    assert.equal((await body.locator('[data-slot="ai-message-code"] pre').textContent())?.trim(), 'remixcn add dialog')

    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedLabel(page), 'Good response')
    // Keyboard focus shows the action's name in a tooltip.
    assert.equal(await page.locator('[data-slot="tooltip-content"]:popover-open').textContent(), 'Good response')
    await page.keyboard.press('Space')
    assert.equal(await reply.getByRole('button', { name: 'Good response' }).getAttribute('aria-pressed'), 'true')

    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Enter')
    await reply.getByRole('button', { name: 'Copied' }).waitFor()
    let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
    assert.equal(writes.length, 2)
    assert.ok(writes[0] && writes[1]?.startsWith(writes[0]) && writes[1] !== writes[0], JSON.stringify(writes))
    assert.ok(writes[1]?.includes('remixcn add dialog'), writes[1])

    await demo.locator('[data-from="user"]').getByRole('button', { name: 'Edit' }).click()
    let field = demo.getByRole('textbox', { name: 'Message' })
    assert.equal(
      await field.inputValue(),
      'How do I add a settings dialog? It should open from the gear icon in the header.',
    )
    assert.equal(await field.evaluate((element) => element === document.activeElement), true)

    await field.fill('How do I open it from a link instead?')
    await page.keyboard.press('Enter')
    await page.clock.runFor(4000)
    assert.equal(
      await demo.locator('[data-from="user"] [data-slot="bubble-content"]').textContent(),
      'How do I open it from a link instead?',
    )
    assert.ok((await body.textContent())?.startsWith('This demo only knows one answer'))
    assert.equal(await reply.getByRole('button', { name: 'Good response' }).getAttribute('aria-pressed'), 'false')
    assert.deepEqual(dialogs, [])
  })

  it('keep the focus on an action while a reply grows chunk by chunk, and hear each action once it ends', async (t) => {
    let { page } = await open(t)
    let island = example(page, 'Streaming reply')
    let message = island.locator('[data-message-id="export"]')
    let good = message.getByRole('button', { name: 'Good response' })
    // A script's click, so the focus stays where the person left it.
    let next = () =>
      island.getByRole('button', { name: 'Next chunk' }).evaluate((button: HTMLElement) => button.click())

    await good.focus()
    let element = await good.elementHandle()
    await page.keyboard.press('Enter')
    assert.equal(await good.getAttribute('aria-disabled'), 'true')
    for (let index = 0; index < 6; index++) await next()

    assert.equal(
      await good.evaluate((node, before) => node === before && node === document.activeElement, element),
      true,
    )
    assert.equal(await message.locator('[data-slot="ai-message-body"]').getAttribute('aria-busy'), null)
    assert.equal(
      await message.locator('[data-slot="ai-message-code"] pre').textContent(),
      'bun run export --month 2026-11',
    )
    await page.keyboard.press('Enter')
    assert.equal(await good.getAttribute('aria-pressed'), 'true')
    await message.getByRole('button', { name: 'Retry' }).click()

    assert.deepEqual(await island.getByRole('list', { name: 'Actions' }).locator('li').allTextContents(), [
      'rate up',
      'retry export',
    ])
  })

  it('restore a checkpoint from the keyboard, keep the focus on it, and continue from there', async (t) => {
    let { page } = await open(t, { clock: true })
    let demo = example(page, 'Checkpoint demo')

    await demo.getByRole('button', { name: 'Restore to Button renamed' }).focus()
    await page.keyboard.press('Enter')

    let checkpoint = demo.locator('[data-slot="checkpoint"]')
    assert.equal(await checkpoint.count(), 1)
    assert.equal(await checkpoint.evaluate((element) => element === document.activeElement), true)
    assert.equal(await checkpoint.getByRole('status').textContent(), 'Restored to Button renamed')
    assert.equal(await demo.getByText('Update the docs to match.').count(), 0)

    await page.keyboard.press('Tab')
    assert.equal(await focusedLabel(page), 'Continue')
    await page.keyboard.press('Enter')
    await page.clock.runFor(200)
    assert.equal(await demo.getByRole('button', { name: 'Continue' }).getAttribute('aria-disabled'), 'true')
    assert.equal(await focusedLabel(page), 'Continue')
    await page.clock.runFor(2000)

    assert.equal(await demo.getByText('Updated the Button page to say Action.').count(), 1)
    assert.equal(await demo.getByRole('button', { name: 'Restore to Button renamed' }).count(), 1)
    assert.equal(await checkpoint.first().getByRole('status').textContent(), '')
    assert.equal(await focusedLabel(page), 'Continue')
  })

  it('send a picked suggestion or a typed message, and scroll a narrow row to the suggestion keyboard focus reaches', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Suggestion demo')

    await demo.getByRole('button', { name: 'Find unused dependencies' }).click()
    assert.ok((await demo.locator('[data-slot="message"]').allTextContents()).includes('Find unused dependencies'))
    await demo.getByRole('textbox', { name: 'Message' }).fill('Ship it')
    await page.keyboard.press('Enter')
    assert.equal(await demo.getByText('This demo only knows the suggestions. Pick one.').count(), 1)

    let log = example(page, 'Suggestion log')
    let row = log.getByRole('group', { name: 'Suggestions' })
    assert.equal(await row.getAttribute('data-scrollable'), 'end')
    await log.getByRole('button', { name: 'Fix the failing build' }).focus()
    for (let index = 0; index < 3; index++) await page.keyboard.press('Tab')
    assert.equal(await focusedLabel(page), 'Find unused dependencies')
    await page.waitForFunction(
      (element) => {
        let box = document.activeElement!.getBoundingClientRect()
        let frame = element!.getBoundingClientRect()
        return box.right <= frame.right + 1 && box.left >= frame.left - 1
      },
      await row.elementHandle(),
      { timeout: 5000 },
    )
    // The row marks its ends on the scroll event, which follows the scroll by a frame.
    await log.locator('[data-slot="suggestions"][data-scrollable="start"]').waitFor({ timeout: 5000 })
    await page.keyboard.press('Enter')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Space')

    assert.deepEqual(await log.getByRole('list', { name: 'Picks' }).locator('li').allTextContents(), [
      'Find unused dependencies',
      'Add a loading state',
    ])
  })

  it('show a suggestion with keyboard focus whole, wrapped and unfaded in a 320px window with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 720 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    let log = example(page, 'Suggestion log')
    let row = log.getByRole('group', { name: 'Suggestions' })
    let mask = () => row.evaluate((element) => getComputedStyle(element).maskImage)

    assert.notEqual(await mask(), 'none')
    await log.getByRole('button', { name: 'Fix the failing build' }).focus()
    for (let index = 0; index < 3; index++) await page.keyboard.press('Tab')
    assert.equal(await focusedLabel(page), 'Find unused dependencies')
    // The label and its 4px focus ring fit inside the row, which draws no fade over them.
    await page.waitForFunction(
      (element) => {
        let box = document.activeElement!.getBoundingClientRect()
        let frame = element!.getBoundingClientRect()
        return box.left - 4 >= frame.left - 0.5 && box.right + 4 <= frame.right + 0.5
      },
      await row.elementHandle(),
      { timeout: 5000 },
    )
    assert.equal(await mask(), 'none')
    // A label wider than the row wraps inside its button instead of spilling out of it.
    let spill = await page.evaluate(() => {
      let button = document.activeElement!
      return button.scrollWidth - button.clientWidth
    })
    assert.equal(spill, 0)

    await page.keyboard.press('Tab')
    assert.notEqual(await focusedLabel(page), 'Find unused dependencies')
    assert.notEqual(await mask(), 'none')
  })

  it('read as plain HTML without JavaScript, where a submit suggestion sends its form', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let plain = await newPage('plain', { javaScriptEnabled: false }, { watchdog: false })
    await plain.goto('/')

    let demo = example(plain, 'AI Message demo')
    assert.ok((await demo.textContent())?.includes('Wrap the button in a <DialogTrigger>'))
    assert.equal(await demo.getByRole('button', { name: 'Retry' }).isDisabled(), true)
    assert.equal(
      await example(plain, 'Checkpoint demo').getByRole('button', { name: 'Restore to Button renamed' }).isDisabled(),
      true,
    )
    assert.equal(
      await example(plain, 'Suggestion demo').getByRole('button', { name: 'Fix the failing build' }).isDisabled(),
      true,
    )

    await example(plain, 'Server only').getByRole('button', { name: 'Add a loading state' }).click()
    await plain.waitForURL(/\/echo/)
    assert.deepEqual(await plain.getByRole('list', { name: 'Fields' }).locator('li').allTextContents(), [
      'prompt: Add a loading state',
    ])
  })

  it('pass the WCAG checks in both themes, and fit a 320px window with text at 200%', async (t) => {
    let { page, dialogs } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }

    await page.setViewportSize({ width: 320, height: 720 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    let widths = await page.evaluate(() => ({
      page: document.documentElement.scrollWidth,
      window: document.documentElement.clientWidth,
    }))
    assert.ok(widths.page <= widths.window, JSON.stringify(widths))
    assert.deepEqual(dialogs, [])
  })
})
