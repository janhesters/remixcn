// Compares Button and Button Group on shadcn's live pages with two RemixCN
// builds, the one before #1490 and the one after it, in headless Chromium. At
// both sizes, in light and dark, it reads every button, text and separator of
// each example shadcn shows: size, padding, gap, type, border, radius, colors,
// shadow and cursor, and where its text sits. It focuses each one from the
// keyboard, presses it with a real pointer, and pictures the same example on
// all three at one scale. On the text buttons and the link it also finds the
// area that takes a press and clicks, taps and types on it. It reads the build
// after again with more contrast asked for, in forced colors and with reduced
// motion. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1490/sizes.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <component>]
// It writes sizes.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, ElementHandle, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { ExampleSpec } from '../../specs.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string', multiple: true },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = {
  shadcn: 'https://ui.shadcn.com',
  before: values.before,
  after: values.after,
}
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const extraModes = {
  more: { contrast: 'more' },
  forced: { forcedColors: 'active' },
  reduced: { reducedMotion: 'reduce' },
} as const
type Mode = keyof typeof extraModes
const plain = { contrast: 'no-preference', forcedColors: 'none', reducedMotion: 'no-preference' } as const

const components = ['button', 'button-group'].filter((name) => !values.only || values.only.includes(name))
/** shadcn's class names every Button, whatever its slot, and RemixCN's attributes do. */
const parts = {
  shadcn: '.group\\/button, [data-slot="button-group-text"], [data-slot="button-group-separator"]',
  remixcn: '[data-variant][data-size], [data-slot="button-group-text"], [data-slot="button-group-separator"]',
}
/** The examples whose buttons are pressed at their edges, by pointer or touch, and with Enter and Space. */
const pressed = ['size', 'as-link']
/** The examples whose last menu button is pictured and read while its menu is open. */
const opened: Record<string, string> = { button: 'button-group', 'button-group': 'lead' }

const looks = [
  'size',
  'padding',
  'gap',
  'font size',
  'line height',
  'weight',
  'text position',
  'icon',
  'border width',
  'border',
  'radius',
  'fill',
  'text',
  'shadow',
  'cursor',
] as const
const focused = ['border', 'shadow', 'outline'] as const
type Reading = Record<string, string>

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function read(element: Element): Reading {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    context.clearRect(0, 0, 1, 1)
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let style = getComputedStyle(element)
  let round = (value: number) => String(Math.round(value * 100) / 100)
  let lengths = (list: string) => list.replace(/\d+\.\d{3,}/g, (value) => round(Number(value)))
  let box = element.getBoundingClientRect()
  let sidesOf = (name: string) =>
    ['top', 'right', 'bottom', 'left'].map((side) => style.getPropertyValue(`border-${side}-${name}`))
  let widths = sidesOf('width')
  let drawn = widths.findIndex((width) => width !== '0px')
  let node = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  let text = node.nextNode()
  while (text && !text.textContent!.trim()) text = node.nextNode()
  let position = 'no text'
  if (text) {
    let range = document.createRange()
    range.selectNodeContents(text)
    let line = range.getClientRects()[0]
    if (line) position = `${round(line.y + line.height / 2 - (box.y + box.height / 2))}px from the middle`
  }
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  // The computed width, since a spinner's box grows and shrinks as it turns.
  let icon = element.querySelector('svg')
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
  return {
    size: `${round(box.width)}×${round(box.height)}px`,
    padding: style.padding,
    gap: style.gap.replace('normal', '0px'),
    'font size': style.fontSize,
    'line height': lengths(style.lineHeight),
    weight: style.fontWeight,
    'text position': position,
    icon: icon ? getComputedStyle(icon).width : 'none',
    'border width': widths.join(' '),
    border: drawn < 0 ? 'none' : rgb(sidesOf('color')[drawn]!),
    // A pill's radius is any length past half its height.
    radius: style.borderRadius.replace(/[\d.e+]+px/g, (value) => (parseFloat(value) > 999 ? 'pill' : value)),
    fill: rgb(style.backgroundColor),
    text: rgb(style.color),
    shadow: shadow.join(' and ') || 'none',
    cursor: hit && element.contains(hit) ? getComputedStyle(hit).cursor.replace('auto', 'default') : 'covered',
    outline:
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? 'none'
        : `${style.outlineWidth} ${rgb(style.outlineColor)} ${style.outlineOffset} away`,
    'transition length': style.transitionDuration.split(',')[0]!,
  }
}

