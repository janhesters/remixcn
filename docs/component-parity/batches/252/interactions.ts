// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #252: Hover Card, Popover, Tooltip and Toast. Their popups and toasts
// show outside the trigger, where the shared capture doesn't look, so this
// script opens them itself. Popovers open by pointer and by Enter, take Tab,
// and close with Escape and a press outside. Hover cards and tooltips open on
// hover and on keyboard focus, keep or lose the pointer that moves into them,
// and close with Escape and when the pointer leaves, and the script times each
// delay. Toasts are added by their buttons, stack, expand under the pointer,
// take their action and close on their own. Each reading holds the popup's box,
// side and gap to its trigger, its computed styles, structure and
// accessibility tree, where focus is, whether the trigger or the page moved,
// and how the popup animated in. It reaches external sites, so no check lane
// runs it.
//
// Usage: node docs/component-parity/batches/252/interactions.ts [--only hover-card|popover|tooltip|toast]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// Runs at 1280×800 and 390×844 in light, every step, and in dark, the open
// states, and screenshots each changed state on both sites, side by side as
// the capture's pairs are, with the open popup or the toasts in the frame.
// With --out, it writes interactions.json and pairs/ there. With --evidence,
// such as docs/component-parity/evidence, it writes each component's steps
// under the phase's key of <component>/interactions.json and its pairs to
// <component>/interaction-pairs/, or <component>/baseline/interaction-pairs/
// for the baseline. The pairs and main() follow batch #249's script.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes: Theme[] = ['light', 'dark']

/** Where each example's preview sits: shadcn's first `.preview` after a heading, RemixCN's by export name. */
interface Target {
  shadcn?: { heading?: string }
  remixcn?: string
}

type KindName = 'popover' | 'hoverCard' | 'tooltip' | 'toast'

/** How to find a family's openers and what they open. */
interface Kind {
  /** What opens it, from inside the preview, in order. */
  opener: string
  /** The popup or toast, anywhere in the document. */
  popup: string
  /** Parts inside the popup whose computed styles count, by name: the first match that shows. */
  parts: Record<string, string>
  /** Whether a transparent popup counts as hidden, as a toast past the limit does. */
  painted?: boolean
}

const kinds: Record<KindName, Kind> = {
  popover: {
    opener: 'button',
    popup: '[data-slot="popover-content"]',
    parts: {
      header: '[data-slot="popover-header"]',
      title: '[data-slot="popover-title"], h4',
      description: '[data-slot="popover-description"], p',
      label: 'label',
      input: 'input',
      button: 'button',
    },
  },
  hoverCard: {
    opener: 'a, button',
    popup: '[data-slot="hover-card-content"]',
    parts: {
      first: ':scope > *',
      heading: 'h4, .font-semibold, .font-medium, p, div',
      muted: '.text-muted-foreground',
    },
  },
  tooltip: {
    opener: '[data-slot="tooltip-trigger"], button, a',
    popup: '[data-slot="tooltip-content"]',
    parts: { kbd: '[data-slot="kbd"]', arrow: '[data-slot="tooltip-arrow"], svg' },
  },
  toast: {
    opener: 'button',
    popup: '[data-slot="toast"]',
    painted: true,
    parts: {
      content: '[data-slot="toast-content"]',
      title: '[data-slot="toast-title"]',
      description: '[data-slot="toast-description"]',
      action: '[data-slot="toast-action"]',
      close: '[data-slot="toast-close"]',
      icon: '[data-slot="toast-icon"], svg',
    },
  },
}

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
  'color',
  'background-color',
  'border-top',
  'box-shadow',
  'outline',
  'opacity',
  'transform',
  'transform-origin',
  'animation-name',
  'animation-duration',
  'transition-property',
  'transition-duration',
  'z-index',
  'direction',
]

const round = (value: number) => Math.round(value * 10) / 10

async function settle(page: Page, ms = 400) {
  await page.waitForTimeout(ms)
}

