// Compares the gallery's labels, keyboard and touch readings with shadcn's in
// two RemixCN builds, the one before #1618 and the one after it: the dates
// under the interactive charts, in each site's own font and in sans-serif, the negative chart's month names, the row each arrow key reads from
// focus to the last row, and the row a tap or the mouse reads at a mark's
// middle and edges. shadcn's gallery frames each chart's own page, so that page
// opens here at the width that makes its chart as wide as RemixCN's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1618/gallery.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes gallery.json, summary.md and pairs/, and fails when the after build
// skips a row, reads another mark's row, leaves out a month, or draws a date
// more than a day from shadcn's.
import { mkdirSync, writeFileSync } from 'node:fs'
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
  },
})
const { before, after, out: target } = values
if (!before || !after || !target) throw new Error('Name --before, --after and --out')
const out = resolve(target)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }

const interactive = ['chart-area-interactive', 'chart-bar-interactive', 'chart-line-interactive']
const tooltips = [
  'default',
  'indicator-line',
  'indicator-none',
  'label-none',
  'label-custom',
  'label-formatter',
  'formatter',
  'icons',
  'advanced',
].map((name) => `chart-tooltip-${name}`)
const horizontal = 'chart-bar-horizontal'
const negative = 'chart-bar-negative'
const walked = [...tooltips, horizontal, 'chart-bar-mixed', 'chart-bar-label-custom', negative, ...interactive]
const tapped = ['chart-bar-interactive', 'chart-line-interactive', horizontal]
const charts = [...new Set([...walked, ...tapped])]

const chartOf = (side: Side) => (side === 'shadcn' ? '.recharts-wrapper' : '[data-slot="chart-surface"]')
const tooltipOf = (side: Side) =>
  side === 'shadcn' ? '.recharts-tooltip-wrapper > div' : '[data-slot="chart-tooltip-content"]'
const datesOf = (side: Side) =>
  side === 'shadcn' ? '.recharts-xAxis-tick-labels text' : '[data-slot="chart-x-axis"] text'

const cache = createFileCache()
const browser = await chromium.launch()
const deployments = new Set<string>()
const widths = new Map<string, number>()
/** Each chart's rows, from RemixCN's table: the category and the values. */
const tables = new Map<string, string[][]>()

type Opened = { page: Page; side: Side; chart: Locator; scope: Locator }

