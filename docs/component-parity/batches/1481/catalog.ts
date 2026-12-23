// Checks the colors of every component page after #1481, in headless Chromium
// at 1280×800, in light and dark. For each of the 66 component pages it reads
// the theme's tokens inside the previews of shadcn's page and of two RemixCN
// builds, before and after, and counts the borders, fills and texts in
// RemixCN's previews that still paint one of the former, stronger values. It
// reads the pages at rest, so opened popups aren't in it. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1481/catalog.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes catalog.json and catalog.md into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const { components } = JSON.parse(readFileSync(new URL('../../inventory.json', import.meta.url), 'utf8')) as {
  components: { name: string; shadcn: { url: string }; remixcn: { url: string } }[]
}
const themes = ['light', 'dark'] as const
const tokens = ['--input', '--muted-foreground', '--destructive', '--ring', '--border'] as const
type Tokens = Record<(typeof tokens)[number], string>
type Painted = Record<'border' | 'fill' | 'text', Record<string, number>>

/** Runs in the page: the tokens inside a preview, and how often each color shows on the previews' elements. */
function read({ selector, tokens }: { selector: string; tokens: readonly string[] }) {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let known = new Map<string, string>()
  let rgba = (color: string) => {
    if (!known.has(color)) {
      let bytes = ['#000', '#fff'].flatMap((surface) => {
        context.fillStyle = surface
        context.fillRect(0, 0, 1, 1)
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
        let [r, g, b] = context.getImageData(0, 0, 1, 1).data
        return [r, g, b]
      })
      let alpha = 1 - (bytes[3]! - bytes[0]!) / 255
      known.set(
        color,
        alpha <= 0.001
          ? 'transparent'
          : `rgb(${bytes
              .slice(0, 3)
              .map((byte) => Math.min(255, Math.round(byte / alpha)))
              .join(', ')})${alpha > 0.999 ? '' : ` at ${Math.round(alpha * 100)}%`}`,
      )
    }
    return known.get(color)!
  }
  let previews = [...document.querySelectorAll(selector)]
  let probe = document.createElement('span')
  ;(previews[0] ?? document.body).append(probe)
  let resolve = (token: string) => {
    probe.style.color = `var(${token})`
    return rgba(getComputedStyle(probe).color)
  }
  let resolved = Object.fromEntries(tokens.map((token) => [token, resolve(token)]))
  let charts = [1, 2, 3, 4, 5].map((step) => resolve(`--chart-${step}`))
  probe.remove()

  let painted = { border: {}, fill: {}, text: {} } as Record<'border' | 'fill' | 'text', Record<string, number>>
  let count = (kind: keyof typeof painted, color: string) => {
    let name = rgba(color)
    if (name !== 'transparent') painted[kind][name] = (painted[kind][name] ?? 0) + 1
  }
  for (let element of previews.flatMap((preview) => [...preview.querySelectorAll('*')])) {
    if (!element.checkVisibility()) continue
    let style = getComputedStyle(element)
    if (style.borderTopStyle !== 'none' && style.borderTopWidth !== '0px') count('border', style.borderTopColor)
    if (style.borderLeftStyle !== 'none' && style.borderLeftWidth !== '0px') count('border', style.borderLeftColor)
    count('fill', style.backgroundColor)
    if ([...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()))
      count('text', style.color)
  }
  return { previews: previews.length, tokens: resolved, charts, painted }
}

const browser = await chromium.launch()
const builds = new Set<string>()

async function readPage(url: string, theme: (typeof themes)[number], selector: string) {
  let page: Page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: theme })
  try {
    let response = await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
    if (!response?.ok()) throw new Error(`${url}: ${response?.status()}`)
    let build = (await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1]
    if (build) builds.add(build)
    // A page without a preview, such as a guide, still gives its tokens.
    await page
      .locator(selector)
      .first()
      .waitFor({ state: 'attached', timeout: 20_000 })
      .catch(() => console.log(`No preview on ${url}`))
    await page.waitForTimeout(1000)
    return (await page.evaluate(read, { selector, tokens })) as {
      previews: number
      tokens: Tokens
      charts: string[]
      painted: Painted
    }
  } finally {
    await page.close()
  }
}

/** The channels of a color this script writes, and whether it's opaque. */
function parts(color: string) {
  let [r = NaN, g = NaN, b = NaN] = (color.match(/\d+/g) ?? []).map(Number)
  return { bytes: [r, g, b], opaque: !color.includes(' at ') }
}

