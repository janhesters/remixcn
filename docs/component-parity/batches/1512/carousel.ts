// Compares Carousel on shadcn's page, in Nova, with two RemixCN builds, the
// one before #1512 and the one after it, in headless Chromium: the size, place
// and look of each example's parts, what a press, a key and a tap do, and how
// autoplay goes on after a mouse, the keyboard or a finger was there. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1512/carousel.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes carousel.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const order = places.map(({ viewport, theme }) => `${viewport.name} ${theme}`)
const spec = specs.find(({ name }) => name === 'carousel')!
const examples = spec.examples.filter((example) => example.shadcn && example.remixcn)

const styles: Record<string, Record<string, Row>> = {}
const presses: Record<string, Row> = {}
const autoplay: Record<string, Row> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

interface Options {
  viewport: Viewport
  theme?: Theme
  reduced?: boolean
  /** Holds shadcn's autoplay at the first slide, so a picture shows the same slide everywhere. */
  hold?: boolean
}

/** Opens the page and marks each example's carousel, so `[data-carousel="plugins"]` finds it on every side. */
async function openPage(browser: Browser, side: Side, { viewport, theme = 'light', reduced = false, hold }: Options) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  })
  let page = await context.newPage()
  if (hold)
    await page.addInitScript(() => {
      let schedule = window.setTimeout
      window.setTimeout = ((run: TimerHandler, delay?: number, ...rest: unknown[]) =>
        delay === 2000 ? 0 : schedule(run, delay, ...rest)) as typeof window.setTimeout
    })
  let path = side === 'shadcn' ? '/docs/components/base/carousel' : '/docs/components/carousel/'
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // A preview is inert until its example runs in the browser.
  await page.waitForFunction(
    (preview) => {
      let previews = [...document.querySelectorAll(preview)]
      return previews.length > 0 && !previews.some((item) => item.querySelector('[inert]') || item.matches('[inert] *'))
    },
    side === 'shadcn' ? '.preview' : '[data-docs-preview]',
    { timeout: 30_000 },
  )
  await page.evaluate(() => document.fonts.ready)
  for (let example of examples) {
    let attribute = `data-example-${example.id}`
    if (
      (await locatePreview(page, example[side === 'shadcn' ? 'shadcn' : 'remixcn']!, attribute, spec.root)) !== 'found'
    )
      throw new Error(`${side}: no ${example.id}`)
    await page
      .locator(`[${attribute}] [data-slot="carousel"]`)
      .first()
      .evaluate((root, id) => root.setAttribute('data-carousel', id), example.id)
  }
  // The arrows are the two buttons outside the slides, Previous first. They work once the carousel runs in the browser.
  await page.waitForFunction(
    (count) => {
      let roots = [...document.querySelectorAll('[data-carousel]')]
      let arrows = roots.map((root) =>
        [...root.querySelectorAll('button')].filter(
          (item) => !item.closest('[data-slot="carousel-content"]') && !/rotation/.test(item.ariaLabel ?? ''),
        ),
      )
      if (roots.length !== count || !arrows.every(([, next]) => next && !next.disabled)) return false
      for (let [previous, next] of arrows) {
        previous!.setAttribute('data-arrow', 'previous')
        next!.setAttribute('data-arrow', 'next')
      }
      return true
    },
    examples.length,
    { timeout: 30_000 },
  )
  return page
}

const carousel = (page: Page, id: string) => page.locator(`[data-carousel="${id}"]`)
const button = (root: Locator, side: 'previous' | 'next') => root.locator(`[data-arrow="${side}"]`)
const center = (root: Locator) => root.evaluate((element) => element.scrollIntoView({ block: 'center' }))

/** Runs in the page: the slide nearest the middle of the view, from 1. In several-up examples, the first whole one. */
function readSlide(root: Element) {
  let view = root.querySelector('[data-slot="carousel-content"]')!.getBoundingClientRect()
  let shown = [...root.querySelectorAll('[data-slot="carousel-item"]')].findIndex((item) => {
    let card = item.querySelector('[data-slot="card"]')!.getBoundingClientRect()
    let [x, y] = [card.x + card.width / 2, card.y + card.height / 2]
    return x > view.left && x < view.right && y > view.top && y < view.bottom
  })
  return shown + 1
}