/** Runs in the page: the box in which a press lands on the element, found by asking the page point by point. */
function pressArea(element: Element) {
  let box = element.getBoundingClientRect()
  let takes = (x: number, y: number) => {
    let hit = document.elementFromPoint(x, y)
    return hit !== null && element.contains(hit)
  }
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  let span = (inside: (offset: number) => boolean) => {
    let count = 0
    for (let offset = -100; offset <= 100; offset += 0.5) if (inside(offset)) count++
    return count / 2
  }
  return `${span((offset) => takes(middleX + offset, middleY))}×${span((offset) => takes(middleX, middleY + offset))}px`
}

/** Waits until every finite transition and animation ended, so nothing reads mid-way. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

const blur = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
const attributeOf = (example: ExampleSpec) => `data-sizes-${example.id}`
const partsOf = (side: Side) => parts[side === 'shadcn' ? 'shadcn' : 'remixcn']

interface Part {
  name: string
  rest: Partial<Record<Side | Mode, Reading>>
  focus: Partial<Record<Side | Mode, Reading>>
  /** How far a pointer's press moves it. */
  press: Partial<Record<Side, string>>
  /** Where a press lands, and what each way to press it does. */
  use: Partial<Record<Side, Reading>>
}
const record: Record<string, Record<string, Part[]>> = {}
/** The small button's line height once each page's own line height is the same. */
const lineHeights: Partial<Record<Side, Record<string, string>>> = {}
/** The menu button of a group while its menu is open. */
const expanded: Record<string, Partial<Record<Side, Reading>>> = {}
const shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
const builds = new Set<string>()

/** The example's shown parts, in the order both sites render them. */
async function partHandles(page: Page, side: Side, example: ExampleSpec) {
  let found = await page.locator(`[${attributeOf(example)}] :is(${partsOf(side)})`).elementHandles()
  let shown: ElementHandle<HTMLElement>[] = []
  for (let handle of found) if (await handle.isVisible()) shown.push(handle as ElementHandle<HTMLElement>)
  return shown
}

/** Pictures the box around the example's parts, and what it opened. */
async function picture(page: Page, side: Side, example: ExampleSpec, popup?: string) {
  let clip = await page.evaluate(
    ({ within, selector, popup }) => {
      let shown = [
        ...document.querySelectorAll(
          `${within} :is(${selector}, input, [data-slot="input-group"], [data-slot="select-trigger"])`,
        ),
      ]
      if (popup) shown.push(...document.querySelectorAll(popup))
      let boxes = shown.filter((element) => element.checkVisibility()).map((element) => element.getBoundingClientRect())
      boxes = boxes.filter((box) => box.width > 1)
      let [left, top] = [Math.min(...boxes.map((box) => box.left)), Math.min(...boxes.map((box) => box.top))]
      let [right, bottom] = [Math.max(...boxes.map((box) => box.right)), Math.max(...boxes.map((box) => box.bottom))]
      return { x: Math.max(0, left - 8), y: Math.max(0, top - 8), width: right - left + 16, height: bottom - top + 16 }
    },
    { within: `[${attributeOf(example)}]`, selector: partsOf(side), popup },
  )
  return page.screenshot({ clip })
}

