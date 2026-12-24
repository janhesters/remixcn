// Compares the scale of the lead Chart example on shadcn's page, in Nova, with
// two RemixCN builds, the one before #1608 and the one after it: the plot, its
// grid lines, every bar of both series against its value, the dates, colors,
// and what the mouse, a tap and the arrow keys read. Then it reads the scales
// of the page's other charts and of the gallery's interactive ones, to show
// where else they differ. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1608/scale.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes scale.json, summary.md and pairs/, and fails when the after build's
// grid lines or bars are half a pixel or more from shadcn's.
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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }
const series = ['Desktop', 'Mobile'] as const

const tables = {
  lead: {} as Record<string, Partial<Record<Side, string>>>,
  actions: {} as Record<string, Partial<Record<Side, string>>>,
  others: {} as Record<string, Partial<Record<Side, string>>>,
}
const plots: Record<string, Partial<Record<Side, Plot>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const deployments = new Set<string>()
/** Each series' values by day, from the after build's table for screen readers. */
const dayValues: Record<string, number[]> = {}

const round = (value: number) => Math.round(value * 10) / 10

/** Runs in the page: a chart's plot, grid lines, bars, dates and colors, in pixels from the chart's top left corner. */
function readPlot(element: Element) {
  let shadcn = element.matches('.recharts-wrapper')
  let own = element.getBoundingClientRect()
  let all = (selector: string) => [...element.querySelectorAll<SVGGraphicsElement>(selector)]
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
  let box = (part: Element) => {
    let { left, top, width, height } = part.getBoundingClientRect()
    return { left: left - own.left, top: top - own.top, width, height }
  }
  let lines = all(shadcn ? '.recharts-cartesian-grid-horizontal line' : '[data-slot="chart-grid"] line').filter(
    (line) => line.getAttribute('y1') === line.getAttribute('y2'),
  )
  let bars = all(shadcn ? '.recharts-bar-rectangle path' : '[data-slot="chart-bar"] path')
  let marks = all(
    shadcn
      ? '.recharts-bar-rectangle path, .recharts-area-area, .recharts-line-curve'
      : '[data-slot="chart-bar"] path, [data-slot="chart-area"] path, [data-slot="chart-line"] path',
  )
  let labels = all(
    shadcn ? '.recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-label text' : '[data-slot="chart-x-axis"] text',
  )
  let line = lines[0] && getComputedStyle(lines[0])
  return {
    width: own.width,
    height: own.height,
    grid: lines.map((each) => box(each).top).sort((a, b) => a - b),
    line: line ? `${line.strokeWidth} ${rgb(line.stroke)}` : 'none',
    bars: bars.map(box),
    marks: marks.map(box).filter(({ height }) => height > 0),
    fill: bars[0] ? rgb(getComputedStyle(bars[0]).fill) : 'none',
    labels: labels.map((each) => ({ text: each.textContent!, ...box(each) })),
  }
}
type Plot = ReturnType<typeof readPlot>

/** Reads a chart once two reads 250ms apart agree, since Recharts draws its marks over 1.5 seconds. */
async function settled(chart: Locator): Promise<Plot> {
  let last = ''
  let same = 0
  for (let attempt = 0; attempt < 60; attempt++) {
    let plot = await chart.evaluate(readPlot)
    let text = JSON.stringify([plot.grid, plot.marks])
    same = plot.marks.length > 0 && text === last ? same + 1 : 0
    if (same >= 2) return plot
    last = text
    await chart.page().waitForTimeout(250)
  }
  throw new Error('The chart never came to rest')
}

const chartOf = (side: Side) => (side === 'shadcn' ? '.recharts-wrapper' : '[data-slot="chart-surface"]')

const cache = createFileCache()
const browser = await chromium.launch()

async function openPage(side: Side, viewport: ViewportName, theme: ThemeName, path: string) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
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
  return found
}

const steps = [
  ['Add a grid', 'add-a-grid', 'ChartStepGrid'],
  ['Add an axis', 'add-an-axis', 'ChartStepAxis'],
  ['Add tooltip', 'add-tooltip', 'ChartStepTooltip'],
  ['Add legend', 'add-legend', 'ChartStepLegend'],
  ['RTL', 'rtl', 'ChartRtlExample'],
] as const

const tallestShare = ({ grid, marks }: Plot) => {
  let plot = Math.max(...grid) - Math.min(...grid)
  return `${Math.round((Math.max(...marks.map(({ height }) => height)) / plot) * 100)}% of the plot, ${grid.length} grid lines`
}

