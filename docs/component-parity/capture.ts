// Compares one component's examples on the shadcn Base UI reference and on
// RemixCN in headless Chromium, in light and dark at 1280×800 and 390×844.
// Each example is captured as its page ships it, with computed styles of its
// parts, its rendered structure and accessibility tree and its focus order.
// Then both sites close every item and open the same one, the first trigger
// enabled on both, so the closed, open and focused screenshot pairs compare
// like with like, and the opened item's styles, structure and ARIA links are
// measured. Scripted pointer and keyboard steps record the trigger's position
// and the page's scroll before and after. A preview without the component's
// root, such as shadcn's chart tooltip demo, keeps its rest screenshot and is
// labeled "no root"; nothing that needs the root runs on it. Each rest
// screenshot starts without focus, so an earlier example's focus walk can't
// show in it. Every context the capture opens closes again, also when it
// fails, so the caller's browser stays as it was. It reaches external sites,
// so no check lane runs it; capture.test.e2e.ts runs it on local pages.
//
// Usage: bun run parity:capture <component> [--out <dir>] [--remixcn <origin> --ref <build>]
// --remixcn points at another RemixCN origin, such as a local Pages preview
// from `bun run preview:site`, and --ref names the commit it serves. The run
// writes capture.json, summary.md and side-by-side WebP pairs under pairs/,
// and each site's own PNGs under raw/, which stay in scratch.
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, BrowserContextOptions, Locator, Page } from 'playwright'

import { specs } from './specs.ts'
import type { ComponentSpec, ExampleSpec, Locate } from './specs.ts'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes: Theme[] = ['light', 'dark']
const sides: Side[] = ['shadcn', 'remixcn']
const names: Record<Side, string> = { shadcn: 'shadcn', remixcn: 'RemixCN' }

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
  'border-right',
  'border-bottom',
  'border-left',
  'box-shadow',
  'outline',
  'text-decoration-line',
  'cursor',
]
const hoverProperties = ['color', 'background-color', 'text-decoration-line', 'cursor']
const focusProperties = ['outline', 'outline-offset', 'box-shadow', 'border-top', 'background-color']
/** Where the trigger sits in the window before each scripted step, so both sites start alike. */
const triggerTop = 200

// Helpers the page's own functions share, installed before each page's scripts run.
export function installHelpers() {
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
  let normalize = (value: string) => value.replace(colors, (color) => rgb(color))
  // A border or outline that draws nothing reads as none, whatever color it would have.
  let styles = (element: Element, properties: string[]) => {
    let computed = getComputedStyle(element)
    let ltr = computed.direction === 'ltr'
    return Object.fromEntries(
      properties.map((property) => {
        let value = normalize(computed.getPropertyValue(property))
        if (property.startsWith('border-') && (value.startsWith('0px') || / none /.test(value))) value = 'none'
        if (property === 'outline' && / none /.test(` ${value} `)) value = 'none'
        if (property === 'text-align')
          value = value.replace('start', ltr ? 'left' : 'right').replace('end', ltr ? 'right' : 'left')
        return [property, value]
      }),
    )
  }
  let label = (element: Element | null) => {
    if (!element) return 'nothing'
    let slot = element.getAttribute('data-slot')
    let text = (element.getAttribute('aria-label') ?? element.textContent ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40)
    return `${element.tagName.toLowerCase()}${slot ? `[${slot}]` : ''}${text ? ` "${text}"` : ''}`
  }
  let kept =
    /^(role|aria-.+|data-slot|data-orientation|data-open|data-closed|data-panel-open|data-disabled|data-state|data-hidden|hidden|disabled|dir|type|tabindex|href|inert)$/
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
        let shown = element.checkVisibility() ? `${Math.round(box.width)}×${Math.round(box.height)}` : 'hidden'
        attributes.push(`icon=${icon}`, `size=${shown}`)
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
  // The first opaque background behind an element tells which theme the page shows.
  let luminance = (element: Element) => {
    let background = 'rgb(255, 255, 255)'
    for (let current: Element | null = element; current; current = current.parentElement) {
      let color = rgb(getComputedStyle(current).backgroundColor)
      if (!color.startsWith('rgba')) {
        background = color
        break
      }
    }
    let [r, g, b] = background.match(/\d+/g)!.map(Number)
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  }
  // The first match that shows, or the first match.
  let first = (root: Element, selector: string) => {
    let matches = selector === ':scope' ? [root] : [...root.querySelectorAll(selector)]
    // A list that names :scope falls back to the root itself, which querySelectorAll never returns.
    if (matches.length === 0 && selector.includes(':scope') && root.matches(selector)) matches = [root]
    return matches.find((match) => match.checkVisibility()) ?? matches[0] ?? null
  }
  let enabled = (element: Element) =>
    !(element as HTMLButtonElement).disabled &&
    element.getAttribute('aria-disabled') !== 'true' &&
    !element.hasAttribute('data-disabled')
  Object.assign(window, { __parity: { rgb, normalize, styles, label, outline, luminance, first, enabled } })
}

interface Helpers {
  normalize(value: string): string
  styles(element: Element, properties: string[]): Record<string, string>
  label(element: Element | null): string
  outline(root: Element): string[]
  luminance(element: Element): number
  first(root: Element, selector: string): Element | null
  enabled(element: Element): boolean
}

declare global {
  interface Window {
    __parity: Helpers
  }
}

/**
 * Opens a context, runs `use` in it and closes it, also when `use` throws, so
 * the caller's browser keeps only its own contexts. The error `use` threw is
 * the one the caller gets, even when closing fails too.
 */
async function inContext<T>(
  browser: Browser,
  options: BrowserContextOptions,
  use: (context: BrowserContext) => Promise<T>,
): Promise<T> {
  let context = await browser.newContext(options)
  let result: T
  try {
    result = await use(context)
  } catch (error) {
    await context.close().catch(() => {})
    throw error
  }
  await context.close()
  return result
}

