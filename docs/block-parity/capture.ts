// Compares one block on shadcn's site and on RemixCN in headless Chromium:
// its standalone page and the frame its gallery shows it in, at 1280×800,
// 768×1024 and 390×844, in light and dark. Each site's block is measured as
// it loads: the computed styles and box of each part specs.ts names, its
// accessibility tree, its focus order, whether the page scrolls sideways, and
// whether a card's figure wraps or overflows. Where shadcn's gallery shows a
// still image instead of a frame, the image is captured. Then each state
// specs.ts names opens on the standalone page, and in the gallery's frame where
// the state asks for it, and is captured and measured the same way, with what
// has focus and what the state reads, such as a tooltip's text.
// RemixCN can be captured twice, before and after a change, so each
// screenshot shows shadcn, RemixCN before and RemixCN after side by side. It
// reaches shadcn's live site, so no check lane runs it.
//
// Usage: node docs/block-parity/capture.ts <block> --remixcn <origin> --ref <build>
//          [--before <origin> --before-ref <build>] [--out <dir>] [--only <pattern>]
// Serve each build with `bun run preview:site` (PORT and a folder pick
// another port and build). The run writes capture.json, summary.md and
// WebP screenshots under shots/ into --out, which defaults to scratch.
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Frame, Page } from 'playwright'

import { specs } from './specs.ts'
import type { BlockSpec, Part } from './specs.ts'

type Site = 'shadcn' | 'before' | 'after'
type Theme = 'light' | 'dark'
type View = 'standalone' | 'gallery'

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'phone', width: 390, height: 844 },
] as const
type ViewportName = (typeof viewports)[number]['name']
const themes: Theme[] = ['light', 'dark']
const views: View[] = ['standalone', 'gallery']
const titles: Record<Site, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }

const styleProperties = [
  'width',
  'height',
  'border-radius',
  'padding',
  'gap',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing',
  'color',
  'background-color',
  'background-image',
  'border-top',
  'border-right',
  'border-bottom',
  'border-left',
  'box-shadow',
  'opacity',
  'filter',
]
/** Differences the comparison reads apart: the fonts differ on purpose, since RemixCN loads no font (R-1228). */
const expected = new Set(['font-family'])

function installHelpers() {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = '#00000000'
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color|light-dark)\((?:[^()]|\([^()]*\))*\)/g
  let normalize = (value: string) => value.replace(colors, (color) => rgb(color))
  let round = (value: string) =>
    value.replace(/(\d+\.\d+)px/g, (_, number) => `${Math.round(Number(number) * 10) / 10}px`)
  ;(window as any).__blockStyles = (element: Element, properties: string[]) => {
    let computed = getComputedStyle(element)
    let styles: Record<string, string> = {}
    for (let property of properties) {
      let value = round(normalize(computed.getPropertyValue(property)))
      if (property.startsWith('border-') && (value.startsWith('0px') || / none /.test(value))) value = 'none'
      styles[property] = value
    }
    styles.tag = element.tagName.toLowerCase()
    styles.role = element.getAttribute('role') ?? ''
    // ARIA and state attributes, without the values that hold generated ids.
    let references = /^aria-(controls|labelledby|describedby|owns|activedescendant)$/
    styles.aria = [...element.attributes]
      .filter((attribute) =>
        /^aria-|^data-(state|open|closed|checked|unchecked|disabled|pressed|selected|active|highlighted)$/.test(
          attribute.name,
        ),
      )
      .map((attribute) => (references.test(attribute.name) ? attribute.name : `${attribute.name}=${attribute.value}`))
      .sort()
      .join(' ')
    let box = element.getBoundingClientRect()
    styles.box = `${Math.round(box.x)},${Math.round(box.y)} ${Math.round(box.width)}×${Math.round(box.height)}`
    return styles
  }
  ;(window as any).__blockLabel = (element: Element | null) => {
    if (!element || element === document.body) return 'body'
    let slot = element.getAttribute('data-slot')
    let role = element.getAttribute('role')
    let text = (element.getAttribute('aria-label') ?? element.textContent ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 32)
    return `${element.tagName.toLowerCase()}${role ? `[role=${role}]` : ''}${slot ? `[${slot}]` : ''}${text ? ` "${text}"` : ''}`
  }
}