/** Opens one chart alone on shadcn's side, and in its gallery page on RemixCN's, and waits until it's at rest. */
async function withChart<Result>(
  side: Side,
  viewport: ViewportName,
  name: string,
  read: (opened: Opened) => Promise<Result>,
  { font }: { font?: string } = {},
): Promise<Result> {
  let own = widths.get(`${name} | ${viewport}`)
  let context = await browser.newContext({
    viewport: { ...viewportSizes[viewport], ...(side === 'shadcn' ? { width: Math.round(own! + 50) } : {}) },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: viewport === 'mobile',
  })
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let page = await context.newPage()
    let path = side === 'shadcn' ? `/view/new-york-v4/${name}` : `/charts/${name.split('-')[1]}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded' })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (font) {
      await page.addStyleTag({ content: `* { font-family: ${font} !important }` })
    }
    let scope = page.locator(side === 'shadcn' ? 'body' : `[data-docs-chart="${name}"]`)
    let chart = scope.locator(chartOf(side)).first()
    await chart.waitFor()
    if (side === 'shadcn') {
      let id = /data-dpl-id="([^"]+)"/.exec(await response.text())?.[1]
      if (id) deployments.add(id)
      // The page's own padding depends on its width, so the first try may miss.
      let container = page.locator('[data-slot="chart"]').first()
      for (let attempt = 0; attempt < 3; attempt++) {
        let missing = Math.round(own! - (await container.boundingBox())!.width)
        if (missing === 0) break
        let size = page.viewportSize()!
        await page.setViewportSize({ width: size.width + missing, height: size.height })
      }
    } else {
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      await chart.and(page.locator('[role="application"]')).waitFor()
    }
    await page.evaluate(() => document.fonts.ready)
    await settle(chart)
    await chart.scrollIntoViewIfNeeded()
    return await read({ page, side, chart, scope })
  } finally {
    await context.close()
  }
}

/** Waits until the whole drawing stays the same over three reads, since Recharts reveals it over 1.5 seconds. */
async function settle(chart: Locator) {
  let last = ''
  let same = 0
  for (let attempt = 0; attempt < 100 && same < 2; attempt++) {
    let text = await chart.evaluate((element) => (element.querySelector('path') ? element.outerHTML : ''))
    same = text !== '' && text === last ? same + 1 : 0
    last = text
    await chart.page().waitForTimeout(200)
  }
  if (same < 2) throw new Error('The chart never came to rest')
}

/** What the tooltip says. shadcn keeps a hidden one in the page. */
async function says({ scope, side, page }: Opened) {
  await page.waitForTimeout(120)
  let tooltip = scope.locator(tooltipOf(side)).first()
  if ((await tooltip.count()) === 0 || !(await tooltip.isVisible())) return ''
  return (await tooltip.innerText()).replace(/\s*\n\s*/g, ' ').trim()
}

/** A row's category as the tooltips may write it, such as "Apr 27" for 2024-04-27. */
const labelOf = (category: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(category)
    ? new Date(category).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
    : category

/** The number of the row a tooltip reads, from 1: the one it names, or in a tooltip without a name, whose values it shows most of. */
function rowOf(name: string, text: string) {
  let rows = tables.get(name)!
  let named = rows.findIndex(([label]) => new RegExp(`\\b${labelOf(label!)}\\b`).test(text))
  if (named >= 0) return named + 1
  let shown = new Set(text.replace(/(\d),(\d{3})/g, '$1$2').match(/\d+(\.\d+)?/g))
  let scores = rows.map(([, ...cells]) => cells.filter((cell) => shown.has(cell.replace(/[^\d.]/g, ''))).length)
  let best = Math.max(...scores)
  return best === 0 ? undefined : scores.indexOf(best) + 1
}

const limit = createLimit(14)
const retried = async (name: string, read: () => Promise<void>) => {
  try {
    await read()
  } catch (error) {
    // A page that loaded too slowly gets one more try, which reads all of it again.
    console.warn(`Again: ${name}: ${(error as Error).message.split('\n')[0]}`)
    await read()
  }
}

await Promise.all(
  viewportNames.map(async (viewport) => {
    for (let category of new Set(charts.map((name) => name.split('-')[1]!))) {
      let context = await browser.newContext({ viewport: viewportSizes[viewport] })
      let page = await context.newPage()
      await page.goto(new URL(`/charts/${category}/`, after).href)
      for (let name of charts.filter((each) => each.split('-')[1] === category)) {
        let scope = page.locator(`[data-docs-chart="${name}"]`)
        widths.set(`${name} | ${viewport}`, (await scope.locator('[data-slot="chart"]').boundingBox())!.width)
        let rows = await scope
          .locator('tbody tr')
          .evaluateAll((all) => all.map((row) => [...row.children].map((cell) => cell.textContent!.trim())))
        tables.set(name, rows)
      }
      await context.close()
    }
  }),
)

const dates = new Map<string, Row>()
const sizes = new Map<string, Row>()
const names = new Map<string, Row>()
const colors = new Map<string, Row>()
const keys = new Map<string, Row>()
const points = new Map<string, Row>()
const shots = new Map<string, Partial<Record<Side, Buffer>>>()
const doubled: Record<string, string> = {}
const problems: string[] = []
function put<Value>(map: Map<string, Partial<Record<Side, Value>>>, key: string, side: Side, value: Value) {
  map.set(key, { ...map.get(key), [side]: value })
}

/** The chart with 10px above it, where a label may reach. */
async function picture({ page, chart }: Opened) {
  await chart.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let { x, y, width, height } = (await chart.boundingBox())!
  return page.screenshot({ clip: { x, y: y - 10, width, height: height + 10 } })
}

/** Runs in the page: the negative chart's shown month names, the least room between any two, and each color's contrast. */
function readNames(element: Element) {
  let context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    return [...context.getImageData(0, 0, 1, 1).data]
  }
  let luminance = (color: number[]) => {
    let [r, g, b] = color.slice(0, 3).map((part) => {
      let value = part / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
  }
  let card = element
  while (card.parentElement && rgb(getComputedStyle(card).backgroundColor)[3] === 0) card = card.parentElement
  let behind = rgb(getComputedStyle(card).backgroundColor)
  let bars = [...element.querySelectorAll('.recharts-bar-rectangle path, [data-slot="chart-bar"] path')]
  let labels = [
    ...element.querySelectorAll<SVGTextElement>(
      '.recharts-label-list text, .recharts-bar text, [data-slot="chart-label-list"] text, [data-slot="chart-bar"] text',
    ),
  ]
    .filter((label) => label.textContent && label.getClientRects().length > 0)
    .filter((label, index, all) => all.indexOf(label) === index)
    .map((label) => ({
      text: label.textContent!,
      fill: getComputedStyle(label).fill,
      box: label.getBoundingClientRect(),
    }))
    .sort((a, b) => a.box.left - b.box.left)
  let room = Infinity
  for (let [index, a] of labels.entries())
    for (let b of labels.slice(index + 1))
      if (a.box.top < b.box.bottom && b.box.top < a.box.bottom) room = Math.min(room, b.box.left - a.box.right)
  let contrast = (color: number[]) => {
    let [light, dark] = [luminance(color), luminance(behind)].sort((a, b) => b - a)
    return ((light! + 0.05) / (dark! + 0.05)).toFixed(1)
  }
  let describe = (color: string) => `rgb(${rgb(color).slice(0, 3).join(', ')}), ${contrast(rgb(color))}:1`
  let march = labels.find(({ text }) => text.startsWith('Mar'))!
  return {
    text: labels.map(({ text }) => text).join(', '),
    room: room === Infinity ? '-' : `${room.toFixed(1)}px`,
    above: describe(labels[0]!.fill),
    below: describe(march.fill),
    barAbove: describe(getComputedStyle(bars[0]!).fill),
    barBelow: describe(getComputedStyle(bars[2]!).fill),
  }
}

async function readRest(side: Side, viewport: ViewportName, name: string) {
  await withChart(side, viewport, name, async (opened) => {
    let { page, chart } = opened
    let box = (await chart.boundingBox())!
    let border = await chart.evaluate((element) => {
      let line = element.querySelector('.recharts-cartesian-grid line, [data-slot="chart-grid"] line')
      return `border ${getComputedStyle(element).borderTopWidth}, grid line ${line ? getComputedStyle(line).strokeWidth : 'none'}`
    })
    put(sizes, `${name} | ${viewport}`, side, `${box.width.toFixed(1)} × ${box.height.toFixed(1)}px, ${border}`)
    if (interactive.includes(name))
      put(dates, `${name} | ${viewport} | own`, side, (await chart.locator(datesOf(side)).allTextContents()).join(', '))
    for (let theme of themeNames) {
      await page.emulateMedia({ colorScheme: theme })
      await page.waitForTimeout(300)
      if (interactive.includes(name) || name === negative || name === horizontal)
        put(shots, `${name} | ${viewport} ${theme}`, side, await picture(opened))
      if (name === negative) {
        let read = await chart.evaluate(readNames)
        if (theme === 'light') put(names, viewport, side, `${read.text}; closest ${read.room}`)
        if (viewport === 'desktop') {
          put(colors, `Above zero, ${theme}`, side, read.above)
          put(colors, `Below zero, ${theme}`, side, read.below)
          put(colors, `Bar above zero, ${theme}`, side, read.barAbove)
          put(colors, `Bar below zero, ${theme}`, side, read.barBelow)
        }
      }
    }
    if (name === negative && side !== 'shadcn') {
      await page.emulateMedia({ colorScheme: 'light' })
      await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
      await settle(chart)
      let read = await chart.evaluate(readNames)
      doubled[`${viewport}, ${side}`] = `${read.text}; closest ${read.room}`
    }
  })
}

/** From focus through one Arrow Right more than the chart has rows. */
async function walk(side: Side, viewport: ViewportName, name: string) {
  await withChart(side, viewport, name, async (opened) => {
    let { page, chart } = opened
    await (side === 'shadcn' ? chart.locator('svg.recharts-surface').first() : chart).focus()
    let rows = [rowOf(name, await says(opened))]
    if (name === tooltips[0]) {
      for (let theme of themeNames) {
        await page.emulateMedia({ colorScheme: theme })
        await page.waitForTimeout(300)
        put(shots, `${name}, focused | ${viewport} ${theme}`, side, await picture(opened))
      }
    }
    for (let press = 0; press < tables.get(name)!.length; press++) {
      await page.keyboard.press('ArrowRight')
      rows.push(rowOf(name, await says(opened)))
    }
    put(keys, `${name} | ${viewport}`, side, sequence(rows))
    let total = tables.get(name)!.length
    if (side === 'after' && rows.some((row, index) => row !== Math.min(index + 1, total)))
      problems.push(`${name} | ${viewport}: the keys read ${sequence(rows)}`)
  })
}

/** Runs of consecutive rows show as their ends. */
function sequence(rows: (number | undefined)[]) {
  let runs: string[] = []
  for (let start = 0; start < rows.length;) {
    let end = start
    while (end + 1 < rows.length && rows[end] !== undefined && rows[end + 1] === rows[end]! + 1) end++
    if (end - start > 1) runs.push(`${rows[start]} to ${rows[end]}`)
    else for (let index = start; index <= end; index++) runs.push(`${rows[index] ?? 'nothing'}`)
    start = end + 1
  }
  let short: string[] = []
  for (let index = 0; index < runs.length;) {
    let count = 1
    while (runs[index + count] === runs[index]) count++
    short.push(count > 2 ? `${runs[index]} (${count} times)` : Array(count).fill(runs[index]).join(', '))
    index += count
  }
  return short.join(', ')
}

type Spot = {
  label: string
  row?: number
  at: (
    marks: { x: number; y: number; width: number; height: number }[],
    size: { width: number; height: number },
  ) => [number, number]
}
function spotsOf(name: string): Spot[] {
  let spots: Spot[] = [{ label: '30% of the width', at: (_marks, { width, height }) => [width * 0.3, height * 0.5] }]
  let edges = [
    ['first edge', 0.08],
    ['middle', 0.5],
    ['last edge', 0.92],
  ] as const
  if (name === 'chart-line-interactive') {
    // Its points stand evenly from 12px to 12px before the end, and a point's band reaches halfway to the next.
    for (let row of [1, 26, 27, 91])
      for (let [label, part] of edges)
        if (!(row === 1 && part < 0.5) && !(row === 91 && part > 0.5))
          spots.push({
            label: `Row ${row}, ${label}`,
            row,
            at: (_marks, { width, height }) => [12 + ((width - 24) / 90) * (row - 1 + part - 0.5), height * 0.5],
          })
  } else {
    let across = name === horizontal
    for (let row of across ? [1, 2, 3, 4, 5, 6] : [1, 26, 27, 91])
      for (let [label, part] of edges)
        spots.push({
          label: `Row ${row}, ${label}`,
          row,
          at: (marks) => {
            let bar = marks[row - 1]!
            return across
              ? [bar.x + bar.width / 2, bar.y + bar.height * part]
              : [bar.x + bar.width * part, bar.y + bar.height / 2]
          },
        })
  }
  return spots
}

/** Taps on the phone, or moves the mouse to, each spot. shadcn's chart keeps an earlier tap's row, so each opens afresh there. */
async function touch(side: Side, viewport: ViewportName, name: string, spots: Spot[]) {
  await withChart(side, viewport, name, async (opened) => {
    let { page, chart } = opened
    let box = (await chart.boundingBox())!
    let marks = await chart.evaluate((element) => {
      let own = element.getBoundingClientRect()
      return [...element.querySelectorAll('.recharts-bar-rectangle path, [data-slot="chart-bar"] path')].map((bar) => {
        let { left, top, width, height } = bar.getBoundingClientRect()
        return { x: left - own.left, y: top - own.top, width, height }
      })
    })
    for (let { label, row, at } of spots) {
      let [x, y] = at(marks, box)
      if (viewport === 'mobile') await page.touchscreen.tap(box.x + x, box.y + y)
      else {
        await page.mouse.move(box.x + x, box.y - 4)
        await page.mouse.move(box.x + x, box.y + y, { steps: 3 })
      }
      let text = await says(opened)
      let read = text === '' ? undefined : rowOf(name, text)
      let category = read === undefined ? 'nothing' : labelOf(tables.get(name)![read - 1]![0]!)
      put(
        points,
        `${name} | ${viewport} | ${label}`,
        side,
        `${category} at ${(name === horizontal ? y : x).toFixed(1)}px`,
      )
      if (side === 'after' && row !== undefined && read !== row)
        problems.push(`${name} | ${viewport}, ${label}: reads row ${read}, not ${row}`)
    }
  })
}

const jobs: [string, () => Promise<void>][] = []
for (let viewport of viewportNames)
  for (let side of sides) {
    for (let name of charts) {
      jobs.push([`${name} ${viewport} ${side} at rest`, () => readRest(side, viewport, name)])
      jobs.push([`${name} ${viewport} ${side} keys`, () => walk(side, viewport, name)])
    }
    for (let name of interactive)
      jobs.push([
        `${name} ${viewport} ${side} in sans-serif`,
        () =>
          withChart(
            side,
            viewport,
            name,
            async ({ chart }) =>
              put(
                dates,
                `${name} | ${viewport} | sans-serif`,
                side,
                (await chart.locator(datesOf(side)).allTextContents()).join(', '),
              ),
            { font: 'sans-serif' },
          ),
      ])
    for (let name of tapped) {
      let spots = spotsOf(name)
      for (let group of side === 'shadcn' && viewport === 'mobile' ? spots.map((spot) => [spot]) : [spots])
        jobs.push([`${name} ${viewport} ${side} ${group[0]!.label}`, () => touch(side, viewport, name, group)])
    }
  }
await Promise.all(jobs.map(([name, read]) => limit(() => retried(name, read))))

const day = (date: string) => Date.parse(`${date}, 2024 UTC`) / 86_400_000
/** How many days apart two axes' dates are at most, or Infinity when they draw another number of them. */
function daysApart(theirs: string, ours: string) {
  let [a, b] = [theirs.split(', '), ours.split(', ')]
  return a.length === b.length ? Math.max(...a.map((date, index) => Math.abs(day(date) - day(b[index]!)))) : Infinity
}
const daysOff = new Map<string, Row>()
for (let [key, row] of dates) {
  if (!key.endsWith('own')) continue
  let sameChart = dates.get(key.replace('own', 'sans-serif'))!
  let off = {
    shadcn: `${daysApart(row.shadcn!, sameChart.shadcn!)} in sans-serif`.replace('Infinity', 'Another number of dates'),
    before: `${daysApart(row.shadcn!, row.before!)}`,
    after: `${daysApart(row.shadcn!, row.after!)}`,
  }
  daysOff.set(key.replace(' | own', ''), off)
  if (daysApart(row.shadcn!, row.after!) > 1) problems.push(`${key}: ${row.shadcn}; ours: ${row.after}`)
}
for (let viewport of viewportNames)
  if (names.get(viewport)!.after!.split(';')[0]!.split(', ').length !== 6)
    problems.push(`${negative} | ${viewport}: ${names.get(viewport)!.after}`)

const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }

/** One chart's three sides at one scale: beside each other, or stacked when wide. */
async function writePicture(file: string, caption: string, key: string, stacked: boolean) {
  let page = await browser.newPage()
  try {
    let sources = sides.map((side) => ({
      title: titles[side],
      source: `data:image/png;base64,${shots.get(key)![side]!.toString('base64')}`,
    }))
    let data = await page.evaluate(
      async ({ caption, sources, stacked }) => {
        let images = await Promise.all(
          sources.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, words] = [24, 32]
        let spots: { x: number; y: number; title: string; image: HTMLImageElement }[] = []
        let [x, y, right, bottom] = [gap, 60, 0, 0]
        for (let { title, image } of images) {
          spots.push({ x, y: y + words, title, image })
          right = Math.max(right, x + image.width)
          bottom = Math.max(bottom, y + words + image.height)
          if (stacked) y = bottom + gap / 2
          else x += image.width + gap
        }
        let canvas = document.createElement('canvas')
        canvas.width = right + gap
        canvas.height = bottom + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 26px sans-serif'
        context.fillText(caption, gap, 36)
        context.font = '22px sans-serif'
        for (let { x, y, title, image } of spots) {
          context.fillText(title, x, y - 8)
          context.drawImage(image, x, y)
        }
        return canvas.toDataURL('image/webp', 0.75)
      },
      { caption, sources, stacked },
    )
    writeFileSync(join(out, 'pairs', `${file}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}
