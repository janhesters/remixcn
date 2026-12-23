// Compares Item with shadcn's Nova style on two RemixCN builds, the one before
// #1509 and the one after it, in headless Chromium at 1280×800 with a mouse and
// 390×844 with touch, in light and dark. It gives each example of the three
// docs pages one width and the pinned Inter, so only Item's own style can
// differ, then reads its parts, their hover and keyboard focus, the pixels that
// take a press, and what a press at each edge, Enter and Space do. It also
// reads shadcn's own matrix of variants and sizes in Nova, and the Item rows of
// the Combobox, Progress, Select and Spinner pages. It reaches ui.shadcn.com,
// so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1509/item.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes item.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, ElementHandle, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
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
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
] as const
type Viewport = (typeof viewports)[number]
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

/** Each example's column on a wide window, as shadcn's classes set it. A phone gives every one the 260px of shadcn's own page. */
const columns: Record<string, number> = {
  lead: 448,
  variant: 448,
  size: 448,
  icon: 512,
  avatar: 512,
  image: 448,
  group: 384,
  header: 576,
  link: 448,
  rtl: 448,
}
const phoneColumn = 260

const parts = ['item', 'item-media', 'item-content', 'item-title', 'item-description', 'item-actions', 'item-header']
type Reading = Record<string, string>
type PerSide<Value> = Partial<Record<Side, Value>>
interface Row {
  name: string
  rest: PerSide<Reading>
  hover: PerSide<Reading>
  focus: PerSide<Reading>
  use: PerSide<Reading>
}
const record: Record<string, Record<string, Row[]>> = {}
const shots: Record<string, PerSide<Record<string, Buffer>>> = {}
const others: Record<string, Record<string, PerSide<Reading[]>>> = {}
const modes: Record<string, Reading> = {}
const matrix: PerSide<Record<string, string[]>> = {}
const builds = new Set<string>()

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function read(element: Element): Reading {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    context.clearRect(0, 0, 1, 1)
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let style = getComputedStyle(element)
  let round = (value: number) => String(Math.round(value * 100) / 100)
  let box = element.getBoundingClientRect()
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
  return {
    width: `${round(box.width)}px`,
    height: `${round(box.height)}px`,
    padding: style.padding,
    gap: style.gap.replace('normal', '0px'),
    'font size': style.fontSize,
    'line height': style.lineHeight.replace(/\d+\.\d{3,}/g, (value) => round(Number(value))),
    border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`,
    radius: style.borderRadius,
    fill: rgb(style.backgroundColor),
    text: rgb(style.color),
    shadow: shadow.join(' and ') || 'none',
    outline:
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? 'none'
        : `${style.outlineWidth} ${rgb(style.outlineColor)} ${style.outlineOffset} away`,
    'color change': style.transitionDuration.split(',')[0]!,
  }
}

/** Runs in the page: the box in which a press lands on the row, found by asking the page point by point. */
function pressArea(element: Element) {
  let box = element.getBoundingClientRect()
  let takes = (x: number, y: number) => element.contains(document.elementFromPoint(x, y))
  let span = (length: number, inside: (offset: number) => boolean) => {
    let count = 0
    for (let offset = -length; offset <= length; offset += 0.5) if (inside(offset)) count++
    return count / 2
  }
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  return `${Math.round(span(box.width, (offset) => takes(middleX + offset, middleY)))}×${Math.round(
    span(box.height, (offset) => takes(middleX, middleY + offset)),
  )}px`
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frame()
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    for (let animation of running) animation.finish()
    await frame()
  })
const blur = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
const center = (handle: ElementHandle) =>
  handle.evaluate((element) => (element as Element).scrollIntoView({ block: 'center', behavior: 'instant' }))

const cache = createFileCache()

async function open(browser: Browser, side: Side, path: string, viewport: Viewport) {
  // One origin serves each build's files, so the cache may keep shadcn's alone.
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: viewport.name === 'phone',
    bypassCSP: true,
  })
  if (side === 'shadcn') await context.route('**/*', cache)
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 90_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.addStyleTag({
    content: `@font-face { font-family: Measured; src: url(data:font/woff2;base64,${inter}); font-weight: 100 900 }
      [data-measured], [data-measured] *, [role="menu"] *, [role="listbox"] * { font-family: Measured, sans-serif !important }`,
  })
  if (side !== 'shadcn')
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'), null, { timeout: 60_000 })
  await page.waitForTimeout(1500)
  return { page, close: () => context.close() }
}

const attributeOf = (id: string) => `data-measured-${id}`

/** Gives an example's column its width, and marks it. */
async function prepare(page: Page, component: string, id: string, side: Side, width?: number) {
  let example = specs.find(({ name }) => name === component)!.examples.find((one) => one.id === id)!
  await locatePreview(page, side === 'shadcn' ? example.shadcn! : example.remixcn!, attributeOf(id), '*')
  await page.evaluate(
    ({ attribute, width }) => {
      let preview = document.querySelector(`[${attribute}]`)!
      preview.setAttribute('data-measured', '')
      let items = [...preview.querySelectorAll('[data-slot="item"]')]
      if (!items.length || width === undefined) return
      let column = items[0]!.parentElement!
      while (!items.every((item) => column.contains(item))) column = column.parentElement!
      column.style.cssText += `; width: ${width}px; max-width: none; flex: none`
      column.setAttribute(`${attribute}-column`, '')
    },
    { attribute: attributeOf(id), width },
  )
  return example.title
}

async function picture(page: Page, selector: string, popup?: string) {
  let clip = await page.evaluate(
    ([selector, popup]) => {
      let shown = [selector, popup].filter(Boolean).flatMap((one) => [...document.querySelectorAll(one!)])
      let boxes = shown.filter((element) => element.checkVisibility()).map((element) => element.getBoundingClientRect())
      let [left, top] = [Math.min(...boxes.map((box) => box.left)), Math.min(...boxes.map((box) => box.top))]
      let [right, bottom] = [Math.max(...boxes.map((box) => box.right)), Math.max(...boxes.map((box) => box.bottom))]
      return { x: Math.max(0, left - 8), y: Math.max(0, top - 8), width: right - left + 16, height: bottom - top + 16 }
    },
    [selector, popup] as const,
  )
  return page.screenshot({ clip })
}

/** Counts the clicks a row gets from a pointer or a finger at each edge, and from Enter and Space. */
async function useIt(page: Page, handle: ElementHandle<HTMLElement>, touch: boolean): Promise<Reading> {
  await handle.evaluate((element) => {
    element.dataset.clicks = '0'
    element.addEventListener(
      'click',
      (event) => {
        event.preventDefault()
        event.stopPropagation()
        element.dataset.clicks = String(Number(element.dataset.clicks) + 1)
      },
      { capture: true },
    )
    // Space scrolls the page on a link, and the next press would land while it moves.
    element.addEventListener('keydown', (event) => event.key === ' ' && event.preventDefault())
  })
  let clicks = () =>
    handle.evaluate((element) => {
      let count = element.dataset.clicks!
      element.dataset.clicks = '0'
      return count
    })
  let area = await handle.evaluate(pressArea)
  let box = (await handle.boundingBox())!
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  // A browser rounds a finger's place to a whole pixel, so each press lands on the first one wholly inside its edge.
  for (let [x, y] of [
    [Math.ceil(box.x) + 1, middleY],
    [Math.floor(box.x + box.width) - 2, middleY],
    [middleX, Math.ceil(box.y) + 1],
    [middleX, Math.floor(box.y + box.height) - 2],
  ] as const) {
    if (touch) await page.touchscreen.tap(x, y)
    else await page.mouse.click(x, y)
  }
  let edges = await clicks()
  let keys: string[] = []
  for (let key of ['Enter', 'Space']) {
    await handle.focus()
    await page.keyboard.press(key)
    keys.push(await clicks())
  }
  await blur(page)
  return { 'press area': area, 'presses from its 4 edges': edges, 'from Enter': keys[0]!, 'from Space': keys[1]! }
}

async function readItemPage(browser: Browser, side: Side, viewport: Viewport) {
  let { page, close } = await open(
    browser,
    side,
    side === 'shadcn' ? '/docs/components/base/item' : '/docs/components/item/',
    viewport,
  )
  try {
    let phone = viewport.name === 'phone'
    let titles = new Map<string, string>()
    for (let [id, width] of Object.entries(columns))
      titles.set(id, await prepare(page, 'item', id, side, phone ? phoneColumn : width))
    await prepare(page, 'item', 'dropdown', side)
    await page.evaluate(() => document.fonts.load('500 14px Measured'))
    for (let theme of themes) {
      await page.emulateMedia({ colorScheme: theme })
      let key = `${viewport.name} ${theme}`
      let rows = (record[key] ??= {})
      let pictures: Record<string, Buffer> = ((shots[key] ??= {})[side] = {})
      for (let [id, title] of titles) {
        let column = `[${attributeOf(id)}-column]`
        let handles = (await page
          .locator(
            `${column} :is(${parts.map((part) => `[data-slot="${part}"]`).join(', ')}), ${column}[data-slot="item-group"]`,
          )
          .filter({ visible: true })
          .elementHandles()) as ElementHandle<HTMLElement>[]
        await page.mouse.move(2, 2)
        await center((await page.$(column))!)
        await settle(page)
        pictures[title] = await picture(page, column)
        let list = (rows[title] ??= [])
        let seen: Record<string, number> = {}
        for (let [index, handle] of handles.entries()) {
          let slot = await handle.evaluate((element) => element.dataset.slot!.replace('item-', ''))
          seen[slot] = (seen[slot] ?? 0) + 1
          let row = (list[index] ??= { name: `${slot} ${seen[slot]}`, rest: {}, hover: {}, focus: {}, use: {} })
          row.rest[side] = await handle.evaluate(read)
          if (slot !== 'item' || !(await handle.evaluate((element) => element.matches('a')))) continue
          await center(handle)
          if (!phone) {
            await handle.hover()
            await settle(page)
            row.hover[side] = await handle.evaluate(read)
            await page.mouse.move(2, 2)
          }
          // A key press first, so the focus counts as the keyboard's.
          await page.keyboard.press('Shift')
          await handle.evaluate((element) => element.focus({ preventScroll: true }))
          await settle(page)
          row.focus[side] = await handle.evaluate(read)
          if (id === 'link' && !pictures[`${title}, focused`])
            pictures[`${title}, focused`] = await picture(page, column)
          await blur(page)
          if (theme === 'light') row.use[side] = await useIt(page, handle, phone)
        }
      }
      let trigger = page.locator(`[${attributeOf('dropdown')}] [aria-haspopup="menu"]`)
      await trigger.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await trigger.click()
      await page.locator('[role="menu"]').filter({ visible: true }).waitFor()
      await page.mouse.move(2, 2)
      await settle(page)
      pictures['Dropdown, open'] = await picture(
        page,
        `[${attributeOf('dropdown')}] [aria-haspopup="menu"]`,
        '[role="menu"]',
      )
      let inMenu = await page.locator('[role="menu"] [data-slot="item"]').first().evaluate(read)
      ;(rows['Dropdown, open'] ??= [{ name: 'item 1', rest: {}, hover: {}, focus: {}, use: {} }])[0]!.rest[side] =
        inMenu
      await page.keyboard.press('Escape')
      await settle(page)
    }
    if (side !== 'after' || phone) return
    // What only some readers ask for: the row at rest and focused.
    let link = (await page.$(`[${attributeOf('link')}-column] a:last-child`))!
    for (let theme of themes) {
      for (let [name, media] of Object.entries({
        'more contrast': { contrast: 'more' },
        'forced colors': { forcedColors: 'active' },
        'reduced motion': { reducedMotion: 'reduce' },
      } as const)) {
        await page.emulateMedia({
          colorScheme: theme,
          contrast: 'no-preference',
          forcedColors: 'none',
          reducedMotion: 'no-preference',
          ...media,
        })
        await blur(page)
        await settle(page)
        let rest = await link.evaluate(read)
        await page.keyboard.press('Shift')
        await link.evaluate((element) => (element as HTMLElement).focus())
        await settle(page)
        let focus = await link.evaluate(read)
        modes[`${name}, ${theme}`] = {
          border: rest.border!,
          'focused border': focus.border!,
          'focused outline': focus.outline!,
          'color change': rest['color change']!,
        }
      }
    }
  } finally {
    await close()
  }
}

/** The first Item rows of another component, once its list is open. */
async function readOther(browser: Browser, side: Side, viewport: Viewport) {
  let nova = (name: string) => `/preview/base/${name}-example?preset=b0`
  let docs = (name: string) => (side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`)
  let scoped = async (page: Page, component: string, id: string) => {
    await prepare(page, component, id, side)
    return page.locator(`[${attributeOf(id)}]`)
  }
  let pages: Record<string, { path: string; rows: (page: Page) => Promise<ReturnType<Page['locator']>> }> = {
    Spinner: { path: docs('spinner'), rows: (page) => scoped(page, 'spinner', 'lead') },
    Combobox: {
      path: docs('combobox'),
      rows: async (page) => {
        let example = await scoped(page, 'combobox', 'custom-items')
        await example.locator('input[role="combobox"]').first().click()
        await page.keyboard.press('ArrowDown')
        return page.locator('[role="listbox"]').filter({ visible: true })
      },
    },
    Progress: {
      path: side === 'shadcn' ? nova('progress') : docs('progress'),
      rows: async (page) =>
        side === 'shadcn' ? page.locator('body') : page.locator('[role="list"][aria-label="Uploads"]').first(),
    },
    Select: {
      path: side === 'shadcn' ? nova('select') : docs('select'),
      rows: async (page) =>
        side === 'shadcn'
          ? page.locator('[data-slot="select-trigger"]').filter({ hasText: 'Starter' })
          : page.getByRole('combobox', { name: 'Subscription plan' }).filter({ visible: true }).first(),
    },
  }
  for (let [component, { path, rows }] of Object.entries(pages)) {
    let { page, close } = await open(browser, side, path, viewport)
    try {
      for (let theme of themes) {
        await page.emulateMedia({ colorScheme: theme })
        await settle(page)
        let within = await rows(page)
        let item = within.locator('[data-slot="item"]').first()
        await item.waitFor()
        await settle(page)
        let readings = [await item.evaluate(read)]
        let description = item.locator('[data-slot="item-description"]')
        if (await description.count()) readings.push(await description.first().evaluate(read))
        ;((others[component] ??= {})[`${viewport.name} ${theme}`] ??= {})[side] = readings
        await page.keyboard.press('Escape')
      }
    } finally {
      await close()
    }
  }
}