/** Marks the example's preview and returns it, or null when the page lacks it. */
async function preview(page: Page, side: Side, target: Target): Promise<Locator | null> {
  if (side === 'remixcn') {
    if (!target.remixcn) return null
    let box = page.locator(`[data-docs-example="${target.remixcn}"] [data-docs-preview]`)
    return (await box.count()) ? box : null
  }
  if (!target.shadcn) return null
  let found = await page.evaluate((heading) => {
    for (let old of document.querySelectorAll('[data-parity-preview]')) old.removeAttribute('data-parity-preview')
    let anchor = heading ? document.getElementById(heading) : null
    if (heading && !anchor) return false
    let match = [...document.querySelectorAll('.preview')].find(
      (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
    )
    match?.setAttribute('data-parity-preview', '')
    return Boolean(match)
  }, target.shadcn.heading)
  return found ? page.locator('[data-parity-preview]') : null
}

/** Puts the opener's middle in the middle of the window, as far as the page scrolls, so both sites start alike. */
async function place(opener: Locator) {
  await opener.evaluate(async (element) => {
    let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    for (let attempt = 0; attempt < 4; attempt++) {
      let box = element.getBoundingClientRect()
      let offset = box.top + box.height / 2 - innerHeight / 2
      if (Math.abs(offset) < 1) break
      scrollTo({ top: scrollY + offset, behavior: 'instant' })
      await frame()
    }
  })
}

/** What the page shows now: the opener, every shown popup with its styles and structure, focus and scroll. */
async function read(page: Page, kind: Kind) {
  let state = await page.evaluate(
    ({ kind, properties, marker }) => {
      let normalize = (() => {
        let canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        let context = canvas.getContext('2d', { willReadFrequently: true })!
        let rgb = (color: string) => {
          context.clearRect(0, 0, 1, 1)
          context.fillStyle = '#00000000'
          context.fillStyle = color
          context.fillRect(0, 0, 1, 1)
          let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
          return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
        }
        let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color|light-dark)\((?:[^()]|\([^()]*\))*\)/g
        return (value: string) => value.replace(colors, (color) => rgb(color))
      })()
      let styles = (element: Element) => {
        let computed = getComputedStyle(element)
        return Object.fromEntries(
          properties.map((property) => {
            let value = normalize(computed.getPropertyValue(property))
            if (property.startsWith('border-') && (value.startsWith('0px') || / none /.test(value))) value = 'none'
            if (property === 'outline' && / none /.test(` ${value} `)) value = 'none'
            return [property, value]
          }),
        )
      }
      let describe = (node: Element | null) => {
        if (!node || node === document.body) return 'body'
        let slot = node.getAttribute('data-slot')
        let name = node.getAttribute('aria-label') ?? (node.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 40)
        return [node.tagName.toLowerCase(), node.getAttribute('role'), slot && `[${slot}]`, name && `"${name}"`]
          .filter(Boolean)
          .join(' ')
      }
      let kept =
        /^(role|aria-.+|data-slot|data-open|data-closed|data-side|data-align|data-state|data-type|data-priority|data-front|data-expanded|data-swipe-direction|hidden|disabled|dir|lang|type|tabindex|href|popover|inert)$/
      let outline = (root: Element) => {
        let lines: string[] = []
        let walk = (element: Element, depth: number) => {
          let attributes = [...element.attributes]
            .filter((attribute) => kept.test(attribute.name))
            .map((attribute) => {
              let value = /^aria-(controls|labelledby|describedby)$/.test(attribute.name) ? '<id>' : attribute.value
              return value === '' ? attribute.name : `${attribute.name}=${value}`
            })
          if (element.tagName.toLowerCase() === 'svg') {
            let box = element.getBoundingClientRect()
            let icon = [...element.classList].find((name) => name.startsWith('lucide-')) ?? 'drawn'
            attributes.push(`icon=${icon}`, `size=${Math.round(box.width)}×${Math.round(box.height)}`)
          }
          lines.push(
            `${'  '.repeat(depth)}${element.tagName.toLowerCase()}${attributes.length ? ` ${attributes.join(' ')}` : ''}`,
          )
          if (element.tagName.toLowerCase() === 'svg' || depth >= 6) return
          for (let child of element.children) walk(child, depth + 1)
        }
        walk(root, 0)
        return lines
      }
      let shownNode = (node: Element) =>
        node.checkVisibility({ opacityProperty: Boolean(kind.painted) }) && node.getBoundingClientRect().height > 0
      let opener = document.querySelector(`[${marker}]`)
      let openerBox = opener?.getBoundingClientRect()
      let popups = [...document.querySelectorAll(kind.popup)].filter(shownNode)
      let gap = (popup: Element) => {
        if (!openerBox) return null
        let box = popup.getBoundingClientRect()
        let side = popup.getAttribute('data-side')
        let distances: Record<string, number> = {
          top: openerBox.top - box.bottom,
          bottom: box.top - openerBox.bottom,
          left: openerBox.left - box.right,
          right: box.left - openerBox.right,
          'inline-start':
            getComputedStyle(popup).direction === 'rtl' ? box.left - openerBox.right : openerBox.left - box.right,
          'inline-end':
            getComputedStyle(popup).direction === 'rtl' ? openerBox.left - box.right : box.left - openerBox.right,
        }
        return side && side in distances ? Math.round(distances[side] * 10) / 10 : null
      }
      let active = document.activeElement
      let focus = active?.shadowRoot?.activeElement ?? active
      return {
        opener: opener
          ? {
              x: Math.round(openerBox!.left * 10) / 10,
              y: Math.round(openerBox!.top * 10) / 10,
              width: Math.round(openerBox!.width * 10) / 10,
              attributes: Object.fromEntries(
                [...opener.attributes]
                  .filter((attribute) =>
                    /^(aria-.+|data-popup-open|data-pressed|data-state|disabled|tabindex)$/.test(attribute.name),
                  )
                  .map((attribute) => [
                    attribute.name,
                    /^aria-(controls|describedby)$/.test(attribute.name) ? '<id>' : attribute.value,
                  ]),
              ),
            }
          : null,
        popups: popups.map((popup) => {
          let box = popup.getBoundingClientRect()
          let parts = Object.fromEntries(
            Object.entries(kind.parts).map(([name, selector]) => {
              let part = [...popup.querySelectorAll(selector)].find(shownNode) ?? null
              return [name, part ? styles(part) : null]
            }),
          )
          return {
            text: (popup.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 120),
            x: Math.round(box.left),
            y: Math.round(box.top),
            width: Math.round(box.width),
            height: Math.round(box.height),
            fromRight: Math.round(innerWidth - box.right),
            fromBottom: Math.round(innerHeight - box.bottom),
            side: popup.getAttribute('data-side'),
            align: popup.getAttribute('data-align'),
            gap: gap(popup),
            styles: styles(popup),
            parts,
            structure: outline(popup),
            describesOpener: Boolean(
              opener && popup.id && (opener.getAttribute('aria-describedby') ?? '').split(/\s+/).includes(popup.id),
            ),
            controlledByOpener: Boolean(opener && popup.id && opener.getAttribute('aria-controls') === popup.id),
          }
        }),
        focus: describe(focus),
        focusInPopup: popups.some((popup) => popup.contains(focus)),
        focusOnOpener: Boolean(opener && focus === opener),
        focusVisible: focus?.matches(':focus-visible') ?? false,
        scrollY: Math.round(scrollY),
      }
    },
    { kind, properties: styleProperties, marker: 'data-parity-opener' },
  )
  let accessibility: string | null = null
  if (state.popups.length) {
    accessibility = await page
      .locator(kind.popup)
      .filter({ visible: true })
      .first()
      .ariaSnapshot()
      .catch(() => null)
  }
  return { ...state, accessibility }
}

