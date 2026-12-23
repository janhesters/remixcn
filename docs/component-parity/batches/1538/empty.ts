// Compares the examples on shadcn's Empty page with two RemixCN builds, the one
// before #1538 and the one after it, in headless Chromium. It reads sizes,
// spacing, text and colors twice, in each page's own font and with every side
// in the same Geist, so what only a font changes shows apart. It measures where
// a press reaches each link and the search field, presses them, and reads the
// pages again with more contrast, forced colors, larger text and, on shadcn's
// side too, without the avatars' photos.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1538/empty.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes empty.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { installPageHelpers } from '../../page-helpers.ts'
import { specs } from '../../specs.ts'
import { createFileCache } from '../../style-capture.ts'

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
type Reading = Record<string, string>
type Row<Value = Reading> = Partial<Record<Side, Value>>
/** Readings by the setting, then the size and theme, then the example. */
type Records = Record<string, Record<string, Record<string, Row>>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const spec = specs.find(({ name }) => name === 'empty')!
const examples = spec.examples.filter(({ shadcn }) => shadcn).slice(0, 7)
const settings = [
  "each page's own font",
  'the same font',
  'without photos',
  'more contrast',
  'forced colors',
  'text at 200%',
]

const geist = readFileSync(
  new URL('../../../../registry/presets/fonts/geist/geist-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const sameFont = `
  @font-face { font-family: Measured; src: url(data:font/woff2;base64,${geist}); font-weight: 100 900 }
  [data-slot="empty"], [data-slot="empty"] * { font-family: Measured, sans-serif !important }`

/** Runs in the page: the sizes, spacing, text, colors and targets of one example. */
function read(preview: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'none' : `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100 || 0}px`
  let size = (element: Element) => {
    let box = element.getBoundingClientRect()
    return `${px(box.width)} × ${px(box.height)}`
  }
  let text = (element: Element) => {
    let style = getComputedStyle(element)
    return `${style.fontSize} on ${style.lineHeight}, ${style.fontWeight}, ${rgb(style.color)}`
  }
  let root = preview.querySelector('[data-slot="empty"]')!
  let style = getComputedStyle(root)
  let reading: Record<string, string> = {
    'frame size': size(preview),
    'empty state size': size(root),
    'empty state padding, gap, corner': `${style.padding}, ${style.gap}, ${style.borderTopLeftRadius}`,
    'empty state border':
      style.borderTopWidth === '0px'
        ? 'none'
        : `${style.borderTopWidth} ${style.borderTopStyle} ${rgb(style.borderTopColor)}`,
    'empty state fill': rgb(style.backgroundColor),
    'runs out sideways': root.scrollWidth > root.clientWidth ? 'yes' : 'no',
  }
  for (let slot of ['header', 'icon', 'title', 'description', 'content'])
    for (let [index, part] of [...root.querySelectorAll(`[data-slot="empty-${slot}"]`)].entries()) {
      let name = index ? `${slot} ${index + 1}` : slot
      reading[`${name} size`] = size(part)
      if (slot === 'title' || slot === 'description') reading[`${name} text`] = text(part)
    }
  // The recorded comparison gives a part the style of the first words in it.
  let walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walk.nextNode() && !walk.currentNode.textContent!.trim());
  let first = walk.currentNode.parentElement!
  let firstStyle = getComputedStyle(first)
  reading['first words'] =
    `${walk.currentNode.textContent!.trim().slice(0, 40)}: ${firstStyle.fontWeight}, ${rgb(firstStyle.color)}`
  let fallback = root.querySelector('[data-slot="avatar-fallback"]')
  if (fallback) reading['initials'] = `${text(fallback)}, on ${rgb(getComputedStyle(fallback).backgroundColor)}`
  let group = root.querySelector('[data-slot="input-group"]')
  if (group) reading['input group size'] = size(group)
  for (let control of root.querySelectorAll('a, input')) {
    let name = control.matches('input')
      ? 'search field'
      : control.getAttribute('data-slot')
        ? 'Learn More'
        : 'Contact support'
    let own = getComputedStyle(control)
    let target = window.__page.target(control)
    reading[`${name} size`] = size(control)
    reading[`${name} padding`] = own.padding
    reading[`${name} text`] = text(control)
    reading[`${name} target`] = target ? `${px(target.width)} × ${px(target.height)}` : 'takes no press'
    if (target) reading[`${name} target beyond its box`] = target.reach.map((side) => `${side}px`).join(' ')
  }
  return reading
}

const records: Records = {}
const presses: Record<string, Record<string, Row>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const files = createFileCache()

function keep(into: Record<string, Record<string, Row>>, at: string, example: string, side: Side, reading: Reading) {
  ;((into[at] ??= {})[example] ??= {})[side] = reading
}

/** Presses the middle and the edges of an example's link or field, then uses it from the keyboard. */
async function press(page: Page, scope: string, touch: boolean): Promise<Reading> {
  let control = page.locator(`${scope} :is(a, input)`).first()
  let points = await control.evaluate((element) => {
    let target = window.__page.target(element)!
    let box = element.getBoundingClientRect()
    let state = window as unknown as { __presses: number }
    state.__presses = 0
    element.addEventListener('click', () => state.__presses++)
    let middle = box.left + box.width / 2
    return [
      target.center,
      [box.left + 1, target.center[1]],
      [box.right - 1, target.center[1]],
      [middle, box.top - target.reach[0] + 1],
      [middle, box.bottom + target.reach[2] - 1],
    ] as [number, number][]
  })
  for (let [x, y] of points) await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let count = () => page.evaluate(() => (window as unknown as { __presses: number }).__presses)
  let pressed = await count()
  let reading: Reading = {
    [touch ? 'taps, middle and four edges' : 'clicks, middle and four edges']: `${pressed} of 5`,
  }
  await control.focus()
  if (await control.evaluate((element) => element.matches('input'))) {
    await page.keyboard.type('billing')
    reading['typed text'] = await control.inputValue()
    await page.keyboard.press('Tab')
    let next = page.locator(`${scope} a`)
    reading['Tab goes on to'] = await next.evaluate((element) =>
      element === document.activeElement ? 'Contact support' : 'elsewhere',
    )
    let link = await next.evaluate((element) => {
      let target = window.__page.target(element)!
      let box = element.getBoundingClientRect()
      let state = window as unknown as { __presses: number }
      state.__presses = 0
      element.addEventListener('click', () => state.__presses++)
      return [box.top - target.reach[0] + 1, target.center[1], box.bottom + target.reach[2] - 1].map((y) => [
        target.center[0],
        y,
      ])
    })
    for (let [x, y] of link) await (touch ? page.touchscreen.tap(x!, y!) : page.mouse.click(x!, y!))
    reading['Contact support: top, middle and bottom'] = `${await count()} of 3`
    await next.focus()
    await page.keyboard.press('Enter')
    reading['Contact support: Enter'] = (await count()) === 4 ? 'follows it' : 'does nothing'
  } else {
    await page.keyboard.press('Enter')
    reading.Enter = (await count()) === pressed + 1 ? 'follows it' : 'does nothing'
  }
  return reading
}

async function run(browser: Browser, side: Side, viewport: Viewport, theme: 'light' | 'dark', photos: boolean) {
  let at = `${viewport.name} ${theme}`
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  await context.addInitScript(installPageHelpers)
  if (side === 'shadcn') await context.route(`${values.shadcn}/**`, files)
  if (!photos) await context.route(/github\.com|githubusercontent\.com|_next\/image/, (route) => route.abort())
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/dpl_[A-Za-z0-9]+/)?.[0] ?? 'unknown')
  let ready = side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))'
  await page.locator(ready).first().waitFor({ state: 'attached' })
  let shown = photos ? examples : examples.filter(({ id }) => id.startsWith('avatar'))
  for (let { id, shadcn, remixcn } of shown) {
    let found = await locatePreview(page, side === 'shadcn' ? shadcn! : remixcn!, `data-empty-${id}`, spec.root)
    if (found !== 'found') throw new Error(`${side}: no ${id}`)
    // shadcn's page takes an avatar's initials away once its photo has loaded.
    if (photos && side === 'shadcn' && id.startsWith('avatar')) {
      await page.locator(`[data-empty-${id}] img`).last().waitFor()
      await page.locator(`[data-empty-${id}] [data-slot="avatar-fallback"]`).first().waitFor({ state: 'detached' })
    }
  }
  let preview = (id: string) => page.locator(`[data-empty-${id}]`)
  let readAll = async (setting: string) => {
    await page.evaluate(() => document.fonts.ready)
    for (let { id, title } of shown) keep((records[setting] ??= {}), at, title, side, await preview(id).evaluate(read))
  }
  if (!photos) {
    for (let { id } of shown) await preview(id).locator('[data-slot="avatar-fallback"]').first().waitFor()
    await page.addStyleTag({ content: sameFont })
    await readAll('without photos')
    return context.close()
  }
  await readAll("each page's own font")
  await page.addStyleTag({ content: sameFont })
  await page.evaluate(() => document.fonts.load('14px Measured'))
  await readAll('the same font')
  for (let { id, title } of shown) (shots[`${id} ${at} ${title}`] ??= {})[side] = await preview(id).screenshot()
  for (let id of ['lead', 'input-group', 'rtl'])
    keep(
      presses,
      at,
      shown.find((example) => example.id === id)!.title,
      side,
      await press(page, `[data-empty-${id}]`, viewport.touch),
    )
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.emulateMedia({ contrast: 'more' })
  await readAll('more contrast')
  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  await readAll('forced colors')
  await page.emulateMedia({ forcedColors: 'none' })
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'))
  await readAll('text at 200%')
  await context.close()
}

/** Draws the three pictures beside each other at one scale, each under its name. */
async function pair(page: Page, row: Row<Buffer>, caption: string) {
  let data = await page.evaluate(
    async ({ sources, caption }) => {
      let images = await Promise.all(
        sources.map(async ({ source }) => {
          let image = new Image()
          image.src = `data:image/png;base64,${source}`
          await image.decode()
          return image
        }),
      )
      let gap = 24
      let canvas = document.createElement('canvas')
      canvas.width = Math.max(
        images.reduce((total, { width }) => total + width + gap, gap),
        1000,
      )
      canvas.height = 84 + Math.max(...images.map(({ height }) => height)) + gap
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(sources[index]!.title, left, 68)
        context.drawImage(image, left, 84)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    { sources: sides.map((side) => ({ title: titles[side], source: row[side]!.toString('base64') })), caption },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = [true, false].flatMap((photos) =>
  places.flatMap(({ viewport, theme }) => sides.map((side) => () => run(browser, side, viewport, theme, photos))),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots)) {
  let [id, viewport, theme, ...title] = name.split(' ')
  let caption = `Empty, ${title.join(' ')}, ${viewport}, ${theme}, in one font`
  writeFileSync(join(out, 'pairs', `${id}-${viewport}-${theme}.webp`), await pair(board, row, caption))
}
await browser.close()

const order = places.map(({ viewport, theme }) => `${viewport.name} ${theme}`)
const sorted = <Value>(record: Record<string, Value>, keys: string[]) =>
  Object.fromEntries(keys.filter((key) => key in record).map((key) => [key, record[key]!]))
const byExample = (record: Record<string, Record<string, Row>>) =>
  Object.fromEntries(
    Object.entries(sorted(record, order)).map(([at, rows]) => [
      at,
      sorted(
        rows,
        examples.map(({ title }) => title),
      ),
    ]),
  )
const readings = Object.fromEntries(
  Object.entries(sorted(records, settings)).map(([name, record]) => [name, byExample(record)]),
)
const pressed = byExample(presses)
const reference = `${values.shadcn}${spec.shadcnPath}`
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'empty.json'),
  `${JSON.stringify({ captured, reference, builds: refs, readings, presses: pressed }, null, 1)}\n`,
)

/** Each value, with the sizes and themes that read alike on one line. */
function table(
  record: Record<string, Record<string, Row>>,
  wanted: (shadcn: string, before: string, after: string) => boolean,
) {
  let joined = new Map<string, string[]>()
  for (let [at, rows] of Object.entries(record))
    for (let [example, row] of Object.entries(rows))
      for (let property of new Set(sides.flatMap((side) => Object.keys(row[side]!)))) {
        let read = sides.map((side) => row[side]![property] ?? 'not there')
        if (!wanted(read[0]!, read[1]!, read[2]!)) continue
        let id = `${example} | ${property} | ${read.join(' | ')}`
        joined.set(id, [...(joined.get(id) ?? []), at])
      }
  if (!joined.size) return ['None.', '']
  let all = Object.keys(record).length
  return [
    '| Size and theme | Example | Property | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...[...joined].map(([id, ats]) => `| ${ats.length === all ? 'all' : ats.join(', ')} | ${id} |`),
    '',
  ]
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Empty's examples beside shadcn's Nova, before and after #1538",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${refs.shadcn.join(', ')}. Before: ${refs.before}. After: ${refs.after}. [empty.json](empty.json) holds every value, also the ones that match on all three.`,
    '',
    '## Presses and keys',
    '',
    ...table(pressed, () => true),
    ...Object.entries(readings).flatMap(([setting, record]) => [
      `## In ${setting}`
        .replace('In without', 'Without')
        .replace('In more', 'With more')
        .replace('In text', 'With text'),
      '',
      '### Changed',
      '',
      ...table(record, (_shadcn, before, after) => before !== after),
      '### Different from Nova, and not changed',
      '',
      ...table(record, (shadcn, before, after) => shadcn !== after && before === after),
    ]),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