/** Fails a step that takes longer than `ms`, so one stuck page can't hold the whole run. */
async function within<T>(ms: number, what: string, work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  let limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${what} took over ${ms / 1000}s`)), ms)
  })
  try {
    return await Promise.race([work, limit])
  } finally {
    clearTimeout(timer)
  }
}

async function inContext<T>(
  browser: Browser,
  options: Parameters<Browser['newContext']>[0],
  work: (context: BrowserContext) => Promise<T>,
) {
  let context = await browser.newContext(options)
  context.setDefaultTimeout(15_000)
  context.setDefaultNavigationTimeout(45_000)
  try {
    return await work(context)
  } finally {
    await context.close()
  }
}

/** The frame the block runs in: the page itself, or the gallery's frame of it, or null when the gallery shows none. */
async function blockFrame(page: Page, site: Site, view: View, origin: string, spec: BlockSpec): Promise<Frame | null> {
  let url =
    site === 'shadcn'
      ? view === 'standalone'
        ? spec.shadcn
        : 'https://ui.shadcn.com/blocks'
      : `${origin}/blocks/${view === 'standalone' ? `view/${spec.name}/` : ''}`
  // shadcn's gallery keeps loading previews, so the network may not go quiet; wait for it only a while.
  await page.goto(url, { waitUntil: 'load' })
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined)
  if (view === 'standalone') return page.mainFrame()
  let selector = site === 'shadcn' ? `iframe[src$="/${spec.name}"]` : `iframe[src*="/blocks/view/${spec.name}/"]`
  let element = page.locator(selector).first()
  if (!(await element.isVisible())) return null
  // The frame keeps its own height, but a window shorter than it leaves its bottom, such as the sidebar's footer,
  // out of reach of the pointer. So the window grows to show the page down to the frame's foot, unscrolled.
  await page.evaluate(() => window.scrollTo(0, 0))
  let box = (await element.boundingBox())!
  let viewport = page.viewportSize()!
  if (box.y + box.height > viewport.height)
    await page.setViewportSize({ width: viewport.width, height: Math.ceil(box.y + box.height) + 16 })
  let frame = await (await element.elementHandle())!.contentFrame()
  await frame!.waitForLoadState('load')
  await frame!.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined)
  return frame
}

async function settle(frame: Frame, site: Site) {
  // RemixCN's pages mark <html> once the block has hydrated, so a key pressed after it reaches a running control.
  if (site !== 'shadcn')
    await frame
      .locator('html[data-ready]')
      .waitFor({ state: 'attached', timeout: 30_000 })
      .catch(() => undefined)
  await within(
    10_000,
    'Loading fonts',
    frame.evaluate(() => document.fonts.ready),
  )
  await frame.page().waitForTimeout(500)
}

async function measureParts(frame: Frame, parts: Part[]) {
  let measured: Record<string, Record<string, string> | null> = {}
  for (let part of parts) {
    let found = part.find(frame).first()
    measured[part.name] = (await found.count())
      ? await found.evaluate(
          (element, properties) => (window as any).__blockStyles(element, properties),
          styleProperties,
        )
      : null
  }
  return measured
}

/** Each figure's lines and whether it fits its card, and whether the page scrolls sideways. */
async function measureFit(frame: Frame) {
  return frame.evaluate(() => {
    let figures = [...document.querySelectorAll('[data-slot="card-title"]')].slice(0, 4).map((title) => {
      let range = document.createRange()
      range.selectNodeContents(title)
      let lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size
      let card = title.closest('[data-slot="card"]')!.getBoundingClientRect()
      let box = title.getBoundingClientRect()
      return {
        text: title.textContent!.trim(),
        lines,
        fits: title.scrollWidth <= title.clientWidth + 1 && box.right <= card.right,
        fontSize: getComputedStyle(title).fontSize,
        cardWidth: Math.round(card.width),
      }
    })
    let root = document.scrollingElement!
    return { figures, scrollsSideways: root.scrollWidth > root.clientWidth + 1, width: root.clientWidth }
  })
}

/** The still image shadcn's gallery shows in place of the frame on a narrow window, if it shows one. */
function stillImage(page: Page, spec: BlockSpec) {
  return page.locator(`[id="${spec.name}"] img`).filter({ visible: true }).first()
}

/** The first steps of Tab from the start of the block's document, in the page or in the gallery's frame. */
async function focusOrder(frame: Frame, stops = 45) {
  // A start that takes no tab stop, so Tab begins at the block's first control, also inside a frame.
  await frame.evaluate(() => {
    let start = document.createElement('span')
    start.tabIndex = -1
    start.setAttribute('data-parity-start', '')
    document.body.prepend(start)
    start.focus()
  })
  let order: string[] = []
  for (let index = 0; index < stops; index++) {
    await frame.page().keyboard.press('Tab')
    order.push(await frame.evaluate(() => (window as any).__blockLabel(document.activeElement)))
  }
  await frame.evaluate(() => document.querySelector('[data-parity-start]')?.remove())
  return order
}

/**
 * The block's own page whole, or its frame. A full-page screenshot in Chromium changes the window's metrics while it
 * captures, which trips a page's mobile check, so the dashboard's chart switched to 7 days on a 768px window. So
 * the window grows to the page's height, which no width query reads, and goes back once the image is taken.
 */
async function screenshot(page: Page, frame: Frame, view: View) {
  if (view !== 'standalone') return (await frame.frameElement()).screenshot()
  let size = page.viewportSize()!
  let height = await page.evaluate(() => document.documentElement.scrollHeight)
  if (height <= size.height) return page.screenshot()
  await page.setViewportSize({ width: size.width, height })
  await page.waitForTimeout(400)
  let shot = await page.screenshot()
  await page.setViewportSize(size)
  await page.waitForTimeout(400)
  return shot
}

interface Capture {
  parts: Record<string, Record<string, string> | null>
  fit: Awaited<ReturnType<typeof measureFit>> | null
  accessibility: string | null
  focus: string[]
  frameWidth: number | null
  missing?: string
  /** What shadcn's narrow gallery shows instead of a frame: its image's alt text and size. */
  still?: { alt: string; width: number; height: number }
  /** What the page showed as it loaded, before the spec brought every site to the same state. */
  initial?: Record<string, unknown>
  /** The same reading right after the screenshot, so a page that changed itself while it was taken shows. */
  final?: Record<string, unknown>
  /** The state the frame was brought to instead of the usual start, to match shadcn's still image. */
  matchedStill?: string
}

interface StateCapture {
  parts: Record<string, Record<string, string> | null>
  /** What has focus once the state is open. */
  focused: string
  /** What the state reads, such as a tooltip's text or a chart's labels. */
  read: Record<string, unknown>
  initial?: Record<string, unknown>
}

/**
 * Reads what the block shows as it loads, brings it to the spec's starting state, or to the state of shadcn's still
 * image, then brings it there again a second later, since a page may change itself as it settles.
 */
async function bringToStart(frame: Frame, spec: BlockSpec, toStill = false) {
  if (!spec.start) return undefined
  let initial = await spec.start.read(frame)
  await spec.start.bring(frame, toStill)
  await frame.page().waitForTimeout(1000)
  await spec.start.bring(frame, toStill)
  return initial
}

/** Lays the sites' screenshots side by side under a caption, as WebP. */
async function writeShots(
  browser: Browser,
  file: string,
  caption: string,
  shots: Partial<Record<Site, Buffer | string>>,
) {
  let images = Object.fromEntries(
    Object.entries(shots).map(([site, shot]) => [
      site,
      typeof shot === 'string' ? { note: shot } : { src: `data:image/png;base64,${shot!.toString('base64')}` },
    ]),
  )
  let data = await inContext(browser, { deviceScaleFactor: 1 }, async (context) =>
    (await context.newPage()).evaluate(
      async ({ caption, images, titles }) => {
        let loaded = await Promise.all(
          Object.entries(images).map(async ([site, image]: [string, any]) => {
            if (!image.src) return { site, image: null, note: image.note as string }
            let element = new Image()
            element.src = image.src
            await element.decode()
            return { site, image: element, note: '' }
          }),
        )
        let gap = 16
        let head = 52
        let width = (entry: (typeof loaded)[number]) => entry.image?.width ?? 360
        let canvas = document.createElement('canvas')
        canvas.width = loaded.reduce((sum, entry) => sum + width(entry), 0) + gap * (loaded.length - 1)
        canvas.height = head + Math.max(...loaded.map((entry) => entry.image?.height ?? 120))
        let draw = canvas.getContext('2d')!
        draw.fillStyle = '#ffffff'
        draw.fillRect(0, 0, canvas.width, canvas.height)
        draw.fillStyle = '#111111'
        draw.font = '600 15px sans-serif'
        draw.fillText(caption, 4, 18)
        let x = 0
        for (let entry of loaded) {
          draw.font = '13px sans-serif'
          draw.fillText((titles as Record<string, string>)[entry.site]!, x + 4, 42)
          if (entry.image) draw.drawImage(entry.image, x, head)
          else draw.fillText(entry.note, x + 12, head + 40, 336)
          x += width(entry) + gap
        }
        return canvas.toDataURL('image/webp', 0.8)
      },
      { caption, images, titles },
    ),
  )
  writeFileSync(file, Buffer.from(data.split(',')[1]!, 'base64'))
}

function differences(reference: Capture['parts'], other: Capture['parts']) {
  let rows: string[] = []
  for (let [name, styles] of Object.entries(reference)) {
    let mine = other[name]
    if (!styles || !mine) {
      if (styles !== mine) rows.push(`${name}: ${styles ? 'missing on RemixCN' : 'missing on shadcn'}`)
      continue
    }
    let changed = Object.keys(styles).filter(
      (property) => !expected.has(property) && styles[property] !== mine[property],
    )
    if (changed.length)
      rows.push(
        `${name}: ${changed.map((property) => `${property} ${styles[property]} → ${mine[property]}`).join('; ')}`,
      )
  }
  return rows
}

export async function capture(options: {
  block: string
  out: string
  after: { origin: string; ref: string }
  before?: { origin: string; ref: string }
  /** Captures only the views and states whose key matches, such as `desktop-light`. */
  only?: RegExp
}) {
  let spec = specs[options.block]
  if (!spec) throw new Error(`No block spec for ${options.block}; add it to specs.ts`)
  let sites: Site[] = options.before ? ['shadcn', 'before', 'after'] : ['shadcn', 'after']
  let origins: Record<Site, string> = {
    shadcn: 'https://ui.shadcn.com',
    before: options.before?.origin ?? '',
    after: options.after.origin,
  }
  mkdirSync(join(options.out, 'shots'), { recursive: true })
  let browser = await chromium.launch()
  let results: Record<string, Partial<Record<Site, Capture>>> = {}
  let states: Record<string, Partial<Record<Site, StateCapture>>> = {}
  let failures: Record<string, Partial<Record<Site, string>>> = {}
  try {
    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        let contextOptions = { viewport, colorScheme: theme, reducedMotion: 'reduce' as const }
        for (let view of views) {
          let key = `${view}-${combo}`
          if (options.only && !options.only.test(key)) continue
          let shots: Partial<Record<Site, Buffer | string>> = {}
          // The block's own page as the window shows it, at the top, beside the whole page below the fold.
          let windowShots: Partial<Record<Site, Buffer | string>> = {}
          results[key] = {}
          for (let site of sites) {
            console.log(`${key}: ${site}`)
            await inContext(browser, contextOptions, (context) =>
              within(
                180_000,
                `${key} on ${site}`,
                (async () => {
                  await context.addInitScript(installHelpers)
                  let page = await context.newPage()
                  let frame = await blockFrame(page, site, view, origins[site], spec)
                  if (!frame) {
                    let image = stillImage(page, spec)
                    let found = await image.count()
                    if (found) {
                      await image.scrollIntoViewIfNeeded()
                      await image.evaluate((element: HTMLImageElement) => element.decode().catch(() => undefined))
                    }
                    let box = found ? await image.boundingBox() : null
                    shots[site] = found ? await image.screenshot() : 'The gallery shows neither a frame nor an image.'
                    results[key]![site] = {
                      parts: {},
                      fit: null,
                      accessibility: found ? await image.ariaSnapshot() : null,
                      focus: [],
                      frameWidth: null,
                      missing: found ? 'still image, no frame' : 'no frame',
                      still: found
                        ? {
                            alt: (await image.getAttribute('alt')) ?? '',
                            width: Math.round(box!.width),
                            height: Math.round(box!.height),
                          }
                        : undefined,
                    }
                    return
                  }
                  await settle(frame, site)
                  let toStill = view === 'gallery' && results[key]!.shadcn?.missing === 'still image, no frame'
                  let initial = await bringToStart(frame, spec, toStill)
                  let frameWidth =
                    view === 'gallery' ? Math.round((await (await frame.frameElement()).boundingBox())!.width) : null
                  if (view === 'standalone') {
                    await page.evaluate(() => window.scrollTo(0, 0))
                    await page.waitForTimeout(300)
                    windowShots[site] = await page.screenshot()
                  }
                  shots[site] = await screenshot(page, frame, view)
                  let final = spec.start ? await spec.start.read(frame) : undefined
                  results[key]![site] = {
                    parts: await measureParts(frame, spec.parts),
                    fit: await measureFit(frame),
                    accessibility: await frame.locator('body').ariaSnapshot(),
                    focus: await focusOrder(frame),
                    frameWidth,
                    initial,
                    final,
                    matchedStill: toStill ? spec.start?.still : undefined,
                  }
                })(),
              ).catch((error: Error) => {
                console.log(`  ${error.message.split('\n')[0]}`)
                shots[site] ??= `Not captured: ${error.message.split('\n')[0]}`
                if (view === 'standalone') windowShots[site] ??= `Not captured: ${error.message.split('\n')[0]}`
                results[key]![site] ??= {
                  parts: {},
                  fit: null,
                  accessibility: null,
                  focus: [],
                  frameWidth: null,
                  missing: 'not captured',
                }
              }),
            )
          }
          await within(
            60_000,
            `Writing ${key}`,
            writeShots(
              browser,
              join(options.out, 'shots', `${key}.webp`),
              `${spec.name} ${view}, ${viewport.width}×${viewport.height}, ${theme}`,
              shots,
            ),
          )
          if (view === 'standalone' && Object.keys(windowShots).length)
            await within(
              60_000,
              `Writing ${key}'s window`,
              writeShots(
                browser,
                join(options.out, 'shots', `standalone-window-${combo}.webp`),
                `${spec.name} standalone, the ${viewport.width}×${viewport.height} window at the top, ${theme}`,
                windowShots,
              ),
            )
        }
        for (let [state, view] of spec.states.flatMap((state) =>
          (state.views ?? ['standalone']).map((view) => [state, view] as const),
        )) {
          if (!state.viewports.includes(viewport.name as ViewportName)) continue
          if (theme === 'dark' && viewport.name !== 'desktop') continue
          // shadcn's gallery shows a live frame only on a wide window.
          if (view === 'gallery' && viewport.name !== 'desktop') continue
          let key = `${state.name}-${view === 'gallery' ? 'gallery-' : ''}${combo}`
          if (options.only && !options.only.test(key)) continue
          let shots: Partial<Record<Site, Buffer | string>> = {}
          states[key] = {}
          for (let site of sites) {
            console.log(`${key}: ${site}`)
            await inContext(browser, contextOptions, async (context) => {
              await context.addInitScript(installHelpers)
              let page = await context.newPage()
              try {
                await within(
                  120_000,
                  `${key} on ${site}`,
                  (async () => {
                    let frame = await blockFrame(page, site, view, origins[site], spec)
                    if (!frame) throw new Error('The gallery shows no frame')
                    await settle(frame, site)
                    let initial = await bringToStart(frame, spec)
                    if (state.scrollTo) await state.scrollTo(frame).first().scrollIntoViewIfNeeded()
                    await state.open(frame)
                    await page.waitForTimeout(400)
                    shots[site] =
                      view === 'gallery' ? await (await frame.frameElement()).screenshot() : await page.screenshot()
                    states[key]![site] = {
                      parts: state.parts ? await measureParts(frame, state.parts) : {},
                      focused: await frame.evaluate(() => (window as any).__blockLabel(document.activeElement)),
                      read: state.read ? await state.read(frame) : {},
                      initial,
                    }
                  })(),
                )
              } catch (error) {
                let reason = (error as Error).message.split('\n')[0]!
                console.log(`  ${reason}`)
                shots[site] = `Couldn't open: ${reason}`
                states[key]![site] = null as never
                ;(failures[key] ??= {})[site] = reason
              }
            })
          }
          await within(
            60_000,
            `Writing ${key}`,
            writeShots(
              browser,
              join(options.out, 'shots', `${key}.webp`),
              `${spec.name} ${state.name}${view === 'gallery' ? ' in the gallery' : ''}, ${viewport.width}×${viewport.height}, ${theme}`,
              shots,
            ),
          )
        }
      }
    }
  } finally {
    await browser.close()
  }

  let record = {
    block: spec.name,
    date: new Date().toISOString(),
    browser: `Chromium (Playwright)`,
    motion: 'reduce',
    sites: Object.fromEntries(
      sites.map((site) => [
        site,
        site === 'shadcn'
          ? { standalone: spec.shadcn, gallery: 'https://ui.shadcn.com/blocks' }
          : {
              standalone: `${origins[site]}/blocks/view/${spec.name}/`,
              gallery: `${origins[site]}/blocks/`,
              build: site === 'before' ? options.before!.ref : options.after.ref,
            },
      ]),
    ),
    results,
    states,
    failures,
  }
  writeFileSync(join(options.out, 'capture.json'), `${JSON.stringify(record, null, 2)}\n`)
  writeFileSync(join(options.out, 'summary.md'), summarize(record, sites))
  return record
}