/** How the opener moved between two readings, in px. */
function moved(before: Reading, after: Reading) {
  return before.opener && after.opener
    ? { x: round(after.opener.x - before.opener.x), y: round(after.opener.y - before.opener.y) }
    : null
}

type Reading = Awaited<ReturnType<typeof read>>

/** Polls each frame until the popup shows or hides, at most `limit` ms, and samples how it animates. */
async function until(page: Page, kind: Kind, shown: boolean, limit = 3000) {
  return page.evaluate(
    async ({ popup, shown, limit }) => {
      let started = performance.now()
      let frames: { at: number; opacity: string; transform: string }[] = []
      let animations = new Set<string>()
      let visible = () =>
        [...document.querySelectorAll(popup)].find(
          (node) => node.checkVisibility() && node.getBoundingClientRect().height > 0,
        ) ?? null
      while (performance.now() - started < limit) {
        let node = visible()
        if (Boolean(node) === shown) {
          let at = Math.round(performance.now() - started)
          if (!shown || !node) return { after: at, frames, animations: [...animations] }
          // Follow its entry until it stands still, at most 600ms more.
          let last = ''
          let still = 0
          let entered = performance.now()
          while (performance.now() - entered < 600) {
            let look = getComputedStyle(node)
            for (let animation of node.getAnimations({ subtree: false })) {
              let named = animation as Animation & { transitionProperty?: string; animationName?: string }
              animations.add(
                `${named.transitionProperty ?? named.animationName ?? 'animation'} ${animation.effect?.getTiming().duration}ms`,
              )
            }
            frames.push({
              at: Math.round(performance.now() - started),
              opacity: look.opacity,
              transform: look.transform,
            })
            let now = `${look.opacity}|${look.transform}`
            still = now === last ? still + 1 : 0
            last = now
            if (still >= 4) break
            await new Promise((done) => requestAnimationFrame(done))
          }
          return { after: at, frames: frames.slice(0, 3).concat(frames.slice(-1)), animations: [...animations] }
        }
        await new Promise((done) => requestAnimationFrame(done))
      }
      return { after: null, frames, animations: [...animations] }
    },
    { popup: kind.popup, shown, limit },
  )
}