/** Drops the focus a page holds, such as where the previous example's keyboard steps left it. */
async function clearFocus(page: Page) {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
}

function mark(example: ExampleSpec) {
  return `data-parity-${example.id}`
}

/**
 * What a page shows for an example: no preview, a preview without the
 * component's root, such as shadcn's chart tooltip demo, which draws tooltips
 * without a chart, or a preview with it.
 */
export type Presence = 'missing' | 'rootless' | 'found'

/** Marks an example's preview, so a locator finds it, and says whether it holds the component's root. */
export async function locatePreview(page: Page, locate: Locate, attribute: string, root: string): Promise<Presence> {
  return page.evaluate(
    ({ selector, heading, namedSections, attribute, root }) => {
      let anchor = heading ? document.getElementById(heading) : null
      if (heading && !anchor) return 'missing'
      // The example's section ends at the next heading of the same or a higher level, so a heading without a preview never takes the next example's.
      let level = (element: Element) => Number(/^H([1-6])$/.exec(element.tagName)?.[1] ?? 7)
      let end = anchor
        ? [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].find(
            (candidate) =>
              anchor.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING &&
              level(candidate) <= level(anchor) &&
              (!namedSections || candidate.id !== ''),
          )
        : undefined
      let found = [...document.querySelectorAll(selector)].find(
        (element) =>
          (!anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) &&
          (!end || end.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING),
      )
      if (!found) return 'missing'
      found.setAttribute(attribute, '')
      return found.querySelector(root) ? 'found' : 'rootless'
    },
    { ...locate, attribute, root },
  )
}

/** Measures each part's computed styles, the structure and the accessibility tree of the component in a preview. */
async function measure(preview: Locator, spec: ComponentSpec) {
  let measured = await preview.evaluate(
    (element, { root, parts, properties }) => {
      let component = element.querySelector(root)
      if (!component) return null
      let styles = Object.fromEntries(
        Object.entries(parts).map(([name, selector]) => {
          let part = window.__parity.first(component, selector)
          return [name, part ? window.__parity.styles(part, properties) : null]
        }),
      )
      return { styles, structure: window.__parity.outline(component) }
    },
    { root: spec.root, parts: spec.parts, properties: styleProperties },
  )
  let accessibility = measured ? await preview.locator(spec.root).first().ariaSnapshot() : null
  return { ...measured, accessibility }
}

/** Tabs from just before the component until focus leaves the preview, naming each stop. */
async function focusOrder(page: Page, preview: Locator, spec: ComponentSpec) {
  await addSentinel(preview, spec)
  let stops: string[] = []
  for (let press = 0; press < 20; press++) {
    await page.keyboard.press('Tab')
    let stop = await preview.evaluate((element) =>
      element.contains(document.activeElement) ? window.__parity.label(document.activeElement) : null,
    )
    if (!stop) break
    stops.push(stop)
  }
  await removeSentinel(page)
  return stops
}

async function addSentinel(preview: Locator, spec: ComponentSpec) {
  await preview.evaluate((element, root) => {
    let component = element.querySelector(root)!
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    component.before(sentinel)
    sentinel.focus({ preventScroll: true })
  }, spec.root)
}

async function removeSentinel(page: Page) {
  await page.evaluate(() => document.querySelector('[data-parity-sentinel]')?.remove())
}

interface Step {
  step: string
  expandedBefore: string | null
  expandedAfter: string | null
  panelShown: boolean
  panelHeight: number
  /** Where the trigger's top sat in the window, before and after. */
  triggerTop: [number, number]
  triggerShift: number
  /** How far the component's own top moved in the window: the whole component jumping. */
  componentShift: number
  /** The largest distance the trigger moved from where it started while the step settled. */
  largestShiftWhileSettling: number
  scroll: [number, number]
  scrollShift: number
  focusVisibleAfter: boolean
  settledAfterMs: number
  animations: string[]
}

/** Each trigger of the component in order: its label, whether it's enabled and whether it starts expanded. */
async function listTriggers(preview: Locator, spec: ComponentSpec) {
  if (!spec.trigger) return []
  return preview.evaluate(
    (element, { root, trigger }) =>
      [...element.querySelector(root)!.querySelectorAll(trigger)].map((candidate) => ({
        label: window.__parity.label(candidate),
        enabled: window.__parity.enabled(candidate),
        expanded: candidate.getAttribute('aria-expanded') === 'true',
      })),
    { root: spec.root, trigger: spec.trigger },
  )
}

/** Marks the trigger at `index`, the one both sites use. */
async function markTrigger(preview: Locator, spec: ComponentSpec, index: number) {
  return preview.evaluate(
    (element, { root, trigger, index }) => {
      for (let old of document.querySelectorAll('[data-parity-trigger]')) old.removeAttribute('data-parity-trigger')
      let triggers = [...element.querySelector(root)!.querySelectorAll(trigger)]
      let picked = triggers[index]
      picked?.setAttribute('data-parity-trigger', '')
      return picked ? { index, count: triggers.length, label: window.__parity.label(picked) } : null
    },
    { root: spec.root, trigger: spec.trigger!, index },
  )
}

/** Waits until the component's animations and transitions end, at most 3 seconds. */
async function settle(preview: Locator) {
  await preview.evaluate(async (element) => {
    let running = element.getAnimations({ subtree: true }).map((animation) => animation.finished.catch(() => {}))
    await Promise.race([Promise.all(running), new Promise((done) => setTimeout(done, 3000))])
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })
}

/**
 * Closes every item a pointer can close, one at a time, so both sites start
 * from the same state, and names what stayed open.
 */
