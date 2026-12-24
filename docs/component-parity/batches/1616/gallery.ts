// Compares every Area, Bar, Line and Tooltip chart of the gallery with
// shadcn's, in two RemixCN builds, the one before #1616 and the one after it:
// the scale, every grid line, bar and curve, which labels the axis draws and
// how far they sit from the plot, and what the arrow keys, the mouse and a tap
// read. shadcn's gallery frames each chart's own page, so that page opens here
// at the width that makes its chart as wide as RemixCN's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1616/gallery.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <text>]
// It writes gallery.json, summary.md and pairs/, and fails when a chart of the
// after build is off. --only keeps the charts whose name holds the text.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { createFileCache, createLimit, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ViewportName } from '../../style-records.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string', default: '' },
  },
})
const { before, after, out: target } = values
if (!before || !after || !target) throw new Error('Name --before, --after and --out')
const out = resolve(target)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Own = Exclude<Side, 'shadcn'>
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }

const categories = ['area', 'bar', 'line', 'tooltip'] as const
const catalog = JSON.parse(readFileSync(new URL('../../../../registry/catalog.json', import.meta.url), 'utf8')) as {
  charts: { items: { name: string; category: string; fullWidth?: boolean }[] }
}
const charts = catalog.charts.items
  .filter(({ category }) => (categories as readonly string[]).includes(category))
  .filter(({ name }) => name.includes(values.only))
const wide = new Set(charts.filter(({ fullWidth }) => fullWidth).map(({ name }) => name))

/** Runs in the page: a chart's grid lines, marks, labels and colors, in pixels from the chart's top left corner. */
function readPlot(element: Element) {
  let shadcn = element.matches('.recharts-wrapper')
  let own = element.getBoundingClientRect()
  let all = (theirs: string, ours: string) => [...element.querySelectorAll<SVGGraphicsElement>(shadcn ? theirs : ours)]
  let box = (part: Element) => {
    let { left, top, width, height } = part.getBoundingClientRect()
    return { left: left - own.left, top: top - own.top, width, height }
  }
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
    return `rgb(${red}, ${green}, ${blue})${alpha! < 255 ? ` at ${Math.round((alpha! / 255) * 100)}%` : ''}`
  }
  let label = (part: Element) => ({ text: part.textContent!, ...box(part) })
  let lines = all('.recharts-cartesian-grid-horizontal line', '[data-slot="chart-grid"] line').filter(
    (line) => line.getAttribute('y1') === line.getAttribute('y2'),
  )
  let bars = all('.recharts-bar-rectangle path', '[data-slot="chart-bar"] path')
  let curves = all(
    '.recharts-area-area, .recharts-line-curve',
    '[data-slot="chart-area"] path, [data-slot="chart-line"] path',
  )
  let xLabels = all('.recharts-xAxis-tick-labels text', '[data-slot="chart-x-axis"] text')
  let line = lines[0] && getComputedStyle(lines[0])
  let words = xLabels[0] && getComputedStyle(xLabels[0])
  return {
    width: own.width,
    height: own.height,
    grid: lines.map((each) => box(each).top).sort((a, b) => a - b),
    line: line ? `${line.strokeWidth} ${rgb(line.stroke)}` : 'none',
    words: words ? `${words.fontSize} ${rgb(words.fill)}` : 'none',
    bars: bars.map(box).filter(({ width, height }) => width > 0 && height > 0),
    marks: [...bars, ...curves].map(box).filter(({ height }) => height > 0),
    x: xLabels.map(label),
    y: all('.recharts-yAxis-tick-labels text', '[data-slot="chart-y-axis"] text').map(label),
    names: all(
      '.recharts-label-list text',
      '[data-slot="chart-bar"] text, [data-slot="chart-line"] text, [data-slot="chart-label-list"] text',
    ).map(label),
  }
}
type Plot = ReturnType<typeof readPlot>

