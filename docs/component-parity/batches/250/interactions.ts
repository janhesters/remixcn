// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #250: Context Menu, Dropdown Menu, Menubar and Navigation Menu. The
// shared capture opens and closes triggers inside the component's root, and
// these menus open outside it, so this script drives them itself. It lines
// each opener up 200px below the window's top and opens the menu by pointer: a
// click, or a right click inside a context menu's area. It records where the
// menu shows, how it fades in, and its opened parts' computed styles, rendered
// structure and accessibility tree. Then it moves focus with Arrow Down twice,
// hovers the third enabled item, opens the first submenu under the pointer,
// moves into it with Arrow Right and back with Arrow Left, closes the menu with
// Escape, a second time when the first closed only the submenu, and
// reads where focus went, opens it by key (Enter, or Shift+F10 in a context
// menu's area), presses End and Home, and closes it again with a choice. A
// menubar also moves to the next menu with Arrow Right and under the pointer.
// A navigation menu opens on hover, switches panels under the pointer, closes
// once the pointer leaves, and opens by click and by Enter, with Arrow Down
// into the panel and Escape back to its button. It reaches external sites, so
// no check lane runs it.
//
// Usage: node docs/component-parity/batches/250/interactions.ts
//   [--only context-menu|dropdown-menu|menubar|navigation-menu]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// Runs in light at 1280×800 and 390×844, and screenshots each changed state on
// both sites, side by side as the capture's pairs are, with the open menu in
// the frame. With --out, it writes interactions.json and pairs/ there. With
// --evidence, such as docs/component-parity/evidence, it writes each
// component's steps under the phase's key of <component>/interactions.json and
// its pairs to <component>/interaction-pairs/, or
// <component>/baseline/interaction-pairs/ for the baseline. The pairs and
// main() follow batch #249's script.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const

/** Where each example's preview sits: shadcn's first `.preview` after a heading, RemixCN's by export name. */
interface Target {
  shadcn: { heading?: string }
  remixcn?: string
}

type Family = 'context-menu' | 'dropdown-menu' | 'menubar' | 'navigation-menu'

/** The selectors of a family, by the data-slot names both sites share. */
const slots = (family: Family) => ({
  opener: `[data-slot="${family}-trigger"]`,
  popup:
    family === 'navigation-menu'
      ? '[data-slot="navigation-menu-content"]'
      : `[data-slot="${family}-content"], [data-slot="${family}-sub-content"]`,
  topPopup: family === 'navigation-menu' ? '[data-slot="navigation-menu-content"]' : `[data-slot="${family}-content"]`,
  subPopup: `[data-slot="${family}-sub-content"]`,
  item:
    family === 'navigation-menu'
      ? '[data-slot="navigation-menu-link"]'
      : `[data-slot="${family}-item"], [data-slot="${family}-checkbox-item"], [data-slot="${family}-radio-item"], [data-slot="${family}-sub-trigger"]`,
  subTrigger: `[data-slot="${family}-sub-trigger"]`,
})

/** Items a pointer can reach. */
const enabled = ':not([data-disabled]):not([aria-disabled="true"]):not([disabled])'

const round = (value: number) => Math.round(value * 10) / 10

/** Screenshots the frame around the preview and any open popup, with what it reads then. */
type Shoot = (state: string, reading: string, settle?: number) => Promise<void>