/** Runs in the page: how the parts of a carousel measure, from its top left corner. */
function readParts(root: Element) {
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let origin = root.getBoundingClientRect()
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
    if (!alpha) return 'transparent'
    return `rgb(${red}, ${green}, ${blue})${alpha === 255 ? '' : ` at ${Math.round((alpha / 255) * 100)}%`}`
  }
  let find = (selector: string, index = 0) => root.querySelectorAll<HTMLElement>(selector)[index]
  let size = (element: Element) => {
    let box = element.getBoundingClientRect()
    return `${round(box.width)}×${round(box.height)}px`
  }
  let place = (element: Element) => {
    let box = element.getBoundingClientRect()
    return `${round(box.x - origin.x)}, ${round(box.y - origin.y)}`
  }
  let view = find('[data-slot="carousel-content"]')!
  let cards = [0, 1].map((index) => find('[data-slot="card"]', index)!)
  let look = getComputedStyle(cards[0]!)
  // The hairline is a border at RemixCN and a 1px shadow at shadcn.
  let outside = look.borderTopWidth === '0px' ? 1 : 0
  let color = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let ring = look.boxShadow
    .split(/,(?![^(]*\))/)
    .filter((layer) => layer.replace(color, '').trim() === '0px 0px 0px 1px')
    .map((layer) => layer.match(color)![0])[0]
  let boxes = cards.map((card) => card.getBoundingClientRect())
  let number = cards[0]!.querySelector('span')!
  let text = getComputedStyle(number)
  let arrow = (side: string) => find(`[data-arrow="${side}"]`)!
  let next = getComputedStyle(arrow('next'))
  let content = getComputedStyle(number.parentElement!)
  let toggle = [...root.querySelectorAll('button')].find((item) => /rotation/.test(item.ariaLabel ?? ''))
  return {
    'carousel size': size(root),
    'view size': size(view),
    'card size': size(cards[0]!),
    'card size with its hairline': `${round(boxes[0]!.width + 2 * outside)}×${round(boxes[0]!.height + 2 * outside)}px`,
    'first card at': place(cards[0]!),
    'from one card to the next': `${round(boxes[1]!.x - boxes[0]!.x)}, ${round(boxes[1]!.y - boxes[0]!.y)}`,
    'card padding': look.padding,
    'card content padding': content.padding,
    'card corners': look.borderRadius,
    'card fill': rgb(look.backgroundColor),
    'card hairline': rgb(ring ?? look.borderTopColor),
    number: `${text.fontSize} / ${text.lineHeight}, ${text.fontWeight}`,
    'number color': rgb(text.color),
    'Previous size': size(arrow('previous')),
    'Previous at': place(arrow('previous')),
    'Next size': size(arrow('next')),
    'Next at': place(arrow('next')),
    'Next border': `${next.borderTopWidth} ${rgb(next.borderTopColor)}`,
    'Next fill': rgb(next.backgroundColor),
    'Next cursor': next.cursor,
    'stop button': toggle ? `${size(toggle)} at ${place(toggle)}` : 'none',
  }
}

async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, { viewport, theme, reduced: true, hold: true })
  let at = `${viewport.name} ${theme}`
  let picture = async (id: string) => {
    let root = carousel(page, id)
    await center(root)
    let box = (await root.boundingBox())!
    let [width, height] = [viewport.touch ? 350 : 500, Math.ceil(box.height) + (id === 'orientation' ? 130 : 40)]
    // A wide example fills a phone's page, so its middle is the window's.
    let middle = box.x + box.width / 2
    return page.screenshot({
      clip: {
        x: Math.max(0, Math.round(middle - width / 2)),
        y: Math.round(box.y + box.height / 2 - height / 2),
        width,
        height,
      },
    })
  }
  let rest: Record<string, Buffer> = {}
  for (let example of examples) {
    let parts = await carousel(page, example.id).evaluate(readParts)
    for (let [name, value] of Object.entries(parts))
      (((styles[at] ??= {})[`${example.title} | ${name}`] ??= {}) as Row)[side] = value
    rest[example.id] = await picture(example.id)
  }
  ;(shots[`orientation ${at}`] ??= {})[side] = rest['orientation']!
  ;(shots[`plugins ${at}`] ??= {})[side] = rest['plugins']!
  let others = examples.filter(({ id }) => id !== 'orientation' && id !== 'plugins').map(({ id }) => rest[id]!)
  ;(shots[`others ${at}`] ??= {})[side] = await stack(page, others)
  let focused: Buffer[] = []
  for (let id of ['orientation', 'plugins']) {
    await button(carousel(page, id), 'next').focus()
    // A key makes it the keyboard's focus. Shift does nothing by itself.
    await page.keyboard.press('Shift')
    await page.waitForTimeout(200)
    focused.push(await picture(id))
  }
  ;(shots[`focused ${at}`] ??= {})[side] = await stack(page, focused)
  await page.context().close()
}

