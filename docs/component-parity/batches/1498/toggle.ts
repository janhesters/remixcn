// Compares Toggle and Toggle Group on shadcn's live pages with two RemixCN
// builds, the one before #1498 and the one after it, in headless Chromium, and
// the toggle groups on the Card and Message Scroller pages too. At both sizes,
// in light and dark, it reads every toggle, item and group of each example
// shadcn shows: at rest, under the pointer, pressed and with keyboard focus,
// and pictures the same example on all three at one scale. It finds the area
// that takes a press, clicks or taps each toggle just inside its four edges,
// presses it with Enter and Space, and moves through each group with the arrow
// keys, Home and End. It reads the build after again with more contrast asked
// for, in forced colors and with reduced motion. It reaches ui.shadcn.com, so
// no check lane runs it.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before <origin> --after <origin> --only <components> --out <dir> [--before-ref <build>] [--after-ref <build>]
// --only takes the pages to read, such as toggle or toggle-group,card,message-scroller,
// so two runs can share the work. It writes toggle.json, summary.md and pairs/ into the folder --out names.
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
    only: { type: 'string', default: 'toggle,toggle-group,card,message-scroller' },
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
const modes = {
  'more contrast': { contrast: 'more' },
  'forced colors': { forcedColors: 'active' },
  'reduced motion': { reducedMotion: 'reduce' },
} as const
type Mode = keyof typeof modes
const plain = { contrast: 'no-preference', forcedColors: 'none', reducedMotion: 'no-preference' } as const

/** The pages, and on a page of another component the one example that shows a toggle group. */
const allPages: { component: string; only?: string }[] = [
  { component: 'toggle' },
  { component: 'toggle-group' },
  { component: 'card', only: 'spacing' },
  { component: 'message-scroller', only: 'anchoring' },
]
const wantedPages = values.only.split(',')
const pages = allPages.filter(({ component }) => wantedPages.includes(component))
const controls = '[data-slot="toggle"], [data-slot="toggle-group-item"]'
const parts = `${controls}, [data-slot="toggle-group"]`