/** Reads a chart once its whole drawing stays the same over three reads, since Recharts reveals it over 1.5 seconds. */
async function settled(chart: Locator): Promise<Plot> {
  let last = ''
  let same = 0
  for (let attempt = 0; attempt < 100; attempt++) {
    let plot = await chart.evaluate(readPlot)
    // The markup holds the clip and the dashes that reveal an area or a line.
    let text = plot.marks.length > 0 ? await chart.evaluate((element) => element.outerHTML) : ''
    same = text !== '' && text === last ? same + 1 : 0
    if (same >= 2) return plot
    last = text
    await chart.page().waitForTimeout(200)
  }
  throw new Error('The chart never came to rest')
}

const chartOf = (side: Side) => (side === 'shadcn' ? '.recharts-wrapper' : '[data-slot="chart-surface"]')
const tooltipOf = (side: Side) =>
  side === 'shadcn' ? '.recharts-tooltip-wrapper > div' : '[data-slot="chart-tooltip-content"]'

/** By chart, size and theme, then side. The actions are read in the light theme only. */
const plots = new Map<string, Partial<Record<Side, Plot>>>()
const actions = new Map<string, Partial<Record<Side, { keys: string; pointer: string }>>>()
const shots = new Map<string, Partial<Record<Side, Buffer>>>()
const crowded: Record<string, string> = {}
const deployments = new Set<string>()
function put<Value>(map: Map<string, Partial<Record<Side, Value>>>, key: string, side: Side, value: Value) {
  map.set(key, { ...map.get(key), [side]: value })
}

const cache = createFileCache()
const browser = await chromium.launch()

async function openPage(side: Side, viewport: ViewportName, path: string, width?: number) {
  let context = await browser.newContext({
    viewport: { ...viewportSizes[viewport], ...(width ? { width } : {}) },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: viewport === 'mobile',
  })
  if (side === 'shadcn') await context.route('**/*', cache)
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded' })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') {
    let id = /data-dpl-id="([^"]+)"/.exec(await response.text())?.[1]
    if (id) deployments.add(id)
  }
  await page.locator(chartOf(side)).first().waitFor()
  await page.evaluate(() => document.fonts.ready)
  return { context, page }
}

/** What the tooltip says, and that it's the shown one: shadcn keeps a hidden one in the page. */
async function says(tooltip: Locator) {
  await tooltip.waitFor({ timeout: 2000 })
  return (await tooltip.innerText()).replace(/\s*\n\s*/g, ' ').trim()
}

/** What Arrow Right reads from the focused chart. */
async function pressKeys(page: Page, side: Side, chart: Locator, scope: Locator) {
  await (side === 'shadcn' ? chart.locator('svg.recharts-surface').first() : chart).focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(300)
  let read = await says(scope.locator(tooltipOf(side)).first()).catch(() => 'nothing')
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  return read
}

/** What the mouse, or a tap, reads over the chart's second category. */
async function point(page: Page, side: Side, viewport: ViewportName, chart: Locator, scope: Locator) {
  let tooltip = scope.locator(tooltipOf(side)).first()
  // Recharts takes no pointer while it draws.
  for (let attempt = 0; attempt < 4; attempt++) {
    let box = (await chart.boundingBox())!
    let [x, y] = [box.x + box.width * 0.3, box.y + box.height * 0.5]
    if (viewport === 'mobile') await page.touchscreen.tap(x, y)
    else {
      await page.mouse.move(x, box.y - 4)
      await page.mouse.move(x, y, { steps: 4 })
    }
    await page.waitForTimeout(300)
    let read = await says(tooltip).catch(() => 'nothing')
    if (read !== 'nothing') {
      await page.mouse.move(2, 2)
      return read
    }
  }
  return 'nothing'
}

/** The chart with 10px above it, where the top value of an axis may reach. */
async function picture(page: Page, chart: Locator) {
  await chart.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let { x, y, width, height } = (await chart.boundingBox())!
  return page.screenshot({ clip: { x, y: y - 10, width, height: height + 10 } })
}