/** Presses with real pointer coordinates and keys, and names the slide each one leads to. */
async function readPresses(browser: Browser, side: Side, viewport: Viewport) {
  let page = await openPage(browser, side, { viewport, reduced: true, hold: true })
  let note = (name: string, value: string) => ((presses[`${viewport.name} | ${name}`] ??= {})[side] = value)
  for (let example of examples) {
    if (!['orientation', 'plugins', 'lead', 'rtl'].includes(example.id)) continue
    let root = carousel(page, example.id)
    let next = button(root, 'next')
    let slide = () => root.evaluate(readSlide)
    await center(root)
    let box = (await next.boundingBox())!
    let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    note(
      `${example.title} | pixels of Next that take a press`,
      await next.evaluate((element) => {
        let box = element.getBoundingClientRect()
        let [taken, left, right, top, bottom] = [0, Infinity, -Infinity, Infinity, -Infinity]
        for (let y = Math.floor(box.top) - 6; y < box.bottom + 6; y++)
          for (let x = Math.floor(box.left) - 6; x < box.right + 6; x++)
            if (element.contains(document.elementFromPoint(x + 0.5, y + 0.5))) {
              taken++
              ;[left, right] = [Math.min(left, x), Math.max(right, x + 1)]
              ;[top, bottom] = [Math.min(top, y), Math.max(bottom, y + 1)]
            }
        return `${right - left}×${bottom - top}px, ${taken} px²`
      }),
    )
    if (!viewport.touch) {
      await page.mouse.move(x, y)
      await page.mouse.down()
      await page.waitForTimeout(250)
      let held = (await next.boundingBox())!
      let round = (value: number) => Math.round(value * 100) / 100 || 0
      note(
        `${example.title} | Next moves while pressed`,
        `${round(held.x - box.x)}px across, ${round(held.y - box.y)}px down`,
      )
      await page.mouse.up()
      await page.mouse.move(2, 2)
    } else await page.touchscreen.tap(x, y)
    await page.waitForTimeout(900)
    let shown = [`middle: slide ${await slide()}`]
    // One pixel inside each edge of the round button, on its axes.
    for (let [name, dx, dy] of [
      ['top', 0, -1],
      ['right', 1, 0],
      ['bottom', 0, 1],
    ] as const) {
      let [atX, atY] = [x + dx * (box.width / 2 - 1.5), y + dy * (box.height / 2 - 1.5)]
      await (viewport.touch ? page.touchscreen.tap(atX, atY) : page.mouse.click(atX, atY))
      await page.waitForTimeout(900)
      shown.push(`${name} edge: slide ${await slide()}`)
    }
    note(`${example.title} | Next ${viewport.touch ? 'tapped' : 'clicked'}`, shown.join(', '))
    if (viewport.touch) continue

    let previous = button(root, 'previous')
    let keys: string[] = []
    await previous.focus()
    for (let key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
      let from = await slide()
      await page.keyboard.press(key)
      await page.waitForTimeout(900)
      let to = await slide()
      keys.push(`${key} ${from === to ? 'nothing' : `${from} to ${to}`}`)
    }
    note(`${example.title} | keys on Previous`, keys.join(', '))
    // Back to the first slide, since shadcn's Next takes no focus at the last.
    for (let left = await slide(); left > 1; left--) {
      await page.mouse.click(...(await middle(previous)))
      await page.waitForTimeout(500)
    }
    await page.mouse.move(2, 2)
    await next.focus()
    for (let press = 0; press < 5; press++) {
      await page.keyboard.press('Enter')
      await page.waitForTimeout(700)
    }
    let focus = await next.evaluate((element) => (document.activeElement === element ? 'Next' : 'the page'))
    note(`${example.title} | focus after Enter on Next up to the end`, `slide ${await slide()}, focus on ${focus}`)
  }
  await page.context().close()
}