/** Counts the clicks a target gets from a pointer or a finger at each edge, and from Enter and Space. */
async function useIt(page: Page, handle: ElementHandle<HTMLElement>, touch: boolean): Promise<Reading> {
  await handle.evaluate((element) => {
    element.dataset.clicks = '0'
    element.addEventListener(
      'click',
      (event) => {
        event.preventDefault()
        event.stopPropagation()
        element.dataset.clicks = String(Number(element.dataset.clicks) + 1)
      },
      { capture: true },
    )
  })
  let clicks = async () => {
    let count = await handle.evaluate((element) => Number(element.dataset.clicks))
    await handle.evaluate((element) => (element.dataset.clicks = '0'))
    return String(count)
  }
  let area = await handle.evaluate(pressArea)
  let box = (await handle.boundingBox())!
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  // A browser rounds a finger's place to a whole pixel, so each press lands on the
  // first one that is wholly inside its edge, also on a button at a fraction.
  for (let [x, y] of [
    [Math.ceil(box.x) + 1, middleY],
    [Math.floor(box.x + box.width) - 2, middleY],
    [middleX, Math.ceil(box.y) + 1],
    [middleX, Math.floor(box.y + box.height) - 2],
  ] as const) {
    if (touch) await page.touchscreen.tap(x, y)
    else await page.mouse.click(x, y)
  }
  let edges = await clicks()
  let keys: string[] = []
  for (let key of ['Enter', 'Space']) {
    await handle.focus()
    await page.keyboard.press(key)
    keys.push(await clicks())
  }
  await blur(page)
  return {
    'press area': area,
    [`${touch ? 'taps' : 'clicks'} from its 4 edges`]: edges,
    'clicks from Enter': keys[0]!,
    'clicks from Space': keys[1]!,
  }
}

