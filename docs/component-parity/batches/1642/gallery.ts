// Compares the home page's gallery on shadcn/ui with two RemixCN builds, the
// one before #1642 and the one after it, in headless Chromium. In light and
// dark, it resizes one window up and back down and records each width's
// columns, cards, gaps, margins and sideways overflow. At 1920px it records
// the fifth column's Tab order, what each of its controls does by pointer and
// by keyboard, the area its boxes answer on, and what moves with and without
// reduced motion. It also opens the build after at 1900px with a larger
// default text size. It writes three-way WebP pictures, shadcn, before and
// after, at one scale. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1642/gallery.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes gallery.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com/' },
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
type Theme = 'light' | 'dark'
type Motion = 'reduce' | 'no-preference'
const themes: Theme[] = ['light', 'dark']
const urls: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }

/** The window's widths in the order it takes them: up past each edge, then back down over the column's own. */
const widths = [390, 1280, 1440, 1899, 1900, 1920, 2199, 2200, 2300, 1900, 1899]
/** The widths pictured the first time the window has them, and the pictures' scale. */
const pictured = new Map([
  [390, 1],
  [1280, 0.5],
  [1440, 0.5],
  [1899, 0.5],
  [1900, 0.5],
  [1920, 0.5],
  [2300, 0.5],
])
const cards = [
  ['distribute-track', 'Distribute Track'],
  ['analytics', 'Analytics'],
  ['notifications', 'Notifications'],
  ['power-usage', 'Power Usage'],
] as const
const boxes = ['Transaction alerts', 'Security alerts', 'Goal milestones', 'Market updates']
const buttons = ['Create Release', 'View Analytics', 'Save Preferences']

const galleryOf = (page: Page, side: Side, width: number) =>
  page.locator(
    side !== 'shadcn'
      ? '[data-docs-showcase]'
      : width < 768
        ? 'main section[class*="md:hidden"]'
        : '[data-slot="demo"]',
  )
/** The fifth column: the last one of the gallery's grid. */
const columnOf = (page: Page, side: Side) =>
  page.locator(side === 'shadcn' ? '[data-slot="demo"] > div.grid > div:last-child' : '[data-docs-showcase-column="5"]')
const cardOf = (page: Page, side: Side, title: string) =>
  columnOf(page, side)
    .locator('[data-slot="card"]')
    .filter({ has: page.getByText(title, { exact: true }) })

