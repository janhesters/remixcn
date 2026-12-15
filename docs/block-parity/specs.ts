// What the block parity capture compares for each block: the parts it
// measures on both sites and the states it opens. A part is found the same
// way on both, by its data-slot, role or text, so the two sites' elements pair
// up even where their markup differs. capture.ts runs them.
import type { Frame, Locator } from 'playwright'

export interface Part {
  /** The part's name in capture.json and the summary, such as `card-title`. */
  name: string
  find: (frame: Frame) => Locator
}

export interface State {
  /** The state's name in its screenshot's file name, such as `account-menu`. */
  name: string
  /** The viewports it's captured at, by name. */
  viewports: Array<'desktop' | 'tablet' | 'phone'>
  /** Opens the state from the page as it loads. */
  open: (frame: Frame) => Promise<void>
  /** The part the screenshot scrolls into view first. */
  scrollTo?: (frame: Frame) => Locator
  /** Parts measured once it's open. */
  parts?: Part[]
  /** Where it opens: the standalone page, and on a wide window the gallery's frame too. Defaults to the page alone. */
  views?: Array<'standalone' | 'gallery'>
  /** What it reads once it's open, such as a tooltip's text, recorded beside what has focus. */
  read?: (frame: Frame) => Promise<Record<string, unknown>>
}

export interface BlockSpec {
  name: string
  /** shadcn's standalone page, which its gallery frames too. */
  shadcn: string
  parts: Part[]
  states: State[]
  /** The starting state every site shares before a view or state is captured, such as one chart range. */
  start?: {
    /** What the page shows now, read without changing it. */
    read: (frame: Frame) => Promise<Record<string, unknown>>
    /**
     * Brings the page to the starting state and checks it there, or, when the comparison is with the still image
     * shadcn's narrow gallery shows, to the state that image shows.
     */
    bring: (frame: Frame, toStill: boolean) => Promise<void>
    /** The state shadcn's still image shows, in words, for the record. */
    still: string
  }
}

const slot = (frame: Frame, name: string) => frame.locator(`[data-slot="${name}"]:visible`)
// shadcn's menu triggers take the dropdown trigger's data-slot, so its sidebar parts are found by data-sidebar too.
const menuButtons = '[data-slot="sidebar-menu-button"]:visible, [data-sidebar="menu-button"]:visible'
const sidebarButton = (frame: Frame, text: string) => frame.locator(menuButtons).filter({ hasText: text }).first()
// The trigger is a button() too on RemixCN, whose data-slot comes first, so both sites' are found by data-sidebar.
const sidebarTrigger = '[data-sidebar="trigger"]:visible'
const footerButton = (frame: Frame) => frame.locator('[data-slot="sidebar-footer"]').locator(menuButtons).first()
const menuAction = (frame: Frame) =>
  frame.locator('[data-slot="sidebar-menu-action"]:visible, [data-sidebar="menu-action"]:visible').first()
// RemixCN's chart card names its own slot, so both sites' fifth card is the chart's.
const cards = (frame: Frame) =>
  frame.locator('[data-slot="card"]:visible, [data-slot="chart-area-interactive"]:visible')
// The document table, not the data table RemixCN's chart keeps for screen readers.
const dataTable = (frame: Frame) => frame.locator('table:visible').filter({ hasText: 'Header' }).first()
const tableRow = (frame: Frame, index: number) => dataTable(frame).locator('tbody tr').nth(index)
const button = (frame: Frame, name: RegExp) => frame.getByRole('button', { name }).filter({ visible: true }).first()

async function openMenu(frame: Frame, trigger: Locator) {
  await trigger.click()
  await frame.getByRole('menu').filter({ visible: true }).first().waitFor()
}

async function openMenuByKey(frame: Frame, trigger: Locator, key: string) {
  await trigger.focus()
  await frame.page().keyboard.press(key)
  await frame.getByRole('menu').filter({ visible: true }).first().waitFor()
}

const chartCard = (frame: Frame) => cards(frame).nth(4)

/** The open menu's items, in order. */
async function menuItems(frame: Frame) {
  let menu = frame.getByRole('menu').filter({ visible: true }).first()
  return { items: await menu.locator('[role="menuitem"], [role="menuitemcheckbox"]').allInnerTexts() }
}

