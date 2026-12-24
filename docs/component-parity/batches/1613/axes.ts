// Compares the axes of the Chart page's examples with shadcn's, in two RemixCN
// builds, the one before #1613 and the one after it: the scale and zero line,
// every grid line and bar, which labels the axis draws and how far they sit
// from the plot, and what the mouse, a tap and the arrow keys read. shadcn
// shows five of the examples only in its gallery, so their page opens at the
// width that makes shadcn's chart as wide as RemixCN's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1613/axes.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes axes.json, summary.md and pairs/, and fails when a grid line shadcn
// draws, a bar or a label of the after build is off, or a label differs.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { createFileCache, createLimit, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ThemeName, ViewportName } from '../../style-records.ts'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }

/** The page's examples, with shadcn's heading for each, and the gallery's chart for those only the gallery has. */
const steps = [
  ['Add an axis', 'add-an-axis', 'ChartStepAxis'],
  ['Add tooltip', 'add-tooltip', 'ChartStepTooltip'],
  ['Add legend', 'add-legend', 'ChartStepLegend'],
  ['RTL', 'rtl', 'ChartRtlExample'],
] as const
const gallery = [
  ['Negative', 'chart-bar-negative', 'ChartBarNegativeExample'],
  ['Area', 'chart-area-default', 'ChartAreaExample'],
  ['Bar', 'chart-bar-multiple', 'ChartBarExample'],
  ['Bar, stacked', 'chart-bar-stacked', 'ChartBarStackedExample'],
  ['Line', 'chart-line-multiple', 'ChartLineExample'],
  // The nearest one: shadcn's has three ticks, no legend and its own margin.
  ['Area, stacked', 'chart-area-axes', 'ChartAreaStackedExample'],
] as const
const pictured = new Set(['Desktop', 'Mobile', 'Add an axis', 'Add legend', 'RTL', 'Negative', 'Area'])
const galleryPages = ['area', 'bar', 'line', 'tooltip'] as const

const tables = {
  charts: {} as Record<string, Row>,
  actions: {} as Record<string, Row>,
  gallery: {} as Record<string, Row>,
}
const plots: Record<string, Partial<Record<Side, Plot>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const deployments = new Set<string>()

const round = (value: number) => Math.round(value * 10) / 10
const list = (numbers: number[]) => numbers.map((value) => `${round(value)}`).join(', ')

/** Runs in the page: a chart's grid lines, bars, axis labels and colors, in pixels from the chart's top left corner. */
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
  let lines = all('.recharts-cartesian-grid-horizontal line', '[data-slot="chart-grid"] line')
  let bars = all('.recharts-bar-rectangle path', '[data-slot="chart-bar"] path')
  let marks = all(
    '.recharts-bar-rectangle path, .recharts-area-area, .recharts-line-curve',
    '[data-slot="chart-bar"] path, [data-slot="chart-area"] path, [data-slot="chart-line"] path',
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
    bars: bars.map(box),
    marks: marks.map(box).filter(({ height }) => height > 0),
    x: xLabels.map(label),
    y: all('.recharts-yAxis-tick-labels text', '[data-slot="chart-y-axis"] text').map(label),
    names: all('.recharts-label-list text', '[data-slot="chart-bar"] text').map(label),
  }
}
type Plot = ReturnType<typeof readPlot>

/** Reads a chart once three reads 200ms apart agree, since Recharts draws its marks over 1.5 seconds. */
async function settled(chart: Locator): Promise<Plot> {
  let last = ''
  let same = 0
  for (let attempt = 0; attempt < 75; attempt++) {
    let plot = await chart.evaluate(readPlot)
    let text = JSON.stringify([plot.grid, plot.marks, plot.names])
    same = plot.marks.length > 0 && text === last ? same + 1 : 0
    if (same >= 2) return plot
    last = text
    await chart.page().waitForTimeout(200)
  }
  throw new Error('The chart never came to rest')
}

const chartOf = (side: Side) => (side === 'shadcn' ? '.recharts-wrapper' : '[data-slot="chart-surface"]')
const tooltipOf = (side: Side) =>
  side === 'shadcn' ? '.recharts-tooltip-wrapper > div' : '[data-slot="chart-tooltip-content"]'

const cache = createFileCache()
const browser = await chromium.launch()

