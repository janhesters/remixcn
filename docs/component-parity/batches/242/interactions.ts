// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #242: Button, Button Group, Toggle and Toggle Group. The shared
// capture opens and closes accordion-like triggers, which these components
// don't have, so this script presses them: it hovers the first enabled
// control, tabs through the example from just before it, reads the focus
// ring, presses the first toggle with the pointer, Space and Enter, moves
// through a toggle group with the arrow, Home and End keys, and opens and
// closes the first popup trigger, such as a split button's menu, with the
// pointer and the keyboard, checking where focus goes back. Where an example
// has them, it also opens a menu's submenu by keyboard and pointer and closes
// it by keyboard, shows an input group's tooltip on hover and on Tab, chooses
// a select's option by pointer and keyboard, and presses an input group's
// voice toggle, reading the field it changes. It records each
// state, the transitions that ran and how far the example, the trigger and
// the page moved, and screenshots each changed state on both sites, side by
// side. It reaches external sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/242/interactions.ts [--only button,toggle] [--examples lead,select]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// With --out, it writes interactions.json and pairs/ there. With --evidence,
// such as docs/component-parity/evidence, it writes each component's steps
// under the phase's key of <component>/interactions.json and its pairs to
// <component>/interaction-pairs/, or <component>/baseline/interaction-pairs/
// for the baseline.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { specs } from '../../specs.ts'
import type { ExampleSpec, Locate } from '../../specs.ts'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes: Theme[] = ['light', 'dark']
const components = ['button', 'button-group', 'toggle', 'toggle-group']

const controlSelector =
  'button:not([data-parity-sentinel]):not([aria-hidden="true"]), a[href], input:not([type="hidden"]):not([aria-hidden="true"]), textarea, [role="combobox"]:not(button)'
const hoverProperties = [
  'background-color',
  'color',
  'border-top-color',
  'box-shadow',
  'text-decoration-line',
  'opacity',
  'cursor',
]
const ringProperties = [
  'outline-style',
  'outline-width',
  'outline-color',
  'outline-offset',
  'box-shadow',
  'border-top-color',
]
const popupSelector =
  '[role="menu"], [role="listbox"], [role="dialog"], [data-slot="popover-content"], [data-slot="select-content"], [data-slot="dropdown-menu-content"]'

interface ControlState {
  label: string
  tag: string
  role: string
  pressed: string | null
  expanded: string | null
  enabled: boolean
  focused: boolean
  focusVisible: boolean
  top: number
}

/** Each control of the preview, in order, with its state. */
async function controls(box: Locator): Promise<ControlState[]> {
  return box.evaluate((element, selector) => {
    let name = (control: Element) => {
      let labelled = control.getAttribute('aria-labelledby')
      let text =
        control.getAttribute('aria-label') ??
        (labelled ? document.getElementById(labelled.split(/\s+/)[0])?.textContent : null) ??
        (control as HTMLInputElement).labels?.[0]?.textContent ??
        control.getAttribute('placeholder') ??
        control.textContent ??
        ''
      return text.trim().replace(/\s+/g, ' ').slice(0, 60)
    }
    return [...element.querySelectorAll(selector)]
      .filter((control) => control.getClientRects().length > 0)
      .map((control) => ({
        label: name(control),
        tag: control.tagName.toLowerCase(),
        role: control.getAttribute('role') ?? '',
        pressed: control.getAttribute('aria-pressed'),
        expanded: control.getAttribute('aria-expanded'),
        enabled:
          !(control as HTMLButtonElement).disabled &&
          control.getAttribute('aria-disabled') !== 'true' &&
          !control.hasAttribute('data-disabled'),
        focused: document.activeElement === control,
        focusVisible: control.matches(':focus-visible'),
        top: Math.round(control.getBoundingClientRect().top * 10) / 10,
      }))
  }, controlSelector)
}

