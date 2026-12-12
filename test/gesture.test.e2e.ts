import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createGesturePage } from './fixtures/gesture/server.tsx'
import { phase, probe, step } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#524).
const it = probe('gesture')

async function open(t: TestContext, { javaScriptEnabled = true } = {}) {
  let opened = await serveExamples(t, 'gesture', createGesturePage)
  // A page without JavaScript never answers the watchdog's checks.
  let page = javaScriptEnabled
    ? opened.page
    : await opened.newPage('plain', { javaScriptEnabled: false }, { watchdog: false })

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  phase(t, 'open: navigated')
  if (javaScriptEnabled) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Point = { x: number; y: number }

function engine(page: Page) {
  return page.context().browser()?.browserType().name()
}

/** The lines of a pad's log, without the release velocity, which depends on the engine's timing. */
async function log(page: Page, label: string) {
  let lines = await page.locator(`[data-log="${label}"] li`).allTextContents()
  return lines.map((line) => line.replace(/ velocity \S+ \S+$/, ''))
}

/** A point inside a pad, in whole pixels, since Firefox reports a pointer's position in whole pixels. */
async function spot(page: Page, pad: string, fx = 0.25, fy = 0.25): Promise<Point> {
  let element = page.locator(`[data-pad="${pad}"]`)
  await element.scrollIntoViewIfNeeded()
  let box = (await element.boundingBox())!
  return { x: Math.round(box.x + box.width * fx), y: Math.round(box.y + box.height * fy) }
}

/**
 * Presses the mouse at `from` and moves it by each step, one frame apart: WebKit
 * delivers Playwright's steps back to back, which reads as a fast flick.
 */
async function mouseDrag(page: Page, from: Point, steps: Point[], { release = true } = {}) {
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  let at = from
  for (let step of steps) {
    at = { x: at.x + step.x, y: at.y + step.y }
    await page.mouse.move(at.x, at.y)
    await page.waitForTimeout(16)
  }
  if (release) await page.mouse.up()
  return at
}

const right = (count: number, by = 10) => Array.from({ length: count }, () => ({ x: by, y: 0 }))
const down = (count: number, by = 10) => Array.from({ length: count }, () => ({ x: 0, y: by }))

describe('Pointer drag', () => {
  it('renders plain elements on the server, hydrates them without errors and passes axe-core', async (t) => {
    let { page, errors } = await open(t)
    // Steps of their own, so a stalled request or body read isn't left behind hydration as the last record (#533).
    let response = await step(t, "fetch('/') outside the browser", () => fetch(new URL('/', page.url())))
    let html = await step(t, "read the body of '/'", () => response.text())

    // The mixin adds nothing to the server's HTML: the pad is the element the page wrote.
    assert.match(
      html,
      /<div role="group" aria-label="Horizontal pad" data-pad="horizontal" style="touch-action: ?pan-y;?"/,
    )
    assert.match(html, /<button type="button"[^>]*>Pressed 0 times<\/button>/)
    assert.deepEqual(await findAccessibilityViolations(page), [])
    assert.deepEqual(errors, [])
  })

  it('shows the pads and keeps their buttons native without JavaScript', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })

    assert.equal(await page.getByRole('group', { name: 'Horizontal pad', exact: true }).isVisible(), true)
    assert.equal(await page.getByRole('group', { name: 'Inner horizontal pad' }).isVisible(), true)
    let button = page.getByRole('button', { name: 'Pressed 0 times' })
    await button.focus()
    assert.equal(await button.evaluate((element) => element === document.activeElement), true)
  })

  it('starts a mouse drag past its threshold, keeps the capture beyond the pad and reports its release', async (t) => {
    let { page, errors } = await open(t)
    let from = await spot(page, 'horizontal', 0.75, 0.2)

    await mouseDrag(page, from, [{ x: 3, y: 0 }, ...right(4), ...right(12, 25)])
    let lines = await page.locator('[data-log="Horizontal pad log"] li').allTextContents()

    assert.equal(lines[0], 'start mouse x 13 0')
    let moves = lines.slice(1, -1)
    assert.equal(moves.length, 15)
    assert.ok(
      moves.every((line) => line.endsWith(' captured')),
      lines.join('\n'),
    )
    // The last moves left the pad, and still reached it.
    assert.equal(moves.at(-1), 'move mouse x 343 0 captured')
    let end = lines.at(-1)!.match(/^end mouse x 343 0 velocity ([\d.]+) 0$/)
    assert.ok(end, lines.at(-1))
    assert.ok(Number(end[1]) > 0, `release velocity ${end[1]}`)
    assert.deepEqual(errors, [])
  })

  it('leaves a vertical drag and a press without a drag to the browser, and drops the click a drag ends in', async (t) => {
    let { page } = await open(t)
    let button = page.getByRole('button', { name: /^Pressed/ })
    let reached = page.locator('[data-clicks]')

    // The pad lets go of a drag that moves vertically first, so its click still comes.
    await mouseDrag(page, await spot(page, 'horizontal', 0.1, 0.1), down(6, 5))
    assert.deepEqual(await log(page, 'Horizontal pad log'), [])
    assert.equal(await reached.textContent(), 'Clicks that reached the section: 1')

    await button.click()
    assert.equal(await button.textContent(), 'Pressed 1 times')
    assert.equal(await reached.textContent(), 'Clicks that reached the section: 2')
    assert.deepEqual(await log(page, 'Horizontal pad log'), [])

    let box = (await button.boundingBox())!
    let center = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) }
    await mouseDrag(page, center, [...right(4), ...right(4, -10)])
    assert.deepEqual(await log(page, 'Horizontal pad log'), [
      'start mouse x 10 0',
      'move mouse x 20 0 captured',
      'move mouse x 30 0 captured',
      'move mouse x 40 0 captured',
      'move mouse x 30 0 captured',
      'move mouse x 20 0 captured',
      'move mouse x 10 0 captured',
      'move mouse x 0 0 captured',
      'end mouse x 0 0',
    ])
    assert.equal(await button.textContent(), 'Pressed 1 times')
    assert.equal(await reached.textContent(), 'Clicks that reached the section: 2')

    // The keyboard's click right after it counts.
    await button.press('Enter')
    assert.equal(await button.textContent(), 'Pressed 2 times')
  })

  it('submits a form with a stationary click on a native button with the default drag, and not with a drag', async (t) => {
    let { page, errors } = await open(t)
    let button = page.getByRole('button', { name: 'Send' })
    let submits = page.locator('[data-submits]')

    await button.click()
    assert.equal(await submits.textContent(), 'Submits: 1')
    await button.press('Enter')
    assert.equal(await submits.textContent(), 'Submits: 2')
    assert.deepEqual(await log(page, 'Submit button log'), [])

    let box = (await button.boundingBox())!
    let center = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) }
    await mouseDrag(page, center, right(2))
    assert.deepEqual(await log(page, 'Submit button log'), [
      'start mouse free 10 0',
      'move mouse free 20 0 captured',
      'end mouse free 20 0',
    ])
    assert.equal(await submits.textContent(), 'Submits: 2')

    // The next click is the user's again.
    await button.click()
    assert.equal(await submits.textContent(), 'Submits: 3')
    assert.deepEqual(errors, [])
  })

  it('cancels when the owner cancels on Escape and when the pad loses the capture', async (t) => {
    let { page } = await open(t)
    let from = await spot(page, 'horizontal', 0.1, 0.1)

    await mouseDrag(page, from, right(3), { release: false })
    await page.keyboard.press('Escape')
    await page.mouse.move(from.x + 60, from.y)
    await page.mouse.up()
    assert.deepEqual(await log(page, 'Horizontal pad log'), [
      'start mouse x 10 0',
      'move mouse x 20 0 captured',
      'move mouse x 30 0 captured',
      'cancel mouse x 30 0 owner',
    ])

    // The mouse's pointer ID differs between engines, so the page notes it.
    await page.evaluate(() =>
      document.addEventListener('pointerdown', (event) => ((window as any).pointerId = event.pointerId), {
        capture: true,
      }),
    )
    await mouseDrag(page, from, right(2), { release: false })
    await page
      .locator('[data-pad="horizontal"]')
      .evaluate((pad) => pad.releasePointerCapture((window as any).pointerId))
    // The browser fires lostpointercapture before the next pointer event.
    await page.mouse.move(from.x + 60, from.y)
    await page.mouse.up()
    assert.deepEqual((await log(page, 'Horizontal pad log')).slice(4), [
      'start mouse x 10 0',
      'move mouse x 20 0 captured',
      'cancel mouse x 20 0 lostpointercapture',
    ])
  })

  it('lets go of the pointer without an event when the pad goes in the middle of a drag', async (t) => {
    let { page, errors } = await open(t)
    let from = await spot(page, 'horizontal', 0.1, 0.1)

    let at = await mouseDrag(page, from, right(2), { release: false })
    await page.locator('[data-toggle-pad]').evaluate((button: HTMLElement) => button.click())
    await page.getByText('The pad is gone.').waitFor()
    await page.mouse.move(at.x + 40, at.y)
    await page.mouse.up()
    assert.deepEqual(await log(page, 'Horizontal pad log'), ['start mouse x 10 0', 'move mouse x 20 0 captured'])

    await page.locator('[data-toggle-pad]').click()
    await mouseDrag(page, await spot(page, 'horizontal', 0.1, 0.1), right(1))
    assert.deepEqual((await log(page, 'Horizontal pad log')).slice(2), ['start mouse x 10 0', 'end mouse x 10 0'])
    assert.deepEqual(errors, [])
  })

  it('gives a horizontal drag to the inner pad and a vertical one to the pad around it', async (t) => {
    let { page } = await open(t)

    await mouseDrag(page, await spot(page, 'inner', 0.5, 0.5), right(2))
    await mouseDrag(page, await spot(page, 'inner', 0.5, 0.5), down(2))

    assert.deepEqual(await log(page, 'Inner pad log'), [
      'start mouse x 10 0',
      'move mouse x 20 0 captured',
      'end mouse x 20 0',
    ])
    assert.deepEqual(await log(page, 'Vertical pad log'), [
      'start mouse y 0 10',
      'move mouse y 0 20 captured',
      'end mouse y 0 20',
    ])
  })

  it('follows a real touch, ignores a second finger, and cancels when the browser cancels the touch', async (t) => {
    let { page } = await open(t)
    // Only Chromium lets a test send real touches and cancel them, through
    // CDP. The browser tests cover touch pointers and cancel in every engine.
    if (engine(page) !== 'chromium') return
    let session = await step(t, 'touch: newCDPSession()', () => page.context().newCDPSession(page))
    await step(t, 'touch: CDP Emulation.setTouchEmulationEnabled', () =>
      session.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 2 }),
    )
    type Touch = { x: number; y: number; id: number }
    let touch = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', points: Touch[] = []) =>
      step(t, `touch: CDP Input.dispatchTouchEvent ${type}`, () =>
        session.send('Input.dispatchTouchEvent', { type, touchPoints: points }),
      )
    await page.evaluate(() => {
      // Chromium answers a touch cancel at once, before the page handled it, so the page notes when it arrives.
      document.addEventListener('pointercancel', () => ((window as any).canceled = true), { capture: true })
    })
    let from = await spot(page, 'horizontal', 0.2, 0.3)
    let first = (dx: number): Touch => ({ x: from.x + dx, y: from.y, id: 1 })
    let second = (dx: number): Touch => ({ x: from.x + 40 + dx, y: from.y + 30, id: 2 })

    await touch('touchStart', [first(0)])
    await touch('touchMove', [first(20)])
    await touch('touchStart', [first(20), second(0)])
    await touch('touchMove', [first(20), second(60)])
    await touch('touchMove', [first(30), second(60)])
    await touch('touchEnd')
    let lines = await log(page, 'Horizontal pad log')
    assert.deepEqual(lines, ['start touch x 20 0', 'move touch x 30 0 captured', 'end touch x 30 0'])

    await touch('touchStart', [first(0)])
    await touch('touchMove', [first(20)])
    await touch('touchCancel')
    await page.waitForFunction(() => (window as any).canceled === true, undefined, { timeout: 5000 })
    await page.waitForFunction(() =>
      document.querySelector('[data-log="Horizontal pad log"] li:last-child')?.textContent?.includes('cancel'),
    )
    assert.deepEqual((await log(page, 'Horizontal pad log')).slice(3), [
      'start touch x 20 0',
      'cancel touch x 20 0 pointercancel',
    ])

    let inner = await spot(page, 'inner', 0.5, 0.5)
    await touch('touchStart', [{ ...inner, id: 3 }])
    await touch('touchMove', [{ x: inner.x, y: inner.y + 20, id: 3 }])
    await touch('touchMove', [{ x: inner.x, y: inner.y + 30, id: 3 }])
    await touch('touchEnd')
    assert.deepEqual(await log(page, 'Inner pad log'), [])
    assert.deepEqual(await log(page, 'Vertical pad log'), [
      'start touch y 0 20',
      'move touch y 0 30 captured',
      'end touch y 0 30',
    ])
  })
})
