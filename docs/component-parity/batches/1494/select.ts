// Compares Select on shadcn's live pages with two RemixCN builds, the one
// before #1494 and the one after it, in headless browsers. It reaches
// ui.shadcn.com, so no check lane runs it. It has four parts, which can run
// side by side, and each writes <part>.json and <part>.md into --out:
//
// looks  Reads and pictures the trigger, the list, its labels, items and
//        separators at both sizes, in light and dark: at rest, under the
//        pointer, pressed, with keyboard focus, open and chosen. Finds the
//        area that takes a press, and clicks or taps just inside each edge.
//        Reads the build after again with more contrast, in forced colors and
//        with reduced motion.
// keys   Presses the same keys on each site and reads what the accessibility
//        tree says has focus, which option is active and what's chosen.
// rings  Reads the trigger's focus ring after each way to open and close the
//        list, in Chromium and Firefox.
// pages  Measures the selects, and the comboboxes that share their items, on
//        the pages of other components.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/1494/select.ts --part <part> --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium, firefox } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

const { values } = parseArgs({
  options: {
    part: { type: 'string' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.part || !values.before || !values.after || !values.out)
  throw new Error('Name --part, --before, --after and --out')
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
const triggers = '[data-slot="select-trigger"]'
const builds = new Set<string>()
type Reading = Record<string, string>

/** Runs in the page: how an element looks now, with its colors as sRGB. */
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
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
  return {
    width: round(box.width),
    height: round(box.height),
    padding: style.padding,
    margin: style.margin,
    gap: style.gap.replace('normal', '0px'),
    'font size': style.fontSize,
    'line height': style.lineHeight === 'normal' ? 'normal' : round(parseFloat(style.lineHeight)),
    weight: style.fontWeight,
    'border width': [...new Set(widths)].join(' '),
    border: drawn < 0 ? 'none' : rgb(sidesOf('color')[drawn]!).replace('transparent', 'none'),
    radius: style.borderRadius,
    fill: rgb(style.backgroundColor),
    text: rgb(style.color),
    opacity: style.opacity,
    shadow: shadow.join(' and ') || 'none',
    cursor: style.cursor.replace('auto', 'default'),
    ring:
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? 'none'
        : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
  }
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
const isOpen = async (trigger: Locator) => (await trigger.getAttribute('aria-expanded')) === 'true'
/** Waits for the list to open or close, and tells whether it did. */
async function reaches(page: Page, trigger: Locator, open: boolean) {
  for (let attempt = 0; attempt < 20; attempt++) {
    if ((await isOpen(trigger)) === open) {
      await settle(page)
      // Base UI ignores the release of the press that opened the list for its first 200ms or so.
      await page.waitForTimeout(250)
      return true
    }
    await page.waitForTimeout(50)
  }
  return false
}
async function close(page: Page, trigger: Locator) {
  if (await isOpen(trigger)) {
    await page.keyboard.press('Escape')
    if (!(await reaches(page, trigger, false))) throw new Error('A list stays open')
  }
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(2, 2)
  await settle(page)
}
async function centerOf(target: Locator): Promise<[number, number]> {
  let box = (await target.boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2]
}

/** Opens a component's page, with everything on it running. */
async function openPage(
  browser: Browser,
  side: Side,
  component: string,
  options: Parameters<Browser['newContext']>[0] = {},
) {
  let context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options })
  let page = await context.newPage()
  let spec = specs.find((candidate) => candidate.name === component)!
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 90_000 })
  if (!response?.ok()) throw new Error(`${side} ${component}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  // React marks an element with its props once it runs there.
  if (side === 'shadcn')
    await page.waitForFunction(
      () => {
        let button = document.querySelector('.preview :is(button, input)')
        return !!button && Object.keys(button).some((key) => key.startsWith('__reactProps'))
      },
      null,
      { timeout: 60_000 },
    )
  else
    await page.waitForFunction(
      () => !document.querySelector('[data-docs-preview] [inert]:not([data-slot="message-scroller-button"])'),
      null,
      { timeout: 60_000 },
    )
  await page.waitForTimeout(1200)
  return page
}
/** The example's first trigger, in the middle of the window. */
async function triggerOf(page: Page, side: Side, id: string) {
  let example = specs.find(({ name }) => name === 'select')!.examples.find((candidate) => candidate.id === id)!
  let found = await locatePreview(
    page,
    (side === 'shadcn' ? example.shadcn : example.remixcn)!,
    `data-m-${id}`,
    triggers,
  )
  if (found !== 'found') throw new Error(`${side} ${id}: ${found}`)
  return center(page.locator(`[data-m-${id}] ${triggers}`).first())
}
async function center(trigger: Locator) {
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await trigger.page().waitForTimeout(100)
  return trigger
}
/** Runs the jobs side by side, a few at a time. */
async function runAll<Job>(jobs: Job[], run: (job: Job) => Promise<void>, width = 10) {
  let left = [...jobs]
  await Promise.all(
    Array.from({ length: width }, async () => {
      for (let job = left.shift(); job; job = left.shift()) await run(job)
    }),
  )
}
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`)
function save(part: string, title: string, captured: string, data: object, lines: string[]) {
  let refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
  writeFileSync(join(out, `${part}.json`), `${JSON.stringify({ captured, builds: refs, ...data }, null, 1)}\n`)
  let head = [
    `# ${title}`,
    '',
    `Captured ${captured}, by [\`select.ts\`](../../../batches/1494/select.ts). shadcn is deployment \`${refs.shadcn}\`, before is \`${refs.before}\` and after is \`${refs.after}\`. [\`${part}.json\`](${part}.json) has every reading.`,
    '',
  ]
  writeFileSync(join(out, `${part}.md`), `${[...head, ...lines].join('\n')}\n`)
}
const stamp = (...browsers: Browser[]) =>
  `${new Date().toISOString()} in ${browsers.map((browser) => `${browser.browserType().name()} ${browser.version()}`).join(' and ')}, headless`

