// Compares Carousel's Vertical example on shadcn's page, in Nova, and on two
// RemixCN builds, the one before #1627 and the one after it, in headless
// Chromium: how wide its slides are, the room around its arrows and their
// focus mark, its colors, and what a tap, a swipe, a key and the focus do from
// the first slide to the last. It also reads every horizontal example, which
// #1627 leaves as it was. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1627/vertical.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes vertical.json, summary.md and pairs/ into the folder --out names.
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
interface Size {
  width: number
  height: number
  /** The root font size, such as 32px for text at 200%. */
  text?: string
}
const desktop: Size = { width: 1280, height: 800 }
const phone: Size = { width: 390, height: 844 }
const sizes: Size[] = [
  { width: 320, height: 844 },
  { width: 360, height: 844 },
  phone,
  { width: 414, height: 844 },
  desktop,
  { ...phone, text: '32px' },
  { width: 320, height: 844, text: '32px' },
]
const named = ({ width, text }: Size) => `${width}px${text ? ', text at 200%' : ''}`
const spec = specs.find(({ name }) => name === 'carousel')!
const has = (side: Side) => spec.examples.filter((example) => example[side === 'shadcn' ? 'shadcn' : 'remixcn'])
const vertical = 'orientation'

const measures: Record<string, Record<string, Row>> = {}
const horizontal: Record<string, Record<string, Row>> = {}
const interactions: Record<string, Record<string, Row>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const note = (table: Record<string, Record<string, Row>>, group: string, name: string, side: Side, value: string) =>
  (((table[group] ??= {})[name] ??= {})[side] = value)

async function openPage(browser: Browser, side: Side, size: Size) {
  let context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: size.width === desktop.width ? 1 : 2,
    colorScheme: 'light',
    hasTouch: size.width !== desktop.width,
    reducedMotion: 'reduce',
  })
  let page = await context.newPage()
  // Holds shadcn's autoplay, which ignores reduced motion, so each side shows the same slide.
  await page.addInitScript(() => {
    let schedule = window.setTimeout
    window.setTimeout = ((run: TimerHandler, delay?: number, ...rest: unknown[]) =>
      delay === 2000 ? 0 : schedule(run, delay, ...rest)) as typeof window.setTimeout
  })
  let path = side === 'shadcn' ? spec.shadcnPath : '/docs/components/carousel/'
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 30_000 })
  // A slow network gets one more try.
  let response = await visit().catch(visit)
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
  for (let example of has(side)) {
    let attribute = `data-frame-${example.id}`
    let locate = example[side === 'shadcn' ? 'shadcn' : 'remixcn']!
    if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found')
      throw new Error(`${side}: no ${example.id}`)
    // The arrows are the two buttons outside the slides, Previous first. They work once the carousel runs in the browser.
    await page.waitForFunction(
      (attribute) => {
        let root = document.querySelector(`[${attribute}] [data-slot="carousel"]`)!
        let [previous, next] = [...root.querySelectorAll('button')].filter(
          (item) => !item.closest('[data-slot="carousel-content"]') && !/rotation/.test(item.ariaLabel ?? ''),
        )
        if (!next || next.disabled) return false
        previous!.setAttribute('data-arrow', 'previous')
        next.setAttribute('data-arrow', 'next')
        return true
      },
      attribute,
      { timeout: 30_000 },
    )
  }
  return page
}

/** Gives an open page another window and text size, which saves loading it again. */
async function resize(page: Page, size: Size) {
  await page.setViewportSize({ width: size.width, height: size.height })
  await page.evaluate((text) => (document.documentElement.style.fontSize = text), size.text ?? '')
  await page.waitForTimeout(500)
}

const frame = (page: Page, id: string) => page.locator(`[data-frame-${id}]`)
const arrow = (root: Locator, side: 'previous' | 'next') => root.locator(`[data-arrow="${side}"]`)
const center = (root: Locator) => root.evaluate((element) => element.scrollIntoView({ block: 'center' }))