type Reading = Record<string, string>
/** At rest, under the pointer, with keyboard focus, and pressed, each settled. */
type State = 'rest' | 'hover' | 'focus' | 'pressed'
interface Part {
  name: string
  looks: Partial<Record<State, Partial<Record<Side | Mode, Reading>>>>
  use: Partial<Record<Side, Reading>>
}
const looks = [
  'height',
  'side padding and border',
  'padding',
  'gap',
  'font size',
  'line height',
  'weight',
  'icon',
  'border width',
  'border',
  'radius',
  'fill',
  'text',
  'shadow',
  'cursor',
  'transition length',
]
const record: Record<string, Record<string, Part[]>> = {}
const shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
const builds = new Set<string>()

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
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let box = element.getBoundingClientRect()
  let sidesOf = (name: string) =>
    ['top', 'right', 'bottom', 'left'].map((side) => style.getPropertyValue(`border-${side}-${name}`))
  let widths = sidesOf('width')
  let drawn = widths.findIndex((width) => width !== '0px')
  let icon = element.querySelector('svg')
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
  let inset = (side: 'left' | 'right') =>
    parseFloat(style.getPropertyValue(`padding-${side}`)) + parseFloat(style.getPropertyValue(`border-${side}-width`))
  return {
    width: round(box.width),
    height: round(box.height),
    'side padding and border': `${inset('left')}px ${inset('right')}px`,
    padding: style.padding,
    gap: style.gap.replace('normal', '0px'),
    'font size': style.fontSize,
    'line height': style.lineHeight === 'normal' ? 'normal' : round(parseFloat(style.lineHeight)),
    weight: style.fontWeight,
    icon: icon ? `${getComputedStyle(icon).width}` : 'none',
    'border width': widths.join(' '),
    border: drawn < 0 ? 'none' : rgb(sidesOf('color')[drawn]!).replace('transparent', 'none'),
    radius: style.borderRadius,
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
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  let span = (at: (offset: number) => [number, number]) => {
    let count = 0
    for (let offset = -100; offset <= 100; offset += 0.5) {
      let hit = document.elementFromPoint(...at(offset))
      if (hit && element.contains(hit)) count++
    }
    return count / 2
  }
  return `${span((offset) => [middleX, middleY + offset])}px`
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
/** Brings the element to the middle of the window, clear of a sticky header, also once a page that still loads moved it. */
async function center(page: Page, handle: ElementHandle<HTMLElement>, what: string) {
  for (let attempt = 0; attempt < 20; attempt++) {
    let clear = await handle.evaluate(async (element) => {
      let place = () => element.getBoundingClientRect()
      let isClear = () => {
        let box = place()
        let middle = box.y + box.height / 2
        let hit = document.elementFromPoint(box.x + box.width / 2, middle)
        return (
          !!hit && (element.contains(hit) || element.matches(':disabled')) && Math.abs(middle - innerHeight / 2) < 200
        )
      }
      if (!isClear()) element.scrollIntoView({ block: 'center', behavior: 'instant' })
      let top = place().top
      await new Promise((done) => setTimeout(done, 50))
      return isClear() && place().top === top
    })
    if (clear) return
  }
  throw new Error(`${what} is covered or keeps moving`)
}
const blur = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
const away = (page: Page) => page.mouse.move(2, 2)
const attributeOf = (example: ExampleSpec) => `data-toggles-${example.id}`

async function partHandles(page: Page, example: ExampleSpec, selector = parts) {
  let found = await page.locator(`[${attributeOf(example)}] :is(${selector})`).elementHandles()
  let shown: ElementHandle<HTMLElement>[] = []
  for (let handle of found) if (await handle.isVisible()) shown.push(handle as ElementHandle<HTMLElement>)
  return shown
}

/** Pictures the box around the example's toggles, with room for a focus ring. */
async function picture(page: Page, example: ExampleSpec) {
  let clip = await page.evaluate(
    (selector) => {
      let boxes = [...document.querySelectorAll(selector)]
        .filter((element) => element.checkVisibility())
        .map((element) => element.getBoundingClientRect())
      let [left, top] = [Math.min(...boxes.map((box) => box.left)), Math.min(...boxes.map((box) => box.top))]
      let [right, bottom] = [Math.max(...boxes.map((box) => box.right)), Math.max(...boxes.map((box) => box.bottom))]
      return { x: Math.max(0, left - 8), y: Math.max(0, top - 8), width: right - left + 16, height: bottom - top + 16 }
    },
    `[${attributeOf(example)}] :is(${parts})`,
  )
  return page.screenshot({ clip })
}

const isPressed = (handle: ElementHandle<HTMLElement>) =>
  handle.evaluate((element) => element.getAttribute('aria-pressed') === 'true')

/** What a press at each edge, Enter and Space do to one toggle. */
async function useIt(page: Page, handle: ElementHandle<HTMLElement>, touch: boolean): Promise<Reading> {
  let flips = async (act: () => Promise<void>) => {
    let before = await isPressed(handle)
    await act()
    await settle(page)
    return before !== (await isPressed(handle))
  }
  let area = await handle.evaluate(pressArea)
  // Counts the clicks that reach the toggle, since a group that keeps one choice ignores the rest.
  await handle.evaluate((element) => {
    element.dataset.clicks = '0'
    element.addEventListener('click', () => (element.dataset.clicks = String(Number(element.dataset.clicks) + 1)))
  })
  for (let edge of ['left', 'right', 'top', 'bottom'] as const) {
    // A browser rounds a finger's place to a whole pixel, so each press lands on the first one wholly inside its edge.
    let box = (await handle.boundingBox())!
    let point: Record<typeof edge, [number, number]> = {
      left: [Math.ceil(box.x) + 1, box.y + box.height / 2],
      right: [Math.floor(box.x + box.width) - 2, box.y + box.height / 2],
      top: [box.x + box.width / 2, Math.ceil(box.y) + 1],
      bottom: [box.x + box.width / 2, Math.floor(box.y + box.height) - 2],
    }
    let press = () => (touch ? page.touchscreen.tap(...point[edge]) : page.mouse.click(...point[edge]))
    await press()
    await settle(page)
  }
  let edges = await handle.evaluate((element) => element.dataset.clicks!)
  let keys: Reading = {}
  for (let key of ['Enter', 'Space']) {
    await handle.focus()
    keys[key] = (await flips(() => page.keyboard.press(key))) ? 'changes it' : 'keeps it'
  }
  await blur(page)
  await away(page)
  return {
    'press area, height': area,
    [`${touch ? 'taps' : 'clicks'} at its 4 edges that reach it`]: edges,
    ...keys,
  }
}

const moves: Record<string, Partial<Record<Side, Reading>>> = {}
/** Where each key takes the focus, counted from 1, from the first item and then from the last one. */
async function moveThrough(page: Page, items: ElementHandle<HTMLElement>[]): Promise<Reading> {
  let at = () => Promise.all(items.map((item) => item.evaluate((element) => element === document.activeElement)))
  let result: Reading = {}
  for (let key of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End']) {
    let ends: string[] = []
    for (let start of [items[0]!, items.at(-1)!]) {
      await start.focus()
      await page.keyboard.press(key)
      ends.push(String((await at()).indexOf(true) + 1))
    }
    result[key] = ends.join(', ')
  }
  await blur(page)
  return result
}

async function readPage(
  browser: Browser,
  side: Side,
  { component, only }: (typeof pages)[number],
  viewport: (typeof viewports)[number],
  theme: (typeof themes)[number],
) {
  let spec = specs.find((candidate) => candidate.name === component)!
  let examples = spec.examples.filter((example) => example.shadcn && (!only || example.id === only))
  let touch = viewport.name === 'mobile'
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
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
    else
      await page.waitForFunction(
        () => !document.querySelector('[data-docs-preview] [inert]:not([data-slot="message-scroller-button"])'),
        null,
        {
          timeout: 60_000,
        },
      )
    await page.waitForTimeout(1500)

    let key = `${component} ${viewport.name} ${theme}`
    let rows = (record[key] ??= {})
    let pictures: Record<string, Buffer> = {}
    ;(shots[key] ??= {})[side] = pictures
    for (let example of examples) {
      let found = await locatePreview(
        page,
        (side === 'shadcn' ? example.shadcn : example.remixcn)!,
        attributeOf(example),
        parts,
      )
      if (found !== 'found') throw new Error(`${side} ${component} ${example.title}: ${found}`)
      let list = (rows[example.title] ??= [])
      let handles = await partHandles(page, example)
      let ready = () => center(page, handles.at(-1)!, `${side} ${key} ${example.title}`)
      let note = async (index: number, state: State, as: Side | Mode) => {
        let handle = handles[index]!
        let part = (list[index] ??= { name: '', looks: {}, use: {} })
        ;(part.looks[state] ??= {})[as] = await handle.evaluate(read)
        let name = await handle.evaluate((element) =>
          element.dataset.slot === 'toggle-group'
            ? 'group'
            : element.textContent?.trim() || element.getAttribute('aria-label') || 'icon',
        )
        if (side === 'after' || !part.name) part.name = name
      }
      let can = await Promise.all(
        handles.map((handle) =>
          handle.evaluate((element, on) => element.matches(on) && !element.matches(':disabled'), controls),
        ),
      )

      for (let mode of [undefined, ...(side === 'after' ? (Object.keys(modes) as Mode[]) : [])]) {
        await page.emulateMedia({ colorScheme: theme, ...plain, ...(mode ? modes[mode] : {}) })
        await away(page)
        await ready()
        await settle(page)
        for (let index of handles.keys()) await note(index, 'rest', mode ?? side)
        if (!mode) pictures[example.title] = await picture(page, example)
        for (let index of handles.keys()) {
          // Focus in the other modes matters only where forced colors replace the ring's color.
          if (!can[index] || (mode && mode !== 'forced colors')) continue
          // A key press first, so the focus counts as the keyboard's.
          await page.keyboard.press('Shift')
          await handles[index]!.evaluate((element) => element.focus({ preventScroll: true }))
          await settle(page)
          await note(index, 'focus', mode ?? side)
          if (!mode && index === can.indexOf(true)) pictures[`${example.title}, focused`] = await picture(page, example)
          await blur(page)
        }
      }
      await page.emulateMedia({ colorScheme: theme, ...plain })
      await settle(page)

      let first = can.indexOf(true)
      if (first < 0) continue
      await ready()
      if (!touch) {
        let box = (await handles[first]!.boundingBox())!
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await note(first, 'hover', side)
        await away(page)
      }
      // The last toggle that isn't pressed yet, pressed, with the pointer away again.
      let target = -1
      for (let index of handles.keys()) if (can[index] && !(await isPressed(handles[index]!))) target = index
      let box = (await handles[target]!.boundingBox())!
      let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
      if (touch) await page.touchscreen.tap(x, y)
      else await page.mouse.click(x, y)
      await blur(page)
      await away(page)
      await settle(page)
      if (await isPressed(handles[target]!)) {
        await note(target, 'pressed', side)
        pictures[`${example.title}, pressed`] = await picture(page, example)
        if (side === 'after') {
          for (let mode of ['more contrast', 'forced colors'] as const) {
            await page.emulateMedia({ colorScheme: theme, ...plain, ...modes[mode] })
            await settle(page)
            await note(target, 'pressed', mode)
            pictures[`${example.title}, pressed, ${mode}`] = await picture(page, example)
          }
          await page.emulateMedia({ colorScheme: theme, ...plain })
        }
      }

      if (theme !== 'light') continue
      for (let index of handles.keys())
        if (can[index]) {
          await ready()
          list[index]!.use[side] = await useIt(page, handles[index]!, touch)
        }
      if (touch) continue
      let [group] = await partHandles(page, example, '[data-slot="toggle-group"]')
      let items = (await group?.$$('[data-slot="toggle-group-item"]')) as ElementHandle<HTMLElement>[] | undefined
      if (items && !(await items[0]!.evaluate((element) => element.matches(':disabled'))))
        (moves[`${component}: ${example.title}`] ??= {})[side] = await moveThrough(page, items)
    }
  } finally {
    await context.close()
  }
}