async function open(browser: Browser, side: Side, width: number, theme: Theme, reducedMotion: Motion = 'reduce') {
  let context = await browser.newContext({
    viewport: { width, height: 1080 },
    colorScheme: theme,
    reducedMotion,
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(10_000)
  let visit = () => page.goto(urls[side], { waitUntil: 'load', timeout: 20_000 })
  let response = await visit().catch(visit)
  await page.evaluate(() => document.fonts.ready)
  if (side !== 'shadcn') await page.locator('[data-docs-showcase-canvas]:not([inert])').waitFor()
  let html = side === 'shadcn' ? ((await response?.text()) ?? '') : ''
  return { page, build: html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? null, close: () => context.close() }
}

/** Two frames, after which a resized page has laid itself out. */
const settle = (page: Page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))

/** Runs in the page: the visible columns with their cards, the gaps between them, the margins beside them and any overflow. */
function readLayout(selector: string) {
  let gallery = document.querySelector(selector)
  if (!gallery?.checkVisibility()) return null
  let round = (value: number) => Math.round(value * 10) / 10
  let grid = gallery.querySelector('[data-docs-showcase-canvas]') ?? gallery.querySelector(':scope > div.grid')
  let panel = gallery.getBoundingClientRect()
  let columns = [...(grid?.children ?? [])]
    .filter((column) => column.checkVisibility())
    .map((column) => {
      let shown = [...column.querySelectorAll('[data-slot="card"]')].filter((card) => card.checkVisibility())
      let box = column.getBoundingClientRect()
      return {
        left: box.left,
        right: box.right,
        width: round(box.width),
        cards: shown.length,
        endsAbove: Math.round(panel.bottom - (shown.at(-1)?.getBoundingClientRect().bottom ?? panel.bottom)),
      }
    })
    .sort((a, b) => a.left - b.left)
  return {
    height: Math.round(panel.height),
    cards: columns.reduce((sum, column) => sum + column.cards, 0),
    columns: columns.map(({ width, cards, endsAbove }) => ({ width, cards, endsAbove })),
    gaps: columns.slice(1).map((column, index) => round(column.left - columns[index]!.right)),
    margins: [round(columns[0]!.left - panel.left), round(panel.right - columns.at(-1)!.right)],
    rails: [...gallery.querySelectorAll('[aria-hidden="true"] [data-slot="card"]')].filter((card) =>
      card.checkVisibility(),
    ).length,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }
}
type Layout = NonNullable<ReturnType<typeof readLayout>>

/** Counts the points around an element, one pixel apart, that reach it, as a box. */
function hitBox(target: Element) {
  let box = target.getBoundingClientRect()
  let xs: number[] = []
  let ys: number[] = []
  for (let y = Math.floor(box.top) - 16; y <= box.bottom + 16; y++) {
    for (let x = Math.floor(box.left) - 16; x <= box.right + 16; x++) {
      let hit = document.elementFromPoint(x + 0.5, y + 0.5)
      if (hit && target.contains(hit)) {
        xs.push(x)
        ys.push(y)
      }
    }
  }
  let size = (values: number[]) => (values.length ? Math.max(...values) - Math.min(...values) + 1 : 0)
  return `${size(xs)}×${size(ys)} around ${Math.round(box.width)}×${Math.round(box.height)}`
}

/** What a control tells after an action: a box's state, or the line its card shows, and whether it keeps the focus. */
async function stateOf(page: Page, side: Side, name: string) {
  let column = columnOf(page, side)
  if (boxes.includes(name)) return (await column.getByRole('checkbox', { name }).isChecked()) ? 'checked' : 'clear'
  if (side === 'shadcn') return 'nothing'
  let cell = column.locator('[data-docs-showcase-cell]').filter({ has: page.getByRole('button', { name }) })
  let line = cell.locator('[role="status"]')
  return (await line.textContent()) || 'nothing'
}

/** Presses every control of the fifth column by pointer, on its text for a box, then by keyboard, with the focus it keeps. */
async function pressAll(page: Page, side: Side) {
  let column = columnOf(page, side)
  let results: Record<string, Record<string, string>> = {}
  let control = (name: string) => column.getByRole(boxes.includes(name) ? 'checkbox' : 'button', { name })
  for (let name of [...boxes, ...buttons]) {
    let target = control(name)
    await target.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let result: Record<string, string> = { atRest: await stateOf(page, side, name) }
    if (boxes.includes(name)) {
      result.area = await target.evaluate(hitBox)
      await target.click()
      result.pointer = await stateOf(page, side, name)
      await column.getByText(name, { exact: true }).click()
      result.label = await stateOf(page, side, name)
      await target.focus()
      await page.keyboard.press('Space')
      result.Space = await stateOf(page, side, name)
      await page.keyboard.press('Space')
    } else {
      await target.click()
      result.pointer = await stateOf(page, side, name)
      await target.focus()
      await page.keyboard.press('Enter')
      result.Enter = await stateOf(page, side, name)
    }
    result.focus = (await target.evaluate((element) => element === document.activeElement)) ? 'stays' : 'moves'
    results[name] = result
  }
  return results
}

/** The controls Tab reaches from the fifth column's first one until it leaves the gallery, with each one's ring. */
async function walk(page: Page, side: Side) {
  let first = columnOf(page, side).getByRole('button', { name: 'Create Release' })
  await first.focus()
  await page.keyboard.press('Shift+Tab')
  let stops: { name: string; ring: string }[] = []
  for (let index = 0; index < 12; index++) {
    await page.keyboard.press('Tab')
    let stop = await page.evaluate((gallery) => {
      let focused = document.activeElement
      if (!focused?.closest(gallery)) return null
      let style = getComputedStyle(focused)
      let labelled = document.getElementById(focused.getAttribute('aria-labelledby') ?? '')
      let label = labelled ?? (focused instanceof HTMLInputElement ? focused.labels?.[0] : null) ?? focused
      return {
        name: label.textContent?.trim() ?? '',
        ring:
          style.outlineStyle !== 'none'
            ? `${style.outlineWidth} outline`
            : style.boxShadow !== 'none'
              ? 'shadow'
              : 'none',
      }
    }, galleryOfSelector(side))
    if (!stop) break
    stops.push(stop)
  }
  return stops
}
const galleryOfSelector = (side: Side) => (side === 'shadcn' ? '[data-slot="demo"]' : '[data-docs-showcase]')

/** What animates in the fifth column in the frames after each of its controls is pressed. */
async function motion(browser: Browser, side: Side, reducedMotion: Motion) {
  let { page, close } = await open(browser, side, 1920, 'light', reducedMotion)
  let column = columnOf(page, side)
  let moved = new Set<string>()
  for (let name of [boxes[2]!, ...buttons]) {
    await column.getByRole(boxes.includes(name) ? 'checkbox' : 'button', { name }).click()
    let running = await column.evaluate(async (element) => {
      let seen: string[] = []
      for (let frame = 0; frame < 3; frame++) {
        await new Promise(requestAnimationFrame)
        for (let animation of element.getAnimations({ subtree: true })) {
          let { duration } = animation.effect!.getComputedTiming()
          if (Number(duration) > 0) seen.push((animation as CSSTransition).transitionProperty ?? 'animation')
        }
      }
      return seen
    })
    for (let property of running) moved.add(property)
  }
  await close()
  return [...moved].sort()
}

/** Puts the three sides' screenshots beside each other at one scale and writes them as WebP. */
async function writeThree(
  browser: Browser,
  file: string,
  caption: string,
  shots: Partial<Record<Side, Buffer>>,
  scale = 1,
) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let data = await page.evaluate(
    async ({ caption, pictures, scale }) => {
      let images = await Promise.all(
        pictures.map(async ({ title, source }) => {
          if (!source) return { title, image: null }
          let image = new Image()
          image.src = source
          await image.decode()
          return { title, image }
        }),
      )
      let gap = 16
      let widths = images.map(({ image }) => (image ? Math.round(image.width * scale) : 160))
      let canvas = document.createElement('canvas')
      canvas.width = widths.reduce((sum, width) => sum + width, gap * (images.length - 1))
      canvas.height = 52 + Math.max(...images.map(({ image }) => (image ? Math.round(image.height * scale) : 40)))
      let context = canvas.getContext('2d')!
      context.imageSmoothingQuality = 'high'
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      let left = 0
      for (let [index, { title, image }] of images.entries()) {
        context.font = '600 15px sans-serif'
        if (index === 0) context.fillText(caption, 4, 18)
        context.font = '13px sans-serif'
        context.fillText(title, left + 4, 42)
        if (image) context.drawImage(image, left, 52, widths[index]!, Math.round(image.height * scale))
        else context.fillText('Not there', left + 4, 72)
        left += widths[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    {
      caption,
      scale,
      pictures: sides.map((side) => ({
        title: titles[side],
        source: shots[side] ? `data:image/png;base64,${shots[side].toString('base64')}` : null,
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
}

/** Everything one side shows in one theme, on one page. */
async function measure(browser: Browser, side: Side, theme: Theme) {
  let { page, build, close } = await open(browser, side, widths[0]!, theme)
  let shots: Record<string, Buffer> = {}
  let layouts: { width: number; layout: Layout | null }[] = []
  let shoot = async (name: string, locator: ReturnType<Page['locator']>) => {
    shots[name] = await locator.screenshot({ animations: 'disabled', timeout: 20_000 })
  }
  for (let width of widths) {
    await page.setViewportSize({ width, height: 1080 })
    await settle(page)
    layouts.push({ width, layout: await page.evaluate(readLayout, galleryOfSelector(side)) })
    if (pictured.has(width) && !shots[`gallery-${width}`])
      await shoot(`gallery-${width}`, galleryOf(page, side, width).first())
  }
  if (side === 'before') {
    await close()
    return { build, shots, layouts, stops: null, presses: null }
  }

  await page.setViewportSize({ width: 1920, height: 1080 })
  await settle(page)
  // The bottom fade would dim the last cards, which the gallery pictures show under it, and the sticky header covers whatever scrolls below it.
  await page.addStyleTag({
    content: 'header, [data-docs-showcase-fade], [data-slot="demo"] > div.bottom-0 { visibility: hidden !important }',
  })
  for (let [id, title] of cards) await shoot(`card-${id}`, cardOf(page, side, title))
  let stops = await walk(page, side)
  await columnOf(page, side).getByRole('checkbox', { name: 'Goal milestones' }).focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await shoot('focused-notifications', cardOf(page, side, 'Notifications'))
  let presses = await pressAll(page, side)
  await columnOf(page, side).getByRole('checkbox', { name: 'Goal milestones' }).click()
  await columnOf(page, side).getByRole('button', { name: 'Save Preferences' }).click()
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(0, 0)
  await shoot('used-column', columnOf(page, side))
  await close()
  return { build, shots, layouts, stops, presses }
}

const browser = await chromium.launch()
const runs = await Promise.all(
  themes.flatMap((theme) => sides.map(async (side) => ({ theme, side, result: await measure(browser, side, theme) }))),
)
const of = (side: Side, theme: Theme) => runs.find((run) => run.side === side && run.theme === theme)!.result

const pictures: [name: string, caption: string, scale: number][] = [
  ...[...pictured].map(([width, scale]): [string, string, number] => [
    `gallery-${width}`,
    `Gallery, ${width}px`,
    scale,
  ]),
  ...cards.map(([id, title]): [string, string, number] => [`card-${id}`, `${title}, 1920px`, 1]),
  ['focused-notifications', 'Goal milestones with keyboard focus, 1920px', 1],
  ['used-column', 'The fifth column after each of its actions, 1920px', 1],
]
await Promise.all(
  themes.flatMap((theme) =>
    pictures.map(([name, caption, scale]) =>
      writeThree(
        browser,
        `${name}-${theme}.webp`,
        `${caption}, ${theme}`,
        Object.fromEntries(sides.map((side) => [side, of(side, theme).shots[name]])),
        scale,
      ),
    ),
  ),
)

const motions = Object.fromEntries(
  await Promise.all(
    (['shadcn', 'after'] as const).flatMap((side) =>
      (['no-preference', 'reduce'] as const).map(
        async (setting) => [`${side}, ${setting}`, await motion(browser, side, setting)] as const,
      ),
    ),
  ),
)

/** The build after at 1900px in a browser whose default text size is 24px or 32px, which moves every step in rem. */
const largerText = Object.fromEntries(
  await Promise.all(
    [24, 32].map(async (size) => {
      let larger = await chromium.launch({ args: [`--blink-settings=defaultFontSize=${size}`] })
      let { page } = await open(larger, 'after', 1899, 'light')
      let read = async (width: number) => {
        await page.setViewportSize({ width, height: 1080 })
        await settle(page)
        return page.evaluate(readLayout, '[data-docs-showcase]')
      }
      let layouts = { 1899: await read(1899), 1900: await read(1900) }
      await larger.close()
      return [`${size}px`, layouts] as const
    }),
  ),
)

const record = {
  capturedAt: new Date().toISOString(),
  browser: `Chromium ${browser.version()}, headless`,
  builds: {
    shadcn: [...new Set(themes.map((theme) => of('shadcn', theme).build))],
    before: values['before-ref'],
    after: values['after-ref'],
  },
  layouts: Object.fromEntries(
    themes.map((theme) => [
      theme,
      widths.map((width, index) => ({
        width,
        ...Object.fromEntries(sides.map((side) => [side, of(side, theme).layouts[index]!.layout])),
      })),
    ]),
  ),
  stops: Object.fromEntries(
    themes.map((theme) => [theme, { shadcn: of('shadcn', theme).stops, after: of('after', theme).stops }]),
  ),
  presses: Object.fromEntries(
    themes.map((theme) => [theme, { shadcn: of('shadcn', theme).presses, after: of('after', theme).presses }]),
  ),
  motions,
  largerText,
}
await browser.close()
writeFileSync(join(out, 'gallery.json'), `${JSON.stringify(record, null, 2)}\n`)

const cell = (layout: Layout | null) =>
  layout
    ? [
        `${layout.columns.length} columns of ${layout.columns.map(({ width }) => width).join(', ')}px`,
        `${layout.cards} cards`,
        `gaps ${[...new Set(layout.gaps)].join(', ') || 'none'}`,
        `margins ${layout.margins.join(' and ')}px`,
        `ends ${layout.columns.map(({ endsAbove }) => endsAbove).join(', ')}px above the gallery's`,
        ...(layout.rails ? [`${layout.rails} rail cards`] : []),
        `${layout.overflow}px overflow`,
      ].join('; ')
    : 'A picture, no live cards'
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`)
writeFileSync(
  join(out, 'summary.md'),
  [
    '# Home gallery, before and after #1642',
    '',
    `Captured ${record.capturedAt} in ${record.browser}. shadcn: ${record.builds.shadcn.join(', ')}. Before: ${record.builds.before}. After: ${record.builds.after}.`,
    '',
    '## Layout',
    '',
    'One window, resized in this order.',
    '',
    ...table(
      ['Width and theme', 'shadcn', 'Before', 'After'],
      themes.flatMap((theme) =>
        widths.map((width, index) => [
          `${width} ${theme}`,
          ...sides.map((side) => cell(of(side, theme).layouts[index]!.layout)),
        ]),
      ),
    ),
    '',
    '## Tab order of the fifth column',
    '',
    ...table(
      ['Theme', 'shadcn', 'After'],
      themes.map((theme) => [
        theme,
        ...(['shadcn', 'after'] as const).map((side) =>
          of(side, theme)
            .stops!.map(({ name, ring }) => `${name} (${ring})`)
            .join(', '),
        ),
      ]),
    ),
    '',
    '## Controls',
    '',
    ...table(
      ['Control and theme', 'shadcn', 'After'],
      themes.flatMap((theme) =>
        [...boxes, ...buttons].map((name) => [
          `${name}, ${theme}`,
          ...(['shadcn', 'after'] as const).map((side) =>
            Object.entries(of(side, theme).presses![name]!)
              .map(([action, result]) => `${action}: ${result}`)
              .join('<br>'),
          ),
        ]),
      ),
    ),
    '',
    '## What moves after a press',
    '',
    ...table(
      ['Site and motion setting', 'Transitions'],
      Object.entries(motions).map(([name, properties]) => [name, properties.join(', ') || 'none']),
    ),
    '',
    '## Larger default text, after',
    '',
    ...table(
      ['Default text size', '1899px', '1900px'],
      Object.entries(largerText).map(([size, layouts]) => [size, cell(layouts[1899]), cell(layouts[1900])]),
    ),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