/** Marks the nth shown control of the preview that passes `test`, and returns its locator, or null. */
async function markControl(box: Locator, mark: string, test: 'enabled' | 'toggle' | 'popup' | 'disabled' | 'item') {
  let found = await box.evaluate(
    (element, { selector, mark, test }) => {
      for (let old of document.querySelectorAll(`[${mark}]`)) old.removeAttribute(mark)
      let enabled = (control: Element) =>
        !(control as HTMLButtonElement).disabled &&
        control.getAttribute('aria-disabled') !== 'true' &&
        !control.hasAttribute('data-disabled')
      let checks = {
        enabled,
        disabled: (control: Element) => !enabled(control),
        toggle: (control: Element) => enabled(control) && control.hasAttribute('aria-pressed'),
        item: (control: Element) =>
          enabled(control) && control.hasAttribute('aria-pressed') && Boolean(control.closest('[role="group"]')),
        popup: (control: Element) =>
          enabled(control) && (control.hasAttribute('aria-haspopup') || control.hasAttribute('aria-expanded')),
      }
      let match = [...element.querySelectorAll(selector)].find(
        (control) => control.getClientRects().length > 0 && checks[test](control),
      )
      match?.setAttribute(mark, '')
      return Boolean(match)
    },
    { selector: controlSelector, mark, test },
  )
  return found ? box.locator(`[${mark}]`) : null
}

async function styles(target: Locator, properties: string[]) {
  return target.evaluate(
    (element, properties) =>
      Object.fromEntries(
        properties.map((property) => [property, getComputedStyle(element).getPropertyValue(property)]),
      ),
    properties,
  )
}

function changes(before: Record<string, string>, after: Record<string, string>) {
  return Object.fromEntries(
    Object.keys(before)
      .filter((property) => before[property] !== after[property])
      .map((property) => [property, `${before[property]} → ${after[property]}`]),
  )
}

async function blur(page: Page) {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(0, 0)
}

/** Runs an action and follows the preview and a target each frame until they stay still, naming the transitions and animations that ran. */
async function act(page: Page, box: Locator, target: Locator, run: () => Promise<void>) {
  let read = () =>
    target.evaluate((element) => ({
      top: element.getBoundingClientRect().top,
      left: element.getBoundingClientRect().left,
      scroll: window.scrollY,
    }))
  let before = { ...(await read()), box: await box.evaluate((element) => element.getBoundingClientRect().top) }
  await run()
  let after = await box.evaluate(async (element) => {
    let animations = new Set<string>()
    let started = performance.now()
    let still = 0
    let last = ''
    while (performance.now() - started < 2000) {
      await new Promise((done) => requestAnimationFrame(done))
      for (let animation of document.getAnimations()) {
        let kind = animation as Animation & { transitionProperty?: string; animationName?: string }
        if (kind.animationName?.includes('spin')) continue
        animations.add(
          `${kind.transitionProperty ?? kind.animationName ?? 'animation'} ${animation.effect?.getTiming().duration}ms`,
        )
      }
      let now = `${element.getBoundingClientRect().top}|${window.scrollY}`
      still = now === last ? still + 1 : 0
      last = now
      if (still >= 6 && performance.now() - started > 300) break
    }
    return { box: element.getBoundingClientRect().top, animations: [...animations] }
  })
  let moved = await read()
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    previewShift: round(after.box - before.box),
    targetShift: [round(moved.left - before.left), round(moved.top - before.top)],
    scrollShift: round(moved.scroll - before.scroll),
    animations: after.animations,
  }
}

/** The popup that shows now, if any: its role, size, and where it sits against the trigger. */
async function popupState(page: Page, trigger: Locator) {
  return trigger.evaluate((element, selector) => {
    let shown = [...document.querySelectorAll(selector)].filter((popup) => {
      let box = popup.getBoundingClientRect()
      return popup.checkVisibility() && box.width > 0 && box.height > 0 && !element.contains(popup)
    })
    let popup = shown.at(-1)
    let active = document.activeElement
    let round = (value: number) => Math.round(value)
    let anchor = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    // The trigger's corners, top left, top right, bottom right and bottom left, so a group's outer corners can be compared.
    let corners = [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ].join(' ')
    let label = (node: Element | null) =>
      node === document.body
        ? 'the page'
        : node
          ? `${node.tagName.toLowerCase()}${node.getAttribute('role') ? `[${node.getAttribute('role')}]` : ''} "${(node.getAttribute('aria-label') ?? node.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`
          : 'nothing'
    if (!popup)
      return {
        open: false,
        corners,
        expanded: element.getAttribute('aria-expanded'),
        focus: label(active),
        focusOnTrigger: active === element,
      }
    let box = popup.getBoundingClientRect()
    return {
      open: true,
      corners,
      expanded: element.getAttribute('aria-expanded'),
      role: popup.getAttribute('role'),
      slot: popup.getAttribute('data-slot'),
      size: [round(box.width), round(box.height)],
      // The gap between the trigger and the popup, and how its edges line up with the trigger's.
      gap: round(box.top >= anchor.bottom ? box.top - anchor.bottom : anchor.top - box.bottom),
      side: box.top >= anchor.bottom ? 'below' : 'above',
      startEdge: round(box.left - anchor.left),
      endEdge: round(box.right - anchor.right),
      items: popup.querySelectorAll('[role^="menuitem"], [role="option"]').length,
      focus: label(active),
      focusInPopup: popup.contains(active),
      focusOnTrigger: active === element,
    }
  }, popupSelector)
}