async function looks() {
  type Rows = Record<string, Partial<Record<Side | Mode, Reading>>>
  let record: Record<string, Rows> = {}
  let shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
  let presses: Record<string, Partial<Record<Side, string>>> = {}
  let browser = await chromium.launch()

  async function visit({ side, viewport, theme }: { side: Side; viewport: (typeof viewports)[number]; theme: string }) {
    let touch = viewport.name === 'mobile'
    let key = `${viewport.name} ${theme}`
    let options = {
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 2,
      colorScheme: theme as 'light' | 'dark',
      hasTouch: touch,
    }
    let rows = (record[key] ??= {})
    let pictures: Record<string, Buffer> = {}
    ;(shots[key] ??= {})[side] = pictures
    let note = async (name: string, target: Locator, as: Side | Mode = side) => {
      if ((await target.count()) === 0) return
      ;(rows[name] ??= {})[as] = await target.first().evaluate(read)
    }
    let shoot = async (name: string, page: Page, trigger: Locator) => {
      let boxes = [(await trigger.boundingBox())!]
      if (await isOpen(trigger)) boxes.push((await page.locator('[role="listbox"]:visible').first().boundingBox())!)
      let left = Math.max(0, Math.min(...boxes.map((box) => box.x)) - 10)
      let top = Math.max(0, Math.min(...boxes.map((box) => box.y)) - 10)
      let right = Math.min(viewport.width, Math.max(...boxes.map((box) => box.x + box.width)) + 10)
      let bottom = Math.min(viewport.height, Math.max(...boxes.map((box) => box.y + box.height)) + 10)
      pictures[name] = await page.screenshot({ clip: { x: left, y: top, width: right - left, height: bottom - top } })
    }
    let press = async (page: Page, x: number, y: number) =>
      touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)
    let noteList = async (page: Page, name: string, as: Side | Mode = side) => {
      let popup = page.locator('[data-slot="select-content"]:visible')
      await note(`${name}, list`, popup, as)
      await note(`${name}, label`, popup.locator('[data-slot="select-label"]'), as)
      await note(`${name}, item`, popup.locator('[role="option"]:not([data-highlighted])'), as)
      await note(`${name}, highlighted item`, popup.locator('[role="option"][data-highlighted]'), as)
      await note(`${name}, separator`, popup.locator('[data-slot="select-separator"]'), as)
    }
    let focusByKey = async (page: Page, trigger: Locator) => {
      await page.keyboard.press('Shift')
      await trigger.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
    }
    let openBy = async (page: Page, trigger: Locator, how: 'press' | 'Enter') => {
      if (how === 'press') await press(page, ...(await centerOf(trigger)))
      else {
        await focusByKey(page, trigger)
        await page.keyboard.press('Enter')
      }
      if (!(await reaches(page, trigger, true))) throw new Error(`${side} ${key}: a list doesn't open`)
    }

    let page = await openPage(browser, side, 'select', options)
    for (let id of ['lead', 'groups', 'scrollable', 'disabled', 'invalid', 'rtl']) {
      let trigger = await triggerOf(page, side, id)
      await note(`${id}, trigger at rest`, trigger)
      await shoot(`${id}, at rest`, page, trigger)
      if (!touch) {
        await page.mouse.move(...(await centerOf(trigger)))
        await settle(page)
        await note(`${id}, trigger under the pointer`, trigger)
        if (id === 'lead' || id === 'disabled') await shoot(`${id}, under the pointer`, page, trigger)
        await page.mouse.move(2, 2)
        await settle(page)
      }
      if (id === 'disabled') continue
      if (id !== 'scrollable' && id !== 'rtl') {
        await focusByKey(page, trigger)
        await note(`${id}, trigger with keyboard focus`, trigger)
        await shoot(`${id}, keyboard focus`, page, trigger)
        await close(page, trigger)
      }
      if (id === 'invalid') continue
      await openBy(page, trigger, 'press')
      await note(`${id}, trigger of an open list`, trigger)
      await noteList(page, id)
      await shoot(`${id}, open`, page, trigger)
      await close(page, trigger)
      if (id !== 'lead') continue
      await openBy(page, trigger, 'Enter')
      await note(`${id}, trigger of a list Enter opened`, trigger)
      await close(page, trigger)
      if (theme === 'light') {
        // Where a press on the trigger, and on an item, lands.
        let where = touch ? 'taps' : 'clicks'
        let edgesOf = async (target: Locator) => {
          let box = (await target.boundingBox())!
          return [
            [Math.ceil(box.x) + 1, box.y + box.height / 2],
            [Math.floor(box.x + box.width) - 2, box.y + box.height / 2],
            [box.x + box.width / 2, Math.ceil(box.y) + 1],
            [box.x + box.width / 2, Math.floor(box.y + box.height) - 2],
          ] as [number, number][]
        }
        let areaOf = (target: Locator) =>
          target.evaluate((element) => {
            let box = element.getBoundingClientRect()
            let count = 0
            for (let y = box.top - 20; y < box.bottom + 20; y += 0.5) {
              let hit = document.elementFromPoint(box.x + box.width / 2, y)
              if (hit && element.contains(hit)) count++
            }
            return `${count / 2}px`
          })
        let put = (name: string, value: string) => ((presses[name] ??= {})[side] = value)
        put(`${viewport.name}: trigger, height that takes a press`, await areaOf(trigger))
        let opened = 0
        for (let point of await edgesOf(trigger)) {
          await press(page, ...point)
          if (await reaches(page, trigger, true)) opened++
          await close(page, trigger)
        }
        put(`${viewport.name}: ${where} just inside the trigger's 4 edges that open it`, String(opened))
        let chosen = 0
        for (let edge of [0, 1, 2, 3]) {
          await openBy(page, trigger, 'press')
          let fruit = ['Grapes', 'Blueberry'][edge % 2]!
          let option = page.locator('[role="option"]:visible', { hasText: fruit })
          if (edge === 0) put(`${viewport.name}: item, height that takes a press`, await areaOf(option))
          await press(page, ...(await edgesOf(option))[edge]!)
          await reaches(page, trigger, false)
          if ((await trigger.innerText()).includes(fruit)) chosen++
          await close(page, trigger)
        }
        put(`${viewport.name}: ${where} just inside an item's 4 edges that choose it`, String(chosen))
      } else {
        await openBy(page, trigger, 'press')
        await press(page, ...(await centerOf(page.locator('[role="option"]:visible', { hasText: 'Blueberry' }))))
        await reaches(page, trigger, false)
        await close(page, trigger)
      }
      await note(`${id}, trigger with a choice`, trigger)
      await shoot(`${id}, chosen`, page, trigger)
    }
    if (side === 'after') {
      for (let mode of Object.keys(modes) as Mode[]) {
        await page.emulateMedia({ colorScheme: options.colorScheme, ...plain, ...modes[mode] })
        let trigger = await triggerOf(page, side, 'groups')
        await settle(page)
        await note('groups, trigger at rest', trigger, mode)
        await focusByKey(page, trigger)
        await note('groups, trigger with keyboard focus', trigger, mode)
        await shoot(`${mode}: keyboard focus`, page, trigger)
        await page.keyboard.press('Enter')
        await reaches(page, trigger, true)
        await note('groups, trigger of an open list', trigger, mode)
        await noteList(page, 'groups', mode)
        await shoot(`${mode}: open`, page, trigger)
        await close(page, trigger)
      }
    }
    // The small trigger: shadcn shows it only in its example file, drawn here with the default preset, which is Nova.
    let small: Locator
    if (side === 'shadcn') {
      let url = 'https://ui.shadcn.com/preview/base/select-example?preset=b0'
      await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
      await page.waitForTimeout(2000)
      small = await center(page.locator(`${triggers}[data-size="sm"]:visible`, { hasText: 'Select a fruit' }).first())
    } else small = await triggerOf(page, side, 'sizes')
    await note('small, trigger at rest', small)
    await shoot('small, at rest', page, small)
    await focusByKey(page, small)
    await shoot('small, keyboard focus', page, small)
    await close(page, small)
    await openBy(page, small, 'press')
    await noteList(page, 'small')
    await shoot('small, open', page, small)
    await page.context().close()
  }
  let jobs = viewports.flatMap((viewport) =>
    themes.flatMap((theme) => sides.map((side) => ({ side, viewport, theme }))),
  )
  await runAll(jobs, visit, 12)
  let order = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
  await Promise.all(order.map((key) => drawPairs(browser, key, shots[key]!)))
  let captured = stamp(browser)
  await browser.close()

  // Type the element only passes on, since its own children set theirs.
  let unseen = (name: string, property: string) =>
    (/, (list|separator)$/.test(name) && ['font size', 'line height', 'text'].includes(property)) ||
    (name.endsWith('separator') && property === 'width')
  /** Joins the parts, windows and themes that read the same, so each difference is one line. */
  let lines = (wanted: (cells: string[]) => boolean) => {
    let places = new Map<string, { cells: string[]; where: string[] }>()
    for (let key of order)
      for (let [name, readings] of Object.entries(record[key]!)) {
        if (!sides.every((side) => readings[side])) continue
        for (let property of Object.keys(readings.after!)) {
          let cells = sides.map((side) => readings[side]![property]!)
          if (!wanted(cells) || unseen(name, property)) continue
          let id = [name, property, ...cells].join('|')
          let line = places.get(id) ?? { cells: [name, property, ...cells], where: [] }
          line.where.push(key)
          places.set(id, line)
        }
      }
    let joined = new Map<string, string[]>()
    for (let { cells, where } of places.values()) {
      let id = [...cells.slice(1), where.length === 4 ? 'all' : where.join(', ')].join('|')
      joined.set(id, [...(joined.get(id) ?? []), cells[0]!])
    }
    return [...joined].map(([id, names]) => {
      // An example's parts together, such as "trigger at rest: lead, groups".
      let byPart = Map.groupBy(names, (name) => name.slice(name.indexOf(', ') + 2))
      let parts = [...byPart].map(([part, all]) => `${part} (${all.map((name) => name.split(', ')[0]).join(', ')})`)
      return [parts.join('; '), ...id.split('|')]
    })
  }
  let head = ['Part', 'Property', 'shadcn', 'Before', 'After', 'Window and theme']
  let modeRows = Object.entries(record['desktop light']!)
    .filter(([, readings]) => readings['more contrast'])
    .flatMap(([name, readings]) =>
      ['border', 'ring', 'fill', 'text', 'height'].map((property) => [
        name,
        property,
        readings.after![property]!,
        ...(Object.keys(modes) as Mode[]).map((mode) => readings[mode]?.[property] ?? 'not there'),
      ]),
    )
    .filter((cells) => new Set(cells.slice(2)).size > 1)
  save('looks', "Select's sizes, states and presses", captured, { presses, readings: record }, [
    'The names in parentheses are the examples of the Select page, and `small` the trigger with `size: "sm"`. shadcn draws that one only in [its example file](https://ui.shadcn.com/preview/base/select-example?preset=b0).',
    '',
    `Pictures: ${order.map((key) => `[${key}](pairs/${key.replace(' ', '-')}.webp)`).join(', ')}.`,
    '',
    '## What matches now and did not before',
    '',
    ...table(
      head,
      lines(([shadcn, before, after]) => shadcn === after && before !== after),
    ),
    '',
    '## What still differs',
    '',
    ...table(
      head,
      lines(([shadcn, , after]) => shadcn !== after),
    ),
    '',
    '## Presses',
    '',
    ...table(
      ['What', 'shadcn', 'Before', 'After'],
      Object.entries(presses).map(([name, cells]) => [name, ...sides.map((side) => cells[side] ?? 'not there')]),
    ),
    '',
    '## The build after, by what the reader asks for',
    '',
    'On the desktop in light, where a setting changes something.',
    '',
    ...table(['Part', 'Property', 'Default', 'More contrast', 'Forced colors', 'Reduced motion'], modeRows),
  ])
}

