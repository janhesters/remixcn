// Compares where Carousel's arrows sit on a phone, on shadcn's page, in Nova,
// and on two RemixCN builds, the one before #1621 and the one after it, in
// headless Chromium: the arrows' place, room and look, the slides' sizes, the
// width at which the arrows move below the slides, and what a tap, a press, a
// key and the focus do. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1621/arrows.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes arrows.json, summary.md and pairs/ into the folder --out names.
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

const layouts: Record<string, Record<string, Row>> = {}
const interactions: Record<string, Row> = {}
const transitions: Record<string, Row> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

async function openPage(browser: Browser, side: Side, { size }: { size: Size }) {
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

/** Runs in the page: where the arrows sit in an example's frame, and how large its slides are. */
function readLayout(frame: Element) {
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let find = (selector: string) => frame.querySelector<HTMLElement>(selector)!
  let box = (element: Element) => element.getBoundingClientRect()
  let size = (element: Element) => `${round(box(element).width)}×${round(box(element).height)}px`
  let view = box(find('[data-slot="carousel-content"]'))
  let arrows = ['previous', 'next'].map((side) => find(`[data-arrow="${side}"]`))
  let boxes = arrows.map(box)
  let place = 'over the slides'
  if (boxes.every((item) => item.right <= view.left || item.left >= view.right)) place = 'beside'
  if (boxes.every((item) => item.top >= view.bottom)) place = 'below'
  if (boxes.every((item) => item.bottom <= view.top || item.top >= view.bottom) && place !== 'below')
    place = 'above and below'
  let edges = box(frame)
  // How far the focus mark reaches past the button: 2px of outline 2px off it, or shadcn's 3px ring.
  let mark = frame.matches('[data-docs-preview]') ? 4 : 3
  let room = Math.min(...boxes.flatMap((item) => [item.left - edges.left, edges.right - item.right])) - mark
  let gap = Math.min(
    ...boxes.map((item) => (item.right <= view.left ? view.left - item.right : item.left - view.right)),
  )
  let look = getComputedStyle(arrows[1]!)
  let card = frame.querySelector('[data-slot="card"]')
  return {
    arrows: place,
    'arrow size': size(arrows[1]!),
    'between arrow and slides': place === 'beside' ? `${round(gap)}px` : '-',
    'from the focus mark to the frame': `${round(room)}px`,
    view: size(find('[data-slot="carousel-content"]')),
    card: card ? size(card) : '-',
    'arrow border': `${look.borderTopWidth} ${look.borderTopStyle}, ${look.borderRadius === '0px' ? 'square' : 'round'}`,
    'page scrolls sideways': document.documentElement.scrollWidth > window.innerWidth ? 'yes' : 'no',
  }
}

/** Runs in the page: the arrows' painted colors. */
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
  let look = getComputedStyle(frame.querySelector('[data-arrow="next"]')!)
  return `border ${rgb(look.borderTopColor)}, fill ${rgb(look.backgroundColor)}, chevron ${rgb(look.color)}`
}

async function readLayouts(browser: Browser, side: Side) {
  let page = await openPage(browser, side, { size: phone })
  for (let size of sizes) {
    await resize(page, size)
    for (let { id, title } of has(side))
      for (let [name, value] of Object.entries(await frame(page, id).evaluate(readLayout)))
        ((layouts[named(size)] ??= {})[`${title} | ${name}`] ??= {})[side] = value
    if (size.width === desktop.width) continue
    ;(shots[`lead-${size.width}${size.text ? '-text-200' : ''}`] ??= {})[side] = await picture(page, 'lead')
  }
  await page.context().close()
}

/** Resizes the window one pixel at a time and names the first width with the arrows beside the slides. */
async function readTransitions(browser: Browser, side: Side) {
  let page = await openPage(browser, side, { size: { width: 300, height: 844 } })
  let open = new Set(has(side).filter(({ id }) => id !== 'orientation'))
  for (let width = 300; width <= 420 && open.size; width++) {
    await page.setViewportSize({ width, height: 844 })
    for (let example of open) {
      let found = await frame(page, example.id).evaluate(readLayout)
      if (found.arrows !== 'beside') continue
      let room = await frame(page, example.id).evaluate((element) => {
        let style = getComputedStyle(element)
        return element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      })
      ;(transitions[example.title] ??= {})[side] =
        `${width === 300 ? 'at every width from ' : ''}${width}px: ${room}px for the example, ${found['from the focus mark to the frame']} left beside the focus mark`
      open.delete(example)
    }
  }
  for (let { title } of open) (transitions[title] ??= {})[side] = 'at none up to 420px'
  await page.context().close()
}

