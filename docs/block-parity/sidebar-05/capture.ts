// Compares one block on shadcn's public site and on RemixCN in headless
// Chromium, at 1280×800, 768×1024 and 390×844 in light and dark, on the
// standalone page and in the gallery's frame. For each, it saves a screenshot
// of every state, the computed styles and boxes of the block's matching parts,
// the rendered structure, the accessibility tree and the focus order. The
// states are the page as it loads, its search field focused and typed in, its
// sections toggled by pointer and by keyboard, a row under the pointer, every
// section open with the content scrolled by the wheel, the sidebar collapsed
// and opened again with each frame of its movement, and the search submitted
// with Enter. Below 768px, the same states run in the drawer, with its
// structure, accessibility tree, every Tab stop, and its movement as it opens
// and closes. It reaches external sites, so no check lane runs it.
//
// Usage: node --import remix/node-tsx docs/block-parity/sidebar-05/capture.ts <block>
//   --side shadcn|remixcn --label <name> [--standalone <url>] [--gallery <url>]
//   [--out <dir>] [--only <part of a combination, such as standalone-phone>]
// Writes <out>/<label>/capture.json and its screenshots under <out>/<label>/raw/.
// Then `pairs.ts` puts the shadcn, before and after screenshots side by side.
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Frame, Locator, Page } from 'playwright'

import { parts, sections } from './parts.ts'
import type { Side } from './parts.ts'

export const windows = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'phone', width: 390, height: 844 },
] as const
export const themes = ['light', 'dark'] as const
export const views = ['standalone', 'gallery'] as const

const drawer = '[data-slot=sidebar][data-mobile]'
const collapseParts = {
  container: '[data-slot=sidebar-container]',
  gap: '[data-slot=sidebar-gap]',
  inset: '[data-slot=sidebar-inset]',
}
const drawerParts = { sheet: drawer }

const properties = [
  'display',
  'width',
  'height',
  'padding',
  'margin',
  'gap',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'color',
  'background-color',
  'border-top',
  'border-right',
  'border-bottom',
  'border-left',
  'border-radius',
  'box-shadow',
  'outline',
  'outline-offset',
  'opacity',
  'cursor',
  'overflow',
]

