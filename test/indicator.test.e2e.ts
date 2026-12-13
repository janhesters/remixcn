import * as assert from 'remix/assert'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createIndicatorPage } from './fixtures/indicator/server.tsx'

// The page has no script, so the marks are what the server's HTML and CSS
// draw, as without JavaScript. A test only changes what the HTML can't set,
// such as a checkbox's mixed state.
async function open(t: TestContext) {
  let fixture = await createIndicatorPage()
  t.after(() => void fixture.close())

  let page = await t.serve(await createTestServer(fixture.fetch))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  return page
}

interface Ink {
  /** How many pixels differ from the host's corner, the page behind it. */
  pixels: number
  /** The painted box, in pixels of the host's screenshot. */
  left: number
  right: number
  top: number
  bottom: number
  width: number
  /** The width of the first and last painted rows. */
  topRow: number
  bottomRow: number
  /** The rows the first two and the last two painted columns span: an arm's edge spans more than a tip's. */
  leftColumn: number
  rightColumn: number
  /** The darkest painted channel, 0 for black. */
  darkest: number
}

/** Reads what a host paints: its screenshot, decoded on a canvas, against the page behind it. */
async function ink(page: Page, host: string): Promise<Ink> {
  let locator = page.locator(`[data-host="${host}"]`)
  let png = (await locator.screenshot({ animations: 'disabled' })).toString('base64')

  return page.evaluate(async (data) => {
    let image = new Image()
    image.src = `data:image/png;base64,${data}`
    await image.decode()
    let canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    context.drawImage(image, 0, 0)
    let { data: bytes, width, height } = context.getImageData(0, 0, image.width, image.height)
    let behind = [bytes[0], bytes[1], bytes[2]]
    let rows = new Map<number, number>()
    let columns = new Map<number, { top: number; bottom: number }>()
    let found = { pixels: 0, left: width, right: -1, top: height, bottom: -1, darkest: 255 }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let at = (y * width + x) * 4
        let pixel = [bytes[at], bytes[at + 1], bytes[at + 2]]
        if (!pixel.some((channel, index) => Math.abs(channel - behind[index]) > 64)) continue
        found.pixels++
        found.left = Math.min(found.left, x)
        found.right = Math.max(found.right, x)
        found.top = Math.min(found.top, y)
        found.bottom = Math.max(found.bottom, y)
        found.darkest = Math.min(found.darkest, ...pixel)
        rows.set(y, (rows.get(y) ?? 0) + 1)
        let column = columns.get(x)
        columns.set(x, { top: Math.min(column?.top ?? y, y), bottom: Math.max(column?.bottom ?? y, y) })
      }
    }

    let span = (from: number, to: number) => {
      let edge = [columns.get(from), columns.get(to)].filter((column) => column !== undefined)
      if (edge.length === 0) return 0
      return Math.max(...edge.map((column) => column.bottom)) - Math.min(...edge.map((column) => column.top)) + 1
    }

    return {
      ...found,
      width,
      topRow: rows.get(found.top) ?? 0,
      bottomRow: rows.get(found.bottom) ?? 0,
      leftColumn: span(found.left, found.left + 1),
      rightColumn: span(found.right - 1, found.right),
    }
  }, png)
}

const center = (painted: Ink) => (painted.left + painted.right) / 2

