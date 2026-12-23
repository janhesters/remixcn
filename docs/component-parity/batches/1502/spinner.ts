// Compares Spinner in shadcn's Nova style with two RemixCN builds, the one
// before #1502 and the one after it, in headless Chromium. On the Spinner
// pages it reads each example's spinners, pictures the examples and one large
// spinner, counts the pixels in which that one differs from shadcn's, turns it
// a quarter with and without reduced motion, and clicks or taps it. Then it
// lists the rings that the other pages with a Spinner draw. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1502/spinner.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes spinner.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row<Value = string> = Partial<Record<Side, Value>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = places.map(({ viewport, theme }) => key(viewport, theme))
const spec = specs.find(({ name }) => name === 'spinner')!
const examples = spec.examples.filter((example) => example.shadcn && example.remixcn)
/** The pages row 60 lists, whose examples or states show a Spinner. */
const pages = [
  'attachment',
  'badge',
  'button',
  'data-table',
  'empty',
  'input-group',
  'marker',
  'message',
  'questionnaire',
  'trace',
]

const readings: Record<string, Record<string, Row<Record<string, string>>>> = {}
const motion: Record<string, Row> = {}
const presses: Record<string, Row> = {}
const onPages: Record<string, Row> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

async function openPage(browser: Browser, side: Side, component: string, viewport: Viewport, theme: Theme, scale = 2) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: 'no-preference',
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Runs in the page: how a spinner looks and what it tells assistive technology. */
function readSpinner(root: Element): Record<string, string> {
  let svg = root.matches('svg') ? root : root.querySelector('svg')!
  let [box, line] = [getComputedStyle(root), getComputedStyle(svg)]
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d')!
  context.fillStyle = line.color
  context.fillRect(0, 0, 1, 1)
  let stroke = line.stroke === line.color ? 'the text color' : line.stroke
  return {
    drawing: [...svg.querySelectorAll('path')].map((path) => path.getAttribute('d')).join(' '),
    size: `${box.width} × ${box.height}`,
    stroke: `${line.strokeWidth} of ${svg.getAttribute('viewBox')}, ${line.strokeLinecap} ends, ${stroke}`,
    color: `rgb(${[...context.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ')})`,
    border: box.borderTopWidth,
    spacing: `margin ${box.margin}, padding ${box.padding}`,
    turn: `${box.animationDuration} ${box.animationTimingFunction} ${box.animationIterationCount}`,
    cursor: box.cursor,
    name:
      root.getAttribute('aria-hidden') === 'true'
        ? 'hidden'
        : `${root.getAttribute('role')} "${root.getAttribute('aria-label')}"`,
  }
}

async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, 'spinner', viewport, theme)
  let at = key(viewport, theme)
  let pictures: Buffer[] = []
  for (let example of examples) {
    let attribute = `data-spinner-${example.id}`
    let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
    if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found')
      throw new Error(`${side}: no ${example.id}`)
    let preview = page.locator(`[${attribute}]`)
    let read = await preview.locator(spec.root).evaluateAll((roots, source) => {
      let run = new Function(`return (${source})`)() as (root: Element) => Record<string, string>
      return roots.map((root) => run(root))
    }, readSpinner.toString())
    for (let [index, reading] of read.entries())
      ((readings[at] ??= {})[`${example.title} ${index + 1}`] ??= {})[side] = reading
    // The part of the preview that holds the example, at the same width on all three.
    let box = await preview.evaluate((element, root) => {
      element.scrollIntoView({ block: 'center' })
      // A turning ring's box grows with its angle, so its middle and its own height count.
      let boxes = [...element.querySelectorAll(root)].map((spinner) => {
        let { top, height } = spinner.getBoundingClientRect()
        let half = Number.parseFloat(getComputedStyle(spinner).height) / 2
        return { top: top + height / 2 - half, bottom: top + height / 2 + half }
      })
      let frame = element.getBoundingClientRect()
      let [top, bottom] = [Math.min(...boxes.map((b) => b.top)), Math.max(...boxes.map((b) => b.bottom))]
      return { middle: frame.left + frame.width / 2, y: (top + bottom) / 2, height: bottom - top }
    }, spec.root)
    let width = viewport.touch ? 340 : 480
    let height = Math.max(72, Math.ceil(box.height) + 48)
    // Playwright stops an endless animation at its start, so every ring shows the same angle.
    pictures.push(
      await page.screenshot({
        animations: 'disabled',
        clip: { x: Math.round(box.middle - width / 2), y: Math.round(box.y - height / 2), width, height },
      }),
    )
  }
  ;(shots[`examples ${at}`] ??= {})[side] = await stack(page, pictures)

  let large = page.locator('[data-spinner-size]').locator(spec.root).last()
  await large.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let quarter = (reduced: boolean) =>
    large.evaluate((element, reduced) => {
      let [animation] = element.getAnimations()
      if (!animation) return `${reduced ? 'reduced motion' : 'default'}: still`
      animation.pause()
      animation.currentTime = 250
      let { a, b } = new DOMMatrix(getComputedStyle(element).transform)
      animation.play()
      return `${reduced ? 'reduced motion' : 'default'}: ${Math.round((Math.atan2(b, a) * 180) / Math.PI)}° after 250ms`
    }, reduced)
  let turned = await quarter(false)
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
  ;(motion[at] ??= {})[side] = `${turned}; ${await quarter(true)}`
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'no-preference' })

  let box = (await large.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  let url = page.url()
  await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let state = await large.evaluate(
    (element) =>
      `${element.matches(':focus') ? 'takes focus' : 'no focus'}, tabindex ${(element as SVGElement).tabIndex}`,
  )
  ;(presses[at] ??= {})[side] = `${page.url() === url ? 'nothing happens' : 'navigates'}, ${state}`
  await page.context().close()
}