/** Runs in the page: how the Vertical example fills its frame, and the room around its arrows. */
function readVertical(frame: Element) {
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let find = (selector: string) => frame.querySelector<HTMLElement>(selector)!
  let box = (element: Element) => element.getBoundingClientRect()
  let size = (element: Element) => `${round(box(element).width)}×${round(box(element).height)}px`
  let edges = box(frame)
  let style = getComputedStyle(frame)
  let remix = frame.matches('[data-docs-preview]')
  // How far a focus mark reaches past its element: 2px of outline 2px off it, or shadcn's 3px ring.
  let mark = remix ? 4 : 3
  let room = (element: Element) => {
    let { left, right, top, bottom } = box(element)
    return round(Math.min(left - edges.left, edges.right - right, top - edges.top, edges.bottom - bottom) - mark)
  }
  let content = find('[data-slot="carousel-content"]')
  let view = box(content)
  let [previous, next] = ['previous', 'next'].map((side) => find(`[data-arrow="${side}"]`))
  let cards = [...frame.querySelectorAll('[data-slot="card"]')]
  let look = getComputedStyle(cards[0]!)
  let arrow = getComputedStyle(next!)
  let middle = (element: Element) => box(element).left + box(element).width / 2
  return {
    'room for the example': `${round(frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight))}px`,
    view: size(content),
    card: size(cards[0]!),
    'from the view to the frame, left and right': `${round(view.left - edges.left)}px, ${round(edges.right - view.right)}px`,
    'from a card to the view, left and top': `${round(box(cards[0]!).left - view.left)}px, ${round(box(cards[0]!).top - view.top)}px`,
    'from one card to the next': `${round(box(cards[1]!).top - box(cards[0]!).top)}px`,
    "card's border, corners and shadow": `${look.borderTopWidth}, ${look.borderTopLeftRadius}, ${look.boxShadow === 'none' ? 'none' : 'a hairline'}`,
    'arrow size': size(next!),
    'from Previous to the view, and from the view to Next': `${round(view.top - box(previous!).bottom)}px, ${round(box(next!).top - view.bottom)}px`,
    'arrows off the middle of the view': `${round(middle(previous!) - middle(content))}px, ${round(middle(next!) - middle(content))}px`,
    'arrow border': `${arrow.borderTopWidth} ${arrow.borderTopStyle}, ${arrow.borderRadius === '0px' ? 'square' : 'round'}`,
    "least room between an arrow's focus mark and the frame": `${Math.min(room(previous!), room(next!))}px`,
    "least room between the slides' focus mark and the frame": remix ? `${room(content)}px` : '-',
    'page scrolls sideways': document.documentElement.scrollWidth > window.innerWidth ? 'yes' : 'no',
  }
}

/** Runs in the page: where a horizontal example's arrows sit, and how large its slides are. */
function readHorizontal(frame: Element) {
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let box = (selector: string) => frame.querySelector(selector)?.getBoundingClientRect()
  let size = (found?: DOMRect) => (found ? `${round(found.width)}×${round(found.height)}px` : '-')
  let view = box('[data-slot="carousel-content"]')!
  let arrows = [box('[data-arrow="previous"]')!, box('[data-arrow="next"]')!]
  let beside = arrows.every((item) => item.right <= view.left || item.left >= view.right)
  let below = arrows.every((item) => item.top >= view.bottom)
  let place = beside ? 'beside' : below ? 'below' : 'over the slides'
  return `${place}, view ${size(view)}, card ${size(box('[data-slot="card"]'))}`
}

/** Runs in the page: the painted colors of Next and of a card. */
function readColors(frame: Element) {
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
  let arrow = getComputedStyle(frame.querySelector('[data-arrow="next"]')!)
  let card = getComputedStyle(frame.querySelector('[data-slot="card"]')!)
  // shadcn's hairline is a shadow, RemixCN's a border.
  let shadow = /(?:rgba?|oklch|oklab|lab|color)\([^)]*\)(?= 0px 0px 0px 1px)/.exec(card.boxShadow)?.[0]
  let hairline = card.borderTopWidth === '0px' ? shadow : card.borderTopColor
  return {
    Next: `border ${rgb(arrow.borderTopColor)}, fill ${rgb(arrow.backgroundColor)}, chevron ${rgb(arrow.color)}`,
    'a card': `hairline ${hairline ? rgb(hairline) : 'none'}, fill ${rgb(card.backgroundColor)}, number ${rgb(card.color)}`,
  }
}

