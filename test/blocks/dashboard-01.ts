// Dashboard 01's parameters and own cases, which test/dashboard-blocks.test.e2e.ts runs.
import type { Locator, Page } from 'playwright'
import * as assert from 'remix/assert'

import { sections } from '../../registry/blocks/dashboard-01/data.tsx'
import type { DashboardBlockTests } from '../block-tests.ts'
import { reportMetric } from '../metrics.ts'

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

/** The middle of an element, in the window. */
async function centerOf(locator: Locator) {
  let box = (await locator.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

/** The first and last date the chart's table lists. */
async function firstAndLastDay(card: Locator) {
  let days = await card.locator('[data-slot="chart-table"] tbody th').allInnerTexts()
  return [days[0], days.at(-1)]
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

/**
 * Presses a pager button and waits for the page it names. It reports the time from the page's click to the new
 * status, which depends on the runner's speed, instead of asserting it (#1120): closed row menus and selects made
 * WebKit lay the table out again for each of them, so a page change took over a second there.
 */
async function changePageTimed(page: Page, direction: 'next' | 'previous', expected: string) {
  let pages = page.locator('[data-slot="data-table-page"]')
  let timing = await pages.evaluateHandle((element, expected) => {
    let timing: { clicked?: number; shown?: number } = {}
    element.ownerDocument.addEventListener('click', () => (timing.clicked ??= performance.now()), {
      capture: true,
      once: true,
    })
    let observer = new MutationObserver(() => {
      if ((element as HTMLElement).innerText.trim() !== expected) return
      timing.shown ??= performance.now()
      observer.disconnect()
    })
    observer.observe(element, { childList: true, subtree: true, characterData: true })
    return timing
  }, expected)
  await page.getByRole('button', { name: `Go to ${direction} page` }).click()
  await waitForText(pages, expected)
  let { clicked, shown } = await timing.jsonValue()
  await timing.dispose()
  assert.ok(Number.isFinite(clicked), 'the page saw no click on the pager button')
  assert.ok(Number.isFinite(shown), `the page status never showed ${expected}`)
  reportMetric({
    name: "Dashboard 01's page change, from the click to the new page's status",
    budgetMs: 500,
    observedMs: shown! - clicked!,
    project: page.context().browser()?.browserType().name(),
  })
}

/**
 * Starts recording each save notice the page's Notifications viewport shows, also one it removes again before the
 * test looks. It watches only the viewport, and fails when Dashboard 01 hasn't mounted one. The returned function
 * stops recording and gives the notices' text.
 */
async function recordSaveNotices(page: Page) {
  let viewport = page.locator('[data-slot="toast-viewport"]')
  if ((await viewport.count()) === 0) {
    throw new Error(
      'Dashboard 01 has no Notifications viewport, [data-slot="toast-viewport"], to watch for save notices',
    )
  }
  let recorder = await viewport.evaluateHandle((viewport) => {
    let notices: string[] = []
    let record = (records: MutationRecord[]) => {
      for (let record of records) {
        let shown = record.type === 'characterData' ? [record.target] : [...record.addedNodes]
        for (let node of shown) {
          let text = node.textContent?.trim() ?? ''
          if (/Saving \S/.test(text)) notices.push(text)
        }
      }
    }
    let observer = new MutationObserver(record)
    observer.observe(viewport, { childList: true, subtree: true, characterData: true })
    return { notices, observer, record, viewport }
  })
  return async () => {
    let { notices, connected } = await recorder.evaluate(({ notices, observer, record, viewport }) => {
      record(observer.takeRecords())
      observer.disconnect()
      return { notices, connected: viewport.isConnected }
    })
    await recorder.dispose()
    assert.ok(connected, 'Dashboard 01 replaced its Notifications viewport while the test watched it')
    return notices
  }
}

export default {
  params: {
    async rendered(page, width) {
      assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Documents')
      assert.equal(await page.locator('[data-slot="section-cards"] [data-slot="card"]').count(), 4)
      assert.equal(await page.locator('[data-slot="sidebar"]:visible').count(), width === 1280 ? 1 : 0)
      assert.ok(await table(page).isVisible(), `the table shows at ${width}px`)
    },
  },
  cases: [
    {
      title: "keeps each card's figure on one line where shadcn's does, and links the block's source from the header",
      async run(t, { open }) {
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
      },
    },
    {
      title:
        'fits a 320px window without scrolling sideways, also with text at 200%, while the table scrolls in its region',
      async run(t, { open }) {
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
      },
    },
    {
      title:
        'collapses its sidebar with the trigger and Ctrl+B on a wide window, and opens it as a sheet on a narrow one',
      async run(t, { open, visit, waitForFocus }) {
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
      },
    },
    {
      title: "opens a document's menu and the account's menu from the keyboard",
      async run(t, { open, waitForFocus }) {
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
      },
    },
    {
      title:
        'shows the last 3 months, 30 days or 7 days with the buttons on a wide card and the select on a narrow one',
      async run(t, { open, visit }) {
        let { page } = await open(t, path)
        let card = page.locator('[data-slot="chart-area-interactive"]')
        let days = card.locator('[data-slot="chart-table"] tbody tr')
        assert.equal(await days.count(), 91)
        let ranges = card.getByRole('group', { name: 'Time range' })
        await ranges.getByRole('button', { name: 'Last 30 days' }).click()
        await page.waitForFunction(
          () =>
            document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr')
              .length === 30,
        )
        assert.equal(await ranges.getByRole('button', { name: 'Last 30 days' }).getAttribute('aria-pressed'), 'true')
        assert.deepEqual(await firstAndLastDay(card), ['2024-06-01', '2024-06-30'])
        assert.match(await card.locator('[data-slot="card-description"]').innerText(), /Total for the last 30 days/)
        // Pressing the range that shows keeps it.
        await ranges.getByRole('button', { name: 'Last 30 days' }).click()
        assert.equal(await ranges.getByRole('button', { name: 'Last 30 days' }).getAttribute('aria-pressed'), 'true')

        // A narrow window starts on the last 7 days, and the select picks another range from the keyboard.
        await page.setViewportSize({ width: 390, height: 720 })
        await visit(page, path)
        await page.waitForFunction(
          () =>
            document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr')
              .length === 7,
        )
        assert.deepEqual(await firstAndLastDay(card), ['2024-06-24', '2024-06-30'])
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
            document.querySelectorAll('[data-slot="chart-area-interactive"] [data-slot="chart-table"] tbody tr')
              .length === 91,
        )
        assert.equal(await select.innerText(), 'Last 3 months')
      },
    },
    {
      title: 'inspects the chart from the keyboard',
      async run(t, { open }) {
        let { page } = await open(t, path)
        let chart = page.locator('[data-slot="chart-area-interactive"] [data-slot="chart-surface"]')
        await chart.focus()
        await page.keyboard.press('End')
        let tooltip = page.locator('[data-slot="chart-area-interactive"] [data-slot="chart-tooltip"][data-open]')
        await tooltip.waitFor()
        assert.match(await tooltip.innerText(), /Jun 30/)
        assert.match(await tooltip.innerText(), /Desktop\s+446/)
      },
    },
    {
      title: 'keeps keyboard focus on the pager when the button pressed turns off at the first or last page',
      async run(t, { open, waitForFocus }) {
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
      },
    },
    {
      title: 'selects rows, pages through them, changes the rows per page and hides columns',
      async run(t, { open }) {
        let { page } = await open(t, path)
        let summary = page.locator('[data-slot="data-table-selection"]')
        let pages = page.locator('[data-slot="data-table-page"]')
        assert.equal(await summary.innerText(), '0 of 68 row(s) selected.')
        await table(page).getByRole('checkbox', { name: 'Select Cover page' }).check()
        await waitForText(summary, '1 of 68 row(s) selected.')
        await table(page).getByRole('checkbox', { name: 'Select all rows on this page' }).check()
        await waitForText(summary, '10 of 68 row(s) selected.')

        assert.equal(await pages.innerText(), 'Page 1 of 7')
        await changePageTimed(page, 'next', 'Page 2 of 7')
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
      },
    },
    {
      title: 'reorders a row from the keyboard, says where it is, and puts it back on Escape',
      async run(t, { open, waitForFocus }) {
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
      },
    },
    {
      title: 'reorders a row by dragging its handle',
      async run(t, { open }) {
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
      },
    },
    {
      title: "drags a row into the page's last place",
      async run(t, { open }) {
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
          await page.mouse.move(
            from.x + from.width / 2,
            from.y + from.height / 2 + ((below.y - from.y + 80) * step) / 10,
          )
        }
        await page.mouse.up()
        await waitForText(announced(page), `Dropped ${ninth} in row 10 of 10.`)
        assert.deepEqual((await order(page)).slice(8), [last, ninth])
      },
    },
    {
      title: 'puts a dragged row back when the pointer is lost, and leaves the order alone without a vertical drag',
      async run(t, { open }) {
        let { page } = await open(t, path)
        let before = await order(page)
        let handle = table(page).getByRole('button', { name: 'Reorder Cover page' })
        await handle.scrollIntoViewIfNeeded()
        let { x, y } = await centerOf(handle)
        let moved = table(page).locator('tbody tr[data-dragging], tbody tr[style*="translate"]')

        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x + 1, y + 1)
        assert.equal(await moved.count(), 0, 'a press that wobbles starts no drag')
        await page.mouse.move(x + 60, y)
        await page.mouse.up()
        assert.equal(await moved.count(), 0)

        await handle.evaluate((element) => {
          element.addEventListener('gotpointercapture', (event) => {
            element.dataset.pointer = String((event as PointerEvent).pointerId)
          })
        })
        await page.mouse.move(x, y)
        await page.mouse.down()
        for (let step = 1; step <= 5; step++) await page.mouse.move(x, y + 30 * step)
        assert.equal(await table(page).locator('tbody tr[data-dragging]').count(), 1)
        await handle.evaluate((element) => element.releasePointerCapture(Number(element.dataset.pointer)))
        // The browser reports the lost capture with the pointer's next event.
        await page.mouse.move(x, y + 160)
        await table(page).locator('tbody tr[data-dragging]').waitFor({ state: 'detached', timeout: 5_000 })
        assert.equal(await moved.count(), 0)
        await page.mouse.up()
        assert.deepEqual(await order(page), before)
        assert.equal((await announced(page).innerText()).trim(), '')
      },
    },
    {
      title: 'keeps a row the keyboard picked up out of the reach of a drag',
      async run(t, { open }) {
        let { page } = await open(t, path)
        let before = await order(page)
        let handle = table(page).getByRole('button', { name: 'Reorder Cover page' })
        await handle.focus()
        await page.keyboard.press('Space')
        await handle.and(page.locator('[aria-pressed="true"]')).waitFor()
        let { x, y } = await centerOf(handle)
        await page.mouse.move(x, y)
        await page.mouse.down()
        for (let step = 1; step <= 5; step++) await page.mouse.move(x, y + 30 * step)
        assert.equal(await table(page).locator('tbody tr[data-dragging]').count(), 0)
        await page.mouse.up()
        assert.deepEqual(await order(page), before)
      },
    },
    {
      title: 'reorders a row by touch, without scrolling the page',
      async run(t, { open }) {
        let { page } = await open(t, path)
        // Only Chromium's protocol sends a touch that moves.
        if (page.context().browser()?.browserType().name() !== 'chromium') return
        let handle = table(page).getByRole('button', { name: 'Reorder Cover page' })
        await handle.scrollIntoViewIfNeeded()
        let from = await centerOf(handle)
        let to = await centerOf(table(page).getByRole('button', { name: 'Reorder Executive summary' }))
        let scrolled = await page.evaluate(() => window.scrollY)
        let cdp = await page.context().newCDPSession(page)
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
        for (let step = 1; step <= 6; step++) {
          let point = { x: from.x, y: from.y + ((to.y + 4 - from.y) * step) / 6 }
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [point] })
        }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
        await waitForText(announced(page), 'Dropped Cover page in row 3 of 10.')
        assert.deepEqual((await order(page)).slice(0, 3), ['Table of contents', 'Executive summary', 'Cover page'])
        assert.equal(await page.evaluate(() => window.scrollY), scrolled)
      },
    },
    {
      title: "opens a row's drawer with its chart and form, saves it into the table with a toast, and gives focus back",
      async run(t, { open, waitForFocus }) {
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
      },
    },
    {
      title:
        "saves only the drawer's changed fields, keeps the row's unsaved table edit, and leaves the pager clickable under its toast",
      async run(t, { open }) {
        let { page, sent } = await open(t, path)
        let limit = table(page).getByLabel('Limit of Cover page')
        await limit.fill('9')
        let trigger = table(page).getByRole('button', { name: 'Cover page', exact: true })
        let drawer = page.getByRole('dialog', { name: 'Cover page', exact: true })
        await trigger.click()
        await drawer.waitFor()
        await drawer.getByLabel('Target').fill('20')
        await drawer.getByRole('button', { name: 'Submit' }).click()
        let toast = page.getByRole('region', { name: /Notifications/ }).getByText('Saving Cover page')
        await toast.waitFor()
        await drawer.getByRole('button', { name: 'Done' }).click()
        await drawer.waitFor({ state: 'hidden' })

        // The saved target shows, and the limit typed in the table but never saved stays as typed.
        assert.equal(await table(page).getByLabel('Target of Cover page').inputValue(), '20')
        assert.equal(await limit.inputValue(), '9')

        // While the save's toast shows, nothing covers a pager button, and Next and Previous take real clicks.
        let pages = page.locator('[data-slot="data-table-page"]')
        let next = page.getByRole('button', { name: 'Go to next page' })
        await next.scrollIntoViewIfNeeded()
        assert.ok(
          await page
            .getByRole('region', { name: /Notifications/ })
            .getByRole('dialog')
            .first()
            .isVisible(),
        )
        for (let name of ['Go to first page', 'Go to previous page', 'Go to next page', 'Go to last page']) {
          let button = page.getByRole('button', { name })
          let box = (await button.boundingBox())!
          let hit = await page.evaluate(
            ([x, y]) => document.elementFromPoint(x!, y!)?.closest('button')?.textContent?.trim() ?? null,
            [box.x + box.width / 2, box.y + box.height / 2],
          )
          assert.equal(hit, name, `${name} is the element under its center`)
        }
        await next.click()
        await waitForText(pages, 'Page 2 of 7')
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await waitForText(pages, 'Page 1 of 7')

        // The row saved only its target: its drawer opens with the limit it had.
        await trigger.click()
        await drawer.waitFor()
        assert.equal(await drawer.getByLabel('Target').inputValue(), '20')
        assert.equal(await drawer.getByLabel('Limit').inputValue(), '5')
        assert.deepEqual(sent, [])
      },
    },
    {
      title: "draws the account's initials with its avatar's corners when its picture doesn't load",
      async run(t, { open, visit }) {
        let { page } = await open(t, path)
        // The picture is a data URL, which no route can refuse, so the page's own policy refuses every image, and the
        // browser fails to load the picture whether the server's HTML or the script sets it.
        await page.route(`**${path}`, async (route) => {
          let response = await route.fetch()
          await route.fulfill({
            response,
            headers: { ...response.headers(), 'content-security-policy': "img-src 'none'" },
          })
        })
        await visit(page, path)
        assert.equal(
          await page
            .locator('[data-slot="avatar-image"]')
            .first()
            .evaluate((image) => (image as HTMLImageElement).src.startsWith('data:image/svg')),
          true,
          'the page still names the picture',
        )
        let fallbacks = page.locator('[data-slot="avatar-fallback"]')
        await fallbacks.first().waitFor()
        let corners = await fallbacks.evaluateAll((elements) =>
          elements.map((element) => [
            getComputedStyle(element.parentElement!).borderTopLeftRadius,
            getComputedStyle(element).borderTopLeftRadius,
          ]),
        )
        assert.equal(corners.length, 2)
        for (let [avatar, fallback] of corners) {
          assert.notEqual(avatar, '9999px')
          assert.equal(fallback, avatar)
        }
      },
    },
    {
      title:
        "saves a row's target from the table with Enter, assigns a reviewer, and keeps both through paging and in its drawer",
      async run(t, { open, waitForFocus }) {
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
        await page.getByRole('button', { name: 'Go to next page' }).click()
        await waitForText(pages, 'Page 2 of 7')
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await waitForText(pages, 'Page 1 of 7')
        assert.equal(await table(page).getByLabel('Target of Cover page').inputValue(), '21')
        assert.equal(await reviewer.innerText(), 'Eddie Lake')
        await table(page).getByRole('button', { name: 'Cover page', exact: true }).click()
        let drawer = page.getByRole('dialog', { name: 'Cover page' })
        assert.equal(await drawer.getByLabel('Target').inputValue(), '21')
        assert.equal(page.url().endsWith(path), true)
        assert.deepEqual(sent, [])
      },
    },
    {
      title: "keeps a row's target the same in the table and its drawer when both edit it, also after a blank",
      async run(t, { open }) {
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
      },
    },
    {
      title:
        "keeps each row's unsaved Target and Limit through paging, apart from its saved values, until a save replaces them",
      async run(t, { open, visit }) {
        let { page, sent } = await open(t, path)
        let pages = page.locator('[data-slot="data-table-page"]')
        let field = (name: string, header: string) => table(page).getByLabel(`${name} of ${header}`)
        async function roundTrip() {
          await page.getByRole('button', { name: 'Go to next page' }).click()
          await waitForText(pages, 'Page 2 of 7')
          await page.getByRole('button', { name: 'Go to previous page' }).click()
          await waitForText(pages, 'Page 1 of 7')
        }
        async function inDrawer(header: string, save?: { label: 'Target' | 'Limit'; value: string }) {
          let drawer = page.getByRole('dialog', { name: header, exact: true })
          await table(page).getByRole('button', { name: header, exact: true }).click()
          await drawer.waitFor()
          let values = [await drawer.getByLabel('Target').inputValue(), await drawer.getByLabel('Limit').inputValue()]
          if (save) {
            await drawer.getByLabel(save.label).fill(save.value)
            await drawer.getByRole('button', { name: 'Submit' }).click()
            await page
              .getByRole('region', { name: /Notifications/ })
              .getByText(`Saving ${header}`)
              .first()
              .waitFor()
          }
          await drawer.getByRole('button', { name: 'Done' }).click()
          await drawer.waitFor({ state: 'hidden' })
          return values
        }

        // Drafts on the first page, an empty one included, and one on the second page. Every save notice from here
        // to the last unsaved page change counts, also one that's gone again by then.
        let stopRecording = await recordSaveNotices(page)
        await field('Target', 'Cover page').fill('33')
        await field('Limit', 'Cover page').fill('')
        await field('Target', 'Table of contents').fill('44')
        await page.getByRole('button', { name: 'Go to next page' }).click()
        await waitForText(pages, 'Page 2 of 7')
        assert.equal(await field('Target', 'Past Performance').inputValue(), '22')
        await field('Limit', 'Past Performance').fill('7')
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await waitForText(pages, 'Page 1 of 7')

        // Each field shows its own row's draft, and the fields without one their saved values.
        assert.equal(await field('Target', 'Cover page').inputValue(), '33')
        assert.equal(await field('Limit', 'Cover page').inputValue(), '')
        assert.equal(await field('Target', 'Table of contents').inputValue(), '44')
        assert.equal(await field('Limit', 'Table of contents').inputValue(), '24')
        assert.equal(await field('Target', 'Executive summary').inputValue(), '10')
        await page.getByRole('button', { name: 'Go to next page' }).click()
        await waitForText(pages, 'Page 2 of 7')
        assert.equal(await field('Limit', 'Past Performance').inputValue(), '7')
        assert.equal(await field('Target', 'Past Performance').inputValue(), '22')

        // Paging saved nothing: no notice at any point, and the drawer opens with the saved values.
        let shown = await stopRecording()
        assert.deepEqual(shown, [], `paging an unsaved draft showed ${JSON.stringify(shown)}`)
        assert.deepEqual(await inDrawer('Past Performance'), ['22', '33'])

        // Enter saves a restored draft, which then stays through paging and shows in the drawer.
        await field('Limit', 'Past Performance').press('Enter')
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await waitForText(pages, 'Page 1 of 7')
        assert.deepEqual(await inDrawer('Cover page'), ['18', '5'])
        await page.getByRole('button', { name: 'Go to next page' }).click()
        await waitForText(pages, 'Page 2 of 7')
        assert.equal(await field('Limit', 'Past Performance').inputValue(), '7')
        assert.deepEqual(await inDrawer('Past Performance'), ['22', '7'])
        await page.getByRole('button', { name: 'Go to previous page' }).click()
        await waitForText(pages, 'Page 1 of 7')

        // A blank draft submitted keeps the saved value.
        await field('Limit', 'Cover page').press('Enter')
        assert.equal(await field('Limit', 'Cover page').inputValue(), '5')
        await roundTrip()
        assert.equal(await field('Limit', 'Cover page').inputValue(), '5')

        // A drawer save of another field keeps the draft, and one of the drafted field replaces it.
        assert.deepEqual(await inDrawer('Table of contents', { label: 'Limit', value: '30' }), ['29', '24'])
        assert.deepEqual(await inDrawer('Cover page', { label: 'Target', value: '40' }), ['18', '5'])
        await roundTrip()
        assert.equal(await field('Target', 'Table of contents').inputValue(), '44')
        assert.equal(await field('Limit', 'Table of contents').inputValue(), '30')
        assert.equal(await field('Target', 'Cover page').inputValue(), '40')
        assert.deepEqual(await inDrawer('Table of contents'), ['29', '30'])
        assert.deepEqual(sent, [])

        // A fresh load starts with the sample values.
        await visit(page, path)
        assert.equal(await field('Target', 'Cover page').inputValue(), '18')
        assert.equal(await field('Target', 'Table of contents').inputValue(), '29')
      },
    },
    {
      title: 'switches the view with the tabs on a wide page and the select on a narrow one',
      async run(t, { open }) {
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
      },
    },
    {
      title: "renders the whole dashboard on the server, and turns off the table's controls until the script runs",
      async run(t, { open }) {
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
      },
    },
  ],
} satisfies DashboardBlockTests
