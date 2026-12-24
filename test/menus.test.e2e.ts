import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createMenuExamples } from './fixtures/menus/server.tsx'
import { phase, probe, step, traceContext, traceOnFailure, watchPage } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#327).
const it = probe('menus')

// Pages open with reduced motion, so menus appear without a fade and every
// read sees the final style.
async function open(t: TestContext, { path = '/', hydrate = true, colorScheme = 'light' as 'light' | 'dark' } = {}) {
  phase(t, 'open: start')
  // First, so its teardown keeps a failed test's trace before the page closes.
  let trace = traceOnFailure(t)
  let examples = await step(t, 'create the menu examples', createMenuExamples)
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
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
  await page.goto(path)
  phase(t, 'open: navigated')
  if (hydrate) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']

const partsTrigger = '[data-example="dropdown-parts"] [aria-haspopup="menu"]:not([role])'

function example(page: Page, name: string) {
  return page.locator(`[data-example="${name}"]`)
}

/** Clicks the example's heading, then tabs to its first control. */
async function tabInto(page: Page, name: string) {
  await example(page, name).locator('h3').click()
  await page.keyboard.press('Tab')
}

/**
 * A selector for the menu or panel `trigger` opens. Once the page runs, a navigation panel renders through a portal
 * at the end of the body (#826), and a dropdown, context or menubar menu stays where its caller wrote it, so the
 * trigger's aria-controls names it.
 */
async function popupOf(page: Page, trigger: string | ReturnType<Page['locator']>) {
  let locator = typeof trigger === 'string' ? page.locator(trigger) : trigger
  let id = await locator.first().getAttribute('aria-controls')
  assert.ok(id, `${String(trigger)} controls no popup`)
  return `[id="${id}"]`
}

/** A selector for the submenu of the first item in `menu` that opens one, or of the item named `name`. */
function submenu(page: Page, menu: string, name?: string) {
  let triggers = page.locator(`${menu} [aria-haspopup="menu"]`)
  return popupOf(page, name ? triggers.filter({ hasText: name }) : triggers)
}

/**
 * Waits until `area` opened its context menu and returns a selector for it. A context menu's area names no menu;
 * one context menu opens at a time.
 */
async function openedContextMenu(area: ReturnType<Page['locator']>) {
  let page = area.page()
  let open = page.locator('[data-slot="context-menu-content"]:popover-open')
  await area.and(page.locator('[data-popup-open]')).waitFor({ state: 'attached' })
  await open.waitFor({ state: 'attached' })
  assert.equal(await open.count(), 1)
  return `[id="${await open.getAttribute('id')}"]`
}

function isOpen(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => element.matches(':popover-open'))
}

function box(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => {
      let { left, top, right, bottom } = element.getBoundingClientRect()
      return { left: Math.round(left), top: Math.round(top), right: Math.round(right), bottom: Math.round(bottom) }
    })
}

function waitOpen(page: Page, selector: string, open = true) {
  return page.waitForFunction(
    ([selector, open]) => document.querySelector(selector as string)?.matches(':popover-open') === open,
    [selector, open] as const,
  )
}

/** Waits until the element named `name` has focus: focus moves a frame after a menu opens. */
async function waitFocused(page: Page, name: string) {
  await page.waitForFunction((name) => {
    let active = document.activeElement
    return (active?.getAttribute('aria-label') ?? active?.textContent?.trim() ?? '') === name
  }, name)
}

/** Waits until focus is in the element `selector` matches. */
async function waitFocusedIn(page: Page, selector: string) {
  await page.waitForFunction((selector) => document.querySelector(selector)?.contains(document.activeElement), selector)
}

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    return active?.getAttribute('aria-label') ?? active?.textContent?.trim() ?? ''
  })
}

/** Waits until the open menu of the menubar trigger named `name` holds focus itself, on none of its items. */
async function waitMenuFocused(page: Page, name: string) {
  await page.waitForFunction((name) => {
    let active = document.activeElement
    let trigger = document.getElementById(active?.getAttribute('aria-labelledby') ?? '')
    return active?.getAttribute('role') === 'menu' && trigger?.textContent?.trim() === name
  }, name)
}

/** Opens the examples with their module scripts held back until `release()`, so the page waits before hydration. */
async function holdScripts(t: TestContext) {
  phase(t, 'open: start, with the scripts held')
  let trace = traceOnFailure(t)
  let examples = await step(t, 'create the menu examples', createMenuExamples)
  t.after(() => void examples.close())
  let server = await step(t, 'start the test server', () => createTestServer(examples.fetch))
  let page = watchPage(t, await step(t, "t.serve(): open the runner's page", () => t.serve(server)))
  await step(t, 'start the trace', () => trace.start(page))
  let release!: () => void
  let released = new Promise<void>((resolve) => (release = resolve))
  await page.route(
    (url) => /\.(ts|tsx|js)$/.test(url.pathname),
    async (route) => {
      await released
      await route.continue()
    },
  )
  // The module scripts wait, so the page never reaches DOMContentLoaded until they're released.
  await page.goto('/', { waitUntil: 'commit' })
  phase(t, 'open: navigated')
  return {
    page,
    release() {
      phase(t, 'scripts released')
      release()
    },
  }
}

/** Records the activations of menu items: each click whose target is an item inside a menu. */
async function countItemClicks(page: Page) {
  await page.evaluate(() => {
    let clicks: string[] = []
    Object.assign(window, { itemClicks: clicks })
    document.addEventListener(
      'click',
      (event) => {
        let item = event.target instanceof Element ? event.target.closest('[role^="menuitem"]') : null
        if (item?.closest('[role="menu"]')) clicks.push(item.textContent?.trim() ?? '')
      },
      true,
    )
  })
}

function itemClicks(page: Page) {
  return page.evaluate(() => (window as unknown as { itemClicks: string[] }).itemClicks)
}

async function middle(locator: ReturnType<Page['locator']>) {
  let found = await locator.boundingBox()
  assert.ok(found, 'not shown')
  return { x: found.x + found.width / 2, y: found.y + found.height / 2 }
}

async function pressOn(page: Page, at: { x: number; y: number }, button: 'left' | 'right' = 'left') {
  await page.mouse.move(at.x, at.y)
  await page.mouse.down({ button })
}

/** Moves the mouse in paced steps, as a hand does, since WebKit takes back-to-back moves as a flick. */
async function glide(page: Page, from: { x: number; y: number }, to: { x: number; y: number }, steps = 8) {
  for (let index = 1; index <= steps; index++) {
    await page.mouse.move(from.x + ((to.x - from.x) * index) / steps, from.y + ((to.y - from.y) * index) / steps)
    await page.waitForTimeout(16)
  }
}

/** Records the open changes a menu's content hears, as `open:reason`. */
async function recordOpenChanges(page: Page, selector: string) {
  await page.locator(selector).evaluate((content) => {
    let changes: string[] = []
    Object.assign(content, { openChanges: changes })
    content.addEventListener('remixcn:menu-open-change', (event) => {
      if (event.target !== content) return
      let change = event as Event & { open: boolean; reason: string }
      changes.push(`${change.open}:${change.reason}`)
    })
  })
  return () =>
    page
      .locator(selector)
      .evaluate((content) => (content as HTMLElement & { openChanges: string[] }).openChanges.splice(0))
}

/** Presses 1 pixel inside the top edge of `target`, slips 3 pixels up and lets go at once, as a hurried click does. */
async function slipOff(page: Page, target: ReturnType<Page['locator']>, button: 'left' | 'right' = 'left') {
  let found = await target.boundingBox()
  assert.ok(found, 'not shown')
  let x = found.x + Math.min(found.width / 2, 20)
  await page.mouse.move(x, found.y + 1)
  await page.mouse.down({ button })
  await page.mouse.move(x, found.y - 2)
  await page.mouse.up({ button })
}

/** Records every context-menu event the window hears from now on. */
async function recordContextMenuEvents(page: Page) {
  await page.evaluate(() => {
    let events: MouseEvent[] = []
    Object.assign(window, { contextMenuEvents: events })
    window.addEventListener('contextmenu', (event) => events.push(event), true)
  })
}

/** Whether each context-menu event so far could be canceled, and was, so the browser showed no menu for it. */
function contextMenuEvents(page: Page) {
  return page.evaluate(() =>
    (window as unknown as { contextMenuEvents: MouseEvent[] }).contextMenuEvents.map((event) => ({
      cancelable: event.cancelable,
      prevented: event.defaultPrevented,
    })),
  )
}

