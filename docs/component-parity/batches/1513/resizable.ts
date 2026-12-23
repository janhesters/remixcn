// Compares Resizable on shadcn's page, in Nova, with two RemixCN builds, the
// one before #1513 and the one after it, in headless Chromium: the size and
// look of each example's parts as painted, how far beside a line a press with
// the mouse or a finger still moves it, what a press does where two lines
// cross, and what the keys do. It reaches ui.shadcn.com, so no check lane runs
// it.
//
// Usage: node docs/component-parity/batches/1513/resizable.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes resizable.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, CDPSession, Locator, Page } from 'playwright'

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
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
type Theme = 'light' | 'dark'
const places = viewports.flatMap((viewport) =>
  (['light', 'dark'] as const).map((theme) => ({ viewport, theme, at: `${viewport.name} ${theme}` })),
)
const spec = specs.find(({ name }) => name === 'resizable')!
const examples = spec.examples.filter((example) => example.shadcn && example.remixcn)

const styles: Record<string, Record<string, Row>> = {}
const presses: Record<string, Row> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

/** Opens the page and marks each example's outer group, so `[data-group="lead"]` finds it on every side. */
async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme = 'light') {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    isMobile: viewport.touch,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? '/docs/components/base/resizable' : '/docs/components/resizable/'
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(
    (count) => document.querySelectorAll('[role="separator"][aria-valuenow]').length >= count,
    examples.length,
    { timeout: 30_000 },
  )
  for (let example of examples) {
    let attribute = `data-example-${example.id}`
    let locate = example[side === 'shadcn' ? 'shadcn' : 'remixcn']!
    if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found')
      throw new Error(`${side}: no ${example.id}`)
    await page
      .locator(`[${attribute}] [data-slot="resizable-panel-group"]`)
      .first()
      .evaluate((group, id) => group.setAttribute('data-group', id), example.id)
  }
  // A handle has a value once its group runs, and a preview is inert until then.
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('[data-group] [role="separator"]')].every(
        (line) => line.hasAttribute('aria-valuenow') && !line.closest('[inert]'),
      ),
    undefined,
    { timeout: 30_000 },
  )
  let coarse = await page.evaluate(() => matchMedia('(pointer: coarse)').matches)
  if (coarse !== viewport.touch) throw new Error(`${viewport.name}: pointer: coarse is ${coarse}`)
  return page
}

const group = (page: Page, id: string) => page.locator(`[data-group="${id}"]`)
const line = (page: Page, id: string, index = 0) => group(page, id).locator('[role="separator"]').nth(index)
const show = (target: Locator) => target.evaluate((element) => element.scrollIntoView({ block: 'center' }))

/** The middle of the 1px line, on the window. */
async function center(target: Locator) {
  let box = (await target.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2, width: box.width, height: box.height }
}

/** Runs in the page: how the group, its panels and their labels measure. */
function readParts(root: Element) {
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let size = (element: Element) => {
    let box = element.getBoundingClientRect()
    return `${round(box.width)}×${round(box.height)}px`
  }
  let look = getComputedStyle(root)
  let parts: Record<string, string> = {
    'group size': size(root),
    'group border': `${look.borderTopWidth} ${look.borderTopStyle}`,
    'group corners': look.borderTopLeftRadius,
  }
  let top = root.getBoundingClientRect().top
  let position = 0
  for (let panel of root.querySelectorAll('[data-slot="resizable-panel"]')) {
    position++
    parts[`panel ${position} size`] = size(panel)
    let label = panel.querySelector('span')
    if (!label || panel.querySelector('[data-slot="resizable-panel"]')) continue
    let text = document.createRange()
    text.selectNodeContents(label)
    let style = getComputedStyle(label)
    let box = label.getBoundingClientRect()
    parts[`label ${position}`] = `${style.fontSize}, ${style.fontWeight}, on ${text.getClientRects().length} line(s)`
    parts[`label ${position}: its middle, from the top`] = `${round(box.top + box.height / 2 - top)}px`
  }
  return parts
}