/**
 * Counts the parts that still paint a former value: borders in --input or
 * --destructive, fills made from --input, and texts in --muted-foreground or
 * --destructive. The ring shows only on focus. An opaque fill counts only when
 * no current chart color has the same value.
 */
function former(painted: Painted, before: Tokens, after: Tokens, charts: string[]) {
  let was = (names: (typeof tokens)[number][]) =>
    names.filter((token) => before[token] !== after[token]).map((token) => before[token])
  let near = (color: string, value: string) =>
    parts(color).bytes.every((byte, index) => Math.abs(byte - parts(value).bytes[index]!) <= 2)
  let count = (colors: Record<string, number>, matches: (color: string) => boolean) =>
    Object.entries(colors).reduce((sum, [color, times]) => sum + (matches(color) ? times : 0), 0)
  return {
    border: count(painted.border, (color) => was(['--input', '--destructive']).includes(color)),
    fill: count(painted.fill, (color) =>
      was(['--input']).some((value) => near(color, value) && !(parts(color).opaque && charts.includes(color))),
    ),
    text: count(painted.text, (color) => was(['--muted-foreground', '--destructive']).includes(color)),
  }
}

interface Row {
  previews: Record<'shadcn' | 'before' | 'after', number>
  tokens: Record<'shadcn' | 'before' | 'after', Tokens>
  former: Record<'before' | 'after', Record<keyof Painted, number>>
  /** The colors RemixCN's previews paint after the change, and shadcn's page doesn't. */
  onlyAfter: Record<keyof Painted, string[]>
}
const rows: Record<string, Row> = {}
const jobs = components.flatMap((component) => themes.map((theme) => ({ component, theme })))

async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    let { component, theme } = job
    let path = new URL(component.remixcn.url).pathname
    let [shadcn, before, after] = await Promise.all([
      readPage(component.shadcn.url, theme, '.preview'),
      readPage(new URL(path, values.before).href, theme, '[data-docs-preview]'),
      readPage(new URL(path, values.after).href, theme, '[data-docs-preview]'),
    ])
    let only = (kind: keyof Painted) =>
      Object.keys(after.painted[kind]).filter((color) => !(color in shadcn.painted[kind]))
    rows[`${component.name} ${theme}`] = {
      previews: { shadcn: shadcn.previews, before: before.previews, after: after.previews },
      tokens: { shadcn: shadcn.tokens, before: before.tokens, after: after.tokens },
      former: {
        before: former(before.painted, before.tokens, after.tokens, after.charts),
        after: former(after.painted, before.tokens, after.tokens, after.charts),
      },
      onlyAfter: { border: only('border'), fill: only('fill'), text: only('text') },
    }
  }
}
await Promise.all([work(), work(), work()])
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless, at 1280×800`
await browser.close()

const names = components.flatMap(({ name }) => themes.map((theme) => `${name} ${theme}`))
writeFileSync(
  join(out, 'catalog.json'),
  `${JSON.stringify(
    {
      captured,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      rows: Object.fromEntries(names.map((name) => [name, rows[name]])),
    },
    null,
    1,
  )}\n`,
)
const total = (name: string, build: 'before' | 'after') =>
  Object.values(rows[name]!.former[build]).reduce((sum, count) => sum + count, 0)
const same = (name: string) =>
  tokens.every((token) => rows[name]!.tokens.shadcn[token] === rows[name]!.tokens.after[token])
writeFileSync(
  join(out, 'catalog.md'),
  [
    '# Every component page after #1481',
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    `"Same tokens" compares ${tokens.map((token) => `\`${token}\``).join(', ')} inside the previews with shadcn's page. "Former" counts the borders, fills and texts in the previews that paint a control's border and fill, muted text or destructive color from before the change.`,
    '',
    '| Page | Same tokens as shadcn | Former, before | Former, after |',
    '| --- | --- | --- | --- |',
    ...names.map(
      (name) => `| ${name} | ${same(name) ? 'Yes' : 'No'} | ${total(name, 'before')} | ${total(name, 'after')} |`,
    ),
    '',
  ].join('\n'),
)
let differing = names.filter((name) => !same(name)).length
let left = names.filter((name) => total(name, 'after') > 0)
console.log(
  `${names.length} readings: ${differing} with other tokens, ${left.length} with a former value: ${left.join(', ')}`,
)
