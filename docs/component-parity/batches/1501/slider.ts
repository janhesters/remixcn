// Compares Slider on shadcn's docs page, which draws Nova, with two RemixCN
// builds, the one before #1501 and the one after it, in headless Chromium. It
// reads sizes, colors and cursors, and the thumb from its painted pixels,
// since RemixCN draws a native thumb that no computed style describes. It
// presses around the thumb with the mouse, drags it with real touches at
// several angles, and uses the keys. It pictures the states side by side. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1501/slider.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes slider.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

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
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const [desktop, mobile] = viewports
const scale = 2
// The sliders of both pages, in their order.
const examples = { lead: 0, range: 1, multiple: 2, vertical: 3, controlled: 5, disabled: 6, rtl: 7 }

type Table = Record<string, Partial<Record<Side, string>>>
const looks: Record<string, Table> = {}
const steps: Record<string, Table> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()
const note = (tables: Record<string, Table>, table: string, row: string, side: Side, value: string) =>
  void (((tables[table] ??= {})[row] ??= {})[side] = value)

async function visit(side: Side, viewport: Viewport, theme: Theme, name = 'slider') {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(side === 'shadcn' ? 2500 : 500)
  return { page, close: () => context.close() }
}

const slider = (page: Page, index: number) => page.locator('[data-slot="slider"]').nth(index)
const center = (root: Locator) => root.evaluate((element) => element.scrollIntoView({ block: 'center' }))
const inputValues = (root: Locator) =>
  root.locator('input[type=range]').evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value))
const shown = async (root: Locator) => (await inputValues(root)).join(', ')

/** The middle of a thumb: its own box, or where a native thumb sits in its input. */
const middle = (root: Locator, index = 0) =>
  root.evaluate((element, index) => {
    let thumb = element.querySelectorAll<HTMLElement>('[data-slot="slider-thumb"]')[index]!
    let box = thumb.getBoundingClientRect()
    if (!(thumb instanceof HTMLInputElement)) return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
    let at = (Number(thumb.value) - Number(thumb.min)) / (Number(thumb.max) - Number(thumb.min))
    if (getComputedStyle(thumb).direction === 'rtl') at = 1 - at
    return { x: box.x + 6 + at * (box.width - 12), y: box.y + box.height / 2 }
  }, index)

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