/** Screenshots the frame around the preview and any shown popup, with what it reads then. */
type Shoot = (state: string, reading: string) => Promise<void>

async function frameAround(page: Page, box: Locator, kind: Kind) {
  return box.evaluate((element, popup) => {
    let rects = [element.getBoundingClientRect()]
    for (let node of document.querySelectorAll(popup)) {
      let rect = node.getBoundingClientRect()
      if (node.checkVisibility() && rect.height > 0) rects.push(rect)
    }
    let left = Math.max(0, Math.min(...rects.map((rect) => rect.left)) - 8)
    let top = Math.max(0, Math.min(...rects.map((rect) => rect.top)) - 8)
    let right = Math.min(innerWidth, Math.max(...rects.map((rect) => rect.right)) + 8)
    let bottom = Math.min(innerHeight, Math.max(...rects.map((rect) => rect.bottom)) + 8)
    return { x: left, y: top, width: Math.max(1, right - left), height: Math.max(1, bottom - top) }
  }, kind.popup)
}

async function markOpener(box: Locator, kind: Kind, index: number) {
  return box.evaluate(
    (element, { selector, index }) => {
      for (let old of document.querySelectorAll('[data-parity-opener]')) old.removeAttribute('data-parity-opener')
      let openers = [...element.querySelectorAll(selector)].filter(
        (node) => node.checkVisibility() && node.getBoundingClientRect().height > 0,
      )
      openers[index]?.setAttribute('data-parity-opener', '')
      return openers.map(
        (node) => (node.textContent ?? '').replace(/\s+/g, ' ').trim() || node.getAttribute('aria-label') || '',
      )
    },
    { selector: kind.opener, index },
  )
}

async function pointerTo(page: Page, target: Locator) {
  let box = (await target.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 })
}

/** A spot in the window away from the opener and every popup, for a press outside or a pointer that leaves. */
async function away(page: Page, kind: Kind) {
  return page.evaluate((popup) => {
    let busy = [...document.querySelectorAll(`[data-parity-opener], ${popup}`)].map((node) =>
      node.getBoundingClientRect(),
    )
    let candidates = [
      [8, innerHeight - 8],
      [innerWidth - 8, innerHeight - 8],
      [8, 80],
      [innerWidth / 2, innerHeight - 8],
    ]
    let free = candidates.find(
      ([x, y]) =>
        !busy.some(
          (rect) => x >= rect.left - 16 && x <= rect.right + 16 && y >= rect.top - 16 && y <= rect.bottom + 16,
        ),
    )
    return free ?? candidates[0]
  }, kind.popup)
}