function installHelpers() {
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
  let styles = (element: Element, names: string[]) => {
    let computed = getComputedStyle(element)
    return Object.fromEntries(
      names.map((name) => {
        let value = normalize(computed.getPropertyValue(name))
        if (name.startsWith('border-') && name !== 'border-radius' && (value.startsWith('0px') || / none /.test(value)))
          value = 'none'
        if (name === 'outline' && / none /.test(` ${value} `)) value = 'none'
        return [name, value]
      }),
    )
  }
  let box = (element: Element) => {
    let rect = element.getBoundingClientRect()
    let round = (value: number) => Math.round(value * 100) / 100
    return { x: round(rect.x), y: round(rect.y), width: round(rect.width), height: round(rect.height) }
  }
  let label = (element: Element | null) => {
    if (!element) return 'nothing'
    if (element === document.body || element === document.documentElement) return element.tagName.toLowerCase()
    let slot = element.getAttribute('data-slot')
    let role = element.getAttribute('role')
    let text = (element.getAttribute('aria-label') ?? element.textContent ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40)
    return `${element.tagName.toLowerCase()}${role ? ` role=${role}` : ''}${slot ? `[${slot}]` : ''}${text ? ` "${text}"` : ''}`
  }
  let kept =
    /^(role|aria-.+|data-slot|data-state|data-open|data-closed|data-panel-open|data-active|data-collapsible|data-mobile|data-side|data-variant|data-size|hidden|open|disabled|type|tabindex|href|name|placeholder|for|id)$/
  let outline = (root: Element) => {
    let lines: string[] = []
    let walk = (element: Element, depth: number) => {
      let tag = element.tagName.toLowerCase()
      if (tag === 'script' || tag === 'style' || tag === 'template') return
      let attributes = [...element.attributes]
        .filter((attribute) => kept.test(attribute.name))
        .map((attribute) => {
          let value = /^(aria-(controls|labelledby|describedby)|id|for)$/.test(attribute.name)
            ? '<id>'
            : attribute.value
          return value === '' ? attribute.name : `${attribute.name}=${value}`
        })
      if (tag === 'svg') {
        let rect = element.getBoundingClientRect()
        let icon = [...element.classList].find((name) => name.startsWith('lucide-')) ?? 'drawn'
        attributes.push(
          `icon=${icon}`,
          `size=${element.checkVisibility() ? `${Math.round(rect.width)}×${Math.round(rect.height)}` : 'hidden'}`,
        )
      }
      let own = [...element.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent!.trim())
        .filter(Boolean)
        .join(' ')
      lines.push(
        `${'  '.repeat(depth)}${tag}${attributes.length ? ` ${attributes.join(' ')}` : ''}${own ? ` "${own}"` : ''}`,
      )
      if (tag === 'svg') return
      for (let child of element.children) walk(child, depth + 1)
    }
    walk(root, 0)
    return lines
  }
  let background = () => {
    for (let element of [document.body, document.documentElement]) {
      let color = rgb(getComputedStyle(element).backgroundColor)
      if (!color.startsWith('rgba')) return color
    }
    return 'rgb(255, 255, 255)'
  }
  let slot = (element: Element | null) => {
    if (!element) return 'nothing'
    let name = element.getAttribute('data-slot')
    return `${element.tagName.toLowerCase()}${name ? `[${name}]` : ''}`
  }
  let shown = (selector: string) =>
    [...document.querySelectorAll(selector)].find((node) => node.checkVisibility()) ?? null
  // shadcn's sheet dims the page with an overlay element, a native modal dialog with its ::backdrop.
  let backdrop = () => {
    let overlay = shown('[data-slot=sheet-overlay]')
    let modal = [...document.querySelectorAll('dialog')].find((node) => node.matches(':modal'))
    let style = overlay ? getComputedStyle(overlay) : modal ? getComputedStyle(modal, '::backdrop') : null
    return style ? `${rgb(style.backgroundColor)} opacity ${style.opacity}` : null
  }
  let visibleLinks = () =>
    [...document.querySelectorAll('[data-slot=sidebar-content] a')].filter((node) => node.checkVisibility()).length
  Object.assign(window, {
    __block: { rgb, normalize, styles, box, label, outline, background, slot, shown, backdrop, visibleLinks },
  })
}

interface Helpers {
  styles(element: Element, names: string[]): Record<string, string>
  box(element: Element): { x: number; y: number; width: number; height: number }
  label(element: Element | null): string
  outline(root: Element): string[]
  background(): string
  slot(element: Element | null): string
  shown(selector: string): Element | null
  backdrop(): string | null
  visibleLinks(): number
}

interface Motion {
  done: boolean
  samples: Record<string, unknown>[]
  animations: Record<string, { target: string; property: string; duration: unknown; delay: number; easing: string }>
}

declare global {
  interface Window {
    __block: Helpers
    __motion: Motion
    __parityMarker?: boolean
  }
}

/** Waits until fonts load and the page stops changing for two frames. */
async function settle(frame: Frame) {
  await frame.evaluate(() => document.fonts.ready)
  await frame.evaluate(
    () =>
      new Promise<void>((done) => {
        let timer = setTimeout(done, 3000)
        Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => {}))).then(() =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              clearTimeout(timer)
              done()
            }),
          ),
        )
      }),
  )
}

/** The styles and box of every part the block's map names, in the frame that shows the block. */
async function measure(frame: Frame, side: Side) {
  return frame.evaluate(
    ({ map, names }) => {
      let result: Record<string, unknown> = {}
      for (let [part, selector] of Object.entries(map)) {
        let matches = [...document.querySelectorAll(selector)]
        let element = matches.find((match) => match.checkVisibility()) ?? matches[0]
        result[part] = element
          ? {
              ...window.__block.styles(element, names),
              box: window.__block.box(element),
              shown: element.checkVisibility(),
            }
          : null
      }
      return result
    },
    { map: parts[side], names: properties },
  )
}

