// Drives the Dashboard block on the fixture's page, as an app would serve it:
// wide and narrow windows in both themes with axe-core, 320px with text at
// 200%, the sidebar's trigger, sheet and Ctrl+B, the chart's time ranges with
// buttons and a select, and the table's selection, pages, rows per page,
// columns, a row's drawer and its inline edits, rows reordered with the
// keyboard and the pointer, and the server's HTML without JavaScript.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { sections } from '../registry/blocks/dashboard-01/data.tsx'
import { findAccessibilityViolations } from './accessibility.ts'
import { blocks as catalogBlocks } from './fixtures/blocks/page.tsx'
import { createBlockExamples } from './fixtures/blocks/server.tsx'

interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/** The file's one fixture server, made on its first use, so the block's modules compile once. */
let shared: ReturnType<typeof createBlockExamples> | undefined

/** Opens the fixture at a path and waits until it hydrated, and records every request but a GET. */
async function open(t: TestContext, path: string, { javaScript = true, width = 1280 }: OpenOptions = {}) {
  let examples = await (shared ??= createBlockExamples())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScript) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  let errors: string[] = []
  let sent: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.method() !== 'GET') sent.push(`${request.method()} ${request.url()}`)
  })
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page, path, javaScript)
  t.after(() => assert.deepEqual(errors, []))
  return { page, sent }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: javaScript ? 'domcontentloaded' : 'load' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

async function waitForFocus(locator: Locator) {
  await locator.page().waitForFunction((element) => element === document.activeElement, await locator.elementHandle(), {
    timeout: 5_000,
  })
}

const blocks = catalogBlocks.filter((block) => block.category === 'dashboard')
const path = '/dashboard-01'

function table(page: Page) {
  return page.getByRole('table', { name: 'Document sections' })
}

/** The row headers of the table's current page, in order. */
function order(page: Page) {
  return table(page).locator('tbody th[scope="row"]').allInnerTexts()
}

function announced(page: Page) {
  return page.locator('[data-slot="tabs-content"] > p[role="status"]')
}

async function waitForText(locator: Locator, text: string) {
  await locator
    .page()
    .waitForFunction(
      ([element, expected]) => (element as HTMLElement).innerText.trim() === expected,
      [await locator.elementHandle(), text] as const,
      { timeout: 5_000 },
    )
}