async function readPage(
  browser: Browser,
  side: Side,
  component: string,
  viewport: (typeof viewports)[number],
  theme: (typeof themes)[number],
) {
  let spec = specs.find((candidate) => candidate.name === component)!
  let examples = spec.examples.filter((example) => example.shadcn)
  let touch = viewport.name === 'mobile'
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: touch,
  })
  try {
    let page = await context.newPage()
    let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 90_000 })
    if (!response?.ok()) throw new Error(`${side} ${component}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    if (side === 'shadcn') await page.locator('.preview').first().waitFor()
    else {
      await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'), null, {
        timeout: 60_000,
      })
    }
    await page.waitForTimeout(1500)
    for (let example of examples) {
      let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
      await locatePreview(page, locate, attributeOf(example), partsOf(side))
    }

    {
      let key = `${component} ${viewport.name} ${theme}`
      let rows = (record[key] ??= {})
      let pictures: Record<string, Buffer> = {}
      ;(shots[key] ??= {})[side] = pictures
      for (let mode of ['default', ...(side === 'after' ? (Object.keys(extraModes) as Mode[]) : [])] as const) {
        await page.emulateMedia({
          colorScheme: theme,
          ...plain,
          ...(mode === 'default' ? {} : extraModes[mode as Mode]),
        })
        let as = mode === 'default' ? side : (mode as Mode)
        for (let example of examples) {
          let handles = await partHandles(page, side, example)
          let list = (rows[example.title] ??= [])
          await page.mouse.move(2, 2)
          await blur(page)
          await handles[0]?.evaluate((element) => element.scrollIntoView({ block: 'center' }))
          await settle(page)
          if (mode === 'default') pictures[example.title] = await picture(page, side, example)
          for (let [index, handle] of handles.entries()) {
            let part = (list[index] ??= { name: '', rest: {}, focus: {}, press: {}, use: {} })
            // RemixCN names the icon buttons that shadcn leaves unnamed.
            let name = await handle.evaluate((element) =>
              (
                element.textContent?.trim() ||
                element.getAttribute('aria-label') ||
                (element.dataset.slot === 'button' ? 'icon' : (element.dataset.slot ?? 'icon'))
              ).slice(0, 24),
            )
            if (side === 'after' || !part.name) part.name = name
            await handle.evaluate((element) => element.scrollIntoView({ block: 'center' }))
            part.rest[as] = await handle.evaluate(read)
            let interactive = await handle.evaluate((element) => element.matches('a, button:not(:disabled)'))
            if (!interactive) continue
            // A key press first, so the focus counts as the keyboard's.
            await page.keyboard.press('Shift')
            await handle.evaluate((element) => element.focus({ preventScroll: true }))
            await settle(page)
            part.focus[as] = await handle.evaluate(read)
            if (mode === 'default' && index === 0) {
              let name = `${example.title}, focused`
              if (['Lead preview', 'Size', 'Outline', 'As Link'].includes(example.title))
                pictures[name] = await picture(page, side, example)
            }
            await blur(page)
            if (mode !== 'default' || theme !== 'light' || touch) continue
            let menu = await handle.evaluate((element) => element.hasAttribute('aria-haspopup'))
            let box = (await handle.boundingBox())!
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
            await page.mouse.down()
            await settle(page)
            let moved = (await handle.boundingBox())!.y - box.y
            part.press[side] = `${Math.round(moved * 100) / 100}px down`
            // The pointer leaves before it lets go, so the press activates nothing.
            await page.mouse.move(2, 2)
            await page.mouse.up()
            if (menu) {
              await page.keyboard.press('Escape')
              await settle(page)
            }
          }
          if (mode === 'default' && theme === 'light' && pressed.includes(example.id)) {
            for (let [index, handle] of handles.entries()) {
              if (await handle.evaluate((element) => element.matches('a, button')))
                list[index]!.use[side] = await useIt(page, handle, touch)
            }
          }
        }
        if (mode !== 'default') continue
        let example = examples.find((candidate) => candidate.id === opened[component])!
        let handles = await partHandles(page, side, example)
        let trigger = handles.at(-1)!
        await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
        let box = (await trigger.boundingBox())!
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
        let popup = '[role="menu"]'
        await page.locator(popup).filter({ visible: true }).first().waitFor()
        await page.mouse.move(2, 2)
        await settle(page)
        ;(expanded[key] ??= {})[side] = await trigger.evaluate(read)
        pictures[`${example.title}, open`] = await picture(page, side, example, popup)
        await page.keyboard.press('Escape')
        await settle(page)
      }
    }
    if (component === 'button' && viewport.name === 'desktop' && theme === 'light') {
      let example = examples.find((candidate) => candidate.id === 'size')!
      let small = (await partHandles(page, side, example))[2]!
      lineHeights[side] = {
        'as its docs page': (await small.evaluate(read))['line height']!,
        ...(await small.evaluate(
          (element, preview) => {
            let around = element.closest<HTMLElement>(preview)!
            return Object.fromEntries(
              ['1.5', '1.75', '1.2'].map((ratio) => {
                around.style.lineHeight = ratio
                let height = parseFloat(getComputedStyle(element).lineHeight)
                return [
                  `in a page at ${ratio}`,
                  `${Math.round(height * 100) / 100}px, button ${element.getBoundingClientRect().height}px`,
                ]
              }),
            )
          },
          `[${attributeOf(example)}]`,
        )),
      }
    }
  } finally {
    await context.close()
  }
}

/** Draws every example as a row, with the three sides beside each other at one scale. */
async function writePicture(browser: Browser, key: string) {
  let sources = shots[key]!
  let rows = Object.keys(sources.shadcn!)
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, scale, dark }) => {
      let load = async (source: string | null) => {
        if (!source) return null
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, sources }) => ({ name, images: await Promise.all(sources.map(load)) })),
      )
      let [gap, label] = [20, 180]
      let widths = titles.map((_, column) =>
        Math.max(160, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(40, ...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#0a0a0a' : '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      let left = label
      for (let [column, title] of titles.entries()) {
        context.fillText(title, left, 46)
        left += widths[column]! + gap
      }
      let top = 56
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 4, top + heights[index]! / 2, label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          else context.fillText('Not on the page', left, top + 24)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption: key,
      dark: key.endsWith('dark'),
      scale: 0.75,
      titles: sides.map((side) => titles[side]),
      rows: rows.map((name) => ({
        name,
        sources: sides.map((side) => {
          let shot = sources[side]?.[name]
          return shot ? `data:image/png;base64,${shot.toString('base64')}` : null
        }),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', `${key.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

const browser = await chromium.launch()
const jobs = components.flatMap((component) =>
  viewports.flatMap((viewport) =>
    themes.flatMap((theme) => sides.map((side) => ({ component, viewport, theme, side }))),
  ),
)
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    await readPage(browser, job.side, job.component, job.viewport, job.theme)
  }
}
await Promise.all(Array.from({ length: 8 }, work))
const order = components.flatMap((component) =>
  viewports.flatMap((viewport) => themes.map((theme) => `${component} ${viewport.name} ${theme}`)),
)
for (let key of order) await writePicture(browser, key)
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'sizes.json'),
  `${JSON.stringify({
    captured,
    builds: refs,
    lineHeights,
    expanded: Object.fromEntries(order.map((key) => [key, expanded[key]])),
    readings: Object.fromEntries(order.map((key) => [key, record[key]])),
  })
    .replaceAll('{"name"', '\n{"name"')
    .replaceAll(/"(button(?:-group)? (?:desktop|mobile) (?:light|dark))"/g, '\n"$1"')}\n`,
)

