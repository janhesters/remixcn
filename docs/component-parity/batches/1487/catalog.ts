// Checks how long color changes take and which cursor each control shows on
// every component page after #1487, in headless Chromium at 1280×800 in light.
// For each of the 66 component pages it reads the previews at rest on
// shadcn's live page and on two RemixCN builds, before and after. Opened
// popups aren't in it. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1487/catalog.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes catalog.json and catalog.md into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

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
/** shadcn's Sidebar and Typography pages show no live preview, so these read the demos' own pages. */
const demoPages: Record<string, string> = {
  sidebar: 'https://ui.shadcn.com/view/base-nova/sidebar-demo',
  typography: 'https://ui.shadcn.com/view/new-york-v4/typography-demo',
}
const sides = ['shadcn', 'before', 'after'] as const

/** How many elements of each part show each value, such as `{ button: { '0.15s': 12 } }`. */
type Tally = Record<string, Record<string, number>>
interface Reading {
  previews: number
  /** The length of each part's color changes. */
  durations: Tally
  /** The cursor over each control that takes presses, and over each disabled one, from its own style or its parent's. Links are out: browsers show the pointer on them. */
  enabled: Tally
  disabled: Tally
}

/** Runs in the page. */
function read(selector: string): Reading {
  let reading: Reading = { previews: 0, durations: {}, enabled: {}, disabled: {} }
  let count = (tally: Tally, part: string, value: string) => {
    let row = (tally[part] ??= {})
    row[value] = (row[value] ?? 0) + 1
  }
  let colors = ['all', 'color', 'background-color', 'border-color', 'border-top-color', 'box-shadow']
  let controls =
    'button, input:not([type="hidden"]), select, textarea, summary, label, [role="button"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="slider"]'
  let cursorOf = (element: Element): string => {
    let style = getComputedStyle(element)
    if (style.pointerEvents === 'none') return element.parentElement ? cursorOf(element.parentElement) : 'default'
    if (style.cursor !== 'auto') return style.cursor
    return element.matches('input:not([type="checkbox"], [type="radio"], [type="range"]), textarea')
      ? 'text'
      : 'default'
  }
  let previews = [...document.querySelectorAll(selector)]
  reading.previews = previews.length
  for (let element of previews.flatMap((preview) => [...preview.querySelectorAll('*')])) {
    if (!element.checkVisibility()) continue
    let part = element.getAttribute('data-slot') ?? element.tagName.toLowerCase()
    let style = getComputedStyle(element)
    let durations = style.transitionDuration.split(', ')
    let timed = style.transitionProperty
      .split(', ')
      .map((property, index) => ({ property, duration: durations[index % durations.length]! }))
      .filter(({ property, duration }) => colors.includes(property) && duration !== '0s')
    for (let duration of new Set(timed.map(({ duration }) => duration))) count(reading.durations, part, duration)
    if (element.matches(controls)) {
      let off = element.matches(':disabled, [aria-disabled="true"], [data-disabled]:not([data-disabled="false"])')
      count(off ? reading.disabled : reading.enabled, part, cursorOf(element))
    }
  }
  return reading
}

const browser = await chromium.launch()
const builds = new Set<string>()

async function readPage(url: string, selector: string) {
  let page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  try {
    let response = await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
    if (!response?.ok()) throw new Error(`${url}: ${response?.status()}`)
    let build = (await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1]
    if (build) builds.add(build)
    await page
      .locator(selector)
      .first()
      .waitFor({ state: 'attached', timeout: 20_000 })
      .catch(() => console.log(`No preview on ${url}`))
    await page.waitForTimeout(1000)
    return await page.evaluate(read, selector)
  } finally {
    await page.close()
  }
}

const rows: Record<string, Record<(typeof sides)[number], Reading>> = {}
const jobs = [...components]
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    let path = new URL(job.remixcn.url).pathname
    let [shadcn, before, after] = await Promise.all([
      readPage(demoPages[job.name] ?? job.shadcn.url, demoPages[job.name] ? 'body' : '.preview'),
      readPage(new URL(path, values.before).href, '[data-docs-preview]'),
      readPage(new URL(path, values.after).href, '[data-docs-preview]'),
    ])
    rows[job.name] = { shadcn, before, after }
  }
}
await Promise.all(Array.from({ length: 10 }, work))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless, at 1280×800 in light`
await browser.close()

const names = components.map(({ name }) => name)
writeFileSync(
  join(out, 'catalog.json'),
  `${JSON.stringify({
    captured,
    builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
    rows: Object.fromEntries(names.map((name) => [name, rows[name]])),
  })}\n`,
)

const total = (tally: Tally, value: string) => Object.values(tally).reduce((sum, row) => sum + (row[value] ?? 0), 0)
/** The parts that show a value, such as `button ×4`. */
const partsWith = (tally: Tally, matches: (value: string, part: string) => boolean) =>
  Object.entries(tally)
    .flatMap(([part, row]) =>
      Object.entries(row)
        .filter(([value]) => matches(value, part))
        .map(([value, times]) => `${part} ${value} ×${times}`),
    )
    .join(', ') || 'None'
const table = [
  "| Page | 100ms, before | 100ms, after | Other lengths than 150ms, after | Pointer where shadcn's part has none, after (links left out) | Cursor of disabled controls, shadcn | Cursor of disabled controls, after |",
  '| --- | --- | --- | --- | --- | --- | --- |',
  ...names.map((name) => {
    let { shadcn, before, after } = rows[name]!
    let cells = [
      name,
      String(total(before.durations, '0.1s')),
      String(total(after.durations, '0.1s')),
      partsWith(after.durations, (value) => value !== '0.15s'),
      partsWith(after.enabled, (value, part) => value === 'pointer' && !shadcn.enabled[part]?.pointer),
      partsWith(shadcn.disabled, () => true),
      partsWith(after.disabled, () => true),
    ]
    return `| ${cells.join(' | ')} |`
  }),
]
writeFileSync(
  join(out, 'catalog.md'),
  [
    '# Color changes and cursors on every component page after #1487',
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'The counts are elements of the previews at rest whose color, background, border or shadow changes over that time. Each part is named by its `data-slot`, or its tag without one.',
    '',
    ...table,
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}: ${names.length} pages`)