async function focusBefore(opener: Locator) {
  await opener.evaluate((element) => {
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0'
    element.before(sentinel)
    sentinel.focus({ preventScroll: true })
  })
}

async function dropSentinel(page: Page) {
  await page.evaluate(() => document.querySelector('[data-parity-sentinel]')?.remove())
}

interface Context {
  page: Page
  box: Locator
  kind: Kind
  full: boolean
  shoot: Shoot
  index: number
}

/** Pointer open, Tab, Escape, Enter, a press outside. */
async function popoverSteps({ page, box, kind, full, shoot, index }: Context) {
  let labels = await markOpener(box, kind, index)
  let opener = page.locator('[data-parity-opener]')
  await place(opener)
  let steps: Record<string, unknown> = { opener: labels[index], openers: labels }
  let start = await read(page, kind)
  steps.start = start
  await pointerTo(page, opener)
  await page.mouse.down()
  await page.mouse.up()
  let entry = await until(page, kind, true)
  await settle(page)
  let open = await read(page, kind)
  steps.pointerOpen = { ...open, openedAfterMs: entry.after, entry, openerMoved: moved(start, open) }
  await shoot('open', `pointer open: ${open.popups.length ? `open, focus ${open.focus}` : 'closed'}`)
  if (!full) return steps
  await page.keyboard.press('Tab')
  await settle(page, 200)
  steps.tab = await read(page, kind)
  await page.keyboard.press('Escape')
  let closing = await until(page, kind, false)
  await settle(page)
  let escaped = await read(page, kind)
  steps.escape = { ...escaped, closedAfterMs: closing.after, openerMoved: moved(start, escaped) }
  await opener.focus()
  await page.keyboard.press('Enter')
  await until(page, kind, true)
  await settle(page)
  let keyOpen = await read(page, kind)
  steps.enterOpen = keyOpen
  await shoot('keyboard-open', `Enter: ${keyOpen.popups.length ? 'open' : 'closed'}, focus ${keyOpen.focus}`)
  let [x, y] = await away(page, kind)
  await page.mouse.click(x, y)
  await until(page, kind, false)
  await settle(page)
  let outside = await read(page, kind)
  steps.pressOutside = { ...outside, at: [Math.round(x), Math.round(y)], openerMoved: moved(start, outside) }
  return steps
}

/** Hover open with its delay, the pointer in the popup and leaving, focus open, Escape, and a press on the trigger. */
async function hoverSteps({ page, box, kind, full, shoot, index }: Context) {
  let labels = await markOpener(box, kind, index)
  let opener = page.locator('[data-parity-opener]')
  await place(opener)
  let steps: Record<string, unknown> = { opener: labels[index], openers: labels }
  let [x0, y0] = await away(page, kind)
  await page.mouse.move(x0, y0)
  let start = await read(page, kind)
  steps.start = start
  await pointerTo(page, opener)
  let entry = await until(page, kind, true)
  await settle(page)
  let open = await read(page, kind)
  steps.hoverOpen = { ...open, openedAfterMs: entry.after, entry, openerMoved: moved(start, open) }
  await shoot('open', `hover: ${open.popups.length ? `open after ${entry.after}ms` : 'closed'}`)
  if (!full) return steps
  let popup = page.locator(kind.popup).filter({ visible: true }).first()
  if (await popup.count()) {
    await pointerTo(page, popup)
    await settle(page, 600)
    steps.pointerInPopup = await read(page, kind)
  }
  let [x, y] = await away(page, kind)
  await page.mouse.move(x, y, { steps: 4 })
  let leaving = await until(page, kind, false)
  await settle(page)
  steps.pointerLeaves = { ...(await read(page, kind)), closedAfterMs: leaving.after }

  await focusBefore(opener)
  await page.keyboard.press('Tab')
  let focused = await until(page, kind, true, 2000)
  await settle(page)
  let focusOpen = await read(page, kind)
  steps.focusOpen = { ...focusOpen, openedAfterMs: focused.after }
  await shoot(
    'focus',
    `Tab: ${focusOpen.popups.length ? `open after ${focused.after}ms` : 'closed'}, focus ${focusOpen.focus}`,
  )
  await page.keyboard.press('Escape')
  let escaping = await until(page, kind, false, 1500)
  await settle(page)
  steps.escape = { ...(await read(page, kind)), closedAfterMs: escaping.after }
  await dropSentinel(page)
  await opener.evaluate((element) => (element as HTMLElement).blur())

  await page.mouse.move(x, y)
  await pointerTo(page, opener)
  await until(page, kind, true)
  await settle(page)
  await page.mouse.down()
  await page.mouse.up()
  await settle(page)
  steps.pressWhileOpen = await read(page, kind)
  await page.mouse.move(x, y)
  return steps
}

