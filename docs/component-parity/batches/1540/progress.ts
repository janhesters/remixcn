// Compares Progress's Controlled example on shadcn's docs page, which draws
// Nova, with two RemixCN builds, the one before Slider's repair in #1501 and
// the one after it, in headless Chromium. It tabs through the example's
// controls, uses each one's keys, presses and drags with the mouse and with
// real touches, reads the bar after each step, and pictures the states side by
// side. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1540/progress.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes progress.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
  mobile: { width: 390, height: 844, touch: true },
}
type Size = keyof typeof viewports
const scale = 2

type Table = Record<string, Partial<Record<Side, string>>>
const looks: Record<string, Table> = {}
const steps: Record<string, Table> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()
const note = (tables: Record<string, Table>, table: string, row: string, side: Side, value: string) =>
  void (((tables[table] ??= {})[row] ??= {})[side] = value)

/** Opens the page with the example in the middle of the window. */
async function visit(side: Side, size: Size, theme: Theme, options: BrowserContextOptions = {}) {
  let { width, height, touch } = viewports[size]
  let context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: touch,
    ...options,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? '/docs/components/base/progress' : '/docs/components/progress/'
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(side === 'shadcn' ? 2500 : 700)
  await show(page)
  return { page, close: () => context.close() }
}

const slider = (page: Page) => page.locator('[data-slot="slider"]').first()
const example = (page: Page) => slider(page).locator('..')
const inputs = (page: Page) => slider(page).locator('input[type=range]')
const show = (page: Page) => example(page).evaluate((element) => element.scrollIntoView({ block: 'center' }))

/** The bar's value and fill, and each control's value, once the fill has stopped moving. */
async function read(page: Page) {
  await page.waitForTimeout(220)
  return example(page).evaluate((element) => {
    let bar = element.querySelector('[role="progressbar"]')!
    let fill = bar.querySelector('[data-slot="progress-indicator"]')!
    let share = (100 * fill.getBoundingClientRect().width) / bar.getBoundingClientRect().width
    let sliders = Array.from(element.querySelectorAll<HTMLInputElement>('input[type=range]'), (input) => input.value)
    return `bar ${bar.getAttribute('aria-valuenow')}, filled ${Math.round(share)}%, slider ${sliders.join(' and ')}`
  })
}

/** Puts the value back on 50 with the keys. */
async function reset(page: Page) {
  await inputs(page).first().focus()
  for (let key of ['Home', ...Array<string>(5).fill('PageUp')]) await page.keyboard.press(key)
  await inputs(page).first().blur()
  let now = await read(page)
  if (!now.startsWith('bar 50, filled 50%')) throw new Error(`The example reads ${now} instead of 50`)
}

/** The track's box and the middle of the last thumb, which a pointer reaches first. */
const places = (page: Page) =>
  slider(page).evaluate((element) => {
    let track = element.querySelector('[data-slot="slider-track"]')!.getBoundingClientRect()
    let value = Number(element.querySelector<HTMLInputElement>('input[type=range]')!.value)
    let y = track.y + track.height / 2
    return { left: track.x, width: track.width, y, thumb: track.x + 6 + (value / 100) * (track.width - 12) }
  })

/** Which controls Tab stops at, what each is called, and what its keys do to the bar. */
async function readKeys(side: Side) {
  let { page, close } = await visit(side, 'desktop', 'light')
  try {
    note(steps, 'Names', 'Accessibility tree', side, (await example(page).ariaSnapshot()).replace(/\s*\n\s*/g, ' '))
    // Tab starts at the example itself, which isn't a stop.
    await example(page).evaluate((element: HTMLElement) => {
      element.tabIndex = -1
      element.focus()
    })
    let stops: string[] = []
    while (stops.length < 5) {
      await page.keyboard.press('Tab')
      let stop = await example(page).evaluate((element) => {
        let active = document.activeElement
        if (!active || !element.contains(active)) return
        return Array.from(element.querySelectorAll('input[type=range]')).indexOf(active) + 1
      })
      if (stop === undefined) break
      stops.push(`control ${stop}`)
    }
    note(steps, 'Keyboard', 'Tab stops', side, stops.join(', '))
    for (let index of [0, 1]) {
      let input = inputs(page).nth(index)
      for (let key of ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']) {
        let row = `Control ${index + 1}, ${key} from 50`
        if (index >= (await inputs(page).count())) {
          note(steps, 'Keyboard', row, side, 'no second control')
          continue
        }
        await reset(page)
        await input.focus()
        await page.keyboard.press(key)
        note(steps, 'Keyboard', row, side, await read(page))
      }
    }
  } finally {
    await close()
  }
}

