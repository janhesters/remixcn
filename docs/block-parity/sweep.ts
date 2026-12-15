// Compares every block of the catalog with shadcn's live block in one pass, in
// headless Chromium, in light and dark at 1280×800, 768×1024 and 390×844, on
// each block's own page. For each window and theme it keeps a side-by-side
// screenshot, how many visible parts of each data-slot the block shows, and the
// computed size, corners, spacing, type, colors, borders and shadow of the
// first visible part of each slot, then lists every value that differs. Both
// sides' clocks read noon on the day RemixCN's previews call today, so a
// calendar shows the same month and today on both, and each calendar's month
// and today are recorded and compared too. A page that doesn't load, or shows
// none of the block's parts, stops the sweep. It reaches shadcn's live site,
// so no check lane runs it. Each block's own
// record, such as sidebar-07.md, holds its states and interactions; this is
// the sweep that checks them all again on one build (#410).
//
// Usage: bun run parity:blocks-sweep [<block>…] --remixcn <origin> --ref <build> [--out <dir>]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { blockToday } from '../../apps/docs/app/blocks.ts'
import { writePair } from '../component-parity/capture.ts'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'
type Measure = { count: number; styles: Record<string, string> | null }
type Calendar = { month: string | null; today: string | null }
type Sample = {
  width: number
  height: number
  scrollsSideways: boolean
  slots: Record<string, Measure>
  calendars: Calendar[]
}

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'phone', width: 390, height: 844 },
] as const
const themes: Theme[] = ['light', 'dark']

/** The slots the blocks share with the components, measured on both sites. */
export const slots = [
  'sidebar',
  'sidebar-header',
  'sidebar-content',
  'sidebar-footer',
  'sidebar-group',
  'sidebar-group-label',
  'sidebar-menu',
  'sidebar-menu-button',
  'sidebar-menu-sub-button',
  'sidebar-menu-action',
  'sidebar-menu-badge',
  'sidebar-input',
  'sidebar-trigger',
  'sidebar-inset',
  'sidebar-rail',
  'breadcrumb',
  'breadcrumb-list',
  'breadcrumb-link',
  'breadcrumb-page',
  'separator',
  'avatar',
  'card',
  'card-header',
  'card-title',
  'card-description',
  'card-content',
  'card-footer',
  'field',
  'field-group',
  'field-label',
  'field-description',
  'field-separator',
  'input',
  'button',
  'badge',
  'tabs-list',
  'tabs-trigger',
  'toggle-group',
  'toggle-group-item',
  'select-trigger',
  'checkbox',
  'table',
  'table-head',
  'table-cell',
  'chart',
  'calendar',
]

const properties = [
  'width',
  'height',
  'border-radius',
  'padding',
  'gap',
  'font-size',
  'font-weight',
  'line-height',
  'color',
  'background-color',
  'border-top',
  'box-shadow',
]

/** Reads each slot's visible parts and the first one's computed styles, with colors in sRGB bytes. */
function measure(input: { slots: string[]; properties: string[] }): Sample {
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
  let visible = (element: Element) => {
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    return box.width > 0 && box.height > 0 && style.visibility !== 'hidden' && style.display !== 'none'
  }
  let result: Record<string, Measure> = {}
  for (let slot of input.slots) {
    // RemixCN's trigger is a button() first, whose data-slot it keeps, so both sites' trigger is found by data-sidebar.
    let selector = slot === 'sidebar-trigger' ? '[data-sidebar="trigger"]' : `[data-slot="${slot}"]`
    let parts = [...document.querySelectorAll(selector)].filter(visible)
    let first = parts[0]
    let computed = first ? getComputedStyle(first) : null
    result[slot] = {
      count: parts.length,
      styles: computed
        ? Object.fromEntries(
            input.properties.map((property) => {
              let value = computed!.getPropertyValue(property).replace(colors, (color) => rgb(color))
              if (property === 'width' || property === 'height') {
                let box = first!.getBoundingClientRect()
                value = `${Math.round((property === 'width' ? box.width : box.height) * 100) / 100}px`
              }
              if (property === 'border-top' && (value.startsWith('0px') || / none /.test(value))) value = 'none'
              return [property, value]
            }),
          )
        : null,
    }
  }
  let calendars = [...document.querySelectorAll('[data-slot="calendar"]')].filter(visible).map((calendar) => ({
    month: calendar.querySelector('[role="grid"]')?.getAttribute('aria-label') ?? null,
    today: calendar.querySelector('[data-today="true"], [aria-current="date"]')?.textContent?.trim() ?? null,
  }))
  return {
    calendars,
    width: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
    scrollsSideways: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    slots: result,
  }
}