/** The `data-type` of each painted toast, such as loading or success, in document order. */
function paintedTypes(page: Page, kind: Kind) {
  return page.evaluate((popup) => {
    let painted = [...document.querySelectorAll(popup)].filter(
      (node) => node.checkVisibility({ opacityProperty: true }) && node.getBoundingClientRect().height > 0,
    )
    return painted.map((node) => node.getAttribute('data-type'))
  }, kind.popup)
}

/**
 * Follows a promise toast to its settled state on both sites, once its loading
 * state was read and shot: it waits until no toast is loading, then reads and
 * shoots the toast that settled it, in every theme and size.
 */
async function promiseSettled(page: Page, kind: Kind, shoot: Shoot, clickedAt: number) {
  await page.waitForFunction(
    (popup) => {
      let types = [...document.querySelectorAll(popup)].map((node) => node.getAttribute('data-type'))
      return types.length > 0 && !types.includes('loading')
    },
    kind.popup,
    { timeout: 12_000 },
  )
  let settledAfterClickMs = Date.now() - clickedAt
  await settle(page, 600)
  let types = await paintedTypes(page, kind)
  let reading = await read(page, kind)
  await shoot('settled', `${types.join(', ')}: ${reading.popups.map((popup) => popup.text).join(' | ') || 'no toast'}`)
  return { settledAfterClickMs, types, typesAfterShot: await paintedTypes(page, kind), ...reading }
}

/** Adds toasts with the preview's buttons, then hovers the stack, takes the action and waits for them to close. */
async function toastSteps({ page, box, kind, full, shoot }: Context) {
  let labels = await markOpener(box, kind, 0)
  let opener = page.locator('[data-parity-opener]')
  await place(opener)
  let steps: Record<string, unknown> = { openers: labels }
  let [x, y] = await away(page, kind)
  await page.mouse.move(x, y)
  steps.start = await read(page, kind)
  let buttons = box.locator(kind.opener).filter({ visible: true })
  let count = await buttons.count()
  let added: Record<string, unknown>[] = []
  let promise: { clickedAt: number; loading: Record<string, unknown> } | null = null
  for (let index = 0; index < count; index++) {
    await markOpener(box, kind, index)
    let clickedAt = Date.now()
    await buttons.nth(index).click()
    let entry = await until(page, kind, true, 1500)
    await page.mouse.move(x, y)
    await settle(page, 450)
    let types = await paintedTypes(page, kind)
    let reading = await read(page, kind)
    added.push({ button: labels[index], shownAfterMs: entry.after, entry, types, ...reading })
    if (index > 0) continue
    // A promise toast's loading state lasts about two seconds on both sites, so
    // it's read and shot here, and its type checked again after the shot.
    let loading = types.includes('loading')
    await shoot(
      loading ? 'loading' : 'first',
      `${loading ? 'loading' : labels[0]}: ${reading.popups.map((popup) => popup.text).join(' | ') || 'no toast'}`,
    )
    if (loading) {
      let shotDoneAfterClickMs = Date.now() - clickedAt
      promise = { clickedAt, loading: { types, typesAfterShot: await paintedTypes(page, kind), shotDoneAfterClickMs } }
    }
  }
  steps.added = added
  let last = added.at(-1) as Partial<Reading> | undefined
  if (count > 1) await shoot('stack', `${count} buttons: ${last?.popups?.length ?? 0} toast(s) shown`)
  if (promise)
    steps.promise = {
      loading: { ...promise.loading, ...(added[0] as object) },
      settled: await promiseSettled(page, kind, shoot, promise.clickedAt),
    }
  if (!full) return steps
  let front = page.locator(kind.popup).filter({ visible: true }).last()
  if (await front.count()) {
    await pointerTo(page, front)
    await settle(page, 500)
    let hovered = await read(page, kind)
    steps.hoverStack = hovered
    await shoot('hover', `pointer on the stack: ${hovered.popups.length} toast(s)`)
    let action = page.locator(`${kind.popup} [data-slot="toast-action"]`).filter({ visible: true }).first()
    if (await action.count()) {
      let before = hovered.popups.length
      await action.click()
      await settle(page, 600)
      let after = await read(page, kind)
      steps.action = { ...after, before }
    }
  }
  await page.mouse.move(x, y)
  await page.keyboard.press('F6')
  await settle(page, 200)
  steps.f6 = await read(page, kind)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  let started = Date.now()
  let gone = await until(page, kind, false, 12_000)
  steps.closesOnItsOwn = { afterMs: gone.after === null ? null : Date.now() - started, ...(await read(page, kind)) }
  return steps
}

