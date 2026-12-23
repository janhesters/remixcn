// Compares Accordion, Tabs, Menubar, Dropdown Menu and Context Menu on
// shadcn's docs pages, which draw Nova, with two RemixCN builds, before and
// after #1488, in headless Chromium. It moves through disabled items with the
// keys, chooses radio items, closes a submenu under a resting pointer, switches
// menubar menus, presses the edges of a tab list with the mouse and with
// touch, opens context menus by a held touch and Shift+F10, and measures and
// pictures each family. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1488/menus.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes menus.json, summary.md and pairs/ into the folder --out names.
import { AsyncLocalStorage } from 'node:async_hooks'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
  phone: { width: 390, height: 844, touch: true },
}
type Size = keyof typeof viewports
const scale = 2

const slot = (name: string) => `[data-slot="${name}"]`
/** Each example read, by shadcn's heading and RemixCN's export. A lead preview has no heading. */
const examples = {
  accordion: {
    Disabled: ['disabled', 'AccordionWithDisabled'],
    Borders: ['borders', 'AccordionWithBorders'],
    RTL: ['rtl', 'AccordionRtl'],
  },
  tabs: {
    Lead: [undefined, 'lead'],
    Vertical: ['vertical', 'TabsVertical'],
    Disabled: ['disabled', 'TabsDisabled'],
    RTL: ['rtl', 'TabsRtl'],
  },
  menubar: { Lead: [undefined, 'lead'], Radio: ['radio', 'MenubarRadio'], RTL: ['rtl', 'MenubarRtl'] },
  'dropdown-menu': {
    Lead: [undefined, 'lead'],
    Radio: ['radio-group', 'DropdownMenuRadioGroupDemo'],
    Shortcuts: ['shortcuts', 'DropdownMenuShortcuts'],
  },
  'context-menu': { Lead: [undefined, 'lead'], Radio: ['radio', 'ContextMenuRadio'] },
} as const
type Component = keyof typeof examples
const roots: Record<Component, string> = {
  accordion: slot('accordion'),
  tabs: slot('tabs'),
  menubar: slot('menubar'),
  'dropdown-menu': 'button',
  'context-menu': slot('context-menu-trigger'),
}

type Table = Record<string, Partial<Record<Side, string>>>
type Notes = { job: number; table: string; row: string; side: Side; value: string }[]
const steps: Notes = []
const looks: Notes = []
/** The number of the page a note comes from, since pages finish in any order. */
const job = new AsyncLocalStorage<number>()
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()
const note = (notes: Notes, table: string, row: string, side: Side, value: string) =>
  void notes.push({ job: job.getStore()!, table, row, side, value })

interface View {
  side: Side
  page: Page
  touch: boolean
  example(name: string): Promise<Locator>
}