async function closeAll(page: Page, preview: Locator, spec: ComponentSpec) {
  let closed: string[] = []
  for (let attempt = 0; attempt < 12; attempt++) {
    let target = await preview.evaluate(
      (element, { root, trigger }) => {
        for (let old of document.querySelectorAll('[data-parity-trigger]')) old.removeAttribute('data-parity-trigger')
        let open = [...element.querySelector(root)!.querySelectorAll(trigger)].find(
          (candidate) =>
            candidate.getAttribute('aria-expanded') === 'true' &&
            window.__parity.enabled(candidate) &&
            !candidate.hasAttribute('data-parity-tried'),
        )
        if (!open) return null
        open.setAttribute('data-parity-trigger', '')
        open.setAttribute('data-parity-tried', '')
        return window.__parity.label(open)
      },
      { root: spec.root, trigger: spec.trigger! },
    )
    if (!target) break
    await placeTrigger(page)
    await clickTrigger(page)
    await page.mouse.move(0, 0)
    await settle(preview)
    closed.push(target)
  }
  let stillOpen = await preview.evaluate(
    (element, { root, trigger }) => {
      let triggers = [...element.querySelector(root)!.querySelectorAll(trigger)]
      for (let candidate of triggers) candidate.removeAttribute('data-parity-tried')
      return triggers
        .filter((candidate) => candidate.getAttribute('aria-expanded') === 'true')
        .map((candidate) => window.__parity.label(candidate))
    },
    { root: spec.root, trigger: spec.trigger! },
  )
  return { closed, stillOpen }
}

/**
 * Measures the marked trigger's item as it shows now: the computed styles of
 * the root, the item, the trigger, its icon and its panel, the component's
 * rendered structure and accessibility tree, how the trigger and panel name
 * each other, and how many panels show.
 */
async function measureItem(preview: Locator, spec: ComponentSpec) {
  let measured = await preview.evaluate(
    (element, { root, panel, trigger, wholeItem, properties }) => {
      let component = element.querySelector(root)!
      let marked = document.querySelector('[data-parity-trigger]')!
      let item: Element = marked
      while (item.parentElement && item.parentElement !== component) item = item.parentElement
      if (wholeItem) item = component
      let shown = item.querySelector(panel)
      let icon = [...marked.querySelectorAll('svg')].find((svg) => svg.checkVisibility()) ?? null
      let styles = Object.fromEntries(
        Object.entries({ root: component, item, trigger: marked, icon, panel: shown }).map(([name, part]) => [
          name,
          part ? window.__parity.styles(part, properties) : null,
        ]),
      )
      let visible = (candidate: Element | null) =>
        Boolean(candidate?.checkVisibility() && candidate.getBoundingClientRect().height > 0)
      let controls = marked.getAttribute('aria-controls')
      let labelledBy = shown?.getAttribute('aria-labelledby') ?? null
      return {
        styles,
        structure: window.__parity.outline(component),
        relationships: {
          triggerExpanded: marked.getAttribute('aria-expanded'),
          triggerControlsPanel: Boolean(controls && shown && controls === shown.id),
          panelRole: shown?.getAttribute('role') ?? null,
          panelLabelledByTrigger: Boolean(labelledBy && marked.id && labelledBy.split(/\s+/).includes(marked.id)),
          panelShown: visible(shown),
          panelHeight: Math.round(shown?.getBoundingClientRect().height ?? 0),
          panelsShown: [...component.querySelectorAll(panel)].filter(visible).length,
          triggersExpanded: [...component.querySelectorAll(trigger)].filter(
            (candidate) => candidate.getAttribute('aria-expanded') === 'true',
          ).length,
        },
      }
    },
    {
      root: spec.root,
      panel: spec.panel!,
      trigger: spec.trigger!,
      wholeItem: spec.wholeItem ?? false,
      properties: styleProperties,
    },
  )
  let accessibility = await preview.locator(spec.root).first().ariaSnapshot()
  return { ...measured, accessibility }
}

/** Scrolls the page so the marked trigger's top sits at the same place in the window on both sites, as far as the page scrolls. */
async function placeTrigger(page: Page) {
  return page.evaluate(async (top) => {
    let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let trigger = document.querySelector('[data-parity-trigger]')!
    for (let attempt = 0; attempt < 5; attempt++) {
      let offset = trigger.getBoundingClientRect().top - top
      if (Math.abs(offset) < 1) break
      window.scrollTo({ top: window.scrollY + offset, behavior: 'instant' })
      await frame()
    }
    return trigger.getBoundingClientRect().top
  }, triggerTop)
}