async function readLead(side: Side, viewport: ViewportName, theme: ThemeName) {
  let { context, page } = await openPage(
    side,
    viewport,
    theme,
    side === 'shadcn' ? '/docs/components/base/chart' : '/docs/components/chart/',
  )
  let at = `${viewport} ${theme}`
  let note = (table: keyof typeof tables, what: string, value: string) => {
    ;(tables[table][`${what} | ${at}`] ??= {})[side] = value
  }
  try {
    let lead = await preview(page, side, undefined, 'ChartBarInteractiveExample')
    let buttons = lead.locator('button')
    if (side === 'shadcn')
      await page.waitForFunction(() =>
        Object.keys(document.querySelector('[data-measured] button')!).some((name) => name.startsWith('__reactProps')),
      )
    else await page.waitForFunction(() => !document.querySelector('[data-measured] > [data-docs-canvas][inert]'))
    let chart = lead.locator(chartOf(side)).first()
    let tooltip = lead
      .locator(side === 'shadcn' ? '.recharts-tooltip-wrapper > div' : '[data-slot="chart-tooltip-content"]')
      .first()
    let says = async () => {
      await tooltip.waitFor({ timeout: 3000 })
      return (await tooltip.innerText()).replace(/\s*\n\s*/g, ': ')
    }
    let shoot = async (name: string) => {
      ;(shots[`${name} ${at}`] ??= {})[side] = await lead.screenshot({ animations: 'disabled' })
    }

    for (let [index, name] of series.entries()) {
      if (index > 0) {
        let button = buttons.nth(index)
        await (viewport === 'mobile' ? button.tap() : button.click())
      }
      let plot = await settled(chart)
      ;(plots[`${name} ${at}`] ??= {})[side] = plot
      if (side === 'after') {
        let cells = await lead.locator('table tbody tr td').allTextContents()
        dayValues[name] = cells.map(Number)
        if (cells.length !== 30 || dayValues[name].some(Number.isNaN)) throw new Error(`${name}: ${cells.join()}`)
      }
      if (side !== 'shadcn')
        note(
          'lead',
          `${name}: rows and total for screen readers`,
          await lead.locator('table').evaluate((table) => {
            let numbers = [...table.querySelectorAll('tbody td')].map((cell) => Number(cell.textContent))
            return `${numbers.length} days, ${numbers.reduce((sum, value) => sum + value, 0)} in all`
          }),
        )
      note('lead', `${name}: total on its button`, (await buttons.nth(index).locator('span').last().innerText()).trim())
      let tops = plot.grid
      note('lead', `${name}: chart`, `${round(plot.width)} × ${round(plot.height)}px`)
      note('lead', `${name}: grid lines, from the chart's top`, tops.map((top) => `${round(top)}`).join(', '))
      note('lead', `${name}: space between grid lines`, `${round(tops[1]! - tops[0]!)}px`)
      note('lead', `${name}: tallest bar`, `${round(Math.max(...plot.bars.map(({ height }) => height)))}px`)
      note('lead', `${name}: tallest bar's share`, tallestShare(plot))
      note(
        'lead',
        `${name}: bar width, and from one bar to the next`,
        `${round(plot.bars[0]!.width)}px, ${round((plot.bars[29]!.left - plot.bars[0]!.left) / 29)}px`,
      )
      note('lead', `${name}: bar color`, plot.fill)
      note('lead', `${name}: grid line`, plot.line)
      note('lead', `${name}: dates`, plot.labels.map(({ text }) => text).join(', '))
      note(
        'lead',
        `${name}: the dates' middle, below the bars`,
        `${round(plot.labels[0]!.top + plot.labels[0]!.height / 2 - Math.max(...tops))}px`,
      )
      await shoot(name)

      let middle = async () => {
        let box = (await chart.boundingBox())!
        let bar = plot.bars[14]!
        return { x: box.x + bar.left + bar.width / 2, y: box.y + box.height / 2, top: box.y }
      }
      // Recharts takes no pointer while it draws a series, so a missed press tries again.
      for (let attempt = 0; ; attempt++) {
        let point = await middle()
        if (viewport === 'mobile') await page.touchscreen.tap(point.x, point.y)
        else {
          await page.mouse.move(point.x, point.top - 4)
          await page.mouse.move(point.x, point.y, { steps: 4 })
        }
        let shown = await tooltip.waitFor({ timeout: 1000 }).then(
          () => true,
          () => false,
        )
        if (shown || attempt === 5) break
      }
      note('actions', `${name}: ${viewport === 'mobile' ? 'a tap' : 'the mouse'} on April 15`, await says())
      if (index > 0) {
        await page.waitForTimeout(400)
        await shoot(`${name} tooltip`)
      }
      await page.mouse.move(2, 2)
    }

    await buttons.nth(1).focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(200)
    note('actions', 'Mobile: Tab from its button, then Arrow Right', await says())

    if (theme === 'light')
      for (let [title, heading, name] of steps) {
        let step = await preview(page, side, heading, name)
        note('others', title, tallestShare(await settled(step.locator(chartOf(side)).first())))
      }
  } finally {
    await context.close()
  }
}

// The page's charts that shadcn shows only in its gallery, and the gallery's own ones over many days.
const gallery = [
  ['Page: Area', 'chart-area-default', 'ChartAreaExample'],
  ['Page: Bar', 'chart-bar-multiple', 'ChartBarExample'],
  ['Page: Bar, stacked', 'chart-bar-stacked', 'ChartBarStackedExample'],
  ['Page: Bar, negative', 'chart-bar-negative', 'ChartBarNegativeExample'],
  ['Page: Line', 'chart-line-multiple', 'ChartLineExample'],
  ['Gallery: Area, interactive', 'chart-area-interactive', 'area'],
  ['Gallery: Bar, interactive', 'chart-bar-interactive', 'bar'],
  ['Gallery: Line, interactive', 'chart-line-interactive', 'line'],
] as const

