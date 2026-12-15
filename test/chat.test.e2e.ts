import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createChatExamples } from './fixtures/chat/server.tsx'
import { phase, probe, step, traceContext, traceOnFailure, watchPage } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#327).
const it = probe('chat')

// Pages open with reduced motion, so smooth scrolls end at once. The
// clipboard records what it was asked to write, and the page records any
// dialog, which a script that ran from untrusted text would open. With
// pausedClock, the demo's timers wait for the test's runFor.
async function open(t: TestContext, { hydrate = true, pausedClock = false } = {}) {
  phase(t, 'open: start')
  // First, so its teardown keeps a failed test's trace before the page closes.
  let trace = traceOnFailure(t)
  let examples = await step(t, 'create the chat examples', createChatExamples)
  t.after(() => void examples.close())

  let server = await step(t, 'start the test server', () => createTestServer(examples.fetch))
  // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page
  // and server. So a context a test opens beside that page closes first: on Node 24.3.0 a connection
  // it keeps open, even one that never sent a request, holds the server's close (#327).
  // Each keeps its trace before its context closes.
  let contexts: { context: BrowserContext; stopTrace: () => Promise<void> }[] = []
  t.after(() =>
    Promise.all(
      contexts.map(async ({ context, stopTrace }) => {
        await stopTrace()
        await context.close()
      }),
    ),
  )
  let page = watchPage(t, await step(t, "t.serve(): open the runner's page", () => t.serve(server)))
  let browser = page.context().browser()!
  /** Opens a page in a context of its own beside the runner's, recorded and traced as `label`. */
  let newPage = async (label: string, options: BrowserContextOptions, { watchdog = true } = {}) => {
    let context = await step(t, `${label}: browser.newContext(${JSON.stringify(options)})`, () =>
      browser.newContext({ baseURL: server.baseUrl, ...options }),
    )
    let entry = { context, stopTrace: async () => {} }
    contexts.push(entry)
    entry.stopTrace = await step(t, `${label}: start the trace`, () => traceContext(t, context, label))
    return watchPage(t, await step(t, `${label}: context.newPage()`, () => context.newPage()), { label, watchdog })
  }
  await step(t, 'start the trace', () => trace.start(page))
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    let writes: string[] = []
    Object.assign(window, { clipboardWrites: writes })
    navigator.clipboard.writeText = async (text: string) => void writes.push(text)
  })
  let dialogs: string[] = []
  let errors: string[] = []
  page.on('dialog', (dialog) => {
    dialogs.push(dialog.message())
    void dialog.dismiss()
  })
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  if (pausedClock) await page.clock.install()
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  phase(t, 'open: navigated')
  if (hydrate) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    phase(t, 'open: hydrated')
  }
  if (pausedClock) {
    // The transcripts' opening scroll runs on animation frames, before the clock stops.
    await page.clock.runFor(500)
    await page.clock.pauseAt(Date.now() + 60_000)
  }
  return { page, newPage, dialogs, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

function example(page: Page, id: string) {
  return page.locator(`[data-example="${id}"]`).first()
}

function viewport(demo: Locator) {
  return demo.locator('[data-slot="message-scroller-viewport"]')
}

function status(demo: Locator, value: string) {
  return demo.locator(`[data-slot="chat"][data-status="${value}"]`).waitFor({ state: 'attached', timeout: 10_000 })
}

function scrollTop(locator: Locator) {
  return locator.evaluate((element) => element.scrollTop)
}

// The scroll position once it moved as expected and then held for 200ms.
async function settledScrollTop(page: Page, locator: Locator, moved: (top: number) => boolean) {
  let last = NaN
  let steady = 0
  for (let attempt = 0; attempt < 200; attempt++) {
    let top = await scrollTop(locator)
    steady = top === last ? steady + 1 : 0
    last = top
    if (moved(top) && steady >= 8) return top
    await page.waitForTimeout(25)
  }
  assert.fail(`the scroll position settles, last at ${last}`)
}

function atEnd(locator: Locator) {
  return locator.evaluate((element) => Math.abs(element.scrollHeight - element.clientHeight - element.scrollTop) <= 1)
}

// A row's top inside the visible part of its viewport.
function rowTop(demo: Locator, id: string) {
  return viewport(demo).evaluate(
    (element, messageId) =>
      Math.round(
        (element.querySelector(`[data-message-id="${messageId}"]`)?.getBoundingClientRect().top ?? NaN) -
          element.getBoundingClientRect().top,
      ),
    id,
  )
}

async function until(page: Page, condition: () => boolean | Promise<boolean>, message: string, attempts = 200) {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await condition()) return
    await page.waitForTimeout(25)
  }
  assert.fail(message)
}