async function readSizes(browser: Browser, side: Side) {
  let page = await openPage(browser, side, phone)
  for (let size of sizes) {
    await resize(page, size)
    for (let [name, value] of Object.entries(await frame(page, vertical).evaluate(readVertical)))
      note(measures, named(size), name, side, value)
    for (let { id, title } of has(side))
      if (id !== vertical) note(horizontal, title, named(size), side, await frame(page, id).evaluate(readHorizontal))
    if (size.width === desktop.width || (size.width === phone.width && !size.text)) continue
    // Large text wraps the site's header onto several rows. A taller window keeps it off the example.
    if (size.text) await page.setViewportSize({ width: size.width, height: 2200 })
    ;(shots[`vertical-${size.width}${size.text ? '-text-200' : ''}`] ??= {})[side] = await picture(page)
  }
  await page.context().close()
}

/** Runs in the page: the first slide the view shows whole, from 1. */
function readSlide(frame: Element) {
  let view = frame.querySelector('[data-slot="carousel-content"]')!.getBoundingClientRect()
  return (
    [...frame.querySelectorAll('[data-slot="card"]')].findIndex(
      (card) => card.getBoundingClientRect().top >= view.top - 2,
    ) + 1
  )
}

/** Waits until the slides have stood on the same pixel for 200ms, three seconds at most. */
const settle = (root: Locator) =>
  root.evaluate(async (frame) => {
    let item = frame.querySelector('[data-slot="carousel-item"]')!
    let view = frame.querySelector('[data-slot="carousel-content"]')!
    let [start, since, at] = [performance.now(), performance.now(), NaN]
    while (performance.now() - since < 200 && performance.now() - start < 3000) {
      await new Promise((resolve) => setTimeout(resolve, 25))
      let now = Math.round(item.getBoundingClientRect().y - view.getBoundingClientRect().y)
      if (now !== at) [at, since] = [now, performance.now()]
    }
  })

const points = { middle: [0, 0], left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] } as const

/** Taps, or clicks, each arrow in its middle and one pixel inside each edge, there and back. */
async function readPresses(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, size)
  let touch = size.width !== desktop.width
  let root = frame(page, vertical)
  await center(root)
  let press = async (name: 'previous' | 'next', [dx, dy]: readonly [number, number]) => {
    let box = (await arrow(root, name).boundingBox())!
    let x = box.x + box.width / 2 + dx * (box.width / 2 - 1)
    let y = box.y + box.height / 2 + dy * (box.height / 2 - 1)
    let from = await root.evaluate(readSlide)
    await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await settle(root)
    return (await root.evaluate(readSlide)) - from
  }
  let missed: string[] = []
  for (let [name, point] of Object.entries(points)) {
    if ((await press('next', point)) !== 1) missed.push(`Next, ${name}`)
    if ((await press('previous', point)) !== -1) missed.push(`Previous, ${name}`)
  }
  let count = Object.keys(points).length * 2
  note(
    interactions,
    named(size),
    `${touch ? 'Taps' : 'Clicks'} in the middle of each arrow and 1px inside each edge that move one slide`,
    side,
    `${count - missed.length} of ${count}${missed.length ? `, not ${missed.join('; ')}` : ''}`,
  )
  let walk = async (name: 'previous' | 'next') => {
    let seen = [await root.evaluate(readSlide)]
    for (let count = 0; count < 4; count++) {
      await press(name, points.middle)
      seen.push(await root.evaluate(readSlide))
    }
    return seen.join(', ')
  }
  note(interactions, named(size), 'First slide in view, with four presses on Next', side, await walk('next'))
  note(interactions, named(size), 'First slide in view, with four presses on Previous', side, await walk('previous'))
  await page.context().close()
}