/** What the chart card says and draws: its description, the chosen range, its axis labels and the tooltip's text. */
async function readChart(frame: Frame) {
  return chartCard(frame).evaluate((card) => {
    let text = (element: Element | null | undefined) =>
      (element as HTMLElement | null)?.innerText?.trim().replace(/\s+/g, ' ') ?? ''
    let visible = (element: Element) => (element as HTMLElement).offsetParent !== null || element instanceof SVGElement
    let range =
      [...card.querySelectorAll('[aria-checked="true"], [aria-pressed="true"]')].find(visible) ??
      [...card.querySelectorAll('[data-state="on"]')].find(visible) ??
      [...card.querySelectorAll('[data-slot="select-trigger"]')].find(
        (trigger) => (trigger as HTMLElement).offsetParent,
      )
    let tooltip = card.querySelector('[data-slot="chart-tooltip"][data-open], .recharts-tooltip-wrapper')
    return {
      description: text(card.querySelector('[data-slot="card-description"]')),
      range: text(range),
      labels: [...card.querySelectorAll('svg text')].map((label) => label.textContent?.trim()).filter(Boolean),
      tooltip: text(tooltip),
    }
  })
}

/** Hovers the chart at a share of its width, as a pointer reading one day. */
async function hoverChart(frame: Frame, share: number) {
  let chart = slot(frame, 'chart').first()
  await chart.scrollIntoViewIfNeeded()
  let box = (await chart.boundingBox())!
  await frame.page().mouse.move(box.x + box.width * share, box.y + box.height * 0.5)
  await frame.page().waitForTimeout(400)
}

const pageText = (frame: Frame) =>
  frame
    .getByText(/^Page \d of 7$/)
    .filter({ visible: true })
    .first()
    .innerText()

/** The chart's chosen range and first date label, which tells 3 months (April) from 30 or 7 days (June). */
async function chartStart(frame: Frame) {
  let chart = await readChart(frame)
  return { range: chart.range, firstLabel: chart.labels[0] ?? '' }
}

/**
 * Brings the chart to the range its document shows by default, Last 7 days below 768px, as both sites' mobile check
 * says, and Last 3 months from there, or to Last 30 days, which shadcn's narrow gallery image shows. On a cold first load,
 * shadcn's own page sometimes starts a wide card on 7 days, as its mobile check races hydration, and its group then
 * marks 7 days checked while 3 months keeps data-state="on". So it reads both the chosen item and the chart's first
 * date, picks another range before the one it wants, so the group can't toggle itself off, and checks the result.
 */
async function bringRange(frame: Frame, toStill: boolean) {
  let item = (name: string) => slot(frame, 'toggle-group-item').filter({ hasText: name }).first()
  let wide = (await item('Last 3 months').count()) > 0
  let mobile = await frame.evaluate(() => matchMedia('(max-width: 767px)').matches)
  let target = toStill ? 'Last 30 days' : mobile ? 'Last 7 days' : 'Last 3 months'
  let month = target === 'Last 3 months' ? 'Apr' : 'Jun'
  let shows = ({ range, firstLabel }: { range: string; firstLabel: string }) =>
    range === target && firstLabel.startsWith(month)
  if (shows(await chartStart(frame))) return
  if (wide) {
    await item(target === 'Last 30 days' ? 'Last 7 days' : 'Last 30 days').click()
    await frame.page().waitForTimeout(200)
    await item(target).click()
  } else {
    await chartCard(frame).locator('[data-slot="select-trigger"]:visible').first().click()
    await frame.getByRole('option', { name: target }).filter({ visible: true }).first().click()
  }
  await frame.page().mouse.move(0, 0)
  await frame.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await frame.page().waitForTimeout(400)
  let now = await chartStart(frame)
  if (!shows(now)) throw new Error(`The chart shows ${now.range} from ${now.firstLabel}, not ${target}`)
}