type Shoot = (state: string, clip?: Locator, selector?: string) => Promise<void>

const tooltipSelector = '[role="tooltip"], [data-slot="tooltip-content"]'

/** The menus that show now, the submenu trigger's state, and where focus is. */
async function submenuState(subTrigger: Locator) {
  return subTrigger.evaluate((element) => {
    let label = (node: Element | null) =>
      node === document.body
        ? 'the page'
        : node
          ? `${node.tagName.toLowerCase()}${node.getAttribute('role') ? `[${node.getAttribute('role')}]` : ''} "${(node.getAttribute('aria-label') ?? node.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`
          : 'nothing'
    let menus = [...document.querySelectorAll('[role="menu"]')].filter((menu) => {
      let box = menu.getBoundingClientRect()
      return menu.checkVisibility() && box.width > 0 && box.height > 0
    })
    let submenu = menus.find((menu) => !menu.contains(element))
    let parent = menus.find((menu) => menu.contains(element))?.getBoundingClientRect()
    let anchor = element.getBoundingClientRect()
    let active = document.activeElement
    let round = (value: number) => Math.round(value)
    let box = submenu?.getBoundingClientRect()
    return {
      menus: menus.length,
      expanded: element.getAttribute('aria-expanded'),
      submenuOpen: Boolean(submenu),
      ...(submenu && box
        ? {
            items: submenu.querySelectorAll('[role^="menuitem"]').length,
            checked: label(submenu.querySelector('[aria-checked="true"]')),
            inlineSide: box.left >= anchor.right - 8 ? 'right' : box.right <= anchor.left + 8 ? 'left' : 'overlaps',
            topOffset: round(box.top - anchor.top),
            width: round(box.width),
            // The room the window leaves on each side of the parent menu, which decides where a submenu fits.
            roomBeside: parent ? [round(parent.left), round(window.innerWidth - parent.right)] : null,
            focusInSubmenu: submenu.contains(active),
          }
        : {}),
      focus: label(active),
      focusOnSubTrigger: active === element,
    }
  })
}

/** The tooltip that shows now, if any, against its trigger. */
async function tooltipState(target: Locator) {
  return target.evaluate((element, selector) => {
    let label = (node: Element | null) =>
      node === document.body
        ? 'the page'
        : node
          ? `${node.tagName.toLowerCase()}${node.getAttribute('role') ? `[${node.getAttribute('role')}]` : ''} "${(node.getAttribute('aria-label') ?? node.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`
          : 'nothing'
    let tip = [...document.querySelectorAll(selector)].find((node) => {
      let box = node.getBoundingClientRect()
      return node.checkVisibility() && box.width > 0 && box.height > 0 && (node.textContent ?? '').trim()
    })
    let active = document.activeElement
    let anchor = element.getBoundingClientRect()
    let box = tip?.getBoundingClientRect()
    let round = (value: number) => Math.round(value)
    return {
      open: Boolean(tip),
      ...(tip && box
        ? {
            text: (tip.textContent ?? '').trim(),
            side: box.top >= anchor.bottom - 1 ? 'below' : box.bottom <= anchor.top + 1 ? 'above' : 'beside',
            gap: round(box.top >= anchor.bottom - 1 ? box.top - anchor.bottom : anchor.top - box.bottom),
            centerOffset: round(box.left + box.width / 2 - (anchor.left + anchor.width / 2)),
            describedBy: Boolean(tip.id && element.getAttribute('aria-describedby')?.split(/\s+/).includes(tip.id)),
          }
        : {}),
      focus: label(active),
      focusOnTrigger: active === element,
    }
  }, tooltipSelector)
}