/** Draws every example as a row, with the three sides beside each other at one scale. */
async function writePicture(browser: Browser, key: string) {
  let sources = shots[key]!
  let rows = [...new Set(sides.flatMap((side) => Object.keys(sources[side]!)))]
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
      let [gap, label] = [20, 250]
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
const jobs = pages.flatMap((target) =>
  viewports.flatMap((viewport) => themes.flatMap((theme) => sides.map((side) => ({ target, viewport, theme, side })))),
)
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift())
    await readPage(browser, job.side, job.target, job.viewport, job.theme)
}
await Promise.all(Array.from({ length: 12 }, work))
const order = pages.flatMap(({ component }) =>
  viewports.flatMap((viewport) => themes.map((theme) => `${component} ${viewport.name} ${theme}`)),
)
for (let key of order) await writePicture(browser, key)
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'toggle.json'),
  `${JSON.stringify({
    captured,
    builds: refs,
    moves,
    readings: Object.fromEntries(order.map((key) => [key, record[key]])),
  })
    .replaceAll('{"name"', '\n{"name"')
    .replaceAll(/"((?:toggle|toggle-group|card|message-scroller) (?:desktop|mobile) (?:light|dark))"/g, '\n"$1"')}\n`,
)

interface Line {
  part: string
  place: string
  cells: string
}
/** Joins the parts, widths and themes that read the same, so each difference is one line. `toggle.json` names them all. */
function joinLines(lines: Line[], everywhere: number) {
  let places = new Map<string, { part: string; cells: string; where: string[] }>()
  for (let { part, place, cells } of lines) {
    let id = `${part} | ${cells}`
    let line = places.get(id) ?? { part, cells, where: [] }
    if (!line.where.includes(place)) line.where.push(place)
    places.set(id, line)
  }
  let joined = new Map<string, { parts: string[]; cells: string; where: string }>()
  for (let { part, cells, where } of places.values()) {
    let place = where.length === everywhere ? 'all' : where.join(', ')
    let id = `${part.split(':')[0]} | ${cells} | ${place}`
    let line = joined.get(id) ?? { parts: [], cells, where: place }
    line.parts.push(line.parts.length === 0 ? part : part.slice(part.indexOf(':') + 2))
    joined.set(id, line)
  }
  return [...joined.values()].map(({ parts, cells, where }) => {
    let rest = parts.length - 3
    let named = rest > 1 ? `${parts.slice(0, 3).join('; ')}; and ${rest} more` : parts.join('; ')
    return `| ${named} | ${cells} | ${where} |`
  })
}
function eachPart(visit: (part: Part, name: string, place: string) => Line[]) {
  return order.flatMap((key) => {
    let [component, ...place] = key.split(' ')
    return Object.entries(record[key]!).flatMap(([example, list]) =>
      list.flatMap((part) => visit(part, `${component}: ${example}, ${part.name}`, place.join(' '))),
    )
  })
}
function table(state: State, properties: string[], wanted: (values: string[]) => boolean) {
  let lines = eachPart((part, name, place) =>
    properties.flatMap((property) => {
      let values = sides.map((side) => part.looks[state]?.[side]?.[property] ?? 'not there')
      if (values.every((value) => value === 'not there') || !wanted(values)) return []
      return [{ part: name, place, cells: `${property} | ${values.join(' | ')}` }]
    }),
  )
  let rows = joinLines(lines, state === 'hover' ? 2 : 4)
  if (rows.length === 0) return ['None.']
  return [
    '| Parts | Property | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- | --- |',
    ...rows,
  ]
}
const matchesNow = ([shadcn, before, after]: string[]) => shadcn === after && before !== after
const stillDiffers = ([shadcn, , after]: string[]) => shadcn !== after