describe('the Dashboard block', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  it('is the one block of its category', () => {
    assert.deepEqual(
      blocks.map((block) => block.name),
      ['dashboard-01'],
    )
  })

  it('renders at 1280px and 390px in both themes, without an error or an accessibility violation', async (t) => {
    let { page } = await open(t, path)
    let found: string[] = []
    for (let width of [1280, 390]) {
      if (width !== 1280) {
        await page.setViewportSize({ width, height: 720 })
        await visit(page, path)
      }
      assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Documents')
      assert.equal(await page.locator('[data-slot="section-cards"] [data-slot="card"]').count(), 4)
      assert.equal(await page.locator('[data-slot="sidebar"]:visible').count(), width === 1280 ? 1 : 0)
      assert.ok(await table(page).isVisible(), `the table shows at ${width}px`)
      for (let theme of ['light', 'dark']) {
        await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
        for (let violation of await findAccessibilityViolations(page)) found.push(`${width}px ${theme}: ${violation}`)
      }
    }
    assert.deepEqual(found, [])
  })

  it("keeps each card's figure on one line where shadcn's does, and links the block's source from the header", async (t) => {
    // 1322px is the width of shadcn's gallery frame, and of RemixCN's, in a 1440px window. Each card is then about
    // 14.5rem wide, where `$1,250.00` once wrapped onto a second line in the system font.
    let { page } = await open(t, path, { width: 1322 })
    let lines = await page.locator('[data-slot="section-cards"] [data-slot="card-title"]').evaluateAll((titles) =>
      titles.map((title) => {
        let style = getComputedStyle(title)
        return `${title.textContent}: ${Math.round(title.getBoundingClientRect().height / parseFloat(style.lineHeight))}`
      }),
    )
    assert.deepEqual(lines, ['$1,250.00: 1', '1,234: 1', '45,678: 1', '4.5%: 1'])
    assert.equal(
      await page.getByRole('main').getByRole('link', { name: 'GitHub' }).getAttribute('href'),
      'https://github.com/janhesters/remixcn/tree/main/registry/blocks/dashboard-01',
    )
  })

  it('fits a 320px window without scrolling sideways, also with text at 200%, while the table scrolls in its region', async (t) => {
    let { page } = await open(t, path, { width: 320 })
    let found: string[] = []
    for (let fontSize of ['', '32px']) {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      let width = await page.evaluate(() => document.documentElement.scrollWidth)
      if (width !== 320) found.push(`${fontSize || 'the default size'}: ${width}px`)
    }
    assert.deepEqual(found, [])
    let region = page.getByRole('region', { name: 'Document sections' })
    assert.ok(await region.evaluate((element) => element.scrollWidth > element.clientWidth))
  })

  it('collapses its sidebar with the trigger and Ctrl+B on a wide window, and opens it as a sheet on a narrow one', async (t) => {
    let { page } = await open(t, path)
    let sidebar = page.locator('[data-slot="sidebar"][data-state]')
    let trigger = page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
    assert.equal(await sidebar.getAttribute('data-variant'), 'inset')
    await trigger.click()
    await page.locator('[data-slot="sidebar"][data-state="collapsed"]').waitFor({ state: 'attached' })
    await page.keyboard.press('ControlOrMeta+b')
    await page.locator('[data-slot="sidebar"][data-state="expanded"]').waitFor({ state: 'attached' })

    await page.setViewportSize({ width: 390, height: 720 })
    await visit(page, path)
    await trigger.click()
    let sheet = page.getByRole('dialog')
    await sheet.waitFor()
    assert.ok(await sheet.getByRole('link', { name: 'Lifecycle' }).isVisible())
    assert.ok(await sheet.getByRole('button', { name: 'Quick Create' }).isVisible())
    await page.keyboard.press('Escape')
    await sheet.waitFor({ state: 'hidden' })
    await waitForFocus(trigger)
  })

  it("opens a document's menu and the account's menu from the keyboard", async (t) => {
    let { page } = await open(t, path)
    let more = page.getByRole('button', { name: 'More for Reports' })
    await more.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu', { name: 'Reports' })
    await menu.waitFor()
    assert.deepEqual(await menu.getByRole('menuitem').allInnerTexts(), ['Open', 'Share', 'Delete'])
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    await waitForFocus(more)

    let user = page.getByRole('button', { name: /Alex Morgan alex@example\.com$/ })
    await user.focus()
    await page.keyboard.press('Enter')
    let account = page.getByRole('menu').filter({ has: page.getByRole('menuitem', { name: 'Log out' }) })
    await account.getByRole('menuitem', { name: 'Log out' }).waitFor()
    assert.deepEqual(await account.getByRole('menuitem').allInnerTexts(), [
      'Account',
      'Billing',
      'Notifications',
      'Log out',
    ])
    await waitForFocus(account.getByRole('menuitem', { name: 'Account' }))
    await page.keyboard.press('Escape')
    await waitForFocus(user)
  })

  it('shows the last 3 months, 30 days or 7 days with the buttons on a wide card and the select on a narrow one', async (t) => {
    let { page } = await open(t, path)
    let card = page.locator('[data-slot="chart-area-interactive"]')
    let days = card.locator('[data-slot="chart-table"] tbody tr')
    assert.equal(await days.count(), 91)
    let ranges = card.getByRole('group', { name: 'Time range' })
    await ranges.getByRole('button', { name: 'Last 30 days' }).click()
    await page.waitForFunction(
      () =>
        document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr').length ===
        31,
    )
    assert.equal(await ranges.getByRole('button', { name: 'Last 30 days' }).getAttribute('aria-pressed'), 'true')
    assert.match(await card.locator('[data-slot="card-description"]').innerText(), /Total for the last 30 days/)
    // Pressing the range that shows keeps it.
    await ranges.getByRole('button', { name: 'Last 30 days' }).click()
    assert.equal(await ranges.getByRole('button', { name: 'Last 30 days' }).getAttribute('aria-pressed'), 'true')

    // A narrow window starts on the last 7 days, and the select picks another range from the keyboard.
    await page.setViewportSize({ width: 390, height: 720 })
    await visit(page, path)
    await page.waitForFunction(
      () =>
        document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr').length ===
        8,
    )
    let select = card.getByRole('combobox', { name: 'Time range' })
    assert.ok(await select.isVisible())
    assert.ok(await ranges.isHidden())
    await select.focus()
    await page.keyboard.press('Enter')
    await page.getByRole('option', { name: 'Last 3 months' }).waitFor()
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await page.waitForFunction(
      () =>
        document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr').length ===
        91,
    )
    assert.equal(await select.innerText(), 'Last 3 months')
  })

  it('inspects the chart from the keyboard', async (t) => {
    let { page } = await open(t, path)
    let chart = page.locator('[data-slot="chart-area-interactive"] [data-slot="chart-surface"]')
    await chart.focus()
    await page.keyboard.press('End')
    let tooltip = page.locator('[data-slot="chart-area-interactive"] [data-slot="chart-tooltip"]')
    await tooltip.waitFor()
    assert.match(await tooltip.innerText(), /Jun 30/)
    assert.match(await tooltip.innerText(), /Desktop\s+446/)
  })

  it('keeps keyboard focus on the pager when the button pressed turns off at the first or last page', async (t) => {
    let { page } = await open(t, path)
    let pages = page.locator('[data-slot="data-table-page"]')
    let button = (name: string) => page.getByRole('button', { name: `Go to ${name} page` })
    await button('next').focus()
    await page.keyboard.press('Enter')
    await waitForText(pages, 'Page 2 of 7')
    await waitForFocus(button('next'))

    await button('previous').focus()
    await page.keyboard.press('Enter')
    await waitForText(pages, 'Page 1 of 7')
    await waitForFocus(button('next'))

    await button('last').focus()
    await page.keyboard.press('Enter')
    await waitForText(pages, 'Page 7 of 7')
    await waitForFocus(button('previous'))

    await button('first').focus()
    await page.keyboard.press(' ')
    await waitForText(pages, 'Page 1 of 7')
    await waitForFocus(button('next'))
  })

  it('selects rows, pages through them, changes the rows per page and hides columns', async (t) => {
    let { page } = await open(t, path)
    let summary = page.locator('[data-slot="data-table-selection"]')
    let pages = page.locator('[data-slot="data-table-page"]')
    assert.equal(await summary.innerText(), '0 of 68 row(s) selected.')
    await table(page).getByRole('checkbox', { name: 'Select Cover page' }).check()
    await waitForText(summary, '1 of 68 row(s) selected.')
    await table(page).getByRole('checkbox', { name: 'Select all rows on this page' }).check()
    await waitForText(summary, '10 of 68 row(s) selected.')

    assert.equal(await pages.innerText(), 'Page 1 of 7')
    await page.getByRole('button', { name: 'Go to next page' }).click()
    await waitForText(pages, 'Page 2 of 7')
    assert.equal((await order(page))[0], sections[10]!.header)
    await page.getByRole('combobox', { name: 'Rows per page' }).click()
    await page.getByRole('option', { name: '20' }).click()
    await waitForText(pages, 'Page 1 of 4')
    assert.equal((await order(page)).length, 20)

    await page.getByRole('button', { name: /Columns/ }).click()
    let menu = page.getByRole('menu', { name: 'Columns' })
    assert.deepEqual(await menu.getByRole('menuitemcheckbox').allInnerTexts(), [
      'Type',
      'Status',
      'Target',
      'Limit',
      'Reviewer',
    ])
    await menu.getByRole('menuitemcheckbox', { name: 'Status' }).click()
    await page.waitForFunction(() => !document.querySelector('th[data-column="status"]'))
    await page.keyboard.press('Escape')
    assert.deepEqual(await table(page).locator('thead th').allInnerTexts(), [
      'Reorder',
      '',
      'Header',
      'Section Type',
      'Target',
      'Limit',
      'Reviewer',
      'Actions',
    ])
  })

  it('reorders a row from the keyboard, says where it is, and puts it back on Escape', async (t) => {
    let { page } = await open(t, path)
    let handle = table(page).getByRole('button', { name: 'Reorder Cover page' })
    await handle.focus()
    await page.keyboard.press('Space')
    await waitForText(
      announced(page),
      'Picked up Cover page. It is in row 1 of 10. Move it with the arrow keys, then press Space to drop it, or Escape to cancel.',
    )
    assert.equal(await handle.getAttribute('aria-pressed'), 'true')
    await page.keyboard.press('ArrowDown')
    await waitForText(announced(page), 'Cover page moved to row 2 of 10.')
    await page.keyboard.press('ArrowDown')
    await waitForText(announced(page), 'Cover page moved to row 3 of 10.')
    await waitForFocus(handle)
    assert.deepEqual((await order(page)).slice(0, 3), ['Table of contents', 'Executive summary', 'Cover page'])
    await page.keyboard.press('Space')
    await waitForText(announced(page), 'Dropped Cover page in row 3 of 10.')
    assert.equal(await handle.getAttribute('aria-pressed'), 'false')

    await page.keyboard.press('Space')
    await page.keyboard.press('ArrowUp')
    await waitForText(announced(page), 'Cover page moved to row 2 of 10.')
    await page.keyboard.press('Escape')
    await waitForText(announced(page), 'Moving Cover page was cancelled. It is back in row 3 of 10.')
    assert.deepEqual((await order(page)).slice(0, 3), ['Table of contents', 'Executive summary', 'Cover page'])
    await waitForFocus(handle)

    // The first row can't move up.
    let first = table(page).getByRole('button', { name: 'Reorder Table of contents' })
    await first.focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('ArrowUp')
    await waitForText(announced(page), 'Table of contents is already in the first row of this page.')
    await page.keyboard.press('Tab')
    await waitForText(announced(page), 'Dropped Table of contents in row 1 of 10.')
  })

  it('reorders a row by dragging its handle', async (t) => {
    let { page } = await open(t, path)
    let handle = table(page).getByRole('button', { name: 'Reorder Cover page' })
    await handle.scrollIntoViewIfNeeded()
    let from = (await handle.boundingBox())!
    let to = (await table(page).getByRole('button', { name: 'Reorder Technical approach' }).boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    for (let step = 1; step <= 10; step++) {
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2 + ((to.y - from.y + 4) * step) / 10)
    }
    assert.equal(await table(page).locator('tbody tr[data-dragging]').count(), 1)
    await page.mouse.up()
    await waitForText(announced(page), 'Dropped Cover page in row 4 of 10.')
    assert.deepEqual((await order(page)).slice(0, 4), [
      'Table of contents',
      'Executive summary',
      'Technical approach',
      'Cover page',
    ])
    assert.equal(await table(page).locator('tbody tr[data-dragging], tbody tr[style*="translate"]').count(), 0)
  })

  it("drags a row into the page's last place", async (t) => {
    let { page } = await open(t, path)
    let rows = await order(page)
    let [ninth, last] = [rows[8]!, rows[9]!]
    let handle = table(page).getByRole('button', { name: `Reorder ${ninth}` })
    await handle.scrollIntoViewIfNeeded()
    let from = (await handle.boundingBox())!
    let below = (await table(page)
      .getByRole('button', { name: `Reorder ${last}` })
      .boundingBox())!
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.down()
    // Past the last row's middle, as far as the pointer goes below the table.
    for (let step = 1; step <= 10; step++) {
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2 + ((below.y - from.y + 80) * step) / 10)
    }
    await page.mouse.up()
    await waitForText(announced(page), `Dropped ${ninth} in row 10 of 10.`)
    assert.deepEqual((await order(page)).slice(8), [last, ninth])
  })

  it("opens a row's drawer with its chart and form, saves it into the table with a toast, and gives focus back", async (t) => {
    let { page, sent } = await open(t, path)
    let trigger = table(page).getByRole('button', { name: 'Cover page', exact: true })
    await trigger.click()
    let drawer = page.getByRole('dialog', { name: 'Cover page' })
    await drawer.waitFor()
    assert.ok(await drawer.locator('[data-slot="chart-surface"][aria-label="Visitors of Cover page"]').isVisible())
    assert.equal(await drawer.getByLabel('Header').inputValue(), 'Cover page')
    assert.equal(await drawer.getByRole('combobox', { name: 'Type' }).innerText(), 'Cover page')
    assert.equal(await drawer.getByRole('combobox', { name: 'Status' }).innerText(), 'In Process')
    assert.equal(await drawer.getByRole('combobox', { name: 'Reviewer' }).innerText(), 'Eddie Lake')
    await drawer.getByLabel('Target').fill('20')
    await drawer.getByRole('combobox', { name: 'Status' }).click()
    await page.getByRole('option', { name: 'Done' }).click()
    await drawer.getByRole('button', { name: 'Submit' }).click()
    await page
      .getByRole('region', { name: /Notifications/ })
      .getByText('Saving Cover page')
      .waitFor()
    await drawer.getByRole('button', { name: 'Done' }).click()
    await drawer.waitFor({ state: 'hidden' })
    await waitForFocus(trigger)

    // The table shows what the drawer saved, and the drawer shows it again when it opens.
    let row = table(page)
      .locator('tbody tr')
      .filter({ has: page.getByRole('button', { name: 'Cover page', exact: true }) })
    assert.equal(await table(page).getByLabel('Target of Cover page').inputValue(), '20')
    assert.match(await row.innerText(), /\bDone\b/)
    await trigger.click()
    await drawer.waitFor()
    assert.equal(await drawer.getByLabel('Target').inputValue(), '20')
    assert.equal(await drawer.getByRole('combobox', { name: 'Status' }).innerText(), 'Done')
    assert.deepEqual(sent, [])
  })

  it("saves a row's target from the table with Enter, assigns a reviewer, and keeps both through paging and in its drawer", async (t) => {
    let { page, sent } = await open(t, path)
    let target = table(page).getByLabel('Target of Cover page')
    await target.fill('21')
    await target.press('Enter')
    let toasts = page.getByRole('region', { name: /Notifications/ })
    await toasts.getByText('Saving Cover page').waitFor()
    await toasts.getByText('Done').waitFor({ timeout: 5_000 })

    let reviewer = table(page).getByRole('combobox', { name: 'Reviewer of Innovation and Advantages' })
    await reviewer.click()
    await page.getByRole('option', { name: 'Eddie Lake' }).click()
    assert.equal(await reviewer.innerText(), 'Eddie Lake')
    await waitForFocus(reviewer)

    // Both edits stay through paging, and the row's drawer opens with them.
    let pages = page.locator('[data-slot="data-table-page"]')
    // The toasts cover the page buttons' corner, so it pages from the keyboard.
    await page.getByRole('button', { name: 'Go to next page' }).press('Enter')
    await waitForText(pages, 'Page 2 of 7')
    await page.getByRole('button', { name: 'Go to previous page' }).press('Enter')
    await waitForText(pages, 'Page 1 of 7')
    assert.equal(await table(page).getByLabel('Target of Cover page').inputValue(), '21')
    assert.equal(await reviewer.innerText(), 'Eddie Lake')
    await table(page).getByRole('button', { name: 'Cover page', exact: true }).click()
    let drawer = page.getByRole('dialog', { name: 'Cover page' })
    assert.equal(await drawer.getByLabel('Target').inputValue(), '21')
    assert.equal(page.url().endsWith(path), true)
    assert.deepEqual(sent, [])
  })

  it("keeps a row's target the same in the table and its drawer when both edit it, also after a blank", async (t) => {
    let { page, sent } = await open(t, path)
    let field = table(page).getByLabel('Target of Cover page')
    let trigger = table(page).getByRole('button', { name: 'Cover page', exact: true })
    let drawer = page.getByRole('dialog', { name: 'Cover page', exact: true })
    let saved = page.getByRole('region', { name: /Notifications/ }).getByText('Saving Cover page')
    async function inDrawer(target?: string) {
      await trigger.click()
      await drawer.waitFor()
      let value = await drawer.getByLabel('Target').inputValue()
      if (target !== undefined) {
        await drawer.getByLabel('Target').fill(target)
        await drawer.getByRole('button', { name: 'Submit' }).click()
        await saved.first().waitFor()
      }
      await drawer.getByRole('button', { name: 'Done' }).click()
      await drawer.waitFor({ state: 'hidden' })
      return value
    }

    await field.fill('21')
    await field.press('Enter')
    assert.equal(await inDrawer('25'), '21')
    assert.equal(await field.inputValue(), '25')

    // Enter on the field the drawer refreshed saves the drawer's value, not the one typed before it.
    await field.press('Enter')
    assert.equal(await inDrawer(), '25')

    // A blank keeps the saved value, in the field and in the drawer.
    await field.fill('')
    await field.press('Enter')
    assert.equal(await field.inputValue(), '25')
    assert.equal(await inDrawer(), '25')
    assert.deepEqual(sent, [])
  })

  it('switches the view with the tabs on a wide page and the select on a narrow one', async (t) => {
    let { page } = await open(t, path)
    await page.getByRole('tab', { name: /Past Performance/ }).click()
    assert.ok(await table(page).isHidden())
    await page.getByRole('tab', { name: 'Outline' }).click()
    await table(page).waitFor()

    await page.setViewportSize({ width: 390, height: 720 })
    let view = page.getByRole('combobox', { name: 'View', exact: true })
    await view.click()
    await page.getByRole('option', { name: 'Key Personnel' }).click()
    await table(page).waitFor({ state: 'hidden' })
    await page.setViewportSize({ width: 1280, height: 720 })
    assert.equal(await page.getByRole('tab', { name: /Key Personnel/ }).getAttribute('aria-selected'), 'true')
  })

  it("renders the whole dashboard on the server, and turns off the table's controls until the script runs", async (t) => {
    let { page, sent } = await open(t, path, { javaScript: false })
    assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Documents')
    assert.ok(await page.getByRole('link', { name: 'Lifecycle' }).isVisible())
    assert.equal(await page.locator('[data-slot="section-cards"] [data-slot="card"]').count(), 4)
    assert.equal(
      await page.locator('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr').count(),
      91,
    )
    assert.deepEqual((await order(page)).slice(0, 2), ['Cover page', 'Table of contents'])
    assert.ok(await table(page).getByRole('button', { name: 'Reorder Cover page' }).isDisabled())
    let target = table(page).getByLabel('Target of Cover page')
    assert.ok(await target.isDisabled())
    assert.deepEqual(sent, [])
  })
})