async function readMouse(side: Side) {
  let { page, close } = await visit(side, 'desktop', 'light')
  try {
    for (let [name, share] of [
      ['A press at a quarter of the track', 0.25],
      ['A press at 90% of the track', 0.9],
    ] as const) {
      await reset(page)
      let { left, width, y } = await places(page)
      await page.mouse.click(left + width * share, y)
      note(steps, 'Mouse', `${name}, from 50`, side, await read(page))
    }
    for (let [name, off, by] of [
      ['A drag from the thumb, 93px right', 0, 93],
      ['A drag from the thumb, 93px left', 0, -93],
      ['A drag from 11px beside its middle, 93px right', 11, 93],
    ] as const) {
      await reset(page)
      let { thumb, y } = await places(page)
      await page.mouse.move(thumb + off, y)
      await page.mouse.down()
      await page.mouse.move(thumb + off + by, y, { steps: 8 })
      let during = await read(page)
      await page.mouse.up()
      note(steps, 'Mouse', `${name}, from 50`, side, during)
    }
  } finally {
    await close()
  }
}

async function readTouch(side: Side) {
  let { page, close } = await visit(side, 'mobile', 'light')
  try {
    await reset(page)
    let start = await places(page)
    await page.touchscreen.tap(start.left + start.width * 0.9, start.y)
    note(steps, 'Touch', 'A tap at 90% of the track, from 50', side, await read(page))
    let session = await page.context().newCDPSession(page)
    let send = (type: 'touchStart' | 'touchMove' | 'touchEnd', point?: { x: number; y: number }) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: point ? [point] : [] })
    // Each drag covers the same 25% of the thumb's way, since the previews leave tracks of other widths.
    for (let [name, slope] of [
      ['level', 0],
      ['at 30°', Math.tan(Math.PI / 6)],
      ['at 60°', Math.tan(Math.PI / 3)],
      ['straight up', undefined],
    ] as const) {
      await reset(page)
      await show(page)
      await page.waitForTimeout(100)
      let { thumb, width, y } = await places(page)
      let from = await page.evaluate(() => scrollY)
      let right = slope === undefined ? 0 : (width - 12) / 4
      let up = slope === undefined ? 90 : right * slope
      await send('touchStart', { x: thumb, y })
      for (let step = 1; step <= 8; step++) {
        await send('touchMove', { x: thumb + (right * step) / 8, y: y - (up * step) / 8 })
        await page.waitForTimeout(16)
      }
      await send('touchEnd')
      let now = await read(page)
      let scrolls = (await page.evaluate(() => scrollY)) === from ? 'the page stays' : 'the page scrolls'
      let way = slope === undefined ? '90px' : 'a quarter of the way right'
      note(steps, 'Touch', `A drag from the thumb, ${way}, ${name}, from 50`, side, `${now}, ${scrolls}`)
    }
  } finally {
    await close()
  }
}

/** The server's HTML with scripting off. */
async function readStatic(side: Side) {
  let { page, close } = await visit(side, 'desktop', 'light', { javaScriptEnabled: false })
  try {
    let snapshot = (await example(page).ariaSnapshot()).replace(/\s*\n\s*/g, ' ')
    note(steps, 'Names', 'Accessibility tree without JavaScript', side, snapshot)
  } finally {
    await close()
  }
}