/** Joins the parts, widths and themes that read the same, so each difference is one line. `sizes.json` names them all. */
function table(state: 'rest' | 'focus', properties: readonly string[], wanted: (values: string[]) => boolean) {
  let joined = new Map<string, { where: string[]; cells: string }>()
  for (let key of order) {
    let [component, ...place] = key.split(' ')
    for (let [example, list] of Object.entries(record[key]!)) {
      for (let part of list) {
        for (let property of properties) {
          let read = sides.map((side) => part[state][side]?.[property] ?? 'not there')
          if (read.every((value) => value === 'not there') || !wanted(read)) continue
          let cells = `${property} | ${read.join(' | ')}`
          let id = `${component}: ${example}, ${part.name} | ${cells}`
          let line = joined.get(id) ?? { where: [], cells: id }
          if (!line.where.includes(place.join(' '))) line.where.push(place.join(' '))
          joined.set(id, line)
        }
      }
    }
  }
  let differences = new Map<string, { parts: string[]; where: string; cells: string }>()
  for (let { where, cells } of joined.values()) {
    let [part, ...rest] = cells.split(' | ')
    let [component, name] = [part!.split(': ')[0]!, part!.split(': ').slice(1).join(': ')]
    let places = where.length === 4 ? 'all' : where.join(', ')
    let id = [component, places, ...rest].join(' | ')
    let line = differences.get(id) ?? { parts: [], where: places, cells: rest.join(' | ') }
    line.parts.push(line.parts.length === 0 ? `${component}: ${name}` : name)
    differences.set(id, line)
  }
  let few = (parts: string[]) => {
    let rest = parts.length - 3
    return rest > 1 ? `${parts.slice(0, 3).join('; ')}; and ${rest} more` : parts.join('; ')
  }
  return [
    '| Parts | Property | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- | --- |',
    ...[...differences.values()].map(({ parts, where, cells }) => `| ${few(parts)} | ${cells} | ${where} |`),
  ]
}
const changedToMatch = ([shadcn, before, after]: string[]) => shadcn === after && before !== after
const stillDiffers = ([shadcn, , after]: string[]) => shadcn !== after

const uses = order
  .filter((key) => key.endsWith('light'))
  .flatMap((key) =>
    Object.entries(record[key]!).flatMap(([example, list]) =>
      list.flatMap((part) =>
        Object.keys(part.use.shadcn ?? {}).map(
          (property) =>
            `| ${key.replace(' light', '')}: ${example}, ${part.name} | ${property} | ${sides
              .map((side) => part.use[side]?.[property] ?? 'not there')
              .join(' | ')} |`,
        ),
      ),
    ),
  )