/** Runs an action, then follows the trigger, the component, the scroll and the panel each frame until they stay still. */
async function step(page: Page, preview: Locator, spec: ComponentSpec, name: string, act: () => Promise<void>) {
  await placeTrigger(page)
  let before = await preview.evaluate(
    (element, root) => ({
      top: document.querySelector('[data-parity-trigger]')!.getBoundingClientRect().top,
      componentTop: element.querySelector(root)!.getBoundingClientRect().top,
      scroll: window.scrollY,
      expanded: document.querySelector('[data-parity-trigger]')!.getAttribute('aria-expanded'),
    }),
    spec.root,
  )
  await act()
  let after = await preview.evaluate(
    async (element, { root, panel, wholeItem }) => {
      let component = element.querySelector(root)!
      let trigger = document.querySelector('[data-parity-trigger]')!
      let item: Element = trigger
      while (item.parentElement && item.parentElement !== component) item = item.parentElement
      if (wholeItem) item = component
      let started = performance.now()
      let animations = new Set<string>()
      let tops: number[] = []
      let still = 0
      let last = ''
      while (performance.now() - started < 3000) {
        await new Promise((done) => requestAnimationFrame(done))
        for (let animation of component.getAnimations({ subtree: true })) {
          let kind = animation as Animation & { transitionProperty?: string; animationName?: string }
          let timing = animation.effect?.getTiming()
          animations.add(`${kind.transitionProperty ?? kind.animationName ?? 'animation'} ${timing?.duration}ms`)
        }
        let top = trigger.getBoundingClientRect().top
        let height = item.querySelector(panel)?.getBoundingClientRect().height ?? 0
        tops.push(top)
        let now = `${top}|${window.scrollY}|${height}`
        still = now === last ? still + 1 : 0
        last = now
        if (still >= 6 && performance.now() - started > 400) break
      }
      let shown = item.querySelector(panel)
      return {
        top: trigger.getBoundingClientRect().top,
        componentTop: component.getBoundingClientRect().top,
        tops,
        scroll: window.scrollY,
        expanded: trigger.getAttribute('aria-expanded'),
        panelShown: Boolean(shown?.checkVisibility() && shown.getBoundingClientRect().height > 0),
        panelHeight: Math.round(shown?.getBoundingClientRect().height ?? 0),
        focusVisible: trigger.matches(':focus-visible'),
        settled: Math.round(performance.now() - started),
        animations: [...animations],
      }
    },
    { root: spec.root, panel: spec.panel!, wholeItem: spec.wholeItem ?? false },
  )
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    step: name,
    expandedBefore: before.expanded,
    expandedAfter: after.expanded,
    panelShown: after.panelShown,
    panelHeight: after.panelHeight,
    triggerTop: [round(before.top), round(after.top)],
    triggerShift: round(after.top - before.top),
    componentShift: round(after.componentTop - before.componentTop),
    largestShiftWhileSettling: round(Math.max(0, ...after.tops.map((top) => Math.abs(top - before.top)))),
    scroll: [round(before.scroll), round(after.scroll)],
    scrollShift: round(after.scroll - before.scroll),
    focusVisibleAfter: after.focusVisible,
    settledAfterMs: after.settled,
    animations: after.animations,
  } satisfies Step
}

async function clickTrigger(page: Page) {
  let box = (await page.locator('[data-parity-trigger]').boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
}

function changed(before: Record<string, string>, after: Record<string, string>) {
  return Object.fromEntries(
    Object.keys(before)
      .filter((property) => before[property] !== after[property])
      .map((property) => [property, `${before[property]} → ${after[property]}`]),
  )
}

type Shot = (state: 'closed' | 'open' | 'focus') => Promise<void>

/**
 * Closes every item, then hovers, opens and closes the trigger at `index` by
 * pointer, measuring and photographing the closed and the opened state. Then
 * tabs into the component, photographs the focused trigger, opens and closes
 * it with Enter and Space, and moves focus with the arrow, Home and End keys.
 */
async function interact(page: Page, preview: Locator, spec: ComponentSpec, index: number | null, shot: Shot) {
  if (!spec.trigger || !spec.panel) return { notApplicable: `${spec.name} has no trigger to open` }
  if (index === null) return { notApplicable: 'no trigger is enabled on both sites' }
  // An example may share its preview with one before it, as RemixCN's Basic does with the lead, so drop the focus its keys left.
  await clearFocus(page)
  await page.mouse.move(0, 0)
  let normalized = await closeAll(page, preview, spec)
  let picked = await markTrigger(preview, spec, index)
  if (!picked) return { notApplicable: `no trigger at index ${index}` }
  await placeTrigger(page)
  await settle(preview)
  await shot('closed')
  let closedState = await measureItem(preview, spec)

  await page.mouse.move(0, 0)
  await placeTrigger(page)
  let trigger = page.locator('[data-parity-trigger]')
  let rest = await trigger.evaluate(
    (element, properties) => window.__parity.styles(element, properties),
    hoverProperties,
  )
  let box = (await trigger.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.waitForTimeout(400)
  let hover = changed(
    rest,
    await trigger.evaluate((element, properties) => window.__parity.styles(element, properties), hoverProperties),
  )

  let steps: Step[] = []
  steps.push(await step(page, preview, spec, 'pointer open', () => clickTrigger(page)))
  await page.mouse.move(0, 0)
  await settle(preview)
  await shot('open')
  let openState = await measureItem(preview, spec)
  steps.push(await step(page, preview, spec, 'pointer close', () => clickTrigger(page)))
  await page.mouse.move(0, 0)

  await addSentinel(preview, spec)
  await page.keyboard.press('Tab')
  // Focus rings may fade in, as shadcn's does over 150ms.
  await page.waitForTimeout(400)
  await shot('focus')
  let focus = await preview.evaluate(
    (element, { root, trigger, properties }) => {
      let active = document.activeElement!
      let isTrigger = active.matches(trigger) && element.querySelector(root)!.contains(active)
      if (isTrigger) {
        for (let old of document.querySelectorAll('[data-parity-trigger]')) old.removeAttribute('data-parity-trigger')
        active.setAttribute('data-parity-trigger', '')
      }
      return {
        label: window.__parity.label(active),
        index: [...element.querySelector(root)!.querySelectorAll(trigger)].indexOf(active),
        isTrigger,
        focusVisible: active.matches(':focus-visible'),
        styles: window.__parity.styles(active, properties),
      }
    },
    { root: spec.root, trigger: spec.trigger, properties: focusProperties },
  )
  let keys: Record<string, string> = {}
  if (focus.isTrigger) {
    steps.push(await step(page, preview, spec, 'Enter', () => page.keyboard.press('Enter')))
    steps.push(await step(page, preview, spec, 'Space', () => page.keyboard.press('Space')))
    for (let key of ['ArrowDown', 'End', 'Home', 'ArrowUp']) {
      await page.keyboard.press(key)
      keys[key] = await page.evaluate(() => window.__parity.label(document.activeElement))
    }
  }
  await removeSentinel(page)
  return {
    trigger: picked,
    normalized,
    closed: { styles: closedState.styles, relationships: closedState.relationships },
    open: openState,
    hover,
    focus,
    steps,
    keys,
  }
}

/**
 * Puts two screenshots side by side under a caption and writes them to `file`
 * under `out` as WebP. A side without a screenshot shows `blanks` in a
 * placeholder. When Chromium can't decode a screenshot, it throws an error
 * that names `file` and that side, and writes nothing.
 */
export async function writePair(
  browser: Browser,
  out: string,
  file: string,
  caption: string,
  shots: Partial<Record<Side, Buffer>>,
  blanks: Record<string, string[]>,
) {
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.toString('base64')}` : null]),
  )
  let data = await inContext(browser, { deviceScaleFactor: 1 }, async (context) => {
    let drawn = await (
      await context.newPage()
    ).evaluate(
      async ({ caption, images, blanks }): Promise<{ unreadable: Side } | { webp: string }> => {
        let load = async (source: string | null) => {
          if (!source) return null
          let image = new Image()
          image.src = source
          return image.decode().then(
            () => image,
            () => undefined,
          )
        }
        let [left, right] = await Promise.all([load(images.shadcn), load(images.remixcn)])
        if (left === undefined) return { unreadable: 'shadcn' }
        if (right === undefined) return { unreadable: 'remixcn' }
        let gap = 16
        let head = 52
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
        context.fillText('shadcn Base UI', 4, 42)
        context.fillText('RemixCN', width(left) + gap + 4, 42)
        let draw = (image: HTMLImageElement | null, x: number, text: string[]) => {
          if (image) return context.drawImage(image, x, head)
          context.strokeStyle = '#999999'
          context.strokeRect(x + 0.5, head + 0.5, 319, 119)
          text.forEach((line, index) => context.fillText(line, x + 12, head + 64 + index * 18, 296))
        }
        draw(left, 0, blanks.shadcn)
        draw(right, width(left) + gap, blanks.remixcn)
        return { webp: canvas.toDataURL('image/webp', 0.82) }
      },
      { caption, images, blanks },
    )
    if ('unreadable' in drawn)
      throw new Error(
        `Chromium can't read the ${names[drawn.unreadable]} screenshot for ${file}, so the pair wasn't written`,
      )
    return drawn.webp
  })
  writeFileSync(join(out, file), Buffer.from(data.split(',')[1], 'base64'))
}

function differences(
  shadcn: Record<string, Record<string, string> | null>,
  remixcn: Record<string, Record<string, string> | null>,
) {
  let list: { part: string; property: string; shadcn: string; remixcn: string }[] = []
  for (let part of new Set([...Object.keys(shadcn), ...Object.keys(remixcn)])) {
    let left = shadcn[part]
    let right = remixcn[part]
    if (!left || !right) {
      if (left || right)
        list.push({ part, property: '*', shadcn: left ? 'present' : 'missing', remixcn: right ? 'present' : 'missing' })
      continue
    }
    for (let property of Object.keys(left)) {
      if (left[property] !== right[property])
        list.push({ part, property, shadcn: left[property], remixcn: right[property] })
    }
  }
  return list
}

interface Missing {
  found: false
  reason: string
}

/** A preview without the component's root: its rest screenshot is kept, and nothing that needs the root is measured. */
interface Rootless {
  found: true
  root: false
  reason: string
  /** Whether the dark theme's preview lacked the root too. */
  darkMatches?: boolean
}

function rootless(spec: ComponentSpec): Rootless {
  return {
    found: true,
    root: false,
    reason: `the preview has no ${spec.root}, so its styles, structure, accessibility tree, focus order and interactions aren't measured`,
  }
}