async function readThemes(
  page: Page,
  side: Side,
  viewport: ViewportName,
  found: { name: string; chart: Locator; scope: Locator }[],
) {
  for (let { chart } of found) await settled(chart)
  for (let theme of themeNames) {
    // The drawing is at rest, and a change of theme only repaints it.
    await page.emulateMedia({ colorScheme: theme })
    await page.waitForTimeout(300)
    for (let { name, chart } of found) {
      let key = `${name} | ${viewport} ${theme}`
      put(plots, key, side, await chart.evaluate(readPlot))
      put(shots, key, side, await picture(page, chart))
    }
  }
  await page.emulateMedia({ colorScheme: 'light' })
  // The keys of every chart first, since a tap changes how the next focus reads.
  let keys = new Map<string, string>()
  for (let { name, chart, scope } of found) keys.set(name, await pressKeys(page, side, chart, scope))
  // shadcn's charts mix a pointer's row with the keys', so they start again.
  if (side === 'shadcn') {
    await page.reload({ waitUntil: 'domcontentloaded' })
    for (let { chart } of found) await settled(chart)
  }
  for (let { name, chart, scope } of found) {
    await chart.scrollIntoViewIfNeeded()
    let pointer = await point(page, side, viewport, chart, scope)
    put(actions, `${name} | ${viewport}`, side, { keys: keys.get(name)!, pointer })
  }
}

async function readOwn(side: Own, viewport: ViewportName, category: (typeof categories)[number]) {
  let names = charts.filter((chart) => chart.category === category).map(({ name }) => name)
  if (names.length === 0) return
  let { context, page } = await openPage(side, viewport, `/charts/${category}/`)
  try {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let found = names.map((name) => {
      let scope = page.locator(`[data-docs-chart="${name}"]`)
      return { name, scope, chart: scope.locator(chartOf(side)) }
    })
    for (let { chart } of found) await chart.and(page.locator('[role="application"]')).waitFor()
    await readThemes(page, side, viewport, found)
    // The labels at twice the text size, clear of the plot, of each other and of the chart's end or legend.
    if (side === 'after') {
      await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
      for (let { name, chart, scope } of found) {
        await settled(chart)
        crowded[`${name} | ${viewport}`] = await scope.evaluate(readRoom)
      }
    }
  } finally {
    await context.close()
  }
}

/** Runs in the page: how much room a chart's x labels have above, below and between them. */
function readRoom(element: Element) {
  let boxes = (selector: string) => [...element.querySelectorAll(selector)].map((part) => part.getBoundingClientRect())
  let labels = boxes('[data-slot="chart-x-axis"] text').sort((a, b) => a.left - b.left)
  if (labels.length === 0) return 'no labels'
  let marks = boxes('[data-slot="chart-grid"] line, [data-slot="chart-bar"] path')
  let plot = Math.max(...marks.map(({ bottom }) => bottom))
  let legend = boxes('[data-slot="chart-legend-item"]').filter(({ top }) => top > plot)
  let end =
    legend.length > 0 ? Math.min(...legend.map(({ top }) => top)) : boxes('[data-slot="chart-surface"]')[0]!.bottom
  let above = Math.min(...labels.map(({ top }) => top)) - plot
  let below = end - Math.max(...labels.map(({ bottom }) => bottom))
  let between = Math.min(...labels.slice(1).map(({ left }, index) => left - labels[index]!.right))
  return [above, below, between].map((room) => room.toFixed(1)).join(', ')
}

/** The width of each chart in the after build, by chart and size. */
const widths = new Map<string, number>()
async function readWidths(viewport: ViewportName, category: (typeof categories)[number]) {
  let { context, page } = await openPage('after', viewport, `/charts/${category}/`)
  try {
    for (let { name } of charts.filter((chart) => chart.category === category)) {
      let box = await page.locator(`[data-docs-chart="${name}"] [data-slot="chart"]`).boundingBox()
      widths.set(`${name} | ${viewport}`, box!.width)
    }
  } finally {
    await context.close()
  }
}

