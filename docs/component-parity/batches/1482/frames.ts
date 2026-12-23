// Compares the frame and the code box around the docs' examples on shadcn's
// site, which draws Nova, with two RemixCN builds, the one before #1482 and
// the one after it, in headless Chromium. It reads the parts of five pages'
// frames, folded and open, sizes every shared example's preview on every
// component page, filters Command, and pictures the frames side by side. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1482/frames.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// `--only button` reads just that component, and may repeat.
// It writes frames.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { Locate } from '../../specs.ts'
import { typography410 } from '../410/specs.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string', multiple: true },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
type Viewport = (typeof viewports)[number]
const wanted = ({ name }: { name: string }) => !values.only || values.only.includes(name)
// shadcn's Typography page redirects, and its examples' own views have no frame.
const paired = specs.filter((spec) => wanted(spec) && !typography410.includes(spec))
const pictured = ['button', 'input', 'select', 'checkbox', 'card'].filter((name) => wanted({ name }))
// RemixCN names Inter first and loads no font, so the text of its examples
// wraps as shadcn's does only where a reader has it. The sizes are read with it.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const interFace = `@font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}); font-weight: 100 900 }`

/** Where each part of an example's frame is, from its preview up to its frame and down from there. */
const parts: Record<Side, Record<string, string>> = {
  shadcn: {
    frame: '',
    preview: '.preview',
    'code box': '[data-slot="code"] figure',
    code: '[data-slot="code"] pre',
    line: '[data-slot="code"] [data-line]',
    'View Code': '[data-slot="code"] button:not([data-slot="copy-button"])',
    'copy button': '[data-slot="copy-button"]',
  },
  before: {
    frame: '',
    preview: '[data-docs-preview]',
    'code box': '[data-docs-code]',
    code: '[data-docs-code] :is([data-slot="code-block-content"], [data-docs-code-peek])',
    line: '[data-docs-code] [data-slot="code-block-line"]',
    'View Code': '[data-docs-code-label]',
    'copy button': '[data-docs-code] [data-slot="code-block-copy-button"], [data-docs-code] button',
  },
  after: {
    frame: '',
    preview: '[data-docs-preview]',
    'code box': '[data-docs-code]',
    code: '[data-docs-code] :is([data-slot="code-block-content"], [data-docs-code-peek])',
    line: '[data-docs-code] [data-docs-line]',
    'View Code': '[data-docs-code-label]',
    'copy button': '[data-docs-code] [data-slot="code-block-copy-button"], [data-docs-code] button',
  },
}
/** The box that holds a preview and its code: the frame, or the section where a build has none. */
const holders: Record<Side, string> = {
  shadcn: '[data-slot="component-preview"]',
  before: '[data-docs-example]',
  after: '[data-docs-frame]',
}
const toggles: Record<Side, string> = {
  shadcn: '[data-slot="code"] button:not([data-slot="copy-button"])',
  before: '[data-docs-code] > summary',
  after: '[data-docs-code] > summary',
}

type Row = Partial<Record<Side, string>>
type Table = Record<string, Row>
const looks: Record<string, Table> = {}
const sizes: Record<string, Table> = {}
const filtering: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()

async function visit(side: Side, name: string, viewport: Viewport, theme: Theme, scale = 1) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    reducedMotion: 'reduce',
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(15_000)
    let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    if (side === 'shadcn') await page.waitForTimeout(1500)
    else {
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      await page.waitForTimeout(500)
    }
    return { page, close: () => context.close() }
  } catch (error) {
    await context.close()
    throw error
  }
}

const marked = 'data-parity-frame'

/** Marks what holds the example's preview and its code, and says whether the page has it. */
async function markFrame(page: Page, side: Side, locate: Locate | undefined) {
  await page.evaluate((marked) => {
    for (let one of document.querySelectorAll(`[${marked}]`)) one.removeAttribute(marked)
    for (let one of document.querySelectorAll('[data-parity-preview]')) one.removeAttribute('data-parity-preview')
  }, marked)
  if (!locate || (await locatePreview(page, locate, 'data-parity-preview', '*')) === 'missing') return false
  return page.evaluate(
    ([marked, holder]) => {
      let found = document.querySelector('[data-parity-preview]')?.closest(holder)
      found?.setAttribute(marked, '')
      return found !== null && found !== undefined
    },
    [marked, holders[side]] as [string, string],
  )
}