/** One spinner at 32px, eight times as large, in black on white or white on black, so only its drawing can differ. */
async function readLarge(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, 'spinner', viewport, theme, 8)
  await page.evaluate(
    ({ root, theme }) => {
      let panel = document.createElement('div')
      let [ink, paper] = theme === 'light' ? ['#000', '#fff'] : ['#fff', '#000']
      panel.id = 'large'
      panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;width:48px;height:48px;padding:8px;box-sizing:border-box;background:${paper};color:${ink}`
      let copy = document.querySelector(root)!.cloneNode(true) as SVGElement
      copy.style.cssText = 'display:block;width:32px;height:32px'
      panel.append(copy)
      document.body.append(panel)
    },
    { root: '.preview [data-slot="spinner"], [data-docs-preview] [data-slot="spinner"]', theme },
  )
  ;(shots[`large ${key(viewport, theme)}`] ??= {})[side] = await page
    .locator('#large')
    .screenshot({ animations: 'disabled' })
  await page.context().close()
}

async function readPage(browser: Browser, side: Side, name: string) {
  let page = await openPage(browser, side, name, viewports[0], 'light', 1)
  await page.waitForTimeout(500)
  ;(onPages[name] ??= {})[side] = await page.evaluate(() => {
    let drawn = [...document.querySelectorAll('[data-slot="spinner"]')].map(
      (svg) => `${getComputedStyle(svg).width} ${svg.querySelector('path')?.getAttribute('d')}`,
    )
    let counts = Map.groupBy(drawn, (drawing) => drawing)
    return [...counts].map(([drawing, all]) => `${all.length} of ${drawing}`).join('; ') || 'none at rest'
  })
  await page.context().close()
}

/** Draws images onto one canvas, below each other or beside each other with a caption. */
async function draw(page: Page, columns: { title?: string; source: Buffer }[], caption?: string) {
  let data = await page.evaluate(
    async ({ columns, caption }) => {
      let images = await Promise.all(
        columns.map(async ({ source }) => {
          let image = new Image()
          image.src = source
          await image.decode()
          return image
        }),
      )
      let canvas = document.createElement('canvas')
      let context = canvas.getContext('2d')!
      let sum = (sizes: number[]) => sizes.reduce((total, size) => total + size, 0)
      if (!caption) {
        canvas.width = Math.max(...images.map(({ width }) => width))
        canvas.height = sum(images.map(({ height }) => height))
        let top = 0
        for (let image of images) {
          context.drawImage(image, 0, top)
          top += image.height
        }
        return canvas.toDataURL('image/png')
      }
      let gap = 24
      canvas.width = gap + sum(images.map(({ width }) => width + gap))
      canvas.height = 84 + Math.max(...images.map(({ height }) => height)) + gap
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(columns[index]!.title!, left, 68)
        context.drawImage(image, left, 84)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      columns: columns.map(({ title, source }) => ({
        title,
        source: `data:image/png;base64,${source.toString('base64')}`,
      })),
      caption,
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}
const stack = (page: Page, pictures: Buffer[]) =>
  draw(
    page,
    pictures.map((source) => ({ source })),
  )

/** The pixels in which two pictures of one size differ, and the ink of the first. */
async function compare(page: Page, first: Buffer, second: Buffer) {
  return page.evaluate(
    async (sources) => {
      let [one, two] = await Promise.all(
        sources.map(async (source) => {
          let image = new Image()
          image.src = source
          await image.decode()
          let canvas = new OffscreenCanvas(image.width, image.height)
          let context = canvas.getContext('2d')!
          context.drawImage(image, 0, 0)
          return context.getImageData(0, 0, image.width, image.height).data
        }),
      )
      let [differ, ink] = [0, 0]
      for (let index = 0; index < one!.length; index += 4) {
        if (one![index] !== two![index]) differ++
        if (one![index] !== one![0]) ink++
      }
      return `${differ} of ${ink} drawn pixels`
    },
    [first, second].map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
  )
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = [
  ...places.flatMap(({ viewport, theme }) =>
    sides.flatMap((side) => [readExamples, readLarge].map((job) => () => job(browser, side, viewport, theme))),
  ),
  ...pages.flatMap((name) => sides.map((side) => () => readPage(browser, side, name))),
]
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
const pixels: Record<string, Row> = {}
for (let at of order) {
  let large = shots[`large ${at}`]!
  pixels[at] = {
    before: await compare(board, large.shadcn!, large.before!),
    after: await compare(board, large.shadcn!, large.after!),
  }
}
for (let [name, row] of Object.entries(shots)) {
  let titles = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
  let columns = sides.map((side) => ({ title: titles[side], source: row[side]! }))
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), await draw(board, columns, `Spinner, ${name}`))
}
await browser.close()

const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
const inOrder = <Value>(record: Record<string, Value>) => Object.fromEntries(order.map((at) => [at, record[at]!]))
writeFileSync(
  join(out, 'spinner.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: inOrder(readings),
      pixels: inOrder(pixels),
      motion: inOrder(motion),
      presses: inOrder(presses),
      pages: sorted(onPages),
    },
    null,
    1,
  )}\n`,
)

/** Each value of the spinners, with the sizes and themes that read alike on one line. */
function rows(wanted: (shadcn: string, before: string, after: string) => boolean) {
  let joined = new Map<string, string[]>()
  for (let at of order)
    for (let [spinner, row] of Object.entries(readings[at]!))
      for (let property of Object.keys(row.shadcn!)) {
        let [shadcn, before, after] = sides.map((side) => row[side]?.[property] ?? 'not there') as [
          string,
          string,
          string,
        ]
        if (!wanted(shadcn, before, after)) continue
        let id = `${property} | ${shadcn} | ${before} | ${after}`
        joined.set(id, [...(joined.get(id) ?? []), `${spinner}@${at}`])
      }
  return [...joined].map(([id, found]) => {
    let spinners = [...new Set(found.map((name) => name.split('@')[0]!))]
    let ats = [...new Set(found.map((name) => name.split('@')[1]!))]
    return `| ${spinners.join(', ')} | ${ats.length === order.length ? 'all' : ats.join(', ')} | ${id} |`
  })
}
const table = (first: string) => [`| ${first} | shadcn Nova | Before | After |`, '| --- | --- | --- | --- |']
const plain = (record: Record<string, Row>) =>
  Object.entries(record).map(([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? '-').join(' | ')} |`)
const header = [
  '| Spinners | Size and theme | Property | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Spinner beside shadcn's Nova, before and after #1502",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...rows((shadcn, before, after) => shadcn === after && before !== after),
    '',
    '## The same before and after',
    '',
    ...header,
    ...rows((shadcn, before, after) => shadcn === after && before === after),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...rows((shadcn, _before, after) => shadcn !== after),
    '',
    '## The drawing, pixel by pixel',
    '',
    "A 32px spinner in one color, eight times as large: the pixels in which it differs from shadcn's.",
    '',
    ...table('Size and theme'),
    ...plain(inOrder(pixels)),
    '',
    '## The turn',
    '',
    ...table('Size and theme'),
    ...plain(inOrder(motion)),
    '',
    '## A click, or a tap on the phone, on the spinner',
    '',
    ...table('Size and theme'),
    ...plain(inOrder(presses)),
    '',
    '## Spinners on the other pages, 1280×800, light',
    '',
    ...table('Page'),
    ...plain(sorted(onPages)),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