/** Every variant at every size: shadcn's own Nova page beside RemixCN's Variants and sizes. */
async function readMatrix(browser: Browser, side: Side) {
  let { page, close } = await open(
    browser,
    side,
    side === 'shadcn' ? '/preview/base/item-example?preset=b0' : '/docs/components/item/',
    viewports[0],
  )
  try {
    let readings = await page.locator('[data-slot="item"]').filter({ visible: true }).elementHandles()
    let found: Record<string, string[]> = {}
    for (let handle of readings) {
      let [variant, size] = await handle.evaluate((element) => [
        (element as Element).getAttribute('data-variant'),
        (element as Element).getAttribute('data-size'),
      ])
      let text = await handle.$('[data-slot="item-description"]')
      if (!text) continue
      let [row, description] = [await handle.evaluate(read), await text.evaluate(read)]
      let title = await handle.$('[data-slot="item-title"]')
      let titleLine = (await title!.evaluate(read))['line height']
      let line = [
        row.padding,
        row.gap,
        row.border,
        row.radius,
        row.fill,
        `${description['font size']} on ${description['line height']}`,
        `${titleLine} title lines`,
      ].join('; ')
      let known = (found[`${variant} ${size}`] ??= [])
      if (!known.includes(line)) known.push(line)
    }
    matrix[side] = found
  } finally {
    await close()
  }
}