interface Viewed {
  structure: string[]
  accessibility: string | null
  focusOrder: string[]
  /** Whether the dark theme rendered the same structure, accessibility tree and focus order. */
  darkMatches?: boolean
}

type Behavior = Awaited<ReturnType<typeof interact>>
type Styles = Record<string, Record<string, string> | null>
type Trigger = Awaited<ReturnType<typeof listTriggers>>[number]
type Matched = { index: number; labels: Partial<Record<Side, string>> } | { none: string }

/** The screenshots of each example: as shipped, every item closed, the matched item opened, and the trigger focused by Tab. */
const states = ['rest', 'closed', 'open', 'focus'] as const
type State = (typeof states)[number]

/**
 * The first trigger enabled on every site that has the example, so both
 * open the same item. On one site alone, its first enabled trigger. Without
 * triggers on either site, a preview that shows without the component's root
 * gives the reason.
 */
export function matchTrigger(
  triggers: Partial<Record<Side, Trigger[]>>,
  presence: Partial<Record<Side, Presence>> = {},
): Matched {
  let lists = sides.filter((side) => triggers[side]).map((side) => [side, triggers[side]!] as const)
  if (!lists.length) {
    let rootless = sides.filter((side) => presence[side] === 'rootless')
    if (rootless.length) return { none: `no root on ${rootless.map((side) => names[side]).join(' and ')}` }
    return { none: 'no counterpart on either site' }
  }
  let count = Math.min(...lists.map(([, list]) => list.length))
  for (let index = 0; index < count; index++) {
    if (lists.every(([, list]) => list[index].enabled)) {
      return { index, labels: Object.fromEntries(lists.map(([side, list]) => [side, list[index].label])) }
    }
  }
  return { none: 'no trigger at the same place is enabled on both sites' }
}

/** A page opened on one side, with each example's preview marked. */
interface Opened {
  page: Page
  response: Awaited<ReturnType<Page['goto']>>
  present: Map<string, Presence>
}

interface ExampleResult extends ExampleSpec {
  viewports: Record<string, Record<Side, Viewed | Missing | Rootless>>
  combos: Record<
    string,
    {
      pairs: Record<string, string>
      theme: Partial<Record<Side, Theme>>
      matched: Matched | null
      styles: Partial<Record<Side, Styles>>
      styleDifferences: { part: string; property: string; shadcn: string; remixcn: string }[] | null
      openStyleDifferences: { part: string; property: string; shadcn: string; remixcn: string }[] | null
      behavior: Record<Side, Behavior | Missing | Rootless>
    }
  >
}