/** What a part paints, with its colors as the pixels a browser gives them. Runs in the page. */
function readParts([marked, parts, framed]: [string, Record<string, string>, boolean]) {
  let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
  let paint = (color: string) => {
    canvas.clearRect(0, 0, 1, 1)
    canvas.fillStyle = color
    canvas.fillRect(0, 0, 1, 1)
    let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
    return alpha === 0
      ? 'none'
      : `rgb(${red}, ${green}, ${blue})${alpha === 255 ? '' : ` ${Math.round(alpha! / 2.55)}%`}`
  }
  let round = (value: number) => Math.round(value * 10) / 10
  let holder = document.querySelector(`[${marked}]`)!
  let read: Record<string, string> = {}
  for (let [part, selector] of Object.entries(parts)) {
    if (part === 'frame' && !framed) continue
    let element = selector
      ? [...holder.querySelectorAll(selector)].find((one) => one.checkVisibility({ visibilityProperty: true }))
      : holder
    if (!element) {
      read[part] = 'none'
      continue
    }
    let style = getComputedStyle(element)
    let box = element.getBoundingClientRect()
    let border = parseFloat(style.borderTopWidth)
    let radii = [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ]
    // A line is as wide as its code.
    read[`${part} size`] = part === 'line' ? `${round(box.height)} high` : `${round(box.width)} × ${round(box.height)}`
    read[`${part} padding`] = style.padding
    if (part !== 'line' && part !== 'code') {
      read[`${part} fill`] = paint(style.backgroundColor)
      read[`${part} border`] = border === 0 ? 'none' : `${style.borderWidth} ${paint(style.borderTopColor)}`
      read[`${part} radius`] = new Set(radii).size === 1 ? radii[0]! : radii.join(' ')
      read[`${part} shadow`] = /^none$|^(rgba\(0, 0, 0, 0\)[^,]*(, )?)+$/.test(style.boxShadow)
        ? 'none'
        : style.boxShadow
    }
    if (part === 'code' || part === 'View Code')
      read[`${part} text`] = `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`
    if (part === 'line') {
      let number = getComputedStyle(element, '::before')
      read['line number'] = /counter/.test(number.content)
        ? `${number.width} wide, ${number.paddingRight} after, ${paint(number.color)}`
        : 'none'
    }
  }
  return read
}

async function pictureFrame(page: Page, side: Side, viewport: Viewport) {
  await page
    .locator(`[${marked}]`)
    .evaluate((element) => element.scrollIntoView({ block: 'start', behavior: 'instant' }))
  await page.mouse.move(0, 0)
  let box = await page.evaluate(
    ([marked, preview, code]) => {
      let holder = document.querySelector(`[${marked}]`)!
      let boxes = [preview, code].map((selector) => holder.querySelector(selector)!.getBoundingClientRect())
      let top = Math.min(...boxes.map((box) => box.top)) + scrollY
      return {
        top,
        height: Math.max(...boxes.map((box) => box.bottom)) + scrollY - top,
        x: holder.getBoundingClientRect().x,
      }
    },
    [marked, parts[side].preview!, side === 'shadcn' ? '[data-slot="code"]' : '[data-docs-code]'] as [
      string,
      string,
      string,
    ],
  )
  let margin = 12
  let width = viewport.name === 'desktop' ? 664 : 366
  return page.screenshot({
    fullPage: true,
    clip: {
      x: Math.round(box.x) - margin,
      y: Math.round(box.top) - margin,
      width,
      height: Math.ceil(box.height) + 2 * margin,
    },
  })
}

async function open(page: Page, side: Side) {
  await page.locator(`[${marked}] ${toggles[side]}`).filter({ visible: true }).first().click()
  await page.waitForTimeout(400)
}