/** shadcn's page of one chart, at the width that makes its chart as wide as RemixCN's. */
async function readReference(name: string, viewport: ViewportName) {
  let own = widths.get(`${name} | ${viewport}`)!
  let { context, page } = await openPage('shadcn', viewport, `/view/new-york-v4/${name}`, Math.round(own + 50))
  try {
    // The page's own padding depends on its width, so the first try may miss.
    let container = page.locator('[data-slot="chart"]').first()
    for (let attempt = 0; attempt < 3; attempt++) {
      let missing = Math.round(own - (await container.boundingBox())!.width)
      if (missing === 0) break
      let size = page.viewportSize()!
      await page.setViewportSize({ width: size.width + missing, height: size.height })
    }
    let chart = page.locator(chartOf('shadcn')).first()
    // Recharts draws again a moment after its container's width changes.
    await page.waitForFunction(
      ([selector, width]) => Math.abs(document.querySelector(selector)!.getBoundingClientRect().width - width) <= 1,
      [chartOf('shadcn'), own] as const,
    )
    await readThemes(page, 'shadcn', viewport, [{ name, chart, scope: page.locator('body') }])
  } finally {
    await context.close()
  }
}

const retried = async (name: string, read: () => Promise<void>) => {
  try {
    await read()
  } catch (error) {
    // A page that loaded too slowly gets one more try, which reads all of it again.
    console.warn(`Again: ${name}: ${(error as Error).message.split('\n')[0]}`)
    await read()
  }
}
// A few pages at a time keep the machine, and shadcn's site, free enough for each to settle.
const limit = createLimit(8)
await Promise.all(
  viewportNames.flatMap((viewport) =>
    categories.map((category) =>
      limit(() => retried(`widths ${category} ${viewport}`, () => readWidths(viewport, category))),
    ),
  ),
)
await Promise.all([
  ...viewportNames.flatMap((viewport) =>
    categories.flatMap((category) =>
      (['before', 'after'] as const).map((side) =>
        limit(() => retried(`${category} ${viewport}, ${side}`, () => readOwn(side, viewport, category))),
      ),
    ),
  ),
  ...viewportNames.flatMap((viewport) =>
    charts.map(({ name }) => limit(() => retried(`${name} ${viewport}`, () => readReference(name, viewport)))),
  ),
])

const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }

/** Sets charts below each other, each with its three sides at one scale: beside each other, or stacked when wide. */
async function writePicture(file: string, caption: string, names: string[], at: string, stacked: boolean) {
  let page = await browser.newPage()
  try {
    let rows = names.map((name) => ({
      name,
      sources: sides.map((side) => ({
        title: titles[side],
        source: `data:image/png;base64,${shots.get(`${name} | ${at}`)![side]!.toString('base64')}`,
      })),
    }))
    let data = await page.evaluate(
      async ({ caption, rows, stacked }) => {
        let loaded = await Promise.all(
          rows.map(async ({ name, sources }) => ({
            name,
            images: await Promise.all(
              sources.map(async ({ title, source }) => {
                let image = new Image()
                image.src = source
                await image.decode()
                return { title, image }
              }),
            ),
          })),
        )
        let [gap, words] = [24, 32]
        let spots: { x: number; y: number; title: string; image: HTMLImageElement }[] = []
        let headings: { y: number; name: string }[] = []
        let y = 56
        let right = 0
        for (let { name, images } of loaded) {
          headings.push({ y: y + 24, name })
          y += 36
          let x = gap
          let bottom = y
          for (let { title, image } of images) {
            spots.push({ x, y: y + words, title, image })
            right = Math.max(right, x + image.width)
            bottom = Math.max(bottom, y + words + image.height)
            if (stacked) y = bottom + gap / 2
            else x += image.width + gap
          }
          y = bottom + gap
        }
        let canvas = document.createElement('canvas')
        canvas.width = right + gap
        canvas.height = y
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 26px sans-serif'
        context.fillText(caption, gap, 36)
        for (let { y, name } of headings) context.fillText(name, gap, y)
        context.font = '22px sans-serif'
        for (let { x, y, title, image } of spots) {
          context.fillText(title, x, y - 8)
          context.drawImage(image, x, y)
        }
        return canvas.toDataURL('image/webp', 0.75)
      },
      { caption, rows, stacked },
    )
    writeFileSync(join(out, 'pairs', `${file}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const pictures: (() => Promise<void>)[] = []
for (let viewport of viewportNames) {
  for (let theme of themeNames) {
    let at = `${viewport} ${theme}`
    let { width, height } = viewportSizes[viewport]
    let where = `${width}×${height}, ${theme}`
    // A wide chart is a picture of its own on the desktop, where three don't fit beside each other.
    let alone = (name: string) => name === 'chart-bar-negative' || (viewport === 'desktop' && wide.has(name))
    for (let { name } of charts)
      if (alone(name))
        pictures.push(() =>
          writePicture(
            `${name.slice(6)}-${viewport}-${theme}`,
            where,
            [name],
            at,
            viewport === 'desktop' && wide.has(name),
          ),
        )
    for (let category of categories) {
      let names = charts.filter((chart) => chart.category === category && !alone(chart.name)).map(({ name }) => name)
      if (names.length > 0)
        pictures.push(() => writePicture(`${category}-${viewport}-${theme}`, where, names, at, false))
    }
  }
}
await Promise.all(pictures.map((write) => limit(write)))
const version = browser.version()
await browser.close()

const round = (value: number) => Math.round(value * 10) / 10
const list = (numbers: number[]) => numbers.map((value) => `${round(value)}`).join(', ')
/** The plot's last line, or, in a chart without a grid, where its bars stand. */
const floor = ({ grid, marks }: Plot) => grid.at(-1) ?? Math.max(...marks.map(({ top, height }) => top + height))
const offset = (plot: Plot) => (plot.x.length === 0 ? undefined : plot.x[0]!.top + plot.x[0]!.height / 2 - floor(plot))
const middle = ({ left, width }: { left: number; width: number }) => left + width / 2
const words = (labels: { text: string }[]) => labels.map(({ text }) => text).join(', ') || 'none'
/** How far apart two lists of boxes are at most, in place or size, or undefined when they hold different boxes. */
function apart(theirs: Plot['bars'], ours: Plot['bars'], measures: (keyof Plot['bars'][number])[]) {
  if (theirs.length !== ours.length) return undefined
  return Math.max(
    0,
    ...theirs.flatMap((bar, index) => measures.map((measure) => Math.abs(bar[measure] - ours[index]![measure]))),
  )
}
const share = ({ grid, bars }: Plot) =>
  bars.length > 0 && grid.length > 1
    ? `${Math.round((Math.max(...bars.map(({ height }) => height)) / (grid.at(-1)! - grid[0]!)) * 100)}%`
    : '-'
const pixels = (value: number | undefined) => (value === undefined ? '-' : `${round(value)}px`)
const fine = (value: number | undefined) => (value === undefined ? '-' : `${value.toFixed(2)}px`)

const problems: string[] = []
const readings: Record<string, Record<string, Partial<Record<Side, string>> & { off?: string }>> = {}
for (let [key, row] of [...plots].sort(([a], [b]) => a.localeCompare(b, 'en'))) {
  let read = (measure: (plot: Plot) => string) =>
    Object.fromEntries(sides.map((side) => [side, measure(row[side]!)])) as Record<Side, string>
  let { shadcn: theirs, after: ours } = row as Record<Side, Plot>
  let below = { theirs: offset(theirs), ours: offset(ours) }
  let labelOff =
    below.theirs === undefined || below.ours === undefined ? undefined : Math.abs(below.theirs - below.ours)
  let gridOff =
    ours.grid.length === 0
      ? undefined
      : Math.max(0, ...theirs.grid.map((line) => Math.min(...ours.grid.map((own) => Math.abs(own - line)))))
  let extra = ours.grid.filter((line) => !theirs.grid.some((other) => Math.abs(other - line) < 1))
  let barsOff = theirs.bars.length === 0 ? undefined : apart(theirs.bars, ours.bars, ['top', 'height'])
  let sideways =
    theirs.x.length > 0 && words(theirs.x) === words(ours.x)
      ? Math.max(...theirs.x.map((label, index) => Math.abs(middle(label) - middle(ours.x[index]!))))
      : undefined
  readings[key] = {
    offset: { ...read((plot) => pixels(offset(plot))), off: fine(labelOff) },
    labels: { ...read((plot) => words(plot.x)), off: fine(sideways) },
    grid: {
      ...read((plot) => list(plot.grid) || 'none'),
      off: `${fine(gridOff)}${extra.length > 0 ? `, extra at ${list(extra)}` : ''}`,
    },
    bars: { ...read(share), off: fine(barsOff) },
    size: read((plot) => `${round(plot.width)} × ${round(plot.height)}px`),
    values: read((plot) => words(plot.y)),
    names: read((plot) => words(plot.names)),
    line: read((plot) => plot.line),
    words: read((plot) => plot.words),
  }
  if ((below.theirs === undefined) !== (below.ours === undefined)) problems.push(`${key}: only one side has labels`)
  if (labelOff !== undefined && labelOff >= 1) problems.push(`${key}: the labels sit ${fine(labelOff)} off`)
  if (words(theirs.x) !== words(ours.x)) problems.push(`${key}: ${words(theirs.x)}; ours: ${words(ours.x)}`)
  if (sideways !== undefined && sideways >= 1.5) problems.push(`${key}: a label is ${fine(sideways)} off sideways`)
  if (gridOff !== undefined && gridOff >= 0.5) problems.push(`${key}: a grid line is ${fine(gridOff)} off`)
  if (theirs.bars.length > 0 && !(barsOff !== undefined && barsOff < 0.75))
    problems.push(`${key}: a bar is ${fine(barsOff)} off, ${theirs.bars.length} and ${ours.bars.length} bars`)
}
for (let [key, room] of Object.entries(crowded)) {
  if (room === 'no labels') continue
  let [above, below, between] = room.split(', ').map(Number)
  if (above! < 0 || below! < -1 || between! < 0) problems.push(`${key}, text at 200%: room ${room}`)
}
for (let [key, row] of actions)
  if (row.before!.keys !== row.after!.keys || row.before!.pointer !== row.after!.pointer)
    problems.push(`${key}: the actions changed: ${JSON.stringify(row)}`)

/** One table row per chart and size; the themes share it unless their numbers differ. */
function table(measure: string, measured: (name: string) => boolean = () => true) {
  let places = new Map<string, string[]>()
  for (let [key, all] of Object.entries(readings)) {
    let [name, at] = key.split(' | ') as [string, string]
    if (!measured(name)) continue
    let row = all[measure]!
    let id = JSON.stringify([name, at.split(' ')[0], ...sides.map((side) => row[side]), ...(row.off ? [row.off] : [])])
    places.set(id, [...(places.get(id) ?? []), at.split(' ')[1]!])
  }
  return [...places].map(([id, themes]) => {
    let [name, viewport, ...cells] = JSON.parse(id) as string[]
    return `| ${[name, themes.length === 2 ? viewport : `${viewport} ${themes[0]}`, ...cells].join(' | ')} |`
  })
}
const head = (last?: string) => [
  `| Chart | Size | shadcn | Before | After |${last ? ` ${last} |` : ''}`,
  `| --- | --- | --- | --- | --- |${last ? ' --- |' : ''}`,
]
/** Measures that read alike in many charts show once, with how many charts share them. */
function shared(measure: string) {
  let counts = new Map<string, number>()
  for (let [key, all] of Object.entries(readings)) {
    let id = JSON.stringify([key.split(' ').at(-1), ...sides.map((side) => all[measure]![side])])
    counts.set(id, (counts.get(id) ?? 0) + 1)
  }
  return [...counts].map(([id, count]) => `| ${(JSON.parse(id) as string[]).join(' | ')} | ${count} |`)
}
const labeled = (name: string) => plots.get(`${name} | desktop light`)!.after!.x.length > 0
const barred = (name: string) => plots.get(`${name} | desktop light`)!.after!.bars.length > 0
const captured = new Date().toISOString()
const builds = { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'gallery.json'),
  `${JSON.stringify({ captured, browser: version, builds, readings, room: crowded, actions: Object.fromEntries([...actions].sort()) }, null, 1)}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The gallery's charts beside shadcn's, before and after #1616",
    '',
    `Captured ${captured} in Chromium ${version}, headless. Reference: ${origins.shadcn}/charts, build ${builds.shadcn.join(', ')}, each chart's own page at the width that makes its chart as wide as RemixCN's. Before: ${builds.before}. After: ${builds.after}. \`desktop\` is 1280×800 with a mouse, \`mobile\` 390×844 with touch. Both themes read alike unless a row names one. "Off" is the furthest the after build is from shadcn's.`,
    '',
    '## From the plot to the middle of the labels',
    '',
    ...head('Off'),
    ...table('offset', labeled),
    '',
    '## The labels, and how far they are sideways',
    '',
    ...head('Off'),
    ...table('labels', labeled),
    '',
    '## Grid lines, from the chart’s top in pixels',
    '',
    '"Extra" lines are those shadcn leaves out.',
    '',
    ...head('Off'),
    ...table('grid'),
    '',
    '## The tallest bar, as a share of the plot, and how far any bar’s top or height is off',
    '',
    ...head('Off'),
    ...table('bars', barred),
    '',
    '## Value axis',
    '',
    ...head(),
    ...table('values', (name) => /axes|horizontal|mixed/.test(name)),
    '',
    '## Labels on the bars and points',
    '',
    ...head(),
    ...table('names', (name) => plots.get(`${name} | desktop light`)!.shadcn!.names.length > 0),
    '',
    '## Size of the chart',
    '',
    'RemixCN counts the legend apart from the chart.',
    '',
    ...head(),
    ...table('size'),
    '',
    '## Grid line, and the labels’ size and color',
    '',
    '| Theme | shadcn | Before | After | Readings |',
    '| --- | --- | --- | --- | --- |',
    ...shared('line'),
    ...shared('words'),
    '',
    '## Room around the labels with text at 200%, after',
    '',
    'Pixels to the plot above, to the legend or the chart’s end below, and between the two closest labels.',
    '',
    '| Chart | desktop | mobile |',
    '| --- | --- | --- |',
    ...charts
      .filter(({ name }) => labeled(name))
      .map(({ name }) => `| ${name} | ${crowded[`${name} | desktop`]} | ${crowded[`${name} | mobile`]} |`),
    '',
    '## Keyboard, mouse and touch',
    '',
    'What the tooltip reads after Arrow Right on the focused chart, then with the mouse, or a tap on mobile, at 30% of the chart’s width.',
    '',
    '| Chart | Size | Input | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...[...actions]
      .sort(([a], [b]) => a.localeCompare(b, 'en'))
      .flatMap(([key, row]) =>
        (['keys', 'pointer'] as const).map(
          (input) => `| ${key} | ${input} | ${sides.map((side) => row[side]![input]).join(' | ')} |`,
        ),
      ),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
/** The differences README.md records with their reasons, which don't fail the comparison. */
const recorded = [
  /^chart-area-axes \| \w+ \w+: Jan, Feb, /,
  /^chart-(area|bar|line)-interactive \| \w+ \w+: Apr /,
  /^chart-bar-horizontal \| \w+ \w+: a bar is /,
]
const open = problems.filter((problem) => !recorded.some((known) => known.test(problem)))
console.log(`${problems.length - open.length} recorded differences`)
if (open.length > 0) {
  console.error(open.join('\n'))
  process.exitCode = 1
}