/** Reads the sizes and colors of the example's parts. */
const measure = (page: Page) =>
  example(page).evaluate((element) => {
    let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      canvas.clearRect(0, 0, 1, 1)
      canvas.fillStyle = color
      canvas.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
      return alpha === 0 ? 'none' : `rgb(${red}, ${green}, ${blue})`
    }
    let round = (value: number) => Math.round(value * 10) / 10
    let part = (slot: string) => element.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!
    let bar = element.querySelector<HTMLElement>('[data-slot="progress-track"], [data-slot="progress"]')!
    // shadcn's track is an element inside its bar. RemixCN's bar is its own track.
    let track = element.querySelector<HTMLElement>('[data-slot="progress-track"]') ?? bar
    let parts = {
      "bar's track": track,
      "bar's fill": part('progress-indicator'),
      "slider's track": part('slider-track'),
      "slider's range": part('slider-range'),
    }
    let found: Record<string, string> = {}
    for (let [name, each] of Object.entries(parts)) {
      let [box, style] = [each.getBoundingClientRect(), getComputedStyle(each)]
      found[`${name}, size`] = `${round(box.width)} × ${round(box.height)}px`
      found[`${name}, color`] = paint(style.backgroundColor)
      found[`${name}, border`] =
        style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${paint(style.borderTopColor)}`
      if (name.endsWith('track'))
        found[`${name}, corners`] = Number.parseFloat(style.borderTopLeftRadius) > 1000 ? 'full' : 'other'
    }
    let move = getComputedStyle(part('progress-indicator'))
    let sliderTrack = part('slider-track').getBoundingClientRect()
    found["from the bar's track to the slider's"] = `${round(sliderTrack.y - track.getBoundingClientRect().bottom)}px`
    found["bar's fill, motion"] = move.transitionDuration.split(',')[0]!
    let hit = document.elementFromPoint(sliderTrack.x + sliderTrack.width * 0.9, sliderTrack.y + 2)!
    found["cursor on the slider's track"] = getComputedStyle(hit).cursor.replace('auto', 'default')
    return found
  })

/** Reads the colors of a picture, down the middle column of its pixels. */
async function column(page: Page, picture: Buffer) {
  return page.evaluate(
    async (source) => {
      let image = new Image()
      image.src = source
      await image.decode()
      let canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      let data = context.getImageData(Math.floor(image.width / 2), 0, 1, image.height).data
      return Array.from(
        { length: image.height },
        (_, y) => `rgb(${Array.from(data.slice(y * 4, y * 4 + 3)).join(', ')})`,
      )
    },
    `data:image/png;base64,${picture.toString('base64')}`,
  )
}

/** What's painted across the track at the thumb, from the outside to its middle, since a native thumb has no element. */
async function paintedThumb(page: Page) {
  let { thumb, y } = await places(page)
  let clip = { x: Math.round(thumb) - 2, y: Math.round(y) - 14, width: 4, height: 28 }
  let runs: { color: string; pixels: number }[] = []
  for (let color of await column(page, await page.screenshot({ clip, animations: 'disabled' }))) {
    let last = runs.at(-1)
    if (last?.color === color) last.pixels++
    else runs.push({ color, pixels: 1 })
  }
  // The first run is the surface, and the second half mirrors the first.
  return runs
    .slice(1, Math.ceil(runs.length / 2))
    .map(({ color, pixels }) => `${pixels / scale}px ${color}`)
    .join(' / ')
}

async function readLooks(side: Side, size: Size, theme: Theme) {
  let { page, close } = await visit(side, size, theme)
  let at = `${size} ${theme}`
  let { width, height, touch } = viewports[size]
  try {
    for (let [part, value] of Object.entries(await measure(page))) note(looks, at, part, side, value)
    let pictures: Buffer[] = []
    let picture = async (state?: string) => {
      if (state) note(looks, at, `thumb ${state}, from its edge to its middle`, side, await paintedThumb(page))
      let { left, width: track, y } = await places(page)
      let wide = Math.min(420, width)
      let x = Math.min(Math.max(0, Math.round(left + track / 2 - wide / 2)), width - wide)
      pictures.push(await page.screenshot({ clip: { x, y: Math.round(y) - 40, width: wide, height: 60 } }))
    }
    await picture('at rest')
    await page.keyboard.press('Shift')
    await inputs(page).last().focus()
    await page.waitForTimeout(250)
    await picture('focused')
    await inputs(page).last().blur()
    let { left, width: track, thumb, y } = await places(page)
    if (touch) await page.touchscreen.tap(left + track * 0.9, y)
    else {
      await page.mouse.move(thumb, y)
      await page.waitForTimeout(250)
      await picture('under the mouse')
      await page.mouse.click(left + track * 0.9, y)
      await page.mouse.move(1, height - 1)
    }
    await inputs(page).last().blur()
    await page.waitForTimeout(250)
    await picture()
    ;(shots[at] ??= {})[side] = await draw(
      pictures.map((picture) => ({ picture })),
      'down',
    )
  } finally {
    await close()
  }
}

/** The same parts for readers who ask for more contrast, forced colors or less motion. */
async function readPreference(side: Side, name: string, options: BrowserContextOptions) {
  let { page, close } = await visit(side, 'desktop', 'light', options)
  try {
    let found = await measure(page)
    for (let part of [
      "bar's track, color",
      "bar's track, border",
      "bar's fill, color",
      "slider's track, border",
      "slider's range, color",
      "bar's fill, motion",
    ])
      note(looks, name, part, side, found[part]!)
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
        return canvas.toDataURL(across ? 'image/webp' : 'image/png', 0.9)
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
const jobs = sides.flatMap((side) => [
  () => readKeys(side),
  () => readMouse(side),
  () => readTouch(side),
  () => readStatic(side),
  ...(Object.keys(viewports) as Size[]).flatMap((size) => themes.map((theme) => () => readLooks(side, size, theme))),
  () => readPreference(side, 'more contrast', { contrast: 'more' }),
  () => readPreference(side, 'forced colors', { forcedColors: 'active' }),
  () => readPreference(side, 'reduced motion', { reducedMotion: 'reduce' }),
])
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(
  Object.entries(shots).map(async ([at, row]) => {
    let states = at.startsWith('desktop')
      ? 'at rest, focused, the mouse on the thumb, after a press at 90%'
      : 'at rest, focused, after a tap at 90%'
    let items = sides.map((side) => ({ title: titles[side], picture: row[side]! }))
    let picture = await draw(items, 'across', `Progress, Controlled, ${at}: ${states}`)
    writeFileSync(join(out, 'pairs', `${at.replace(' ', '-')}.webp`), picture)
  }),
)
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref']!, after: values['after-ref']! }
const reference = `${values.shadcn}/docs/components/base/progress`
/** The tables in one order, whichever page answered first. */
const pick = (tables: Record<string, Table>, names: string[]) =>
  Object.fromEntries(
    names.map((name) => [
      name,
      Object.fromEntries(
        Object.entries(tables[name]!).map(([row, cells]) => [
          row,
          Object.fromEntries(sides.map((side) => [side, cells[side]])),
        ]),
      ),
    ]),
  )
const allSteps = pick(steps, ['Names', 'Keyboard', 'Mouse', 'Touch'])
const allLooks = pick(looks, [
  'desktop light',
  'desktop dark',
  'mobile light',
  'mobile dark',
  'more contrast',
  'forced colors',
  'reduced motion',
])
writeFileSync(
  join(out, 'progress.json'),
  `${JSON.stringify({ captured, reference, builds: refs, steps: allSteps, looks: allLooks }, null, 1)}\n`,
)
const tables = (all: Record<string, Table>) =>
  Object.entries(all).flatMap(([name, table]) => [
    `## ${name[0]!.toUpperCase()}${name.slice(1)}`,
    '',
    `| Part or step | ${sides.map((side) => titles[side]).join(' | ')} |`,
    '| --- | --- | --- | --- |',
    ...Object.entries(table).map(([row, cells]) => `| ${row} | ${sides.map((side) => cells[side]).join(' | ')} |`),
    '',
  ])
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Progress's Controlled example beside shadcn's Nova",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    'Each step starts at 50 and reads the bar once its fill has stopped.',
    '',
    ...tables(allSteps),
    ...tables(allLooks),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
