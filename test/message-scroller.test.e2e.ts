import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createMessageScrollerExamples } from './fixtures/message-scroller/server.tsx'

interface OpenOptions {
  // off: the browser runs no script. never: scripting is on, but the page's script never loads.
  javaScript?: 'on' | 'off' | 'never'
  reducedMotion?: 'reduce' | 'no-preference'
  width?: number
  path?: string
}

// Pages open with reduced motion, so transitions take 0s and every read sees
// the final style. The motion test opts back in.
async function open(
  t: TestContext,
  { javaScript = 'on', reducedMotion = 'reduce', width = 1280, path = '/' }: OpenOptions = {},
) {
  let examples = await createMessageScrollerExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let served = await t.serve(server)
  let page = served
  if (javaScript === 'off') {
    let browser = served.context().browser()
    assert.ok(browser)
    let context = await browser.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }

  let errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  if (javaScript === 'never')
    await page.route('**/*', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.continue(),
    )

  await page.setViewportSize({ width, height: 900 })
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  await page.goto(path)
  if (javaScript === 'on') await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
  return Object.assign(page, { errors })
}

type Page = Awaited<ReturnType<typeof open>>
type Locator = ReturnType<Page['locator']>

// The examples whose transcript the server renders; the others start empty.
const names = [
  'message-scroller-previous-context',
  'message-scroller-group-chat',
  'message-scroller-opening',
  'message-scroller-history',
  'message-scroller-commands',
  'message-scroller-visibility',
  'message-scroller-scrollable',
  'message-scroller-rtl',
]

// The peek of the row before a new turn.
const peek = 64

function example(page: Page, name: string) {
  return page.locator(`[data-example="${name}"]`)
}

function viewport(page: Page, name: string) {
  return example(page, name).locator('[data-slot="message-scroller-viewport"]')
}

function endButton(page: Page, name: string) {
  return example(page, name).locator('[data-slot="message-scroller-button"][data-direction="end"]')
}

function scrollTop(locator: Locator) {
  return locator.evaluate((element) => element.scrollTop)
}

function atEnd(locator: Locator) {
  return locator.evaluate((element) => Math.abs(element.scrollHeight - element.clientHeight - element.scrollTop) <= 1)
}

// How far the view sits above the end of its transcript.
function fromEnd(locator: Locator) {
  return locator.evaluate((element) => element.scrollHeight - element.clientHeight - element.scrollTop)
}

// The transcript's top padding, which the card's spacing sets, so a row's
// place follows the card wherever its spacing changes.
async function padding(page: Page, name: string) {
  return parseFloat(
    await computed(viewport(page, name).locator('[data-slot="message-scroller-content"]'), 'padding-top'),
  )
}

// A row's top inside the visible part of its viewport.
function rowTop(page: Page, name: string, id: string) {
  return viewport(page, name).evaluate(
    (element, messageId) =>
      (element.querySelector(`[data-message-id="${messageId}"]`)?.getBoundingClientRect().top ?? NaN) -
      element.getBoundingClientRect().top,
    id,
  )
}

// Firefox lays rows out on fractions of a pixel, so a row lands within a pixel of its place.
function near(actual: number, expected: number) {
  return Math.abs(actual - expected) <= 1
}

function computed(locator: Locator, property: string) {
  return locator.first().evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
}

async function until(page: Page, condition: () => boolean | Promise<boolean>, message: string, attempts = 100) {
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (await condition()) return
    await page.waitForTimeout(30)
  }
  assert.fail(message)
}

// Records where a viewport stands when the wheel reaches it. The listener
// isn't passive, so every engine runs it before the wheel scrolls the view.
function recordWheelStart(locator: Locator) {
  return locator.evaluate((element) => {
    let record = () => Object.assign(window, { wheelStart: element.scrollTop })
    element.addEventListener('wheel', record, { once: true, passive: false })
  })
}