/** Runs in the page: the slide nearest the middle of the view, from 1. */
function readSlide(frame: Element) {
  let view = frame.querySelector('[data-slot="carousel-content"]')!.getBoundingClientRect()
  let shown = [...frame.querySelectorAll('[data-slot="carousel-item"]')].findIndex((item) => {
    let box = item.getBoundingClientRect()
    let middle = box.x + box.width / 2
    return middle > view.left && middle < view.right
  })
  return shown + 1
}

/** Waits until the slides have stood on the same pixel for 150ms, two seconds at most. */
const settle = (root: Locator) =>
  root.evaluate(async (frame) => {
    let item = frame.querySelector('[data-slot="carousel-item"]')!
    let [start, since, at] = [performance.now(), performance.now(), NaN]
    while (performance.now() - since < 150 && performance.now() - start < 2000) {
      await new Promise((resolve) => setTimeout(resolve, 25))
      let now = Math.round(item.getBoundingClientRect().x)
      if (now !== at) [at, since] = [now, performance.now()]
    }
  })

const points = { middle: [0, 0], left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] } as const

/** Taps, or clicks, each arrow in its middle and one pixel inside each edge, there and back. */
async function readTaps(browser: Browser, side: Side, size: Size, examples: string[]) {
  let page = await openPage(browser, side, { size })
  let touch = size.width !== desktop.width
  for (let { id, title } of has(side)) {
    if (!examples.includes(id)) continue
    let root = frame(page, id)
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
      // Several-up examples show more than one slide, so a press may only start to scroll the last ones.
      if ((await press('next', point)) !== 1) missed.push(`Next, ${name}`)
      if ((await press('previous', point)) !== -1) missed.push(`Previous, ${name}`)
    }
    let count = Object.keys(points).length * 2
    let what = `${named(size)} | ${title} | ${touch ? 'Taps' : 'Clicks'} in the middle and 1px inside each edge that move one slide`
    ;(interactions[what] ??= {})[side] =
      `${count - missed.length} of ${count}${missed.length ? `, not ${missed.join('; ')}` : ''}`
    ;(interactions[`${named(size)} | ${title} | Pixels of Previous and Next that take a press`] ??= {})[side] = (
      await Promise.all(
        (['previous', 'next'] as const).map((name) =>
          arrow(root, name).evaluate((element) => {
            let box = element.getBoundingClientRect()
            let taken = 0
            for (let y = Math.floor(box.top) - 6; y < box.bottom + 6; y++)
              for (let x = Math.floor(box.left) - 6; x < box.right + 6; x++)
                if (element.contains(document.elementFromPoint(x + 0.5, y + 0.5))) taken++
            return `${taken}px²`
          }),
        ),
      )
    ).join(', ')
  }
  await page.context().close()
}

/** What the arrows do under the keyboard's focus, a held mouse button and the last slide. */
async function readStates(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, { size })
  for (let id of ['lead', 'api', 'rtl']) {
    let { title } = spec.examples.find((example) => example.id === id)!
    let note = (name: string, value: string) =>
      ((interactions[`${named(size)} | ${title} | ${name}`] ??= {})[side] = value)
    let root = frame(page, id)
    let next = arrow(root, 'next')
    await center(root)
    let still = (await next.boundingBox())!
    await page.mouse.move(still.x + still.width / 2, still.y + still.height / 2)
    await page.mouse.down()
    await page.waitForTimeout(250)
    let held = (await next.boundingBox())!
    note('Next while held', `moves ${held.x - still.x}px across, ${Math.round((held.y - still.y) * 100) / 100}px down`)
    await page.mouse.up()
    await page.mouse.move(2, 2)
    await next.focus()
    for (let count = 0; count < 5; count++) {
      await page.keyboard.press('Enter')
      await settle(root)
    }
    let focus = await next.evaluate((element) => (document.activeElement === element ? 'Next' : 'the page'))
    let said = await root.evaluate((element) => /Slide \d of \d/.exec(element.textContent ?? '')?.[0])
    note(
      'Enter on Next up to the end',
      `slide ${await root.evaluate(readSlide)}, focus on ${focus}${id === 'api' ? `, the count says ${said}` : ''}`,
    )
    await arrow(root, 'previous').focus()
    let keys: string[] = []
    for (let key of ['ArrowLeft', 'ArrowRight']) {
      let from = await root.evaluate(readSlide)
      await page.keyboard.press(key)
      await settle(root)
      let to = await root.evaluate(readSlide)
      keys.push(`${key} ${from === to ? 'nothing' : `${from} to ${to}`}`)
    }
    note('Arrow keys on Previous from the last slide', keys.join(', '))
  }
  await page.context().close()
}

/** The whole frame of an example, wider than its column where a part reaches past it. */
const picture = async (page: Page, id: string) => {
  let root = frame(page, id)
  await center(root)
  await page.waitForTimeout(150)
  return root.screenshot()
}

