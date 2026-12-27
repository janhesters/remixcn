// Compares the corners of the payment item in Spinner's demo and its
// right-to-left example on shadcn's live page with two RemixCN builds, the one
// before #1640 and the one after it, in headless Chromium at 1280×800 and at
// 390×844 with touch, in light and dark. It also reads the status the spinner
// announces, its turn with and without reduced motion, forced colors, an app's
// radius tokens, and the corners of every item on the Item page. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1640/corners.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes corners.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, settle } from '../../style-capture.ts'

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
type Table = Record<string, Partial<Record<Side, string>>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: '1280×800', file: 'desktop', width: 1280, height: 800, touch: false },
  { name: '390×844', file: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const demos = [
  { id: 'lead', title: 'Demo' },
  { id: 'rtl', title: 'RTL' },
] as const
const spinnerSpec = specs.find(({ name }) => name === 'spinner')!

/** Radius tokens an app might set on its root. */
const overrides = {
  '--radius: 0.3125rem': { '--radius': '0.3125rem' },
  '--radius: 0': { '--radius': '0rem' },
  '--radius-lg: 20px': { '--radius-lg': '20px' },
  '--radius-md: 3px': { '--radius-md': '3px' },
}

const looks: Table = {}
const conditions: Table = {}
const tokens: Table = {}
const items: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer[]>>> = {}
const deployments = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const files = createFileCache()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

async function withPage(
  side: Side,
  component: 'spinner' | 'item',
  viewport: Viewport,
  theme: Theme,
  use: (page: Page) => Promise<void>,
) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    hasTouch: viewport.touch,
    deviceScaleFactor: 2,
    colorScheme: theme,
    reducedMotion: 'no-preference',
  })
  let started = performance.now()
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(15_000)
    if (side === 'shadcn') await page.route('**/*', files)
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    // The live page's analytics can hold its load event back, so the item and the fonts tell when it's there.
    let response = await page.goto(new URL(path, origins[side]).href, {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') deployments.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    else {
      await page.evaluate(async (file) => {
        let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
        document.fonts.add(await face.load())
      }, inter)
      await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor()
    }
    await page.locator('[data-slot="item"]').filter({ visible: true }).first().waitFor()
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates its previews without a mark to wait for.
    await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
    // shadcn's page sets the system's theme with a script, once as it loads.
    await page.waitForFunction((dark) => {
      let context = new OffscreenCanvas(1, 1).getContext('2d')!
      context.fillStyle = getComputedStyle(document.body).color
      context.fillRect(0, 0, 1, 1)
      return context.getImageData(0, 0, 1, 1).data[0]! > 128 === dark
    }, theme === 'dark')
    await settle(page)
    await use(page)
    console.log(`${side} ${component} ${viewport.name} ${theme}: ${Math.round(performance.now() - started)}ms`)
  } finally {
    await context.close()
  }
}

/** Runs in the page: how an item looks, with its fill as the bytes it paints on white and black. */
function readItem(element: Element) {
  let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let paint = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ')
  }
  let style = getComputedStyle(element)
  let box = element.getBoundingClientRect()
  return {
    corners: style.borderRadius,
    size: `${Math.round(box.width * 100) / 100}×${Math.round(box.height * 100) / 100}px`,
    padding: style.padding,
    gap: style.columnGap,
    'border width': style.borderTopWidth,
    'fill over white and black': `${paint('#fff', style.backgroundColor)} and ${paint('#000', style.backgroundColor)}`,
  }
}

async function readSpinnerPage(side: Side, viewport: Viewport, theme: Theme) {
  await withPage(side, 'spinner', viewport, theme, async (page) => {
    let place = `${viewport.name}, ${theme}`
    let pictures: Buffer[] = []
    let forced: Buffer[] = []
    for (let { id, title } of demos) {
      let example = spinnerSpec.examples.find((candidate) => candidate.id === id)!
      let attribute = `data-corners-${id}`
      let locate = (side === 'shadcn' ? example.shadcn : example.remixcn)!
      if ((await locatePreview(page, locate, attribute, '[data-slot="item"]')) !== 'found')
        throw new Error(`${side} has no payment item in ${title}`)
      let item = page.locator(`[${attribute}] [data-slot="item"]`)
      let ring = item.locator('[data-slot="spinner"], [role="status"]').first()
      for (let [property, value] of Object.entries(await item.evaluate(readItem)))
        put(looks, `${title} | ${property} | ${place}`, side, value)

      let turn = () => ring.evaluate((element) => getComputedStyle(element).animationName !== 'none')
      put(conditions, `${title} | Status | ${place}`, side, (await item.getByRole('status').ariaSnapshot()).slice(2))
      put(conditions, `${title} | Turns | ${place}`, side, (await turn()) ? 'yes' : 'no')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      put(conditions, `${title} | Turns with reduced motion | ${place}`, side, (await turn()) ? 'yes' : 'no')
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      pictures.push(await picture(page, item, viewport))

      await page.emulateMedia({ forcedColors: 'active' })
      await settle(page)
      let edge = await item.evaluate((element) => {
        let style = getComputedStyle(element)
        return `${style.borderRadius} corners, ${style.borderTopWidth} ${style.borderTopStyle} border`
      })
      put(conditions, `${title} | Forced colors | ${place}`, side, edge)
      forced.push(await picture(page, item, viewport))
      await page.emulateMedia({ forcedColors: 'none' })
      await settle(page)

      if (theme === 'dark') continue
      for (let [name, declared] of Object.entries(overrides)) {
        let corners = await item.evaluate((element, declared) => {
          let root = document.documentElement
          for (let [token, value] of Object.entries(declared)) root.style.setProperty(token, value)
          let read = getComputedStyle(element).borderRadius
          for (let token of Object.keys(declared)) root.style.removeProperty(token)
          return read
        }, declared)
        put(tokens, `${title} | ${name} | ${viewport.name}`, side, corners)
      }
    }
    ;(shots[`payment-${viewport.file}-${theme}`] ??= {})[side] = pictures
    ;(shots[`forced-colors-${viewport.file}-${theme}`] ??= {})[side] = forced
  })
}

