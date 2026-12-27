// Compares where a drawer's title and description sit in shadcn's Nova style
// and on two RemixCN builds, before and after #1638, in headless Chromium.
// shadcn's docs page draws Drawer in Rhea, so the reference is its own example
// page with the default preset, which is Nova. It reads the drawn text itself,
// on all four edges, at 390, 767, 768 and 1280px and in both text directions,
// then the focus and the swipes of the bottom drawer. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1638/headers.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes headers.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, ElementHandle, Page } from 'playwright'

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

const sites = ['shadcn', 'before', 'after'] as const
type Site = (typeof sites)[number]
const reference = `${values.shadcn}/preview/base/drawer-example?preset=b0`
const urls: Record<Site, string> = {
  shadcn: reference,
  before: new URL('/docs/components/drawer/', values.before).href,
  after: new URL('/docs/components/drawer/', values.after).href,
}
const titles: Record<Site, string> = {
  shadcn: 'shadcn example (Nova)',
  before: 'RemixCN before',
  after: 'RemixCN after',
}
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const widths = [390, 767, 768, 1280]
const directions = ['ltr', 'rtl'] as const
/** Each edge, and what shadcn's page calls its trigger. */
const edges = { top: 'Up', right: 'Right', bottom: 'Down', left: 'Left' } as const
type Edge = keyof typeof edges

type Table = 'headers' | 'boxes' | 'use' | 'overrides'
const tables: Record<Table, Record<string, Partial<Record<Site, string>>>> = {
  headers: {},
  boxes: {},
  use: {},
  overrides: {},
}
const shots: Record<string, Partial<Record<Site, Buffer>>> = {}
const builds = new Set<string>()
// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const loadInter = (file: string) => {
  let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
  document.fonts.add(face)
  void face.load()
}

type Download = { status: number; headers: Record<string, string>; body: Buffer }
const downloads = new Map<string, Promise<Download>>()
/** Loads each file of shadcn's page once for all its pages, since every context starts with an empty cache. */
async function shareDownloads(context: BrowserContext) {
  await context.route(`${values.shadcn}/**`, async (route) => {
    let url = route.request().url()
    if (route.request().method() !== 'GET' || url.includes('/_vercel/')) return route.abort()
    if (!downloads.has(url)) {
      let load = async () => {
        let response = await fetch(url, { signal: AbortSignal.timeout(40_000) })
        let headers = Object.fromEntries(response.headers)
        // fetch() already unpacked the body.
        delete headers['content-encoding']
        delete headers['content-length']
        return { status: response.status, headers, body: Buffer.from(await response.arrayBuffer()) }
      }
      downloads.set(url, load().catch(load))
    }
    // A page that closed meanwhile needs no answer.
    await downloads.get(url)!.then(
      (download) => route.fulfill(download).catch(() => undefined),
      () => route.abort().catch(() => undefined),
    )
  })
}