/** Each section's trigger, its state and which of its icons shows. */
async function sectionStates(frame: Frame, side: Side) {
  return frame.evaluate(
    ({ trigger }) =>
      [...document.querySelectorAll(trigger)].map((element) => {
        let details = element.closest('details')
        let icons = [...element.querySelectorAll('svg')].filter((icon) => icon.checkVisibility())
        return {
          name: element.textContent!.trim(),
          expanded: details ? details.open : element.getAttribute('aria-expanded') === 'true',
          // Plus has a vertical stroke and minus doesn't, whichever library drew them.
          icons: icons.map((icon) =>
            [...icon.querySelectorAll('path, line')].some((path) => /v14|V19|y1="5"/.test(path.outerHTML))
              ? 'plus'
              : 'minus',
          ),
        }
      }),
    { trigger: sections[side] },
  )
}

/** Each Tab stop until focus leaves the page or comes back to the first stop, at most `limit`. */
async function tabStops(page: Page, frame: Frame, limit: number, inside?: string, first?: string) {
  let order: string[] = first ? [first] : []
  for (let index = order.length; index < limit; index++) {
    await page.keyboard.press('Tab')
    let stop = await frame.evaluate((selector) => {
      let active = document.activeElement
      let label = window.__block.label(active)
      return selector && active && !active.closest(selector) ? `${label} (outside)` : label
    }, inside)
    if (stop.startsWith('body') || stop === 'nothing' || stop === order[0]) {
      order.push(stop.startsWith('body') || stop === 'nothing' ? 'leaves the page' : `back to ${stop}`)
      break
    }
    order.push(stop)
  }
  return order
}

/**
 * Every Tab stop from the start of the block's document. A click can't start
 * there in the gallery, where the parent page may take it, so a focusable
 * point outside the Tab order goes first in the body until the first Tab.
 */
async function focusOrder(page: Page, frame: Frame) {
  await frame.evaluate(() => {
    ;(document.activeElement as HTMLElement | null)?.blur()
    window.scrollTo(0, 0)
    let start = document.createElement('span')
    start.tabIndex = -1
    start.setAttribute('data-parity-start', '')
    document.body.prepend(start)
    start.focus()
  })
  await page.keyboard.press('Tab')
  let first = await frame.evaluate(() => {
    document.querySelector('[data-parity-start]')?.remove()
    return window.__block.label(document.activeElement)
  })
  if (first === 'body' || first === 'nothing') return ['leaves the page']
  return tabStops(page, frame, 60, undefined, first)
}

/**
 * Runs `act` while it samples the named parts' boxes and opacity, and the
 * page's backdrop, on every frame for a second, keeping each sample that
 * differs from the last. It also lists every animation and transition that
 * ran: its element, property, duration, delay and easing.
 */
async function watchMotion(frame: Frame, targets: Record<string, string>, act: () => Promise<unknown>) {
  await frame.evaluate((targets) => {
    let motion: Motion = { done: false, samples: [], animations: {} }
    window.__motion = motion
    let start = performance.now()
    let last = ''
    let sample = () => {
      let t = Math.round(performance.now() - start)
      let parts: Record<string, unknown> = {}
      for (let [name, selector] of Object.entries(targets)) {
        let element = window.__block.shown(selector)
        parts[name] = element
          ? { ...window.__block.box(element), opacity: getComputedStyle(element).opacity }
          : 'hidden'
      }
      parts.backdrop = window.__block.backdrop()
      let key = JSON.stringify(parts)
      if (key !== last) motion.samples.push({ t, ...parts })
      last = key
      for (let animation of document.getAnimations()) {
        let effect = animation.effect as KeyframeEffect | null
        let property =
          'transitionProperty' in animation
            ? (animation as CSSTransition).transitionProperty
            : 'animationName' in animation
              ? `animation ${(animation as CSSAnimation).animationName}`
              : 'script animation'
        let target = `${window.__block.slot(effect?.target ?? null)}${effect?.pseudoElement ?? ''}`
        let timing = effect?.getTiming()
        motion.animations[`${target} ${property}`] ??= {
          target,
          property,
          duration: timing?.duration ?? null,
          delay: timing?.delay ?? 0,
          easing: timing?.easing ?? '',
        }
      }
      if (t < 1000) requestAnimationFrame(sample)
      else motion.done = true
    }
    sample()
  }, targets)
  await act()
  let motion = await frame.evaluate(
    () =>
      new Promise<Motion>((done) => {
        let check = () => (window.__motion.done ? done(window.__motion) : requestAnimationFrame(check))
        check()
      }),
  )
  return { animations: Object.values(motion.animations), samples: motion.samples }
}