/** What's painted across the track at a thumb: each color from the page's surface to the thumb's middle, with its width. */
async function paintedThumb(page: Page, root: Locator) {
  let { x, y } = await middle(root)
  let clip = { x: Math.round(x) - 2, y: Math.round(y) - 14, width: 4, height: 28 }
  let colors = await column(page, await page.screenshot({ clip, animations: 'disabled' }))
  let runs: { color: string; pixels: number }[] = []
  for (let color of colors) {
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

/** Reads and pictures every state at one size and theme. */
async function readLooks(side: Side, viewport: Viewport, theme: Theme) {
  let { page, close } = await visit(side, viewport, theme)
  let at = `${viewport.name} ${theme}`
  try {
    let pictures: Buffer[] = []
    let picture = async (root: Locator, height: number) => {
      let box = (await root.boundingBox())!
      let width = Math.min(360, viewport.width)
      let x = Math.min(Math.max(0, Math.round(box.x + box.width / 2 - width / 2)), viewport.width - width)
      let y = Math.round(box.y + box.height / 2 - height / 2)
      pictures.push(await page.screenshot({ clip: { x, y, width, height } }))
    }
    let still = () => page.mouse.move(1, viewport.height - 1)
    for (let [name, index] of Object.entries(examples)) {
      let root = slider(page, index)
      await center(root)
      let read = await root.evaluate((element) => {
        let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
        let paint = (color: string) => {
          canvas.clearRect(0, 0, 1, 1)
          canvas.fillStyle = color
          canvas.fillRect(0, 0, 1, 1)
          return `rgb(${[...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ')})`
        }
        let part = (slot: string) => element.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!
        let size = (part: Element) => {
          let box = part.getBoundingClientRect()
          return `${Math.round(box.width * 10) / 10} × ${Math.round(box.height * 10) / 10}px`
        }
        let [track, range] = [part('slider-track'), part('slider-range')]
        let round = Number.parseFloat(getComputedStyle(track).borderTopLeftRadius) > 1000
        let opacity = 1
        for (let box: Element | null = track; box && box !== element.parentElement; box = box.parentElement)
          opacity *= Number(getComputedStyle(box).opacity)
        let box = element.getBoundingClientRect()
        let hit = document.elementFromPoint(box.x + box.width * 0.9, box.y + box.height / 2)!
        return {
          'root, layout size': size(element),
          'track, size': size(track),
          'track, color': paint(getComputedStyle(track).backgroundColor),
          'track, corners': round ? 'full' : getComputedStyle(track).borderTopLeftRadius,
          'range, size': size(range),
          'range, color': paint(getComputedStyle(range).backgroundColor),
          opacity: String(opacity),
          cursor: getComputedStyle(hit).cursor.replace('auto', 'default'),
        }
      })
      for (let [property, value] of Object.entries(read)) note(looks, at, `${name}: ${property}`, side, value)
      if (name !== 'vertical' && name !== 'disabled')
        note(looks, at, `${name}: thumb, from its edge to its middle`, side, await paintedThumb(page, root))
      await picture(root, name === 'vertical' ? 200 : name === 'controlled' ? 96 : 48)
    }
    // The lead with keyboard focus, then under the mouse on its middle and at the edge of its area.
    let lead = slider(page, 0)
    await center(lead)
    await page.keyboard.press('Shift')
    await lead.locator('input[type=range]').first().focus()
    await page.waitForTimeout(300)
    note(looks, at, 'lead focused: thumb, from its edge to its middle', side, await paintedThumb(page, lead))
    await picture(lead, 48)
    await lead.locator('input[type=range]').first().blur()
    if (!viewport.touch) {
      for (let [name, offset] of [
        ['on its middle', 0],
        ['11px off its middle', 11],
      ] as const) {
        let { x, y } = await middle(lead)
        await page.mouse.move(x + offset, y + offset, { steps: 2 })
        await page.waitForTimeout(300)
        note(looks, at, `lead, mouse ${name}: thumb, from its edge to its middle`, side, await paintedThumb(page, lead))
        await picture(lead, 48)
        await still()
      }
    }
    ;(shots[at] ??= {})[side] = await stack(pictures)
  } finally {
    await close()
  }
}

/** Puts a 0 to 100 slider back on 75 with the keys. */
async function reset(page: Page, root: Locator) {
  await root.locator('input[type=range]').first().focus()
  for (let key of ['End', 'PageDown', 'PageDown', ...Array<string>(5).fill('ArrowLeft')]) await page.keyboard.press(key)
  if ((await shown(root)) !== '75') throw new Error(`The lead reads ${await shown(root)} instead of 75`)
}

/** How far from the thumb's middle a press still takes it, and what a press and a drag there do. */
async function readMouse(side: Side) {
  let { page, close } = await visit(side, desktop, 'light')
  try {
    let root = slider(page, 0)
    await center(root)
    // A press that takes the thumb keeps 75, and a drag of 30px then moves it to 65.
    let probe = async (dx: number, dy: number) => {
      await reset(page, root)
      let { x, y } = await middle(root)
      await page.mouse.move(x + dx, y + dy)
      await page.mouse.down()
      await page.waitForTimeout(30)
      let pressed = await shown(root)
      await page.mouse.move(x + dx - 30, y + dy, { steps: 3 })
      await page.waitForTimeout(30)
      let dragged = await shown(root)
      await page.mouse.up()
      return { pressed, dragged, takes: pressed === '75' && dragged === '65' }
    }
    for (let [name, dx, dy] of [
      ['left', -1, 0],
      ['right', 1, 0],
      ['up', 0, -1],
      ['down', 0, 1],
      ['up and right', 1, -1],
      ['down and left', -1, 1],
    ] as const) {
      let last = 0
      for (let distance of [6, 10, 12, 13, 14, 15])
        if ((await probe(dx * distance, dy * distance)).takes) last = distance
      note(steps, 'Mouse', `The thumb is taken this far ${name} of its middle`, side, `${last}px`)
    }
    for (let [name, dx, dy] of [
      ['5px right of its middle', 5, 0],
      ['on the track, 40px right', 40, 0],
      ['8px above the track, 40px right', 40, -8],
    ] as const) {
      let { pressed, dragged } = await probe(dx, dy)
      note(steps, 'Mouse', `From 75, a press ${name}, then 30px left`, side, `${pressed}, then ${dragged}`)
    }

    let range = slider(page, examples.range)
    await center(range)
    let start = await middle(range)
    let box = (await range.boundingBox())!
    await page.mouse.move(start.x, start.y)
    await page.mouse.down()
    await page.mouse.move(box.x + 6 + 0.8 * (box.width - 12), start.y, { steps: 8 })
    await page.mouse.up()
    await page.waitForTimeout(50)
    note(steps, 'Range', 'From 25, 50, the lower thumb to 80', side, await shown(range))
    let lower = range.locator('input[type=range]').first()
    await lower.focus()
    let keys: string[] = []
    for (let key of ['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', 'Home', 'End']) {
      await page.keyboard.press(key)
      keys.push(await shown(range))
    }
    note(steps, 'Range', 'Then right, left, Page Down, Page Up, Home and End', side, keys.join(' / '))
    let vertical = slider(page, examples.vertical)
    await center(vertical)
    let was = await shown(vertical)
    let handle = await vertical.evaluate((element) => {
      let thumb = element.querySelector<HTMLElement>('[data-slot="slider-thumb"]')!
      let [box, root] = [thumb.getBoundingClientRect(), element.getBoundingClientRect()]
      if (!(thumb instanceof HTMLInputElement)) return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
      return { x: root.x + root.width / 2, y: root.bottom - 6 - (Number(thumb.value) / 100) * (root.height - 12) }
    })
    await page.mouse.move(handle.x + 10, handle.y + 10)
    await page.mouse.down()
    let pressed = await shown(vertical)
    await page.mouse.move(handle.x + 10, handle.y - 27, { steps: 4 })
    await page.waitForTimeout(30)
    note(steps, 'Vertical', '10px off its middle, then 37px up', side, `${was}, ${pressed}, ${await shown(vertical)}`)
    await page.mouse.up()
    let disabled = slider(page, examples.disabled)
    await center(disabled)
    let edge = (await disabled.boundingBox())!
    await page.mouse.click(edge.x + edge.width * 0.8, edge.y + edge.height / 2)
    note(steps, 'Disabled', 'A press at 80%', side, await shown(disabled))
  } finally {
    await close()
  }
}

/** The slider demos an owner controls: whether a press on the track moves them (row 62). */
async function readControlled(side: Side, name: 'slider' | 'progress') {
  let { page, close } = await visit(side, desktop, 'light', name)
  try {
    let root = slider(page, name === 'slider' ? examples.controlled : 0)
    await center(root)
    let was = await shown(root)
    let box = (await root.boundingBox())!
    await page.mouse.click(box.x + box.width * 0.9, box.y + box.height / 2)
    await page.waitForTimeout(100)
    let row = name === 'slider' ? 'Controlled, a press at 90%' : "Progress's Controlled, a press at 90%"
    note(steps, 'Controlled', row, side, `${was}, then ${await shown(root)}`)
  } finally {
    await close()
  }
}

const places = {
  'the thumb': [0, 0],
  "the edge of the thumb's area": [0, -11],
  'the track': [-60, 0],
  'the band 9px above the track': [-60, -9],
} as const
/** Drags with a real touch: how far the value follows, and how far the page scrolls. */
async function readTouch(side: Side, place: keyof typeof places) {
  let { page, close } = await visit(side, mobile, 'light')
  try {
    let root = slider(page, 0)
    let session = await page.context().newCDPSession(page)
    let send = (type: 'touchStart' | 'touchMove' | 'touchEnd', point?: { x: number; y: number }) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: point ? [point] : [] })
    let [dx, dy] = places[place]
    for (let degrees of [0, 15, 30, 45, 60, 90, 'steep, then level'] as const) {
      await reset(page, root)
      await center(root)
      await page.waitForTimeout(60)
      let { x, y } = await middle(root)
      let from = await page.evaluate(() => scrollY)
      await send('touchStart', { x: x + dx, y: y + dy })
      let turn = typeof degrees === 'number' ? (degrees * Math.PI) / 180 : 0
      let path =
        typeof degrees === 'number'
          ? [1, 2, 3, 4, 5, 6, 7, 8].map((step) => [-Math.cos(turn) * step * 10, -Math.sin(turn) * step * 10])
          : [2, 5, 9, 20, 40, 60, 80].map((left, step) => [-left, -Math.min(24, (step + 1) * 6)])
      for (let [left, up] of path) {
        await send('touchMove', { x: x + dx + left!, y: y + dy + up! })
        await page.waitForTimeout(16)
      }
      await send('touchEnd')
      await page.waitForTimeout(200)
      let scrolled = (await page.evaluate(() => scrollY)) !== from
      let name = typeof degrees === 'number' ? `${degrees}°` : degrees
      let read = `${await shown(root)}${scrolled ? ', page scrolls' : ''}`
      note(steps, 'Touch, 80px left at an angle from 75', `From ${place}, ${name}`, side, read)
    }
  } finally {
    await close()
  }
}