/** Opens a component's page and hands it to `use`. */
async function visit(
  side: Side,
  component: Component,
  size: Size,
  theme: Theme,
  use: (view: View) => Promise<void>,
  options: BrowserContextOptions = {},
) {
  let { width, height, touch } = viewports[size]
  let context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: touch,
    ...options,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(8000)
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    // shadcn's page hydrates its previews without a mark to wait for.
    await page.waitForTimeout(side === 'shadcn' ? 2500 : 900)
    let example = async (name: string) => {
      let [heading, remixcn] = (examples[component] as Record<string, readonly [string | undefined, string]>)[name]!
      let mark = `data-batch-${name.toLowerCase()}`
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading }
          : {
              selector: `${remixcn === 'lead' ? '[data-docs-lead]' : `[data-docs-example="${remixcn}"]`} [data-docs-preview]`,
            }
      let found = await locatePreview(page, locate, mark, roots[component])
      if (found !== 'found') throw new Error(`${side} ${component} ${name}: ${found}`)
      let preview = page.locator(`[${mark}]`)
      await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      return preview
    }
    await use({ side, page, touch, example })
  } catch (error) {
    throw new Error(`${side} ${component} ${size} ${theme}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Focus and the scroll it may cause settle before a read. */
const settle = (page: Page) => page.waitForTimeout(350)
const visible = (page: Page, selector: string) => page.locator(selector).filter({ visible: true })
/** What holds focus: a part's own words, or the menu itself. */
const focused = (page: Page) =>
  page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    if (active.getAttribute('role') === 'menu') return 'the menu itself'
    if (active.matches('summary')) return 'View Code'
    let words = (active.textContent ?? '').replace(/[⇧⌘⌥⌫].*$/, '').trim()
    return `${words}${active.matches('[aria-disabled="true"], [data-disabled], :disabled') ? ' (disabled)' : ''}`
  })
/** A key press first, so the focus that follows counts as the keyboard's. */
async function focusByKey(page: Page, part: Locator) {
  await page.keyboard.press('Shift')
  await part.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
}
async function pressKeys(page: Page, keys: string[]) {
  let stops: string[] = []
  for (let key of keys) {
    await page.keyboard.press(key)
    await page.waitForTimeout(120)
    stops.push(await focused(page))
  }
  return stops.join(', ')
}
const press = ({ touch }: View, part: Locator) => (touch ? part.tap() : part.click())
const openContextMenu = async (area: Locator) => {
  await area.click({ button: 'right', position: { x: 20, y: 20 } })
  await settle(area.page())
}

async function accordionSteps(view: View) {
  let { side, page } = view
  let disabled = await view.example('Disabled')
  let triggers = disabled.locator(slot('accordion-trigger'))
  await focusByKey(page, triggers.first())
  note(steps, 'Accordion', 'Disabled: Tab twice from the first question', side, await pressKeys(page, ['Tab', 'Tab']))
  await focusByKey(page, triggers.nth(1))
  await page.keyboard.press('Enter')
  await page.keyboard.press('Space')
  let { x, y, width, height } = (await triggers.nth(1).boundingBox())!
  await page.mouse.click(x + width / 2, y + height / 2)
  await settle(page)
  note(
    steps,
    'Accordion',
    'Disabled: Enter, Space and a click on the disabled question',
    side,
    (await triggers.nth(1).getAttribute('aria-expanded')) === 'true' ? 'opens' : 'stays closed',
  )
}

async function tabsSteps(view: View) {
  let { side, page } = view
  let disabled = await view.example('Disabled')
  let tabs = disabled.locator('[role="tab"]')
  await focusByKey(page, tabs.first())
  note(steps, 'Tabs', 'Disabled: Arrow Right from Home', side, await pressKeys(page, ['ArrowRight']))
  await focusByKey(page, tabs.nth(1))
  await page.keyboard.press('Enter')
  let { x, y, width, height } = (await tabs.nth(1).boundingBox())!
  await page.mouse.click(x + width / 2, y + height / 2)
  await settle(page)
  note(
    steps,
    'Tabs',
    'Disabled: Enter and a click on the disabled tab',
    side,
    (await tabs.nth(1).getAttribute('aria-selected')) === 'true' ? 'selects it' : 'Home stays selected',
  )
  let vertical = await view.example('Vertical')
  for (let key of ['ArrowRight', 'ArrowDown']) {
    await focusByKey(page, vertical.locator('[role="tab"]').first())
    note(steps, 'Tabs', `Vertical: ${key.replace('Arrow', 'Arrow ')} from Account`, side, await pressKeys(page, [key]))
  }
}

/** Selects the second and third tab by the very edge of the list, with the mouse or a tap. */
async function tabEdges(view: View) {
  let { side, page, touch } = view
  let lead = await view.example('Lead')
  let list = (await lead.locator('[role="tablist"]').boundingBox())!
  for (let [name, index, y] of [
    ['top', 1, list.y + 1],
    ['bottom', 2, list.y + list.height - 1],
  ] as const) {
    let tab = lead.locator('[role="tab"]').nth(index)
    let { x, width } = (await tab.boundingBox())!
    if (touch) await page.touchscreen.tap(x + width / 2, y)
    else await page.mouse.click(x + width / 2, y)
    await settle(page)
    note(
      steps,
      'Tabs',
      `Lead: a ${touch ? 'tap' : 'click'} 1px inside the list's ${name} edge`,
      side,
      (await tab.getAttribute('aria-selected')) === 'true' ? 'selects the tab' : 'does nothing',
    )
  }
}