/** Swipes the slides up to the last one and back with one finger, starting near the view's side edge. */
async function readSwipes(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, size)
  let root = frame(page, vertical)
  await center(root)
  let session = await page.context().newCDPSession(page)
  let swipe = async (distance: number) => {
    await center(root)
    let view = (await root.locator('[data-slot="carousel-content"]').boundingBox())!
    // 8px inside the slides' edge, which the padding before #1627 left out of the slides.
    let [x, start] = [view.x + 8, view.y + view.height / 2 - distance / 2]
    let touch = (type: 'touchStart' | 'touchMove', y: number) =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: [{ x: Math.round(x), y: Math.round(y) }] })
    await touch('touchStart', start)
    for (let step = 1; step <= 10; step++) {
      await touch('touchMove', start + (distance * step) / 10)
      await page.waitForTimeout(16)
    }
    // The finger rests before it lifts, so the swipe can't fling past the next slide.
    await page.waitForTimeout(100)
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await settle(root)
    return root.evaluate(readSlide)
  }
  let walk = async (distance: number) => {
    let seen = [await root.evaluate(readSlide)]
    for (let count = 0; count < 4; count++) seen.push(await swipe(distance))
    return seen.join(', ')
  }
  note(interactions, named(size), 'First slide in view, with four swipes up', side, await walk(-130))
  note(interactions, named(size), 'First slide in view, with four swipes down', side, await walk(130))
  await page.context().close()
}

/** What the keyboard does from the first slide to the last, and where the focus stays. */
async function readKeys(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, size)
  let root = frame(page, vertical)
  await center(root)
  let next = arrow(root, 'next')
  await next.focus()
  let walk = async (key: string) => {
    let seen = [await root.evaluate(readSlide)]
    for (let count = 0; count < 4; count++) {
      await page.keyboard.press(key)
      await settle(root)
      seen.push(await root.evaluate(readSlide))
    }
    return seen.join(', ')
  }
  let reset = async (key: string) => {
    for (let count = 0; count < 4; count++) {
      await page.keyboard.press(key)
      await settle(root)
    }
  }
  let state = () =>
    root.evaluate((frame) => {
      let read = (side: string) => {
        let button = frame.querySelector<HTMLButtonElement>(`[data-arrow="${side}"]`)!
        return button.disabled ? 'off' : button.ariaDisabled === 'true' ? 'off, keeps focus' : 'on'
      }
      let focus = document.activeElement?.getAttribute('data-arrow')
      return `Previous ${read('previous')}, Next ${read('next')}, focus on ${focus ? (focus === 'next' ? 'Next' : 'Previous') : 'the page'}`
    })
  let said = () =>
    root.evaluate((frame) => frame.querySelector('[data-slot="carousel-status"]')?.textContent || 'nothing')
  let write = (name: string, value: string) => note(interactions, named(size), name, side, value)
  write('At the first slide', await state())
  write('First slide in view, with four Enter presses on Next', await walk('Enter'))
  write('At the last slide', await state())
  write('Announced at the last slide', await said())
  // shadcn turns Next off at the last slide, so its focus is gone. Previous takes the arrow keys on each side.
  await arrow(root, 'previous').focus()
  write('First slide in view, with four presses of Left', await walk('ArrowLeft'))
  // shadcn turns Previous off at the first slide.
  await next.focus()
  write('First slide in view, with four presses of Right', await walk('ArrowRight'))
  await arrow(root, 'previous').focus()
  await reset('ArrowLeft')
  await next.focus()
  write('First slide in view, with four presses of Down', await walk('ArrowDown'))
  await arrow(root, 'previous').focus()
  write('First slide in view, with four presses of Up', await walk('ArrowUp'))
  await page.context().close()
}

/** The whole frame of the Vertical example. */
const picture = async (page: Page) => {
  let root = frame(page, vertical)
  await center(root)
  await page.waitForTimeout(150)
  return root.screenshot()
}

