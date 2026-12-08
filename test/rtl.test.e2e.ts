import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createRtlPages } from './fixtures/rtl/server.tsx'

// The pages follow the right-to-left guide, /docs/rtl/: / is an Arabic page
// with an English section, /en an English page with an Arabic section. Each
// section holds Toggle Group's Basic example and Dropdown Menu's theme picker.
const pages = [
  { path: '/', lang: 'ar', dir: 'rtl' },
  { path: '/en', lang: 'en', dir: 'ltr' },
] as const

const sections = [
  { label: 'شريط الفواتير', dir: 'rtl', total: 'المجموع', onward: 'ArrowLeft', back: 'ArrowRight' },
  { label: 'Invoice toolbar', dir: 'ltr', total: 'Total', onward: 'ArrowRight', back: 'ArrowLeft' },
] as const

async function open(t: TestContext, path: string, { javaScriptEnabled = true } = {}) {
  let rtl = await createRtlPages()
  t.after(() => rtl.close())
  let server = await createTestServer(rtl.fetch)
  let page = await t.serve(server)
  if (!javaScriptEnabled) {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }
  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error' || /mismatch/i.test(message.text())) errors.push(message.text())
  })
  await page.goto(path)
  if (javaScriptEnabled) await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
  return { page, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function section(page: Page, label: string) {
  return page.getByRole('region', { name: label, exact: true })
}

async function box(locator: ReturnType<Page['locator']>) {
  let found = await locator.boundingBox()
  assert.ok(found, 'the element has a box')
  return { left: found.x, right: found.x + found.width }
}

async function focusedLabel(page: Page) {
  return page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? null)
}

/** The layout each section shows in its direction, with or without scripts. */
async function assertLayout(page: Page, { label, dir, total }: (typeof sections)[number]) {
  let part = section(page, label)
  let bold = await box(part.getByRole('button', { name: 'Bold' }))
  let italic = await box(part.getByRole('button', { name: 'Italic' }))
  if (dir === 'rtl') assert.ok(bold.left > italic.right, `${label}: the first toggle sits on the right`)
  else assert.ok(bold.right < italic.left, `${label}: the first toggle sits on the left`)

  let note = await part.locator('[data-note]').evaluate((element) => {
    let style = getComputedStyle(element)
    return { direction: style.direction, left: style.borderLeftWidth, right: style.borderRightWidth }
  })
  assert.deepEqual(
    note,
    dir === 'rtl' ? { direction: 'rtl', left: '0px', right: '2px' } : { direction: 'ltr', left: '2px', right: '0px' },
    `${label}: the logical border sits at the start`,
  )

  let chevron = await part
    .getByRole('link')
    .locator('span')
    .evaluate((element) => getComputedStyle(element).transform)
  assert.equal(chevron, dir === 'rtl' ? 'matrix(-1, 0, 0, 1, 0, 0)' : 'none', `${label}: the onward chevron`)

  assert.equal(await part.getByText(total, { exact: true }).count(), 1, `${label}: getDirection picks the words`)
}

describe('the right-to-left guide', () => {
  for (let { path, lang, dir } of pages) {
    it(`lays out ${path} and its other-direction section, and hydrates without a mismatch`, async (t) => {
      let { page, errors } = await open(t, path)

      let html = await page
        .locator('html')
        .evaluate((element) => [element.getAttribute('lang'), element.getAttribute('dir')])
      assert.deepEqual(html, [lang, dir])
      for (let expected of sections) await assertLayout(page, expected)
      assert.deepEqual(errors, [])
    })

    it(`lays out ${path} the same way before any script runs`, async (t) => {
      let { page } = await open(t, path, { javaScriptEnabled: false })

      for (let expected of sections) await assertLayout(page, expected)
    })

    it(`moves through a toggle group onward with the arrow key the text points to, on ${path}`, async (t) => {
      let { page } = await open(t, path)

      for (let { label, onward, back } of sections) {
        let part = section(page, label)
        await part.getByRole('button', { name: 'Bold' }).focus()
        await page.keyboard.press(onward)
        assert.equal(await focusedLabel(page), 'Italic', `${label}: ${onward} moves onward`)
        await page.keyboard.press(back)
        assert.equal(await focusedLabel(page), 'Bold', `${label}: ${back} moves back`)
      }
    })

    it(`lines up the theme picker's menu with its trigger's end, and puts the check at the line's end, on ${path}`, async (t) => {
      let { page } = await open(t, path)

      for (let { label, dir } of sections) {
        let part = section(page, label)
        let trigger = part.getByRole('button', { name: 'Theme: System' })
        await trigger.click()
        // The menu renders at the end of the body once the page runs (#826), and takes the section's direction.
        let menu = page.getByRole('menu')
        await menu.waitFor()
        // The menu slides into place over a frame or two once it opens.
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

        let button = await box(trigger)
        let content = await box(menu)
        let edge = dir === 'rtl' ? content.left - button.left : content.right - button.right
        assert.ok(Math.abs(edge) <= 1, `${label}: the menu ends at the trigger's ${dir === 'rtl' ? 'left' : 'right'}`)

        let row = await box(menu.getByRole('menuitemradio', { name: 'System' }))
        let mark = await box(menu.locator('[data-slot="dropdown-menu-radio-item-indicator"]').last())
        if (dir === 'rtl') assert.ok(mark.left - row.left < 16, `${label}: the check sits at the left end`)
        else assert.ok(row.right - mark.right < 16, `${label}: the check sits at the right end`)

        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
      }
    })

    it(`finds no WCAG 2.2 A or AA violations on ${path}`, async (t) => {
      let { page } = await open(t, path)

      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }
})