async function menubarSteps(view: View) {
  let { side, page } = view
  let lead = await view.example('Lead')
  let bar = lead.locator(slot('menubar-trigger'))
  await focusByKey(page, bar.first())
  await page.keyboard.press('ArrowDown')
  await settle(page)
  note(steps, 'Menubar', 'File open: Arrow Down three times', side, await pressKeys(page, Array(3).fill('ArrowDown')))
  await page.keyboard.press('Home')
  await page.keyboard.press('ArrowRight')
  await settle(page)
  note(steps, 'Menubar', 'File open: Arrow Right', side, await focused(page))
  note(steps, 'Menubar', 'Then Arrow Down', side, await pressKeys(page, ['ArrowDown']))
}

const menuParts = {
  menubar: { content: slot('menubar-content'), sub: slot('menubar-sub-content') },
  'dropdown-menu': { content: slot('dropdown-menu-content'), sub: slot('dropdown-menu-sub-content') },
  'context-menu': { content: slot('context-menu-content'), sub: slot('context-menu-sub-content') },
}
type Menu = keyof typeof menuParts
const menuNames: Record<Menu, string> = {
  menubar: 'Menubar',
  'dropdown-menu': 'Dropdown Menu',
  'context-menu': 'Context Menu',
}
const triggerOf = (component: Menu, preview: Locator) =>
  component === 'context-menu'
    ? preview.locator(slot('context-menu-trigger'))
    : component === 'menubar'
      ? preview.locator(slot('menubar-trigger')).first()
      : preview.locator(':is(button, [role="button"])').first()
async function openMenu(view: View, component: Menu, preview: Locator) {
  let trigger = triggerOf(component, preview)
  if (component === 'context-menu') await openContextMenu(trigger)
  else await press(view, trigger)
  await visible(view.page, menuParts[component].content).first().waitFor()
  await settle(view.page)
}
/** Leaves every menu, so the next step starts from a closed one. */
async function closeMenus(page: Page) {
  for (let time = 0; time < 3; time++) await page.keyboard.press('Escape')
  await settle(page)
}

/** Chooses a radio item other than the checked one, and says whether its menu stays. */
async function radioStep(view: View, component: Menu, way: 'click' | 'tap' | 'Enter') {
  let { side, page } = view
  await openMenu(view, component, await view.example('Radio'))
  let radios = visible(page, '[role="menuitemradio"]')
  let item = visible(page, '[role="menuitemradio"][aria-checked="false"]').first()
  let name = (await item.textContent())!.trim()
  if (way === 'Enter') {
    await focusByKey(page, item)
    await page.keyboard.press('Enter')
  } else await press(view, item)
  await settle(page)
  let stays = (await radios.count()) > 0
  let checked = stays ? await radios.filter({ hasText: name }).first().getAttribute('aria-checked') : undefined
  note(
    steps,
    menuNames[component],
    `Radio: ${way === 'Enter' ? 'Enter' : `a ${way}`} on another choice`,
    side,
    stays ? `the menu stays, the choice ${checked === 'true' ? 'is checked' : 'is not checked'}` : 'the menu closes',
  )
  await closeMenus(page)
}

/** Reaches the disabled item with the keys and tries to run it. */
async function disabledStep(view: View, component: Menu) {
  let { side, page } = view
  await openMenu(view, component, await view.example('Lead'))
  let content = visible(page, menuParts[component].content).first()
  await focusByKey(page, content.locator('[role="menuitem"]').first())
  let reached = 'never reached'
  for (let step = 0; step < 14; step++) {
    let now = await focused(page)
    if (now.endsWith('(disabled)')) {
      reached = now
      await page.keyboard.press('Enter')
      await settle(page)
      reached += (await content.isVisible()) ? ', Enter does nothing' : ', Enter closes the menu'
      break
    }
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(100)
  }
  note(steps, menuNames[component], 'Lead: the disabled item, by Arrow Down', side, reached)
  await closeMenus(page)
}

/** Opens a submenu by hovering, closes it with Arrow Left, and waits with the pointer still. */
async function submenuStep(view: View, component: Menu) {
  let { side, page } = view
  await openMenu(view, component, await view.example('Lead'))
  let trigger = visible(page, slot(`${component}-sub-trigger`)).first()
  let sub = visible(page, menuParts[component].sub)
  let { x, y, height } = (await trigger.boundingBox())!
  await page.mouse.move(x + 20, y + height / 2, { steps: 4 })
  await sub.first().waitFor()
  await settle(page)
  await page.keyboard.press('ArrowRight')
  await settle(page)
  await page.keyboard.press('ArrowLeft')
  await settle(page)
  let closed = (await sub.count()) === 0
  await page.waitForTimeout(900)
  let still = (await sub.count()) === 0
  note(
    steps,
    menuNames[component],
    'Lead: a submenu closed by Arrow Left, the pointer still on its trigger',
    side,
    !closed ? 'stays open' : still ? 'stays closed' : 'opens again',
  )
  await closeMenus(page)
}