/** The other component pages with a slider: a touch that takes it 11px off its middle, then drags 80px at 60°. */
const pages = ['field', 'message-scroller', 'progress'] as const
async function readPage(side: Side, name: (typeof pages)[number]) {
  let { page, close } = await visit(side, mobile, 'light', name)
  try {
    let root = page.locator('[data-slot="slider"]:not([data-disabled])').filter({ visible: true }).first()
    if ((await root.count()) === 0) return note(steps, 'Other pages', name, side, 'no slider')
    await center(root)
    await page.waitForTimeout(100)
    let was = await shown(root)
    let { x, y } = await middle(root)
    let box = (await root.boundingBox())!
    // Toward the longer side of the track.
    let way = x > box.x + box.width / 2 ? -1 : 1
    let from = await page.evaluate(() => scrollY)
    let session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x + 11, y: y - 11 }] })
    await page.waitForTimeout(60)
    let pressed = await shown(root)
    for (let step = 1; step <= 8; step++) {
      let point = { x: x + 11 + way * step * 5, y: y - 11 - step * 8.66 }
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [point] })
      await page.waitForTimeout(16)
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await page.waitForTimeout(200)
    let scrolls = (await page.evaluate(() => scrollY)) !== from ? ', page scrolls' : ''
    note(steps, 'Other pages', name, side, `${was}, pressed ${pressed}, dragged ${await shown(root)}${scrolls}`)
  } finally {
    await close()
  }
}