/** The steps the general ones can't reach: a submenu, a tooltip, a select's choice and a voice toggle. */
async function focusedSteps(page: Page, box: Locator, shoot: Shoot) {
  let steps: Record<string, unknown> = {}

  // A menu's submenu: reach its trigger by keyboard, open and close it by keyboard, then open it on hover.
  let menuTrigger = box.locator('[aria-haspopup="menu"]').filter({ visible: true }).first()
  if (await menuTrigger.count()) {
    await menuTrigger.focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    // A menu may render its items again each time it opens, so the trigger is marked again after each opening.
    let markSubTrigger = () =>
      page.evaluate(() => {
        for (let old of document.querySelectorAll('[data-parity-subtrigger]'))
          old.removeAttribute('data-parity-subtrigger')
        let item = [...document.querySelectorAll('[role="menu"] [role^="menuitem"][aria-haspopup]')].find((node) =>
          node.checkVisibility(),
        )
        item?.setAttribute('data-parity-subtrigger', '')
        return Boolean(item)
      })
    let found = await markSubTrigger()
    if (found) {
      let subTrigger = page.locator('[data-parity-subtrigger]')
      let rtl = await menuTrigger.evaluate((element) => getComputedStyle(element).direction === 'rtl')
      let presses = 0
      while (presses < 15 && !(await subTrigger.evaluate((element) => element === document.activeElement))) {
        await page.keyboard.press('ArrowDown')
        presses++
      }
      let reached = await submenuState(subTrigger)
      let keyOpen = await act(page, box, subTrigger, () => page.keyboard.press(rtl ? 'ArrowLeft' : 'ArrowRight'))
      let keyOpened = await submenuState(subTrigger)
      await shoot('submenu', menuTrigger)
      await page.keyboard.press(rtl ? 'ArrowRight' : 'ArrowLeft')
      await page.waitForTimeout(400)
      let keyClosed = await submenuState(subTrigger)
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
      let menuClosed = await popupState(page, menuTrigger)
      await blur(page)
      await menuTrigger.click()
      await page.waitForTimeout(400)
      await markSubTrigger()
      await subTrigger.hover()
      await page.waitForTimeout(800)
      let hoverOpened = await submenuState(subTrigger)
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
      let firstEscape = { ...(await submenuState(subTrigger)), menuTrigger: await popupState(page, menuTrigger) }
      if (firstEscape.menus) await page.keyboard.press('Escape')
      await page.waitForTimeout(300)
      steps.submenu = {
        arrowDownPresses: presses,
        reached,
        keyOpen: { ...keyOpened, ...keyOpen },
        keyClose: keyClosed,
        escape: menuClosed,
        hoverOpen: hoverOpened,
        escapeAfterHover: firstEscape,
      }
    } else {
      await page.keyboard.press('Escape')
      await page.waitForTimeout(300)
    }
    await blur(page)
  }

  // An input group's voice toggle: the field it disables and the placeholder it changes.
  let voice = box.locator('[data-slot="input-group-addon"] button[aria-pressed]').first()
  if (await voice.count()) {
    let field = () =>
      voice.evaluate((element) => {
        let input = element.closest('[data-slot="input-group"]')?.querySelector('input')
        return {
          pressed: element.getAttribute('aria-pressed'),
          inputDisabled: input?.disabled,
          placeholder: input?.placeholder,
          focusOnToggle: document.activeElement === element,
        }
      })
    let before = await field()
    let click = await act(page, box, voice, () => voice.click())
    let on = await field()
    await page.mouse.move(0, 0)
    await page.waitForTimeout(600)
    await shoot('voice-on')
    let enter = await act(page, box, voice, () => page.keyboard.press('Enter'))
    let off = await field()
    steps.voice = { before, pointer: { ...on, ...click }, enter: { ...off, ...enter } }
    await blur(page)
  }

  // An input group's tooltip: on hover, after the pointer leaves, and on Tab from the field.
  let hasTip = await box.evaluate((element) => {
    for (let old of document.querySelectorAll('[data-parity-tip]')) old.removeAttribute('data-parity-tip')
    let addon = [
      ...element.querySelectorAll(
        '[data-slot="input-group"] :is([data-slot="input-group-addon"], [data-slot="tooltip-trigger"])',
      ),
    ]
      .filter((node) => node.querySelector('svg') && node.getClientRects().length > 0)
      .at(-1)
    if (!addon) return false
    ;(addon.querySelector('button') ?? addon).setAttribute('data-parity-tip', '')
    return true
  })
  if (hasTip) {
    let target = box.locator('[data-parity-tip]')
    await target.hover()
    await page.waitForTimeout(1200)
    let hovered = await tooltipState(target)
    await shoot('tooltip', target, tooltipSelector)
    await page.mouse.move(0, 0)
    await page.waitForTimeout(800)
    let left = await tooltipState(target)
    await target.evaluate((element) =>
      element.closest('[data-slot="input-group"]')?.querySelector<HTMLInputElement>('input')?.focus(),
    )
    await page.keyboard.press('Tab')
    await page.waitForTimeout(1200)
    let tabbed = await tooltipState(target)
    steps.tooltip = { hover: hovered, leave: left, tabFromField: tabbed }
    await blur(page)
    await page.waitForTimeout(400)
  }

  // A select's choice: an option by pointer, then the first one by keyboard.
  let select = box.locator('[role="combobox"]').filter({ visible: true }).first()
  if (await select.count()) {
    let value = () => select.evaluate((element) => (element.textContent ?? '').trim().replace(/\s+/g, ' '))
    let before = await value()
    await select.click()
    await page.waitForTimeout(400)
    let opened = await popupState(page, select)
    let option = page.locator('[role="option"]', { hasText: 'Euro' }).filter({ visible: true }).first()
    let pick = await act(page, box, select, () => option.click())
    let chosen = { value: await value(), ...(await popupState(page, select)), ...pick }
    await page.mouse.move(0, 0)
    await shoot('currency')
    await select.focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    let keyOpened = await popupState(page, select)
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    let keyChosen = { value: await value(), ...(await popupState(page, select)) }
    steps.select = {
      before,
      pointerOpen: opened,
      pointerChoose: chosen,
      keyboardOpen: keyOpened,
      keyboardChoose: keyChosen,
    }
    await blur(page)
  }
  return steps
}