export interface Capture {
  component: string
  inputs: {
    capturedAt: string
    browser: string
    urls: Record<Side, string>
    builds: Record<string, string>
    remixcnBuild: string
    /** The component's root selector, which a preview must hold to be measured. */
    root: string
    [key: string]: unknown
  }
  examples: ExampleResult[]
}

/** Keeps the light theme's view of an example, and whether the dark theme's matched it. */
function keepView(
  records: Record<Side, Viewed | Missing | Rootless>,
  side: Side,
  theme: Theme,
  view: Viewed | Rootless,
) {
  let light = records[side]
  if (theme === 'light' || !light) {
    records[side] = view
    return
  }
  if (isMissing(light)) return
  let signature = (value: Viewed | Rootless) =>
    isRootless(value) ? 'rootless' : [value.structure, value.accessibility, value.focusOrder]
  light.darkMatches = JSON.stringify(signature(light)) === JSON.stringify(signature(view))
}

/** The text a pair shows for a side without a screenshot. */
function blank(spec: ComponentSpec, value: Behavior | Missing | Rootless | undefined) {
  if (isMissing(value)) return value.reason === 'no counterpart' ? ['No counterpart'] : ['Preview missing']
  if (isRootless(value)) return ['No component root:', spec.root]
  return ['Not captured']
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      examples: { type: 'string' },
    },
  })
  let spec = specs.find((candidate) => candidate.name === positionals[0])
  if (!spec) throw new Error(`Name a component: ${specs.map((candidate) => candidate.name).join(', ')}`)
  let out = resolve(values.out ?? join(tmpdir(), 'parity', spec.name))
  let browser = await chromium.launch()
  try {
    await capture({
      spec,
      browser,
      out,
      origins: { shadcn: values.shadcn, remixcn: values.remixcn },
      only: values.examples?.split(','),
      ref: values.ref,
    })
  } finally {
    await browser.close()
  }
  process.stdout.write(`Wrote ${out}\n`)
}

export interface CaptureOptions {
  spec: ComponentSpec
  /** A Chromium browser the capture opens its pages in. It stays open, with only the contexts it had, also when the capture fails. */
  browser: Browser
  out: string
  /** The origin each spec path is resolved against. */
  origins: Record<Side, string>
  /** Only these example ids, in the spec's order. */
  only?: string[]
  /** The commit the RemixCN origin serves. */
  ref?: string
  log?: (line: string) => void
}