/** Draws pictures below each other. */
function stack(pictures: Buffer[]) {
  return draw(
    pictures.map((picture) => ({ picture })),
    'down',
  )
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
  () => readMouse(side),
  ...(Object.keys(places) as (keyof typeof places)[]).map((place) => () => readTouch(side, place)),
  ...viewports.flatMap((viewport) => themes.map((theme) => () => readLooks(side, viewport, theme))),
  ...(['slider', 'progress'] as const).map((name) => () => readControlled(side, name)),
  ...pages.map((name) => () => readPage(side, name)),
])
// Eight pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const titles = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
await Promise.all(
  Object.entries(shots).map(async ([at, row]) => {
    let caption = `Slider, ${at}: every example, focused${at.startsWith('desktop') ? ', and the mouse on and beside the thumb' : ''}`
    let items = sides.map((side) => ({ title: titles[side], picture: row[side]! }))
    writeFileSync(join(out, 'pairs', `${at.replace(' ', '-')}.webp`), await draw(items, 'across', caption))
  }),
)
await browser.close()

const ordered = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(
    Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true })),
  )
const sorted = (tables: Record<string, Table>) =>
  Object.fromEntries(Object.entries(ordered(tables)).map(([name, table]) => [name, ordered(table)]))
const [allLooks, allSteps] = [sorted(looks), sorted(steps)]
const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'slider.json'),
  `${JSON.stringify({ captured, reference: `${values.shadcn}/docs/components/base/slider`, builds: refs, looks: allLooks, steps: allSteps }, null, 1)}\n`,
)

/** Whether two readings match, apart from color channels within 3 steps of each other, which rounding makes. */
function alike(left = '', right = '') {
  let numbers = (text: string) =>
    [...text.matchAll(/rgb\((\d+), (\d+), (\d+)\)/g)].flatMap((match) => match.slice(1, 4).map(Number))
  let shape = (text: string) => text.replace(/rgb\([^)]*\)/g, 'rgb')
  let [from, to] = [numbers(left), numbers(right)]
  return shape(left) === shape(right) && from.every((value, index) => Math.abs(value - to[index]!) <= 3)
}

/** The looks that read `same` or not on shadcn and after, with the sizes and themes that read alike on one line. */
function lookRows(same: boolean) {
  let joined = new Map<string, string[]>()
  for (let [at, table] of Object.entries(allLooks))
    for (let [part, row] of Object.entries(table)) {
      if (alike(row.shadcn, row.after) !== same) continue
      let id = [part, ...sides.map((side) => row[side])].join('|')
      joined.set(id, [...(joined.get(id) ?? []), at])
    }
  let total = Object.keys(allLooks).length
  return [...joined]
    .sort(([left], [right]) => left.localeCompare(right, 'en'))
    .map(([id, at]) => {
      let [part, ...read] = id.split('|')
      return `| ${part} | ${at.length === total ? 'all' : at.join(', ')} | ${read.join(' | ')} |`
    })
}
const lookHeader = ['| Part | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Slider beside shadcn's Nova, before and after #1501",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}/docs/components/base/slider, build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    ...Object.entries(allSteps).flatMap(([name, table]) => [
      `## ${name}`,
      '',
      '| Step | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- |',
      ...Object.entries(table).map(([row, read]) => `| ${row} | ${sides.map((side) => read[side]).join(' | ')} |`),
      '',
    ]),
    '## Looks that still differ',
    '',
    'A thumb is read from its painted pixels across the track, from the outside in, half a pixel at a time.',
    '',
    ...lookHeader,
    ...lookRows(false),
    '',
    '## Looks that match Nova',
    '',
    ...lookHeader,
    ...lookRows(true),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