// Waits up to 5 seconds for the wheel's scroll to land `distance` above where
// it started. WebKit animates it over several frames, later on a busy machine,
// and its scrollend can fire before the scroll is over.
async function wheelLanded(locator: Locator, distance: number) {
  let start = () => locator.page().evaluate(() => (window as unknown as { wheelStart?: number }).wheelStart)
  try {
    await locator.page().waitForFunction(
      ({ element, distance }) => {
        let start = (window as unknown as { wheelStart?: number }).wheelStart
        return start !== undefined && Math.abs(element.scrollTop - (start - distance)) <= 1
      },
      { element: await locator.elementHandle(), distance },
      { timeout: 5_000, polling: 30 },
    )
  } catch (error) {
    let message = `the wheel's scroll never landed ${distance}px above ${await start()}: it stands at ${await scrollTop(locator)}`
    throw new Error(message, { cause: error })
  }
}

// Waits until no reply is on its way: the content drops aria-busy.
function settled(page: Page, name: string) {
  return example(page, name).locator('[data-slot="message-scroller-content"]:not([aria-busy])').waitFor()
}

// The middle of an element, scrolled into the window first, so the mouse reaches it.
async function center(locator: Locator) {
  await locator.scrollIntoViewIfNeeded()
  let box = await locator.boundingBox()
  assert.ok(box)
  let point = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  let window = locator.page().viewportSize()
  assert.ok(window && point.y > 0 && point.y < window.height, 'the middle of the element is in the window')
  return point
}