function preview(page: Page, side: Side, target: Target): Promise<Locator> {
  if (side === 'remixcn') {
    return Promise.resolve(page.locator(`[data-docs-example="${target.remixcn}"] [data-docs-preview]`))
  }
  return page
    .evaluate((heading) => {
      for (let old of document.querySelectorAll('[data-parity-preview]')) old.removeAttribute('data-parity-preview')
      let anchor = heading ? document.getElementById(heading) : null
      let found = [...document.querySelectorAll('.preview')].find(
        (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
      found?.setAttribute('data-parity-preview', '')
      return Boolean(found)
    }, target.shadcn.heading)
    .then(() => page.locator('[data-parity-preview]'))
}

/** The preview's box, grown to hold every open popup, inside the window. */
async function around(box: Locator, popup: string) {
  return box.evaluate((element, popup) => {
    let rects = [element.getBoundingClientRect()]
    for (let node of document.querySelectorAll(popup)) {
      let rect = node.getBoundingClientRect()
      if ((node as HTMLElement).checkVisibility() && rect.height > 0) rects.push(rect)
    }
    let left = Math.max(0, Math.min(...rects.map((rect) => rect.left)) - 8)
    let top = Math.max(0, Math.min(...rects.map((rect) => rect.top)) - 8)
    let right = Math.min(innerWidth, Math.max(...rects.map((rect) => rect.right)) + 8)
    let bottom = Math.min(innerHeight, Math.max(...rects.map((rect) => rect.bottom)) + 8)
    return { x: left, y: top, width: Math.max(1, right - left), height: Math.max(1, bottom - top) }
  }, popup)
}

/** What the page shows now: the opener's box, the open popups, focus, the highlighted item and the scroll. */
async function read(page: Page, opener: Locator, family: Family) {
  let control = await opener.boundingBox()
  let state = await page.evaluate((selectors) => {
    let describe = (node: Element | null) => {
      if (!node || node === document.body) return 'body'
      let slot = node.getAttribute('data-slot')
      let name = node.getAttribute('aria-label') ?? (node.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 40)
      return [node.tagName.toLowerCase(), node.getAttribute('role'), slot && `[${slot}]`, name && `"${name}"`]
        .filter(Boolean)
        .join(' ')
    }
    let shown = [...document.querySelectorAll(selectors.popup)].filter(
      (node) => (node as HTMLElement).checkVisibility() && node.getBoundingClientRect().height > 0,
    )
    let popups = shown.map((popup) => {
      let rect = popup.getBoundingClientRect()
      let look = getComputedStyle(popup)
      return {
        slot: popup.getAttribute('data-slot'),
        x: Math.round(rect.left),
        y: Math.round(rect.top),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        side: popup.getAttribute('data-side'),
        align: popup.getAttribute('data-align'),
        direction: look.direction,
        opacity: look.opacity,
        transform: look.transform,
        transition: `${look.transitionProperty} ${look.transitionDuration}`,
        animation: `${look.animationName} ${look.animationDuration}`,
        items: popup.querySelectorAll(selectors.item).length,
      }
    })
    let active = document.activeElement
    let focus = active?.shadowRoot?.activeElement ?? active
    let highlighted = shown
      .flatMap((popup) => [...popup.querySelectorAll('[data-highlighted]')])
      .map((node) => (node.textContent ?? '').replace(/\s+/g, ' ').trim())
    let triggers = [...document.querySelectorAll(selectors.opener)]
      .filter((node) => node.getAttribute('aria-expanded') === 'true' || node.hasAttribute('data-popup-open'))
      .map((node) => (node.textContent ?? '').replace(/\s+/g, ' ').trim())
    return {
      open: popups.length > 0,
      popups,
      expandedTriggers: triggers,
      highlighted,
      focus: describe(focus),
      focusInPopup: Boolean(focus && shown.some((popup) => popup.contains(focus))),
      scrollY: Math.round(scrollY),
    }
  }, slots(family))
  return {
    control: control && { x: round(control.x), y: round(control.y), width: round(control.width) },
    ...state,
  }
}

const moved = (
  before: { control: { x: number; y: number } | null },
  after: { control: { x: number; y: number } | null },
) =>
  before.control && after.control
    ? { x: round(after.control.x - before.control.x), y: round(after.control.y - before.control.y) }
    : null

/** The computed styles that the shared capture compares, read on each opened part. */
const styleProperties = [
  'width',
  'height',
  'min-width',
  'border-radius',
  'padding',
  'gap',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing',
  'text-align',
  'color',
  'background-color',
  'border-top',
  'box-shadow',
  'outline',
  'cursor',
]

/** The opened parts each family shows, by the data-slot names both sites share. */
const openParts = (family: Family): Record<string, string> =>
  family === 'navigation-menu'
    ? {
        content: ':scope',
        link: '[data-slot="navigation-menu-link"]',
        icon: '[data-slot="navigation-menu-link"] svg',
        list: 'ul',
      }
    : {
        popup: ':scope',
        label: `[data-slot="${family}-label"]`,
        item: `[data-slot="${family}-item"]${enabled}:not(:focus):not([data-highlighted])`,
        focusedItem: `[data-slot$="-item"]:focus, [data-slot$="-item"][data-highlighted], [data-slot$="-sub-trigger"]:focus`,
        disabledItem: `[data-slot="${family}-item"][data-disabled], [data-slot="${family}-item"][aria-disabled="true"], [data-slot="${family}-item"][disabled]`,
        destructiveItem: `[data-slot="${family}-item"][data-variant="destructive"]`,
        icon: `[data-slot="${family}-item"] > svg, [data-slot="${family}-checkbox-item"] > svg, [data-slot="${family}-radio-item"] > svg`,
        shortcut: `[data-slot="${family}-shortcut"]`,
        separator: `[data-slot="${family}-separator"]`,
        subTrigger: `[data-slot="${family}-sub-trigger"]`,
        subTriggerIcon: `[data-slot="${family}-sub-trigger"] > svg:last-child`,
        checkboxItem: `[data-slot="${family}-checkbox-item"]`,
        radioItem: `[data-slot="${family}-radio-item"]`,
        indicator: `[data-slot$="-item-indicator"], [data-slot$="-checkbox-item"] [data-slot$="indicator"] svg, [data-slot$="-radio-item"] [data-slot$="indicator"] svg`,
      }

/**
 * The open popup's parts: each part's computed styles, the popup's rendered
 * structure (tags, roles, ARIA, data-slot and state attributes, at most 80
 * lines) and its accessibility tree.
 */
async function readOpen(page: Page, family: Family) {
  let popup = page.locator(slots(family).topPopup).filter({ visible: true }).first()
  if (!(await popup.count())) return null
  let measured = await popup.evaluate(
    (root, { parts, properties }) => {
      let styles: Record<string, Record<string, string> | null> = {}
      for (let [name, selector] of Object.entries(parts)) {
        let node =
          selector === ':scope'
            ? root
            : [...root.querySelectorAll(selector)].find((element) => (element as HTMLElement).checkVisibility())
        if (!node) {
          styles[name] = null
          continue
        }
        let look = getComputedStyle(node)
        let rect = node.getBoundingClientRect()
        styles[name] = Object.fromEntries(
          properties.map((property) => [
            property,
            property === 'width'
              ? `${Math.round(rect.width * 10) / 10}px`
              : property === 'height'
                ? `${Math.round(rect.height * 10) / 10}px`
                : look.getPropertyValue(property),
          ]),
        )
      }
      let kept =
        /^(role|aria-.*|data-slot|data-(highlighted|disabled|checked|unchecked|side|align|open|closed|state|variant|inset|popup-open)|type|tabindex|hidden|disabled|dir|href)$/
      let lines: string[] = []
      let walk = (node: Element, depth: number) => {
        if (lines.length >= 80 || !(node as HTMLElement).checkVisibility?.()) return
        let attributes = [...node.attributes]
          .filter(
            (attribute) =>
              kept.test(attribute.name) &&
              !/^aria-(controls|labelledby|describedby|activedescendant|owns)$/.test(attribute.name),
          )
          .map((attribute) => (attribute.value === '' ? attribute.name : `${attribute.name}=${attribute.value}`))
        let tag = node.tagName.toLowerCase()
        if (tag === 'svg') {
          let box = node.getBoundingClientRect()
          lines.push(`${'  '.repeat(depth)}svg ${Math.round(box.width)}×${Math.round(box.height)}`)
          return
        }
        let text = [...node.childNodes]
          .filter((child) => child.nodeType === Node.TEXT_NODE)
          .map((child) => child.textContent ?? '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 30)
        lines.push(`${'  '.repeat(depth)}${[tag, ...attributes].join(' ')}${text ? ` "${text}"` : ''}`)
        for (let child of node.children) walk(child, depth + 1)
      }
      walk(root, 0)
      return { styles, structure: lines }
    },
    { parts: openParts(family), properties: styleProperties },
  )
  let accessibility = await popup.ariaSnapshot().catch(() => null)
  return { ...measured, accessibility }
}

/** Scrolls the page so the opener's top sits 200px below the window's top, as the shared capture does. */
async function lineUp(page: Page, opener: Locator) {
  await opener.evaluate((element) => scrollBy(0, element.getBoundingClientRect().top - 200))
  await settle(page, 150)
}

async function settle(page: Page, ms = 350) {
  await page.waitForTimeout(ms)
}

/** The first visible popup's enabled items. */
function items(page: Page, family: Family) {
  let { topPopup, item } = slots(family)
  return page
    .locator(topPopup)
    .filter({ visible: true })
    .first()
    .locator(
      item
        .split(', ')
        .map((selector) => `${selector}${enabled}`)
        .join(', '),
    )
    .filter({ visible: true })
}

/** Opens the menu with the pointer: a click on a trigger, or a right click 40px by 30px into a context menu's area. */
async function pointerOpen(page: Page, opener: Locator, family: Family) {
  if (family !== 'context-menu') return opener.click()
  let box = (await opener.boundingBox())!
  await page.mouse.click(box.x + 40, box.y + 30, { button: 'right' })
}

/** Opens, moves through, opens a submenu of, closes and chooses from a dropdown, context menu or menubar menu. */
async function menuSteps(page: Page, side: Side, target: Target, family: Family, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let opener = box.locator(slots(family).opener).filter({ visible: true }).first()
  await lineUp(page, opener)
  let steps: Record<string, unknown> = {}
  let start = await read(page, opener, family)
  steps.start = start

  await pointerOpen(page, opener, family)
  let early = await read(page, opener, family)
  await settle(page)
  let open = await read(page, opener, family)
  steps.pointerOpen = { ...open, openerMoved: moved(start, open), firstFrame: early.popups }
  steps.openParts = await readOpen(page, family)
  await shoot('open', `pointer open: ${open.open ? 'open' : 'closed'}, focus ${open.focus}`)

  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await settle(page, 150)
  let keys = await read(page, opener, family)
  steps.arrowDownTwice = keys
  steps.keyboardParts = await readOpen(page, family)
  await shoot('keyboard', `two Arrow Down: focus ${keys.focus}`)

  let third = items(page, family).nth(2)
  if (await third.count()) {
    await third.hover()
    await settle(page, 250)
    let hover = await read(page, opener, family)
    steps.hoverThirdItem = hover
    await shoot('hover', `hover on the third enabled item: focus ${hover.focus}`)
  }

  let sub = page.locator(slots(family).topPopup).filter({ visible: true }).first().locator(slots(family).subTrigger)
  if (await sub.count()) {
    await sub.first().hover()
    await settle(page, 500)
    let subOpen = await read(page, opener, family)
    steps.hoverSubTrigger = subOpen
    await shoot('submenu', `hover on ${(await sub.first().innerText()).trim()}: ${subOpen.popups.length} menus open`)
    let rtl = (await sub.first().evaluate((node) => getComputedStyle(node).direction)) === 'rtl'
    await page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight')
    await settle(page, 350)
    steps.arrowIntoSubmenu = await read(page, opener, family)
    await page.keyboard.press(rtl ? 'ArrowRight' : 'ArrowLeft')
    await settle(page, 350)
    steps.arrowOutOfSubmenu = await read(page, opener, family)

    // A submenu inside the submenu, such as Invite users > More options: back in by key, then under the pointer.
    await page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight')
    await settle(page, 350)
    let nested = page.locator(slots(family).subPopup).filter({ visible: true }).locator(slots(family).subTrigger)
    if (await nested.count()) {
      let name = (await nested.first().innerText()).trim()
      await nested.first().hover()
      await settle(page, 500)
      let deeper = await read(page, opener, family)
      steps.hoverNestedSubTrigger = { name, ...deeper }
      await shoot('nested', `hover on ${name} inside the submenu: ${deeper.popups.length} menus open`)
      await page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight')
      await settle(page, 350)
      steps.arrowIntoNestedSubmenu = await read(page, opener, family)
      await page.keyboard.press('Escape')
      await settle(page, 350)
      steps.escapeOutOfNestedSubmenu = await read(page, opener, family)
    } else steps.nestedSubmenu = 'not applicable: the submenu holds no submenu'
  } else steps.submenu = 'not applicable: this example has no submenu'

  if (family === 'menubar') {
    // Start from a closed menubar, with the pointer away from any submenu, so the click opens File.
    await page.mouse.move(0, 0)
    for (let presses = 0; presses < 3 && (await read(page, opener, family)).open; presses++) {
      await page.keyboard.press('Escape')
      await settle(page, 250)
    }
    await pointerOpen(page, opener, family)
    await settle(page)
    await page.keyboard.press('ArrowRight')
    await settle(page)
    steps.arrowRightToNextMenu = await read(page, opener, family)
    let next = box.locator(slots(family).opener).filter({ visible: true }).nth(2)
    if (await next.count()) {
      await next.hover()
      await settle(page)
      steps.hoverThirdTrigger = await read(page, opener, family)
      await shoot('switched', `hover on the third button while a menu is open`)
    }
  }

  await page.keyboard.press('Escape')
  await settle(page)
  let closed = await read(page, opener, family)
  if (closed.open) {
    steps.escapeClosedOnlyTheSubmenu = closed
    for (let presses = 0; presses < 3 && closed.open; presses++) {
      await page.keyboard.press('Escape')
      await settle(page)
      closed = await read(page, opener, family)
    }
  }
  steps.escape = { ...closed, openerMoved: moved(start, closed) }

  await page.mouse.move(0, 0)
  await settle(page, 400)
  if (family === 'context-menu') {
    let focusable = await opener.evaluate((node: HTMLElement) => {
      node.focus()
      return document.activeElement === node
    })
    if (focusable) {
      await page.keyboard.press('Shift+F10')
      await settle(page)
      steps.keyOpen = { key: 'Shift+F10', ...(await read(page, opener, family)) }
    } else steps.keyOpen = { key: 'Shift+F10', notApplicable: 'the area takes no focus, so no key reaches it' }
  } else {
    await opener.focus()
    await page.keyboard.press('Enter')
    await settle(page)
    steps.keyOpen = { key: 'Enter', ...(await read(page, opener, family)) }
  }
  if ((steps.keyOpen as { open?: boolean }).open) {
    await page.keyboard.press('End')
    await settle(page, 200)
    let end = await read(page, opener, family)
    steps.end = end
    await shoot('end', `End: focus ${end.focus}`)
    await page.keyboard.press('Home')
    await settle(page, 200)
    steps.home = await read(page, opener, family)
    await page.keyboard.press('Escape')
    await settle(page)
    steps.escapeAfterKeys = await read(page, opener, family)
  }

  // A radio that isn't checked yet, so the choice changes the group's value.
  await pointerOpen(page, opener, family)
  await settle(page)
  let checkedRadios = () =>
    page.evaluate((popup) => {
      let shown = [...document.querySelectorAll(popup)].filter((node) => (node as HTMLElement).checkVisibility())
      return shown.flatMap((node) =>
        [...node.querySelectorAll('[role="menuitemradio"][aria-checked="true"]')].map((radio) =>
          (radio.textContent ?? '').replace(/\s+/g, ' ').trim(),
        ),
      )
    }, slots(family).popup)
  let radio = page
    .locator(slots(family).topPopup)
    .filter({ visible: true })
    .first()
    .locator(`[role="menuitemradio"][aria-checked="false"]${enabled}`)
    .filter({ visible: true })
    .first()
  if (await radio.count()) {
    let chosen = (await radio.innerText()).replace(/\s+/g, ' ').trim()
    let before = await checkedRadios()
    await radio.click()
    await settle(page)
    let after = await read(page, opener, family)
    steps.chooseRadio = { chosen, checkedBefore: before, checkedAfter: await checkedRadios(), ...after }
    await page.mouse.move(0, 0)
    await shoot(
      'radio',
      `chose ${chosen}: ${after.open ? 'still open' : 'closed'}, checked ${(steps.chooseRadio as { checkedAfter: string[] }).checkedAfter.join(', ')}`,
    )
  } else steps.chooseRadio = 'not applicable: the menu has no radio left to choose'
  for (let presses = 0; presses < 3 && (await read(page, opener, family)).open; presses++) {
    await page.keyboard.press('Escape')
    await settle(page, 250)
  }
  await page.mouse.move(0, 0)
  await settle(page, 400)

  await pointerOpen(page, opener, family)
  await settle(page)
  let choice = items(page, family).first()
  if (await choice.count()) {
    let chosen = (await choice.innerText()).replace(/\s+/g, ' ').trim()
    let role = await choice.getAttribute('role')
    await choice.click()
    await settle(page)
    let after = await read(page, opener, family)
    steps.choose = { chosen, role, ...after, openerMoved: moved(start, after) }
    await page.mouse.move(0, 0)
    await shoot('chosen', `chose ${chosen}: ${after.open ? 'still open' : 'closed'}, focus ${after.focus}`)
  }
  return steps
}

/** Hovers, switches, leaves, clicks and keys through a navigation menu's buttons and panels. */
async function navigationSteps(page: Page, side: Side, target: Target, family: Family, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let triggers = box.locator(slots(family).opener).filter({ visible: true })
  let opener = triggers.first()
  await lineUp(page, opener)
  let steps: Record<string, unknown> = {}
  let start = await read(page, opener, family)
  steps.start = start
  steps.visibleTriggers = await triggers.allInnerTexts()

  await opener.hover()
  let early = await read(page, opener, family)
  await settle(page, 600)
  let open = await read(page, opener, family)
  steps.hoverOpen = { ...open, openerMoved: moved(start, open), firstFrame: early.popups }
  steps.openParts = await readOpen(page, family)
  await shoot(
    'open',
    `hover: ${open.open ? 'open' : 'closed'}, ${open.expandedTriggers.join(', ') || 'no button expanded'}`,
  )

  if ((await triggers.count()) > 1) {
    await triggers.nth(1).hover()
    await settle(page, 600)
    let switched = await read(page, opener, family)
    steps.hoverSecondTrigger = switched
    await shoot('switched', `hover on the second button: ${switched.expandedTriggers.join(', ') || 'none'} expanded`)
  }
  await page.mouse.move(0, 0)
  await settle(page, 900)
  steps.pointerLeft = await read(page, opener, family)

  await opener.click()
  await settle(page, 600)
  steps.click = await read(page, opener, family)
  await page.keyboard.press('Escape')
  await settle(page)
  steps.escape = await read(page, opener, family)

  // The pointer leaves the trigger first, and its close-on-leave delay runs out before the keys.
  await page.mouse.move(0, 0)
  await settle(page, 900)
  await opener.focus()
  await page.keyboard.press('Enter')
  await settle(page, 600)
  let keyOpen = await read(page, opener, family)
  steps.keyOpen = { key: 'Enter', ...keyOpen }
  await page.keyboard.press('ArrowDown')
  await settle(page, 200)
  let down = await read(page, opener, family)
  steps.arrowDown = down
  await shoot('keyboard', `Enter, then Arrow Down: focus ${down.focus}`)
  await page.keyboard.press('Escape')
  await settle(page)
  steps.escapeAfterKeys = await read(page, opener, family)
  await opener.focus()
  await page.keyboard.press('ArrowRight')
  await settle(page, 200)
  steps.arrowRightOnList = await read(page, opener, family)
  return steps
}

const reference = (heading?: string) => ({ heading })

const plan: {
  component: Family
  paths: Record<Side, string>
  runs: { example: string; target: Target; run: typeof menuSteps }[]
}[] = [
  {
    component: 'context-menu',
    paths: { shadcn: '/docs/components/base/context-menu', remixcn: '/docs/components/context-menu/' },
    runs: [
      ['lead', undefined, 'ContextMenuDemo'],
      ['basic', 'basic', 'ContextMenuBasic'],
      ['submenu', 'submenu', 'ContextMenuSubmenu'],
      ['shortcuts', 'shortcuts', 'ContextMenuShortcuts'],
      ['groups', 'groups', 'ContextMenuGroups'],
      ['icons', 'icons', 'ContextMenuIcons'],
      ['checkboxes', 'checkboxes', 'ContextMenuCheckboxes'],
      ['radio', 'radio', 'ContextMenuRadio'],
      ['destructive', 'destructive', 'ContextMenuDestructive'],
      ['sides', 'sides', 'ContextMenuSides'],
      ['rtl', 'rtl', 'ContextMenuRtl'],
    ].map(([example, heading, remixcn]) => ({
      example: example!,
      target: { shadcn: reference(heading), remixcn },
      run: menuSteps,
    })),
  },
  {
    component: 'dropdown-menu',
    paths: { shadcn: '/docs/components/base/dropdown-menu', remixcn: '/docs/components/dropdown-menu/' },
    runs: [
      ['lead', undefined, 'DropdownMenuDemo'],
      ['basic', 'basic', 'DropdownMenuBasic'],
      ['submenu', 'submenu', 'DropdownMenuSubmenu'],
      ['shortcuts', 'shortcuts', 'DropdownMenuShortcuts'],
      ['icons', 'icons', 'DropdownMenuIcons'],
      ['checkboxes', 'checkboxes', 'DropdownMenuCheckboxes'],
      ['checkboxes-icons', 'checkboxes-icons', 'DropdownMenuCheckboxesIcons'],
      ['radio-group', 'radio-group', 'DropdownMenuRadioGroupDemo'],
      ['radio-icons', 'radio-icons', 'DropdownMenuRadioIcons'],
      ['destructive', 'destructive', 'DropdownMenuDestructive'],
      ['avatar', 'avatar', 'DropdownMenuAvatar'],
      ['complex', 'complex', 'DropdownMenuComplex'],
      ['rtl', 'rtl', 'DropdownMenuRtl'],
    ].map(([example, heading, remixcn]) => ({
      example: example!,
      target: { shadcn: reference(heading), remixcn },
      run: menuSteps,
    })),
  },
  {
    component: 'menubar',
    paths: { shadcn: '/docs/components/base/menubar', remixcn: '/docs/components/menubar/' },
    runs: [
      ['lead', undefined, 'MenubarDemo'],
      ['checkbox', 'checkbox', 'MenubarCheckbox'],
      ['radio', 'radio', 'MenubarRadio'],
      ['submenu', 'submenu', 'MenubarSubmenu'],
      ['with-icons', 'with-icons', 'MenubarWithIcons'],
      ['rtl', 'rtl', 'MenubarRtl'],
    ].map(([example, heading, remixcn]) => ({
      example: example!,
      target: { shadcn: reference(heading), remixcn },
      run: menuSteps,
    })),
  },
  {
    component: 'navigation-menu',
    paths: { shadcn: '/docs/components/base/navigation-menu', remixcn: '/docs/components/navigation-menu/' },
    runs: [
      ['lead', undefined, 'NavigationMenuDemo'],
      ['rtl', 'rtl', 'NavigationMenuRtl'],
    ].map(([example, heading, remixcn]) => ({
      example: example!,
      target: { shadcn: reference(heading), remixcn },
      run: navigationSteps,
    })),
  },
]

/** Before the fix, RemixCN's examples had other names: these stand in for the reference's, and the rest have none. */
const baselineNames: Record<string, string> = {
  ContextMenuDemo: 'ContextMenuBasic',
  ContextMenuBasic: 'ContextMenuBasic',
  ContextMenuGroups: 'ContextMenuWithGroups',
  ContextMenuIcons: 'ContextMenuWithIcons',
  ContextMenuSides: 'ContextMenuSides',
  DropdownMenuDemo: 'DropdownMenuThemePicker',
  MenubarDemo: 'MenubarBasic',
  NavigationMenuDemo: 'NavigationMenuBasic',
}

/** Puts two screenshots side by side under a caption, as WebP, as the capture's pairs are. */
async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, { png: Buffer; reading: string }>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.png.toString('base64')}` : null]),
  )
  let readings = Object.fromEntries(sides.map((side) => [side, shots[side]?.reading ?? 'no counterpart']))
  let data = await page.evaluate(
    async ({ caption, images, readings }) => {
      let load = (source: string | null) =>
        source
          ? new Promise<HTMLImageElement>((done) => {
              let image = new Image()
              image.onload = () => done(image)
              image.src = source
            })
          : null
      let [left, right] = await Promise.all([load(images.shadcn), load(images.remixcn)])
      let gap = 16
      let head = 70
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let height = Math.max(left?.height ?? 120, right?.height ?? 120)
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + height
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42, width(left) - 8)
      context.fillText('RemixCN', width(left) + gap + 4, 42, width(right) - 8)
      context.fillStyle = '#444444'
      context.font = '12px sans-serif'
      context.fillText(readings.shadcn, 4, 60, width(left) - 8)
      context.fillText(readings.remixcn, width(left) + gap + 4, 60, width(right) - 8)
      let draw = (image: HTMLImageElement | null, x: number) => {
        if (image) return context.drawImage(image, x, head)
        context.strokeStyle = '#999999'
        context.strokeRect(x + 0.5, head + 0.5, 319, 119)
        context.fillText('No counterpart', x + 12, head + 64)
      }
      draw(left, 0)
      draw(right, width(left) + gap)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images, readings },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

async function main() {
  let { values } = parseArgs({
    options: {
      out: { type: 'string' },
      evidence: { type: 'string' },
      phase: { type: 'string', default: 'fix' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      only: { type: 'string' },
    },
  })
  if (values.phase !== 'baseline' && values.phase !== 'fix') throw new Error('--phase is baseline or fix')
  let baseline = values.phase === 'baseline'
  let evidence = values.evidence ? resolve(values.evidence) : null
  let out = resolve(values.out ?? join(tmpdir(), 'parity', '250'))
  let origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless`,
    theme: 'light',
    reducedMotion: 'no-preference',
    origins,
    remixcnBuild: values.ref ?? 'the deployed site',
  }
  let results: Record<string, unknown> = { inputs }
  let chosen = values.only ? plan.filter(({ component }) => component === values.only) : plan
  for (let { component, paths, runs } of chosen) {
    let byComponent: Record<string, unknown> = {}
    let shots: Record<string, Partial<Record<Side, { png: Buffer; reading: string }>>> = {}
    for (let viewport of viewports) {
      for (let side of sides) {
        let context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          colorScheme: 'light',
          reducedMotion: 'no-preference',
          deviceScaleFactor: 1,
        })
        let page = await context.newPage()
        let url = new URL(paths[side], origins[side]).href
        for (let { example, target: planned, run } of runs) {
          let target = baseline ? { ...planned, remixcn: planned.remixcn && baselineNames[planned.remixcn] } : planned
          await page.goto(url, { waitUntil: 'networkidle' })
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          let key = `${example} · ${viewport.name}`
          let entry = (byComponent[key] ??= {}) as Record<string, unknown>
          let box = await preview(page, side, target)
          let shoot: Shoot = async (state, reading, wait = 300) => {
            // Both sites animate their menus in within 0.15s: let it end.
            await page.waitForTimeout(wait)
            let png = await page.screenshot({ clip: await around(box, slots(component).popup) })
            ;(shots[`${example}-${viewport.name}-${state}`] ??= {})[side] = { png, reading }
          }
          let found =
            side === 'remixcn'
              ? target.remixcn && (await page.locator(`[data-docs-example="${target.remixcn}"]`).count())
              : 1
          try {
            entry[side] = found
              ? {
                  example: side === 'remixcn' ? target.remixcn : example,
                  ...(await run(page, side, target, component, shoot)),
                }
              : { missing: target.remixcn ? `${target.remixcn} isn't on the page` : 'no counterpart' }
          } catch (error) {
            entry[side] = { error: String(error).split('\n')[0] }
          }
        }
        await context.close()
      }
    }
    let folder = evidence
      ? join(evidence, component, baseline ? 'baseline' : '', 'interaction-pairs')
      : join(out, 'pairs', component)
    rmSync(folder, { recursive: true, force: true })
    mkdirSync(folder, { recursive: true })
    let files: string[] = []
    for (let [name, sides] of Object.entries(shots)) {
      let file = join(folder, `${name}.webp`)
      writeFileSync(file, await pair(browser, `${component} · ${name}`, sides))
      files.push(relative(evidence ? join(evidence, component) : out, file))
    }
    results[component] = byComponent
    if (evidence) {
      let path = join(evidence, component, 'interactions.json')
      let record = existsSync(path)
        ? JSON.parse(readFileSync(path, 'utf8'))
        : { component, script: 'docs/component-parity/batches/250/interactions.ts' }
      record[values.phase!] = { inputs, steps: byComponent, pairs: files }
      writeFileSync(path, `${JSON.stringify(record, null, 1)}\n`)
      process.stdout.write(`Wrote ${path} and ${files.length} pairs\n`)
    }
    process.stdout.write(`${component} done\n`)
  }
  await browser.close()
  if (!evidence) {
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'interactions.json'), `${JSON.stringify(results, null, 1)}\n`)
    process.stdout.write(`Wrote ${join(out, 'interactions.json')}\n`)
  }
}

await main()