/** Reads a line and its grip from the pixels of a picture around the grip, 2 pixels for each CSS pixel. */
async function readPaint(board: Page, source: Buffer, flat: boolean) {
  return board.evaluate(
    async ({ source, flat }) => {
      let image = new Image()
      image.src = source
      await image.decode()
      let canvas = document.createElement('canvas')
      ;[canvas.width, canvas.height] = [image.width, image.height]
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      // `along` runs on the line, `across` over it.
      let pixel = (along: number, across: number) =>
        [...context.getImageData(flat ? along : across, flat ? across : along, 1, 1).data].slice(0, 3)
      let [length, depth] = flat ? [image.width, image.height] : [image.height, image.width]
      let background = pixel(0, 0).join()
      let extent = (along: number) => {
        let painted = Array.from({ length: depth }, (_, across) => across).filter(
          (across) => pixel(along, across).join() !== background,
        )
        return painted.length ? [painted[0]!, painted.at(-1)! + 1] : [0, 0]
      }
      let [from, to] = extent(0) as [number, number]
      let middle = Math.floor(length / 2)
      let [gripFrom, gripTo] = extent(middle) as [number, number]
      let wide = Array.from({ length }, (_, along) => along).filter((along) => {
        let [start, end] = extent(along) as [number, number]
        return end - start > to - from
      })
      return {
        'line thickness': `${(to - from) / 2}px`,
        'line color': `rgb(${pixel(0, from).join(', ')})`,
        grip: wide.length ? `${(gripTo - gripFrom) / 2} by ${wide.length / 2}px` : 'none',
        'grip color': wide.length ? `rgb(${pixel(middle, gripFrom).join(', ')})` : 'none',
        'grip beside the line': wide.length ? `${(from - gripFrom) / 2}px and ${(gripTo - to) / 2}px` : 'none',
      }
    },
    { source: `data:image/png;base64,${source.toString('base64')}`, flat },
  )
}

async function readExamples(
  browser: Browser,
  board: Page,
  side: Side,
  { viewport, theme, at }: (typeof places)[number],
) {
  let page = await openPage(browser, side, viewport, theme)
  let note = (name: string, value: string) => (((styles[at] ??= {})[name] ??= {})[side] = value)
  let picture = async (id: string) => {
    let box = (await group(page, id).boundingBox())!
    let [width, height] = [viewport.touch ? 340 : 420, Math.ceil(box.height) + 24]
    let clip = { x: box.x + box.width / 2 - width / 2, y: box.y + box.height / 2 - height / 2, width, height }
    return page.screenshot({ clip: { ...clip, x: Math.max(0, clip.x) } })
  }
  let rest: Buffer[] = []
  for (let example of examples) {
    await show(group(page, example.id))
    await page.mouse.move(2, 2)
    for (let [name, value] of Object.entries(await group(page, example.id).evaluate(readParts)))
      note(`${example.title} | ${name}`, value)
    let count = await group(page, example.id).locator('[role="separator"]').count()
    // On a phone, shadcn's Sidebar label reaches under the grip.
    let labels = (visibility: string) =>
      group(page, example.id).evaluate((root, value) => {
        for (let label of root.querySelectorAll('span')) label.style.visibility = value
      }, visibility)
    await labels('hidden')
    for (let index = 0; index < count; index++) {
      let { x, y } = await center(line(page, example.id, index))
      let flat = (await line(page, example.id, index).getAttribute('aria-orientation')) === 'horizontal'
      let [width, height] = flat ? [40, 12] : [12, 40]
      let source = await page.screenshot({ clip: { x: x - width / 2, y: y - height / 2, width, height } })
      for (let [name, value] of Object.entries(await readPaint(board, source, flat)))
        note(`${example.title} | handle ${index + 1}: ${name}`, value)
      if (example.id === 'lead' && index === 0) {
        let clip = { x: x - 30, y: y - 80, width: 90, height: 100 }
        ;(shots[`closeup ${at}`] ??= {})[side] = await page.screenshot({ clip })
      }
    }
    await labels('')
    rest.push(await picture(example.id))
  }
  ;(shots[`rest ${at}`] ??= {})[side] = await draw(
    board,
    rest.map((source) => ({ source })),
  )
  let focused: Buffer[] = []
  for (let [id, index] of [
    ['lead', 0],
    ['lead', 1],
    ['handle', 0],
  ] as const) {
    let target = line(page, id, index)
    await target.focus()
    // A key makes it the keyboard's focus. Shift does nothing by itself.
    await page.keyboard.press('Shift')
    await show(group(page, id))
    await page.waitForTimeout(150)
    if (index === 0 && id === 'lead')
      note(
        'Lead preview | handle 1 focused',
        await target.evaluate((element) => {
          let { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(element)
          let shadow = /0px 0px 0px (\d+px)/.exec(boxShadow.replace(/rgba?\([^)]*\) 0px 0px 0px 0px,? ?/g, ''))?.[1]
          return outlineStyle === 'none' || !parseFloat(outlineWidth)
            ? `a ring of ${shadow}`
            : `an outline of ${outlineWidth}`
        }),
      )
    focused.push(await picture(id))
  }
  ;(shots[`focused ${at}`] ??= {})[side] = await draw(
    board,
    focused.map((source) => ({ source })),
  )
  await page.context().close()
}