/** Draws every state as a row, with the three sides beside each other at one scale. */
async function drawPairs(browser: Browser, key: string, sources: Partial<Record<Side, Record<string, Buffer>>>) {
  let rows = [...new Set(sides.flatMap((side) => Object.keys(sources[side]!)))]
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, dark }) => {
      let scale = 0.75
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
      let [gap, label] = [20, 230]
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
        context.fillText(name, 4, top + Math.min(heights[index]! / 2, 40), label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      caption: `Select, ${key}`,
      dark: key.endsWith('dark'),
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
  writeFileSync(join(out, 'pairs', `${key.replace(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

async function keys() {
  let moves = [
    'Enter; Space; ArrowDown; ArrowUp; Home; End; b; Alt+ArrowDown; PageDown',
    'Enter ArrowDown ArrowDown; Enter End; Enter End ArrowDown; Enter ArrowUp; Enter PageDown; Enter End PageUp',
    'Enter g; Enter b b; Enter ArrowDown Enter; Enter ArrowDown Space; Enter ArrowDown Tab; Enter ArrowDown Shift+Tab',
    'Enter ArrowDown Escape; Enter ArrowDown Alt+ArrowUp; Enter ArrowDown Enter Enter; Enter ArrowDown Enter ArrowUp',
  ].flatMap((line) => line.split('; '))
  let open = moves.filter((move) => /^Enter (ArrowDown ArrowDown|End|ArrowUp|PageDown|g|b)/.test(move))
  let steps = [
    ...moves.map((move) => ({ id: 'lead', move })),
    ...['groups', 'scrollable'].flatMap((id) => open.map((move) => ({ id, move }))),
  ]
  interface Heard {
    focus: string
    active: string
    trigger: string
    list: string
  }
  let heard: Record<string, Partial<Record<Side, Heard>>> = {}
  for (let { id, move } of steps) heard[`${id}: ${move.replaceAll(' ', ', ')}`] = {}
  let browser = await chromium.launch()
  let jobs = steps.flatMap((step) => sides.map((side) => ({ ...step, side })))
  await runAll(
    jobs,
    async ({ id, move, side }) => {
      let page = await openPage(browser, side, 'select')
      let trigger = await triggerOf(page, side, id)
      await page.keyboard.press('Shift')
      await trigger.focus()
      for (let key of move.split(' ')) {
        await page.keyboard.press(key)
        await page.waitForTimeout(300)
      }
      let session = await page.context().newCDPSession(page)
      let { nodes } = await session.send('Accessibility.getFullAXTree')
      type Node = (typeof nodes)[number]
      let get = (node: Node | undefined, name: string) =>
        node?.properties?.find((property) => property.name === name)?.value
      let say = (node: Node | undefined) => {
        if (!node) return 'nothing'
        let states = ['expanded', 'selected']
          .filter((name) => get(node, name))
          .map((name) => (get(node, name)!.value ? name : `not ${name}`))
        let words = [node.role?.value, node.name?.value ? `“${node.name.value}”` : 'without a name', ...states]
        if (node.value?.value) words.push(`value “${node.value.value}”`)
        return words.join(', ')
      }
      let focused = nodes.filter((node) => get(node, 'focused')?.value).at(-1)
      let active = get(focused, 'activedescendant')?.relatedNodes?.[0]?.backendDOMNodeId
      let list = nodes.find((node) => node.role?.value === 'listbox' && !node.ignored)
      heard[`${id}: ${move.replaceAll(' ', ', ')}`]![side] = {
        focus: say(focused),
        active: active
          ? say(nodes.find((node) => node.backendDOMNodeId === active))
          : focused?.role?.value === 'option'
            ? say(focused)
            : 'none',
        trigger: `${(await trigger.innerText()).trim()}, ${(await isOpen(trigger)) ? 'open' : 'closed'}`,
        list: say(list),
      }
      await page.context().close()
    },
    14,
  )
  // The highlight once the pointer moved onto Banana and out of the list, and after a key from there.
  let left: Record<string, Partial<Record<Side, string>>> = {}
  let after = ['nothing', 'ArrowDown', 'ArrowUp', 'g', 'Enter']
  for (let key of after) left[key] = {}
  await runAll(
    after.flatMap((key) => sides.map((side) => ({ key, side }))),
    async ({ key, side }) => {
      for (let attempt = 0; attempt < 5 && left[key]![side] === undefined; attempt++) {
        let page = await openPage(browser, side, 'select')
        let trigger = await triggerOf(page, side, 'lead')
        await page.mouse.click(...(await centerOf(trigger)))
        // A slow release over the list that just opened chooses an item. Such a run tells nothing.
        if (await reaches(page, trigger, true)) {
          let box = (await page.locator('[role="option"]:visible', { hasText: 'Banana' }).boundingBox())!
          await page.mouse.move(box.x + 30, box.y + 8, { steps: 3 })
          await page.waitForTimeout(150)
          await page.mouse.move(box.x + 500, box.y, { steps: 6 })
          await page.waitForTimeout(250)
          if (key !== 'nothing') await page.keyboard.press(key)
          await page.waitForTimeout(250)
          let marked = await page.locator('[role="option"][data-highlighted]:visible').allInnerTexts()
          left[key]![side] =
            `${marked.map((text) => text.trim()).join() || 'none'}, ${(await isOpen(trigger)) ? 'open' : 'closed'}, value ${(await trigger.innerText()).trim()}`
        }
        await page.context().close()
      }
    },
  )
  let captured = stamp(browser)
  await browser.close()
  let cell = (heard: Heard) => `${heard.trigger}; on ${heard.active === 'none' ? heard.focus : heard.active}`
  let rows = Object.entries(heard).map(([name, by]) => {
    let same = by.shadcn!.active === by.after!.active && by.shadcn!.trigger === by.after!.trigger
    return [
      name,
      cell(by.shadcn!),
      cell(by.after!),
      same ? 'same' : 'differs',
      cell(by.before!) === cell(by.after!) ? 'no' : 'yes',
    ]
  })
  let sample = heard['lead: Enter, ArrowDown, ArrowDown']!
  save('keys', "Select's keys and what a screen reader is told", captured, { heard, left }, [
    "The keys start on a closed trigger with focus and nothing chosen. Each cell shows the trigger's text, whether the list is open, and the option the accessibility tree names as focused (shadcn) or as the combobox's active descendant (RemixCN), or what has focus while no option does. No screen reader ran.",
    '',
    ...table(['Keys', 'shadcn', 'After', 'Result', 'Changed by this batch'], rows),
    '',
    '## What the tree says after Enter, Arrow Down, Arrow Down',
    '',
    ...table(
      ['Side', 'Focus', 'Active option', 'List'],
      sides.map((side) => [titles[side], sample[side]!.focus, sample[side]!.active, sample[side]!.list]),
    ),
    '',
    '## After the pointer leaves the list',
    '',
    'The mouse opens the list, moves onto Banana and out of the list. Each cell shows the highlighted option after the key.',
    '',
    ...table(
      ['Key', 'shadcn', 'Before', 'After'],
      after.map((key) => [key, ...sides.map((side) => left[key]![side] ?? 'not read')]),
    ),
  ])
}

async function rings() {
  let flows = [
    'mouse down; click; click, choose; click, outside; click, Escape; click, ArrowDown, Enter',
    'Enter; Enter, Escape; Enter, choose; click, Escape, Shift+Tab, Tab',
  ].flatMap((line) => line.split('; '))
  let seen: Record<string, Record<string, string>> = {}
  for (let flow of flows) seen[flow] = {}
  let browsers = await Promise.all([chromium.launch(), firefox.launch()])
  let jobs = flows.flatMap((flow) => browsers.flatMap((browser) => sides.map((side) => ({ flow, browser, side }))))
  let follow = async ({ flow, browser, side }: (typeof jobs)[number]) => {
    let page = await openPage(browser, side, 'select')
    let trigger = await triggerOf(page, side, 'lead')
    let [x, y] = await centerOf(trigger)
    for (let step of flow.split(', ')) {
      if (step === 'mouse down') {
        await page.mouse.move(x, y)
        await page.mouse.down()
      } else if (step === 'click') await page.mouse.click(x, y)
      else if (step === 'outside') await page.mouse.click(20, 400)
      else if (step === 'choose') await page.locator('[role="option"]:visible', { hasText: 'Grapes' }).click()
      else {
        if (flow.startsWith('Enter') && !(await isOpen(trigger))) {
          await page.keyboard.press('Shift')
          await trigger.focus()
        }
        await page.keyboard.press(step)
      }
      await page.waitForTimeout(350)
      // On a busy machine, a slow release over the list that just opened chooses an item. Such a run tells nothing.
      if ((step === 'click' || flow.startsWith(step)) && !(await isOpen(trigger))) {
        await page.context().close()
        return false
      }
    }
    // shadcn draws its ring as a shadow, and RemixCN as an outline.
    let look = await trigger.evaluate(read)
    let drawn = look.ring !== 'none' || look.shadow!.includes('3px')
    seen[flow]![`${browser.browserType().name()} ${side}`] = drawn ? 'ring' : 'none'
    await page.context().close()
    return true
  }
  await runAll(jobs, async (job) => {
    for (let attempt = 0; attempt < 5; attempt++) if (await follow(job)) return
    throw new Error(`${job.side} ${job.browser.browserType().name()}: ${job.flow} never opens the list`)
  })
  let captured = stamp(...browsers)
  await Promise.all(browsers.map((browser) => browser.close()))
  let columns = ['chromium', 'firefox'].flatMap((name) => sides.map((side) => `${name} ${side}`))
  save('rings', "The Select trigger's focus ring", captured, { seen }, [
    'Whether the trigger shows its focus ring after the steps, on the first example. The keys that start a row follow keyboard focus.',
    '',
    ...table(
      ['Steps', ...columns.map((column) => column.replace('chromium', 'Chromium,').replace('firefox', 'Firefox,'))],
      flows.map((flow) => [flow, ...columns.map((column) => seen[flow]![column]!)]),
    ),
  ])
}

async function pages() {
  let components = ['button-group', 'combobox', 'field', 'input', 'label', 'message-scroller']
  let selectors: Record<string, string> = {
    'select trigger': triggers,
    'text input': 'input[data-slot="input"]',
  }
  let found: Record<string, Partial<Record<Side, string>>> = {}
  let browser = await chromium.launch()
  let jobs = components.flatMap((component) =>
    viewports.flatMap((viewport) => sides.map((side) => ({ component, viewport, side }))),
  )
  await runAll(jobs, async ({ component, viewport, side }) => {
    let page = await openPage(browser, side, component, {
      viewport: { width: viewport.width, height: viewport.height },
      hasTouch: viewport.name === 'mobile',
    })
    let put = (name: string, value: string) => ((found[`${component} ${viewport.name}: ${name}`] ??= {})[side] = value)
    let spec = specs.find(({ name }) => name === component)!
    for (let [index, example] of spec.examples.filter((candidate) => candidate.shadcn).entries()) {
      let attribute = `data-m-${index}`
      let result = await locatePreview(
        page,
        (side === 'shadcn' ? example.shadcn : example.remixcn)!,
        attribute,
        '[data-slot]',
      )
      if (result !== 'found') continue
      for (let [name, selector] of Object.entries(selectors)) {
        let heights = await page
          .locator(`[${attribute}] :is(${selector})`)
          .evaluateAll((elements) =>
            elements
              .filter((element) => element.checkVisibility())
              .map(
                (element) =>
                  `${Math.round(element.getBoundingClientRect().height * 100) / 100}px${getComputedStyle(element).boxShadow.replace(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?/g, '') === 'none' || !/[1-9]px/.test(getComputedStyle(element).boxShadow) ? '' : ' with a shadow'}`,
              ),
          )
        if (heights.length > 0) put(`${example.title}, ${name}`, [...new Set(heights)].join(', '))
      }
      let trigger = page.locator(`[${attribute}] ${triggers}`).first()
      let input = page.locator(`[${attribute}] input[role="combobox"]`).first()
      let opener = (await trigger.count()) > 0 ? trigger : component === 'combobox' ? input : undefined
      if (!opener || (await opener.count()) === 0 || !(await opener.isVisible()) || (await opener.isDisabled()))
        continue
      await center(opener)
      await opener.focus()
      await page.keyboard.press('ArrowDown')
      if (!(await reaches(page, opener, true))) continue
      let look = async (selector: string) => {
        let target = page.locator(selector).first()
        if ((await target.count()) === 0) return undefined
        let { height, padding, gap } = await target.evaluate(read)
        return `${height}, padding ${padding}, gap ${gap}`
      }
      let item = await look('[role="option"]:visible')
      if (item) put(`${example.title}, list item`, item)
      let label = await look(':is([data-slot="select-label"], [data-slot="combobox-label"]):visible')
      if (label) put(`${example.title}, list label`, label)
      await page.keyboard.press('Escape')
      await reaches(page, opener, false)
    }
    await page.context().close()
  })
  let captured = stamp(browser)
  await browser.close()
  let cellsOf = (name: string) => sides.map((side) => found[name]?.[side] ?? 'not there')
  let rows = Object.keys(found)
    .sort()
    .map((name) => [name, ...cellsOf(name)])
  // Both windows on one line where they read the same, and only what a select has a part in.
  let shown = rows
    .filter(([name, , before, after]) => /(trigger|item|label)$/.test(name!) || before !== after)
    .flatMap(([name, ...cells]) => {
      let [desktop, mobile] = [name!.replace(' mobile:', ' desktop:'), name!.replace(' desktop:', ' mobile:')]
      let same = [desktop, mobile].every((key) => found[key] && cellsOf(key).join() === cells.join())
      if (!same) return [[name!, ...cells]]
      return name === desktop ? [[name.replace(' desktop:', ':'), ...cells]] : []
    })
  save(
    'pages',
    'Selects on the pages of other components',
    captured,
    { found: Object.fromEntries(rows.map(([name, ...cells]) => [name, cells])) },
    [
      'Each distinct height in the examples both sites show, and the first item and label of the list their first select, or on the Combobox page their combobox, opens. [#1496](https://github.com/janhesters/remixcn/issues/1496) owns the measures of Combobox itself.',
      '',
      ...table(['Where', 'shadcn', 'Before', 'After'], shown),
    ],
  )
}

const parts: Record<string, () => Promise<void>> = { looks, keys, rings, pages }
if (!Object.hasOwn(parts, values.part)) throw new Error(`No part ${values.part}`)
await parts[values.part]!()