/** Checks that each host paints its mark only in its state, wherever the state puts it. */
async function assertMarks(page: Page, mode: string) {
  for (let host of ['check-off', 'dot-off', 'sibling-off']) {
    assert.equal((await ink(page, host)).pixels, 0, `${host} paints nothing (${mode})`)
  }
  for (let host of ['check-on', 'check-mixed', 'dot-on', 'sibling-on', 'sibling-mixed']) {
    assert.ok((await ink(page, host)).pixels > 10, `${host} paints its mark (${mode})`)
  }

  let check = await ink(page, 'sibling-on')
  let minus = await ink(page, 'sibling-mixed')
  assert.ok(minus.bottom - minus.top < (check.bottom - check.top) / 2, `the mixed mark is a flat line (${mode})`)

  let off = await ink(page, 'thumb-off')
  let on = await ink(page, 'thumb-on')
  let rtl = await ink(page, 'thumb-rtl')
  assert.ok(center(off) < off.width / 2, `an off thumb sits at the start (${mode})`)
  assert.ok(center(on) > on.width / 2, `an on thumb sits at the end (${mode})`)
  assert.ok(center(rtl) < rtl.width / 2, `an on thumb sits at the end of right-to-left text (${mode})`)

  let closed = await ink(page, 'chevron-closed')
  let open = await ink(page, 'chevron-open')
  assert.ok(center(closed) > closed.width * 0.75, `the chevron sits at the inline end (${mode})`)
  assert.ok(closed.topRow > closed.bottomRow, `a closed chevron points down (${mode})`)
  assert.ok(open.topRow < open.bottomRow, `an open chevron points up (${mode})`)

  // A chevron that points sideways has its two arms in one column and its tip in the other.
  let onward = await ink(page, 'chevron-onward')
  let onwardRtl = await ink(page, 'chevron-onward-rtl')
  let back = await ink(page, 'chevron-back')
  assert.ok(onward.leftColumn > onward.rightColumn, `an onward chevron points right (${mode})`)
  assert.ok(
    onwardRtl.leftColumn < onwardRtl.rightColumn,
    `an onward chevron points left in right-to-left text (${mode})`,
  )
  assert.ok(back.leftColumn < back.rightColumn, `a back chevron points left (${mode})`)
  assert.ok(center(back) < back.width * 0.25, `the back chevron sits at the inline start (${mode})`)
}

describe('indicator', () => {
  it('paints each mark in its state from the server HTML, without JavaScript', async (t) => {
    let page = await open(t)
    assert.equal(await page.locator('script').count(), 0)
    await assertMarks(page, 'normal colors')
  })

  it('paints each mark with borders in the text color in forced colors', async (t) => {
    let page = await open(t)
    await page.emulateMedia({ colorScheme: 'light', forcedColors: 'active', reducedMotion: 'reduce' })
    // WebKit has no forced colors mode.
    if (!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches))) return

    await assertMarks(page, 'forced colors')
    let check = await page
      .locator('[data-host="check-on"]')
      .evaluate((host) => getComputedStyle(host, '::after').borderBottomStyle)
    assert.equal(check, 'solid')
    assert.ok((await ink(page, 'check-on')).darkest < 64, 'the check takes the dark text color')
  })

  it("draws a native checkbox's mixed state over its check", async (t) => {
    let page = await open(t)
    let check = await ink(page, 'check-mixed')

    await page.locator('#some').evaluate((input) => ((input as HTMLInputElement).indeterminate = true))
    let minus = await ink(page, 'check-mixed')

    assert.ok(minus.pixels > 10)
    assert.ok(minus.bottom - minus.top < (check.bottom - check.top) / 2)
    assert.match(await page.getByRole('checkbox', { name: 'Some invoices' }).ariaSnapshot(), /\[checked=mixed\]/)
  })

  it("keeps each native control's name, keys, target size and form value", async (t) => {
    let page = await open(t)

    let paid = page.getByRole('checkbox', { name: 'Paid' })
    let email = page.getByRole('radio', { name: 'Email' })
    let reminders = page.getByRole('switch', { name: 'Reminders' })
    for (let control of [paid, email]) {
      let box = await control.boundingBox()
      assert.deepEqual([box?.width, box?.height], [24, 24])
    }
    assert.deepEqual((await reminders.boundingBox())?.width, 48)

    await paid.focus()
    await page.keyboard.press('Space')
    assert.equal(await paid.isChecked(), true)
    assert.ok((await ink(page, 'check-off')).pixels > 10, 'Space draws the check')

    await page.getByRole('radio', { name: 'Post' }).focus()
    await page.keyboard.press('ArrowUp')
    assert.equal(await email.isChecked(), true)
    assert.ok((await ink(page, 'dot-off')).pixels > 10, 'the arrow key moves the dot')

    await reminders.focus()
    await page.keyboard.press('Space')
    assert.equal(await reminders.isChecked(), true)

    await page.getByRole('button', { name: 'Save' }).click()
    let sent = (await page.locator('body').innerText()).split('\n')
    for (let entry of ['paid=on', 'sent=on', 'delivery=email', 'reminders=on', 'pinned=on']) {
      assert.ok(sent.includes(entry), `the form sends ${entry}`)
    }
  })

  it("passes axe's WCAG 2.2 A and AA rules", async (t) => {
    let page = await open(t)
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })
})