/** Waits until an element's scroll position holds for five frames. */
async function scrollSettled(frame: Frame, selector: string) {
  await frame.evaluate(
    (selector) =>
      new Promise<void>((done) => {
        let element = window.__block.shown(selector)!
        let last = -1
        let still = 0
        let timer = setTimeout(done, 3000)
        let check = () => {
          still = element.scrollTop === last ? still + 1 : 0
          last = element.scrollTop
          if (still >= 5) {
            clearTimeout(timer)
            done()
          } else requestAnimationFrame(check)
        }
        check()
      }),
    selector,
  )
}

/**
 * Opens every closed section with the pointer, then scrolls the visible
 * content from its top with the mouse wheel, as a reader with a long menu
 * would.
 */
async function overflow(
  page: Page,
  frame: Frame,
  side: Side,
  reposition: () => Promise<void>,
  reach: (target: Locator) => Promise<void>,
) {
  let triggers = frame.locator(sections[side]).filter({ visible: true })
  let states = await sectionStates(frame, side)
  for (let [index, state] of states.entries()) {
    if (state.expanded) continue
    await reach(triggers.nth(index))
    await triggers.nth(index).click()
  }
  await settle(frame)
  let content = '[data-slot=sidebar-content]'
  let before = await frame.evaluate((selector) => {
    let element = window.__block.shown(selector)!
    element.scrollTop = 0
    return { client: element.clientHeight, scroll: element.scrollHeight }
  }, content)
  await reposition()
  await frame
    .locator(content)
    .filter({ visible: true })
    .first()
    .hover({ position: { x: 40, y: 80 } })
  let pageBefore = await page.evaluate(() => window.scrollY)
  await page.mouse.wheel(0, 2000)
  await scrollSettled(frame, content)
  let after = await frame.evaluate((selector) => {
    let element = window.__block.shown(selector)!
    let style = getComputedStyle(element)
    return { top: element.scrollTop, overflowY: style.overflowY, scrollbar: style.scrollbarWidth }
  }, content)
  return {
    sections: (await sectionStates(frame, side)).filter((state) => state.expanded).length,
    ...before,
    ...after,
    reachedEnd: Math.abs(after.top - (before.scroll - before.client)) <= 1,
    pageScrolled: (await page.evaluate(() => window.scrollY)) !== pageBefore,
  }
}

/**
 * Types into the search field and presses Enter: what the form says it sends,
 * the request the page makes, whether the document reloads, and what the
 * field and the menu show afterwards.
 */
async function submitSearch(page: Page, frame: Frame) {
  let input = frame.locator('[data-slot=sidebar-input]').filter({ visible: true }).first()
  let form = await input.evaluate((node) => {
    let field = node as HTMLInputElement
    let form = field.form
    window.__parityMarker = true
    return {
      form: form
        ? {
            role: form.getAttribute('role'),
            landmark: form.getAttribute('role') === 'search' || form.closest('search') !== null,
            method: form.method,
            action: form.getAttribute('action'),
          }
        : null,
      field: { name: field.name || null, type: field.type, label: field.labels?.[0]?.textContent?.trim() ?? null },
      linksBefore: window.__block.visibleLinks(),
    }
  })
  await input.click()
  await page.keyboard.type('Rout')
  let linksTyped = await frame.evaluate(() => window.__block.visibleLinks())
  let request = page
    .waitForRequest(
      (candidate) => {
        try {
          return candidate.frame() === frame && ['document', 'fetch', 'xhr'].includes(candidate.resourceType())
        } catch {
          return false
        }
      },
      { timeout: 5000 },
    )
    .catch(() => null)
  await page.keyboard.press('Enter')
  let sent = await request
  if (sent) await sent.response().catch(() => null)
  if (sent?.isNavigationRequest())
    await frame.waitForFunction(() => !window.__parityMarker && document.readyState === 'complete', null, {
      timeout: 15000,
    })
  await frame.waitForSelector('[data-slot=sidebar-wrapper]')
  await settle(frame)
  let url = sent ? new URL(sent.url()) : null
  return {
    ...form,
    linksTyped,
    request: sent
      ? {
          method: sent.method(),
          type: sent.resourceType(),
          navigation: sent.isNavigationRequest(),
          sent: sent.url().slice(url!.origin.length),
          query: Object.fromEntries(url!.searchParams),
        }
      : 'none within 5 seconds',
    after: await frame.evaluate(() => {
      let field = window.__block.shown('[data-slot=sidebar-input]') as HTMLInputElement | null
      return {
        reloaded: !window.__parityMarker,
        query: location.search,
        fieldValue: field?.value ?? null,
        links: window.__block.visibleLinks(),
        drawerOpen: window.__block.shown('[data-slot=sidebar][data-mobile]') !== null,
      }
    }),
  }
}