function frames(page: Page) {
  return page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

describe('Context Menu, Menubar and Navigation Menu examples, with the Dropdown Menu parts they share', () => {
  it('show a menu of each family open beside its trigger, nested menus too, and pass axe in both themes', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, { path: '/open', colorScheme })
      let dropdown = await popupOf(page, '[data-example="open-dropdown"] [aria-haspopup="menu"]:not([role])')
      let sub = await submenu(page, dropdown)
      await waitOpen(page, sub)
      assert.equal(await isOpen(page, dropdown), true)
      let menubar = await popupOf(
        page,
        '[data-example="open-menubar"] [data-slot="menubar-trigger"][aria-expanded="true"]',
      )
      assert.equal(await isOpen(page, menubar), true)
      let panel = await popupOf(
        page,
        '[data-example="open-navigation"] [data-slot="navigation-menu-trigger"][aria-expanded="true"]',
      )
      assert.equal(await isOpen(page, panel), true)
      // The panel renders through a portal at the end of the page. The dropdown menu and the menubar's menu stay
      // where their callers wrote them, and the submenu inside its menu.
      assert.equal(await page.locator(panel).evaluate((element) => element.parentElement === document.body), true)
      assert.equal(
        await page.locator(dropdown).evaluate((element) => element.closest('[data-example="open-dropdown"]') !== null),
        true,
      )
      assert.equal(
        await page.locator(menubar).evaluate((element) => element.closest('[data-example="open-menubar"]') !== null),
        true,
      )
      assert.equal(
        await page
          .locator(sub)
          .evaluate((element, id) => element.parentElement?.closest(`[id="${id}"]`) !== null, dropdown.slice(5, -2)),
        true,
      )
      let trigger = await box(page, '[data-example="open-dropdown"] [aria-haspopup="menu"]:not([role])')
      assert.equal((await box(page, dropdown)).top, trigger.bottom + 4)
      // Beside its item, over the menu's padding, as in shadcn.
      let item = await box(page, `${dropdown} [data-slot="dropdown-menu-sub-trigger"]`)
      assert.equal((await box(page, sub)).left, item.right)

      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('pass axe with a menu, a context menu and a navigation panel open on the examples page', async (t) => {
    let { page } = await open(t)
    let dropdown = await popupOf(page, partsTrigger)
    await example(page, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    await page.getByRole('menuitem', { name: 'Export' }).hover()
    await waitOpen(page, await submenu(page, dropdown, 'Export'))
    assert.deepEqual(await findAccessibilityViolations(page), [], 'dropdown')
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
    await waitOpen(page, dropdown, false)

    let area = example(page, 'context-groups').locator('[data-slot="context-menu-trigger"]')
    await area.click({ button: 'right' })
    let context = await openedContextMenu(area)
    assert.deepEqual(await findAccessibilityViolations(page), [], 'context menu')
    await page.keyboard.press('Escape')
    await waitOpen(page, context, false)

    let gettingStarted = example(page, 'navigation-basic').getByRole('button', { name: 'Getting started' })
    await gettingStarted.click()
    await waitOpen(page, await popupOf(page, gettingStarted))
    assert.deepEqual(await findAccessibilityViolations(page), [], 'navigation menu')
  })

  it('open a submenu from the keyboard, run its item with Enter and return focus to the trigger', async (t) => {
    let { page } = await open(t)
    let parts = example(page, 'dropdown-parts')
    let trigger = parts.getByRole('button', { name: 'Invoice INV-2041' })
    let content = await popupOf(page, trigger)
    let sub = await submenu(page, content, 'Send to')

    await tabInto(page, 'dropdown-parts')
    assert.equal(await focused(page), 'Invoice INV-2041')
    await page.keyboard.press('Enter')
    await waitFocused(page, 'Edit⌘E')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(page), 'Duplicate')
    await page.keyboard.press('Enter')
    assert.equal(await isOpen(page, content), true, 'the disabled item takes focus and does nothing')
    assert.equal(await parts.getByRole('status').textContent(), 'Last chosen: nothing yet')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(page), 'Send to')
    await page.keyboard.press('ArrowRight')
    await waitFocused(page, 'Billing contact')
    assert.equal(await isOpen(page, sub), true)
    await page.keyboard.press('ArrowLeft')
    await waitFocused(page, 'Send to')
    assert.equal(await isOpen(page, sub), false)

    await page.keyboard.press('Enter')
    await waitFocused(page, 'Billing contact')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await waitFocused(page, 'Invoice INV-2041')
    assert.equal(await parts.getByRole('status').textContent(), 'Last chosen: Send to accounts payable')
    assert.equal(await isOpen(page, content), false)
  })

  it('keep a submenu closed that Arrow Left closed under a resting pointer, until the pointer comes back', async (t) => {
    let { page } = await open(t)
    await example(page, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    let content = await popupOf(page, partsTrigger)
    let sub = await submenu(page, content, 'Export')
    await waitOpen(page, content)
    let item = page.getByRole('menuitem', { name: 'Export' })
    await item.hover()
    await waitOpen(page, sub)
    // From the keyboard, focus is inside the submenu before Arrow Left closes it.
    await page.keyboard.press('ArrowRight')
    await waitFocused(page, 'PDF')

    await page.keyboard.press('ArrowLeft')
    await waitOpen(page, sub, false)
    // Longer than the delay a hover waits before it opens.
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 600)))
    assert.equal(await isOpen(page, sub), false)
    assert.equal(await focused(page), 'Export')

    await page.getByRole('menuitem', { name: 'Edit ⌘E' }).hover()
    await item.hover()
    await waitOpen(page, sub)
  })

  it('draw a submenu item’s chevron at the end of its row, in both directions', async (t) => {
    let { page } = await open(t)
    for (let [name, end] of [
      ['dropdown-parts', 'right'],
      ['rtl-dropdown-parts', 'left'],
    ] as const) {
      let trigger = example(page, name).locator('[aria-haspopup="menu"]:not([role])')
      await trigger.click()
      let content = await popupOf(page, trigger)
      await waitOpen(page, content)
      let item = page.locator(content).locator('[data-slot="dropdown-menu-sub-trigger"]').first()
      // The chevron is a pseudo-element, so its place comes from the margin that pushes it there.
      let [start, margin, label, row] = await item.evaluate((element) => {
        let after = getComputedStyle(element, '::after')
        let range = document.createRange()
        range.selectNodeContents(element)
        let style = getComputedStyle(element)
        let used = Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight)
        return [
          after.marginInlineStart,
          Number.parseFloat(after.marginInlineStart),
          range.getBoundingClientRect().width + Number.parseFloat(style.columnGap) + Number.parseFloat(after.width),
          element.clientWidth - used,
        ] as const
      })
      assert.ok(Math.abs(row - label - margin) <= 1, `${end}: ${start} leaves the chevron short of the row's end`)
      await page.keyboard.press('Escape')
      await waitOpen(page, content, false)
    }
  })

  it('open a submenu under the resting pointer, choose in it, and keep the page behind waiting', async (t) => {
    let { page } = await open(t)
    let parts = example(page, 'dropdown-parts')
    await parts.getByRole('button', { name: 'Invoice INV-2041' }).click()
    let content = await popupOf(page, partsTrigger)
    let sub = await submenu(page, content, 'Export')
    await waitOpen(page, content)
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), 'hidden')

    await page.getByRole('menuitem', { name: 'Export' }).hover()
    await waitOpen(page, sub)
    await page.getByRole('menuitem', { name: 'CSV' }).hover()
    assert.equal(await focused(page), 'CSV', 'the pointer highlights the item under it')
    await page.getByRole('menuitem', { name: 'CSV' }).click()
    await waitOpen(page, content, false)
    assert.equal(await parts.getByRole('status').textContent(), 'Last chosen: Export as CSV')
  })

  it('open a context menu at the pointer on a right click, and at the focused area with Shift+F10', async (t) => {
    let { page } = await open(t)
    let area = example(page, 'context-icons').locator('[data-slot="context-menu-trigger"]')
    // In the middle of the window, so the menu has room below the pointer.
    await area.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let areaBox = await area.boundingBox()
    assert.ok(areaBox)

    await page.mouse.click(areaBox.x + 40, areaBox.y + 30, { button: 'right' })
    let content = await openedContextMenu(area)
    let menu = await box(page, content)
    assert.ok(Math.abs(menu.left - (areaBox.x + 40)) <= 1, `starts at ${menu.left}, not at the pointer`)
    assert.ok(Math.abs(menu.top - (areaBox.y + 34)) <= 1, `starts at ${menu.top}, not 4px below the pointer`)
    await page.waitForFunction((selector) => document.activeElement === document.querySelector(selector), content)
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(page), 'Cut⌘X')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await area.focus()
    await page.keyboard.press('Shift+F10')
    await waitOpen(page, content)
    await waitFocused(page, 'Cut⌘X')
    menu = await box(page, content)
    assert.ok(Math.abs(menu.left - (areaBox.x + areaBox.width / 2)) <= 1, `starts at ${menu.left}, not at the middle`)
    let middle = areaBox.y + areaBox.height / 2
    assert.ok(Math.abs(menu.top - (middle + 4)) <= 1, `starts at ${menu.top}, not 4px below the middle, ${middle}`)
    await page.keyboard.press('Escape')
    await waitFocused(page, 'Right-click here, press Shift+F10, or touch and hold')
  })

  it('move an open context menu to the next right click in its area, and run a row action', async (t) => {
    let { page } = await open(t)
    let rows = example(page, 'context-rows')
    let row = rows.getByRole('row', { name: /INV-2042/ })
    await row.click({ button: 'right', position: { x: 20, y: 10 } })
    let content = await openedContextMenu(row)
    let first = await box(page, content)

    await row.click({ button: 'right', position: { x: 200, y: 10 }, force: true })
    await page.waitForFunction(
      ([selector, left]) =>
        Math.round(document.querySelector(selector as string)!.getBoundingClientRect().left) !== left,
      [content, first.left] as const,
    )
    await page.locator(content).getByRole('menuitem', { name: 'Send reminder' }).click()
    await waitOpen(page, content, false)
    assert.equal(await rows.getByRole('status').textContent(), 'Last chosen: Send reminder: INV-2042')
  })

  it('open a row’s context menu from its visible menu button, below it, and return focus to it', async (t) => {
    let { page } = await open(t)
    let rows = example(page, 'context-rows')
    let actions = rows.getByRole('button', { name: 'Actions for INV-2042' })
    let content = await popupOf(page, actions)
    await actions.click()
    await waitOpen(page, content)
    let button = await box(page, '[data-example="context-rows"] [aria-label="Actions for INV-2042"]')
    let menu = await box(page, content)
    assert.equal(menu.top, button.bottom + 4, 'below the button, as a dropdown menu opens')
    assert.ok(Math.abs(menu.left - button.left) <= 1 || Math.abs(menu.right - button.right) <= 1, 'beside its edge')
    assert.ok(
      await page.getByRole('menu', { name: 'Actions for INV-2042', exact: true }).isVisible(),
      'named by its button',
    )
    assert.deepEqual(await findAccessibilityViolations(page), [], 'a row menu opened from its button')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    await waitFocused(page, 'Actions for INV-2042')

    await page.keyboard.press('Enter')
    await waitOpen(page, content)
    await waitFocused(page, 'Open')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await waitOpen(page, content, false)
    assert.equal(await rows.getByRole('status').textContent(), 'Last chosen: Mark as paid: INV-2042')
    await waitFocused(page, 'Actions for INV-2042')
  })

  it('move through a menubar and between its menus with the arrows, and switch menus under the pointer', async (t) => {
    let { page } = await open(t)
    let menubar = example(page, 'menubar-basic')
    // The buttons whose menus are open: each menu stays beside its button in the bar.
    let open_ = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('[data-example="menubar-basic"] [data-slot="menubar-trigger"]')]
          .filter((trigger) =>
            document.getElementById(trigger.getAttribute('aria-controls')!)?.matches(':popover-open'),
          )
          .map((trigger) => trigger.textContent),
      )

    await tabInto(page, 'menubar-basic')
    assert.equal(await focused(page), 'File')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focused(page), 'Edit')
    await page.keyboard.press('ArrowDown')
    await waitFocused(page, 'Undo ⌘Z')
    // The next menu itself takes focus, and an arrow then moves into it.
    await page.keyboard.press('ArrowRight')
    await waitMenuFocused(page, 'View')
    assert.deepEqual(await open_(), ['View'])
    await page.keyboard.press('ArrowRight')
    await waitMenuFocused(page, 'File')
    assert.deepEqual(await open_(), ['File'], 'wraps around, past the disabled menu')
    await page.keyboard.press('ArrowDown')
    await waitFocused(page, 'New invoice ⌘N')
    await page.keyboard.press('Escape')
    await waitFocused(page, 'File')

    await menubar.getByRole('menuitem', { name: 'File', exact: true }).click()
    await menubar.getByRole('menuitem', { name: 'Edit', exact: true }).hover()
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="menubar-basic"] [data-slot="menubar-trigger"][aria-expanded="true"]')
          ?.textContent === 'Edit',
    )
    assert.deepEqual(await open_(), ['Edit'])
    await page.getByRole('menuitem', { name: 'Redo ⇧⌘Z' }).click()
    assert.equal(await menubar.getByRole('status').textContent(), 'Last chosen: Redo. Currency: EUR.')
  })

  it('open navigation panels on hover and keys, switch between them, and follow their links', async (t) => {
    let { page } = await open(t)
    let navigation = example(page, 'navigation-basic')
    // Whether the panel of the button `name` is open: each renders through a portal, at the end of the page.
    let panel = (name: string) =>
      page.evaluate(
        (name) =>
          [...document.querySelectorAll('[data-example="navigation-basic"] [data-slot="navigation-menu-trigger"]')]
            .filter((trigger) =>
              document.getElementById(trigger.getAttribute('aria-controls')!)?.matches(':popover-open'),
            )
            .map((trigger) => trigger.textContent)
            .includes(name),
        name,
      )

    let landmark = (name: string) => page.getByRole('navigation', { name, exact: true })
    // This menu and its right-to-left copy.
    let billings = await landmark('Billing').count()
    assert.equal(await navigation.getByRole('navigation', { name: 'Billing', exact: true }).count(), 1)

    await navigation.getByRole('button', { name: 'Getting started' }).hover()
    await page.waitForFunction(() => document.querySelector('[data-example="navigation-basic"] [aria-expanded="true"]'))
    assert.equal(await panel('Getting started'), true)
    // In the body, the panel's links stay in a navigation landmark named after its button and the menu.
    let started = landmark('Getting started in Billing')
    await started.waitFor()
    assert.equal(await started.count(), 1)
    assert.equal(await started.getByRole('link', { name: /^Introduction/ }).count(), 1)
    assert.equal(await landmark('Billing').count(), billings, 'no second landmark of the menu’s name')
    await navigation.getByRole('button', { name: 'Reports' }).hover()
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="navigation-basic"] [data-slot="navigation-menu-trigger"][aria-expanded="true"]')
        ?.textContent?.startsWith('Reports'),
    )
    assert.equal(await panel('Getting started'), false)
    let reports = landmark('Reports in Billing')
    await reports.waitFor()
    await started.waitFor({ state: 'hidden' })
    assert.equal(await started.count(), 0)
    assert.equal(await reports.count(), 1)
    assert.equal(await reports.getByRole('link', { name: /^Revenue/ }).count(), 1)
    assert.equal(await landmark('Billing').count(), billings)
    // One shared surface lies under the open panel, and follows it to the next.
    await page.waitForFunction(() => {
      let root = document.querySelector('[data-example="navigation-basic"]')!
      let surfaces = root.querySelectorAll('[data-slot="navigation-menu-viewport"]')
      let expanded = root.querySelector('[data-slot="navigation-menu-trigger"][aria-expanded="true"]')
      let open = document.getElementById(expanded?.getAttribute('aria-controls') ?? '')
      if (open?.parentElement !== document.body) return false
      if (surfaces.length !== 1 || !open || !surfaces[0]!.matches(':popover-open')) return false
      let a = surfaces[0]!.getBoundingClientRect()
      let b = open.getBoundingClientRect()
      return [a.left - b.left, a.top - b.top, a.width - b.width, a.height - b.height].every((d) => Math.abs(d) < 1)
    })

    await page.getByRole('link', { name: /^Tax/ }).click()
    assert.equal(new URL(page.url()).hash, '#tax')

    await page.mouse.move(5, 5)
    await tabInto(page, 'navigation-basic')
    assert.equal(await focused(page), 'Getting started')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focused(page), 'Getting started', 'the arrows stop at the start')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.activeElement?.closest('[data-slot="navigation-menu-content"]'))
    assert.match(await focused(page), /^Introduction/, 'Enter moves to the first link')
    await page.keyboard.press('ArrowUp')
    assert.equal(
      await page.evaluate(() => {
        let links = document.activeElement?.closest('[data-slot="navigation-menu-content"]')?.querySelectorAll('a')
        return links?.[links.length - 1] === document.activeElement
      }),
      true,
      'the arrows go around a panel',
    )
    await page.keyboard.press('Tab')
    await waitFocused(page, 'Reports')
    assert.equal(await panel('Getting started'), true, 'the panel stays while focus is in the menu')
    await page.keyboard.press('ArrowDown')
    await page.waitForFunction(() => document.activeElement?.closest('[data-slot="navigation-menu-content"]'))
    assert.match(await focused(page), /^Revenue/)
    await page.keyboard.press('Escape')
    await waitFocused(page, 'Reports')
    await reports.waitFor({ state: 'hidden' })
    assert.equal(await reports.count(), 0)
    assert.equal(await landmark('Billing').count(), billings, 'closing it leaves the menu’s own landmark')
    assert.equal(await navigation.getByRole('navigation', { name: 'Billing', exact: true }).count(), 1)
    let startedPanel = await popupOf(page, navigation.getByRole('button', { name: 'Getting started' }))
    assert.equal(await page.locator(`${startedPanel} a[href="#introduction"]`).getAttribute('aria-current'), 'page')
  })

  it('names an open navigation panel after its button and its menu, or by the name the app gives it', async (t) => {
    let { page } = await open(t)
    let names = example(page, 'navigation-names')
    let landmark = (name: string) => page.getByRole('navigation', { name, exact: true })
    // Opens the panel of `button`, and checks that it alone is a landmark named `name` that holds `link`.
    let check = async (button: string, name: string, link: string) => {
      await names.getByRole('button', { name: button, exact: true }).click()
      await landmark(name).waitFor()
      assert.equal(await landmark(name).count(), 1, name)
      assert.equal(await landmark(name).getByRole('link', { name: link, exact: true }).count(), 1, name)
      await page.keyboard.press('Escape')
      await landmark(name).waitFor({ state: 'hidden' })
    }

    assert.equal(await names.getByRole('navigation', { name: 'Invoices', exact: true }).count(), 1)
    // An icon button's label, and a menu a heading names.
    await check('Help', 'Help in Invoices', 'Guides')
    // The names the app gives its panels.
    await check('Archive', 'Archived invoices', 'Archived')
    await check('Export', 'Export formats', 'CSV')
    // A menu without a name: the button's alone.
    await check('Support', 'Support', 'Contact')

    // A button with its own id: the panel points at that id, and the button still controls the panel.
    let reports = names.getByRole('button', { name: 'Reports', exact: true })
    assert.equal(await reports.getAttribute('id'), 'navigation-names-reports')
    await reports.click()
    let panel = landmark('Reports in Ledger')
    await panel.waitFor()
    assert.equal(await panel.count(), 1)
    assert.equal(await panel.getByRole('link', { name: 'Revenue', exact: true }).count(), 1)
    assert.equal((await panel.getAttribute('aria-labelledby'))!.split(' ')[0], 'navigation-names-reports')
    assert.equal(await reports.getAttribute('aria-controls'), await panel.getAttribute('id'))
    assert.equal(await reports.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Escape')
    await panel.waitFor({ state: 'hidden' })
    // Buttons whose label references are all missing, named by their text or their label, and one
    // whose references partly resolve, named by those in order: a hidden word, then the button itself.
    await check('Drafts', 'Drafts in Ledger', 'All drafts')
    await check('Search', 'Search in Ledger', 'Find an invoice')
    await check('Monthly Totals', 'Monthly Totals in Ledger', 'By month')
    // Panels with an undefined, empty or blank name keep the one they make, and a name beside a blank one stays.
    await check('Customers', 'Customers in Payments', 'Customer list')
    await check('Vendors', 'Vendors in Payments', 'Vendor list')
    await check('Taxes', 'Taxes in Payments', 'Tax rates')
    await check('Refunds', 'Refund history', 'Past refunds')
    await check('Payouts', 'Payout schedule', 'Payout dates')
  })

  it('renames an open navigation panel as its button’s label appears and goes', async (t) => {
    let { page } = await open(t)
    let names = example(page, 'navigation-names')
    let landmark = (name: string) => page.getByRole('navigation', { name, exact: true })
    // Search names itself with the same missing reference, so the open button is the one that counts.
    let expanded = (name: string) => names.getByRole('button', { name, exact: true, expanded: true })
    let drafts = names.locator('[data-slot="navigation-menu-trigger"]', { hasText: 'Drafts' })
    // The button's one label reference, missing until the page adds it.
    let label = () =>
      page.evaluate(() => {
        let span = document.createElement('span')
        span.id = 'navigation-names-missing'
        span.textContent = 'Unsent'
        document.querySelector('[data-example="navigation-names"]')!.append(span)
      })
    let unlabel = () => page.evaluate(() => document.getElementById('navigation-names-missing')!.remove())

    await drafts.click()
    await landmark('Drafts in Ledger').waitFor()
    assert.equal(await expanded('Drafts').count(), 1)

    await label()
    await landmark('Unsent in Ledger').waitFor()
    assert.equal(await expanded('Unsent').count(), 1, 'the button takes the label')
    assert.equal(await expanded('Drafts').count(), 0)
    assert.equal(await landmark('Unsent in Ledger').count(), 1, 'and so does its open panel')
    assert.equal(await landmark('Drafts in Ledger').count(), 0)
    assert.equal(await landmark('Unsent in Ledger').getByRole('link', { name: 'All drafts', exact: true }).count(), 1)

    await unlabel()
    await landmark('Drafts in Ledger').waitFor()
    assert.equal(await expanded('Drafts').count(), 1, 'the button falls back to its text')
    assert.equal(await expanded('Unsent').count(), 0)
    assert.equal(await landmark('Drafts in Ledger').count(), 1, 'and so does its open panel')
    assert.equal(await landmark('Unsent in Ledger').count(), 0)
    assert.equal(await landmark('in Ledger').count(), 0, 'no reference left pointing nowhere')

    // Once closed, it watches nothing; it takes the label it finds when it opens again.
    await page.keyboard.press('Escape')
    await landmark('Drafts in Ledger').waitFor({ state: 'hidden' })
    await label()
    await drafts.click()
    await landmark('Unsent in Ledger').waitFor()
    assert.equal(await expanded('Unsent').count(), 1)
    assert.equal(await landmark('Unsent in Ledger').count(), 1)
  })

  it('open a dropdown and a menubar menu on a press, run the item it ends on once, and close it when it ends outside', async (t) => {
    let { page } = await open(t)
    await countItemClicks(page)
    let parts = example(page, 'dropdown-parts')
    let status = parts.getByRole('status')
    let trigger = parts.getByRole('button', { name: 'Invoice INV-2041' })
    let content = await popupOf(page, partsTrigger)
    let item = (name: string) => page.locator(content).getByRole('menuitem', { name, exact: true })
    // In the middle of the window, so the menu below the trigger stays inside it.
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let from = await middle(trigger)

    await pressOn(page, from)
    await waitOpen(page, content)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true', 'open while the button is still down')
    await glide(page, from, await middle(item('Void invoice')))
    await waitFocused(page, 'Void invoice')
    assert.equal(
      await page.evaluate(() => document.activeElement?.matches(':focus-visible')),
      false,
      'the item under the held mouse draws no keyboard ring',
    )
    await page.mouse.up()
    await waitOpen(page, content, false)
    assert.equal(await status.textContent(), 'Last chosen: Void invoice')
    assert.deepEqual(await itemClicks(page), ['Void invoice'], 'the item ran once')
    await waitFocused(page, 'Invoice INV-2041')

    await trigger.click()
    await waitOpen(page, content)
    await frames(page)
    assert.equal(await isOpen(page, content), true, 'a quick click keeps it open')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await pressOn(page, from)
    await waitOpen(page, content)
    await glide(page, from, await middle(item('Duplicate')))
    await page.mouse.up()
    await frames(page)
    assert.equal(await isOpen(page, content), true, 'a disabled item keeps it open')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await pressOn(page, from)
    await waitOpen(page, content)
    await glide(page, from, await middle(parts.locator('h3')))
    await page.mouse.up()
    await waitOpen(page, content, false)
    assert.equal(await status.textContent(), 'Last chosen: Void invoice', 'ended outside, it chose nothing')

    let changes = await recordOpenChanges(page, content)
    await slipOff(page, trigger)
    await waitOpen(page, content, false)
    assert.deepEqual(
      await changes(),
      ['true:trigger-press', 'false:outside-press'],
      'a quick release 3 pixels off closes it',
    )
    assert.equal(await status.textContent(), 'Last chosen: Void invoice')

    await pressOn(page, from)
    await waitOpen(page, content)
    await glide(
      page,
      from,
      await middle(page.locator(content).getByRole('menuitemcheckbox', { name: 'Remind when overdue' })),
    )
    await page.mouse.up()
    await page.waitForFunction(
      (selector) =>
        document.querySelector(`${selector} [role="menuitemcheckbox"]`)?.getAttribute('aria-checked') === 'false',
      content,
    )
    assert.equal(await isOpen(page, content), true, 'an option keeps it open, as on a click')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await pressOn(page, from)
    await waitOpen(page, content)
    await glide(page, from, await middle(item('Help center')))
    await page.mouse.up()
    await page.waitForFunction(() => location.hash === '#help')
    assert.deepEqual(await itemClicks(page), ['Void invoice', 'Remind when overdue', 'Help center'])

    let menubar = example(page, 'menubar-basic')
    let edit = menubar.getByRole('menuitem', { name: 'Edit', exact: true })
    await edit.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let menubarContent = `[id="${await edit.getAttribute('aria-controls')}"]`
    let editAt = await middle(edit)
    await pressOn(page, editAt)
    await waitOpen(page, menubarContent)
    await glide(page, editAt, await middle(page.locator(menubarContent).getByRole('menuitem', { name: 'Redo ⇧⌘Z' })))
    await page.mouse.up()
    await waitOpen(page, menubarContent, false)

    let menubarChanges = await recordOpenChanges(page, menubarContent)
    await slipOff(page, edit)
    await waitOpen(page, menubarContent, false)
    assert.deepEqual(await menubarChanges(), ['true:trigger-press', 'false:outside-press'])
    assert.equal(await menubar.getByRole('status').textContent(), 'Last chosen: Redo. Currency: EUR.')
    assert.equal((await itemClicks(page)).at(-1), 'Redo ⇧⌘Z')
    assert.equal((await itemClicks(page)).length, 4)
  })

  it('open a context menu on a right press, run the item it ends on once, and keep the browser menu away', async (t) => {
    let { page } = await open(t)
    await countItemClicks(page)
    await recordContextMenuEvents(page)
    let rows = example(page, 'context-rows')
    let status = rows.getByRole('status')
    let row = rows.getByRole('row', { name: /INV-2042/ })
    // Found once it opens: a context menu's area names no menu.
    let content = ''
    let item = (name: string) => page.locator(content).getByRole('menuitem', { name, exact: true })
    await row.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let box_ = await row.boundingBox()
    assert.ok(box_)
    let from = { x: box_.x + 20, y: box_.y + box_.height / 2 }

    await pressOn(page, from, 'right')
    content = await openedContextMenu(row)
    await glide(page, from, await middle(item('Send reminder')))
    await page.mouse.up({ button: 'right' })
    await waitOpen(page, content, false)
    assert.equal(await status.textContent(), 'Last chosen: Send reminder: INV-2042')
    assert.deepEqual(await itemClicks(page), ['Send reminder'], 'the item ran once')

    await pressOn(page, from, 'right')
    await waitOpen(page, content)
    await glide(page, from, await middle(rows.locator('h3')))
    await page.mouse.up({ button: 'right' })
    await waitOpen(page, content, false)
    assert.equal(await status.textContent(), 'Last chosen: Send reminder: INV-2042', 'ended outside, it chose nothing')

    let changes = await recordOpenChanges(page, content)
    await slipOff(page, row, 'right')
    await waitOpen(page, content, false)
    assert.deepEqual(
      await changes(),
      ['true:trigger-press', 'false:outside-press'],
      'a quick release 3 pixels off closes it',
    )

    await page.mouse.click(from.x, from.y, { button: 'right' })
    await waitOpen(page, content)
    await frames(page)
    assert.equal(await isOpen(page, content), true, 'an ordinary right click keeps it open')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    await pressOn(page, from, 'right')
    await waitOpen(page, content)
    await glide(page, from, await middle(item('Mark as paid')))
    await page.mouse.up({ button: 'right' })
    await waitOpen(page, content, false)
    assert.equal(await status.textContent(), 'Last chosen: Mark as paid: INV-2042')
    assert.deepEqual(await itemClicks(page), ['Send reminder', 'Mark as paid'])
    let shown = await contextMenuEvents(page)
    assert.ok(shown.length > 0, 'the right clicks sent the page no context-menu event')
    assert.deepEqual(
      shown.filter((event) => !event.cancelable || !event.prevented),
      [],
      `the browser showed its menu for some of ${shown.length} context-menu events`,
    )
  })

  it('keep a held mouse press on a dropdown trigger through taps on it', async (t) => {
    let { page, newPage } = await open(t)
    // WebKit's mix of a held mouse and taps isn't checked here; the browser tests send its events in every engine.
    if (page.context().browser()?.browserType().name() === 'webkit') return
    let touch = await newPage('touch', { hasTouch: true })
    await touch.emulateMedia({ reducedMotion: 'reduce' })
    await touch.goto('/')
    await touch.locator('html[data-ready]').waitFor({ state: 'attached' })
    let trigger = example(touch, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' })
    let content = await popupOf(touch, partsTrigger)
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let from = await middle(trigger)
    let changes = await recordOpenChanges(touch, content)

    await pressOn(touch, from)
    await waitOpen(touch, content)
    for (let tap of [1, 2]) {
      await touch.touchscreen.tap(from.x, from.y)
      await frames(touch)
      assert.equal(await isOpen(touch, content), true, `tap ${tap} leaves the menu to the held mouse`)
    }
    await touch.mouse.up()
    await frames(touch)
    assert.equal(await isOpen(touch, content), true, "the mouse's own click keeps it open")
    assert.deepEqual(await changes(), ['true:trigger-press'])

    await trigger.click()
    await waitOpen(touch, content, false)
    assert.deepEqual(await changes(), ['false:trigger-press'], 'a later click closes it once')
  })

  it("leave Shift+right-click to Firefox's own menu, and open on its context-menu event elsewhere", async (t) => {
    let { page } = await open(t)
    await recordContextMenuEvents(page)
    let firefox = page.context().browser()?.browserType().name() === 'firefox'
    let rows = example(page, 'context-rows')
    let row = rows.getByRole('row', { name: /INV-2042/ })
    // Found once it opens: a context menu's area names no menu.
    let content = ''
    await row.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let found = await row.boundingBox()
    assert.ok(found)
    let at = { x: found.x + 20, y: found.y + found.height / 2 }

    await page.mouse.move(at.x, at.y)
    await page.keyboard.down('Shift')
    await page.mouse.down({ button: 'right' })
    await frames(page)
    if (firefox) {
      assert.equal(
        await page.locator('[data-slot="context-menu-content"]:popover-open').count(),
        0,
        'the press opens nothing while Firefox shows its own menu',
      )
    }
    await page.mouse.up({ button: 'right' })
    await page.keyboard.up('Shift')
    await frames(page)
    let shifted = await contextMenuEvents(page)
    if (firefox) {
      assert.deepEqual(shifted, [], 'Firefox keeps Shift+right-click and sends the page no context-menu event')
      assert.equal(await page.locator('[data-slot="context-menu-content"]:popover-open').count(), 0)
    } else {
      content = await openedContextMenu(row)
      assert.ok(Math.abs((await box(page, content)).left - at.x) <= 1, 'it opens at the pointer')
      assert.deepEqual(shifted, [{ cancelable: true, prevented: true }])
      await page.keyboard.press('Escape')
      await waitOpen(page, content, false)
    }

    await page.mouse.click(at.x, at.y, { button: 'right' })
    content ||= await openedContextMenu(row)
    await waitOpen(page, content)
    let ordinary = (await contextMenuEvents(page)).slice(shifted.length)
    assert.deepEqual(ordinary, [{ cancelable: true, prevented: true }], 'an ordinary right click still keeps it')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
  })

  it('open and close a dropdown once for each later click or key after a press the browser canceled', async (t) => {
    let { page } = await open(t)
    let parts = example(page, 'dropdown-parts')
    let trigger = parts.getByRole('button', { name: 'Invoice INV-2041' })
    let content = await popupOf(page, partsTrigger)
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let from = await middle(trigger)
    // A trigger the page lets the mouse drag, so the browser cancels a press that drags it.
    await trigger.evaluate((element) => {
      element.setAttribute('draggable', 'true')
      let canceled: number[] = []
      Object.assign(window, { canceledPresses: canceled })
      element.addEventListener('pointercancel', (event) => {
        if ((event as PointerEvent).pointerType === 'mouse') canceled.push((event as PointerEvent).pointerId)
      })
    })
    await trigger.click()
    await waitOpen(page, content)

    // A press on the open menu's trigger closes it and drags the trigger away.
    let changes = await recordOpenChanges(page, content)
    await pressOn(page, from)
    await waitOpen(page, content, false)
    await glide(page, from, { x: from.x + 120, y: from.y + 80 })
    await page.mouse.up()
    await frames(page)
    assert.deepEqual(await changes(), ['false:trigger-press'])

    await trigger.click()
    await waitOpen(page, content)
    await frames(page)
    assert.deepEqual(await changes(), ['true:trigger-press'], 'a later click opens it once')
    await trigger.click()
    await waitOpen(page, content, false)
    await frames(page)
    assert.deepEqual(await changes(), ['false:trigger-press'], 'and the next closes it once')
    await trigger.focus()
    await page.keyboard.press('Enter')
    await waitOpen(page, content)
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    assert.deepEqual(await changes(), ['true:trigger-press', 'false:escape-key'], 'Enter opens it once')
    // Playwright cancels a touch only through Chromium's CDP; the browser tests cancel one in every engine.
    if (page.context().browser()?.browserType().name() === 'chromium') {
      let cdp = await step(t, 'CDP: newCDPSession()', () => page.context().newCDPSession(page))
      await pressOn(page, from)
      await waitOpen(page, content)
      await step(t, 'CDP Input.dispatchTouchEvent touchStart', () =>
        cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] }),
      )
      await step(t, 'CDP Input.dispatchTouchEvent touchCancel', () =>
        cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }),
      )
      await page.mouse.up()
      await frames(page)
      assert.equal(await isOpen(page, content), true, "a touch canceled during the mouse's press leaves it the mouse's")
      assert.deepEqual(await changes(), ['true:trigger-press'])
      await page.keyboard.press('Escape')
      await waitOpen(page, content, false)
      await changes()
    }

    let canceled = await page.evaluate(() => (window as unknown as { canceledPresses: number[] }).canceledPresses)
    phase(t, `the browser canceled ${canceled.length} presses on the trigger`)
    // Chromium and Firefox cancel a press that drags; WebKit's own choice is only recorded.
    if (page.context().browser()?.browserType().name() !== 'webkit') {
      assert.equal(canceled.length, 1, 'the drag canceled the mouse press')
    }
  })

  it('open a context menu on a held touch, and follow a link on a tap', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let touch = await newPage('touch', { hasTouch: true })
    await touch.goto('/')
    await touch.locator('html[data-ready]').waitFor({ state: 'attached' })

    // A tap on a navigation link follows it, and opens no panel.
    await example(touch, 'navigation-basic').getByRole('link', { name: 'Documentation' }).tap()
    assert.equal(new URL(touch.url()).hash, '#documentation')

    // Only Chromium sends a held touch through Playwright; the browser tests hold one in every engine.
    if (touch.context().browser()?.browserType().name() !== 'chromium') return
    let area = example(touch, 'context-basic').locator('[data-slot="context-menu-trigger"]')
    await area.scrollIntoViewIfNeeded()
    let areaBox = (await area.boundingBox())!
    let cdp = await step(t, 'touch: newCDPSession()', () => touch.context().newCDPSession(touch))
    let point = { x: areaBox.x + 30, y: areaBox.y + 20 }
    await step(t, 'touch: CDP Input.dispatchTouchEvent touchStart', () =>
      cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] }),
    )
    let content = await openedContextMenu(area)
    await step(t, 'touch: CDP Input.dispatchTouchEvent touchEnd', () =>
      cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }),
    )
    // Beside the finger, not under it, so lifting it runs no item.
    let { left } = await box(touch, content)
    assert.ok(Math.abs(left - (point.x + 10)) <= 1, `starts at ${left}, not 10px beside the touch at ${point.x}`)
  })

  it('keep a context menu under the pointer near a phone’s edge, its submenu in view, and give focus back', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 390, height: 844 })
    let area = example(page, 'context-groups').locator('[data-slot="context-menu-trigger"]')
    await area.evaluate((element) => element.scrollIntoView({ block: 'start' }))
    let areaBox = (await area.boundingBox())!
    let point = { x: 240, y: areaBox.y + 20 }
    await area.focus()
    await page.mouse.click(point.x, point.y, { button: 'right' })
    let content = await openedContextMenu(area)
    await frames(page)
    let menu = await box(page, content)
    assert.equal(menu.right, 385, 'moves just far enough left to keep 5px to the edge')
    assert.ok(menu.left < point.x, `starts at ${menu.left}, right of the pointer`)
    assert.ok(Math.abs(menu.top - (point.y + 4)) <= 1, `starts at ${menu.top}, not 4px below the pointer`)

    await waitFocusedIn(page, content)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowRight')
    let sub = await submenu(page, content)
    await waitOpen(page, sub)
    await waitFocused(page, 'Drafts')
    await frames(page)
    let opened = await box(page, sub)
    assert.ok(opened.left >= 5 && opened.right <= 385, `the submenu runs from ${opened.left} to ${opened.right}`)
    await page.keyboard.press('Escape')
    await waitOpen(page, sub, false)
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    assert.equal(await area.evaluate((element) => element === document.activeElement), true)

    let rtl = example(page, 'rtl-context-basic').locator('[data-slot="context-menu-trigger"]')
    await rtl.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let rtlBox = (await rtl.boundingBox())!
    await page.mouse.click(100, rtlBox.y + 20, { button: 'right' })
    let mirrored = await box(page, await openedContextMenu(rtl))
    assert.equal(mirrored.left, 5, 'in right-to-left text it moves right from the left edge')
    assert.ok(mirrored.right > 100, `ends at ${mirrored.right}, left of the pointer`)
  })

  it('choose nothing when a held touch or a slow right click lets go over the menu that shifted under it', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    // Too short to fit the menu above or below the point.
    let page = await newPage('phone', { hasTouch: true, viewport: { width: 390, height: 260 } })
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await countItemClicks(page)
    let area = example(page, 'context-groups').locator('[data-slot="context-menu-trigger"]')
    await area.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let areaBox = (await area.boundingBox())!
    let point = { x: 250, y: Math.round(areaBox.y + areaBox.height / 2) }

    await pressOn(page, point, 'right')
    let content = await openedContextMenu(area)
    await frames(page)
    let menu = await box(page, content)
    assert.ok(menu.left < point.x && menu.right > point.x && menu.top < point.y && menu.bottom > point.y)
    await page.waitForTimeout(350)
    await page.mouse.up({ button: 'right' })
    await frames(page)
    assert.equal(await isOpen(page, content), true)
    assert.deepEqual(await itemClicks(page), [])
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)

    // Only Chromium sends a held touch through Playwright; the browser tests hold one in every engine.
    if (page.context().browser()?.browserType().name() !== 'chromium') return
    let cdp = await step(t, 'phone: newCDPSession()', () => page.context().newCDPSession(page))
    await step(t, 'phone: CDP Input.dispatchTouchEvent touchStart', () =>
      cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] }),
    )
    await waitOpen(page, content)
    await step(t, 'phone: CDP Input.dispatchTouchEvent touchEnd', () =>
      cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }),
    )
    await page.waitForTimeout(400)
    assert.equal(await isOpen(page, content), true)
    assert.deepEqual(await itemClicks(page), [])
    await page.locator(content).getByRole('menuitem', { name: 'Edit' }).tap()
    await waitOpen(page, content, false)
    assert.deepEqual(await itemClicks(page), ['Edit'])
  })

  it('open menus natively without JavaScript, where the links work', async (t) => {
    let { page, newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    for (let current of [static_, page]) {
      let dropdown = example(current, 'server-dropdown')
      await dropdown.getByRole('button', { name: 'Help' }).click()
      let content = '[data-example="server-dropdown"] [data-slot="dropdown-menu-content"]'
      assert.equal(await isOpen(current, content), true)
      await current.keyboard.press('Escape')
      assert.equal(await isOpen(current, content), false)

      let navigation = example(current, 'server-navigation')
      await navigation.getByRole('button', { name: 'Reports' }).click()
      let panel = '[data-example="server-navigation"] [data-slot="navigation-menu-content"]'
      assert.equal(await isOpen(current, panel), true)
      await current.locator(panel).getByRole('link', { name: 'Tax' }).click()
      assert.equal(new URL(current.url()).hash, '#tax')
    }

    // A row's menu button opens the menu the right click opens once the script runs, so its actions stay in reach.
    let rowActions = example(static_, 'context-rows').getByRole('button', { name: 'Actions for INV-2042' })
    let rowMenu = `[id="${await rowActions.getAttribute('popovertarget')}"]`
    await rowActions.click()
    assert.equal(await isOpen(static_, rowMenu), true)
    assert.ok(await static_.locator(rowMenu).getByRole('menuitem', { name: 'Send reminder' }).isVisible())
    assert.ok(
      await static_.getByRole('menu', { name: 'Actions for INV-2042', exact: true }).isVisible(),
      'named by its button in the server HTML',
    )
    await static_.keyboard.press('Escape')
    assert.equal(await isOpen(static_, rowMenu), false)

    // Entries before their script runs: a dropdown trigger opens its menu, whose link item works.
    await example(static_, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    await example(static_, 'dropdown-parts').getByRole('menuitem', { name: 'Help center' }).click()
    assert.equal(new URL(static_.url()).hash, '#help')
  })

  it('follow a navigation trigger on a link to its section without JavaScript, and show its panel once it runs', async (t) => {
    let { page, newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let static_ = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await static_.goto('/')

    let fallback = example(static_, 'navigation-section-links').getByRole('link', { name: 'Customers' })
    assert.equal(await fallback.getAttribute('aria-expanded'), null)
    await fallback.click()
    assert.equal(new URL(static_.url()).hash, '#section-customers')
    assert.equal(
      await static_.locator(':target').textContent(),
      'Customers: the section the button leads to.',
      'the reader reaches the section',
    )

    let sections = example(page, 'navigation-section-links')
    let customers = sections.getByRole('button', { name: 'Customers' })
    assert.equal(await customers.getAttribute('href'), '#section-customers', 'it keeps its link for a new tab')
    await customers.click()
    let panel = await popupOf(page, customers)
    await waitOpen(page, panel)
    assert.equal(new URL(page.url()).hash, '', 'a press shows the panel and stays on the page')
    assert.equal(await customers.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(await findAccessibilityViolations(page), [], 'section links')

    await page.keyboard.press('Escape')
    await waitOpen(page, panel, false)
    await customers.focus()
    await page.keyboard.press('Space')
    await waitOpen(page, panel)
    await page.waitForFunction((panel) => document.activeElement?.closest(panel), panel)
    await page.keyboard.press('Shift+Tab')
    await waitFocused(page, 'Customers')
    await page.keyboard.press('Enter')
    await waitOpen(page, panel, false)
    assert.equal(new URL(page.url()).hash, '')
  })

  it('keep the one open menubar menu when it refuses a switch, by pointer and keys, and switch once it lets go', async (t) => {
    let { page } = await open(t)
    let menubar = example(page, 'menubar-controlled')
    let status = menubar.getByRole('status')
    let invoices = menubar.getByRole('menuitem', { name: 'Invoices' })
    let reports = menubar.getByRole('menuitem', { name: 'Reports' })
    let openMenus = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('[data-example="menubar-controlled"] [data-slot="menubar-trigger"]')]
          .map((trigger) => document.getElementById(trigger.getAttribute('aria-controls')!)!)
          .filter((content) => content.matches(':popover-open'))
          .map((content) => document.getElementById(content.getAttribute('aria-labelledby')!)?.textContent),
      )

    await invoices.click()
    await status.filter({ hasText: 'Open menu: Invoices.' }).waitFor()
    await page.getByRole('menuitemcheckbox', { name: 'Keep open' }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Keep open', checked: true }).waitFor()

    await reports.hover()
    await status.filter({ hasText: 'Reports stayed closed' }).waitFor()
    assert.deepEqual(await openMenus(), ['Invoices'], 'the pointer switch was refused')
    assert.equal(await reports.getAttribute('aria-expanded'), 'false')
    assert.equal(await focused(page), 'Invoices', "focus is on the open menu's button")
    assert.ok((await page.locator('[inert]').count()) > 0, 'the page still waits behind Invoices')

    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(page), 'Drafts')
    await page.keyboard.press('ArrowRight')
    await page.waitForFunction(() => document.activeElement?.textContent === 'Invoices')
    assert.deepEqual(await openMenus(), ['Invoices'], 'the keyboard switch was refused')
    assert.equal(await reports.getAttribute('aria-expanded'), 'false')

    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('End')
    assert.equal(await focused(page), 'Keep open')
    await page.keyboard.press('Enter')
    await page.getByRole('menuitemcheckbox', { name: 'Keep open', checked: false }).waitFor()
    await page.keyboard.press('ArrowRight')
    await status.filter({ hasText: 'Open menu: Reports.' }).waitFor()
    assert.deepEqual(await openMenus(), ['Reports'], 'the retry opens only Reports')
    assert.equal(await invoices.getAttribute('aria-expanded'), 'false')
    await waitMenuFocused(page, 'Reports')
  })

  it('keep a menubar menu the browser opened before the script ran', async (t) => {
    let { page, release } = await holdScripts(t)
    let content = '[data-example="menubar-basic"] [data-slot="menubar-content"]'
    await example(page, 'menubar-basic').getByRole('menuitem', { name: 'File' }).click()
    assert.equal(await isOpen(page, content), true)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${content}[data-open]`).first().waitFor({ state: 'attached' })
    assert.equal(
      await example(page, 'menubar-basic').getByRole('menuitem', { name: 'File' }).getAttribute('aria-expanded'),
      'true',
    )
  })

  it('keep a menu the browser opened before the script ran, now below its trigger', async (t) => {
    let { page, release } = await holdScripts(t)
    // Opened before the script ran, it stays in its example, where it renders.
    let content = '[data-example="dropdown-parts"] [data-slot="dropdown-menu-content"]'
    await example(page, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    assert.equal(await isOpen(page, content), true)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${content}[data-open][data-side="bottom"]`).waitFor({ state: 'attached' })
    let trigger = await box(page, '[data-example="dropdown-parts"] [aria-haspopup="menu"]:not([role])')
    assert.equal((await box(page, content)).top, trigger.bottom + 4)
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(page), 'Edit⌘E', 'and the keys work in it')
  })

  it('keep a row’s context menu the browser opened from its button before the script ran, below the button', async (t) => {
    let { page, release } = await holdScripts(t)
    let actions = example(page, 'context-rows').getByRole('button', { name: 'Actions for INV-2042' })
    await actions.click()
    assert.equal(await isOpen(page, `[id="${await actions.getAttribute('popovertarget')}"]`), true)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    // The script gives the menu its own id, which the button then names.
    let content = `[id="${await actions.getAttribute('aria-controls')}"]`
    await page.locator(`${content}[data-open][data-side="bottom"]`).waitFor({ state: 'attached' })
    let button = await box(page, '[data-example="context-rows"] [aria-label="Actions for INV-2042"]')
    assert.equal((await box(page, content)).top, button.bottom + 4, 'below the button, not beside it')
    assert.ok(
      await page.getByRole('menu', { name: 'Actions for INV-2042', exact: true }).isVisible(),
      'named by its button',
    )
    await page.keyboard.press('Escape')
    await waitOpen(page, content, false)
    await waitFocused(page, 'Actions for INV-2042')
  })

  it('keep the navigation indicator under its button when the list wraps with a panel open', async (t) => {
    let { page } = await open(t)
    // The indicator sits beside the list, which holds only items.
    assert.deepEqual(
      await page.evaluate(() =>
        [...document.querySelectorAll('[data-slot="navigation-menu-list"] > :not(li)')].map((child) => child.outerHTML),
      ),
      [],
    )
    assert.equal(
      await example(page, 'navigation-indicator')
        .locator('[data-slot="navigation-menu-indicator"]')
        .evaluate((indicator) => indicator.parentElement?.getAttribute('data-slot')),
      'navigation-menu',
    )
    let help = example(page, 'navigation-indicator').getByRole('button', { name: 'Help' })
    await help.focus()
    await page.keyboard.press('Enter')
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="navigation-indicator"] [aria-expanded="true"]')
        ?.textContent?.startsWith('Help'),
    )
    let before = await help.boundingBox()

    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    await page.waitForFunction(() => {
      let root = document.querySelector('[data-example="navigation-indicator"]')!
      let button = [...root.querySelectorAll('[data-slot="navigation-menu-trigger"]')].find(
        (element) => element.textContent === 'Help',
      )!
      let mark = root.querySelector('[data-slot="navigation-menu-indicator"]')!.getBoundingClientRect()
      let box = button.getBoundingClientRect()
      return [mark.left - box.left, mark.width - box.width, mark.top - box.bottom].every((d) => Math.abs(d) < 1)
    })
    let after = await help.boundingBox()
    assert.notDeepEqual(after, before, 'the button moved')
    assert.equal(await help.getAttribute('aria-expanded'), 'true')
  })

  it('show both navigation panels only over the shared surface while it moves from one to the next', async (t) => {
    // With motion, so the surface glides to the next button.
    let { newPage } = await open(t)
    let page = await newPage('motion', { reducedMotion: 'no-preference' })
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let navigation = example(page, 'navigation-basic')
    await navigation.scrollIntoViewIfNeeded()
    await navigation.getByRole('button', { name: 'Reports' }).hover()
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="navigation-basic"] [aria-expanded="true"]')?.textContent === 'Reports',
    )
    await page.waitForTimeout(500)
    await page.evaluate(() => {
      let samples: Array<{ bottom: number; right: number; left: number; opacity: number }> = []
      ;(window as unknown as { samples: typeof samples }).samples = samples
      let surface = document.querySelector('[data-example="navigation-basic"] [data-slot="navigation-menu-viewport"]')!
      // The part of each open panel that shows, past the surface's edges, on every frame.
      let sample = () => {
        let edge = surface.getBoundingClientRect()
        for (let panel of document.querySelectorAll<HTMLElement>(
          '[data-slot="navigation-menu-content"]:popover-open',
        )) {
          let box = panel.getBoundingClientRect()
          let style = getComputedStyle(panel)
          // Each length whole, also one in exponent form, such as 5.55602e-06px.
          let inset = /^inset\((.*)\)$/.exec(style.clipPath)?.[1]?.trim().split(/\s+/).map(parseFloat) ?? []
          let [top = 0, right = top, bottom = top, left = right] = inset
          samples.push({
            bottom: box.bottom - bottom - edge.bottom,
            right: box.right - right - edge.right,
            left: edge.left - (box.left + left),
            opacity: Number(style.opacity),
          })
        }
        if (samples.length < 200) next()
      }
      // After every callback of the frame, so it reads the frame as it paints.
      let next = () => requestAnimationFrame(() => setTimeout(sample))
      next()
    })
    await navigation.getByRole('button', { name: 'Getting started' }).hover()
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="navigation-basic"] [aria-expanded="true"]')?.textContent ===
        'Getting started',
    )
    await page.waitForTimeout(600)
    let samples = await page.evaluate(() => (window as unknown as { samples: Array<Record<string, number>> }).samples)
    let shown = samples.filter((sample) => sample.opacity! > 0)
    assert.ok(shown.length > 5, `sampled ${shown.length} frames`)
    let past = shown.filter((sample) => sample.bottom! > 0.5 || sample.right! > 0.5 || sample.left! > 0.5)
    assert.deepEqual(past, [], `no frame shows a panel past the surface: ${JSON.stringify(shown)}`)
  })

  it('keep a navigation panel the browser opened before the script ran, now below its button', async (t) => {
    let { page, release } = await holdScripts(t)
    let panel = '[data-example="navigation-basic"] [data-slot="navigation-menu-content"]'
    let button = example(page, 'navigation-basic').getByRole('button', { name: 'Getting started' })
    await button.click()
    assert.equal(await isOpen(page, panel), true)

    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${panel}[data-open]`).waitFor({ state: 'attached' })
    assert.equal(await isOpen(page, panel), true)
    assert.equal(await button.getAttribute('aria-expanded'), 'true')
    let trigger = await box(page, '[data-example="navigation-basic"] [data-slot="navigation-menu-trigger"]')
    assert.equal((await box(page, panel)).top, trigger.bottom + 8)
  })

  it('fit an open menu into 320px with text at 200%, without scrolling sideways', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))

    let content = await popupOf(page, partsTrigger)
    await example(page, 'dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    await page.locator(`${content}[data-open]`).waitFor()
    await frames(page)
    let { left, right, top, bottom } = await box(page, content)

    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)
    assert.ok(left >= 5 && right <= 315, `${left} to ${right}`)
    assert.ok(top >= 5 && bottom <= 635, `${top} to ${bottom}`)
    // What doesn't fit scrolls inside it.
    assert.ok(await page.locator(content).evaluate((element) => element.scrollHeight > element.clientHeight))
  })

  it('draw edges and the highlight in system colors in forced colors', async (t) => {
    let { page } = await open(t, { path: '/open' })
    await page.emulateMedia({ forcedColors: 'active' })
    await page.waitForFunction(() => matchMedia('(forced-colors: active)').matches)
    let styles = await page.evaluate(() => {
      let probe = document.createElement('div')
      probe.style.color = 'CanvasText'
      document.body.append(probe)
      let canvasText = getComputedStyle(probe).color
      probe.remove()
      let trigger = document.querySelector('[data-example="open-dropdown"] [aria-haspopup="menu"]:not([role])')!
      let menu = document.getElementById(trigger.getAttribute('aria-controls')!)!
      let open = menu.querySelector('[data-slot="dropdown-menu-sub-trigger"]')!
      probe.style.color = 'GrayText'
      document.body.append(probe)
      let grayText = getComputedStyle(probe).color
      probe.remove()
      return {
        canvasText,
        grayText,
        disabled: getComputedStyle(menu.querySelector('[aria-disabled="true"]')!).color,
        menu: [getComputedStyle(menu).borderTopStyle, getComputedStyle(menu).borderTopColor],
        highlight: getComputedStyle(open).outlineStyle,
      }
    })

    assert.deepEqual(styles.menu, ['solid', styles.canvasText])
    assert.equal(styles.highlight, 'solid', 'the open submenu item keeps a visible mark')
    assert.equal(styles.disabled, styles.grayText, 'a disabled item reads as disabled')
  })

  it('open submenus and context menus to the left in right-to-left text', async (t) => {
    let { page } = await open(t)
    await example(page, 'rtl-dropdown-parts').scrollIntoViewIfNeeded()
    await example(page, 'rtl-dropdown-parts').getByRole('button', { name: 'Invoice INV-2041' }).click()
    let content = await popupOf(page, '[data-example="rtl-dropdown-parts"] [aria-haspopup="menu"]:not([role])')
    let sub = await submenu(page, content)
    await waitOpen(page, content)
    for (let step = 0; step < 3; step++) await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowLeft')
    await waitOpen(page, sub)
    await frames(page)
    assert.equal(await page.locator(sub).first().getAttribute('data-side'), 'left')
    let item = await box(page, `${content} [data-slot="dropdown-menu-sub-trigger"]`)
    assert.equal((await box(page, sub)).right, item.left)
    await page.keyboard.press('ArrowRight')
    await waitOpen(page, sub, false)
    await page.keyboard.press('Escape')
    // The page scrolls back where it was once the menu lets it go.
    await waitOpen(page, content, false)

    let area = example(page, 'rtl-context-basic').locator('[data-slot="context-menu-trigger"]')
    await area.scrollIntoViewIfNeeded()
    let areaBox = (await area.boundingBox())!
    await page.mouse.click(areaBox.x + areaBox.width - 20, areaBox.y + 20, { button: 'right' })
    let menu = await openedContextMenu(area)
    let placed = await box(page, menu)
    let x = areaBox.x + areaBox.width - 20
    assert.ok(Math.abs(placed.right - x) <= 1, `ends at ${placed.right}, not at the pointer at ${x}`)
  })

  it('keep the keys of a shortcut in their order, at the end of the item, in right-to-left text', async (t) => {
    let { page } = await open(t)
    let menubar = example(page, 'rtl-menubar-basic')
    await menubar.scrollIntoViewIfNeeded()
    let trigger = menubar.locator('[data-slot="menubar-trigger"]').first()
    await trigger.click()
    let content = await popupOf(page, trigger)
    await waitOpen(page, content)
    let shortcuts = await page.locator(`${content} [data-slot="menubar-shortcut"]`).evaluateAll((spans) =>
      spans.map((span) => {
        let text = span.firstChild as Text
        // Each key's place on the screen, from the left.
        let shown = [...text.data]
          .map((key, index) => {
            let range = document.createRange()
            range.setStart(text, index)
            range.setEnd(text, index + 1)
            return { key, left: range.getBoundingClientRect().left }
          })
          .sort((a, b) => a.left - b.left)
          .map(({ key }) => key)
          .join('')
        let label = span.parentElement!.firstChild as Text
        let range = document.createRange()
        range.selectNodeContents(label)
        return {
          text: text.data,
          shown,
          atEnd: span.getBoundingClientRect().right <= range.getBoundingClientRect().left,
        }
      }),
    )
    assert.ok(shortcuts.length >= 2, 'the menu shows shortcuts')
    for (let shortcut of shortcuts) {
      assert.equal(shortcut.shown, shortcut.text, `${shortcut.text} reads in its own order`)
      assert.ok(shortcut.atEnd, `${shortcut.text} sits at the end of its item, on the left`)
    }
  })

  it('switch menubar menus with a tap on another button, unless the open one refuses', async (t) => {
    let { newPage } = await open(t)
    let touch = await newPage('touch', { hasTouch: true })
    await touch.emulateMedia({ reducedMotion: 'reduce' })
    await touch.goto('/')
    await touch.locator('html[data-ready]').waitFor({ state: 'attached' })
    let expanded = (name: string) =>
      example(touch, name)
        .locator('[data-slot="menubar-trigger"]')
        .evaluateAll((triggers) =>
          triggers.filter((trigger) => trigger.getAttribute('aria-expanded') === 'true').map((t) => t.textContent),
        )

    // shadcn's Base UI menubar opens Edit, then View, on these taps.
    let basic = example(touch, 'menubar-basic')
    await basic.getByRole('menuitem', { name: 'File', exact: true }).tap()
    await touch.waitForFunction(() =>
      document.querySelector('[data-example="menubar-basic"] [data-slot="menubar-trigger"][aria-expanded="true"]'),
    )
    for (let name of ['Edit', 'View']) {
      await basic.getByRole('menuitem', { name, exact: true }).tap()
      await touch.waitForFunction(
        (name) =>
          document.querySelector('[data-example="menubar-basic"] [data-slot="menubar-trigger"][aria-expanded="true"]')
            ?.textContent === name,
        name,
      )
      await frames(touch)
      assert.deepEqual(await expanded('menubar-basic'), [name], `a tap on ${name} switches to it`)
      let content = await popupOf(touch, basic.getByRole('menuitem', { name, exact: true }))
      assert.equal(await isOpen(touch, content), true)
      assert.equal(
        await touch.locator(content).evaluate((menu) => menu.contains(document.activeElement)),
        true,
        `${name} takes focus`,
      )
    }

    // A switch from a menu with its submenu open leaves focus in the next menu, and Escape closes the deepest menu first.
    let file = basic.getByRole('menuitem', { name: 'File', exact: true })
    let edit = basic.getByRole('menuitem', { name: 'Edit', exact: true })
    let exportItem = touch.getByRole('menuitem', { name: 'Export' })
    await file.tap()
    await exportItem.tap()
    await touch.waitForFunction(() => document.activeElement?.getAttribute('aria-expanded') === 'true')
    await edit.tap()
    await touch.waitForFunction(
      () =>
        document.querySelector('[data-example="menubar-basic"] [data-slot="menubar-trigger"][aria-expanded="true"]')
          ?.textContent === 'Edit',
    )
    await frames(touch)
    let editMenu = await popupOf(touch, edit)
    assert.deepEqual(await expanded('menubar-basic'), ['Edit'], 'the tap closed File and its submenu')
    assert.equal(
      await touch.locator(editMenu).evaluate((menu) => menu.contains(document.activeElement)),
      true,
      'Edit keeps focus',
    )

    await file.tap()
    await exportItem.tap()
    await touch.waitForFunction(() => document.activeElement?.getAttribute('aria-expanded') === 'true')
    await touch.keyboard.press('Escape')
    await frames(touch)
    assert.equal(await touch.evaluate(() => document.activeElement?.textContent), 'Export', 'Escape closes the submenu')
    assert.deepEqual(await expanded('menubar-basic'), ['File'], 'File stays open')
    await touch.keyboard.press('Escape')
    await touch.waitForFunction(
      () =>
        !document.querySelector('[data-example="menubar-basic"] [data-slot="menubar-trigger"][aria-expanded="true"]'),
    )
    assert.equal(await file.evaluate((trigger) => trigger === document.activeElement), true, 'focus returns to File')

    let controlled = example(touch, 'menubar-controlled')
    let status = controlled.getByRole('status')
    let invoices = controlled.getByRole('menuitem', { name: 'Invoices' })
    let reports = controlled.getByRole('menuitem', { name: 'Reports' })
    await invoices.tap()
    await status.filter({ hasText: 'Open menu: Invoices.' }).waitFor()
    await reports.tap()
    await status.filter({ hasText: 'Open menu: Reports.' }).waitFor()
    await frames(touch)
    assert.deepEqual(await expanded('menubar-controlled'), ['Reports'], 'the tap switched to Reports')

    // A pinned Invoices refuses the switch, by a tap as by the mouse.
    await invoices.tap()
    await status.filter({ hasText: 'Open menu: Invoices.' }).waitFor()
    await touch.getByRole('menuitemcheckbox', { name: 'Keep open' }).tap()
    await touch.getByRole('menuitemcheckbox', { name: 'Keep open', checked: true }).waitFor()
    await reports.tap()
    await status.filter({ hasText: 'Reports stayed closed' }).waitFor()
    await frames(touch)
    assert.equal(await status.textContent(), 'Open menu: Invoices. Reports stayed closed: Invoices is kept open.')
    assert.deepEqual(await expanded('menubar-controlled'), ['Invoices'], 'Invoices stays the one open menu')
  })

  it('keep a pinned menubar menu open through a click on another button', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'menubar-controlled')
    let status = controlled.getByRole('status')
    await controlled.getByRole('menuitem', { name: 'Invoices' }).click()
    await status.filter({ hasText: 'Open menu: Invoices.' }).waitFor()
    await page.getByRole('menuitemcheckbox', { name: 'Keep open' }).click()
    await page.getByRole('menuitemcheckbox', { name: 'Keep open', checked: true }).waitFor()
    await controlled.getByRole('menuitem', { name: 'Reports' }).click()
    await status.filter({ hasText: 'Reports stayed closed' }).waitFor()
    await frames(page)
    assert.equal(await status.textContent(), 'Open menu: Invoices. Reports stayed closed: Invoices is kept open.')
  })
})