/** Where a held touch and Shift+F10 open the context menu, from the touch or the focused area's box. */
async function contextWays(view: View) {
  let { side, page, touch } = view
  let area = triggerOf('context-menu', await view.example('Lead'))
  let box = (await area.boundingBox())!
  let content = visible(page, menuParts['context-menu'].content).first()
  if (touch) {
    let session = await page.context().newCDPSession(page)
    let point = { x: Math.round(box.x + 20), y: Math.round(box.y + 20) }
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
    await content.waitFor()
    await settle(page)
    let menu = (await content.boundingBox())!
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    note(
      steps,
      'Context Menu',
      'A held touch: the menu’s corner from the finger',
      side,
      `${Math.round(menu.x - point.x)}px right, ${Math.round(menu.y - point.y)}px down`,
    )
    return
  }
  // shadcn's area takes no focus by itself, so the key has a place to open from only once it does.
  if (side === 'shadcn') await area.evaluate((element) => element.setAttribute('tabindex', '0'))
  await focusByKey(page, area)
  await page.keyboard.press('Shift+F10')
  await content.waitFor()
  await settle(page)
  let menu = (await content.boundingBox())!
  note(
    steps,
    'Context Menu',
    'Shift+F10 on the focused area: the menu’s corner from its middle',
    side,
    `${Math.round(menu.x - box.x - box.width / 2)}px right, ${Math.round(menu.y - box.y - box.height / 2)}px down`,
  )
}

/** What the server's HTML says of the disabled items, with scripting off. */
async function withoutScript(view: View, component: 'accordion' | 'tabs') {
  let { side } = view
  let preview = await view.example('Disabled')
  let part = component === 'accordion' ? slot('accordion-trigger') : '[role="tab"]'
  let native = await preview
    .locator(part)
    .nth(1)
    .evaluate((node: HTMLButtonElement) => node.disabled)
  let name = component === 'accordion' ? 'Accordion' : 'Tabs'
  note(steps, name, 'Disabled, without JavaScript', side, native ? 'natively disabled' : 'aria-disabled only')
}