const presses = new Map<string, number>()
for (let key of order) {
  for (let list of Object.values(record[key]!)) {
    for (let part of list) {
      if (!part.press.shadcn) continue
      let line = sides.map((side) => part.press[side] ?? 'not there').join(' | ')
      presses.set(line, (presses.get(line) ?? 0) + 1)
    }
  }
}
const modeRows = (mode: Mode, state: 'rest' | 'focus', shown: string[]) => [
  `| Part | Theme | ${shown.join(' | ')} |`,
  `| --- | --- | ${shown.map(() => '---').join(' | ')} |`,
  ...order
    .filter((key) => key.startsWith('button desktop'))
    .flatMap((key) =>
      ['Size', 'Default', 'Outline', 'Destructive', 'As Link'].flatMap((example) => {
        let part = record[key]![example]?.[0]
        let reading = part?.[state][mode]
        return reading
          ? [`| ${example}, ${part!.name} | ${key.split(' ')[2]} | ${shown.map((name) => reading[name]).join(' | ')} |`]
          : []
      }),
    ),
]

writeFileSync(
  join(out, 'summary.md'),
  [
    '# Button and Button Group beside shadcn, before and after #1490',
    '',
    `Captured ${captured}. shadcn: ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...table('rest', looks, changedToMatch),
    '',
    '## Still different from shadcn at rest',
    '',
    "Widths and the text's position differ with the font, so only their heights compare. `sizes.json` has every value.",
    '',
    ...table(
      'rest',
      looks.filter((name) => name !== 'size' && name !== 'text position'),
      stillDiffers,
    ),
    '',
    '## Heights',
    '',
    ...(() => {
      let heights = new Map<string, number>()
      for (let key of order) {
        for (let list of Object.values(record[key]!)) {
          for (let part of list) {
            let read = sides.map((side) => part.rest[side]?.size?.split('×')[1] ?? 'not there').join(' | ')
            heights.set(read, (heights.get(read) ?? 0) + 1)
          }
        }
      }
      return [
        '| shadcn | Before | After | Parts |',
        '| --- | --- | --- | --- |',
        ...[...heights].map(([read, count]) => `| ${read} | ${count} |`),
      ]
    })(),
    '',
    ...(lineHeights.shadcn
      ? [
          "## A small button's line height",
          '',
          "Its line height follows the page around it. The last rows give all three previews one line height, as in one app's page.",
          '',
          '| Page | shadcn | Before | After |',
          '| --- | --- | --- | --- |',
          ...Object.keys(lineHeights.shadcn ?? {}).map(
            (where) => `| ${where} | ${sides.map((side) => lineHeights[side]?.[where]).join(' | ')} |`,
          ),
          '',
        ]
      : []),
    '## Keyboard focus',
    '',
    ...table('focus', focused, () => true),
    '',
    '## A pointer press',
    '',
    'How far each button moves while a pointer holds it, at 1280×800.',
    '',
    '| shadcn | Before | After | Buttons |',
    '| --- | --- | --- | --- |',
    ...[...presses].map(([line, count]) => `| ${line} | ${count} |`),
    '',
    '## Where a press lands',
    '',
    'The box in which a press lands on the button, then real presses on the first whole pixel inside each edge, by pointer at 1280×800 and by touch at 390×844.',
    '',
    '| Part | What | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...uses,
    '',
    '## The menu button while its menu is open',
    '',
    '| Page | Property | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...order.flatMap((key) =>
      ['fill', 'border', 'radius', 'cursor'].map(
        (property) =>
          `| ${key} | ${property} | ${sides.map((side) => expanded[key]?.[side]?.[property]).join(' | ')} |`,
      ),
    ),
    '',
    ...(components.includes('button')
      ? [
          '## With more contrast, after',
          '',
          ...modeRows('more', 'rest', ['border', 'fill', 'text']),
          '',
          '## In forced colors with keyboard focus, after',
          '',
          ...modeRows('forced', 'focus', ['border', 'outline', 'shadow']),
          '',
          '## With reduced motion, after',
          '',
          ...modeRows('reduced', 'rest', ['transition length']),
          '',
        ]
      : []),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
