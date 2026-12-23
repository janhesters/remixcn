// Compares the colors of Button, Input, Select, Checkbox and Card on
// shadcn's live pages with two RemixCN builds, the one before #1481 and the one
// after it, in headless Chromium. At both sizes, in light and dark, it reads
// each part's border, fill, text, shadow and focus outline at rest, on hover,
// with keyboard focus, checked and open, with Select's opened list, and
// Marker's shimmer in the middle of its sweep. It writes magnified pictures of
// the same crop on all three. It reads the build after a second time for a reader
// who asks for more contrast, and a third time in forced colors, with the
// contrast ratios of the text and the border. It reaches ui.shadcn.com, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/1481/colors.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes colors.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { contrastRatio } from '../../../../packages/cli/src/color.ts'
import { locatePreview } from '../../capture.ts'
import type { Locate } from '../../specs.ts'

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
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
/** How the build after is read: as most readers see it, with more contrast asked for, and in forced colors. */
const modes = ['default', 'more', 'forced'] as const
type Mode = (typeof modes)[number]

/** An opened list reads with the pointer still on the trigger, over another option, and moved off the list. */
type State = 'rest' | 'hover' | 'focus' | 'checked' | 'checked focus' | 'open' | 'open, option hovered' | 'open, left'

interface PartSpec {
  name: string
  /** The example that shows it: shadcn's heading, or none for the page's lead, and RemixCN's example name. */
  example: { shadcn?: string; remixcn: string }
  selector: string | { shadcn: string; remixcn: string }
  states: State[]
  /** Keeps it out of the pictures, such as a text inside a pictured card. */
  measuredOnly?: boolean
  /** Which match it is, when the first one isn't meant. */
  nth?: number
  /** The parts to read in the list an open state shows, by name. */
  list?: Record<string, string>
}

const slot = (name: string) => `[data-slot="${name}"]`
const button = (name: string, shadcn: string | undefined, remixcn: string, states: State[]): PartSpec => ({
  name,
  example: { shadcn, remixcn },
  selector: slot('button'),
  states,
})
const interactive: State[] = ['rest', 'hover', 'focus']