const uses = joinLines(
  eachPart((part, name, place) =>
    Object.keys(part.use.shadcn ?? part.use.after ?? {}).map((property) => ({
      part: name,
      place: place.replace(' light', ''),
      cells: `${property} | ${sides.map((side) => part.use[side]?.[property] ?? 'not there').join(' | ')}`,
    })),
  ),
  2,
)
const modeRows = (state: State, mode: Mode, shown: string[]) => [
  `| Parts | ${shown.join(' | ')} | Width and theme |`,
  `| --- | ${shown.map(() => '---').join(' | ')} | --- |`,
  ...joinLines(
    eachPart((part, name, place) => {
      let reading = part.looks[state]?.[mode]
      return reading && !name.endsWith(', group')
        ? [{ part: name, place, cells: shown.map((property) => reading[property]).join(' | ') }]
        : []
    }),
    4,
  ),
]

writeFileSync(
  join(out, 'summary.md'),
  [
    '# Toggle and Toggle Group beside shadcn, before and after #1498',
    '',
    `Captured ${captured}. shadcn: ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    'Widths differ with the font, so only heights compare. `toggle.json` has every value.',
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...table('rest', looks, matchesNow),
    '',
    '## Still different from shadcn at rest',
    '',
    ...table('rest', looks, stillDiffers),
    '',
    '## Heights and icons',
    '',
    ...table('rest', ['height', 'icon'], () => true),
    '',
    '## Pressed',
    '',
    ...table('pressed', ['fill', 'text', 'border', 'shadow'], () => true),
    '',
    '## Under the pointer',
    '',
    ...table('hover', ['fill', 'text', 'border', 'shadow', 'cursor'], stillDiffers),
    '',
    '## Keyboard focus',
    '',
    ...table('focus', ['border', 'shadow', 'outline'], () => true),
    '',
    '## Where a press lands, and what presses do',
    '',
    'Real presses on the first whole pixel inside each edge, by pointer at 1280×800 and by touch at 390×844, then Enter and Space.',
    '',
    '| Parts | What | shadcn | Before | After | Width |',
    '| --- | --- | --- | --- | --- | --- |',
    ...uses,
    '',
    ...(Object.keys(moves).length === 0
      ? []
      : [
          '## Keys in a group',
          '',
          'The item that has focus after the key, counted from 1: pressed on the first item, then on the last.',
          '',
          '| Group | Key | shadcn | Before | After |',
          '| --- | --- | --- | --- | --- |',
        ]),
    ...Object.entries(moves).flatMap(([group, by]) =>
      Object.keys(by.shadcn!).map(
        (key) => `| ${group} | ${key} | ${sides.map((side) => by[side]?.[key]).join(' | ')} |`,
      ),
    ),
    '',
    '## Pressed, with more contrast, after',
    '',
    ...modeRows('pressed', 'more contrast', ['fill', 'text', 'border', 'shadow']),
    '',
    '## Pressed, in forced colors, after',
    '',
    ...modeRows('pressed', 'forced colors', ['border', 'border width', 'shadow']),
    '',
    '## Keyboard focus in forced colors, after',
    '',
    ...modeRows('focus', 'forced colors', ['border', 'outline']),
    '',
    '## With reduced motion, after',
    '',
    ...modeRows('rest', 'reduced motion', ['transition length']),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