// With the clock paused, the scroller follows a chunk only once the browser reports its resize and the clock then
// runs the animation frame it asked for. A resize reported after the test's last runFor waits for a frame that never
// comes (#1034), so this steps the clock one frame at a time and gives the browser a moment to render after each.
async function untilFrames(page: Page, condition: () => Promise<boolean>, message: string, frames = 20) {
  for (let frame = 0; frame < frames; frame++) {
    if (await condition()) return
    await page.clock.runFor(16)
    await page.waitForTimeout(25)
  }
  if (await condition()) return
  assert.fail(message)
}

function focusedLabel(page: Page) {
  return page.evaluate(() => {
    let element = document.activeElement
    return element?.getAttribute('aria-label') ?? element?.textContent?.trim() ?? null
  })
}

const first = 'Add a dark mode toggle to the settings page.'
const second = 'Make it follow the system setting by default.'

describe('Chat examples', () => {
  it('sends a suggestion, waits, streams the reply, then starts the next question near the top and follows its reply to the end', async (t) => {
    let { page, errors } = await open(t)
    let demo = example(page, 'Chat demo')

    assert.equal(await demo.getByText('What should we build?').count(), 1)
    await demo.getByRole('button', { name: first }).click()
    await status(demo, 'submitted')
    assert.equal(await demo.locator('[data-slot="chat-pending"]').textContent(), 'Thinking…')
    assert.equal(
      await demo.locator('[data-slot="bubble-content"]').first().textContent(),
      'Add a dark mode toggle to the settings page.',
    )
    // The field keeps the focus, ready for the next message.
    assert.equal(
      await demo.getByRole('textbox', { name: 'Message' }).evaluate((node) => node === document.activeElement),
      true,
    )

    await status(demo, 'streaming')
    let reply = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-1-reply"] [data-slot="ai-message-body"]',
    )
    assert.equal(await reply.getAttribute('aria-busy'), 'true')
    assert.equal(await demo.locator('[data-slot="chat-pending"]').count(), 0)
    await status(demo, 'ready')
    assert.equal(await reply.getAttribute('aria-busy'), null)
    assert.ok((await reply.locator('[data-slot="ai-message-code"] pre').textContent())?.includes('mix={radioGroup()}'))
    assert.equal(await demo.getByRole('button', { name: first }).count(), 0)

    await demo.getByRole('button', { name: second }).click()
    await status(demo, 'submitted')
    // The new question starts near the top, with a peek of the reply before it.
    await until(page, async () => (await rowTop(demo, 'turn-2-question')) < 120, 'the question moves up')
    let top = await rowTop(demo, 'turn-2-question')
    assert.ok(top >= 40, String(top))
    assert.equal(await demo.locator('[data-slot="message-scroller-button"]').getAttribute('data-active'), 'false')

    await status(demo, 'ready')
    assert.ok(await atEnd(viewport(demo)), 'the finished reply ends at the bottom of the view')
    assert.deepEqual(errors, [])
  })

  it('stays where the reader scrolled back while a reply streams, then jumps to the latest message, also while the same reply streams, and follows it', async (t) => {
    // The reply's chunks wait for the test's clock, so the real wheel scroll settles while the reply is still open.
    let { page } = await open(t, { pausedClock: true })
    let demo = example(page, 'Saved thread')
    let transcript = viewport(demo)
    let reply = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-1-reply"] [data-slot="ai-message-body"]',
    )
    let replyLength = async () => ((await reply.textContent()) ?? '').length

    await until(page, () => atEnd(transcript), 'the saved thread opens at its end')
    await demo.getByRole('button', { name: first }).click()
    await page.clock.runFor(700)
    await status(demo, 'streaming')
    let box = await transcript.boundingBox()
    assert.ok(box)
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    let start = await scrollTop(transcript)
    await page.mouse.wheel(0, -400)
    // WebKit and Firefox animate a wheel scroll over a few frames, so the reader's place is where it settles.
    let reading = await settledScrollTop(page, transcript, (top) => top < start - 100)
    assert.equal(
      await demo.locator('[data-slot="chat"]').getAttribute('data-status'),
      'streaming',
      'the reader scrolls back while the reply streams',
    )

    // More chunks arrive below the reader, then the reply ends.
    let shown = await replyLength()
    await page.clock.runFor(200)
    assert.ok((await replyLength()) > shown, 'more chunks arrive after the reader scrolled back')
    let during = await scrollTop(transcript)
    assert.ok(Math.abs(during - reading) <= 1, `the view stays while the reply streams: ${reading} became ${during}`)
    await page.clock.runFor(5000)
    await status(demo, 'ready')
    let after = await scrollTop(transcript)
    assert.ok(Math.abs(after - reading) <= 1, `the view stays once the reply ends: ${reading} became ${after}`)
    await page.clock.resume()
    let latest = demo.getByRole('button', { name: 'Scroll to the latest message' })
    assert.equal(await latest.getAttribute('data-active'), 'true')

    await latest.click()
    await until(page, () => atEnd(transcript), 'the button scrolls to the latest message')
    await until(page, async () => (await latest.getAttribute('data-active')) === 'false', 'the button goes away')

    // The next reply: the reader scrolls back while it streams, and jumps to it before it ends.
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000)
    let next = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-2-reply"] [data-slot="ai-message-body"]',
    )
    await demo.getByRole('button', { name: second }).click()
    await page.clock.runFor(700)
    await status(demo, 'streaming')
    let nextStart = await scrollTop(transcript)
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.wheel(0, -400)
    await settledScrollTop(page, transcript, (top) => top < nextStart - 100)
    await until(page, async () => (await latest.getAttribute('data-active')) === 'true', 'the button shows again')

    await latest.click()
    await until(page, () => atEnd(transcript), 'the button scrolls to the reply while it streams')
    assert.equal(
      await demo.locator('[data-slot="chat"]').getAttribute('data-status'),
      'streaming',
      'the reader jumps while the same reply still streams',
    )
    // Back at the live edge, the rest of the same reply is followed to its end.
    let jumped = ((await next.textContent()) ?? '').length
    let jumpedTop = await scrollTop(transcript)
    await page.clock.runFor(200)
    assert.ok(((await next.textContent()) ?? '').length > jumped, 'more chunks arrive after the jump')
    // The chunks grow the reply, so following them moves the view down from where the jump left it.
    await untilFrames(
      page,
      async () => (await scrollTop(transcript)) > jumpedTop && (await atEnd(transcript)),
      'the view follows the chunks after the jump',
    )
    assert.equal(
      await demo.locator('[data-slot="chat"]').getAttribute('data-status'),
      'streaming',
      'the view reaches the live edge while the same reply still streams',
    )
    await page.clock.runFor(5000)
    await status(demo, 'ready')
    await page.clock.resume()
    await until(page, () => atEnd(transcript), 'the reply is followed to the end')
    await until(page, async () => (await latest.getAttribute('data-active')) === 'false', 'the button goes away')
  })

  it('types, stops and retries a reply from the keyboard, keeps its focus, copies it and puts the question back with Edit', async (t) => {
    let { page, dialogs } = await open(t, { pausedClock: true })
    let demo = example(page, 'Chat demo')
    let field = demo.getByRole('textbox', { name: 'Message' })

    await field.click()
    await page.keyboard.type('Show <img src=x onerror="alert(1)">')
    await page.keyboard.press('Shift+Enter')
    await page.keyboard.type('as text')
    await page.keyboard.press('Enter')
    let question = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-1-question"] [data-slot="bubble-content"]',
    )
    assert.equal(await question.textContent(), 'Show <img src=x onerror="alert(1)">\nas text')
    assert.equal(
      await demo.locator('[data-slot="message-scroller-item"][data-message-id="turn-1-question"] img').count(),
      0,
    )

    await status(demo, 'submitted')
    await page.clock.runFor(600)
    await status(demo, 'streaming')
    let stop = demo.getByRole('button', { name: 'Stop' })
    await stop.focus()
    await page.keyboard.press('Enter')
    await status(demo, 'ready')
    let reply = demo.locator('[data-slot="message-scroller-item"][data-message-id="turn-1-reply"]')
    assert.equal(await reply.locator('[data-slot="chat-stopped"]').textContent(), 'Stopped')
    assert.equal(await stop.count(), 0)
    assert.equal(await field.evaluate((node) => node === document.activeElement), true)
    let stopped = (await reply.locator('[data-slot="ai-message-body"]').textContent()) ?? ''

    await reply.getByRole('button', { name: 'Retry' }).focus()
    await page.keyboard.press('Enter')
    await status(demo, 'streaming')
    assert.equal(await focusedLabel(page), 'Retry')
    assert.equal(await reply.locator('[data-slot="chat-stopped"]').count(), 0)
    await page.clock.runFor(2000)
    await status(demo, 'ready')
    await page.clock.resume()
    assert.equal(await focusedLabel(page), 'Retry')
    let full = (await reply.locator('[data-slot="ai-message-body"]').textContent()) ?? ''
    assert.ok(full.length > stopped.length && full.includes('press Reset to start over'), full)

    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedLabel(page), 'Copy')
    await page.keyboard.press('Enter')
    await reply.getByRole('button', { name: 'Copied' }).waitFor()
    let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
    assert.deepEqual(writes, [full])

    await demo
      .locator('[data-slot="message-scroller-item"][data-message-id="turn-1-question"]')
      .getByRole('button', { name: 'Edit' })
      .click()
    assert.equal(await field.inputValue(), 'Show <img src=x onerror="alert(1)">\nas text')
    assert.equal(await field.evaluate((node) => node === document.activeElement), true)
    assert.equal(await demo.getByRole('button', { name: 'Send' }).isDisabled(), false)
    assert.deepEqual(dialogs, [])
  })

  it('keeps a reply stopped before its first chunk, with Retry to answer the same turn', async (t) => {
    let { page } = await open(t, { pausedClock: true })
    let demo = example(page, 'Chat demo')

    await demo.getByRole('button', { name: first }).click()
    await status(demo, 'submitted')
    await demo.getByRole('status').filter({ hasText: 'Thinking…' }).waitFor()
    await demo.getByRole('button', { name: 'Stop' }).click()
    await status(demo, 'ready')
    await page.clock.runFor(3000)

    let reply = demo.locator('[data-slot="message-scroller-item"][data-message-id="turn-1-reply"]')
    assert.equal(await reply.locator('[data-slot="chat-stopped"]').textContent(), 'Stopped')
    assert.equal(await demo.locator('[data-slot="chat-pending"]').count(), 0)
    assert.equal(await demo.locator('[data-slot="chat"]').getAttribute('data-status'), 'ready')
    // Nothing arrived, so there's nothing to copy or rate: the turn offers Retry alone.
    assert.deepEqual(
      await reply
        .locator('[data-slot="message-footer"] button')
        .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-label'))),
      ['Retry'],
    )

    // The retried reply keeps its row, and the live region reads it once it's whole.
    let region = demo.locator('[data-slot="message-scroller-status"]')
    await region.evaluate((node) => {
      let heard: string[] = []
      new MutationObserver(() => heard.push(node.textContent ?? '')).observe(node, { childList: true, subtree: true })
      Object.assign(node, { heard })
    })
    let heard = () => region.evaluate((node) => (node as unknown as { heard: string[] }).heard.filter(Boolean))

    await reply.getByRole('button', { name: 'Retry' }).click()
    await status(demo, 'streaming')
    assert.equal(await reply.locator('[data-slot="chat-stopped"]').count(), 0)
    await page.clock.runFor(500)
    await status(demo, 'streaming')
    assert.deepEqual(await heard(), [])
    await page.clock.runFor(4500)
    await status(demo, 'ready')
    assert.ok(
      (await reply.locator('[data-slot="ai-message-body"]').textContent())?.startsWith('The theme is already set up'),
    )
    await page.clock.runFor(100)
    let read = await heard()
    assert.equal(read.length, 1)
    assert.ok(read[0]!.includes('The theme is already set up'), read[0])
    assert.equal(read[0]!.includes('Stopped'), false)
    assert.deepEqual(
      await demo
        .locator('[data-slot="message-scroller-item"]')
        .evaluateAll((items) => items.map((item) => item.getAttribute('data-message-id'))),
      ['turn-1-question', 'turn-1-reply'],
    )
  })

  it('sends attached files with the message, shows them on it, and starts over on Reset', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Chat demo')

    await demo.locator('input[type="file"]').setInputFiles({
      name: 'build-<log>.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('✓ Compiled'),
    })
    await demo.getByRole('textbox', { name: 'Message' }).fill('Why did the build fail?')
    await demo.getByRole('button', { name: 'Send' }).click()

    let files = demo.getByRole('list', { name: 'Attached files' })
    await files.waitFor()
    assert.deepEqual(await files.locator('li').allTextContents(), ['build-<log>.txt'])
    await status(demo, 'ready')
    assert.ok(
      (
        await demo.locator('[data-slot="message-scroller-item"][data-message-id="turn-1-reply"]').textContent()
      )?.includes("You attached build-<log>.txt, but this demo doesn't read files."),
    )
    assert.equal(await demo.locator('[data-slot="prompt-input"] [data-slot="attachment"]').count(), 0)

    await demo.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await demo.getByText('What should we build?').count(), 1)
    assert.equal(await demo.locator('[data-slot="message-scroller"]').count(), 0)
  })

  it('reads as plain HTML without JavaScript, where the field posts its message', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // A page without JavaScript never answers the watchdog's checks.
    let plain = await newPage('plain', { javaScriptEnabled: false }, { watchdog: false })
    await plain.goto('/')

    let saved = example(plain, 'Saved thread')
    assert.equal(await viewport(saved).isVisible(), true)
    assert.ok((await saved.textContent())?.includes('Which pages use the Card component?'))
    assert.equal(await saved.getByRole('button', { name: 'Retry' }).first().isDisabled(), true)

    let serverOnly = example(plain, 'Server only')
    assert.ok((await serverOnly.textContent())?.includes('It shows as text: <img src=x onerror="alert(1)">'))
    assert.equal(await serverOnly.locator('[data-slot="chat-stopped"]').count(), 1)
    await serverOnly.getByRole('textbox', { name: 'Message' }).fill('Ship it')
    await serverOnly.getByRole('button', { name: 'Send' }).click()
    await plain.waitForURL(/\/echo/)
    assert.deepEqual(await plain.getByRole('list', { name: 'Fields' }).locator('li').allTextContents(), [
      'text: Ship it',
      'files: (no file)',
    ])
  })

  it('passes the WCAG checks in both themes, also with a reply on its way, and fits a 320px window with text at 200%', async (t) => {
    let { page, dialogs } = await open(t, { pausedClock: true })
    await page.clock.resume()

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }

    // The reply waits for the test's clock until Stop is pressed, and axe-core runs on a running one.
    let demo = example(page, 'Saved thread')
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000)
    await demo.getByRole('button', { name: first }).click()
    await page.clock.runFor(600)
    await status(demo, 'streaming')
    await demo.getByRole('button', { name: 'Stop' }).click()
    await status(demo, 'ready')
    await page.clock.resume()
    assert.deepEqual(await findAccessibilityViolations(page), [], 'after a stopped reply')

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
