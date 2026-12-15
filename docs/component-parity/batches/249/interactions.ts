// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #249: Combobox, Command, Select and Native Select. The shared capture
// opens and closes triggers inside the component's root, and these popups open
// outside it, so this script drives them itself. It lines each opener up 200px
// below the window's top, opens the popup by pointer and by key, moves the
// highlight with the keys and the pointer, reaches the list's end, closes it
// with Escape and with a choice, and reads where focus goes back to, whether the
// popup stays open, whether the trigger or the page moved, and how the popup
// animates. While it's open, it records the opened parts' computed styles, the
// popup's rendered structure and its accessibility tree. Native Select's list
// is the browser's, so it reads the closed select: focus, then Arrow Down and
// Up, with the value and focus after each. It reaches external sites, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/249/interactions.ts [--only combobox|command|select|native-select]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// Runs in light at 1280×800 and 390×844, and screenshots each changed state on
// both sites, side by side as the capture's pairs are, with the open popup in
// the frame. With --out, it writes interactions.json and pairs/ there. With
// --evidence, such as docs/component-parity/evidence, it writes each
// component's steps under the phase's key of <component>/interactions.json and
// its pairs to <component>/interaction-pairs/, or
// <component>/baseline/interaction-pairs/ for the baseline. The pairs and
// main() follow batch #246's script.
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
  remixcn: string
}

/** How to find a family's opener, popup and items. Both sites use the same data-slot names. */
interface Kind {
  /** What opens the popup, from inside the preview: the first visible match. */
  opener: string
  /** The popup, anywhere in the document, since both sites render it outside the root. */
  popup: string
  item: string
  highlighted: string
  /** The key that opens the popup from the focused opener. */
  openKey: string
}

const kinds = {
  select: {
    opener: '[data-slot="select-trigger"]',
    popup: '[data-slot="select-content"]',
    item: '[data-slot="select-item"]',
    highlighted: '[data-slot="select-item"][data-highlighted]',
    openKey: 'ArrowDown',
  },
  combobox: {
    opener: 'input[role="combobox"]',
    popup: '[data-slot="combobox-content"]',
    item: '[data-slot="combobox-item"]',
    highlighted: '[data-slot="combobox-item"][data-highlighted]',
    openKey: 'ArrowDown',
  },
  comboboxPopup: {
    opener: '[data-slot="combobox-trigger"]',
    popup: '[data-slot="combobox-content"]',
    item: '[data-slot="combobox-item"]',
    highlighted: '[data-slot="combobox-item"][data-highlighted]',
    openKey: 'Enter',
  },
  commandDialog: {
    opener: 'button',
    popup: '[role="dialog"]:has([data-slot="command"]), dialog:has([data-slot="command"])',
    item: '[data-slot="command-item"]',
    highlighted: '[data-slot="command-item"][data-selected]:not([data-selected="false"])',
    openKey: 'Enter',
  },
  nativeSelect: {
    opener: '[data-slot="native-select"]',
    popup: '[data-parity-no-popup]',
    item: 'option',
    highlighted: 'option:checked',
    openKey: 'ArrowDown',
  },
  commandInline: {
    opener: '[data-slot="command-input"]',
    popup: '[data-slot="command"]',
    item: '[data-slot="command-item"]',
    highlighted: '[data-slot="command-item"][data-selected]:not([data-selected="false"])',
    openKey: 'ArrowDown',
  },
} satisfies Record<string, Kind>

type KindName = keyof typeof kinds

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

/** Items a pointer can reach: cmdk writes `data-disabled="false"` on enabled items, Base UI and RemixCN write it only on disabled ones. */
const enabled = ':not([data-disabled]:not([data-disabled="false"])):not([aria-disabled="true"])'

const round = (value: number) => Math.round(value * 10) / 10

/** Screenshots the frame around the preview and any open popup, with what it reads then. */
type Shoot = (state: string, preview: Locator, reading: string, settle?: number) => Promise<void>

/** The preview's box, grown to hold the open popup, inside the window. */
async function around(page: Page, box: Locator, kind: Kind) {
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
    return { x: left, y: top, width: right - left, height: bottom - top }
  }, kind.popup)
}