interface Shot {
  state: string
  file: string
}

/**
 * Scrolls the gallery's page so a part deep in its frame sits just below the
 * header that stays at the top, since the frame is taller than the window.
 */
async function reachIn(iframe: Locator, target: Locator) {
  await target.scrollIntoViewIfNeeded()
  let top = await target.evaluate((node) => node.getBoundingClientRect().top)
  await iframe.evaluate((element, top) => {
    let header = [...document.querySelectorAll('header')].find((node) =>
      ['sticky', 'fixed'].includes(getComputedStyle(node).position),
    )
    let offset = header ? header.getBoundingClientRect().bottom : 0
    window.scrollBy({ top: element.getBoundingClientRect().top + top - offset - 40, behavior: 'instant' })
  }, top)
}

/**
 * Puts the gallery's frame just below the header that stays at the top of the
 * page, where a pointer reaches its parts. A screenshot of the frame scrolls
 * the page, so each one places it again.
 */
async function place(iframe: Locator) {
  await iframe.evaluate((element) => {
    let header = [...document.querySelectorAll('header')].find((node) =>
      ['sticky', 'fixed'].includes(getComputedStyle(node).position),
    )
    let offset = header ? header.getBoundingClientRect().bottom : 0
    window.scrollBy({ top: element.getBoundingClientRect().top - offset, behavior: 'instant' })
  })
}

async function blockFrame(page: Page, view: (typeof views)[number], url: string, block: string) {
  await page.goto(url, { waitUntil: 'load' })
  if (view === 'standalone') {
    await settle(page.mainFrame())
    return { frame: page.mainFrame(), element: null }
  }
  let iframe = page.locator(`iframe[src*="/${block}"]`).first()
  await iframe.waitFor({ state: 'attached' })
  await settle(page.mainFrame())
  if (!(await iframe.isVisible())) {
    // Below its md breakpoint, shadcn's gallery shows a picture of the block in place of its frame.
    let entry = page.locator(`[id="${block}"]`).first()
    await entry.scrollIntoViewIfNeeded()
    await settle(page.mainFrame())
    return { frame: null, element: entry }
  }
  await iframe.scrollIntoViewIfNeeded()
  let handle = await iframe.elementHandle()
  let frame = (await handle!.contentFrame())!
  await frame.waitForLoadState('load')
  await frame.waitForSelector('[data-slot=sidebar-wrapper]')
  await settle(frame)
  await place(iframe)
  return { frame, element: iframe }
}