export function summarize(
  record: {
    block: string
    date: string
    sites: Record<string, unknown>
    results: Record<string, Partial<Record<Site, Capture>>>
    states: Record<string, Partial<Record<Site, StateCapture>>>
    failures: Record<string, Partial<Record<Site, string>>>
  },
  sites: Site[],
) {
  let lines = [`# ${record.block}: capture summary`, '', `Captured ${record.date} in Chromium with reduced motion.`, '']
  lines.push('## Builds', '', '```json', JSON.stringify(record.sites, null, 2), '```', '')
  lines.push(
    '## Fit of the figures',
    '',
    '| View | ' + sites.map((site) => titles[site]).join(' | ') + ' |',
    '| --- |' + sites.map(() => ' --- |').join(''),
  )
  for (let [key, bySite] of Object.entries(record.results)) {
    let cell = (capture?: Capture) => {
      if (!capture?.fit)
        return capture?.still
          ? `still image ${capture.still.width}×${capture.still.height}, alt "${capture.still.alt}"`
          : (capture?.missing ?? '—')
      let wrapped = capture.fit.figures
        .filter((figure) => figure.lines > 1 || !figure.fits)
        .map((figure) => figure.text)
      let frame = capture.frameWidth ? `frame ${capture.frameWidth}px, ` : ''
      return `${frame}${wrapped.length ? `wraps or clips: ${wrapped.join(', ')}` : 'one line each'}${capture.fit.scrollsSideways ? ', scrolls sideways' : ''}`
    }
    lines.push(`| ${key} | ${sites.map((site) => cell(bySite[site])).join(' | ')} |`)
  }
  let stills = Object.entries(record.results).filter(([, bySite]) => sites.some((site) => bySite[site]?.matchedStill))
  if (stills.length) {
    lines.push(
      '',
      "## Frames compared with shadcn's still image",
      '',
      "Where shadcn's gallery shows its still image, each RemixCN frame is brought to the state that image shows before its screenshot.",
      '',
      '| View | Site | Started as | Brought to | Read right after the screenshot |',
      '| --- | --- | --- | --- | --- |',
    )
    for (let [key, bySite] of stills)
      for (let site of sites.filter((site) => bySite[site]?.matchedStill)) {
        let capture = bySite[site]!
        lines.push(
          `| ${key} | ${titles[site]} | ${JSON.stringify(capture.initial)} | ${capture.matchedStill} | ${JSON.stringify(capture.final)} |`,
        )
      }
  }
  lines.push(
    '',
    '## Computed style differences from shadcn',
    '',
    'Font families differ on purpose, since RemixCN loads no font (R-1228), and are left out.',
    '',
  )
  for (let [key, bySite] of Object.entries(record.results)) {
    if (!bySite.shadcn?.fit || !bySite.after?.fit) continue
    lines.push(`### ${key}`, '')
    let started = sites
      .filter((site) => bySite[site]?.initial)
      .map((site) => `${titles[site]} ${JSON.stringify(bySite[site]!.initial)}`)
    if (started.length) lines.push(`Started as: ${started.join(', ')}, then each was brought to the same state.`, '')
    let ended = sites
      .filter((site) => bySite[site]?.final)
      .map((site) => `${titles[site]} ${JSON.stringify(bySite[site]!.final)}`)
    if (ended.length) lines.push(`Read again right after the screenshot: ${ended.join(', ')}.`, '')
    for (let site of sites.filter((site) => site !== 'shadcn')) {
      let rows = differences(bySite.shadcn.parts, bySite[site]!.parts)
      lines.push(`${titles[site]}: ${rows.length} part(s) differ`, '', ...rows.map((row) => `- ${row}`), '')
    }
    let same = (a?: string[] | string | null, b?: string[] | string | null) => JSON.stringify(a) === JSON.stringify(b)
    let firstDifference = (a: string[], b: string[]) => {
      let index = a.findIndex((step, at) => step !== b[at])
      return index < 0
        ? ''
        : ` First difference at stop ${index + 1}: shadcn ${a[index]}, RemixCN ${b[index] ?? 'none'}.`
    }
    lines.push(
      `Focus order matches shadcn: ${same(bySite.shadcn.focus, bySite.after.focus) ? 'yes' : `no.${firstDifference(bySite.shadcn.focus, bySite.after.focus)}`} Accessibility tree matches: ${same(bySite.shadcn.accessibility, bySite.after.accessibility) ? 'yes' : 'no'}.`,
      '',
    )
  }
  lines.push('## States', '')
  for (let [key, bySite] of Object.entries(record.states)) {
    let opened = sites
      .map((site) => {
        let reason = record.failures[key]?.[site]
        return `${titles[site]} ${bySite[site] ? 'opened' : `didn't open${reason ? ` (${reason})` : ''}`}`
      })
      .join(', ')
    lines.push(`### ${key}`, '', opened, '')
    for (let site of sites) {
      let captured = bySite[site]
      if (!captured) continue
      let read = Object.entries(captured.read).map(([name, value]) => `${name} ${JSON.stringify(value)}`)
      lines.push(`- ${titles[site]}: focus on ${captured.focused}${read.length ? `; ${read.join('; ')}` : ''}`)
    }
    lines.push('')
    if (bySite.shadcn && bySite.after) {
      let rows = differences(bySite.shadcn.parts, bySite.after.parts)
      if (rows.length) lines.push(...rows.map((row) => `- ${row}`), '')
    }
  }
  return `${lines.join('\n').trimEnd()}\n`
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string', default: 'http://localhost:4441' },
      ref: { type: 'string', default: 'local build' },
      before: { type: 'string' },
      'before-ref': { type: 'string', default: 'earlier build' },
      only: { type: 'string' },
    },
  })
  let block = positionals[0]
  if (!block) throw new Error('Name a block, such as dashboard-01')
  let out = resolve(values.out ?? join(tmpdir(), `block-parity-${block}-${Date.now()}`))
  await capture({
    block,
    out,
    after: { origin: values.remixcn!.replace(/\/$/, ''), ref: values.ref! },
    only: values.only ? new RegExp(values.only) : undefined,
    before: values.before ? { origin: values.before.replace(/\/$/, ''), ref: values['before-ref']! } : undefined,
  })
  console.log(`Wrote ${out}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