/** The item with the same room around it on every side. Playwright stops an endless animation at its start. */
async function picture(page: Page, item: ReturnType<Page['locator']>, viewport: Viewport) {
  let box = await item.evaluate((element) => {
    element.scrollIntoView({ block: 'center', behavior: 'instant' })
    let { left, top, width, height } = element.getBoundingClientRect()
    return { x: left + width / 2, y: top + height / 2 }
  })
  let [width, height] = [viewport.touch ? 320 : 368, 90]
  return page.screenshot({
    animations: 'disabled',
    clip: { x: Math.round(box.x - width / 2), y: Math.round(box.y - height / 2), width, height },
  })
}

/** Every item that shows on the Item page, by its variant and size, with the corners they have. */
async function readItemPage(side: Side, viewport: Viewport) {
  await withPage(side, 'item', viewport, 'light', async (page) => {
    let found = await page
      .locator('[data-slot="item"]')
      .filter({ visible: true })
      .evaluateAll((rows) =>
        rows.map((row) => [
          `${row.getAttribute('data-variant')} ${row.getAttribute('data-size')}`,
          getComputedStyle(row).borderRadius,
        ]),
      )
    for (let [kind, all] of Map.groupBy(found, ([kind]) => kind!)) {
      let corners = [...new Set(all.map(([, radius]) => radius))].join(' and ')
      put(items, `${kind} | ${viewport.name}`, side, `${all.length} with ${corners}`)
    }
  })
}

/** Draws each side's pictures below its title, the three sides beside each other at one scale. */
async function draw(page: Page, columns: { title: string; pictures: string[] }[]) {
  let data = await page.evaluate(async (columns) => {
    let loaded = await Promise.all(
      columns.map(async ({ title, pictures }) => ({
        title,
        images: await Promise.all(
          pictures.map(async (source) => {
            let image = Object.assign(new Image(), { src: `data:image/png;base64,${source}` })
            await image.decode()
            return image
          }),
        ),
      })),
    )
    let [gap, head] = [24, 60]
    let [width, height] = [loaded[0]!.images[0]!.width, loaded[0]!.images[0]!.height]
    let canvas = document.createElement('canvas')
    canvas.width = gap + loaded.length * (width + gap)
    canvas.height = head + loaded[0]!.images.length * (height + gap)
    let context = canvas.getContext('2d')!
    context.fillStyle = '#d4d4d4'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#111111'
    context.font = '600 24px sans-serif'
    for (let [column, { title, images }] of loaded.entries()) {
      let left = gap + column * (width + gap)
      context.fillText(title, left, 40)
      for (let [row, image] of images.entries()) context.drawImage(image, left, head + row * (height + gap))
    }
    return canvas.toDataURL('image/webp', 0.92)
  }, columns)
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const jobs = sides.flatMap((side) =>
  viewports.flatMap((viewport) => [
    ...themes.map((theme) => () => readSpinnerPage(side, viewport, theme)),
    () => readItemPage(side, viewport),
  ]),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots)) {
  let columns = sides.map((side) => ({
    title: titles[side],
    pictures: row[side]!.map((shot) => shot.toString('base64')),
  }))
  writeFileSync(join(out, 'pairs', `${name}.webp`), await draw(board, columns))
}
await browser.close()

const sorted = (table: Table) =>
  Object.fromEntries(
    Object.entries(table)
      .sort(([left], [right]) => left.localeCompare(right, 'en'))
      .map(([name, row]) => [name, Object.fromEntries(sides.map((side) => [side, row[side] ?? 'not there']))]),
  )
const builds = { shadcn: [...deployments].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'corners.json'),
  `${JSON.stringify(
    {
      captured,
      reference: new URL('/docs/components/base/spinner', values.shadcn).href,
      builds,
      looks: sorted(looks),
      conditions: sorted(conditions),
      tokens: sorted(tokens),
      items: sorted(items),
    },
    null,
    1,
  )}\n`,
)

/** One line per reading, with the places that read alike joined. */
function table(first: string, readings: Table) {
  let columns = first.split(' | ').length
  let joined = new Map<string, string[]>()
  for (let [name, row] of Object.entries(sorted(readings))) {
    let cells = name.split(' | ')
    let line = [...cells.slice(0, columns - 1), '\0', ...sides.map((side) => row[side])].join(' | ')
    joined.set(line, [...(joined.get(line) ?? []), cells.at(-1)!])
  }
  return [
    `| ${first} | shadcn | Before | After |`,
    `|${' --- |'.repeat(columns + 3)}`,
    ...[...joined].map(([line, places]) => `| ${line.replace('\0', places.join('; '))} |`),
    '',
  ]
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The payment item's corners beside shadcn's Nova, before and after #1640",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}/docs/components/base/spinner, build ${builds.shadcn}. Before: ${builds.before}. After: ${builds.after}.`,
    '',
    '## How the item looks',
    '',
    ...table('Example | Property | Where', looks),
    '## Status, motion and forced colors',
    '',
    ...table('Example | What | Where', conditions),
    "## An app's radius tokens, set on the root",
    '',
    ...table('Example | Token | Where', tokens),
    '## Every item on the Item page',
    '',
    ...table('Variant and size | Where', items),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