/** Captures a component's examples on both sites, writes capture.json, summary.md, pairs/ and raw/ into `out`, and returns the capture. */
export async function capture({
  spec,
  browser,
  out,
  origins,
  only,
  ref,
  log = (line) => process.stdout.write(`${line}\n`),
}: CaptureOptions): Promise<Capture> {
  for (let folder of ['pairs', 'raw']) mkdirSync(join(out, folder), { recursive: true })
  let urls: Record<Side, string> = {
    shadcn: new URL(spec.shadcnPath, origins.shadcn).href,
    remixcn: new URL(spec.remixcnPath, origins.remixcn).href,
  }
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    viewports,
    themes: 'prefers-color-scheme light and dark, in a fresh context without cookies or storage',
    reducedMotion: 'no-preference',
    deviceScaleFactor: 1,
    triggerTop,
    urls,
    builds: {} as Record<Side, string>,
    remixcnBuild: ref ?? 'the deployed site',
    root: spec.root,
  }
  let examples: ExampleResult[] = spec.examples
    .filter((example) => !only || only.includes(example.id))
    .map((example) => ({ ...example, viewports: {}, combos: {} }))

  for (let viewport of viewports) {
    for (let theme of themes) {
      let combo = `${viewport.name}-${theme}`
      let shots = new Map(examples.map((example) => [example.id, {} as Record<State, Partial<Record<Side, Buffer>>>]))
      let triggers = new Map<string, Partial<Record<Side, Trigger[]>>>(examples.map((example) => [example.id, {}]))
      let presences = new Map<string, Partial<Record<Side, Presence>>>(examples.map((example) => [example.id, {}]))
      for (let example of examples) {
        example.combos[combo] = {
          pairs: {},
          theme: {},
          matched: null,
          styles: {},
          styleDifferences: null,
          openStyleDifferences: null,
          behavior: {} as Record<Side, Behavior | Missing | Rootless>,
        }
        example.viewports[viewport.name] ??= {} as Record<Side, Viewed | Missing | Rootless>
      }
      let take = (example: ExampleSpec, side: Side, state: State, preview: Locator) => async () => {
        let png = await preview.screenshot({ animations: 'disabled' })
        writeFileSync(join(out, 'raw', `${example.id}-${combo}-${state}-${side}.png`), png)
        let states = shots.get(example.id)!
        states[state] ??= {}
        states[state][side] = png
      }
      // Each side and pass gets a fresh context, so the theme and storage start alike, and it closes when the visit ends or fails.
      let visit = <T>(side: Side, use: (opened: Opened) => Promise<T>) =>
        inContext(
          browser,
          {
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          },
          async (context) => {
            await context.addInitScript(installHelpers)
            let page = await context.newPage()
            let response = await page.goto(urls[side], { waitUntil: 'networkidle' })
            await page.evaluate(() => document.fonts.ready)
            await page.waitForFunction(
              () => !document.querySelector('[data-docs-canvas][inert], [data-docs-preview][inert]'),
            )
            let present = new Map<string, Presence>()
            for (let example of examples) {
              let locate = example[side]
              present.set(example.id, locate ? await locatePreview(page, locate, mark(example), spec.root) : 'missing')
            }
            return use({ page, response, present })
          },
        )

      // The shipped defaults: each example as its page renders it.
      for (let side of sides) {
        await visit(side, async ({ page, response, present }) => {
          let html = (await response?.text()) ?? ''
          let headers = response?.headers() ?? {}
          inputs.builds[side] =
            html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? headers['last-modified'] ?? headers.etag ?? 'unknown'

          for (let example of examples) {
            let result = example.combos[combo]
            let presence = present.get(example.id)
            presences.get(example.id)![side] = presence
            if (presence === 'missing') {
              let missing: Missing = {
                found: false,
                reason: example[side] ? 'its preview is missing on the page' : 'no counterpart',
              }
              result.behavior[side] = missing
              example.viewports[viewport.name][side] = missing
              continue
            }
            let preview = page.locator(`[${mark(example)}]`)
            await preview.scrollIntoViewIfNeeded()
            // The previous example's focus walk may end in this preview, which would then show a focus ring at rest.
            await clearFocus(page)
            await take(example, side, 'rest', preview)()
            let luminance = await preview.evaluate((element) => window.__parity.luminance(element))
            result.theme[side] = luminance > 0.5 ? 'light' : 'dark'
            if (presence === 'rootless') {
              result.behavior[side] = rootless(spec)
              keepView(example.viewports[viewport.name], side, theme, rootless(spec))
              continue
            }
            let measured = await measure(preview, spec)
            result.styles[side] = measured.styles
            triggers.get(example.id)![side] = await listTriggers(preview, spec)
            let viewed: Viewed = {
              structure: measured.structure ?? [],
              accessibility: measured.accessibility,
              focusOrder: await focusOrder(page, preview, spec),
            }
            keepView(example.viewports[viewport.name], side, theme, viewed)
          }
        })
      }

      // The matched states: the same item, enabled on both sites, from every item closed.
      for (let example of examples) {
        example.combos[combo].matched = matchTrigger(triggers.get(example.id)!, presences.get(example.id))
      }
      for (let side of sides) {
        await visit(side, async ({ page, present }) => {
          for (let example of examples) {
            let presence = present.get(example.id)
            if (presence === 'rootless') example.combos[combo].behavior[side] = rootless(spec)
            if (presence !== 'found') continue
            let preview = page.locator(`[${mark(example)}]`)
            let matched = example.combos[combo].matched
            example.combos[combo].behavior[side] = await interact(
              page,
              preview,
              spec,
              matched && 'index' in matched ? matched.index : null,
              (state) => take(example, side, state, preview)(),
            )
          }
        })
      }

      for (let example of examples) {
        let result = example.combos[combo]
        for (let state of states) {
          let images = shots.get(example.id)![state]
          if (!images || (!images.shadcn && !images.remixcn)) continue
          let file = `pairs/${example.id}-${combo}-${state}.webp`
          let caption = `${spec.name} · ${example.title} · ${state} · ${theme} · ${viewport.width}×${viewport.height}`
          let blanks = Object.fromEntries(sides.map((side) => [side, blank(spec, result.behavior[side])]))
          await writePair(browser, out, file, caption, images, blanks)
          result.pairs[state] = file
        }
        if (result.styles.shadcn && result.styles.remixcn) {
          result.styleDifferences = differences(result.styles.shadcn, result.styles.remixcn)
        }
        let opened = sides.map((side) => {
          let behavior = result.behavior[side]
          return behavior && !isMissing(behavior) && 'open' in behavior ? (behavior.open?.styles ?? null) : null
        })
        if (opened[0] && opened[1]) result.openStyleDifferences = differences(opened[0], opened[1])
      }
      log(`${combo} done`)
    }
  }

  let result: Capture = { component: spec.name, inputs, examples }
  writeFileSync(join(out, 'capture.json'), `${JSON.stringify(result, null, 1)}\n`)
  writeFileSync(join(out, 'summary.md'), summarize(result))
  return result
}

function isMissing(value: unknown): value is Missing {
  return (value as Missing | undefined)?.found === false
}

function isRootless(value: unknown): value is Rootless {
  return (value as Rootless | undefined)?.root === false
}