const components: Record<string, PartSpec[]> = {
  button: [
    button('first demo', undefined, 'lead', interactive),
    button('Default', 'default', 'ButtonDefault', interactive),
    button('Outline', 'outline', 'ButtonOutline', interactive),
    button('Secondary', 'secondary', 'ButtonSecondary', interactive),
    button('Ghost', 'ghost', 'ButtonGhost', interactive),
    button('Destructive', 'destructive', 'ButtonDestructive', interactive),
    button('Link', 'link', 'ButtonLink', ['rest', 'focus']),
    ...['extra small', 'small', 'default', 'large'].map((size, index) => ({
      ...button(`Outline, ${size}`, 'size', 'ButtonSize', ['rest' as const]),
      selector: `${slot('button')}[class]:not([aria-label])`,
      nth: index,
      measuredOnly: true,
    })),
  ],
  input: [
    { name: 'first demo', example: { remixcn: 'lead' }, selector: 'input', states: interactive },
    { name: 'Basic', example: { shadcn: 'basic', remixcn: 'InputBasic' }, selector: 'input', states: ['rest'] },
    {
      name: 'Invalid',
      example: { shadcn: 'invalid', remixcn: 'InputInvalid' },
      selector: 'input',
      states: ['rest', 'focus'],
    },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'InputDisabled' },
      selector: 'input',
      states: ['rest'],
    },
    {
      name: 'description',
      example: { shadcn: 'field', remixcn: 'InputField' },
      selector: slot('field-description'),
      states: ['rest'],
      measuredOnly: true,
    },
  ],
  select: [
    {
      name: 'first demo',
      example: { remixcn: 'SelectBasic' },
      selector: slot('select-trigger'),
      states: ['rest', 'hover', 'focus', 'open', 'open, option hovered', 'open, left'],
      list: {
        list: slot('select-content'),
        'group label': slot('select-label'),
        'highlighted option': `${slot('select-item')}[data-highlighted]`,
        'other option': `${slot('select-item')}:not([data-highlighted])`,
      },
    },
    {
      name: 'Invalid',
      example: { shadcn: 'invalid', remixcn: 'SelectInvalid' },
      selector: slot('select-trigger'),
      states: ['rest'],
    },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'SelectDisabled' },
      selector: slot('select-trigger'),
      states: ['rest'],
    },
  ],
  checkbox: [
    {
      name: 'Basic',
      example: { shadcn: 'basic', remixcn: 'CheckboxBasic' },
      selector: slot('checkbox'),
      states: ['rest', 'hover', 'focus', 'checked', 'checked focus'],
    },
    {
      name: 'Invalid',
      example: { shadcn: 'invalid-state', remixcn: 'CheckboxInvalid' },
      selector: slot('checkbox'),
      states: ['rest'],
    },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'CheckboxDisabled' },
      selector: slot('checkbox'),
      states: ['rest'],
    },
    {
      name: 'description',
      example: { shadcn: 'description', remixcn: 'CheckboxWithDescription' },
      selector: slot('field-description'),
      states: ['rest'],
      measuredOnly: true,
    },
  ],
  card: [
    { name: 'first demo', example: { remixcn: 'CardDemo' }, selector: slot('card'), states: ['rest'] },
    ...(
      [
        ['title', slot('card-title')],
        ['description', slot('card-description')],
        ['footer', slot('card-footer')],
        ['input', 'input'],
        ['primary button', `${slot('card-footer')} ${slot('button')}`],
        ['outline button', `${slot('card-footer')} ${slot('button')}:nth-of-type(2)`],
      ] as const
    ).map(([name, selector]) => ({
      name,
      example: { remixcn: 'CardDemo' },
      selector,
      states: ['rest' as const],
      measuredOnly: true,
    })),
    {
      name: 'Size',
      example: { shadcn: 'size', remixcn: 'CardSmall' },
      selector: slot('card'),
      states: ['rest'],
    },
  ],
  marker: [
    {
      name: 'Shimmer',
      example: { shadcn: 'shimmer', remixcn: 'MarkerShimmer' },
      selector: slot('marker-content'),
      states: ['rest'],
    },
  ],
}

type Bytes = [number, number, number]
interface Reading {
  colors: Record<string, string>
  /** What the text, the border and the focus outline paint, and what lies behind each. */
  painted: Record<'text' | 'fill' | 'border' | 'outline' | 'sweep' | 'surface', Bytes | null>
}