async function shoot(browser: Browser, side: Side, size: Size) {
  let page = await openPage(browser, side, { size })
  for (let theme of themes) {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.waitForTimeout(500)
    await shootTheme(page, side, size, theme)
  }
  await page.context().close()
}

async function shootTheme(page: Page, side: Side, size: Size, theme: Theme) {
  let at = `${size.width === desktop.width ? 'desktop' : 'phone'}-${theme}`
  ;(interactions[`${named(size)}, ${theme} | Lead preview | Next's colors`] ??= {})[side] = await frame(
    page,
    'lead',
  ).evaluate(readColors)
  let shown: Buffer[] = []
  for (let id of ['lead', 'api', 'plugins', 'rtl']) shown.push(await picture(page, id))
  ;(shots[`examples-${at}`] ??= {})[side] = await stack(page, shown)
  let several: Buffer[] = []
  for (let id of ['sizes', 'spacing', 'orientation']) several.push(await picture(page, id))
  ;(shots[`several-${at}`] ??= {})[side] = await stack(page, several)
  let lead = arrow(frame(page, 'lead'), 'next')
  await lead.focus()
  // A key makes it the keyboard's focus. Shift does nothing by itself.
  await page.keyboard.press('Shift')
  await page.waitForTimeout(200)
  let focused = await picture(page, 'lead')
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  let box = (await lead.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(250)
  let held = await frame(page, 'lead').screenshot()
  await page.mouse.up()
  await page.mouse.move(2, 2)
  // Back to the first slide for the next theme, after the press that was held.
  await arrow(frame(page, 'lead'), 'previous').click()
  await settle(frame(page, 'lead'))
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  await page.mouse.move(2, 2)
  ;(shots[`focused-and-held-${at}`] ??= {})[side] = await stack(page, [focused, held])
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
const run = (side: Side) => [
  () => readLayouts(browser, side),
  () => readTransitions(browser, side),
  ...[{ width: 360, height: 844 }, phone, desktop].flatMap((size) => [
    () => readTaps(browser, side, size, ['lead', 'sizes', 'spacing', 'loop']),
    () => readTaps(browser, side, size, ['api', 'plugins', 'rtl', 'invoices']),
  ]),
  () => readStates(browser, side, phone),
  ...[desktop, phone].map((size) => () => shoot(browser, side, size)),
]
// Six pages of each site at a time, so shadcn's answers in time.
await Promise.all(
  sides.flatMap((side) => {
    let jobs = run(side)
    return Array.from({ length: 6 }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        let started = performance.now()
        await job()
        console.log(
          `${side}: ${String(job).replace('() => ', '')}, ${Math.round((performance.now() - started) / 1000)}s`,
        )
      }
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
      `Carousel, ${name.replaceAll('-', ' ')}`,
    ),
  )
await browser.close()

const sorted = <Value>(record: Record<string, Value>, names: string[]) =>
  Object.fromEntries(names.filter((name) => name in record).map((name) => [name, record[name]!]))
const bySize = sorted(layouts, sizes.map(named))
const byName = sorted(interactions, Object.keys(interactions).sort())
const byExample = sorted(
  transitions,
  spec.examples.map(({ title }) => title),
)
writeFileSync(
  join(out, 'arrows.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      layouts: bySize,
      transitions: byExample,
      interactions: byName,
    },
    null,
    1,
  )}\n`,
)

const cells = (row: Row) => sides.map((side) => row[side] ?? '-').join(' | ')
/** The measures of one window, with the examples that read alike on one line. */
const layoutRows = (size: string) =>
  [...Map.groupBy(Object.entries(bySize[size]!), ([name, row]) => `${name.split(' | ')[1]} | ${cells(row)}`)].map(
    ([line, found]) => `| ${found.map(([name]) => name.split(' | ')[0]).join(', ')} | ${line} |`,
  )
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Carousel's arrows beside shadcn's Nova, before and after #1621",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    "A negative distance to the frame means the focus mark crosses the frame's edge. The arrows' own distance is 4px more, or 3px on shadcn's page. Presses on Previous count from the first slide, where shadcn turns its button off and RemixCN keeps it focusable. Loop and Invoices have no counterpart on shadcn's page.",
    '',
    '## Where the arrows move beside the slides',
    '',
    'The first window width, from 300px up, with both arrows beside the slides.',
    '',
    '| Example | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(byExample).map(([name, row]) => `| ${name} | ${cells(row)} |`),
    '',
    ...Object.keys(bySize).flatMap((size) => [
      `## ${size}`,
      '',
      '| Examples | Measure | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...layoutRows(size),
      '',
    ]),
    '## Presses, keys, focus and colors',
    '',
    '| Window | Example | What is measured | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...Object.entries(byName).map(([name, row]) => `| ${name} | ${cells(row)} |`),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