/** Reads and pictures the frames of one page: the lead's, folded and open, and on Button its Default and Outline. */
async function readFrames(side: Side, name: string, viewport: Viewport, theme: Theme) {
  let { page, close } = await visit(side, name, viewport, theme, 2)
  try {
    let at = `${viewport.name}-${theme}`
    let spec = specs.find((one) => one.name === name)!
    let record = (state: string, read: Record<string, string>) => {
      for (let [property, value] of Object.entries(read))
        ((looks[`${name}, ${state}, ${at}`] ??= {})[property] ??= {})[side] = value
    }
    let put = (file: string, picture: Buffer) => ((shots[file] ??= {})[side] = picture)
    let taken: Buffer[] = []
    let example = (id: string) => {
      let found = spec.examples.find((one) => one.id === id)
      return side === 'shadcn' ? found?.shadcn : found?.remixcn
    }
    if (!(await markFrame(page, side, example('lead')))) throw new Error(`${side} ${name}: no lead`)
    let context = page.locator(`[${marked}]`)
    await context.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
    put(`${name}-${at}-page`, await page.screenshot({ scale: 'css' }))
    record(
      'folded',
      await page.evaluate(readParts, [marked, parts[side], side !== 'before'] as [
        string,
        Record<string, string>,
        boolean,
      ]),
    )
    taken.push(await pictureFrame(page, side, viewport))
    await open(page, side)
    record(
      'open',
      await page.evaluate(readParts, [marked, parts[side], side !== 'before'] as [
        string,
        Record<string, string>,
        boolean,
      ]),
    )
    taken.push(await pictureFrame(page, side, viewport))
    if (name === 'button')
      for (let id of ['default', 'outline']) {
        if (!(await markFrame(page, side, example(id)))) throw new Error(`${side} ${name}: no ${id}`)
        taken.push(await pictureFrame(page, side, viewport))
      }
    put(
      `${name}-${at}-frames`,
      await draw(
        taken.map((picture) => ({ picture })),
        'down',
      ),
    )
  } finally {
    await close()
  }
}

/** Sizes the preview of every example both sites show, in both windows, by the names the specs pair them under. */
async function readSizes(side: Side, name: string) {
  let spec = specs.find((one) => one.name === name)!
  let { page, close } = await visit(side, name, viewports[0], 'light')
  try {
    if (side !== 'shadcn') await page.addStyleTag({ content: interFace })
    for (let viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(500)
      for (let one of spec.examples) {
        if (!one.shadcn || !one.remixcn) continue
        if (!(await markFrame(page, side, side === 'shadcn' ? one.shadcn : one.remixcn))) continue
        let read = await page.evaluate(
          ([marked, preview]) => {
            let element = document.querySelector(`[${marked}]`)!.querySelector(preview)
            if (!element) return null
            let height = Math.round(element.getBoundingClientRect().height * 10) / 10
            return `${height} high, ${getComputedStyle(element).padding} padding`
          },
          [marked, parts[side].preview!] as [string, string],
        )
        if (read) ((sizes[`${name}, ${one.title}`] ??= {})[viewport.name] ??= {})[side] = read
      }
    }
    if (name === 'command') {
      let menu = page.locator(`${holders[side]} [data-slot="command"]`).first()
      let height = () => menu.evaluate((element) => Math.round(element.getBoundingClientRect().height * 10) / 10)
      let before = await height()
      await menu.locator('input').fill('cal')
      await page.waitForTimeout(500)
      ;(filtering['The lead at rest, then with "cal" typed'] ??= {})[side] = `${before}, then ${await height()}`
    }
  } finally {
    await close()
  }
}

/** Sets pictures beside or below each other at one scale, with a title above each and a caption above all. */
async function draw(items: { title?: string; picture: Buffer }[], direction: 'across' | 'down', caption?: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ items, across, caption }) => {
        let loaded = await Promise.all(
          items.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, top] = across ? [24, 84] : [0, 0]
        let sum = (list: number[]) => list.reduce((total, each) => total + each + gap, gap)
        let widths = loaded.map(({ image }) => image.width)
        let heights = loaded.map(({ image }) => image.height)
        let canvas = document.createElement('canvas')
        canvas.width = across ? sum(widths) : Math.max(...widths)
        canvas.height = across ? top + Math.max(...heights) + gap : sum(heights)
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        if (caption) context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let [left, down] = [gap, top]
        for (let { title, image } of loaded) {
          if (title) context.fillText(title, left, 68)
          context.drawImage(image, left, down)
          if (across) left += image.width + gap
          else down += image.height
        }
        return canvas.toDataURL(across ? 'image/webp' : 'image/png', 0.82)
      },
      {
        across: direction === 'across',
        caption,
        items: items.map(({ title, picture }) => ({
          title,
          source: `data:image/png;base64,${picture.toString('base64')}`,
        })),
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const missed: string[] = []
const jobs = [
  ...pictured.flatMap((name) =>
    viewports.flatMap((viewport) =>
      themes.flatMap((theme) => sides.map((side) => () => readFrames(side, name, viewport, theme))),
    ),
  ),
  ...paired.flatMap(({ name }) =>
    sides.map(
      (side) => () =>
        readSizes(side, name).catch((error) => void missed.push(`${side} ${name}: ${String(error).split('\n')[0]}`)),
    ),
  ),
]
// Ten pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let [file, row] of Object.entries(shots)) {
  let what = file.endsWith('-page')
    ? 'the page at its own size'
    : `the frame folded and open${file.startsWith('button') ? ', then Default and Outline' : ''}, at twice its size`
  let items = sides.map((side) => ({ title: titles[side], picture: row[side]! }))
  writeFileSync(
    join(out, 'pairs', `${file}.webp`),
    await draw(items, 'across', `${file.replace(/-(page|frames)$/, '')}: ${what}`),
  )
}
await browser.close()