const wait = { settle: 900, watch: 4600 }
/** Whether the slides move on by themselves over more than two delays. */
async function moves(page: Page) {
  let root = carousel(page, 'plugins')
  await page.waitForTimeout(wait.settle)
  let seen = new Set<number>()
  for (let until = Date.now() + wait.watch; Date.now() < until; await page.waitForTimeout(150))
    seen.add(await root.evaluate(readSlide))
  return seen.size > 1 ? 'moves on' : 'stands still'
}

const [desktop, mobile] = viewports
interface Scenario {
  name: string
  viewport: Viewport
  reduced?: boolean
  /** Only RemixCN has the button it presses. */
  own?: boolean
  run: (page: Page, root: Locator) => Promise<string>
}
const label = (root: Locator) =>
  root.evaluate((element) =>
    [...element.querySelectorAll('button')].map((item) => item.ariaLabel ?? '').find((name) => /rotation/.test(name)),
  )
const middle = async (target: Locator) => {
  let box = (await target.boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2] as const
}
const scenarios: Scenario[] = [
  { name: 'Nobody touches it', viewport: desktop, run: (page) => moves(page) },
  { name: 'Reduced motion', viewport: desktop, reduced: true, run: (page) => moves(page) },
  {
    name: 'The mouse enters, then leaves',
    viewport: desktop,
    async run(page, root) {
      await page.mouse.move(...(await middle(root)))
      let inside = await moves(page)
      await page.mouse.move(2, 2)
      return `inside ${inside}, after ${await moves(page)}`
    },
  },
  {
    name: 'Tab focuses Next, then leaves',
    viewport: desktop,
    async run(page, root) {
      await button(root, 'next').focus()
      let inside = await moves(page)
      await page.evaluate(() => (document.activeElement as HTMLElement).blur())
      return `inside ${inside}, after ${await moves(page)}`
    },
  },
  {
    name: 'A tap on a slide',
    viewport: mobile,
    async run(page, root) {
      await page.touchscreen.tap(...(await middle(root)))
      return moves(page)
    },
  },
  {
    name: 'A tap on Next, then one on the page',
    viewport: mobile,
    async run(page, root) {
      await page.touchscreen.tap(...(await middle(button(root, 'next'))))
      let inside = await moves(page)
      await page.evaluate(() => (document.activeElement as HTMLElement).blur())
      return `at first ${inside}, after ${await moves(page)}`
    },
  },
  {
    name: 'A swipe that starts on a slide and scrolls the page',
    viewport: mobile,
    async run(page, root) {
      let [x, y] = await middle(root)
      let session = await page.context().newCDPSession(page)
      let touch = (type: 'touchStart' | 'touchMove', dy: number) =>
        session.send('Input.dispatchTouchEvent', { type, touchPoints: [{ x, y: y + dy }] })
      let from = await root.evaluate((element) => element.getBoundingClientRect().y)
      await touch('touchStart', 0)
      for (let step = 1; step <= 6; step++) await touch('touchMove', step * -10)
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      let after = await moves(page)
      let to = await root.evaluate((element) => element.getBoundingClientRect().y)
      if (to >= from) throw new Error('The swipe never scrolled the page')
      return after
    },
  },
  ...viewports.map((viewport): Scenario => ({
    name: `The stop button, ${viewport.touch ? 'tapped' : 'clicked'} twice, then the ${viewport.touch ? 'page tapped' : 'mouse leaves'}`,
    viewport,
    own: true,
    async run(page, root) {
      let toggle = root.getByRole('button', { name: /rotation/ })
      let press = async () => {
        let [x, y] = await middle(toggle)
        await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      }
      let shown = [`says ${await label(root)}`]
      for (let count = 0; count < 2; count++) {
        await press()
        shown.push(`${await moves(page)} and says ${await label(root)}`)
      }
      await page.evaluate(() => (document.activeElement as HTMLElement).blur())
      await page.mouse.move(2, 2)
      shown.push(await moves(page))
      return shown.join('; then ')
    },
  })),
]