/** One drag with the mouse, or a finger where the window has touch. */
async function dragFrom(page: Page, touch: CDPSession | undefined, x: number, y: number, dx: number, dy: number) {
  if (!touch) {
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + dx / 2, y + dy / 2)
    await page.mouse.move(x + dx, y + dy)
    await page.mouse.up()
  } else {
    let send = (type: 'touchStart' | 'touchMove', toX: number, toY: number) =>
      touch.send('Input.dispatchTouchEvent', { type, touchPoints: [{ x: toX, y: toY }] })
    await send('touchStart', x, y)
    for (let step = 1; step <= 3; step++) await send('touchMove', x + (dx * step) / 3, y + (dy * step) / 3)
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await page.waitForTimeout(40)
}

/** The run of whole pixels from the middle of the line where a press moved it, and any gap in it. */
function reach(moved: number[]) {
  if (!moved.length) return 'nowhere'
  let [from, to] = [Math.min(...moved), Math.max(...moved)]
  let gaps = Array.from({ length: to - from + 1 }, (_, index) => from + index).filter((at) => !moved.includes(at))
  return `${from} to ${to}px${gaps.length ? `, but not ${gaps.join(', ')}` : ''}`
}

const share = async (target: Locator) => Math.round(Number(await target.getAttribute('aria-valuenow')) * 10) / 10
/** Puts a line at a share of its group with the keys, in steps of 5%. */
async function place(target: Locator, flat: boolean, percent: number) {
  await target.press('Home')
  for (let step = 0; step < percent / 5; step++) await target.press(flat ? 'ArrowDown' : 'ArrowRight')
  await target.page().waitForTimeout(30)
}

async function readReach(browser: Browser, side: Side, viewport: Viewport, id: string, name: string) {
  let page = await openPage(browser, side, viewport)
  let touch = viewport.touch ? await page.context().newCDPSession(page) : undefined
  let target = line(page, id)
  let flat = (await target.getAttribute('aria-orientation')) === 'horizontal'
  // Whether a press `offset` pixels beside the line drags it. A finger that misses may scroll the page instead.
  let moves = async (offset: number, by: number) => {
    await show(group(page, id))
    let [from, at] = [await share(target), await center(target)]
    // Away from the grip.
    let [x, y] = flat ? [at.x + at.width / 4, at.y + offset] : [at.x + offset, at.y + at.height / 3]
    await dragFrom(page, touch, x, y, flat ? 0 : by, flat ? by : 0)
    return (await share(target)) !== from
  }
  for (let [what, percent, inward, last] of [
    ['Pixels beside the line where a press moves it', 25, 1, 20],
    ['The same with the first panel closed, counted into the group', 0, 1, 26],
    ['The same with the second panel closed, counted into the group', 100, -1, 26],
  ] as const) {
    let found: number[] = []
    for (let offset = -20; offset <= last; offset++) {
      if (percent === 100) {
        await target.press('End')
        await page.waitForTimeout(30)
      } else await place(target, flat, percent)
      if (await moves(offset * inward, inward * 30)) found.push(offset)
    }
    ;(presses[`${viewport.touch ? 'Finger' : 'Mouse'} | ${name} | ${what}`] ??= {})[side] = reach(found)
  }
  await page.context().close()
}

async function readCrossing(browser: Browser, side: Side, viewport: Viewport) {
  let page = await openPage(browser, side, viewport)
  let touch = viewport.touch ? await page.context().newCDPSession(page) : undefined
  let [outer, inner] = [line(page, 'lead', 0), line(page, 'lead', 1)]
  for (let [dx, dy] of [
    [-4, 0],
    [0, 0],
    [0, 3],
    [4, 0],
    [4, 4],
    [viewport.touch ? 14 : 8, 0],
    [0, viewport.touch ? 14 : 8],
  ] as const) {
    await place(outer, false, 50)
    await place(inner, true, 25)
    await show(group(page, 'lead'))
    let [x, y] = [(await center(outer)).x + dx, (await center(inner)).y + dy]
    let cursor = ''
    if (!touch) {
      await page.mouse.move(x, y)
      await page.waitForTimeout(80)
      cursor = await page.evaluate(([atX, atY]) => getComputedStyle(document.elementFromPoint(atX, atY)!).cursor, [
        x,
        y,
      ] as const)
    }
    await dragFrom(page, touch, x, y, 24, 24)
    let moved = [(await share(outer)) !== 50 ? 'the outer' : '', (await share(inner)) !== 25 ? 'the inner' : '']
    let name = `A drag ${dx}px across and ${dy}px down from where the lines cross moves`
    ;(presses[`${viewport.touch ? 'Finger' : 'Mouse'} | Lead preview | ${name}`] ??= {})[side] =
      `${moved.filter(Boolean).join(' and ') || 'nothing'}${cursor && `, cursor ${cursor}`}`
  }
  await page.context().close()
}