const ordered = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(
    Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true })),
  )
const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
const reference = `${values.shadcn}/docs/components/base/`
writeFileSync(
  join(out, 'frames.json'),
  `${JSON.stringify({ captured, reference, builds: refs, missed: missed.sort(), filtering, looks: ordered(looks), sizes: ordered(sizes) }, null, 1)}\n`,
)

/** Whether two readings match, apart from color channels within 3 steps of each other, which rounding makes. */
function alike(left = '', right = '') {
  let numbers = (text: string) =>
    [...text.matchAll(/rgb\((\d+), (\d+), (\d+)\)/g)].flatMap((match) => match.slice(1, 4).map(Number))
  let shape = (text: string) => text.replace(/rgb\([^)]*\)/g, 'rgb')
  let [from, to] = [numbers(left), numbers(right)]
  return shape(left) === shape(right) && from.every((value, index) => Math.abs(value - to[index]!) <= 3)
}

/** Joins the places whose readings are the same into one row. */
function joinRows(tables: Record<string, Table>, same: boolean) {
  let joined = new Map<string, string[]>()
  for (let [at, table] of Object.entries(ordered(tables)))
    for (let [part, row] of Object.entries(table)) {
      if (alike(row.shadcn, row.after) !== same) continue
      let id = [part, ...sides.map((side) => row[side] ?? 'none')].join('|')
      joined.set(id, [...(joined.get(id) ?? []), at])
    }
  let total = Object.keys(tables).length
  return [...joined]
    .sort(([left], [right]) => left.localeCompare(right, 'en'))
    .map(([id, at]) => {
      let [part, ...read] = id.split('|')
      return `| ${part} | ${at.length === total ? 'all' : at.join('; ')} | ${read.join(' | ')} |`
    })
}
const byState = (state: string) =>
  Object.fromEntries(Object.entries(looks).filter(([at]) => at.includes(`, ${state}, `)))
const header = (part: string, place: string) => [
  `| ${part} | ${place} | shadcn Nova | Before | After |`,
  '| --- | --- | --- | --- | --- |',
]
const pairs = Object.values(sizes)
  .flatMap((table) => Object.values(table))
  .filter((row) => row.shadcn && row.after)
const padding = (text = '') => text.split(' high, ')[1]
const matching = pairs.filter((row) => row.shadcn === row.after).length
const padded = pairs.filter((row) => padding(row.shadcn) === padding(row.after)).length
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Example frames beside shadcn's Nova, before and after #1482",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    '## Command while filtering',
    '',
    '| Step | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(filtering).map(([row, read]) => `| ${row} | ${sides.map((side) => read[side]).join(' | ')} |`),
    '',
    ...['folded', 'open'].flatMap((state) => [
      `## The ${state} frame, what still differs`,
      '',
      ...header('Part', 'Page, state and view'),
      ...joinRows(byState(state), false),
      '',
      `## The ${state} frame, what matches`,
      '',
      ...header('Part', 'Page, state and view'),
      ...joinRows(byState(state), true),
      '',
    ]),
    '## Every shared preview',
    '',
    `On ${new Set(Object.keys(sizes).map((at) => at.split(', ')[0])).size} component pages, in both windows, ${pairs.length} previews show on both sites. Of these, ${padded} have the reference's padding and ${matching} its padding and height too. These differ:`,
    '',
    ...header('Window', 'Example'),
    ...joinRows(sizes, false),
    '',
    ...(missed.length ? ['Not read:', '', ...missed.map((line) => `- ${line}`), ''] : []),
  ].join('\n'),
)
console.log(`Wrote ${out}: ${matching} of ${pairs.length} previews match, ${missed.length} not read`)