async function shoot(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, size)
  let root = frame(page, vertical)
  for (let theme of themes) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.waitForTimeout(500)
    let at = `${size.width === desktop.width ? 'desktop' : 'phone'}-${theme}`
    for (let [name, value] of Object.entries(await root.evaluate(readColors)))
      note(interactions, `${named(size)}, ${theme}`, `Colors of ${name}`, side, value)
    ;(shots[`vertical-${at}`] ??= {})[side] = await picture(page)
    let next = arrow(root, 'next')
    await next.focus()
    // A key makes it the keyboard's focus.
    await page.keyboard.press('Enter')
    await settle(root)
    ;(shots[`focused-${at}`] ??= {})[side] = await picture(page)
    // Back to the first slide for the next theme.
    await arrow(root, 'previous').click()
    await settle(root)
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await page.mouse.move(2, 2)
  }
  await page.context().close()
}

/** Draws pictures beside each other at one scale, each under its title. */
async function draw(page: Page, columns: { title: string; source: Buffer }[], caption: string) {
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
      let gap = 24
      let canvas = document.createElement('canvas')
      canvas.width = gap + images.reduce((total, { width }) => total + width + gap, 0)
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
        context.fillText(columns[index]!.title, left, 68)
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

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const small: Size = { width: 320, height: 844 }
const jobs = (side: Side) => [
  () => readSizes(browser, side),
  ...[small, phone, desktop].map((size) => () => readPresses(browser, side, size)),
  ...[small, phone].map((size) => () => readSwipes(browser, side, size)),
  ...[phone, desktop].map((size) => () => readKeys(browser, side, size)),
  ...[desktop, phone].map((size) => () => shoot(browser, side, size)),
]
// Four pages of each site at a time, so shadcn's answers in time.
await Promise.all(
  sides.flatMap((side) => {
    let queue = jobs(side)
    return Array.from({ length: 4 }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) await job()
    })
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots))
  writeFileSync(
    join(out, 'pairs', `${name}.webp`),
    await draw(
      board,
      sides.map((side) => ({ title: titles[side], source: row[side]! })),
      `Vertical, ${name.replace('vertical-', '').replaceAll('-', ' ')}`,
    ),
  )
await browser.close()

const sorted = <Value>(record: Record<string, Value>, names: string[]) =>
  Object.fromEntries(names.filter((name) => name in record).map((name) => [name, record[name]!]))
const bySize = sorted(measures, sizes.map(named))
const byExample = Object.fromEntries(
  spec.examples
    .filter(({ title }) => title in horizontal)
    .map(({ title }) => [title, sorted(horizontal[title]!, sizes.map(named))]),
)
const byWindow = Object.fromEntries(
  Object.keys(interactions)
    .sort()
    .map((name) => [name, sorted(interactions[name]!, Object.keys(interactions[name]!).sort())]),
)
writeFileSync(
  join(out, 'vertical.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      vertical: bySize,
      horizontal: byExample,
      interactions: byWindow,
    },
    null,
    1,
  )}\n`,
)

const cells = (row: Row) => sides.map((side) => row[side] ?? '-').join(' | ')
const rows = (record: Record<string, Row>) => Object.entries(record).map(([name, row]) => `| ${name} | ${cells(row)} |`)
const table = (title: string, first: string, record: Record<string, Row>) => [
  `### ${title}`,
  '',
  `| ${first} | shadcn Nova | Before | After |`,
  '| --- | --- | --- | --- |',
  ...rows(record),
  '',
]
const readings = Object.values(byExample).flatMap((record) => Object.values(record))
const same = readings.filter((row) => row.before === row.after).length
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Carousel's Vertical example beside shadcn's Nova, before and after #1627",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    "A focus mark is RemixCN's 2px outline, 2px off its element, or shadcn's 3px ring. shadcn's slides take no focus.",
    '',
    '## Vertical',
    '',
    ...Object.entries(bySize).flatMap(([size, record]) => table(size, 'Measure', record)),
    '## Presses, swipes, keys, focus and colors',
    '',
    ...Object.entries(byWindow).flatMap(([size, record]) => table(size, 'What is measured', record)),
    '## The horizontal examples',
    '',
    `${same} of ${readings.length} readings are the same before and after. Loop and Invoices have no counterpart on shadcn's page.`,
    '',
    ...Object.entries(byExample).flatMap(([title, record]) => table(title, 'Window', record)),
  ]
    .join('\n')
    .replace(/\n+$/, '\n'),
)
console.log(`Wrote ${out}`)