/** What the page shows now: the opener's box, the popup, its highlight, its motion, focus and scroll. */
async function read(page: Page, opener: Locator, kind: Kind) {
  let control = await opener.boundingBox()
  let state = await page.evaluate((kind) => {
    let describe = (node: Element | null) => {
      if (!node || node === document.body) return 'body'
      let slot = node.getAttribute('data-slot')
      let name = node.getAttribute('aria-label') ?? (node.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 40)
      return [node.tagName.toLowerCase(), node.getAttribute('role'), slot && `[${slot}]`, name && `"${name}"`]
        .filter(Boolean)
        .join(' ')
    }
    let popup = [...document.querySelectorAll(kind.popup)].find(
      (node) => (node as HTMLElement).checkVisibility() && node.getBoundingClientRect().height > 0,
    )
    let rect = popup?.getBoundingClientRect()
    let look = popup ? getComputedStyle(popup) : null
    let highlighted = popup?.querySelector(kind.highlighted) ?? null
    let list = highlighted?.closest('[role="listbox"], [data-slot$="-list"], [data-slot="select-content"]') ?? null
    let shown = (node: Element | null, frame: Element | null) => {
      if (!node || !frame) return null
      let inner = node.getBoundingClientRect()
      let outer = frame.getBoundingClientRect()
      return inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1
    }
    let active = document.activeElement
    let focus = active?.shadowRoot?.activeElement ?? active
    return {
      open: Boolean(popup),
      popup: rect
        ? {
            x: Math.round(rect.left),
            y: Math.round(rect.top),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            side: popup!.getAttribute('data-side'),
            opacity: look!.opacity,
            transition: `${look!.transitionProperty} ${look!.transitionDuration}`,
            animation: `${look!.animationName} ${look!.animationDuration}`,
            items: popup!.querySelectorAll(kind.item).length,
          }
        : null,
      highlighted: highlighted ? (highlighted.textContent ?? '').replace(/\s+/g, ' ').trim() : null,
      highlightedInView: shown(highlighted, list),
      listScrollTop: list ? Math.round(list.scrollTop) : null,
      focus: describe(focus),
      scrollY: Math.round(scrollY),
    }
  }, kind)
  return { control: control && { x: round(control.x), y: round(control.y), width: round(control.width) }, ...state }
}

/** How far the opener moved between two readings, in px. */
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
  'border-radius',
  'padding',
  'gap',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'text-align',
  'color',
  'background-color',
  'border-top',
  'border-bottom',
  'box-shadow',
  'outline',
  'cursor',
]

/** The opened parts each family shows, by the data-slot names both sites share. */
const openParts: Record<string, string> = {
  popup: ':scope',
  list: '[data-slot$="-list"], [role="listbox"]',
  input:
    'input[data-slot="combobox-input"], [data-slot="combobox-input"] input, [data-slot="input-group-control"], [data-slot="command-input"]',
  label: '[data-slot$="-label"], [data-slot="command-group-heading"], [cmdk-group-heading]',
  item: `[data-slot$="-item"]${enabled}:not([data-highlighted]):not([data-slot="command-item"][data-selected]:not([data-selected="false"])):not([aria-selected="true"])`,
  highlightedItem:
    '[data-slot$="-item"][data-highlighted], [data-slot="command-item"][data-selected]:not([data-selected="false"])',
  disabledItem:
    '[data-slot$="-item"][data-disabled]:not([data-disabled="false"]), [data-slot$="-item"][aria-disabled="true"]',
  indicator: '[data-slot$="-item-indicator"]',
  separator: '[data-slot$="-separator"]',
  shortcut: '[data-slot="command-shortcut"]',
  empty: '[data-slot$="-empty"]',
}

/**
 * The open popup's parts: each part's computed styles, the popup's rendered
 * structure (tags, roles, ARIA, data-slot and state attributes, at most 60
 * lines) and its accessibility tree.
 */