await Promise.all(
  [...shots.keys()].map((key) => {
    let [name, at] = key.split(' | ') as [string, string]
    let [viewport, theme] = at.split(' ') as [ViewportName, string]
    let { width, height } = viewportSizes[viewport]
    let file = `${name.slice(6).replace(', ', '-')}-${viewport}-${theme}`
    let stacked = viewport === 'desktop' && interactive.includes(name)
    return limit(() => writePicture(file, `${name}, ${width}×${height}, ${theme}`, key, stacked))
  }),
)
const version = browser.version()
await browser.close()

const captured = new Date().toISOString()
const builds = { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] }
const sorted = <Value>(map: Map<string, Value>) =>
  Object.fromEntries([...map].sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })))
const readings = {
  dates: sorted(dates),
  names: sorted(names),
  doubled,
  colors: sorted(colors),
  keys: sorted(keys),
  points: Object.fromEntries(points.size ? jobsOrder(points) : []),
  sizes: sorted(sizes),
}
/** The points in the order of the marks. */
function jobsOrder(map: typeof points) {
  return tapped.flatMap((name) =>
    viewportNames.flatMap((viewport) =>
      spotsOf(name).map(({ label }): [string, Row] => {
        let key = `${name} | ${viewport} | ${label}`
        return [key, map.get(key)!]
      }),
    ),
  )
}
writeFileSync(
  join(out, 'gallery.json'),
  `${JSON.stringify({ captured, browser: version, builds, ...readings }, null, 1)}\n`,
)
const table = (heads: string[], rows: Record<string, Row>) => [
  `| ${[...heads, 'shadcn', 'Before', 'After'].join(' | ')} |`,
  `|${' --- |'.repeat(heads.length + 3)}`,
  ...Object.entries(rows).map(([key, row]) => `| ${[key, ...sides.map((side) => row[side])].join(' | ')} |`),
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The gallery's labels, keyboard and touch beside shadcn's, before and after #1618",
    '',
    `Captured ${captured} in Chromium ${version}, headless. Reference: ${origins.shadcn}/charts, build ${builds.shadcn.join(', ')}, each chart's own page at the width that makes its chart as wide as RemixCN's. Before: ${builds.before}. After: ${builds.after}. \`desktop\` is 1280×800 with a mouse, \`mobile\` 390×844 with touch.`,
    '',
    '## Dates under the interactive charts',
    '',
    '"Own" is each site in its own font: Geist on shadcn’s, and on RemixCN’s the fallback of this machine, which has no Inter. The other rows set `sans-serif` on both.',
    '',
    ...table(['Chart', 'Size', 'Font'], readings.dates),
    '',
    'The furthest any date is from shadcn’s in its own font, in days. shadcn’s column compares its own dates in sans-serif:',
    '',
    ...table(['Chart', 'Size'], sorted(daysOff) as Record<string, Row>),
    '',
    '## The negative chart’s month names',
    '',
    'With the least room between two names on one line.',
    '',
    ...table(['Size'], readings.names),
    '',
    'With text at 200%:',
    '',
    '| Size and build | Names |',
    '| --- | --- |',
    ...Object.entries(doubled)
      .sort()
      .map(([key, text]) => `| ${key} | ${text} |`),
    '',
    'Colors, each with its contrast against the card:',
    '',
    ...table(['Part'], readings.colors),
    '',
    '## Rows the keys read',
    '',
    'From focus through one Arrow Right more than the chart has rows, so the last row shows twice. Rows count from 1.',
    '',
    ...table(['Chart', 'Size'], readings.keys),
    '',
    '## Rows a tap or the mouse reads',
    '',
    'At 8%, 50% and 92% of a bar, or of a point’s share of the width, with the place from the chart’s left, or in Bar horizontal from its top.',
    '',
    ...table(['Chart', 'Size', 'Place'], readings.points),
    '',
    '## Size and border',
    '',
    ...table(['Chart', 'Size'], readings.sizes),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exitCode = 1
}