async function readKeys(browser: Browser, side: Side) {
  let page = await openPage(browser, side, viewports[0])
  // The inner line first, since the outer one's End closes the panel it's in.
  for (let [title, id, index, keys] of [
    ['Lead preview, inner', 'lead', 1, ['ArrowDown', 'ArrowUp', 'Home', 'ArrowDown', 'End']],
    ['Lead preview', 'lead', 0, ['ArrowRight', 'ArrowLeft', 'Home', 'ArrowRight', 'End']],
    ['Handle', 'handle', 0, ['ArrowRight', 'ArrowLeft', 'Home', 'ArrowRight', 'End']],
  ] as const) {
    let target = line(page, id, index)
    let seen: string[] = []
    for (let key of keys) {
      await target.press(key)
      await page.waitForTimeout(60)
      seen.push(`${key} ${Math.round(Number(await target.getAttribute('aria-valuenow')))}%`)
    }
    ;(presses[`Keys | ${title} | The first panel's share after each key`] ??= {})[side] = seen.join(', ')
  }
  let target = line(page, 'handle')
  await target.dblclick()
  ;(presses["Mouse | Handle | The first panel's share after a double click"] ??= {})[side] =
    `${Math.round(Number(await target.getAttribute('aria-valuenow')))}%`
  await show(group(page, 'handle'))
  let { x, y } = await center(target)
  let cursors: string[] = []
  await page.mouse.move(x, y + 40)
  await page.mouse.down()
  for (let to of [x + 30, x + 420, x - 300]) {
    await page.mouse.move(to, y + 40)
    await page.waitForTimeout(40)
    // The library shows a bound once a further move that way changes nothing.
    await page.mouse.move(to < x ? to - 5 : to + 5, y + 40)
    await page.waitForTimeout(80)
    cursors.push(await target.evaluate((element) => getComputedStyle(element).cursor))
  }
  await page.mouse.up()
  ;(presses['Mouse | Handle | Cursor while dragged, past the right end and past the left end'] ??= {})[side] =
    cursors.join(', ')
  await page.context().close()
}

/** Whether a handle takes presses from the links and buttons of the Collapsible example, which only RemixCN has. */
async function readNeighbors(browser: Browser, side: Side, viewport: Viewport) {
  let page = await openPage(browser, side, viewport)
  let folders = page.locator('#mail-folders')
  await show(folders)
  let covered = await folders.evaluate((panel) => {
    let handle = panel.parentElement!.querySelector('[role="separator"]')!
    let points = 0
    let taken = 0
    let room = Infinity
    for (let link of panel.querySelectorAll('a')) {
      let box = link.getBoundingClientRect()
      room = Math.min(room, handle.getBoundingClientRect().left - box.right)
      for (let x = box.left + 0.5; x < box.right; x++) {
        points++
        if (handle.contains(document.elementFromPoint(x, box.top + box.height / 2))) taken++
      }
    }
    return `${taken} of ${points} pixels across, ${Math.round(room)}px from the line`
  })
  ;(presses[`${viewport.touch ? 'Finger' : 'Mouse'} | Collapsible | Links the handle covers`] ??= {})[side] = covered
  await page.context().close()
}