async function open(page: Page, url: string) {
  let response = await page.goto(url, { waitUntil: 'load' })
  if (!response?.ok()) throw new Error(`${url} answered ${response?.status() ?? 'nothing'}`)
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
}

async function sample(browser: Browser, url: string, viewport: (typeof viewports)[number], theme: Theme) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  await context.clock.setFixedTime(new Date(`${blockToday}T12:00:00`))
  try {
    let page = await context.newPage()
    await open(page, url)
    let measured = await page.evaluate(measure, { slots, properties })
    if (Object.values(measured.slots).every((slot) => slot.count === 0))
      throw new Error(`${url} shows none of the block's parts`)
    let shot = await page.screenshot()
    return { measured, shot }
  } finally {
    await context.close().catch(() => {})
  }
}

/** Every slot whose visible count or first part's measured value differs between the sites. */
export function compare(shadcn: Sample, remixcn: Sample) {
  let found: Array<{ slot: string; property: string; shadcn: string; remixcn: string }> = []
  let calendars = (sample: Sample) => JSON.stringify(sample.calendars)
  if (calendars(shadcn) !== calendars(remixcn))
    found.push({
      slot: 'calendar',
      property: 'month and today',
      shadcn: calendars(shadcn),
      remixcn: calendars(remixcn),
    })
  for (let slot of slots) {
    let left = shadcn.slots[slot]
    let right = remixcn.slots[slot]
    if (!left || !right) continue
    if (left.count !== right.count)
      found.push({ slot, property: 'count', shadcn: String(left.count), remixcn: String(right.count) })
    if (!left.styles || !right.styles) continue
    for (let property of properties) {
      if (left.styles[property] !== right.styles[property])
        found.push({ slot, property, shadcn: left.styles[property], remixcn: right.styles[property] })
    }
  }
  return found
}

async function sweep(browser: Browser, name: string, origin: string, ref: string, out: string) {
  let urls: Record<Side, string> = {
    shadcn: `https://ui.shadcn.com/view/new-york-v4/${name}`,
    remixcn: `${origin}/blocks/view/${name}/`,
  }
  let folder = join(out, name)
  mkdirSync(join(folder, 'pairs'), { recursive: true })
  let combos: Record<string, unknown> = {}
  for (let viewport of viewports) {
    for (let theme of themes) {
      let combo = `${viewport.name}-${theme}`
      let [left, right] = await Promise.all([
        sample(browser, urls.shadcn, viewport, theme),
        sample(browser, urls.remixcn, viewport, theme),
      ])
      let file = `pairs/${combo}.webp`
      await writePair(
        browser,
        folder,
        file,
        `${name}, ${viewport.width}×${viewport.height}, ${theme}`,
        {
          shadcn: left.shot,
          remixcn: right.shot,
        },
        { shadcn: [], remixcn: [] },
      )
      combos[combo] = {
        pair: file,
        shadcn: left.measured,
        remixcn: right.measured,
        differences: compare(left.measured, right.measured),
      }
    }
  }
  let capture = {
    block: name,
    inputs: {
      capturedAt: new Date().toISOString(),
      browser: `Chromium ${browser.version()}, headless`,
      urls,
      remixcnBuild: ref,
      viewports,
      themes: 'prefers-color-scheme light and dark, a fresh context per window and theme',
      clock: `fixed at ${blockToday}T12:00 local time on both sides`,
      reducedMotion: 'reduce',
    },
    combos,
  }
  writeFileSync(join(folder, 'capture.json'), `${JSON.stringify(capture, null, 2)}\n`)
  return capture
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string', default: 'http://localhost:4441' },
      ref: { type: 'string', default: 'local build' },
    },
  })
  let catalog = JSON.parse(readFileSync(new URL('../../registry/catalog.json', import.meta.url), 'utf8'))
  let names: string[] = catalog.blocks.items.map((item: { name: string }) => item.name)
  let unknown = positionals.filter((name) => !names.includes(name))
  if (unknown.length > 0) throw new Error(`No block named ${unknown.join(', ')} in registry/catalog.json`)
  let out = resolve(values.out ?? join(tmpdir(), 'remixcn-block-sweep'))
  let browser = await chromium.launch()
  try {
    for (let name of positionals.length > 0 ? positionals : names) {
      await sweep(browser, name, values.remixcn!.replace(/\/$/, ''), values.ref!, out)
      console.log(`${name} done`)
    }
  } finally {
    await browser.close()
  }
  console.log(`Wrote ${out}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