export async function capture(options: {
  browser: Browser
  block: string
  side: Side
  urls: Partial<Record<(typeof views)[number], string>>
  out: string
  only?: string
}) {
  let { browser, block, side, urls, out, only } = options
  mkdirSync(join(out, 'raw'), { recursive: true })
  let records: Record<string, unknown>[] = []
  for (let view of views) {
    let url = urls[view]
    if (!url) continue
    for (let size of windows) {
      for (let theme of themes) {
        let combo = `${view}-${size.name}-${theme}`
        if (only && !combo.includes(only)) continue
        let context = await browser.newContext({
          viewport: { width: size.width, height: size.height },
          colorScheme: theme,
          reducedMotion: 'no-preference',
          deviceScaleFactor: 1,
        })
        try {
          await context.addInitScript(installHelpers)
          let page = await context.newPage()
          let shots: Shot[] = []
          let shoot = async (state: string, element: Locator | null) => {
            let file = `raw/${combo}-${state}.png`
            let image = element ? await element.screenshot({ animations: 'disabled' }) : await page.screenshot()
            if (element && (await element.evaluate((node) => node.tagName === 'IFRAME'))) await place(element)
            writeFileSync(join(out, file), image)
            shots.push({ state, file })
          }
          let record: Record<string, unknown> = { view, window: size.name, theme, url }

          let found = await blockFrame(page, view, url, block)
          if (!found.frame) {
            record.frameShown = false
            record.entryWidth = (await found.element.boundingBox())?.width
            record.entryImage = await found.element.evaluate((node) => {
              let image = [...node.querySelectorAll('img')].find((candidate) => candidate.checkVisibility())
              return image ? image.currentSrc.replace(/[?&]dpl=[^&]*/, '') : null
            })
            await shoot('rest', found.element)
            record.shots = shots
            records.push(record)
            console.log(`${side} ${combo}: no frame`)
            continue
          }
          let { frame, element } = found
          record.frameShown = true
          // Focus and screenshots scroll the gallery's page, so each step places its frame again.
          let reposition = () => (element ? place(element) : Promise.resolve())
          let reach = (target: Locator) => (element ? reachIn(element, target) : Promise.resolve())
          record.frameWidth = element ? (await element.boundingBox())?.width : size.width
          record.frameHeight = element ? (await element.boundingBox())?.height : size.height
          record.background = await frame.evaluate(() => window.__block.background())
          record.font = await frame.evaluate(() => getComputedStyle(document.body).fontFamily)
          record.rest = await measure(frame, side)
          record.sections = await sectionStates(frame, side)
          record.structure = await frame.evaluate(() =>
            window.__block.outline(document.querySelector('[data-slot=sidebar-wrapper]')!),
          )
          record.aria = await frame.locator('[data-slot=sidebar-wrapper]').ariaSnapshot()
          record.contentScroll = await frame.evaluate(() => {
            let content = [...document.querySelectorAll('[data-slot=sidebar-content]')].find((node) =>
              node.checkVisibility(),
            )
            return content ? { client: content.clientHeight, scroll: content.scrollHeight } : null
          })
          await shoot('rest', element)

          record.focusOrder = await focusOrder(page, frame)

          let mobile = await frame.evaluate(() => innerWidth < 768)
          record.frameInnerWidth = await frame.evaluate(() => innerWidth)
          if (!mobile) {
            // The search field, focused with the pointer.
            await reposition()
            await frame.locator('[data-slot=sidebar-input]').first().click()
            record.searchFocus = await frame.evaluate(
              (names) => {
                let input = document.querySelector('[data-slot=sidebar-input]')!
                return { focused: document.activeElement === input, ...window.__block.styles(input, names) }
              },
              ['outline', 'outline-offset', 'box-shadow', 'border-top', 'background-color'],
            )
            await page.keyboard.type('Rout')
            record.searchTyped = await sectionStates(frame, side)
            await shoot('search', element)
            await page.keyboard.press('Control+A')
            await page.keyboard.press('Backspace')
            await frame.evaluate(() => (document.activeElement as HTMLElement).blur())

            // Sections by pointer: open the first, close the second.
            await reposition()
            let triggers = frame.locator(sections[side])
            await triggers.nth(0).click()
            await triggers.nth(1).click()
            await settle(frame)
            record.pointer = await sectionStates(frame, side)
            record.pointerFocus = await frame.evaluate(() => window.__block.label(document.activeElement))
            await page.mouse.move(0, 0)
            await shoot('pointer', element)

            // Hover a trigger.
            await reposition()
            await triggers.nth(2).hover()
            await settle(frame)
            record.hover = await triggers
              .nth(2)
              .evaluate((node, names) => window.__block.styles(node, names), ['color', 'background-color', 'cursor'])
            let sub = frame.locator('[data-slot=sidebar-menu-sub-button]').first()
            await reposition()
            await sub.hover()
            await settle(frame)
            record.subHover = await sub.evaluate(
              (node, names) => window.__block.styles(node, names),
              ['color', 'background-color', 'cursor', 'text-decoration-line'],
            )
            await page.mouse.move(0, 0)

            // Sections by keyboard: Enter opens Getting Started's neighbor, Space closes it again.
            await reposition()
            await triggers.nth(3).focus()
            await page.keyboard.press('Shift+Tab')
            await page.keyboard.press('Tab')
            record.triggerFocus = await triggers
              .nth(3)
              .evaluate(
                (node, names) => ({ focused: document.activeElement === node, ...window.__block.styles(node, names) }),
                ['outline', 'outline-offset', 'box-shadow', 'background-color'],
              )
            await page.keyboard.press('Enter')
            await settle(frame)
            record.keyboardEnter = await sectionStates(frame, side)
            await shoot('keyboard', element)
            await page.keyboard.press(' ')
            await settle(frame)
            record.keyboardSpace = await sectionStates(frame, side)

            // Every section open, the content scrolled with the wheel.
            record.overflow = await overflow(page, frame, side, reposition, reach)
            await page.mouse.move(0, 0)
            await shoot('overflow', element)

            // Collapse with the trigger, and watch the sidebar move.
            await reposition()
            let trigger = frame.locator('[data-slot=sidebar-trigger]')
            await trigger.hover()
            record.collapseMotion = await watchMotion(frame, collapseParts, () => trigger.click())
            await settle(frame)
            record.collapsed = await frame.evaluate(() => {
              let sidebar = document.querySelector('[data-slot=sidebar]')!
              return {
                state: sidebar.getAttribute('data-state'),
                collapsible: sidebar.getAttribute('data-collapsible'),
                container: window.__block.box(document.querySelector('[data-slot=sidebar-container]')!),
                inset: window.__block.box(document.querySelector('[data-slot=sidebar-inset]')!),
              }
            })
            record.collapsedFocus = await frame.evaluate(() => window.__block.label(document.activeElement))
            await page.mouse.move(0, 0)
            await shoot('collapsed', element)
            record.reopenMotion = await watchMotion(frame, collapseParts, () => page.keyboard.press('Control+b'))
            await settle(frame)
            record.reopened = await frame.evaluate(() =>
              document.querySelector('[data-slot=sidebar]')!.getAttribute('data-state'),
            )

            // Type in the search field and press Enter.
            await reposition()
            record.searchSubmit = await submitSearch(page, frame)
          } else {
            // The drawer, opened with the trigger while the motion is watched.
            await reposition()
            let trigger = frame.locator('[data-slot=sidebar-trigger]')
            await trigger.hover()
            record.drawerOpenMotion = await watchMotion(frame, drawerParts, async () => {
              await trigger.click()
              await frame.waitForSelector(drawer, { state: 'visible' })
            })
            await settle(frame)
            record.drawer = await frame.evaluate(() => {
              let sheet = [...document.querySelectorAll('[data-slot=sidebar][data-mobile]')].find((node) =>
                node.checkVisibility(),
              )!
              let dialog = sheet.closest('[role=dialog], dialog') ?? sheet
              return {
                tag: dialog.tagName.toLowerCase(),
                role: dialog.getAttribute('role'),
                modal: dialog.getAttribute('aria-modal'),
                name: dialog.getAttribute('aria-label') ?? dialog.getAttribute('aria-labelledby'),
                nativeModal: dialog.matches(':modal'),
                // How the page behind leaves the accessibility tree: inert, aria-hidden, or a native modal's top layer.
                pageBehind: (() => {
                  let inset = document.querySelector('[data-slot=sidebar-inset]')!
                  if (inset.closest('[inert]')) return 'inert'
                  if (inset.closest('[aria-hidden=true]')) return 'aria-hidden'
                  return dialog.matches(':modal') ? 'outside the modal dialog' : 'exposed'
                })(),
                backdrop: window.__block.backdrop(),
                box: window.__block.box(sheet),
                styles: window.__block.styles(sheet, [
                  'width',
                  'background-color',
                  'padding',
                  'box-shadow',
                  'border-right',
                ]),
                focus: window.__block.label(document.activeElement),
              }
            })
            record.drawerParts = await measure(frame, side)
            record.drawerStructure = await frame.evaluate(
              (selector) => window.__block.outline(window.__block.shown(selector)!),
              drawer,
            )
            record.drawerAria = await frame.locator(drawer).filter({ visible: true }).first().ariaSnapshot()
            record.drawerSections = await sectionStates(frame, side)
            // Every Tab stop from the focus the drawer gives first, until it comes back round.
            record.drawerFocusOrder = await tabStops(page, frame, 40, drawer)
            await page.mouse.move(0, 0)
            await shoot('drawer', element)

            // The search field in the drawer, focused with the pointer and typed in.
            await reposition()
            let input = frame.locator('[data-slot=sidebar-input]').filter({ visible: true }).first()
            await input.click()
            await page.keyboard.type('Rout')
            record.drawerSearch = await frame.evaluate(
              (names) => {
                let input = window.__block.shown('[data-slot=sidebar-input]') as HTMLInputElement
                return {
                  focused: document.activeElement === input,
                  value: input.value,
                  links: window.__block.visibleLinks(),
                  ...window.__block.styles(input, names),
                }
              },
              ['outline', 'outline-offset', 'box-shadow', 'border-top', 'background-color'],
            )
            await page.mouse.move(0, 0)
            await shoot('drawer-search', element)
            await page.keyboard.press('Control+A')
            await page.keyboard.press('Backspace')

            // Sections in the drawer by pointer: open the first, close the second.
            await reposition()
            let triggers = frame.locator(sections[side]).filter({ visible: true })
            await triggers.nth(0).click()
            await triggers.nth(1).click()
            await settle(frame)
            record.drawerPointer = await sectionStates(frame, side)
            await shoot('drawer-pointer', element)

            // Sections in the drawer by keyboard: Enter opens Architecture, Space closes it again.
            await reposition()
            await triggers.nth(3).focus()
            await page.keyboard.press('Shift+Tab')
            await page.keyboard.press('Tab')
            record.drawerTriggerFocus = await triggers
              .nth(3)
              .evaluate(
                (node, names) => ({ focused: document.activeElement === node, ...window.__block.styles(node, names) }),
                ['outline', 'outline-offset', 'box-shadow', 'background-color'],
              )
            await page.keyboard.press('Enter')
            await settle(frame)
            record.drawerKeyboardEnter = await sectionStates(frame, side)
            await shoot('drawer-keyboard', element)
            await page.keyboard.press(' ')
            await settle(frame)
            record.drawerKeyboardSpace = await sectionStates(frame, side)

            // Every section open in the drawer, its content scrolled with the wheel.
            record.drawerOverflow = await overflow(page, frame, side, reposition, reach)
            await page.mouse.move(0, 0)
            await shoot('drawer-overflow', element)

            // Escape closes it, while the motion is watched.
            record.drawerCloseMotion = await watchMotion(frame, drawerParts, () => page.keyboard.press('Escape'))
            await settle(frame)
            record.drawerClosedFocus = await frame.evaluate(() => window.__block.label(document.activeElement))
            record.drawerClosed = await frame.evaluate(
              () =>
                ![...document.querySelectorAll('[data-slot=sidebar][data-mobile]')].some((node) =>
                  node.checkVisibility(),
                ),
            )

            // Open it again, type in its search field and press Enter.
            await reposition()
            await trigger.click()
            await frame.waitForSelector(drawer, { state: 'visible' })
            await settle(frame)
            record.drawerSubmit = await submitSearch(page, frame)
          }
          record.shots = shots
          records.push(record)
        } finally {
          await context.close()
        }
        console.log(`${side} ${combo}`)
      }
    }
  }
  writeFileSync(join(out, 'capture.json'), JSON.stringify(records, null, 2) + '\n')
  return records
}

if (import.meta.main) {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      side: { type: 'string' },
      label: { type: 'string' },
      standalone: { type: 'string' },
      gallery: { type: 'string' },
      out: { type: 'string', default: join(tmpdir(), 'block-parity') },
      only: { type: 'string' },
    },
  })
  let side = values.side as Side
  let browser = await chromium.launch()
  try {
    await capture({
      browser,
      block: positionals[0] ?? 'sidebar-05',
      side,
      urls: { standalone: values.standalone, gallery: values.gallery },
      out: resolve(values.out!, values.label ?? side),
      only: values.only,
    })
    console.log(`Chromium ${browser.version()}`)
  } finally {
    await browser.close()
  }
}