async function readScenario(browser: Browser, side: Side, { name, viewport, reduced, run }: Scenario) {
  let page = await openPage(browser, side, { viewport, reduced })
  let root = carousel(page, 'plugins')
  await center(root)
  ;(autoplay[name] ??= {})[side] = await run(page, root)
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
// The stack is drawn on a page of its own, since shadcn's may refuse data: images.
const stack = async (page: Page, pictures: Buffer[]) => {
  let board = await page.context().newPage()
  try {
    return await draw(
      board,
      pictures.map((source) => ({ source })),
    )
  } finally {
    await board.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = [
  ...scenarios.flatMap((scenario) =>
    sides
      .filter((side) => !scenario.own || side !== 'shadcn')
      .map((side) => () => readScenario(browser, side, scenario)),
  ),
  ...viewports.flatMap((viewport) => sides.map((side) => () => readPresses(browser, side, viewport))),
  ...places.flatMap(({ viewport, theme }) => sides.map((side) => () => readExamples(browser, side, viewport, theme))),
]
// Most jobs wait for the slides, so fourteen pages at a time leave the machine room.
await Promise.all(
  Array.from({ length: 14 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots))
  writeFileSync(
    join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`),
    await draw(
      board,
      sides.map((side) => ({ title: titles[side], source: row[side]! })),
      `Carousel, ${name}`,
    ),
  )
await browser.close()

const sorted = <Value>(record: Record<string, Value>, names: string[]) =>
  Object.fromEntries(names.filter((name) => name in record).map((name) => [name, record[name]!]))
const inOrder = sorted(styles, order)
const byScenario = sorted(
  autoplay,
  scenarios.map(({ name }) => name),
)
const byPress = sorted(presses, Object.keys(presses).sort())
writeFileSync(
  join(out, 'carousel.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      styles: inOrder,
      presses: byPress,
      autoplay: byScenario,
    },
    null,
    1,
  )}\n`,
)

/** The measures `wanted` picks, with the examples that read alike in the same sizes and themes on one line. */
function rows(wanted: (row: Row) => boolean) {
  let lines = new Map<string, Map<string, string[]>>()
  for (let at of order)
    for (let [name, row] of Object.entries(inOrder[at]!)) {
      if (!wanted(row)) continue
      let [example, part] = name.split(' | ') as [string, string]
      let id = `${part} | ${sides.map((side) => row[side]).join(' | ')}`
      let found = lines.get(id) ?? new Map<string, string[]>()
      lines.set(id, found.set(example, [...(found.get(example) ?? []), at]))
    }
  return [...lines].flatMap(([id, found]) =>
    [...Map.groupBy(found, ([, ats]) => (ats.length === order.length ? 'all' : ats.join(', ')))].map(
      ([ats, group]) => `| ${group.map(([example]) => example).join(', ')} | ${ats} | ${id} |`,
    ),
  )
}
const header = [
  '| Examples | Size and theme | Measure | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
const plain = (record: Record<string, Row>) =>
  Object.entries(record).map(([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? '-').join(' | ')} |`)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Carousel beside shadcn's Nova, before and after #1512",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed',
    '',
    'A place is the distance in pixels from the top left corner of the carousel, across and down.',
    '',
    ...header,
    ...rows((row) => row.before !== row.after),
    '',
    '## The same before and after, and different from Nova',
    '',
    ...header,
    ...rows((row) => row.before === row.after && row.after !== row.shadcn),
    '',
    '## The same as Nova before and after',
    '',
    ...header,
    ...rows((row) => row.before === row.after && row.after === row.shadcn),
    '',
    '## Autoplay',
    '',
    `Each phase is watched for ${wait.watch / 1000} seconds, over two delays of 2 seconds.`,
    '',
    '| What happens | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...plain(byScenario),
    '',
    '## Presses and keys',
    '',
    '| Window | Example | What is measured | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...plain(byPress),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