describe('Message Scroller examples', () => {
  it('shows every message at once without JavaScript, at the top, with the jump buttons out of the way', async (t) => {
    let page = await open(t, { javaScript: 'off' })

    for (let name of names) {
      assert.equal(await computed(viewport(page, name), 'visibility'), 'visible', name)
      assert.equal(await scrollTop(viewport(page, name)), 0, name)
      for (let button of await example(page, name).locator('[data-slot="message-scroller-button"]').all()) {
        assert.equal(await button.getAttribute('data-active'), 'false', name)
        assert.equal(await computed(button, 'opacity'), '0', name)
      }
    }
    assert.ok(await page.getByText('This is the last message the user sent in the conversation.').isVisible())
    // A chat that starts empty shows its empty state.
    assert.ok(await example(page, 'message-scroller-demo').getByText('Morning, shadcn!').isVisible())

    await viewport(page, 'message-scroller-history').focus()
    await page.keyboard.press('End')
    await until(
      page,
      () => atEnd(viewport(page, 'message-scroller-history')),
      'the keyboard scrolls without JavaScript',
    )
  })

  it("shows the transcripts after two seconds when the page's script never loads", async (t) => {
    let page = await open(t, { javaScript: 'never' })
    let opening = viewport(page, 'message-scroller-opening')

    assert.equal(await computed(opening, 'visibility'), 'hidden')
    await until(page, async () => (await computed(opening, 'visibility')) === 'visible', 'the fail-safe shows it', 120)
    assert.equal(await scrollTop(opening), 0)
  })

  it('hydrates each transcript at its opening position, without errors', async (t) => {
    let page = await open(t)

    for (let name of names) {
      assert.equal(await viewport(page, name).getAttribute('data-pending-scroll'), null, name)
      assert.equal(await computed(viewport(page, name), 'visibility'), 'visible', name)
    }
    assert.ok(await atEnd(viewport(page, 'message-scroller-history')))
    assert.ok(await atEnd(viewport(page, 'message-scroller-commands')))
    // The last question sits below the content's padding, with the peek of the reply before it in view.
    assert.ok(
      near(
        await rowTop(page, 'message-scroller-opening', 'open-3'),
        (await padding(page, 'message-scroller-opening')) + peek,
      ),
      'the last question opens below the peek',
    )
    assert.equal(await scrollTop(viewport(page, 'message-scroller-scrollable')), 0)
    assert.equal(await scrollTop(viewport(page, 'message-scroller-rtl')), 0)
    assert.equal(await endButton(page, 'message-scroller-history').getAttribute('data-active'), 'false')
    assert.equal(await endButton(page, 'message-scroller-scrollable').getAttribute('data-active'), 'true')
    assert.deepEqual(page.errors, [])
  })

  it('opens a saved thread again at the start, the end or the last question', async (t) => {
    let page = await open(t)
    let opening = example(page, 'message-scroller-opening')

    await opening.getByRole('tab', { name: 'start' }).click()
    await until(
      page,
      async () => (await scrollTop(viewport(page, 'message-scroller-opening'))) === 0,
      'it opens at the start',
    )
    await opening.getByRole('tab', { name: 'end' }).click()
    await until(page, () => atEnd(viewport(page, 'message-scroller-opening')), 'it opens at the end')
    await opening.getByRole('tab', { name: 'last-anchor' }).click()
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-opening', 'open-3'),
          (await padding(page, 'message-scroller-opening')) + peek,
        ),
      'it opens at the last question',
    )
  })

  it('passes the axe-core WCAG checks before and after hydration, in both themes', async (t) => {
    // axe needs scripting, so the server HTML is checked with the page's own script held back, once the
    // fail-safe has shown the transcripts.
    let server = await open(t, { javaScript: 'never' })
    await until(
      server,
      async () => (await computed(viewport(server, 'message-scroller-opening'), 'visibility')) === 'visible',
      'the fail-safe shows the transcripts',
      120,
    )
    assert.deepEqual(await findAccessibilityViolations(server), [])

    let page = await open(t)
    assert.deepEqual(await findAccessibilityViolations(page), [])
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })

  it('starts a sent question near the top, streams the reply below it, then follows it to the end', async (t) => {
    let page = await open(t)
    let streaming = example(page, 'message-scroller-streaming')
    let transcript = viewport(page, 'message-scroller-streaming')
    let send = streaming.getByRole('button', { name: 'Send' })

    await send.click()
    await settled(page, 'message-scroller-streaming')
    // Regression: in WebKit the view reached the end a frame after the reply's last chunk dropped aria-busy; https://github.com/janhesters/remixcn/actions/runs/47006184933/job/143912073267
    await until(page, () => atEnd(transcript), 'the first reply ends at the bottom of the view')

    await send.click()
    await streaming.locator('[aria-busy="true"]').waitFor()
    assert.equal(await send.getAttribute('aria-disabled'), 'true')
    // The new question starts near the top, with the peek of the reply before it.
    assert.ok(
      near(
        await rowTop(page, 'message-scroller-streaming', 'chat-2-user'),
        (await padding(page, 'message-scroller-streaming')) + peek,
      ),
      'the new question starts below the peek',
    )
    assert.equal(await endButton(page, 'message-scroller-streaming').getAttribute('data-active'), 'false')

    // Once the reply fills the room below the question, the view follows it.
    await settled(page, 'message-scroller-streaming')
    await until(page, () => atEnd(transcript), 'the long reply ends at the bottom of the view')
    assert.equal(await endButton(page, 'message-scroller-streaming').getAttribute('data-active'), 'false')
    assert.equal(await send.getAttribute('aria-disabled'), null)
    assert.deepEqual(page.errors, [])
  })

  it('stays where the reader scrolled with the wheel while the reply streams, and comes back from the button', async (t) => {
    let page = await open(t)
    let streaming = example(page, 'message-scroller-streaming')
    let transcript = viewport(page, 'message-scroller-streaming')
    let history = await scrollTop(viewport(page, 'message-scroller-history'))
    let send = streaming.getByRole('button', { name: 'Send' })

    await send.click()
    await settled(page, 'message-scroller-streaming')
    await send.click()
    await streaming.locator('[data-message-id="chat-2-assistant"]').waitFor()
    let { x, y } = await center(transcript)
    await page.mouse.move(x, y)
    await recordWheelStart(transcript)
    await page.mouse.wheel(0, -120)
    // Regression: the view kept following the reply between reading its position and the wheel, so a fixed start missed the scroll; https://github.com/janhesters/remixcn/pull/287
    await until(page, async () => (await fromEnd(transcript)) > 60, 'the wheel scrolls up from the live edge')
    // Regression: WebKit's wheel scroll landed after a fixed wait read the position; https://github.com/janhesters/remixcn/actions/runs/47216631840/job/144648277521
    await wheelLanded(transcript, 120)
    let reading = await scrollTop(transcript)

    await settled(page, 'message-scroller-streaming')
    assert.ok(Math.abs((await scrollTop(transcript)) - reading) <= 1, 'the view stays while the reply streams')
    let button = endButton(page, 'message-scroller-streaming')
    await until(page, async () => (await button.getAttribute('data-active')) === 'true', 'the end button appears')
    // The other transcripts on the page don't move.
    assert.equal(await scrollTop(viewport(page, 'message-scroller-history')), history)

    await button.click()
    await until(page, () => atEnd(transcript), 'the button scrolls to the end')
    await until(page, async () => (await button.getAttribute('data-active')) === 'false', 'the button goes away')
    assert.equal(await button.getAttribute('inert'), '')
  })

  it('scrolls with the keyboard, which pauses following, and returns with the end button from the keyboard', async (t) => {
    let page = await open(t)
    let streaming = example(page, 'message-scroller-streaming')
    let transcript = viewport(page, 'message-scroller-streaming')
    let frame = streaming.locator('[data-slot="message-scroller"]')

    await streaming.getByRole('button', { name: 'Send' }).click()
    await settled(page, 'message-scroller-streaming')

    // Tab from the card's title past its reset button into the transcript, as a keyboard user does.
    await streaming.getByText('Streaming Messages', { exact: true }).click()
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Reset stream')
    await page.keyboard.press('Tab')
    assert.equal(await transcript.evaluate((element) => element === document.activeElement), true)
    assert.equal(await computed(frame, 'outline-style'), 'solid')
    assert.equal(await computed(frame, 'outline-offset'), '-2px')

    await page.keyboard.press('Home')
    await until(page, async () => (await scrollTop(transcript)) === 0, 'Home scrolls to the top')
    let button = endButton(page, 'message-scroller-streaming')
    await until(page, async () => (await button.getAttribute('data-active')) === 'true', 'the end button appears')

    await page.keyboard.press('Tab')
    assert.equal(await button.evaluate((element) => element === document.activeElement), true)
    assert.equal(await computed(button, 'outline-style'), 'solid')
    await page.keyboard.press('Enter')
    await until(page, () => atEnd(transcript), 'Enter on the button scrolls to the end')
    assert.equal(await transcript.evaluate((element) => element === document.activeElement), true)
  })

  it('shows a transcript without a frame its own focus ring, by Tab and after its button', async (t) => {
    let page = await open(t, { path: '/plain' })
    let transcript = viewport(page, 'words')
    let ringed = async () => {
      assert.equal(await transcript.evaluate((element) => element === document.activeElement), true)
      assert.equal(await computed(transcript, 'outline-style'), 'solid')
      assert.equal(await computed(transcript, 'outline-width'), '2px')
      assert.equal(await computed(transcript, 'outline-offset'), '-2px')
      assert.equal(await computed(transcript, 'mask-image'), 'none')
    }

    await page.keyboard.press('Tab')
    await ringed()
    // The button hides until there is something below. The fade that shows then would clip the ring.
    await page.keyboard.press('Home')
    let button = page.getByRole('button', { name: 'Jump to latest', exact: true })
    await button.waitFor()
    await until(
      page,
      async () => (await transcript.getAttribute('data-scrollable')) === 'end',
      'the transcript is at its start',
    )
    await ringed()

    await page.keyboard.press('Tab')
    assert.equal(await button.evaluate((element) => element === document.activeElement), true)
    assert.notEqual(await computed(transcript, 'mask-image'), 'none')
    await page.keyboard.press('Enter')
    await until(page, () => atEnd(transcript), 'the button scrolls to the end')
    await ringed()
  })

  it('names a jump button by its words, and by its direction when it shows only an arrow', async (t) => {
    let page = await open(t, { path: '/plain' })
    for (let [name, label] of [
      ['words', 'Jump to latest'],
      ['arrow', 'Scroll to end'],
    ] as const) {
      await viewport(page, name).evaluate((element) => element.scrollTo(0, 0))
      await example(page, name).getByRole('button', { name: label, exact: true }).waitFor()
      assert.equal(await example(page, name).getByRole('button').count(), 1)
    }
    assert.deepEqual(await findAccessibilityViolations(page), [])
    assert.deepEqual(page.errors, [])
  })

  it('shows that ring without JavaScript too', async (t) => {
    let page = await open(t, { path: '/plain', javaScript: 'off' })
    await page.keyboard.press('Tab')
    let transcript = viewport(page, 'words')
    assert.equal(await transcript.evaluate((element) => element === document.activeElement), true)
    assert.equal(await computed(transcript, 'outline-style'), 'solid')
  })

  it('resets a chat to its empty state, and keeps the composer read only', async (t) => {
    let page = await open(t)
    let demo = example(page, 'message-scroller-demo')
    let reset = demo.getByRole('button', { name: 'Reset conversation' })

    await demo.getByRole('button', { name: 'Send' }).click()
    await demo.locator('[data-message-id="chat-1-user"]').waitFor()
    assert.equal(await reset.getAttribute('aria-disabled'), 'true')
    await settled(page, 'message-scroller-demo')
    assert.equal(
      await demo.getByRole('group', { name: 'Next message' }).locator('span[data-status]').textContent(),
      'Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.',
    )

    await reset.click()
    await demo.getByText('Morning, shadcn!').waitFor()
    assert.equal(await demo.locator('[data-slot="message-scroller-item"]').count(), 0)

    // The menu of things to add opens and closes, and adds nothing.
    await demo.getByRole('button', { name: 'Add files' }).click()
    await page.getByRole('menuitem', { name: 'Web Search' }).click()
    assert.equal(await demo.locator('[data-slot="message-scroller-item"]').count(), 0)
  })

  it("gives the composer's controls, the tabs and the outline shadcn's sizes and cursor", async (t) => {
    let page = await open(t)
    let size = async (control: Locator) => {
      let box = await control.boundingBox()
      assert.ok(box)
      return [Math.round(box.width), Math.round(box.height)]
    }

    for (let name of ['message-scroller-demo', 'message-scroller-previous-context', 'message-scroller-streaming']) {
      let composer = example(page, name)
      assert.deepEqual(await size(composer.getByRole('button', { name: 'Add files' })), [32, 32], name)
      assert.deepEqual(await size(composer.getByRole('button', { name: 'Send' })), [32, 32], name)
    }
    let tabs = await example(page, 'message-scroller-opening').getByRole('tab').all()
    let widths = await Promise.all(tabs.map(async (tab) => (await tab.boundingBox())?.width ?? NaN))
    assert.equal(widths.length, 3)
    assert.ok(Math.max(...widths) - Math.min(...widths) < 1, `the tabs share the row evenly: ${widths.join(', ')}`)
    let content = viewport(page, 'message-scroller-history').locator('[data-slot="message-scroller-content"]')
    assert.equal(await computed(content, 'row-gap'), '24px')
    let outline = example(page, 'message-scroller-visibility').getByRole('button', { name: 'Open transcript outline' })
    assert.equal(await computed(outline, 'cursor'), 'default')
  })

  it('keeps focus on a send or reset button that turns itself off, and on its place in the Tab order', async (t) => {
    let page = await open(t)
    let demo = example(page, 'message-scroller-streaming')
    let send = demo.getByRole('button', { name: 'Send' })
    let reset = demo.getByRole('button', { name: 'Reset stream' })
    let focused = (control: Locator) => control.evaluate((element) => element === document.activeElement)

    await send.focus()
    await page.keyboard.press('Enter')
    await demo.locator('[aria-busy="true"]').waitFor()
    assert.equal(await send.getAttribute('aria-disabled'), 'true')
    assert.equal(await focused(send), true)
    await settled(page, 'message-scroller-streaming')
    assert.equal(await focused(send), true)

    await reset.focus()
    await page.keyboard.press('Enter')
    await demo.getByText('Ready to Stream').waitFor()
    assert.equal(await reset.getAttribute('aria-disabled'), 'true')
    assert.equal(await focused(reset), true)
    // The reader goes on from there, where shadcn's focus fell to the page.
    await page.keyboard.press('Tab')
    assert.equal(await focused(demo.getByRole('button', { name: 'Add files' })), true)
  })

  it('anchors the role the reader picks, a marker in a group chat, and the peek the slider sets', async (t) => {
    let page = await open(t)
    let anchoring = example(page, 'message-scroller-anchoring')
    let send = anchoring.getByRole('button', { name: 'Send Message' })

    await anchoring.getByRole('button', { name: 'Anchor assistant messages' }).click()
    assert.equal(
      await anchoring.getByRole('button', { name: 'Anchor assistant messages' }).getAttribute('aria-pressed'),
      'true',
    )
    for (let count = 0; count < 4; count++) await send.click()
    let anchors = anchoring.locator('[data-scroll-anchor="true"]')
    assert.deepEqual(await anchors.evaluateAll((rows) => rows.map((row) => row.getAttribute('data-message-id'))), [
      'anchor-1-assistant',
      'anchor-2-assistant',
    ])
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-anchoring', 'anchor-2-assistant'),
          (await padding(page, 'message-scroller-anchoring')) + peek,
        ),
      'the latest assistant message settles near the top',
    )
    // Picking the other role starts over.
    await anchoring.getByRole('button', { name: 'Anchor user messages' }).click()
    await anchoring.getByText('No anchored messages yet').waitFor()

    let group = example(page, 'message-scroller-group-chat')
    await group.getByRole('button', { name: 'Add Rocky' }).click()
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-group-chat', 'group-4'),
          (await padding(page, 'message-scroller-group-chat')) + peek,
        ),
      'the marker starts the turn near the top',
    )
    await group.getByRole('button', { name: 'Send Message as Rocky' }).click()
    await group.getByRole('log').getByText('Amaze. Astrophage eats light', { exact: false }).waitFor()
    assert.equal(
      await group.getByRole('button', { name: 'Send Message as Rocky' }).getAttribute('aria-disabled'),
      'true',
    )

    let context = example(page, 'message-scroller-previous-context')
    let slider = context.getByRole('slider', { name: 'Previous context peek' })
    await slider.focus()
    await page.keyboard.press('End')
    await context.getByText('128px').waitFor()
    await context.getByRole('button', { name: 'Send' }).click()
    await until(
      page,
      // The example's scrollMargin of 24px comes on top of the peek.
      async () =>
        near(
          await rowTop(page, 'message-scroller-previous-context', 'chat-2-user'),
          (await padding(page, 'message-scroller-previous-context')) + 24 + 128,
        ),
      'the new turn keeps 128px of the reply before it',
    )
  })

  it('keeps the message the reader sees in place when earlier messages load above it', async (t) => {
    let page = await open(t)
    let history = example(page, 'message-scroller-history')
    let transcript = viewport(page, 'message-scroller-history')

    await transcript.focus()
    await page.keyboard.press('Home')
    await until(page, async () => (await scrollTop(transcript)) === 0, 'Home reaches the top')
    let before = await rowTop(page, 'message-scroller-history', 'history-3-assistant')

    await history.getByRole('button', { name: 'Load History' }).click()
    await page.locator('[data-slot="toast"]').getByText('History loaded').waitFor()
    await history.getByRole('button', { name: 'History Loaded' }).waitFor()
    await page.waitForTimeout(50)
    assert.ok(
      near(await rowTop(page, 'message-scroller-history', 'history-3-assistant'), before),
      'the row the reader sees stays in place',
    )
    assert.ok((await scrollTop(transcript)) > 0)
  })

  it('jumps from controls outside the frame, and says where the reader can scroll', async (t) => {
    let page = await open(t)
    let commands = example(page, 'message-scroller-commands')

    await commands.getByRole('button', { name: 'Jump to...' }).click()
    await page.getByRole('menuitem', { name: 'Can you turn that into an experiment?' }).click()
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-commands', 'command-experiment'),
          await padding(page, 'message-scroller-commands'),
        ),
      'the jump lands',
    )

    let scrollable = example(page, 'message-scroller-scrollable')
    let status = scrollable.getByRole('status')
    assert.equal(await status.textContent(), 'You are at the top. You can only scroll down.')
    await viewport(page, 'message-scroller-scrollable').focus()
    await page.keyboard.press('End')
    await until(
      page,
      async () => (await status.textContent()) === 'You are at the bottom. You can only scroll up.',
      'the status follows the scroll',
    )
  })

  it('hides the closed outline, opens it when the pointer rests on its button, and jumps from it by pointer', async (t) => {
    let page = await open(t)
    let visibility = example(page, 'message-scroller-visibility')
    let trigger = visibility.getByRole('button', { name: 'Open transcript outline' })
    let outline = page.getByRole('button', { name: 'What actions are open?' })
    // Regression: the closed outline showed over its button and took the pointer; https://github.com/janhesters/remixcn/pull/287
    assert.equal(await outline.isVisible(), false)
    await trigger.scrollIntoViewIfNeeded()
    await trigger.hover()
    await outline.waitFor()
    await outline.click()
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-visibility', 'vis-actions'),
          (await padding(page, 'message-scroller-visibility')) + 12,
        ),
      'the jump lands below the scroll margin',
    )
  })

  it('marks the question in view in the outline, and jumps from the outline by keyboard', async (t) => {
    let page = await open(t)
    let visibility = example(page, 'message-scroller-visibility')
    let current = visibility.locator('[data-current="true"]')
    await until(page, async () => (await current.count()) === 1, 'the outline marks the current question')
    // Focus opens the outline, Tab moves into it, and Enter jumps to the third question.
    await visibility.getByRole('button', { name: 'Open transcript outline' }).focus()
    let outline = page.getByRole('button', { name: 'What actions are open?' })
    await outline.waitFor()
    for (let step = 0; step < 3; step++) await page.keyboard.press('Tab')
    assert.equal(await outline.evaluate((element) => element === document.activeElement), true)
    await page.keyboard.press('Enter')
    await until(
      page,
      async () =>
        near(
          await rowTop(page, 'message-scroller-visibility', 'vis-actions'),
          (await padding(page, 'message-scroller-visibility')) + 12,
        ),
      'the jump lands below the scroll margin',
    )
    await until(
      page,
      async () => (await outline.getAttribute('aria-current')) === 'location',
      'the outline follows the jump',
    )
  })

  it('centers the jump button in right-to-left text, with its own label', async (t) => {
    let page = await open(t)
    let button = endButton(page, 'message-scroller-rtl')

    assert.equal(await button.getAttribute('data-active'), 'true')
    assert.equal(await button.getAttribute('aria-label'), 'انتقل إلى آخر رسالة')
    let frame = await example(page, 'message-scroller-rtl').locator('[data-slot="message-scroller"]').boundingBox()
    let box = await button.boundingBox()
    assert.ok(frame && box)
    assert.ok(Math.abs(box.x + box.width / 2 - (frame.x + frame.width / 2)) <= 1)
  })

  it('fades the bottom edge only while there is more below, and drops the fade in forced colors', async (t) => {
    let page = await open(t)
    let scrollable = viewport(page, 'message-scroller-scrollable')

    assert.match(await computed(scrollable, 'mask-image'), /linear-gradient/)
    assert.equal(await computed(viewport(page, 'message-scroller-history'), 'mask-image'), 'none')

    await page.emulateMedia({ forcedColors: 'active' })
    assert.equal(await computed(scrollable, 'mask-image'), 'none')
    let button = endButton(page, 'message-scroller-scrollable')
    assert.equal(await computed(button, 'border-top-width'), '1px')
    assert.notEqual(await computed(button, 'border-top-color'), 'rgba(0, 0, 0, 0)')
  })

  it('animates the jump buttons and sent messages only with the motion tokens, and scrolls at once for reduced motion', async (t) => {
    let reduced = await open(t)
    assert.equal(await computed(endButton(reduced, 'message-scroller-scrollable'), 'transition-duration'), '0s')
    await endButton(reduced, 'message-scroller-scrollable').click()
    assert.ok(await atEnd(viewport(reduced, 'message-scroller-scrollable')), 'no smooth scrolling')
    let animation = example(reduced, 'message-scroller-animation')
    await animation.getByRole('button', { name: 'Send Message' }).click()
    assert.equal(await computed(animation.locator('[data-message-id="animation-1-user"]'), 'animation-duration'), '0s')

    let moving = await open(t, { reducedMotion: 'no-preference' })
    assert.equal(await computed(endButton(moving, 'message-scroller-scrollable'), 'transition-duration'), '0.2s')
    animation = example(moving, 'message-scroller-animation')
    await animation.getByRole('combobox', { name: 'Animation preset' }).click()
    await moving.getByRole('option', { name: 'Pop' }).click()
    await animation.getByRole('button', { name: 'Send Message' }).click()
    let row = animation.locator('[data-message-id="animation-1-user"]')
    assert.equal(await computed(row, 'animation-duration'), '0.26s')
    assert.match(await computed(row, 'animation-name'), /pop/)
  })

  it('fits 320px without scrolling sideways or clipping a transcript, also with text at 200%', async (t) => {
    let page = await open(t, { width: 320 })
    let overflow = () =>
      page.evaluate(() => {
        let page = document.documentElement.scrollWidth - document.documentElement.clientWidth
        let cards = [...document.querySelectorAll('[data-example] [data-slot="card"]')].map(
          (card) => card.scrollWidth - card.clientWidth,
        )
        return Math.max(page, ...cards)
      })

    assert.equal(await overflow(), 0)
    await page.locator('html').evaluate((html) => (html.style.fontSize = '32px'))
    await page.waitForTimeout(50)
    assert.equal(await overflow(), 0)
  })
})
