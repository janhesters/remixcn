// Compares the home page's gallery on shadcn/ui with two RemixCN builds, the
// one before #1519 and the one after it, in headless Chromium. In light and
// dark, it records each width's columns, the sidebar cards' rows and labels,
// and the gallery's overflow, then the text of the five cards #1519 changed
// at 1440, and what Forgot? answers to: the points around it that reach it, a
// pointer press beside its text, Enter and its place in the Tab order. On a
// phone with touch, it taps a sidebar row. It writes three-way WebP pictures,
// shadcn, before and after, at one scale. It reaches ui.shadcn.com, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/1519/gallery.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes gallery.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
const themes: Theme[] = ['light', 'dark']
const urls: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }

/** Each width with its height. The pictured ones get a picture of the whole gallery. */
const sizes = [
  { width: 1440, height: 900, pictured: true },
  { width: 1400, height: 900, pictured: false },
  { width: 1385, height: 900, pictured: false },
  { width: 1280, height: 800, pictured: false },
  { width: 1031, height: 768, pictured: false },
  { width: 1024, height: 768, pictured: true },
  { width: 1009, height: 768, pictured: false },
  { width: 768, height: 1024, pictured: false },
  { width: 640, height: 900, pictured: false },
  { width: 500, height: 900, pictured: true },
  { width: 390, height: 844, pictured: true },
  { width: 360, height: 800, pictured: true },
  { width: 344, height: 800, pictured: false },
  { width: 320, height: 640, pictured: false },
]
const cards = [
  ['contribution-history', 'Contribution History'],
  ['claimable-balance', 'Claimable Balance'],
  ['dividend-income', 'Q2 Dividend Income'],
  ['payout-threshold', 'Payout Threshold'],
  ['account-access', 'Account Access'],
] as const

const galleryOf = (page: Page, side: Side, width: number) =>
  page.locator(
    side !== 'shadcn'
      ? '[data-docs-showcase]'
      : width < 768
        ? 'main section[class*="md:hidden"]'
        : '[data-slot="demo"]',
  )
const cardOf = (page: Page, side: Side, title: string) =>
  page
    .locator(side === 'shadcn' ? '[data-slot="demo"] [data-slot="card"]' : '[data-docs-showcase] [data-slot="card"]')
    .filter({ hasText: title })
    .first()

