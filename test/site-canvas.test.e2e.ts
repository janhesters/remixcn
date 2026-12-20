// The Create editor's default canvas, Canvas 01 (#264), on the static build,
// as GitHub Pages serves it: its 33 cards under each of the eight styles, the
// grid that Lyra and Mira make narrower, the editor's style picker reaching
// the frame, focus through its menus, select and combobox, its live controls,
// the links its cards leave to the browser,
// a phone's width without scrolling the page sideways, and axe-core in both
// themes. test/site.ts holds the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { defaultPreset, encodePreset, styleOptions, updatePreset } from '../packages/cli/src/preset.ts'
import type { PresetStyle } from '../packages/cli/src/preset.ts'
import { href } from '../apps/docs/app/site.ts'
import { canvasColumns } from '../apps/docs/app/public/canvas-01.tsx'
import { welcomeStorageKey } from '../apps/docs/app/public/create-editor.tsx'
import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { toRgba } from './paint.ts'
import { isFocused, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const canvas = href('create/preview/preview-02/')
const cardCount = canvasColumns.flat(3).length

function presetCode(style: PresetStyle) {
  let applied = updatePreset(defaultPreset, { style })
  assert.ok(applied.ok)
  return encodePreset(applied.config)
}

/** Polls until `read` gives `expected`; fails with the last value after five seconds. */
async function until<T>(read: () => Promise<T>, expected: T, what: string) {
  let last: T | undefined
  for (let started = Date.now(); Date.now() - started < 5_000;) {
    last = await read()
    if (last === expected) return
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  assert.equal(last, expected, what)
}

const root = (page: Page) => page.locator('[data-create-canvas-01]')
const card = (page: Page, name: string) => page.locator(`[data-canvas-card="${name}"]`)

describe('Canvas 01', () => {
  it('shows its 33 cards under each of the eight styles, square bars under Lyra and Sera, and a narrower grid under Lyra and Mira', async (t) => {
    let { page, problems, departures } = await open(t, canvas, { width: 3100 })
    assert.equal(cardCount, 33)
    for (let { value: style } of styleOptions) {
      await page.goto(`${canvas}?preset=${presetCode(style)}`)
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      await until(() => root(page).getAttribute('data-style'), style, `${style}: the canvas follows the style`)
      assert.equal(await page.locator('[data-canvas-card]').count(), 33, style)
      let grid = await page
        .locator('[data-slot="capture-target"]')
        .evaluate((node) => node.getBoundingClientRect().width)
      assert.equal(grid, style === 'lyra' || style === 'mira' ? 2600 : 3000, `${style}: the grid's width`)
      let corners = await card(page, 'contribution-history')
        .locator('svg path[d]')
        .evaluateAll((paths) => paths.some((path) => /[aAqQcC]/.test(path.getAttribute('d') ?? '')))
      assert.equal(corners, style !== 'lyra' && style !== 'sera', `${style}: rounded bars`)
      let calendar = await card(page, 'upcoming-payments')
        .getByRole('button', { name: /next month/i })
        .evaluate((next) => {
          let frame = next.closest('[data-slot="item"]')!
          let saturday = [...frame.querySelectorAll('th')].at(-1)!
          let edge = frame.getBoundingClientRect().right
          return {
            scrolls: frame.scrollWidth > frame.clientWidth,
            next: next.getBoundingClientRect().right <= edge,
            saturday: saturday.getBoundingClientRect().right <= edge,
          }
        })
      assert.deepEqual(
        calendar,
        { scrolls: false, next: true, saturday: true },
        `${style}: the calendar fits its frame`,
      )
    }
    assert.deepEqual(problems, [])
    assert.deepEqual(departures, [])
  })

  it('takes the style the editor picks, in its frame', async (t) => {
    let { page } = await open(t, canvas)
    await page.evaluate((key) => window.localStorage.setItem(key, 'true'), welcomeStorageKey)
    await page.goto(`${href('create/')}?item=preview-02`)
    let frame = page.locator('iframe[data-create-frame]').contentFrame()
    await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    assert.equal(await page.getByRole('dialog', { name: 'Build your own RemixCN' }).isVisible(), false)
    await until(() => frame.locator('[data-create-canvas-01]').getAttribute('data-style'), 'nova', 'the default style')

    await page
      .locator('[data-create-picker]')
      .getByRole('button', { name: /^Style / })
      .click()
    await page.getByRole('menu', { name: 'Style' }).getByRole('menuitemradio', { name: /^Lyra/ }).click()
    await until(() => frame.locator('[data-create-canvas-01]').getAttribute('data-style'), 'lyra', 'Lyra in the frame')
  })

  it('opens its menus, select and combobox from the keys and gives focus back to their triggers', async (t) => {
    let { page } = await open(t, canvas, { width: 3100 })

    let actions = page.getByRole('button', { name: 'Actions for Corner Coffee Co.' })
    await actions.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu')
    await menu.waitFor()
    await until(
      async () => (await menu.evaluate((node) => node.contains(document.activeElement))) as boolean,
      true,
      'focus moves into the menu',
    )
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await isFocused(actions), true, 'Escape gives focus back to the row’s trigger')

    let currency = card(page, 'payout-threshold').getByRole('combobox', { name: 'Preferred Currency' })
    await currency.focus()
    await page.keyboard.press('Enter')
    let listbox = page.getByRole('listbox')
    await listbox.waitFor()
    await listbox.getByRole('option', { name: 'EUR — Euro' }).click()
    await listbox.waitFor({ state: 'hidden' })
    assert.equal(await isFocused(currency), true, 'choosing gives focus back to the select')
    assert.match((await currency.textContent()) ?? '', /EUR — Euro/)

    let ticker = card(page, 'stock-performance').getByRole('combobox')
    await ticker.fill('')
    await ticker.pressSequentially('FB')
    await page.getByRole('option', { name: 'FBK' }).click()
    assert.equal(await ticker.inputValue(), 'FBK')
    assert.equal(await isFocused(ticker), true, 'the ticker field keeps focus')
  })

  it('runs its live controls on the page and sends nothing', async (t) => {
    let { page, problems, departures } = await open(t, canvas, { width: 3100 })

    let payout = card(page, 'payout-threshold')
    await payout.getByRole('slider').focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await payout.locator('[data-canvas-payout]').textContent(), '$2550.00')

    let notifications = card(page, 'notification-settings')
    let all = notifications.getByRole('checkbox', { name: 'Select all' })
    await all.click()
    for (let box of await notifications.getByRole('checkbox').all()) assert.equal(await box.isChecked(), true)

    let kitchen = card(page, 'kitchen-island')
    await kitchen.getByRole('button', { name: 'Dining' }).click()
    assert.equal(await kitchen.getByRole('slider', { name: 'Brightness' }).inputValue(), '50')

    let shades = card(page, 'roller-shades')
    await shades.getByRole('button', { name: 'Closed' }).click()
    assert.equal(
      await shades.locator('[data-canvas-shade]').evaluate((node) => (node as HTMLElement).style.height),
      '100%',
    )

    let receiving = card(page, 'receiving-method')
    let bank = receiving.getByRole('radio', { name: 'Bank Transfer' })
    assert.equal(await bank.isChecked(), true, 'Bank Transfer starts selected, also once the canvas runs')
    await bank.focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await receiving.getByRole('radio', { name: 'Digital Wallet' }).isChecked(), true)

    let milestone = card(page, 'new-milestone')
    let goal = milestone.getByRole('textbox', { name: 'Goal Name' })
    await milestone.getByRole('button', { name: 'Create Goal' }).click()
    assert.equal(await isFocused(goal), true, 'Create Goal asks for a name first')
    await goal.fill('Emergency fund')
    await milestone.getByRole('button', { name: 'Create Goal' }).click()
    assert.match(
      (await milestone.getByRole('status').textContent()) ?? '',
      /Created “Emergency fund”: \$15,000 by Dec 2025/,
    )
    await milestone.getByRole('button', { name: 'Cancel' }).click()
    assert.equal(await goal.inputValue(), '')

    let navigation = card(page, 'sidebar-nav')
    let transactions = navigation.getByRole('button', { name: 'Transactions' })
    assert.equal(await navigation.getByRole('button', { name: 'Dashboard' }).getAttribute('aria-pressed'), 'true')
    await transactions.click()
    assert.equal(await transactions.getByText('Transactions').isVisible(), true)
    assert.equal(await transactions.getAttribute('aria-pressed'), 'true')

    let start = page.url()
    await card(page, 'savings-targets').getByRole('button', { name: 'Review Order' }).click()
    let payments = card(page, 'payments')
    await payments.getByRole('button', { name: /Direct Debits/ }).click()
    assert.match((await payments.getByRole('status').textContent()) ?? '', /Direct Debits opens its own page/)
    await payments.getByRole('link', { name: 'Home' }).click()
    assert.equal(page.url(), start, 'a link stays on the page, hash and all')
    assert.deepEqual(problems, [])
    assert.deepEqual(departures, [])
  })

  it('keeps the links its cards leave to the browser on the page, without a hash', async (t) => {
    let { page, problems, departures } = await open(t, canvas, { width: 3100 })
    let start = page.url()
    for (let [name, link] of [
      ['index-investing', 'Over time'],
      ['account-access', 'Forgot?'],
      ['account-access', /Danger Zone/],
    ] as const) {
      let target = card(page, name).getByRole('link', { name: link })
      await target.scrollIntoViewIfNeeded()
      await target.click()
      assert.equal(page.url(), start, `${String(link)} stays on the page`)
    }
    assert.deepEqual(problems, [])
    assert.deepEqual(departures, [])
  })

  it('shows the focus the keys give Cover Art’s file input on its Upload Artwork button', async (t) => {
    let { page } = await open(t, canvas, { width: 3100 })
    let upload = card(page, 'cover-art').locator('label', { hasText: 'Upload Artwork' })
    let outline = () => upload.evaluate((label) => getComputedStyle(label).outlineStyle)
    assert.equal(await outline(), 'none')

    await card(page, 'transfer-funds').getByRole('button', { name: 'Confirm Transfer' }).focus()
    await page.keyboard.press('Tab')
    assert.equal(await page.evaluate(() => (document.activeElement as HTMLInputElement | null)?.type), 'file')
    assert.equal(await outline(), 'solid')
  })

  it('scrolls its grid inside the canvas on a phone’s width, never the page', async (t) => {
    let { page } = await open(t, canvas, { width: 375 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 375)
    let grid = await page.locator('[data-slot="capture-target"]').evaluate((node) => node.getBoundingClientRect().width)
    assert.equal(grid, 2400)
  })

  it('passes axe-core in both themes', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, canvas, { colorScheme, width: 3100 })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
      let trend = await card(page, 'stock-performance')
        .locator('svg path')
        .evaluateAll((paths) => {
          let line = paths.find((path) => getComputedStyle(path).strokeWidth === '2px')!
          let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
          let read = (color: string) => {
            canvas.fillStyle = color
            canvas.fillRect(0, 0, 1, 1)
            return [...canvas.getImageData(0, 0, 1, 1).data]
          }
          let surface = line.closest('[data-slot="card"]')!
          return { stroke: read(getComputedStyle(line).stroke), card: read(getComputedStyle(surface).backgroundColor) }
        })
      let ratio = contrastRatio(toRgba(trend.stroke), toRgba(trend.card))
      assert.ok(ratio >= 3, `${colorScheme} trend line: ${ratio.toFixed(2)}`)
    }
  })
})