const runners = { popover: popoverSteps, hoverCard: hoverSteps, tooltip: hoverSteps, toast: toastSteps }

interface Run {
  example: string
  target: Target
  kind: KindName
  /** The openers to drive, by their place among the visible ones. */
  openers?: number[]
}

const plan: { component: string; paths: Record<Side, string>; runs: Run[] }[] = [
  {
    component: 'hover-card',
    paths: { shadcn: '/docs/components/base/hover-card', remixcn: '/docs/components/hover-card/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'HoverCardBasic' }, kind: 'hoverCard' },
      { example: 'basic', target: { shadcn: { heading: 'basic' }, remixcn: 'HoverCardBasic' }, kind: 'hoverCard' },
      {
        example: 'sides',
        target: { shadcn: { heading: 'sides' }, remixcn: 'HoverCardSides' },
        kind: 'hoverCard',
        openers: [0, 1, 2, 3],
      },
      {
        example: 'rtl',
        target: { shadcn: { heading: 'rtl' }, remixcn: 'HoverCardRtl' },
        kind: 'hoverCard',
        openers: [0, 1, 2, 3, 4, 5],
      },
    ],
  },
  {
    component: 'popover',
    paths: { shadcn: '/docs/components/base/popover', remixcn: '/docs/components/popover/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'PopoverDemo' }, kind: 'popover' },
      { example: 'basic', target: { shadcn: { heading: 'basic' }, remixcn: 'PopoverBasic' }, kind: 'popover' },
      {
        example: 'align',
        target: { shadcn: { heading: 'align' }, remixcn: 'PopoverAlignments' },
        kind: 'popover',
        openers: [0, 1, 2],
      },
      {
        example: 'with-form',
        target: { shadcn: { heading: 'with-form' }, remixcn: 'PopoverWithForm' },
        kind: 'popover',
      },
      {
        example: 'rtl',
        target: { shadcn: { heading: 'rtl' }, remixcn: 'PopoverRtl' },
        kind: 'popover',
        openers: [0, 1, 2, 3, 4, 5],
      },
    ],
  },
  {
    component: 'tooltip',
    paths: { shadcn: '/docs/components/base/tooltip', remixcn: '/docs/components/tooltip/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'TooltipBasic' }, kind: 'tooltip' },
      {
        example: 'side',
        target: { shadcn: { heading: 'side' }, remixcn: 'TooltipSides' },
        kind: 'tooltip',
        openers: [0, 1, 2, 3],
      },
      {
        example: 'keyboard',
        target: { shadcn: { heading: 'with-keyboard-shortcut' }, remixcn: 'TooltipWithKeyboard' },
        kind: 'tooltip',
      },
      {
        example: 'disabled',
        target: { shadcn: { heading: 'disabled-button' }, remixcn: 'TooltipDisabled' },
        kind: 'tooltip',
      },
      {
        example: 'rtl',
        target: { shadcn: { heading: 'rtl' }, remixcn: 'TooltipRtl' },
        kind: 'tooltip',
        openers: [0, 1, 2, 3, 4, 5],
      },
    ],
  },
  {
    component: 'toast',
    paths: { shadcn: '/docs/components/base/toast', remixcn: '/docs/components/toast/' },
    runs: [
      { example: 'lead', target: { shadcn: {}, remixcn: 'ToastBasic' }, kind: 'toast' },
      { example: 'types', target: { shadcn: { heading: 'types' }, remixcn: 'ToastTypes' }, kind: 'toast' },
      { example: 'promise', target: { shadcn: { heading: 'promise' }, remixcn: 'ToastPromise' }, kind: 'toast' },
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
  let out = resolve(values.out ?? join(tmpdir(), 'parity', '252'))
  let origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    viewports,
    themes: 'prefers-color-scheme light, every step; dark, the open states; each in a fresh context',
    reducedMotion: 'no-preference',
    deviceScaleFactor: 1,
    origins,
    remixcnBuild: values.ref ?? 'the deployed site',
  }
  let results: Record<string, unknown> = { inputs }
  let chosen = values.only ? plan.filter(({ component }) => component === values.only) : plan
  for (let { component, paths, runs } of chosen) {
    let byComponent: Record<string, unknown> = {}
    let shots: Record<string, Partial<Record<Side, { png: Buffer; reading: string }>>> = {}
    for (let viewport of viewports) {
      for (let theme of themes) {
        for (let side of sides) {
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          let page = await context.newPage()
          let url = new URL(paths[side], origins[side]).href
          for (let { example, target, kind, openers = [0] } of runs) {
            for (let index of openers) {
              await page.goto(url, { waitUntil: 'networkidle' })
              await page.evaluate(() => document.fonts.ready)
              await page.waitForFunction(
                () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
              )
              let suffix = openers.length > 1 ? `-${index + 1}` : ''
              let key = `${example}${suffix} · ${viewport.name} · ${theme}`
              let entry = (byComponent[key] ??= {}) as Record<string, unknown>
              let box = await preview(page, side, target)
              if (!box) {
                entry[side] = { missing: side === 'remixcn' ? `${target.remixcn} isn't on the page` : 'no counterpart' }
                continue
              }
              let shoot: Shoot = async (state, reading) => {
                // Both sites fade their popups in within 0.2s: let it end.
                await page.waitForTimeout(250)
                let clip = kind === 'toast' ? undefined : await frameAround(page, box!, kinds[kind])
                let png = await page.screenshot({ clip })
                ;(shots[`${example}${suffix}-${viewport.name}-${theme}-${state}`] ??= {})[side] = { png, reading }
              }
              try {
                entry[side] = await runners[kind]({
                  page,
                  box,
                  kind: kinds[kind],
                  full: theme === 'light',
                  shoot,
                  index,
                })
              } catch (error) {
                entry[side] = { error: String(error).split('\n')[0] }
              }
            }
          }
          await context.close()
        }
        process.stdout.write(`${component} ${viewport.name} ${theme} done\n`)
      }
    }
    let folder = evidence
      ? join(evidence, component, values.phase === 'baseline' ? 'baseline' : '', 'interaction-pairs')
      : join(out, 'pairs', component)
    rmSync(folder, { recursive: true, force: true })
    mkdirSync(folder, { recursive: true })
    let files: string[] = []
    for (let [name, both] of Object.entries(shots)) {
      let file = join(folder, `${name}.webp`)
      writeFileSync(file, await pair(browser, `${component} · ${name}`, both))
      files.push(relative(evidence ? join(evidence, component) : out, file))
    }
    results[component] = byComponent
    if (evidence) {
      let path = join(evidence, component, 'interactions.json')
      let record = existsSync(path)
        ? JSON.parse(readFileSync(path, 'utf8'))
        : { component, script: 'docs/component-parity/batches/252/interactions.ts' }
      record[values.phase] = { inputs, steps: byComponent, pairs: files }
      writeFileSync(path, `${JSON.stringify(record, null, 1)}\n`)
      process.stdout.write(`Wrote ${path} and ${files.length} pairs\n`)
    }
  }
  await browser.close()
  if (!evidence) {
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'interactions.json'), `${JSON.stringify(results, null, 1)}\n`)
    process.stdout.write(`Wrote ${join(out, 'interactions.json')}\n`)
  }
}

await main()