async function open(browser: Browser, side: Side, width: number, height: number, theme: Theme, touch = false) {
  let context = await browser.newContext({
    viewport: { width, height },
    colorScheme: theme,
    reducedMotion: 'reduce',
    hasTouch: touch,
    isMobile: touch,
  })
  let page = await context.newPage()
  let response = await page.goto(urls[side], { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  if (side !== 'shadcn') await page.locator('[data-docs-showcase-canvas]:not([inert])').waitFor()
  let html = side === 'shadcn' ? ((await response?.text()) ?? '') : ''
  return { page, build: html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? null, close: () => context.close() }
}

/** Runs in the page: the gallery's visible columns, its sidebar cards and whether anything runs past the window. */
function readLayout(selector: string) {
  let gallery = document.querySelector(selector)
  if (!gallery?.checkVisibility()) return null
  let grid = gallery.querySelector('[data-docs-showcase-canvas]') ?? gallery.querySelector(':scope > div.grid')
  let end = gallery.getBoundingClientRect().bottom
  let columns = [...(grid?.children ?? [])]
    .filter((column) => column.checkVisibility())
    .map((column) => {
      let last = [...column.querySelectorAll('[data-slot="card"]')].filter((card) => card.checkVisibility()).at(-1)
      return {
        left: column.getBoundingClientRect().left,
        width: Math.round(column.getBoundingClientRect().width),
        endsAbove: Math.round(end - (last?.getBoundingClientRect().bottom ?? end)),
      }
    })
    .sort((a, b) => a.left - b.left)
  let labels = [...gallery.querySelectorAll('[data-slot="sidebar-group-label"]')].filter((label) =>
    label.checkVisibility(),
  )
  let sidebars = labels.map((label) => {
    let card = label.closest('[data-slot="card"]')!
    let box = card.getBoundingClientRect()
    let clipped = [...card.querySelectorAll('[data-slot="sidebar-menu-button"]')].filter((button) => {
      let range = document.createRange()
      range.selectNodeContents(button)
      let text = range.getBoundingClientRect()
      let { left, right } = button.getBoundingClientRect()
      return button.scrollWidth > button.clientWidth || text.left < left || text.right > right
    })
    return {
      label: label.textContent,
      left: Math.round(box.left),
      top: Math.round(box.top),
      width: Math.round(box.width),
      clipped: clipped.map((button) => button.textContent?.trim()),
    }
  })
  return {
    height: Math.round(gallery.getBoundingClientRect().height),
    columns: columns.map(({ width, endsAbove }) => ({ width, endsAbove })),
    sidebarRows: [...new Set(sidebars.map(({ top }) => top))]
      .sort((a, b) => a - b)
      .map((top) =>
        sidebars
          .filter((card) => card.top === top)
          .sort((a, b) => a.left - b.left)
          .map(({ label, width }) => `${label} ${width}px`),
      ),
    clipped: sidebars.flatMap((card) => card.clipped),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }
}

/** Probes the points around an element one pixel apart and gives the box of those that reach it. */
function hitBox(target: Element) {
  let box = target.getBoundingClientRect()
  let xs: number[] = []
  let ys: number[] = []
  for (let y = Math.floor(box.top) - 12; y <= box.bottom + 12; y++) {
    for (let x = Math.floor(box.left) - 12; x <= box.right + 12; x++) {
      let hit = document.elementFromPoint(x + 0.5, y + 0.5)
      if (hit && target.contains(hit)) {
        xs.push(x)
        ys.push(y)
      }
    }
  }
  return {
    text: `${Math.round(box.width)}×${Math.round(box.height)}`,
    reaches: xs.length ? `${Math.max(...xs) - Math.min(...xs) + 1}×${Math.max(...ys) - Math.min(...ys) + 1}` : 'none',
  }
}

/** What Forgot? answers to by pointer and keyboard, and where Tab reaches it. */
async function pressForgot(page: Page, side: Side) {
  let card = cardOf(page, side, 'Account Access')
  let forgot = card.getByText('Forgot?', { exact: true })
  if ((await forgot.count()) === 0) return null
  await forgot.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let hit = await forgot.evaluate(hitBox)
  let url = page.url()
  let result = async () => ({
    status: side === 'shadcn' ? null : await card.locator('[role="status"]').textContent(),
    address: page.url() === url ? 'unchanged' : page.url().replace(url, ''),
    focused: await forgot.evaluate((element) => element === document.activeElement),
  })
  let clear = () => (side === 'shadcn' ? page.goto(url) : card.getByRole('button', { name: /Danger Zone/ }).click())

  let box = (await forgot.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y - 2)
  let edge = await result()
  await clear()
  await forgot.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  await card.locator('input[type="email"]').focus()
  let order = ['email']
  for (let stop of ['second', 'third']) {
    await page.keyboard.press('Tab')
    order.push(
      await page.evaluate(
        (stop) =>
          (document.activeElement as HTMLInputElement | null)?.type === 'password'
            ? 'password'
            : (document.activeElement?.textContent?.trim() ?? stop),
        stop,
      ),
    )
  }
  await page.keyboard.press('Shift+Tab')
  let ring = await forgot.evaluate((element) => {
    let style = getComputedStyle(element)
    return `outline ${style.outlineStyle} ${style.outlineWidth}, shadow ${style.boxShadow === 'none' ? 'none' : 'drawn'}`
  })
  let focusShot = await card.screenshot()
  await page.keyboard.press('Enter')
  return { hit, pressAboveText: edge, order, ring, enter: await result(), focusShot }
}

/** Puts the three sides' screenshots beside each other at one scale and writes them as WebP. */
async function writeThree(browser: Browser, file: string, caption: string, shots: Partial<Record<Side, Buffer>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let data = await page.evaluate(
    async ({ caption, pictures }) => {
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
      let widths = images.map(({ image }) => image?.width ?? 160)
      let canvas = document.createElement('canvas')
      canvas.width = widths.reduce((sum, width) => sum + width, gap * (images.length - 1))
      canvas.height = 52 + Math.max(...images.map(({ image }) => image?.height ?? 40))
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      let left = 0
      for (let [index, { title, image }] of images.entries()) {
        context.font = '600 15px sans-serif'
        if (index === 0) context.fillText(caption, 4, 18)
        context.font = '13px sans-serif'
        context.fillText(title, left + 4, 42)
        if (image) context.drawImage(image, left, 52)
        else context.fillText('Not there', left + 4, 72)
        left += widths[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    {
      caption,
      pictures: sides.map((side) => ({
        title: titles[side],
        source: shots[side] ? `data:image/png;base64,${shots[side].toString('base64')}` : null,
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
}

const shoot = (locator: Locator) => locator.screenshot({ animations: 'disabled' })

const browser = await chromium.launch()
const builds = new Set<string>()
const layouts: Record<string, Record<Side, ReturnType<typeof readLayout>>> = {}
const texts: Record<string, Record<Side, string[]>> = {}
const forgot: Record<
  string,
  Record<Side, Omit<NonNullable<Awaited<ReturnType<typeof pressForgot>>>, 'focusShot'> | null>
> = {}
const taps: Record<string, unknown> = {}

for (let theme of themes) {
  for (let { width, height, pictured } of sizes) {
    let shots: Partial<Record<Side, Buffer>> = {}
    let row = {} as (typeof layouts)[string]
    for (let side of sides) {
      let { page, build, close } = await open(browser, side, width, height, theme)
      if (build) builds.add(build)
      row[side] = await page.evaluate(readLayout, side === 'shadcn' ? '[data-slot="demo"]' : '[data-docs-showcase]')
      if (pictured) shots[side] = await shoot(galleryOf(page, side, width))
      await close()
    }
    layouts[`${width} ${theme}`] = row
    if (pictured) await writeThree(browser, `gallery-${width}-${theme}.webp`, `Gallery, ${width}px, ${theme}`, shots)
  }

  let shots = Object.fromEntries(cards.map(([id]) => [id, {}])) as Record<string, Partial<Record<Side, Buffer>>>
  let focused: Partial<Record<Side, Buffer>> = {}
  for (let side of sides) {
    let { page, close } = await open(browser, side, 1440, 900, theme)
    // The bottom fade would dim the last cards, which the gallery pictures show under it.
    await page.addStyleTag({
      content: '[data-docs-showcase-fade], [data-slot="demo"] > div.bottom-0 { visibility: hidden !important }',
    })
    for (let [id, title] of cards) {
      let card = cardOf(page, side, title)
      shots[id]![side] = await shoot(card)
      texts[id] ??= {} as (typeof texts)[string]
      texts[id][side] = (await card.innerText())
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    }
    let pressed = await pressForgot(page, side)
    forgot[theme] ??= {} as (typeof forgot)[string]
    if (pressed) {
      let { focusShot, ...rest } = pressed
      focused[side] = focusShot
      forgot[theme][side] = rest
    } else forgot[theme][side] = null
    await close()
  }
  for (let [id, title] of cards)
    await writeThree(browser, `card-${id}-${theme}.webp`, `${title}, 1440px, ${theme}`, shots[id]!)
  await writeThree(browser, `forgot-focused-${theme}.webp`, `Forgot? with keyboard focus, 1440px, ${theme}`, focused)

  for (let width of [390, 360]) {
    let { page, close } = await open(browser, 'after', width, 844, theme, true)
    let row = page.locator('[data-docs-showcase]').getByRole('button', { name: 'Transactions' })
    await row.scrollIntoViewIfNeeded()
    let box = (await row.boundingBox())!
    await page.touchscreen.tap(box.x + box.width - 4, box.y + 4)
    taps[`${width} ${theme}`] = {
      row: `${Math.round(box.width)}×${Math.round(box.height)}`,
      pressed: await row.getAttribute('aria-pressed'),
    }
    await close()
  }
}

const record = {
  capturedAt: new Date().toISOString(),
  browser: `Chromium ${browser.version()}, headless`,
  builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
  layouts,
  texts,
  forgot,
  taps,
}
await browser.close()
writeFileSync(join(out, 'gallery.json'), `${JSON.stringify(record, null, 2)}\n`)

const cell = (layout: ReturnType<typeof readLayout>) =>
  layout
    ? [
        `${layout.sidebarRows.length} rows: ${layout.sidebarRows.map((row) => row.join(', ')).join(' / ')}`,
        `columns end ${layout.columns.map(({ endsAbove }) => endsAbove).join(', ')}px above the gallery's end`,
        `${layout.height}px tall`,
        `${layout.clipped.length} clipped labels`,
        `${layout.overflow}px overflow`,
      ].join('; ')
    : 'A picture, no live cards'
writeFileSync(
  join(out, 'summary.md'),
  [
    '# Home gallery, before and after #1519',
    '',
    `Captured ${record.capturedAt} in ${record.browser}. shadcn: ${record.builds.shadcn.join(', ')}. Before: ${record.builds.before}. After: ${record.builds.after}.`,
    '',
    '## Layout',
    '',
    '| Width and theme | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(layouts).map(
      ([size, row]) => `| ${size} | ${sides.map((side) => cell(row[side])).join(' | ')} |`,
    ),
    '',
    '## Card text at 1440',
    '',
    '| Card | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(texts).map(
      ([id, row]) => `| ${id} | ${sides.map((side) => row[side].join('<br>')).join(' | ')} |`,
    ),
    '',
    '## Forgot?',
    '',
    '```json',
    JSON.stringify(forgot, null, 2),
    '```',
    '',
    '## Taps on a phone, after',
    '',
    '```json',
    JSON.stringify(taps, null, 2),
    '```',
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