/** The capture's results as Markdown tables, for the component's evidence page. */
export function summarize(capture: Capture) {
  let side = (value: Viewed | Missing | Rootless | undefined) =>
    value && !isMissing(value) && !isRootless(value) ? value : null
  let noRoot = (values: Partial<Record<Side, unknown>>) => {
    let lacking = sides.filter((name) => isRootless(values[name]))
    return lacking.length ? `no root on ${lacking.map((name) => names[name]).join(' and ')}` : null
  }
  let shift = (behavior: Behavior | Missing | Rootless | undefined, name: string) => {
    if (isRootless(behavior)) return 'no root'
    if (!behavior || isMissing(behavior)) return 'n/a'
    if ('notApplicable' in behavior) return `n/a: ${behavior.notApplicable}`
    let found = behavior.steps.find((step) => step.step === name)
    if (!found) return `not reached: Tab lands on ${behavior.focus.label}`
    return `${found.componentShift}, ${found.triggerShift}, ${found.scrollShift} (${found.expandedBefore}→${found.expandedAfter})`
  }
  let lines = [
    `# ${capture.component}: capture summary`,
    '',
    `Captured ${capture.inputs.capturedAt} with ${capture.inputs.browser}, by \`bun run parity:capture ${capture.component}\`. [capture.json](capture.json) holds every value.`,
    '',
    `- shadcn: ${capture.inputs.urls.shadcn}, deployment \`${capture.inputs.builds.shadcn}\``,
    `- RemixCN: ${capture.inputs.urls.remixcn}, ${capture.inputs.remixcnBuild}, last modified ${capture.inputs.builds.remixcn}`,
    '',
    '## Example inventory',
    '',
    '| Example | shadcn | RemixCN | Note |',
    '| --- | --- | --- | --- |',
    ...capture.examples.map(
      (example) =>
        `| ${example.title} | ${example.shadcn ? (example.shadcn.heading ? `#${example.shadcn.heading}` : 'lead preview') : 'None'} | ${example.remixcn ? (example.remixcn.selector.match(/"(\w+)"/)?.[1] ?? 'lead preview') : 'None'} | ${example.note ?? ''} |`,
    ),
    '',
    '## Structure, accessibility tree and focus order',
    '',
    'Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.',
    '',
    '| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |',
    '| --- | --- | --- | --- | --- | --- |',
  ]
  for (let example of capture.examples) {
    for (let [viewport, value] of Object.entries(example.viewports)) {
      let left = side(value.shadcn)
      let right = side(value.remixcn)
      let unmeasured = noRoot(value) ?? 'n/a'
      let same = (pick: (viewed: Viewed) => unknown) =>
        left && right ? (JSON.stringify(pick(left)) === JSON.stringify(pick(right)) ? 'yes' : 'no') : unmeasured
      let dark = left && right ? (left.darkMatches && right.darkMatches ? 'yes' : 'no') : unmeasured
      lines.push(
        `| ${example.title} | ${viewport} | ${same((viewed) => viewed.structure)} | ${same((viewed) => viewed.accessibility)} | ${same((viewed) => viewed.focusOrder)} | ${dark} |`,
      )
    }
  }
  lines.push(
    '',
    '## Screenshots, styles and scripted steps',
    '',
    'Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.',
    '',
    "Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.",
    '',
    '| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  )
  for (let example of capture.examples) {
    for (let [combo, result] of Object.entries(example.combos)) {
      let pairs = Object.entries(result.pairs)
        .map(([state, file]) => `[${state}](${file})`)
        .join(', ')
      lines.push(
        `| ${example.title} | ${combo} | ${pairs} | ${result.theme.shadcn ?? '-'} / ${result.theme.remixcn ?? '-'} | ${result.styleDifferences?.length ?? noRoot(result.behavior) ?? 'n/a'}, ${result.openStyleDifferences?.length ?? noRoot(result.behavior) ?? 'n/a'} | ${shift(result.behavior.shadcn, 'pointer open')} | ${shift(result.behavior.remixcn, 'pointer open')} | ${shift(result.behavior.shadcn, 'Enter')} | ${shift(result.behavior.remixcn, 'Enter')} |`,
      )
    }
  }
  lines.push(
    '',
    '## Matched states',
    '',
    'Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger\'s `aria-controls` names the panel and the panel\'s `aria-labelledby` names the trigger.',
    '',
    '| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  )
  let both = (result: ExampleResult['combos'][string], pick: (behavior: Interacted) => string) =>
    sides
      .map((name) => {
        let behavior = result.behavior[name]
        if (isRootless(behavior)) return 'no root'
        if (!behavior || isMissing(behavior)) return '-'
        return 'notApplicable' in behavior && behavior.notApplicable ? 'n/a' : pick(behavior as Interacted)
      })
      .join(' / ')
  for (let example of capture.examples) {
    for (let [combo, result] of Object.entries(example.combos)) {
      let matched = result.matched
      let item = !matched
        ? 'n/a'
        : 'none' in matched
          ? `none: ${matched.none}`
          : `#${matched.index + 1}: ${sides.map((name) => cell(matched.labels[name] ?? '-')).join(' / ')}`
      lines.push(
        `| ${example.title} | ${combo} | ${item} | ${both(result, (behavior) => String(behavior.normalized.stillOpen.length))} | ${both(result, (behavior) => String(behavior.open.relationships.panelsShown))} | ${both(result, (behavior) => describePanel(behavior.open.relationships))} | ${both(result, (behavior) => cell(focusRing(behavior.focus.styles)))} |`,
      )
    }
  }
  let unmeasured = capture.examples.flatMap((example) =>
    Object.entries(example.combos).flatMap(([combo, result]) =>
      sides
        .filter((name) => isRootless(result.behavior[name]))
        .map(
          (name) =>
            `| ${example.title} | ${combo} | ${names[name]} | ${result.pairs.rest ? `[rest](${result.pairs.rest})` : '-'} |`,
        ),
    ),
  )
  if (unmeasured.length) {
    lines.push(
      '',
      "## Previews without the component's root",
      '',
      `These previews show on the page but don't hold the component's root, \`${cell(capture.inputs.root)}\`. Their rest screenshots are kept. Their styles, structure, accessibility tree, focus order and interactions need the root, so they aren't measured, and their cells above read "no root".`,
      '',
      '| Example | Combination | Site | Screenshot |',
      '| --- | --- | --- | --- |',
      ...unmeasured,
    )
  }
  return `${lines.join('\n')}\n`
}

type Interacted = Extract<Behavior, { steps: unknown }> & {
  normalized: { stillOpen: string[] }
  open: Awaited<ReturnType<typeof measureItem>>
  focus: { styles: Record<string, string> }
}

function cell(text: string) {
  return text.replaceAll('|', '\\|')
}

function describePanel(relationships: Awaited<ReturnType<typeof measureItem>>['relationships']) {
  let linked = relationships.triggerControlsPanel && relationships.panelLabelledByTrigger ? 'linked' : 'not linked'
  return `${relationships.panelShown ? `${relationships.panelHeight}px` : 'hidden'}, ${relationships.panelRole ?? 'no role'}, ${linked}`
}

/** The outline and the box-shadow layers that draw something. */
function focusRing(styles: Record<string, string>) {
  let layers = (styles['box-shadow'] ?? 'none')
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => layer !== 'none' && !/rgba\([^)]*, 0\)/.test(layer))
  let outline = styles.outline && styles.outline !== 'none' ? `outline ${styles.outline}` : ''
  return [outline, ...layers.map((layer) => `shadow ${layer}`)].filter(Boolean).join('; ') || 'none'
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