/** What one page reads: its site, window and theme, and where its values go. */
interface Visit {
  page: Page
  site: Site
  viewport: Viewport
  theme: Theme
  note(table: Table, property: string, value: string): void
  picture(state: string): Promise<void>
}

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function visit(
  browser: Browser,
  site: Site,
  viewport: Viewport,
  theme: Theme,
  job: (visit: Visit) => Promise<void>,
) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  try {
    if (site === 'shadcn') await shareDownloads(context)
    else await context.addInitScript(loadInter, inter)
    let page = await context.newPage()
    page.setDefaultTimeout(12_000)
    // shadcn's page may hold its load event back for long, so what the drawers need is waited for below.
    let response = await page.goto(urls[site], { waitUntil: 'domcontentloaded', timeout: 45_000 })
    if (!response?.ok()) throw new Error(String(response?.status()))
    if (site === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    // React keeps an element's props on it once it hydrated.
    if (site === 'shadcn')
      await page.waitForFunction(
        () => {
          let triggers = [...document.querySelectorAll('[data-slot="drawer-trigger"]')]
          return (
            triggers.length > 0 &&
            triggers.every((one) => Object.keys(one).some((key) => key.startsWith('__reactProps')))
          )
        },
        null,
        { timeout: 45_000 },
      )
    else
      await page.waitForFunction(
        () =>
          document.querySelector('[data-docs-preview]') !== null &&
          !document.querySelector('[data-docs-preview] [inert]'),
      )
    await page.evaluate(() => document.fonts.ready)
    await job({
      page,
      site,
      viewport,
      theme,
      note: (table, property, value) =>
        void ((tables[table][`${property} | ${viewport.name} ${theme}`] ??= {})[site] = value),
      picture: async (state) => {
        ;(shots[`${state}, ${viewport.name} ${theme}`] ??= {})[site] = await page.screenshot()
      },
    })
  } catch (error) {
    throw new Error(`${job.name} on ${site}, ${viewport.name} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

const drawersOf = (page: Page) => page.locator('[data-slot="drawer-popup"]').filter({ visible: true })
const isOpen = async (page: Page) => ((await drawersOf(page).count()) ? 'open' : 'closed')
const settle = (page: Page) =>
  page.evaluate(async () => {
    let frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frames()
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1500)),
    ])
    await frames()
  })

/** Opens an example's drawer as a reader does: Enter on the desktop, a tap on the phone. */
async function openDrawer({ page, site, viewport }: Visit, example: 'size' | 'handle', edge: Edge) {
  let card = { size: 'Custom Width and Height', handle: 'Swipe Handle' }[example]
  let preview = { size: 'DrawerCustomSize', handle: 'DrawerWithSwipeHandle' }[example]
  let button =
    site === 'shadcn'
      ? page
          .locator('div')
          .filter({ has: page.getByText(card, { exact: true }) })
          .filter({ has: page.locator('[data-slot="drawer-trigger"]') })
          .last()
          .locator('[data-slot="drawer-trigger"]')
          .filter({ hasText: new RegExp(`^${edges[edge]}$`, 'i') })
      : page
          .locator(`[data-docs-example="${preview}"] [data-docs-preview] button`)
          .filter({ visible: true, ...(example === 'size' && { hasText: new RegExp(`^${edge}$`, 'i') }) })
  // The element itself, since an open drawer hides it from the roles a locator searches.
  let trigger = (await button.first().elementHandle()) as ElementHandle<HTMLElement>
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (viewport.touch) await trigger.tap()
  else {
    await trigger.focus()
    await page.keyboard.press('Enter')
  }
  await drawersOf(page).last().waitFor()
  await settle(page)
  return drawersOf(page).last()
}
async function close(page: Page) {
  await page.keyboard.press('Escape')
  await settle(page)
  await drawersOf(page).first().waitFor({ state: 'hidden' })
}

/** Runs in the page: where the title and the description's drawn text sit in the header, and the header's box. */
function readHeader(panel: Element) {
  let header = panel.querySelector('[data-slot="drawer-header"]')!
  let { paddingLeft, paddingRight, padding, rowGap } = getComputedStyle(header)
  let box = header.getBoundingClientRect()
  let round = (value: number) => Math.round(value * 10) / 10
  let place = (slot: string) => {
    let range = document.createRange()
    range.selectNodeContents(header.querySelector(`[data-slot="drawer-${slot}"]`)!)
    let text = range.getBoundingClientRect()
    let left = text.left - box.left - Number.parseFloat(paddingLeft)
    let right = box.right - text.right - Number.parseFloat(paddingRight)
    if (Math.abs(left - right) <= 1) return 'centered'
    return left < right ? `left, ${round(left)}px in` : `right, ${round(right)}px in`
  }
  let [title, description] = [place('title'), place('description')]
  return { text: title === description ? title : `title ${title}, description ${description}`, padding, gap: rowGap }
}

/** The headers on every edge, at each width and in both directions, and their pictures. */
async function readHeaders(on: Visit) {
  let { page, viewport, theme, note, picture } = on
  for (let direction of directions) {
    await page.evaluate((dir) => (document.documentElement.dir = dir), direction)
    for (let edge of Object.keys(edges) as Edge[]) {
      let panel = await openDrawer(on, 'size', edge)
      if (edge === 'top' || edge === 'bottom')
        await picture(`${edge} drawer${direction === 'rtl' ? ' in right-to-left text' : ''}`)
      let own = await panel.evaluate(readHeader)
      if (direction === 'ltr') {
        note('boxes', `${edge}, padding`, own.padding)
        note('boxes', `${edge}, gap`, own.gap)
      }
      for (let width of widths) {
        await page.setViewportSize({ width, height: viewport.height })
        await settle(page)
        note('headers', `${edge}, ${direction}, ${width}px`, (await panel.evaluate(readHeader)).text)
      }
      await page.setViewportSize({ width: viewport.width, height: viewport.height })
      await close(page)
    }
  }
  await page.evaluate(() => (document.documentElement.dir = 'ltr'))
  let panel = await openDrawer(on, 'size', 'bottom')
  await page.keyboard.press('Shift')
  await panel.getByRole('button', { name: 'Close' }).focus()
  await settle(page)
  await picture('bottom drawer with a focused button')
  await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
  await settle(page)
  note('overrides', 'Forced colors, bottom', (await panel.evaluate(readHeader)).text)
  await picture('bottom drawer in forced colors')
  await page.emulateMedia({ colorScheme: theme, forcedColors: null, reducedMotion: 'reduce' })
  await settle(page)
  note('overrides', 'Reduced motion, bottom', (await panel.evaluate(readHeader)).text)
}

/** Runs in the page: what has focus. */
function readFocus() {
  let active = document.activeElement
  if (!active || active === document.body) return 'the page'
  if (active.matches('[data-slot="drawer-popup"]')) return 'the drawer'
  return active.matches('[data-slot="drawer-trigger"], [aria-expanded]')
    ? 'its trigger'
    : active.textContent!.trim() || active.localName
}

/** Drags the bottom drawer down by `distance`, by its handle with the mouse and by its header with a finger, then lets go. */
async function drag({ page, viewport }: Visit, distance: number, whileMoving?: () => Promise<void>) {
  let slot = viewport.touch ? 'header' : 'swipe-handle'
  let box = (await drawersOf(page).last().locator(`[data-slot="drawer-${slot}"]`).boundingBox())!
  let from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  let cdp = await page.context().newCDPSession(page)
  let steps = 12
  // Each move carries its own time, so the speed doesn't depend on the machine's.
  let start = Date.now() - 60 * (steps + 1)
  let send = (kind: 'Start' | 'Move' | 'End', step: number) => {
    let at = { x: from.x, y: from.y + (distance * step) / steps }
    let timestamp = (start + 60 * step) / 1000
    if (viewport.touch)
      return cdp.send('Input.dispatchTouchEvent', {
        type: `touch${kind}`,
        touchPoints: kind === 'End' ? [] : [at],
        timestamp,
      })
    let type = ({ Start: 'mousePressed', Move: 'mouseMoved', End: 'mouseReleased' } as const)[kind]
    let buttons = kind === 'End' ? 0 : 1
    return cdp.send('Input.dispatchMouseEvent', { type, ...at, button: 'left', buttons, clickCount: 1, timestamp })
  }
  await send('Start', 0)
  for (let step = 1; step <= steps; step++) await send('Move', step)
  await whileMoving?.()
  await send('End', steps + 0.5)
  await cdp.detach()
  await settle(page)
}

/** Focus and swipes of the bottom drawer with a handle. */
async function readUse(on: Visit) {
  let { page, site, note, picture } = on
  let panel = await openDrawer(on, 'handle', 'bottom')
  note('use', 'First focus', await page.evaluate(readFocus))
  await close(page)
  note('use', 'Escape', `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)
  panel = await openDrawer(on, 'handle', 'bottom')
  await drag(on, 60, async () => {
    note('use', 'While a 60px drag moves it, header', (await panel.evaluate(readHeader)).text)
    await picture('bottom drawer dragged 60px')
  })
  note('use', 'A slow 60px drag, let go', `${await isOpen(page)}, header ${(await panel.evaluate(readHeader)).text}`)
  await drag(on, 300)
  note('use', 'A slow drag past half', `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)
  if (site === 'shadcn') return
  panel = await openDrawer(on, 'size', 'bottom')
  await page.addStyleTag({ content: '@layer app { [data-slot="drawer-header"] { text-align: end } }' })
  note('overrides', "An app's text-align: end in @layer app, bottom", (await panel.evaluate(readHeader)).text)
}

/** Draws the three sites' pictures of one state beside each other, at one scale. */
async function writePicture(browser: Browser, name: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let loaded = await Promise.all(
          columns.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let gap = 24
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = 76 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 20px sans-serif'
        context.fillText(caption, gap, 30)
        context.font = '18px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 62)
          context.drawImage(image, left, 76)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: name,
        columns: sites.map((site) => ({
          title: titles[site],
          source: `data:image/png;base64,${shots[name]![site]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(',', '').replaceAll(' ', '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sites.flatMap((site) => [readHeaders, readUse].map((job) => () => visit(browser, site, viewport, theme, job))),
  ),
)
const failures: string[] = []
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)
if (failures.length) {
  await browser.close()
  throw new Error(`${failures.length} readings failed:\n${failures.join('\n')}`)
}
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

writeFileSync(
  join(out, 'headers.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...tables,
    },
    null,
    1,
  )}\n`,
)

const places = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
/** A table's rows, with the sizes and themes that read alike on one line. */
function lines(table: Table) {
  let joined = new Map<string, string[]>()
  for (let [id, { shadcn = '—', before = '—', after = '—' }] of Object.entries(tables[table]).sort(([left], [right]) =>
    left.localeCompare(right, 'en', { numeric: true }),
  )) {
    let [property, place] = id.split(' | ') as [string, string]
    let verdict = [
      before === after ? 'unchanged' : 'changed',
      shadcn === '—' ? '' : shadcn === after ? 'same as shadcn' : 'differs from shadcn',
    ]
    let key = [property, shadcn, before, after, verdict.filter(Boolean).join(', ')].join('|')
    joined.set(key, [...(joined.get(key) ?? []), place])
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = key.split('|')
    return `| ${property} | ${at.length === places.length ? 'all read' : places.filter((place) => at.includes(place)).join(', ')} | ${cells.join(' | ')} |`
  })
}
const section = (title: string, text: string, table: Table) => [
  `## ${title}`,
  '',
  text,
  '',
  '| What | Window and theme | shadcn Nova | Before | After | Result |',
  '| --- | --- | --- | --- | --- | --- |',
  ...lines(table),
  '',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Drawer's headers beside shadcn's Nova, before and after #1638",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section(
      'Where the title and description sit',
      'Read from the drawn text of the custom size example, on each edge. "Desktop" is the mouse at 800px high and "phone" is touch at 844px, each resized to all four widths.',
      'headers',
    ),
    ...section("The header's box", 'At 1280 and 390px.', 'boxes'),
    ...section('Focus and swipes', 'The bottom drawer with a swipe handle.', 'use'),
    ...section('System settings and an app’s own style', 'The bottom drawer of the custom size example.', 'overrides'),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