/** The scripted steps on one example of one site. */
async function interact(page: Page, box: Locator, shoot: Shoot) {
  await box.scrollIntoViewIfNeeded()
  let start = await controls(box)
  let steps: Record<string, unknown> = { ...(await focusedSteps(page, box, shoot)) }
  await box.scrollIntoViewIfNeeded()

  // Hover changes the control's look on both sites.
  let hovered = await markControl(box, 'data-parity-hover', 'enabled')
  if (hovered) {
    let rest = await styles(hovered, hoverProperties)
    await hovered.hover()
    await page.waitForTimeout(400)
    steps.hover = {
      label: start.find((control) => control.enabled)?.label,
      changes: changes(rest, await styles(hovered, hoverProperties)),
    }
    await shoot('hover')
    await blur(page)
  } else steps.hover = 'not applicable: no enabled control'

  // Tab from just before the example names each stop, and the first one's ring.
  await box.evaluate((element) => {
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    element.prepend(sentinel)
    sentinel.focus({ preventScroll: true })
  })
  let stops: string[] = []
  for (let press = 0; press < 30; press++) {
    await page.keyboard.press('Tab')
    let stop = await box.evaluate((element) => {
      let active = document.activeElement
      if (!active || !element.contains(active)) return null
      let text = (active.getAttribute('aria-label') ?? active.getAttribute('placeholder') ?? active.textContent ?? '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 40)
      return `${active.tagName.toLowerCase()}${active.getAttribute('role') ? `[${active.getAttribute('role')}]` : ''} "${text}"`
    })
    if (!stop) break
    if (press === 0) {
      await page.waitForTimeout(400)
      let focused = page.locator(':focus')
      steps.ring = await styles(focused, ringProperties)
      await shoot('focus')
    }
    stops.push(stop)
  }
  steps.tabOrder = stops
  await page.evaluate(() => document.querySelector('[data-parity-sentinel]')?.remove())
  await blur(page)

  // The first toggle: the pointer, then Space and Enter.
  let toggle = await markControl(box, 'data-parity-toggle', 'toggle')
  if (toggle) {
    let pressed = () => toggle!.getAttribute('aria-pressed')
    let before = await pressed()
    let pointer = await act(page, box, toggle, () => toggle!.click())
    steps.pointer = { before, after: await pressed(), ...pointer }
    await page.mouse.move(0, 0)
    await shoot('pressed')
    await toggle.focus()
    let space = await act(page, box, toggle, () => page.keyboard.press('Space'))
    steps.space = { after: await pressed(), ...space }
    let enter = await act(page, box, toggle, () => page.keyboard.press('Enter'))
    steps.enter = { after: await pressed(), ...enter }
    await blur(page)
  } else steps.pointer = 'not applicable: no enabled toggle'

  // Arrow keys in a toggle group, from its first enabled item.
  let item = await markControl(box, 'data-parity-item', 'item')
  if (item) {
    let vertical = await item.evaluate(
      (element) =>
        element.closest('[role="group"]')?.getAttribute('data-orientation') === 'vertical' ||
        element.closest('[role="group"]')?.getAttribute('aria-orientation') === 'vertical',
    )
    await item.focus()
    let keys: Record<string, string | undefined> = {}
    let focusedLabel = async () => (await controls(box)).find((control) => control.focused)?.label ?? 'left the example'
    for (let key of [vertical ? 'ArrowDown' : 'ArrowRight', 'End', 'Home', vertical ? 'ArrowUp' : 'ArrowLeft']) {
      await page.keyboard.press(key)
      await page.waitForTimeout(100)
      keys[key] = await focusedLabel()
    }
    steps.keys = { vertical, keys }
    await blur(page)
  } else steps.keys = 'not applicable: no toggle group item'

  // The first popup trigger: open by pointer, Escape, open by keyboard, Escape.
  let trigger = await markControl(box, 'data-parity-popup', 'popup')
  if (trigger) {
    let pointer = await act(page, box, trigger, () => trigger!.click())
    await page.mouse.move(0, 0)
    let opened = await popupState(page, trigger)
    await shoot('open', trigger)
    let escape = await act(page, box, trigger, () => page.keyboard.press('Escape'))
    let closed = await popupState(page, trigger)
    await blur(page)
    await trigger.focus()
    let keyboard = await act(page, box, trigger, () => page.keyboard.press('Enter'))
    let keyOpened = await popupState(page, trigger)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    let keyClosed = await popupState(page, trigger)
    steps.popup = {
      pointerOpen: { ...opened, ...pointer },
      escape: { ...closed, ...escape },
      enterOpen: { ...keyOpened, ...keyboard },
      enterEscape: keyClosed,
    }
    await blur(page)
  } else steps.popup = 'not applicable: no popup trigger'

  // A disabled control ignores the pointer on both sites.
  let disabled = await markControl(box, 'data-parity-disabled', 'disabled')
  if (disabled) {
    let before = await disabled.evaluate((element) => element.getAttribute('aria-pressed'))
    await disabled.click({ force: true }).catch(() => {})
    steps.disabledClick = {
      before,
      after: await disabled.evaluate((element) => element.getAttribute('aria-pressed')),
      focused: await disabled.evaluate((element) => document.activeElement === element),
    }
  }
  return { start, steps }
}

/** Marks the example's preview and returns it, or null when the page lacks it. */
async function preview(page: Page, locate: Locate, mark: string): Promise<Locator | null> {
  let found = await page.evaluate(
    ({ selector, heading, mark }) => {
      for (let old of document.querySelectorAll(`[${mark}]`)) old.removeAttribute(mark)
      let anchor = heading ? document.getElementById(heading) : null
      if (heading && !anchor) return false
      let match = [...document.querySelectorAll(selector)].find(
        (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
      match?.setAttribute(mark, '')
      return Boolean(match)
    },
    { ...locate, mark },
  )
  return found ? page.locator(`[${mark}]`) : null
}

/** Puts two screenshots side by side under a caption, as WebP. */
async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, Buffer>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.toString('base64')}` : null]),
  )
  let data = await page.evaluate(
    async ({ caption, images }) => {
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
      let head = 52
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + Math.max(left?.height ?? 120, right?.height ?? 120)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42)
      context.fillText('RemixCN', width(left) + gap + 4, 42)
      let draw = (image: HTMLImageElement | null, x: number) => {
        if (image) return context.drawImage(image, x, head)
        context.strokeStyle = '#999999'
        context.strokeRect(x + 0.5, head + 0.5, 319, 119)
        context.fillText('No counterpart or not reached', x + 12, head + 64)
      }
      draw(left, 0)
      draw(right, width(left) + gap)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

/** The preview, grown to hold the popup that shows, clipped to the window. */
async function clipWithPopup(page: Page, box: Locator, selector = popupSelector) {
  let area = await box.evaluate((element, selector) => {
    let rects = [element.getBoundingClientRect()]
    for (let popup of document.querySelectorAll(selector)) {
      let rect = popup.getBoundingClientRect()
      if (popup.checkVisibility() && rect.width > 0 && rect.height > 0) rects.push(rect)
    }
    let left = Math.max(0, Math.min(...rects.map((rect) => rect.left)) - 8)
    let top = Math.max(0, Math.min(...rects.map((rect) => rect.top)) - 8)
    let right = Math.min(window.innerWidth, Math.max(...rects.map((rect) => rect.right)) + 8)
    let bottom = Math.min(window.innerHeight, Math.max(...rects.map((rect) => rect.bottom)) + 8)
    return { x: left, y: top, width: right - left, height: bottom - top }
  }, selector)
  return page.screenshot({ clip: area, animations: 'disabled' })
}

async function run() {
  let { values } = parseArgs({
    options: {
      only: { type: 'string' },
      examples: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      out: { type: 'string' },
      evidence: { type: 'string' },
      phase: { type: 'string', default: 'fix' },
    },
  })
  let only = values.only?.split(',') ?? components
  let picked = values.examples?.split(',')
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    viewports,
    themes,
    reducedMotion: 'no-preference',
    origins: { shadcn: values.shadcn, remixcn: values.remixcn },
    remixcnBuild: values.ref ?? 'the deployed site',
  }

  for (let name of only) {
    let spec = specs.find((candidate) => candidate.name === name)
    if (!spec) throw new Error(`No spec for ${name}`)
    let out = values.evidence
      ? resolve(values.evidence, name)
      : resolve(values.out ?? join(tmpdir(), 'parity-242'), name)
    let pairsFolder = values.evidence
      ? join(out, values.phase === 'baseline' ? 'baseline/interaction-pairs' : 'interaction-pairs')
      : join(out, 'pairs')
    mkdirSync(pairsFolder, { recursive: true })
    let results: Record<string, Record<string, Partial<Record<Side, unknown>>>> = {}
    let pairs: Record<string, string[]> = {}

    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        let shots = new Map<string, Partial<Record<Side, Buffer>>>()
        for (let side of sides) {
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          let page = await context.newPage()
          let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
          let url = new URL(path, side === 'shadcn' ? values.shadcn : values.remixcn).href
          let ready = async () => {
            await page.evaluate(() => document.fonts.ready)
            await page.waitForFunction(
              () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
            )
          }
          await page.goto(url, { waitUntil: 'networkidle' })
          await ready()
          for (let example of (spec.examples as ExampleSpec[]).filter(({ id }) => !picked || picked.includes(id))) {
            let locate = example[side]
            results[example.id] ??= {}
            results[example.id][combo] ??= {}
            if (!locate) {
              results[example.id][combo][side] = 'no counterpart'
              continue
            }
            // Each example starts from a fresh page, so an earlier one's changes don't carry over.
            await page.reload({ waitUntil: 'networkidle' })
            await ready()
            let box = await preview(page, locate, 'data-parity-preview')
            if (!box) {
              results[example.id][combo][side] = 'its preview is missing on the page'
              continue
            }
            let shoot: Shoot = async (state, popupTrigger, selector) => {
              let key = `${example.id}|${state}`
              let entry = shots.get(key) ?? {}
              entry[side] = popupTrigger
                ? await clipWithPopup(page, box, selector)
                : await box.screenshot({ animations: 'disabled' })
              shots.set(key, entry)
            }
            results[example.id][combo][side] = await interact(page, box, shoot).catch((error: Error) => ({
              error: error.message.split('\n')[0],
            }))
          }
          await context.close()
        }
        for (let [key, images] of shots) {
          let [id, state] = key.split('|')
          let file = `${id}-${combo}-${state}.webp`
          let title = spec.examples.find((example) => example.id === id)?.title ?? id
          writeFileSync(
            join(pairsFolder, file),
            await pair(
              browser,
              `${name} · ${title} · ${state} · ${theme} · ${viewport.width}×${viewport.height}`,
              images,
            ),
          )
          ;(pairs[id] ??= []).push(file)
        }
        process.stdout.write(`${name} ${combo} done\n`)
      }
    }

    let record = { inputs, examples: results, pairs }
    if (values.evidence) {
      let file = join(out, 'interactions.json')
      let existing = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
      existing[values.phase ?? 'fix'] = record
      writeFileSync(file, `${JSON.stringify(existing, null, 1)}\n`)
    } else writeFileSync(join(out, 'interactions.json'), `${JSON.stringify(record, null, 1)}\n`)
    process.stdout.write(`Wrote ${out}\n`)
  }
  await browser.close()
}

await run()