/** Draws every example as a row, with the three sides beside each other at one scale. */
async function writePicture(browser: Browser, key: string) {
  let sources = shots[key]!
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, scale, dark }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, sources }) => ({ name, images: await Promise.all(sources.map(load)) })),
      )
      let [gap, label] = [24, 130]
      let widths = titles.map((_, column) => Math.max(...loaded.map(({ images }) => images[column]!.width * scale)))
      let heights = loaded.map(({ images }) => Math.max(...images.map((image) => image.height * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#0a0a0a' : '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
      context.font = '600 16px sans-serif'
      context.fillText(caption, 4, 20)
      let left = label
      for (let [column, title] of titles.entries()) {
        context.fillText(title, left, 46)
        left += widths[column]! + gap
      }
      let top = 56
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 4, top + 24, label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          context.drawImage(image, left, top, image.width * scale, image.height * scale)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      caption: `Item, ${key}`,
      dark: key.endsWith('dark'),
      scale: 0.75,
      titles: ['shadcn, Nova', 'RemixCN before', 'RemixCN after'],
      rows: Object.keys(sources.shadcn!).map((name) => ({
        name,
        sources: sides.map((side) => `data:image/png;base64,${sources[side]![name]!.toString('base64')}`),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', `item-${key.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

const browser = await chromium.launch()
const jobs = sides.flatMap((side) => [
  ...viewports.flatMap((viewport) => [
    () => readItemPage(browser, side, viewport),
    () => readOther(browser, side, viewport),
  ]),
  () => readMatrix(browser, side),
])
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const order = viewports.flatMap(({ name }) => themes.map((theme) => `${name} ${theme}`))
await Promise.all(order.map((key) => writePicture(browser, key)))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'item.json'),
  `${JSON.stringify({
    captured,
    builds: refs,
    matrix,
    modes,
    others,
    readings: Object.fromEntries(order.map((key) => [key, record[key]])),
  })
    .replaceAll('{"name"', '\n{"name"')
    .replaceAll(/"((?:desktop|phone) (?:light|dark))":\{"(?=Lead)/g, '\n"$1":{"')}\n`,
)

/** Joins the parts, widths and themes that read the same, so each difference is one line. `item.json` names them all. */
function table(state: 'rest' | 'hover' | 'focus' | 'use', wanted: (values: string[], property: string) => boolean) {
  let joined = new Map<string, Map<string, string[]>>()
  for (let key of order) {
    for (let [example, list] of Object.entries(record[key]!)) {
      for (let row of list) {
        for (let property of Object.keys(row[state].after ?? {})) {
          let cells = sides.map((side) => row[state][side]?.[property] ?? 'not there')
          if (!wanted(cells, property)) continue
          let places = joined.get(`${property} | ${cells.join(' | ')}`) ?? new Map<string, string[]>()
          places.set(`${example}, ${row.name}`, [...(places.get(`${example}, ${row.name}`) ?? []), key])
          joined.set(`${property} | ${cells.join(' | ')}`, places)
        }
      }
    }
  }
  let lines = [...joined].map(([cells, places]) => {
    let names = [...places.keys()]
    let where = [...new Set([...places.values()].flat())]
    let shown = names.length > 5 ? `${names.slice(0, 4).join('; ')}; and ${names.length - 4} more` : names.join('; ')
    return `| ${shown} | ${cells} | ${where.length === 4 ? 'all' : where.join(', ')} |`
  })
  return [
    '| Parts | Property | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- | --- |',
    ...lines,
  ]
}
const near = (one: string, other: string) => {
  let [left, right] = [parseFloat(one), parseFloat(other)]
  return one === other || (/^[\d.]+px$/.test(one) && /^[\d.]+px$/.test(other) && Math.abs(left - right) < 0.5)
}
const variants = Object.keys(matrix.shadcn ?? {})

writeFileSync(
  join(out, 'summary.md'),
  [
    "# Item beside shadcn's Nova, before and after #1509",
    '',
    `Captured ${captured}. shadcn: ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    `Each example has one width on all three pages, shadcn's own on a wide window and ${phoneColumn}px on the phone, and the same Inter. \`item.json\` has every value.`,
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...table('rest', ([shadcn, before, after]) => near(shadcn!, after!) && !near(before!, after!)),
    '',
    '## Still different from shadcn at rest',
    '',
    ...table('rest', ([shadcn, , after], property) => property !== 'width' && !near(shadcn!, after!)),
    '',
    '## Every variant and size',
    '',
    "Items with a description, on shadcn's own page of them in Nova and on RemixCN's Item page: padding; gap; border; corners; fill; description; title.",
    '',
    '| Variant and size | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...variants.map(
      (name) => `| ${name} | ${sides.map((side) => matrix[side]?.[name]?.join('<br>') ?? 'not there').join(' | ')} |`,
    ),
    '',
    '## Under the pointer',
    '',
    ...table('hover', (_, property) => ['fill', 'border'].includes(property)),
    '',
    '## With keyboard focus',
    '',
    ...table('focus', (_, property) => ['border', 'shadow', 'outline'].includes(property)),
    '',
    '## Where a press lands on a link row',
    '',
    'The box in which a press lands, then real presses on the first whole pixel inside each edge, by mouse on the wide window and by touch on the phone, and with the keys.',
    '',
    ...table('use', () => true),
    '',
    "## Item in other components' examples",
    '',
    '| Component | Part | Property | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...Object.entries(others).flatMap(([component, places]) => {
      let lines = new Map<string, string[]>()
      for (let place of order)
        for (let [index, part] of ['item', 'description'].entries())
          for (let property of ['height', 'padding', 'gap', 'radius', 'fill', 'font size', 'line height']) {
            let cells = sides.map((side) => places[place]?.[side]?.[index]?.[property])
            if (cells.some((cell) => cell === undefined)) continue
            let line = `${component} | ${part} | ${property} | ${cells.join(' | ')}`
            lines.set(line, [...(lines.get(line) ?? []), place])
          }
      return [...lines].map(([line, where]) => `| ${line} | ${where.length === 4 ? 'all' : where.join(', ')} |`)
    }),
    '',
    '## For readers who ask for it, after',
    '',
    "Link's outlined row at 1280×800.",
    '',
    '| Asked for | Border | Focused border | Focused outline | Color change |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(modes).map(([name, reading]) => `| ${name} | ${Object.values(reading).join(' | ')} |`),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