/** Runs in the page: a part's colors as sRGB, and what they paint over the surfaces behind them. */
function read(element: Element): Reading {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let data = () => [...context.getImageData(0, 0, 1, 1).data] as [number, number, number, number]
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = data()
    // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
    if (a === 255) return `rgb(${r}, ${g}, ${b})`
    if (a === 0) return 'transparent'
    let over = (surface: string) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = surface
      context.fillRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      return data()
    }
    let [black, white] = [over('#000'), over('#fff')]
    let alpha = 1 - (white[1] - black[1]) / 255
    let own = black.slice(0, 3).map((byte) => Math.min(255, Math.round(byte / alpha)))
    return `rgb(${own.join(', ')}) at ${Math.round(alpha * 100)}%`
  }
  let layersOf = (start: Element | null) => {
    let layers: string[] = []
    for (let node = start; node; node = node.parentElement) {
      let background = getComputedStyle(node).backgroundColor
      layers.unshift(background)
      if (/^rgb\(|^#/.test(rgb(background)) && !rgb(background).includes('at')) break
    }
    return layers
  }
  let paint = (layers: string[]) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = '#fff'
    context.fillRect(0, 0, 1, 1)
    for (let layer of layers) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return data().slice(0, 3) as [number, number, number]
  }
  let style = getComputedStyle(element)
  let placeholder =
    element instanceof HTMLInputElement && element.placeholder && !element.value
      ? getComputedStyle(element, '::placeholder').color
      : null
  let bordered = style.borderTopStyle !== 'none' && style.borderTopWidth !== '0px'
  let outlined = style.outlineStyle !== 'none' && style.outlineWidth !== '0px'
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .filter((layer) => {
      let color = layer.match(/(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/)?.[0]
      return color && rgb(color) !== 'transparent'
    })
    .map((layer) => layer.trim().replace(/(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/, (color) => rgb(color)))
    .join(', ')
  let behind = layersOf(element.parentElement)
  let own = [...behind, style.backgroundColor]
  let text = placeholder ?? style.color
  // A shimmer's gradient runs from the text's color through a mix to its highlight, and back.
  let sweep = style.backgroundImage.match(/(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/g)?.slice(0, 3)
  return {
    colors: {
      border: bordered ? rgb(style.borderTopColor) : 'none',
      fill: rgb(style.backgroundColor),
      text: rgb(text),
      shadow: shadow || 'none',
      outline: outlined ? `${style.outlineWidth} ${rgb(style.outlineColor)}` : 'none',
      sweep: sweep?.map(rgb).join(' → ') ?? 'none',
    },
    painted: {
      text: paint([...own, text]),
      fill: paint(own),
      border: bordered ? paint([...own, style.borderTopColor]) : null,
      outline: outlined ? paint([...behind, style.outlineColor]) : null,
      sweep: sweep ? paint([...own, sweep[2]!]) : null,
      surface: paint(behind),
    },
  }
}

const ratio = (color: Bytes | null, surface: Bytes | null) => {
  if (!color || !surface) return null
  let rgba = ([r, g, b]: Bytes) => ({ r: r / 255, g: g / 255, b: b / 255, alpha: 1 })
  return Math.round(contrastRatio(rgba(color), rgba(surface)) * 100) / 100
}

/** Waits until every finite transition and animation ended, so no color reads mid-way. */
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

const remixcnPreview = (name: string): Locate => ({
  selector:
    name === 'lead' ? '[data-docs-lead] [data-docs-preview]' : `[data-docs-example="${name}"] [data-docs-preview]`,
})

type Shots = Record<string, Buffer>
interface SideResult {
  build: string | null
  readings: Record<string, Reading>
  shots: Shots
}

async function readComponent(
  browser: Browser,
  side: Side,
  component: string,
  combination: { theme: Theme; viewport: (typeof viewports)[number]; mode: Mode },
): Promise<SideResult> {
  let { theme, viewport, mode } = combination
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 4,
    colorScheme: theme,
    contrast: mode === 'more' ? 'more' : 'no-preference',
    forcedColors: mode === 'forced' ? 'active' : 'none',
    // The shimmer stands still for reduced motion.
    reducedMotion: component === 'marker' ? 'no-preference' : 'reduce',
  })
  try {
    let page = await context.newPage()
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
    if (!response?.ok()) throw new Error(`${side} ${component}: ${response?.status()}`)
    let build = side === 'shadcn' ? ((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? null) : null
    await page.evaluate(() => document.fonts.ready)
    if (side === 'shadcn') await page.locator('.preview').first().waitFor()
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await page.waitForTimeout(500)

    let readings: SideResult['readings'] = {}
    let shots: Shots = {}
    for (let [index, part] of components[component]!.entries()) {
      let attribute = `data-colors-${index}`
      let locate: Locate =
        side === 'shadcn'
          ? { selector: '.preview', heading: part.example.shadcn }
          : remixcnPreview(part.example.remixcn)
      let selector =
        typeof part.selector === 'string' ? part.selector : part.selector[side === 'shadcn' ? side : 'remixcn']
      if ((await locatePreview(page, locate, attribute, selector)) !== 'found') continue
      let target = page
        .locator(`[${attribute}] :is(${selector})`)
        .filter({ visible: true })
        .nth(part.nth ?? 0)
      if ((await target.count()) === 0) continue
      await target.evaluate((element) => element.scrollIntoView({ block: 'center' }))

      for (let state of part.states) {
        await page.mouse.move(2, 2)
        await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
        if (state === 'hover') await target.hover({ force: true })
        if (state.startsWith('checked') && !(await isChecked(target))) {
          await target.click()
          await page.mouse.move(2, 2)
          if (state === 'checked') await target.evaluate((element: HTMLElement) => element.blur())
        }
        if (state.endsWith('focus')) {
          // A key press first, so the focus counts as the keyboard's.
          await page.keyboard.press('Shift')
          await target.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
          if (!(await target.evaluate((element) => element.matches(':focus-visible'))))
            throw new Error(`${side} ${component} ${part.name}: no keyboard focus`)
        }
        if (state.startsWith('open')) {
          await target.click()
          await page.locator(`${part.list!.list}`).filter({ visible: true }).waitFor()
          let other = page.locator(part.list!['other option']!).filter({ visible: true }).nth(1)
          if (state !== 'open') await other.hover()
          if (state === 'open, left') await page.mouse.move(2, 2)
        }
        if (component === 'marker') {
          // Both sweeps take two seconds, so this is the middle of each.
          await target.evaluate((element) => {
            for (let animation of element.getAnimations()) {
              animation.pause()
              animation.currentTime = 1000
            }
          })
        }
        await settle(page)
        let name = `${part.name}, ${state}`
        readings[name] = await target.evaluate(read)
        let list = state.startsWith('open') ? page.locator(part.list!.list!).filter({ visible: true }) : null
        for (let [label, selector] of list ? Object.entries(part.list!) : []) {
          let inner = page.locator(selector).filter({ visible: true }).first()
          if ((await inner.count()) > 0) readings[`${name}: ${label}`] = await inner.evaluate(read)
        }
        if (!part.measuredOnly && mode === 'default') {
          let box = (await target.boundingBox())!
          let pad = 8
          let whole = component === 'card' || list !== null
          if (list) box = (await list.boundingBox())!
          shots[name] = await page.screenshot({
            clip: {
              x: Math.max(0, box.x - pad),
              y: Math.max(0, box.y - pad),
              width: Math.min(box.width, whole ? 400 : 130) + pad * 2,
              height: Math.min(box.height, whole ? 460 : 60) + pad * 2,
            },
          })
        }
        if (state.startsWith('open')) {
          await page.keyboard.press('Escape')
          await list!.waitFor({ state: 'detached' }).catch(() => list!.waitFor({ state: 'hidden' }))
        }
      }
    }
    return { build, readings, shots }
  } finally {
    await context.close()
  }
}

const isChecked = (target: ReturnType<Page['locator']>) =>
  target.evaluate((element) =>
    element instanceof HTMLInputElement ? element.checked : element.getAttribute('aria-checked') === 'true',
  )

/** Draws every part and state as a row, with the three sides beside each other at one scale. */
async function writePicture(
  browser: Browser,
  file: string,
  caption: string,
  shots: Record<Side, Shots>,
  scale: number,
) {
  let rows = [...new Set(sides.flatMap((side) => Object.keys(shots[side])))]
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let data = await page.evaluate(
    async ({ caption, titles, rows, scale }) => {
      let loaded = await Promise.all(
        rows.map(async ({ name, sources }) => ({
          name,
          images: await Promise.all(
            sources.map(async (source) => {
              if (!source) return null
              let image = new Image()
              image.src = source
              await image.decode()
              return image
            }),
          ),
        })),
      )
      let gap = 16
      let label = 150
      let widths = titles.map((_, column) =>
        Math.max(160, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(40, ...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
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
          else context.fillText('Not on the page', left, top + 24)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption,
      scale,
      titles: sides.map((side) => titles[side]),
      rows: rows.map((name) => ({
        name,
        sources: sides.map((side) =>
          shots[side][name] ? `data:image/png;base64,${shots[side][name].toString('base64')}` : null,
        ),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
}

const browser = await chromium.launch()
const builds = new Set<string>()
type Row = Partial<Record<Side | 'more' | 'forced', Reading>>
const record: Record<string, Record<string, Row>> = {}

const jobs = Object.keys(components).flatMap((component) =>
  viewports.flatMap((viewport) => themes.map((theme) => ({ component, viewport, theme }))),
)
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    let { component, viewport, theme } = job
    let key = `${component} ${viewport.name} ${theme}`
    let results = {} as Record<Side, SideResult>
    let row: Record<string, Row> = {}
    let keep = (name: Side | 'more' | 'forced', { readings }: SideResult) => {
      for (let [part, reading] of Object.entries(readings)) (row[part] ??= {})[name] = reading
    }
    await Promise.all([
      ...sides.map(async (side) => {
        results[side] = await readComponent(browser, side, component, { theme, viewport, mode: 'default' })
        if (results[side].build) builds.add(results[side].build)
      }),
      ...(['more', 'forced'] as const).map(async (mode) =>
        keep(mode, await readComponent(browser, 'after', component, { theme, viewport, mode })),
      ),
    ])
    for (let side of sides) keep(side, results[side])
    record[key] = row
    let shots = Object.fromEntries(sides.map((side) => [side, results[side].shots])) as Record<Side, Shots>
    await writePicture(
      browser,
      `${component}-${viewport.name}-${theme}.webp`,
      `${component}, ${viewport.width}×${viewport.height}, ${theme}`,
      shots,
      component === 'card' ? 0.4 : 0.75,
    )
    console.log(`${key}: ${Object.keys(row).length} readings`)
  }
}
await Promise.all([work(), work(), work()])
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const order = Object.keys(components).flatMap((component) =>
  viewports.flatMap((viewport) => themes.map((theme) => `${component} ${viewport.name} ${theme}`)),
)
const properties = ['border', 'fill', 'text', 'shadow', 'outline', 'sweep'] as const
writeFileSync(
  join(out, 'colors.json'),
  `${JSON.stringify(
    {
      captured,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((key) => [key, record[key]])),
    },
    null,
    1,
  )}\n`,
)

const cell = (value: string | undefined) => value ?? 'not on the page'
const comparison = order.flatMap((key) =>
  Object.entries(record[key]!).flatMap(([part, row]) =>
    properties
      .filter((property) => {
        let [shadcn, before, after] = sides.map((side) => row[side]?.colors[property])
        return shadcn !== after || before !== after
      })
      .map((property) => {
        let [shadcn, before, after] = sides.map((side) => cell(row[side]?.colors[property]))
        return { key, part, property, shadcn, before, after, same: shadcn === after }
      }),
  ),
)
const table = (rows: typeof comparison) => [
  '| Where | Part and state | Color | shadcn | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows.map(
    ({ key, part, property, shadcn, before, after }) =>
      `| ${key} | ${part} | ${property} | ${shadcn} | ${before} | ${after} |`,
  ),
]
const ratios = order
  .filter((key) => key.includes('desktop'))
  .flatMap((key) =>
    Object.entries(record[key]!).map(([part, row]) => {
      let of = (reading: Reading | undefined) => {
        if (!reading) return ['–', '–', '–', '–']
        let { text, fill, border, outline, sweep, surface } = reading.painted
        return [ratio(text, fill), ratio(border, surface), ratio(outline, surface), ratio(sweep, fill)].map(
          (value) => value ?? '–',
        )
      }
      return `| ${key.replace(' desktop', '')} | ${part} | ${of(row.after).join(' | ')} | ${of(row.more).join(' | ')} |`
    }),
  )
const forced = order
  .filter((key) => key.includes('desktop light'))
  .flatMap((key) =>
    Object.entries(record[key]!).map(([part, row]) => {
      let colors = row.forced?.colors
      return `| ${key.replace(' desktop light', '')} | ${part} | ${properties.map((property) => cell(colors?.[property])).join(' | ')} |`
    }),
  )
writeFileSync(
  join(out, 'summary.md'),
  [
    "# shadcn's colors, before and after #1481",
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...table(comparison.filter(({ same }) => same)),
    '',
    '## Still different from shadcn',
    '',
    ...table(comparison.filter(({ same }) => !same)),
    '',
    '## Contrast ratios after',
    '',
    'Text against its own fill, the border and the focus outline against the surface around the part, and the shimmer at its brightest against the fill. The first four are the default colors, the last four what a reader gets who asks for more contrast. Measured at 1280×800; the colors are the same at both widths.',
    '',
    '| Where | Part and state | Text | Border | Outline | Sweep | Text, more | Border, more | Outline, more | Sweep, more |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...ratios,
    '',
    '## Forced colors after',
    '',
    '| Component | Part and state | Border | Fill | Text | Shadow | Outline | Sweep |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...forced,
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