/** Reads one part's box, spacing, edge and colors. */
const measure = (part: Locator) =>
  part.evaluate((element) => {
    let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      canvas.clearRect(0, 0, 1, 1)
      canvas.fillStyle = color
      canvas.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
      if (alpha === 0) return 'none'
      return `rgb(${red}, ${green}, ${blue}${alpha === 255 ? '' : `, ${Math.round((alpha! / 255) * 100) / 100}`})`
    }
    let round = (value: number) => Math.round(value * 10) / 10
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    let shadow = style.boxShadow.split(/,(?![^(]*\))/).filter((layer) => !/^\s*rgba\(0, 0, 0, 0\)/.test(layer))
    return {
      height: `${round(box.height)}px`,
      size: `${round(box.width)} × ${round(box.height)}px`,
      padding: style.padding,
      gap: style.columnGap,
      corner: style.borderTopLeftRadius,
      border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${paint(style.borderTopColor)}`,
      background: paint(style.backgroundColor),
      color: paint(style.color),
      shadow: style.boxShadow === 'none' || shadow.length === 0 ? 'none' : 'drawn',
      cursor: style.cursor.replace('auto', 'default'),
      motion: [...new Set(style.transitionDuration.split(', '))].filter((time) => time !== '0s').join(', ') || 'none',
      ring:
        style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) > 0
          ? 'outline'
          : shadow.some((layer) => / 0px 0px 0px 3px/.test(layer))
            ? '3px shadow'
            : 'none',
    }
  })
type Reading = Awaited<ReturnType<typeof measure>>

const at = (size: Size, theme: Theme) => `${size} ${theme}`
function noteParts(table: string, side: Side, name: string, reading: Reading, keys: (keyof Reading)[]) {
  for (let key of keys) note(looks, table, `${name}, ${key}`, side, reading[key])
}

/** How far a press reaches a tab past its own box, above, to the right, below and to the left, at its middles. */
const tabTarget = (tab: Locator) =>
  tab.evaluate((element) => {
    let box = element.getBoundingClientRect()
    let [x, y] = [box.left + box.width / 2, box.top + box.height / 2]
    let reach = (across: number, down: number, edge: number) => {
      let far = edge
      while (far < edge + 20) {
        let hit = document.elementFromPoint(x + across * (far + 0.5), y + down * (far + 0.5))
        if (hit !== element && !element.contains(hit)) break
        far += 0.5
      }
      return `${Math.round(far - edge)}px`
    }
    let [wide, tall] = [box.width / 2 - 0.5, box.height / 2 - 0.5]
    return [reach(0, -1, tall), reach(1, 0, wide), reach(0, 1, tall), reach(-1, 0, wide)].join(' ')
  })

/** A trigger's chevron, an icon on shadcn's side and the trigger's own `::after` on RemixCN's: its height, and its gap to the end of the row. */
const chevron = (trigger: Locator) =>
  trigger.evaluate((element) => {
    let icon = [...element.querySelectorAll('svg')].find((each) => each.getBoundingClientRect().width > 0)
    let row = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    let rtl = style.direction === 'rtl'
    if (icon) {
      let box = icon.getBoundingClientRect()
      return { height: `${box.height}px`, end: `${Math.round(rtl ? box.left - row.left : row.right - box.right)}px` }
    }
    let after = getComputedStyle(element, '::after')
    if (after.content === 'none') return { height: 'not there', end: 'not there' }
    if (after.position === 'absolute')
      return { height: after.height, end: `${Math.round(Number.parseFloat(after.insetInlineEnd))}px` }
    let label = document.createRange()
    label.selectNodeContents(element)
    let used = [style.paddingInlineStart, style.columnGap, after.marginInlineStart, after.width]
      .map((length) => Number.parseFloat(length) || 0)
      .reduce((sum, each) => sum + each, label.getBoundingClientRect().width)
    return { height: after.height, end: `${Math.round(row.width - used)}px` }
  })

type Clip = { x: number; y: number; width: number; height: number }
async function shoot(page: Page, size: Size, parts: Locator[], pad = 14) {
  let boxes = (await Promise.all(parts.map((part) => part.boundingBox()))).filter((box): box is Clip => box !== null)
  let view = viewports[size]
  let x = Math.max(0, Math.min(...boxes.map((box) => box.x)) - pad)
  let y = Math.max(0, Math.min(...boxes.map((box) => box.y)) - pad)
  let right = Math.min(view.width, Math.max(...boxes.map((box) => box.x + box.width)) + pad)
  let bottom = Math.min(view.height, Math.max(...boxes.map((box) => box.y + box.height)) + pad)
  return page.screenshot({ clip: { x, y, width: right - x, height: bottom - y } })
}
async function keep(component: Component, side: Side, size: Size, theme: Theme, pictures: Buffer[]) {
  ;(shots[`${component} ${at(size, theme)}`] ??= {})[side] = await draw(
    pictures.map((picture) => ({ picture })),
    'down',
  )
}

async function accordionLooks(view: View, size: Size, theme: Theme) {
  let { side, page } = view
  let table = `Accordion, ${at(size, theme)}`
  let borders = await view.example('Borders')
  let root = borders.locator(slot('accordion'))
  let trigger = borders.locator(slot('accordion-trigger')).first()
  noteParts(table, side, 'Borders, its frame', await measure(root), ['size', 'padding', 'border', 'corner'])
  noteParts(table, side, 'Borders, trigger', await measure(trigger), ['height', 'padding', 'color', 'cursor', 'motion'])
  noteParts(table, side, 'Borders, open panel', await measure(borders.locator(slot('accordion-content')).first()), [
    'height',
  ])
  let pictures = [await shoot(page, size, [root])]
  let rtl = await view.example('RTL')
  let turned = await chevron(rtl.locator(slot('accordion-trigger')).first())
  note(looks, table, 'RTL, chevron, height', side, turned.height)
  let disabled = await view.example('Disabled')
  let blocked = disabled.locator(slot('accordion-trigger')).nth(1)
  await focusByKey(page, disabled.locator(slot('accordion-trigger')).first())
  await page.keyboard.press('Tab')
  await settle(page)
  noteParts(table, side, 'Disabled, after one Tab: the disabled trigger', await measure(blocked), ['ring', 'cursor'])
  pictures.push(await shoot(page, size, [disabled.locator(slot('accordion'))]))
  await keep('accordion', side, size, theme, pictures)
}

async function tabsLooks(view: View, size: Size, theme: Theme) {
  let { side, page } = view
  let table = `Tabs, ${at(size, theme)}`
  let lead = await view.example('Lead')
  let list = lead.locator('[role="tablist"]')
  let tab = lead.locator('[role="tab"]')
  noteParts(table, side, 'Lead, list', await measure(list), ['height', 'padding', 'background'])
  noteParts(table, side, 'Lead, selected tab', await measure(tab.first()), ['height', 'padding', 'corner', 'color'])
  noteParts(table, side, 'Lead, other tab', await measure(tab.nth(1)), ['height', 'color', 'cursor'])
  note(looks, table, 'Lead, other tab, target past its box', side, await tabTarget(tab.nth(1)))
  noteParts(
    table,
    side,
    'Lead, open panel',
    await measure(visible(page, `[data-batch-lead] ${slot('tabs-content')}`)),
    ['height'],
  )
  let pictures = [await shoot(page, size, [lead.locator(slot('tabs')).first()])]
  let vertical = await view.example('Vertical')
  noteParts(table, side, 'Vertical, tab', await measure(vertical.locator('[role="tab"]').first()), ['size'])
  let other = vertical.locator('[role="tab"]').nth(1)
  note(looks, table, 'Vertical, other tab, target past its box', side, await tabTarget(other))
  pictures.push(await shoot(page, size, [vertical.locator(slot('tabs')).first()]))
  let rtl = await view.example('RTL')
  let turned = rtl.locator('[role="tab"]').nth(1)
  note(looks, table, 'RTL, other tab, target past its box', side, await tabTarget(turned))
  let disabled = await view.example('Disabled')
  await focusByKey(page, disabled.locator('[role="tab"]').first())
  await page.keyboard.press('ArrowRight')
  await settle(page)
  noteParts(
    table,
    side,
    'Disabled, after Arrow Right: the disabled tab',
    await measure(disabled.locator('[role="tab"]').nth(1)),
    ['ring', 'cursor'],
  )
  pictures.push(await shoot(page, size, [disabled.locator('[role="tablist"]')]))
  await keep('tabs', side, size, theme, pictures)
}

async function menuLooks(view: View, component: Menu, size: Size, theme: Theme) {
  let { side, page, touch } = view
  let table = `${menuNames[component]}, ${at(size, theme)}`
  let pictures: Buffer[] = []
  if (component === 'menubar') {
    let rtl = await view.example('RTL')
    noteParts(table, side, 'RTL, trigger', await measure(rtl.locator(slot('menubar-trigger')).first()), ['height'])
  }
  let lead = await view.example('Lead')
  // The pages place it differently, so each trigger moves to one height, with room below for the whole menu.
  await triggerOf(component, lead).evaluate((element) =>
    window.scrollBy({ top: element.getBoundingClientRect().top - 200, behavior: 'instant' }),
  )
  if (component === 'menubar') {
    let bar = lead.locator(slot('menubar'))
    noteParts(table, side, 'Bar', await measure(bar), [
      'height',
      'padding',
      'gap',
      'background',
      'border',
      'corner',
      'shadow',
    ])
    noteParts(table, side, 'Trigger', await measure(bar.locator(slot('menubar-trigger')).first()), [
      'height',
      'padding',
      'corner',
    ])
  }
  await openMenu(view, component, lead)
  let content = visible(page, menuParts[component].content).first()
  noteParts(table, side, 'Popup', await measure(content), ['size', 'padding', 'corner', 'background'])
  // shadcn's shortcut has no slot of its own in every family, so it's found by its place in its item.
  let shortcut = content.locator(slot(`${component}-shortcut`)).first()
  if (await shortcut.count()) noteParts(table, side, 'Shortcut', await measure(shortcut), ['padding', 'color'])
  let subTrigger = content.locator(slot(`${component}-sub-trigger`)).first()
  noteParts(table, side, 'Submenu trigger', await measure(subTrigger), ['height', 'padding'])
  note(looks, table, 'Submenu trigger, chevron from the row’s end', side, (await chevron(subTrigger)).end)

  // The disabled item, once the keys pass it, or where they skip it.
  await focusByKey(page, content.locator('[role="menuitem"]').first())
  let blocked = content.locator('[role="menuitem"]:is([aria-disabled="true"], [data-disabled], :disabled)').first()
  let hasFocus = () => blocked.evaluate((element) => element === document.activeElement)
  for (let step = 0; step < 12 && !(await hasFocus()); step++) {
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(80)
  }
  await settle(page)
  noteParts(table, side, 'Disabled item, after the arrows', await measure(blocked), ['background', 'color'])
  let around = component === 'context-menu' ? [content] : [content, triggerOf(component, lead)]
  pictures.push(await shoot(page, size, around))

  await (touch ? subTrigger.tap() : subTrigger.hover())
  let sub = visible(page, menuParts[component].sub).first()
  await sub.waitFor()
  await settle(page)
  noteParts(table, side, 'Submenu', await measure(sub), ['size'])
  pictures.push(await shoot(page, size, [...around, sub]))
  await keep(component, side, size, theme, pictures)
}

/** The same parts for readers who ask for forced colors or less motion. */
async function readPreference(side: Side, name: string, options: BrowserContextOptions) {
  await visit(
    side,
    'accordion',
    'desktop',
    'light',
    async (view) => {
      let disabled = await view.example('Disabled')
      let triggers = disabled.locator(slot('accordion-trigger'))
      await focusByKey(view.page, triggers.first())
      await view.page.keyboard.press('Tab')
      await settle(view.page)
      noteParts(name, side, 'Accordion, the disabled trigger after one Tab', await measure(triggers.nth(1)), [
        'ring',
        'motion',
        'color',
      ])
    },
    options,
  )
  await visit(
    side,
    'tabs',
    'desktop',
    'light',
    async (view) => {
      let tabs = (await view.example('Disabled')).locator('[role="tab"]')
      await focusByKey(view.page, tabs.first())
      await view.page.keyboard.press('ArrowRight')
      await settle(view.page)
      noteParts(name, side, 'Tabs, the disabled tab after Arrow Right', await measure(tabs.nth(1)), [
        'ring',
        'motion',
        'color',
      ])
    },
    options,
  )
}

/** Sets pictures beside or below each other at one scale, with a title above each and a caption above all. */
async function draw(items: { title?: string; picture: Buffer }[], direction: 'across' | 'down', caption?: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ items, across, caption }) => {
        let loaded = await Promise.all(
          items.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, top] = across ? [24, 84] : [12, 0]
        let sum = (list: number[]) => list.reduce((total, each) => total + each + gap, across ? gap : 0)
        let widths = loaded.map(({ image }) => image.width)
        let heights = loaded.map(({ image }) => image.height)
        let canvas = document.createElement('canvas')
        canvas.width = across ? sum(widths) : Math.max(...widths)
        canvas.height = across ? top + Math.max(...heights) + gap : sum(heights)
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        if (caption) context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let [left, down] = [across ? gap : 0, top]
        for (let { title, image } of loaded) {
          if (title) context.fillText(title, left, 68)
          context.drawImage(image, left, down)
          if (across) left += image.width + gap
          else down += image.height + gap
        }
        return canvas.toDataURL(across ? 'image/webp' : 'image/png', 0.9)
      },
      {
        across: direction === 'across',
        caption,
        items: items.map(({ title, picture }) => ({
          title,
          source: `data:image/png;base64,${picture.toString('base64')}`,
        })),
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const menus = Object.keys(menuParts) as Menu[]
const eachLook = (Object.keys(viewports) as Size[]).flatMap((size) => themes.map((theme) => [size, theme] as const))
const jobs = sides
  .flatMap((side) => [
    () => visit(side, 'accordion', 'desktop', 'light', accordionSteps),
    () => visit(side, 'tabs', 'desktop', 'light', tabsSteps),
    () => visit(side, 'tabs', 'desktop', 'light', tabEdges),
    () => visit(side, 'tabs', 'phone', 'light', tabEdges),
    () => visit(side, 'menubar', 'desktop', 'light', menubarSteps),
    ...(['accordion', 'tabs'] as const).map(
      (component) => () =>
        visit(side, component, 'desktop', 'light', (view) => withoutScript(view, component), {
          javaScriptEnabled: false,
        }),
    ),
    ...menus.flatMap((component) => [
      () =>
        visit(side, component, 'desktop', 'light', async (view) => {
          await disabledStep(view, component)
          await submenuStep(view, component)
          await radioStep(view, component, 'click')
          await radioStep(view, component, 'Enter')
        }),
      ...(component === 'context-menu'
        ? []
        : [() => visit(side, component, 'phone', 'light', (view) => radioStep(view, component, 'tap'))]),
    ]),
    () => visit(side, 'context-menu', 'desktop', 'light', contextWays),
    () => visit(side, 'context-menu', 'phone', 'light', contextWays),
    ...eachLook.flatMap(([size, theme]) => [
      () => visit(side, 'accordion', size, theme, (view) => accordionLooks(view, size, theme)),
      () => visit(side, 'tabs', size, theme, (view) => tabsLooks(view, size, theme)),
      ...menus.map(
        (component) => () => visit(side, component, size, theme, (view) => menuLooks(view, component, size, theme)),
      ),
    ]),
    () => readPreference(side, 'Forced colors', { forcedColors: 'active' }),
    () => readPreference(side, 'Reduced motion', { reducedMotion: 'reduce' }),
  ])
  .map((read, number) => [number, read] as const)
const failures: unknown[] = []
// Six pages at a time keep the machine free enough for each to settle, and a page that didn't gets one more try.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let next = jobs.shift(); next; next = jobs.shift()) {
      let [number, read] = next
      let run = () => job.run(number, read)
      await run()
        .catch(run)
        .catch((error: unknown) => failures.push(error))
    }
  }),
)
if (failures.length > 0) {
  await browser.close()
  throw new AggregateError(failures, `${failures.length} pages couldn't be read`)
}

const pictured: Record<Component, [string, string]> = {
  accordion: ['Accordion', 'Borders; Disabled after one Tab from the first question'],
  tabs: ['Tabs', 'lead; Vertical; Disabled after Arrow Right from Home'],
  menubar: ['Menubar', 'File open, the arrows down to its disabled item; its submenu'],
  'dropdown-menu': ['Dropdown Menu', 'open, the arrows down to its disabled item; its submenu'],
  'context-menu': ['Context Menu', 'open, the arrows down to its disabled item; its submenu'],
}
await Promise.all(
  Object.entries(shots).map(async ([name, row]) => {
    let [component, size, theme] = name.split(' ') as [Component, Size, Theme]
    let [title, states] = pictured[component]
    let items = sides.map((side) => ({ title: titles[side], picture: row[side]! }))
    let picture = await draw(items, 'across', `${title}, ${size} ${theme}: ${states}`)
    writeFileSync(join(out, 'pairs', `${component}-${size}-${theme}.webp`), picture)
  }),
)
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref']!, after: values['after-ref']! }
/** The named tables, their rows in the order the pages are read. */
const pick = (notes: Notes, names: string[]) =>
  Object.fromEntries(
    names.map((name) => {
      let table: Table = {}
      for (let { row, side, value } of notes.filter((each) => each.table === name).sort((a, b) => a.job - b.job))
        (table[row] ??= { shadcn: 'not there', before: 'not there', after: 'not there' })[side] = value
      return [name, table]
    }),
  )
const families = ['Accordion', 'Tabs', ...menus.map((component) => menuNames[component])]
const allSteps = pick(steps, families)
const allLooks = pick(looks, [
  ...families.flatMap((name) => eachLook.map(([size, theme]) => `${name}, ${at(size, theme)}`)),
  'Forced colors',
  'Reduced motion',
])
writeFileSync(
  join(out, 'menus.json'),
  `${JSON.stringify({ captured, reference: values.shadcn, builds: refs, steps: allSteps, looks: allLooks }, null, 1)}\n`,
)
const tables = (all: Record<string, Table>, suffix = '') =>
  Object.entries(all).flatMap(([name, table]) => [
    `## ${name}${suffix}`,
    '',
    `| Part or step | ${sides.map((side) => titles[side]).join(' | ')} |`,
    '| --- | --- | --- | --- |',
    ...Object.entries(table).map(([row, cells]) => `| ${row} | ${sides.map((side) => cells[side]).join(' | ')} |`),
    '',
  ])
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Accordion, Tabs and the menus beside shadcn's Nova",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}, build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    ...tables(allSteps, ' steps'),
    ...tables(allLooks),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