/** Draws images onto one canvas, below each other or beside each other with a caption. */
async function draw(page: Page, columns: { title?: string; source: Buffer }[], caption?: string, scale = 1) {
  let data = await page.evaluate(
    async ({ columns, caption, scale }) => {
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
      canvas.width = gap + sum(images.map(({ width }) => width * scale + gap))
      canvas.height = 84 + Math.max(...images.map(({ height }) => height * scale)) + gap
      context.imageSmoothingEnabled = false
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(columns[index]!.title!, left, 68)
        context.drawImage(image, left, 84, image.width * scale, image.height * scale)
        left += image.width * scale + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      columns: columns.map(({ title, source }) => ({
        title,
        source: `data:image/png;base64,${source.toString('base64')}`,
      })),
      caption,
      scale,
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const board = await browser.newPage()
const jobs = [
  // The finger's jobs wait the longest, so they start first.
  ...viewports
    .toReversed()
    .flatMap((viewport) =>
      sides.flatMap((side) => [
        () => readReach(browser, side, viewport, 'handle', 'Handle'),
        () => readReach(browser, side, viewport, 'vertical', 'Vertical'),
        () => readCrossing(browser, side, viewport),
      ]),
    ),
  ...places.flatMap((place) => sides.map((side) => () => readExamples(browser, board, side, place))),
  ...sides.map((side) => () => readKeys(browser, side)),
  ...viewports.flatMap((viewport) =>
    (['before', 'after'] as const).map((side) => () => readNeighbors(browser, side, viewport)),
  ),
]
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let [name, row] of Object.entries(shots))
  writeFileSync(
    join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`),
    await draw(
      board,
      sides.map((side) => ({ title: titles[side], source: row[side]! })),
      `Resizable, ${name}`,
      name.startsWith('closeup') ? 3 : 1,
    ),
  )
await browser.close()

const order = places.map(({ at }) => at)
const inOrder = Object.fromEntries(
  order.map((at) => [
    at,
    Object.fromEntries(
      Object.entries(styles[at]!)
        .map(([name, row]) => [name, Object.fromEntries(sides.map((side) => [side, row[side]]))] as const)
        .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true })),
    ) as Record<string, Row>,
  ]),
)
const byPress = Object.fromEntries(
  Object.entries(presses)
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([name, row]) => [name, Object.fromEntries(sides.map((side) => [side, row[side]]))]),
) as Record<string, Row>
writeFileSync(
  join(out, 'resizable.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      styles: inOrder,
      presses: byPress,
    },
    null,
    1,
  )}\n`,
)

/** Whether two readings agree. The browser paints a translucent line on a pixel's edge up to one step of 255 apart. */
function same(a = '-', b = '-') {
  let [left, right] = [a.match(/^rgb\((.*)\)$/)?.[1], b.match(/^rgb\((.*)\)$/)?.[1]]
  if (!left || !right) return a === b
  let channels = right.split(', ')
  return left.split(', ').every((channel, index) => Math.abs(Number(channel) - Number(channels[index])) <= 1)
}

/** The measures `wanted` picks, with the examples that read alike in the same sizes and themes on one line. */
function rows(wanted: (row: Row) => boolean) {
  let lines = new Map<string, Map<string, string[]>>()
  for (let at of order)
    for (let [name, row] of Object.entries(inOrder[at]!)) {
      if (!wanted(row)) continue
      let [example, part] = name.split(' | ') as [string, string]
      let id = `${part} | ${sides.map((side) => row[side] ?? '-').join(' | ')}`
      let found = lines.get(id) ?? new Map<string, string[]>()
      lines.set(id, found.set(example, [...(found.get(example) ?? []), at]))
    }
  return [...lines].flatMap(([id, found]) =>
    [...Map.groupBy(found, ([, ats]) => (ats.length === order.length ? 'all' : ats.join(', ')))].map(
      ([ats, matching]) => `| ${matching.map(([example]) => example).join(', ')} | ${ats} | ${id} |`,
    ),
  )
}
const header = [
  '| Examples | Size and theme | Measure | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Resizable beside shadcn's Nova, before and after #1513",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'Lines and grips are read from the painted pixels, at two pixels for each CSS pixel. Colors one step of 255 apart count as the same.',
    '',
    '## Presses and keys',
    '',
    "Real drags of 30px, one from each whole pixel, from 20px before the middle of the line to 20px after it, and to 26px at the edges of the group. On the phone, a finger drags. Chromium counts a finger a few pixels beside an element as on it, which adds to the 12px RemixCN's handle covers. shadcn's library measures from the finger itself. Where a reading leaves pixels out, the browser took the finger for a scroll and canceled the drag.",
    '',
    '| With | Example | What is measured | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...Object.entries(byPress).map(
      ([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? '-').join(' | ')} |`,
    ),
    '',
    '## Changed',
    '',
    ...header,
    ...rows((row) => !same(row.before, row.after)),
    '',
    '## The same before and after, and different from Nova',
    '',
    ...header,
    ...rows((row) => same(row.before, row.after) && !same(row.after, row.shadcn)),
    '',
    '## The same as Nova before and after',
    '',
    ...header,
    ...rows((row) => same(row.before, row.after) && same(row.after, row.shadcn)),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