async function readOther([title, view, name]: (typeof gallery)[number], side: Side) {
  let own = name.startsWith('Chart')
  let path = side === 'shadcn' ? `/view/new-york-v4/${view}` : own ? '/docs/components/chart/' : `/charts/${name}/`
  let { context, page } = await openPage(side, 'desktop', 'light', path)
  try {
    // Each gallery page opens with its interactive chart.
    let scope = side !== 'shadcn' && own ? page.locator(`[data-docs-example="${name}"]`) : page.locator('body')
    let chart = scope.locator(chartOf(side)).first()
    await chart.scrollIntoViewIfNeeded()
    ;(tables.others[`${title} | desktop light`] ??= {})[side] = tallestShare(await settled(chart))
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
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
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
        caption: name,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(' ', '-')}.webp`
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
await Promise.all(
  sides.flatMap((side) => [
    ...viewportNames.flatMap((viewport) =>
      themeNames.map((theme) => limited(side, `lead ${viewport} ${theme}`, () => readLead(side, viewport, theme))),
    ),
    ...gallery.map((entry) => limited(side, entry[0], () => readOther(entry, side))),
  ]),
)
await Promise.all(Object.keys(shots).map(writePicture))
const version = browser.version()
await browser.close()

// Every bar against its value: the top of the scale each one implies, and how far the after build is from shadcn's.
const problems: string[] = []
for (let [key, row] of Object.entries(plots)) {
  let [name, at] = [key.slice(0, key.indexOf(' ')), key.slice(key.indexOf(' ') + 1)]
  for (let side of sides) {
    let { grid, bars } = row[side]!
    let plot = Math.max(...grid) - Math.min(...grid)
    let tops = bars.map(({ height }, index) => (dayValues[name]![index]! / height) * plot).sort((a, b) => a - b)
    let [low, high] = [Math.round(tops[0]!), Math.round(tops.at(-1)!)]
    ;(tables.lead[`${name}: top of the scale, from all 30 bars | ${at}`] ??= {})[side] =
      low === high ? `${low}` : `${low} to ${high}`
  }
  let far = (read: (plot: Plot) => number[]) => {
    let [reference, own] = [read(row.shadcn!), read(row.after!)]
    if (reference.length !== own.length) return Infinity
    return Math.max(...reference.map((value, index) => Math.abs(value - own[index]!)))
  }
  let distances = {
    'grid line': far(({ grid }) => grid),
    'bar height': far(({ bars }) => bars.map(({ height }) => height)),
    'bar top': far(({ bars }) => bars.map(({ top }) => top)),
  }
  for (let [part, distance] of Object.entries(distances)) {
    ;(tables.lead[`${name}: furthest ${part} from shadcn's, after | ${at}`] ??= {}).after = `${distance.toFixed(2)}px`
    if (!(distance < 0.5)) problems.push(`${name}, ${at}: a ${part} is ${distance}px off`)
  }
}

/** Joins the sizes and themes that read alike, so each row of values shows once. */
function rows(table: Record<string, Partial<Record<Side, string>>>) {
  let places = new Map<string, string[]>()
  for (let [key, row] of Object.entries(table).sort(([a], [b]) => a.localeCompare(b, 'en'))) {
    let [what, at] = key.split(' | ') as [string, string]
    let id = JSON.stringify([what, ...sides.map((side) => row[side] ?? '-')])
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, all]) => {
    let [what, ...cells] = JSON.parse(id) as string[]
    return `| ${[what, all.length === 4 ? 'all' : all.join(', '), ...cells].join(' | ')} |`
  })
}
const header = ['| What | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
const captured = new Date().toISOString()
const builds = { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'scale.json'),
  `${JSON.stringify({ captured, browser: version, builds, dayValues, ...tables }, null, 1)}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The lead Chart example's scale beside shadcn's Nova, before and after #1608",
    '',
    `Captured ${captured} in Chromium ${version}, headless. Reference: ${origins.shadcn}/docs/components/base/chart, build ${builds.shadcn.join(', ')}. Before: ${builds.before}. After: ${builds.after}. \`desktop\` is 1280×800 with a mouse, \`mobile\` 390×844 with touch. \`-\` marks what a side has no counterpart of.`,
    '',
    '## The lead',
    '',
    ...header,
    ...rows(tables.lead),
    '',
    '## Mouse, touch and keyboard',
    '',
    ...header,
    ...rows(tables.actions),
    '',
    '## The other charts',
    '',
    'The tallest mark of each chart, as a share of its plot. The page rows compare with the same chart on shadcn’s page or in its gallery.',
    '',
    ...header,
    ...rows(tables.others),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exitCode = 1
}