async function openPage(side: Side, viewport: ViewportName, theme: ThemeName, path: string, width?: number) {
  let context = await browser.newContext({
    viewport: { ...viewportSizes[viewport], ...(width ? { width } : {}) },
    deviceScaleFactor: 2,
    colorScheme: theme,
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

async function preview(page: Page, side: Side, heading: string | undefined, name: string) {
  await page.evaluate(() => document.querySelector('[data-measured]')?.removeAttribute('data-measured'))
  let locate =
    side === 'shadcn'
      ? { selector: '.preview', heading, namedSections: true }
      : { selector: `[data-docs-example="${name}"] [data-docs-preview]` }
  if ((await locatePreview(page, locate, 'data-measured', '*')) !== 'found') throw new Error(`${side} has no ${name}`)
  let found = page.locator('[data-measured]')
  await found.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (side !== 'shadcn')
    await page.waitForFunction(() => !document.querySelector('[data-measured] > [data-docs-canvas][inert]'))
  return found
}

function note(table: keyof typeof tables, what: string, at: string, side: Side, value: string) {
  ;(tables[table][`${what} | ${at}`] ??= {})[side] = value
}

/** Reads one chart at rest, notes its values, and takes its picture before anything points at it. */
async function readChart(title: string, chart: Locator, side: Side, at: string, picture: Locator) {
  let plot = await settled(chart)
  ;(plots[`${title} | ${at}`] ??= {})[side] = plot
  let [first, bottom] = [plot.grid[0]!, plot.grid.at(-1)!]
  let write = (what: string, value: string) => note('charts', `${title}: ${what}`, at, side, value)
  write('chart', `${round(plot.width)} × ${round(plot.height)}px`)
  write('grid lines, from the chart’s top', list(plot.grid))
  write('grid line', plot.line)
  write(
    'tallest mark',
    `${Math.round((Math.max(...plot.marks.map(({ height }) => height)) / (bottom - first)) * 100)}% of the plot`,
  )
  if (plot.x.length > 0) {
    write('labels', plot.x.map(({ text }) => text).join(', '))
    write('labels’ middle, below the plot', `${round(plot.x[0]!.top + plot.x[0]!.height / 2 - bottom)}px`)
    write('labels’ size and color', plot.words)
    let [left, right] = [plot.x[0]!, plot.x.at(-1)!].sort((a, b) => a.left - b.left)
    write(
      'from the outer labels to the chart’s sides',
      `${round(left!.left)}px, ${round(plot.width - right!.left - right!.width)}px`,
    )
  }
  if (title === 'Negative') {
    // From the first bar, which stands on it, since shadcn may leave a grid line out.
    write('zero line, from the chart’s top', `${round(plot.bars[0]!.top + plot.bars[0]!.height)}px`)
    write('bar heights', list(plot.bars.map(({ height }) => height)))
    write('value axis', plot.y.map(({ text }) => text).join(', ') || 'none')
    write('labels on the bars', plot.names.map(({ text }) => text).join(', '))
  }
  if (pictured.has(title))
    (shots[`${title} | ${at}`] ??= {})[side] = await picture.screenshot({ animations: 'disabled' })
  return plot
}

/** Points at a bar, or a point of the plot, until its tooltip shows: Recharts takes no pointer while it draws. */
async function point(page: Page, side: Side, viewport: ViewportName, chart: Locator, scope: Locator, across: number) {
  let tooltip = scope.locator(tooltipOf(side)).first()
  for (let attempt = 0; attempt < 6; attempt++) {
    let box = (await chart.boundingBox())!
    let [x, y] = [box.x + across, box.y + box.height / 2]
    if (viewport === 'mobile') await page.touchscreen.tap(x, y)
    else {
      await page.mouse.move(x, box.y - 4)
      await page.mouse.move(x, y, { steps: 4 })
    }
    let shown = await tooltip.waitFor({ timeout: 1000 }).then(
      () => true,
      () => false,
    )
    if (shown) break
  }
  return says(tooltip)
}

async function says(tooltip: Locator) {
  await tooltip.waitFor({ timeout: 3000 })
  return (await tooltip.innerText()).replace(/\s*\n\s*/g, ': ')
}

const pointer = (viewport: ViewportName) => (viewport === 'mobile' ? 'a tap' : 'the mouse')

async function readDocs(side: Side, viewport: ViewportName, theme: ThemeName) {
  let path = side === 'shadcn' ? '/docs/components/base/chart' : '/docs/components/chart/'
  let { context, page } = await openPage(side, viewport, theme, path)
  let at = `${viewport} ${theme}`
  try {
    let lead = await preview(page, side, undefined, 'ChartBarInteractiveExample')
    if (side === 'shadcn') await hydrated(page)
    let chart = lead.locator(chartOf(side)).first()
    let buttons = lead.locator('button')
    // Both series first, so no tooltip covers a bar in their pictures.
    let bars = (await readChart('Desktop', chart, side, at, lead)).bars
    await (viewport === 'mobile' ? buttons.nth(1).tap() : buttons.nth(1).click())
    if (viewport === 'desktop') await page.mouse.move(2, 2)
    await readChart('Mobile', chart, side, at, lead)
    if (side !== 'shadcn') {
      let rows = await lead.locator('table tbody tr th').allTextContents()
      note(
        'charts',
        'Mobile: days in the table for screen readers',
        at,
        side,
        `${rows.length}, ${rows[0]} to ${rows.at(-1)}`,
      )
    }
    let middle = bars[14]!.left + bars[14]!.width / 2
    note(
      'actions',
      `Mobile: ${pointer(viewport)} on April 15`,
      at,
      side,
      await point(page, side, viewport, chart, lead, middle),
    )
    await page.mouse.move(2, 2)

    for (let [title, heading, name] of steps) {
      let step = await preview(page, side, heading, name)
      let surface = step.locator(chartOf(side)).first()
      let { bars } = await readChart(title, surface, side, at, step)
      if (title === 'Add an axis') continue
      let across = bars[1]!.left + bars[1]!.width / 2
      note(
        'actions',
        `${title}: ${pointer(viewport)} on February`,
        at,
        side,
        await point(page, side, viewport, surface, step, across),
      )
      await page.mouse.move(2, 2)
    }
    if (side === 'shadcn') return
    for (let [title, , name] of gallery) {
      let example = await preview(page, side, undefined, name)
      let surface = example.locator(chartOf(side)).first()
      let plot = await readChart(title, surface, side, at, surface)
      if (title === 'Negative') await readNegative(page, side, viewport, surface, example, plot, at)
    }
  } finally {
    await context.close()
  }
}

async function readNegative(
  page: Page,
  side: Side,
  viewport: ViewportName,
  chart: Locator,
  scope: Locator,
  plot: Plot,
  at: string,
) {
  let across = plot.bars[2]!.left + plot.bars[2]!.width / 2
  note(
    'actions',
    `Negative: ${pointer(viewport)} on March`,
    at,
    side,
    await point(page, side, viewport, chart, scope, across),
  )
  await page.mouse.move(2, 2)
}

/** What the arrow keys read, on fresh pages, since shadcn's chart mixes a pointer's row with the keys'. */
async function readKeys(side: Side, viewport: ViewportName, theme: ThemeName) {
  let at = `${viewport} ${theme}`
  let read = async (page: Page, scope: Locator, what: string) => {
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(400)
    note('actions', what, at, side, await says(scope.locator(tooltipOf(side)).first()))
  }
  let path = side === 'shadcn' ? '/docs/components/base/chart' : '/docs/components/chart/'
  let { context, page } = await openPage(side, viewport, theme, path)
  try {
    let lead = await preview(page, side, undefined, 'ChartBarInteractiveExample')
    if (side === 'shadcn') await hydrated(page)
    await lead.locator('button').nth(1).click()
    await settled(lead.locator(chartOf(side)).first())
    await lead.locator('button').nth(1).focus()
    await page.keyboard.press('Tab')
    await read(page, lead, 'Mobile: Tab from its button, then Arrow Right')
    if (side !== 'shadcn') {
      let negative = await preview(page, side, undefined, 'ChartBarNegativeExample')
      await negative.locator(chartOf(side)).first().focus()
      await read(page, negative, 'Negative: focus, then Arrow Right')
    }
  } finally {
    await context.close()
  }
  if (side !== 'shadcn') return
  let own = await openPage(side, viewport, theme, '/view/new-york-v4/chart-bar-negative', galleryWidths[viewport])
  try {
    await settled(own.page.locator(chartOf(side)).first())
    await own.page.locator('svg.recharts-surface').first().focus()
    await read(own.page, own.page.locator('body'), 'Negative: focus, then Arrow Right')
  } finally {
    await own.context.close()
  }
}

const hydrated = (page: Page) =>
  page.waitForFunction(() =>
    Object.keys(document.querySelector('[data-measured] button')!).some((name) => name.startsWith('__reactProps')),
  )

/** The width of each size's card content on RemixCN's page, plus the 50px beside shadcn's chart on its own page. */
const galleryWidths: Record<ViewportName, number> = { desktop: 524 + 50, mobile: 226 + 50 }

async function readGallery([title, view]: (typeof gallery)[number], viewport: ViewportName, theme: ThemeName) {
  let path = `/view/new-york-v4/${view}`
  let { context, page } = await openPage('shadcn', viewport, theme, path, galleryWidths[viewport])
  let at = `${viewport} ${theme}`
  try {
    let chart = page.locator(chartOf('shadcn')).first()
    let plot = await readChart(title, chart, 'shadcn', at, chart)
    if (title === 'Negative') await readNegative(page, 'shadcn', viewport, chart, page.locator('body'), plot, at)
  } finally {
    await context.close()
  }
}

/** How far the gallery's own charts, which this ticket leaves as they are, keep their labels from the plot. */
async function readOwnGallery(category: (typeof galleryPages)[number]) {
  let { context, page } = await openPage('after', 'desktop', 'light', `/charts/${category}/`)
  try {
    await page.waitForTimeout(1500)
    let charts = await page.locator(chartOf('after')).all()
    let found: Record<string, number> = {}
    for (let chart of charts) {
      let plot = await chart.evaluate(readPlot)
      if (plot.x.length === 0) continue
      let bottom = plot.grid.at(-1) ?? Math.max(...plot.marks.map(({ top, height }) => top + height))
      let gap = `${round(plot.x[0]!.top + plot.x[0]!.height / 2 - bottom)}px`
      found[gap] = (found[gap] ?? 0) + 1
    }
    let text = Object.entries(found).map(([gap, count]) => `${gap} in ${count}`)
    if (category === 'bar') {
      let negative = page.locator('[data-docs-example="chart-bar-negative"], [id="chart-bar-negative"]').first()
      let { grid, marks } = await negative.locator(chartOf('after')).first().evaluate(readPlot)
      let share = Math.max(...marks.map(({ height }) => height)) / (grid.at(-1)! - grid[0]!)
      note(
        'gallery',
        '/charts/bar/: Negative’s tallest bar',
        'desktop light',
        'after',
        `${Math.round(share * 100)}% of the plot`,
      )
    }
    note('gallery', `/charts/${category}/: labels’ middle, below the plot`, 'desktop light', 'after', text.join(', '))
  } finally {
    await context.close()
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(name: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let loaded = await Promise.all(
          columns.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let gap = 24
        let canvas = document.createElement('canvas')
        canvas.width = Math.max(620, gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0))
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.8)
      },
      {
        caption: name.replace(' | ', ', '),
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(/[^a-z]+/g, '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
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
const limits = { shadcn: createLimit(4), remixcn: createLimit(4) }
const limited = (side: Side, name: string, read: () => Promise<void>) =>
  limits[side === 'shadcn' ? 'shadcn' : 'remixcn'](() => retried(`${name}, ${side}`, read))
await Promise.all([
  ...viewportNames.flatMap((viewport) =>
    themeNames.flatMap((theme) => [
      ...sides.map((side) => limited(side, `docs ${viewport} ${theme}`, () => readDocs(side, viewport, theme))),
      ...sides.map((side) => limited(side, `keys ${viewport} ${theme}`, () => readKeys(side, viewport, theme))),
      ...gallery.map((entry) =>
        limited('shadcn', `${entry[0]} ${viewport} ${theme}`, () => readGallery(entry, viewport, theme)),
      ),
    ]),
  ),
  ...galleryPages.map((category) => limited('after', category, () => readOwnGallery(category))),
])
await Promise.all(Object.keys(shots).map(writePicture))
const version = browser.version()
await browser.close()

// The after build against shadcn: every grid line shadcn draws, every bar and every label.
const problems: string[] = []
for (let [key, row] of Object.entries(plots)) {
  let [title, at] = key.split(' | ') as [string, string]
  let [theirs, ours] = [row.shadcn!, row.after!]
  let write = (what: string, value: string) => note('charts', `${title}: ${what}`, at, 'after', value)
  let missing = ours.grid.filter((line) => !theirs.grid.some((other) => Math.abs(other - line) < 1))
  if (missing.length > 0) write('grid lines shadcn leaves out', `${list(missing)}px`)
  // Only the nearest gallery chart exists for this one, so its numbers stand beside each other without a verdict.
  if (title === 'Area, stacked') continue
  let gridOff = Math.max(...theirs.grid.map((line) => Math.min(...ours.grid.map((own) => Math.abs(own - line)))))
  write('furthest grid line from shadcn’s', `${gridOff.toFixed(2)}px`)
  if (!(gridOff < 0.5)) problems.push(`${key}: a grid line is ${gridOff}px off`)
  // The value axis narrows the negative example's bars, so only their heights and tops compare there.
  let barOff = Math.max(
    0,
    ...theirs.bars.map((bar, index) => {
      let own = ours.bars[index]
      return own ? Math.max(Math.abs(own.height - bar.height), Math.abs(own.top - bar.top)) : Infinity
    }),
  )
  if (theirs.bars.length > 0) write('furthest bar top or height from shadcn’s', `${barOff.toFixed(2)}px`)
  if (!(barOff < 0.5)) problems.push(`${key}: a bar is ${barOff}px off`)
  if (theirs.x.map(({ text }) => text).join() !== ours.x.map(({ text }) => text).join())
    problems.push(`${key}: the labels differ`)
  else if (theirs.x.length > 0) {
    let middle = ({ left, width }: { left: number; width: number }) => left + width / 2
    let across = Math.max(...theirs.x.map((label, index) => Math.abs(middle(label) - middle(ours.x[index]!))))
    write('furthest label from shadcn’s, sideways', `${across.toFixed(2)}px`)
    let below = ({ x, grid }: Plot) => x[0]!.top + x[0]!.height / 2 - grid.at(-1)!
    let down = Math.abs(below(theirs) - below(ours))
    if (across >= 1.5 || down >= 1) problems.push(`${key}: a label is ${across}px off sideways, ${down}px down`)
  }
}

/** Joins the sizes and themes that read alike, so each row of values shows once. */
function rows(table: Record<string, Row>, all: number) {
  let places = new Map<string, string[]>()
  for (let [key, row] of Object.entries(table).sort(([a], [b]) => a.localeCompare(b, 'en'))) {
    let [what, at] = key.split(' | ') as [string, string]
    let id = JSON.stringify([what, ...sides.map((side) => row[side] ?? '-')])
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, found]) => {
    let [what, ...cells] = JSON.parse(id) as string[]
    return `| ${[what, found.length === all ? 'all' : found.join(', '), ...cells].join(' | ')} |`
  })
}
const header = ['| What | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
const captured = new Date().toISOString()
const builds = { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(join(out, 'axes.json'), `${JSON.stringify({ captured, browser: version, builds, ...tables }, null, 1)}\n`)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The Chart examples' axes beside shadcn's Nova, before and after #1613",
    '',
    `Captured ${captured} in Chromium ${version}, headless. Reference: ${origins.shadcn}/docs/components/base/chart, build ${builds.shadcn.join(', ')}, and the gallery's charts at the same size. Before: ${builds.before}. After: ${builds.after}. \`desktop\` is 1280×800 with a mouse, \`mobile\` 390×844 with touch. \`-\` marks what a side has no counterpart of.`,
    '',
    '## The charts',
    '',
    ...header,
    ...rows(tables.charts, 4),
    '',
    '## Mouse, touch and keyboard',
    '',
    ...header,
    ...rows(tables.actions, 4),
    '',
    "## RemixCN's own gallery, unchanged here",
    '',
    'Each distance with the number of charts that keep it. shadcn’s keep 18.5px or 20.5px.',
    '',
    ...header,
    ...rows(tables.gallery, 1),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exitCode = 1
}