export const dashboard01: BlockSpec = {
  name: 'dashboard-01',
  shadcn: 'https://ui.shadcn.com/view/new-york-v4/dashboard-01',
  start: { read: chartStart, bring: bringRange, still: 'Last 30 days' },
  parts: [
    { name: 'sidebar', find: (f) => slot(f, 'sidebar-inner').first() },
    { name: 'company-link', find: (f) => sidebarButton(f, 'Acme Inc.') },
    { name: 'quick-create', find: (f) => sidebarButton(f, 'Quick Create') },
    { name: 'inbox', find: (f) => button(f, /^Inbox$/) },
    { name: 'nav-dashboard', find: (f) => sidebarButton(f, 'Dashboard') },
    { name: 'nav-icon', find: (f) => sidebarButton(f, 'Dashboard').locator('svg').first() },
    { name: 'documents-label', find: (f) => slot(f, 'sidebar-group-label').first() },
    { name: 'nav-more', find: (f) => sidebarButton(f, 'More') },
    { name: 'account-button', find: (f) => footerButton(f) },
    { name: 'avatar', find: (f) => f.locator('[data-slot="sidebar-footer"] [data-slot="avatar"]:visible').first() },
    { name: 'inset', find: (f) => slot(f, 'sidebar-inset').first() },
    { name: 'header', find: (f) => f.locator('header:visible').first() },
    { name: 'sidebar-trigger', find: (f) => f.locator(sidebarTrigger).first() },
    { name: 'page-title', find: (f) => f.locator('h1:visible').first() },
    { name: 'github-link', find: (f) => f.getByRole('link', { name: 'GitHub' }).filter({ visible: true }).first() },
    { name: 'card', find: (f) => cards(f).first() },
    { name: 'card-description', find: (f) => slot(f, 'card-description').first() },
    { name: 'card-title', find: (f) => slot(f, 'card-title').first() },
    { name: 'card-badge', find: (f) => cards(f).first().locator('[data-slot="badge"]').first() },
    { name: 'card-badge-icon', find: (f) => cards(f).first().locator('[data-slot="badge"] svg').first() },
    { name: 'card-footer', find: (f) => slot(f, 'card-footer').first() },
    { name: 'chart-card', find: (f) => cards(f).nth(4) },
    { name: 'chart-title', find: (f) => cards(f).nth(4).locator('[data-slot="card-title"]') },
    { name: 'range-item', find: (f) => slot(f, 'toggle-group-item').first() },
    { name: 'range-select', find: (f) => cards(f).nth(4).locator('[data-slot="select-trigger"]:visible').first() },
    { name: 'chart', find: (f) => slot(f, 'chart').first() },
    { name: 'tabs-list', find: (f) => slot(f, 'tabs-list').first() },
    { name: 'tab', find: (f) => slot(f, 'tabs-trigger').first() },
    { name: 'tab-badge', find: (f) => slot(f, 'tabs-trigger').nth(1).locator('[data-slot="badge"]') },
    {
      name: 'view-select',
      find: (f) => f.locator('[data-slot="select-trigger"]:visible').filter({ hasText: 'Outline' }),
    },
    { name: 'columns-button', find: (f) => button(f, /Columns/) },
    { name: 'add-section', find: (f) => button(f, /Add Section/) },
    { name: 'table-frame', find: (f) => dataTable(f).locator('xpath=ancestor::div[2]') },
    { name: 'table-head', find: (f) => dataTable(f).locator('thead') },
    { name: 'header-cell', find: (f) => dataTable(f).locator('th').filter({ hasText: 'Header' }).first() },
    { name: 'row', find: (f) => tableRow(f, 0) },
    {
      name: 'row-checkbox',
      find: (f) => tableRow(f, 0).locator('[data-slot="checkbox"], input[type="checkbox"]').first(),
    },
    { name: 'drag-handle', find: (f) => tableRow(f, 0).locator('button').first() },
    { name: 'row-header-button', find: (f) => tableRow(f, 0).getByRole('button', { name: 'Cover page', exact: true }) },
    { name: 'type-badge', find: (f) => tableRow(f, 0).locator('[data-slot="badge"]').first() },
    { name: 'status-badge', find: (f) => tableRow(f, 0).locator('[data-slot="badge"]').nth(1) },
    { name: 'target-input', find: (f) => tableRow(f, 0).locator('input:not([type="checkbox"])').first() },
    { name: 'reviewer-select', find: (f) => tableRow(f, 7).locator('[data-slot="select-trigger"]') },
    { name: 'selection-count', find: (f) => f.getByText(/of 68 row\(s\) selected/).first() },
    {
      name: 'rows-per-page',
      find: (f) =>
        f
          .locator('[data-slot="select-trigger"]:visible')
          .filter({ hasText: /^\s*10\s*$/ })
          .first(),
    },
    {
      name: 'page-number',
      find: (f) =>
        f
          .getByText(/^Page 1 of 7$/)
          .filter({ visible: true })
          .first(),
    },
    { name: 'next-page', find: (f) => button(f, /next page/i) },
  ],
  states: [
    {
      name: 'quick-create-hover',
      viewports: ['desktop'],
      open: async (f) => sidebarButton(f, 'Quick Create').hover(),
    },
    {
      name: 'account-menu',
      viewports: ['desktop', 'tablet', 'phone'],
      views: ['standalone', 'gallery'],
      async open(f) {
        if (!(await footerButton(f).isVisible())) await f.locator(sidebarTrigger).first().click()
        await openMenu(f, footerButton(f))
      },
      read: menuItems,
      parts: [
        { name: 'menu', find: (f) => f.getByRole('menu').filter({ visible: true }).first() },
        { name: 'menu-item', find: (f) => f.getByRole('menuitem', { name: 'Account' }) },
        { name: 'menu-avatar', find: (f) => f.getByRole('menu').locator('[data-slot="avatar"]').first() },
      ],
    },
    {
      // The keyboard opens the account's menu with Enter and Space, and the first item takes focus.
      name: 'account-menu-enter',
      viewports: ['desktop', 'tablet'],
      views: ['standalone', 'gallery'],
      open: async (f) => openMenuByKey(f, footerButton(f), 'Enter'),
      read: menuItems,
    },
    {
      name: 'account-menu-space',
      viewports: ['desktop'],
      open: async (f) => openMenuByKey(f, footerButton(f), ' '),
      read: menuItems,
    },
    {
      // Escape closes it and gives focus back to the account's button.
      name: 'account-menu-escape',
      viewports: ['desktop'],
      async open(f) {
        await openMenuByKey(f, footerButton(f), 'Enter')
        await f.page().keyboard.press('Escape')
        await f.getByRole('menu').filter({ visible: true }).first().waitFor({ state: 'hidden' })
      },
    },
    {
      name: 'document-menu-keyboard',
      viewports: ['desktop'],
      async open(f) {
        await sidebarButton(f, 'Data Library').focus()
        await f.page().keyboard.press('Tab')
        await f.page().keyboard.press('Enter')
        await f.getByRole('menu').filter({ visible: true }).first().waitFor()
      },
      read: menuItems,
    },
    {
      name: 'document-menu',
      viewports: ['desktop'],
      async open(f) {
        await sidebarButton(f, 'Data Library').hover()
        await openMenu(f, menuAction(f))
      },
      parts: [{ name: 'menu', find: (f) => f.getByRole('menu').filter({ visible: true }).first() }],
    },
    {
      name: 'sidebar-collapsed',
      viewports: ['desktop'],
      open: async (f) => f.locator(sidebarTrigger).first().click(),
    },
    {
      name: 'sidebar-sheet',
      viewports: ['tablet', 'phone'],
      open: async (f) => f.locator(sidebarTrigger).first().click(),
    },
    {
      name: 'range-30-days',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      views: ['standalone', 'gallery'],
      open: async (f) => slot(f, 'toggle-group-item').filter({ hasText: 'Last 30 days' }).click(),
      read: readChart,
      parts: [
        { name: 'range-item-on', find: (f) => slot(f, 'toggle-group-item').filter({ hasText: 'Last 30 days' }) },
        { name: 'range-item-off', find: (f) => slot(f, 'toggle-group-item').filter({ hasText: 'Last 3 months' }) },
      ],
    },
    {
      name: 'range-7-days',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      open: async (f) => slot(f, 'toggle-group-item').filter({ hasText: 'Last 7 days' }).click(),
      read: readChart,
    },
    {
      // The range buttons from the keyboard: Tab reaches the group, an arrow moves, and Enter picks.
      name: 'range-keyboard',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await slot(f, 'toggle-group-item').filter({ hasText: 'Last 3 months' }).focus()
        await f.page().keyboard.press('ArrowRight')
        // shadcn's Radix group moves focus on a timer after the arrow, so Enter waits as a person's next key would.
        await f.page().waitForTimeout(150)
        await f.page().keyboard.press('Enter')
        await f.page().waitForTimeout(300)
      },
      read: readChart,
    },
    {
      name: 'range-select-open',
      viewports: ['tablet', 'phone'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await cards(f).nth(4).locator('[data-slot="select-trigger"]:visible').first().click()
        await f.getByRole('listbox').filter({ visible: true }).first().waitFor()
      },
      read: async (f) => ({
        options: await f.getByRole('listbox').filter({ visible: true }).first().getByRole('option').allInnerTexts(),
      }),
      parts: [{ name: 'option', find: (f) => f.getByRole('option', { name: 'Last 30 days' }).first() }],
    },
    {
      // A narrow card picks its range with the select, and the chart, its labels and its description follow.
      name: 'range-select-30-days',
      viewports: ['tablet', 'phone'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await chartCard(f).locator('[data-slot="select-trigger"]:visible').first().click()
        await f.getByRole('option', { name: 'Last 30 days' }).filter({ visible: true }).first().click()
        await f.page().waitForTimeout(300)
      },
      read: readChart,
    },
    {
      // The same from the keyboard: focus the select, open it with Enter, move up one option and pick it.
      name: 'range-select-keyboard',
      viewports: ['phone'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await chartCard(f).locator('[data-slot="select-trigger"]:visible').first().focus()
        await f.page().keyboard.press('Enter')
        await f.getByRole('listbox').filter({ visible: true }).first().waitFor()
        await f.page().waitForTimeout(200)
        await f.page().keyboard.press('ArrowUp')
        await f.page().keyboard.press('Enter')
        await f.page().waitForTimeout(300)
      },
      read: readChart,
    },
    {
      name: 'chart-tooltip',
      viewports: ['desktop', 'phone'],
      views: ['standalone', 'gallery'],
      scrollTo: (f) => cards(f).nth(4),
      open: async (f) => hoverChart(f, 0.6),
      read: readChart,
    },
    {
      name: 'chart-tooltip-30-days',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await slot(f, 'toggle-group-item').filter({ hasText: 'Last 30 days' }).click()
        await hoverChart(f, 0.6)
      },
      read: readChart,
    },
    {
      name: 'chart-tooltip-7-days',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        await slot(f, 'toggle-group-item').filter({ hasText: 'Last 7 days' }).click()
        await hoverChart(f, 0.6)
      },
      read: readChart,
    },
    {
      // The chart from the keyboard: Tab from the range buttons reaches it, and the arrows read one day after another.
      name: 'chart-keyboard',
      viewports: ['desktop'],
      scrollTo: (f) => cards(f).nth(4),
      async open(f) {
        let last = slot(f, 'toggle-group-item').filter({ hasText: 'Last 7 days' })
        await last.click()
        await f.page().mouse.move(0, 0)
        await last.focus()
        await f.page().keyboard.press('Tab')
        await f.page().keyboard.press('ArrowRight')
        await f.page().keyboard.press('ArrowRight')
        await f.page().waitForTimeout(400)
      },
      read: readChart,
    },
    {
      name: 'columns-menu',
      viewports: ['desktop', 'tablet', 'phone'],
      scrollTo: (f) => button(f, /Columns/),
      views: ['standalone', 'gallery'],
      open: async (f) => openMenu(f, button(f, /Columns/)),
      read: menuItems,
      parts: [{ name: 'menu', find: (f) => f.getByRole('menu').filter({ visible: true }).first() }],
    },
    {
      name: 'rows-selected',
      viewports: ['desktop'],
      scrollTo: (f) => dataTable(f),
      async open(f) {
        await tableRow(f, 0).getByRole('checkbox').first().click()
        await tableRow(f, 1).getByRole('checkbox').first().click()
      },
      parts: [{ name: 'checked', find: (f) => tableRow(f, 0).getByRole('checkbox').first() }],
    },
    {
      name: 'page-2',
      viewports: ['desktop', 'phone'],
      scrollTo: (f) =>
        f
          .getByText(/of 68 row\(s\) selected|Page \d of 7/)
          .filter({ visible: true })
          .first(),
      // RemixCN's footer linked the next page before #383.
      open: async (f) =>
        f
          .getByRole('button', { name: /next page/i })
          .or(f.getByRole('link', { name: /^Next$/ }))
          .filter({ visible: true })
          .first()
          .click(),
      read: async (f) => ({ page: await pageText(f) }),
    },
    {
      // Previous from the keyboard turns off at the first page; focus moves to a pager button that's still on.
      name: 'pager-keyboard',
      viewports: ['desktop'],
      views: ['standalone', 'gallery'],
      scrollTo: (f) => button(f, /next page/i),
      async open(f) {
        await button(f, /next page/i).focus()
        await f.page().keyboard.press('Enter')
        await f.page().waitForTimeout(200)
        await button(f, /previous page/i).focus()
        await f.page().keyboard.press('Enter')
        await f.page().waitForTimeout(300)
      },
      read: async (f) => ({ page: await pageText(f) }),
    },
    {
      name: 'row-drawer',
      viewports: ['desktop', 'phone'],
      views: ['standalone', 'gallery'],
      async open(f) {
        await tableRow(f, 0).getByRole('button', { name: 'Cover page', exact: true }).click()
        await f.getByRole('dialog').filter({ visible: true }).first().waitFor()
        await f.page().waitForTimeout(600)
      },
      parts: [{ name: 'drawer', find: (f) => f.getByRole('dialog').filter({ visible: true }).first() }],
    },
  ],
}

export const specs: Record<string, BlockSpec> = { [dashboard01.name]: dashboard01 }