async function readOpen(page: Page, kind: Kind) {
  let popup = page.locator(kind.popup).filter({ visible: true }).first()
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
        /^(role|aria-.*|data-slot|data-(highlighted|selected|disabled|checked|side|align|open|closed|state|value)|type|tabindex|hidden|disabled)$/
      let lines: string[] = []
      let walk = (node: Element, depth: number) => {
        if (lines.length >= 60 || !(node as HTMLElement).checkVisibility?.()) return
        let attributes = [...node.attributes]
          .filter(
            (attribute) =>
              kept.test(attribute.name) &&
              !/^aria-(controls|labelledby|describedby|activedescendant|owns)$/.test(attribute.name),
          )
          .map((attribute) => (attribute.value === '' ? attribute.name : `${attribute.name}=${attribute.value}`))
        let tag = node.tagName.toLowerCase()
        if (tag === 'svg') {
          lines.push(`${'  '.repeat(depth)}svg`)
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
    { parts: openParts, properties: styleProperties },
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

/** Opens by pointer and by key, moves the highlight, reaches the end, and closes by Escape and by a choice. */
async function popupSteps(page: Page, side: Side, target: Target, kind: Kind, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let opener = box.locator(kind.opener).filter({ visible: true }).first()
  await lineUp(page, opener)
  let steps: Record<string, unknown> = {}
  let start = await read(page, opener, kind)
  steps.start = start

  await opener.click()
  let early = await read(page, opener, kind)
  await settle(page)
  let open = await read(page, opener, kind)
  steps.pointerOpen = { ...open, openerMoved: moved(start, open), firstFrame: early.popup }
  steps.openParts = await readOpen(page, kind)
  await shoot('open', box, `pointer open: ${open.open ? 'open' : 'closed'}, highlight ${open.highlighted ?? 'none'}`)

  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await settle(page, 150)
  let keys = await read(page, opener, kind)
  steps.arrowDownTwice = keys
  steps.keyboardParts = await readOpen(page, kind)
  await shoot('keyboard', box, `two Arrow Down: ${keys.highlighted ?? 'no highlight'}`)

  let third = page
    .locator(kind.popup)
    .filter({ visible: true })
    .locator(`${kind.item}${enabled}`)
    .filter({ visible: true })
    .nth(2)
  if (await third.count()) {
    await third.hover()
    await settle(page, 200)
    let hover = await read(page, opener, kind)
    steps.hoverThirdItem = hover
    await shoot('hover', box, `hover on the third enabled item: ${hover.highlighted ?? 'no highlight'}`)
  }

  await page.keyboard.press('Escape')
  await settle(page)
  let closed = await read(page, opener, kind)
  steps.escape = { ...closed, openerMoved: moved(start, closed) }

  await page.mouse.move(0, 0)
  await opener.focus()
  await page.keyboard.press(kind.openKey)
  await settle(page)
  steps.keyOpen = { key: kind.openKey, ...(await read(page, opener, kind)) }
  await page.keyboard.press('End')
  await settle(page, 200)
  let end = await read(page, opener, kind)
  steps.end = end
  await shoot('end', box, `End: ${end.highlighted ?? 'no highlight'}, list scrolled ${end.listScrollTop ?? 0}px`)
  await page.keyboard.press('Home')
  await settle(page, 200)
  steps.home = await read(page, opener, kind)
  await page.keyboard.press('Escape')
  await settle(page)
  steps.escapeAfterKeys = await read(page, opener, kind)

  await opener.click()
  await settle(page)
  let second = page
    .locator(kind.popup)
    .filter({ visible: true })
    .locator(`${kind.item}${enabled}`)
    .filter({ visible: true })
    .nth(1)
  if (await second.count()) {
    let chosen = (await second.innerText()).replace(/\s+/g, ' ').trim()
    await second.click()
    await settle(page)
    let after = await read(page, opener, kind)
    let shows = await opener.evaluate((element) =>
      element instanceof HTMLInputElement ? element.value : (element.textContent ?? '').replace(/\s+/g, ' ').trim(),
    )
    steps.choose = { chosen, shows, ...after, openerMoved: moved(start, after) }
    await page.mouse.move(0, 0)
    await shoot('chosen', box, `chose ${chosen}: ${after.open ? 'still open' : 'closed'}, shows ${shows}`)
  }
  return steps
}

/** An inline Command: the keys move the highlight, typing filters, the pointer highlights. */
async function inlineSteps(page: Page, side: Side, target: Target, kind: Kind, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let input = box.locator(kind.opener).first()
  let steps: Record<string, unknown> = {}
  steps.start = await read(page, input, kind)
  await input.click()
  steps.focused = await read(page, input, kind)
  steps.openParts = await readOpen(page, kind)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await settle(page, 150)
  steps.arrowDownTwice = await read(page, input, kind)
  await shoot(
    'keyboard',
    box,
    `two Arrow Down: ${(steps.arrowDownTwice as { highlighted: string | null }).highlighted}`,
  )
  await page.keyboard.press('End')
  steps.end = await read(page, input, kind)
  await page.keyboard.press('Home')
  steps.home = await read(page, input, kind)
  let third = box.locator(`${kind.item}${enabled}`).filter({ visible: true }).nth(2)
  await third.hover()
  await settle(page, 200)
  steps.hoverThirdItem = await read(page, input, kind)
  await shoot(
    'hover',
    box,
    `hover on the third enabled item: ${(steps.hoverThirdItem as { highlighted: string | null }).highlighted}`,
  )
  await page.mouse.move(0, 0)
  await input.focus()
  await page.keyboard.type('cal')
  await settle(page, 200)
  let filtered = await read(page, input, kind)
  steps.typeCal = { ...filtered, shownItems: await box.locator(kind.item).filter({ visible: true }).allInnerTexts() }
  await shoot('filtered', box, `typed "cal": ${filtered.highlighted ?? 'no highlight'}`)
  return steps
}

/**
 * A Native Select: the browser draws its open list outside the page, so this
 * reads the closed control. Focus moves to the select, Arrow Down changes its
 * value in place, and the value, the shown option and focus are read after each.
 */
async function nativeSteps(page: Page, side: Side, target: Target, kind: Kind, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let select = box.locator(kind.opener).first()
  await lineUp(page, select)
  let state = () =>
    select.evaluate((element: HTMLSelectElement) => ({
      value: element.value,
      shown: element.selectedOptions[0]?.textContent?.trim() ?? null,
      focused: element === document.activeElement,
      disabled: element.disabled,
    }))
  let steps: Record<string, unknown> = { start: await state() }
  if ((steps.start as { disabled: boolean }).disabled) return steps
  await select.focus()
  steps.focused = await state()
  await page.keyboard.press('ArrowDown')
  await settle(page, 150)
  let down = await state()
  steps.arrowDown = down
  await shoot('arrow-down', box, `Arrow Down: ${down.shown}, focus ${down.focused ? 'kept' : 'lost'}`)
  await page.keyboard.press('ArrowDown')
  await settle(page, 150)
  steps.arrowDownTwice = await state()
  await page.keyboard.press('ArrowUp')
  await settle(page, 150)
  steps.arrowUp = await state()
  return steps
}

const plan: {
  component: string
  paths: Record<Side, string>
  runs: { example: string; target: Target; kind: KindName; run: typeof popupSteps }[]
}[] = [
  {
    component: 'select',
    paths: { shadcn: '/docs/components/base/select', remixcn: '/docs/components/select/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'SelectBasic' }, kind: 'select', run: popupSteps },
      {
        example: 'align-item',
        target: { shadcn: { heading: 'align-item-with-trigger' }, remixcn: 'SelectItemAligned' },
        kind: 'select',
        run: popupSteps,
      },
      {
        example: 'groups',
        target: { shadcn: { heading: 'groups' }, remixcn: 'SelectWithGroups' },
        kind: 'select',
        run: popupSteps,
      },
      {
        example: 'scrollable',
        target: { shadcn: { heading: 'scrollable' }, remixcn: 'SelectLargeList' },
        kind: 'select',
        run: popupSteps,
      },
      { example: 'rtl', target: { shadcn: { heading: 'rtl' }, remixcn: 'SelectRtl' }, kind: 'select', run: popupSteps },
    ],
  },
  {
    component: 'combobox',
    paths: { shadcn: '/docs/components/base/combobox', remixcn: '/docs/components/combobox/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'ComboboxBasic' }, kind: 'combobox', run: popupSteps },
      {
        example: 'multiple',
        target: { shadcn: { heading: 'multiple' }, remixcn: 'ComboboxMultiple' },
        kind: 'combobox',
        run: popupSteps,
      },
      {
        example: 'groups',
        target: { shadcn: { heading: 'groups' }, remixcn: 'ComboboxWithGroups' },
        kind: 'combobox',
        run: popupSteps,
      },
      {
        example: 'custom-items',
        target: { shadcn: { heading: 'custom-items-1' }, remixcn: 'ComboboxWithCustomItems' },
        kind: 'combobox',
        run: popupSteps,
      },
      {
        example: 'popup',
        target: { shadcn: { heading: 'popup' }, remixcn: 'ComboboxInPopup' },
        kind: 'comboboxPopup',
        run: popupSteps,
      },
      {
        example: 'input-group',
        target: { shadcn: { heading: 'input-group' }, remixcn: 'ComboboxInputAddon' },
        kind: 'combobox',
        run: popupSteps,
      },
      {
        example: 'rtl',
        target: { shadcn: { heading: 'rtl' }, remixcn: 'ComboboxRtl' },
        kind: 'combobox',
        run: popupSteps,
      },
    ],
  },
  {
    component: 'command',
    paths: { shadcn: '/docs/components/base/command', remixcn: '/docs/components/command/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'CommandInline' }, kind: 'commandInline', run: inlineSteps },
      {
        example: 'basic',
        target: { shadcn: { heading: 'basic' }, remixcn: 'CommandBasic' },
        kind: 'commandDialog',
        run: popupSteps,
      },
      {
        example: 'shortcuts',
        target: { shadcn: { heading: 'shortcuts' }, remixcn: 'CommandWithShortcuts' },
        kind: 'commandDialog',
        run: popupSteps,
      },
      {
        example: 'groups',
        target: { shadcn: { heading: 'groups' }, remixcn: 'CommandWithGroups' },
        kind: 'commandDialog',
        run: popupSteps,
      },
      {
        example: 'scrollable',
        target: { shadcn: { heading: 'scrollable' }, remixcn: 'CommandManyItems' },
        kind: 'commandDialog',
        run: popupSteps,
      },
    ],
  },
  {
    component: 'native-select',
    paths: { shadcn: '/docs/components/base/native-select', remixcn: '/docs/components/native-select/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'NativeSelectBasic' }, kind: 'nativeSelect', run: nativeSteps },
      {
        example: 'groups',
        target: { shadcn: { heading: 'groups' }, remixcn: 'NativeSelectWithGroups' },
        kind: 'nativeSelect',
        run: nativeSteps,
      },
      {
        example: 'disabled',
        target: { shadcn: { heading: 'disabled' }, remixcn: 'NativeSelectDisabled' },
        kind: 'nativeSelect',
        run: nativeSteps,
      },
      {
        example: 'invalid',
        target: { shadcn: { heading: 'invalid' }, remixcn: 'NativeSelectInvalid' },
        kind: 'nativeSelect',
        run: nativeSteps,
      },
      {
        example: 'rtl',
        target: { shadcn: { heading: 'rtl' }, remixcn: 'NativeSelectRtl' },
        kind: 'nativeSelect',
        run: nativeSteps,
      },
    ],
  },
]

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
  let evidence = values.evidence ? resolve(values.evidence) : null
  let out = resolve(values.out ?? join(tmpdir(), 'parity', '249'))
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
          deviceScaleFactor: 1,
        })
        let page = await context.newPage()
        let url = new URL(paths[side], origins[side]).href
        for (let { example, target, kind, run } of runs) {
          await page.goto(url, { waitUntil: 'networkidle' })
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          let key = `${example} · ${viewport.name}`
          let entry = (byComponent[key] ??= {}) as Record<string, unknown>
          let shoot: Shoot = async (state, box, reading, settle = 300) => {
            // Both sites fade their popups in within 0.15s: let it end.
            await page.waitForTimeout(settle)
            let png = await page.screenshot({ clip: await around(page, box, kinds[kind]) })
            ;(shots[`${example}-${viewport.name}-${state}`] ??= {})[side] = { png, reading }
          }
          let found = side === 'remixcn' ? await page.locator(`[data-docs-example="${target.remixcn}"]`).count() : 1
          try {
            entry[side] = found
              ? await run(page, side, target, kinds[kind], shoot)
              : { missing: `${target.remixcn} isn't on the page` }
          } catch (error) {
            entry[side] = { error: String(error).split('\n')[0] }
          }
        }
        await context.close()
      }
    }
    let folder = evidence
      ? join(evidence, component, values.phase === 'baseline' ? 'baseline' : '', 'interaction-pairs')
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
        : { component, script: 'docs/component-parity/batches/249/interactions.ts' }
      record[values.phase] = { inputs, steps: byComponent, pairs: files }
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
