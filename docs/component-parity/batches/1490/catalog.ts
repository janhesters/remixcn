// Checks the cursor over each button and a small button's line height on every
// component page after #1490, in headless Chromium at 1280×800 in light. For
// each of the 66 component pages it reads the previews at rest on shadcn's live
// page and on two RemixCN builds, before and after. Buttons inside a closed
// popup aren't in it. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1490/catalog.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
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
/** shadcn's Sidebar page shows no live preview, so this reads the demo's own page. */
const demoPages: Record<string, string> = { sidebar: 'https://ui.shadcn.com/view/base-nova/sidebar-demo' }
const sides = ['shadcn', 'before', 'after'] as const

/** How many buttons show each value, such as `{ pointer: 12 }`. */
type Tally = Record<string, number>
interface Reading {
  previews: number
  /** The cursor over each native button that works and has Button's look. */
  buttons: Tally
  /** The cursor over each link with Button's look. */
  links: Tally
  /** The line height of each small button, as px and beside the text around it, and its height. */
  small: Tally
}

/** Runs in the page. shadcn's class names every Button, whatever its slot, and RemixCN's attributes do. */
function read({ within, shadcn }: { within: string; shadcn: boolean }): Reading {
  let reading: Reading = { previews: 0, buttons: {}, links: {}, small: {} }
  let count = (tally: Tally, value: string) => (tally[value] = (tally[value] ?? 0) + 1)
  let round = (value: number) => Math.round(value * 100) / 100
  let ratio = (element: Element) => {
    let style = getComputedStyle(element)
    return Math.round((parseFloat(style.lineHeight) / parseFloat(style.fontSize)) * 1000) / 1000
  }
  let previews = [...document.querySelectorAll(within)]
  reading.previews = previews.length
  let buttons = shadcn ? '.group\\/button' : '[data-variant][data-size]:is(button, a):not([data-slot^="toggle"])'
  for (let element of previews.flatMap((preview) => [...preview.querySelectorAll(buttons)])) {
    if (!element.checkVisibility()) continue
    let style = getComputedStyle(element)
    let works = style.pointerEvents !== 'none' && !element.matches(':disabled, [aria-disabled="true"]')
    let cursor = style.cursor.replace('auto', element.matches('a[href]') ? 'pointer' : 'default')
    if (works) count(element.matches('a') ? reading.links : reading.buttons, cursor)
    // Small is the one size whose text is 0.8rem.
    if (style.fontSize !== '12.8px' || !element.textContent?.trim()) continue
    let same = ratio(element) === ratio(element.parentElement!) ? 'as around it' : 'its own'
    count(
      reading.small,
      `${round(parseFloat(style.lineHeight))}px, ${same}, ${round(element.getBoundingClientRect().height)}px tall`,
    )
  }
  return reading
}

const browser = await chromium.launch()
const builds = new Set<string>()

async function readPage(url: string, within: string, shadcn: boolean) {
  let page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  try {
    let response = await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
    if (!response?.ok()) throw new Error(`${url}: ${response?.status()}`)
    let build = (await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1]
    if (build) builds.add(build)
    await page
      .locator(within)
      .first()
      .waitFor({ state: 'attached', timeout: 20_000 })
      .catch(() => console.log(`No preview on ${url}`))
    // RemixCN's previews are inert until their script runs, and some buttons, such as Carousel's, work only then.
    await page
      .waitForFunction((selector) => !document.querySelector(`${selector} [inert]`), within, { timeout: 10_000 })
      .catch(() => console.log(`A preview keeps inert parts on ${url}`))
    await page.waitForTimeout(1000)
    return await page.evaluate(read, { within, shadcn })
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
      readPage(demoPages[job.name] ?? job.shadcn.url, demoPages[job.name] ? 'body' : '.preview', true),
      readPage(new URL(path, values.before).href, '[data-docs-preview]', false),
      readPage(new URL(path, values.after).href, '[data-docs-preview]', false),
    ])
    rows[job.name] = { shadcn, before, after }
  }
}
await Promise.all(Array.from({ length: 12 }, work))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless, at 1280×800 in light`
await browser.close()

const names = components.map(({ name }) => name)
writeFileSync(
  join(out, 'catalog.json'),
  `${JSON.stringify({
    captured,
    builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
    rows: Object.fromEntries(names.map((name) => [name, rows[name]])),
  }).replaceAll(/"([a-z-]+)":\{"shadcn"/g, '\n"$1":{"shadcn"')}\n`,
)

const cells = (tally: Tally) =>
  Object.entries(tally)
    .map(([value, times]) => `${value} ×${times}`)
    .join('; ') || 'None'
const withButtons = names.filter((name) => sides.some((side) => Object.keys(rows[name]![side].buttons).length > 0))
const withSmall = names.filter((name) => sides.some((side) => Object.keys(rows[name]![side].small).length > 0))
const total = (side: (typeof sides)[number], kind: 'buttons' | 'links', value: string) =>
  names.reduce((sum, name) => sum + (rows[name]![side][kind][value] ?? 0), 0)
const table = (kind: 'buttons' | 'small', shown: string[]) => [
  '| Page | shadcn | Before | After |',
  '| --- | --- | --- | --- |',
  ...shown.map((name) => `| ${name} | ${sides.map((side) => cells(rows[name]![side][kind])).join(' | ')} |`),
]
writeFileSync(
  join(out, 'catalog.md'),
  [
    '# Buttons on every component page after #1490',
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    `The counts are buttons with Button's look that show in a preview at rest. ${withButtons.length} of ${names.length} pages have one that works. The pointer shows over ${total('before', 'buttons', 'pointer')} of them before and ${total('after', 'buttons', 'pointer')} after, and over ${total('shadcn', 'buttons', 'pointer')} on shadcn's pages. Every link with that look keeps it: ${total('after', 'links', 'pointer')} after.`,
    '',
    '## The cursor over a button that works',
    '',
    ...table('buttons', withButtons),
    '',
    "## A small button's line height",
    '',
    '"As around it" is the line height of the text around the button, which shadcn\'s small button takes. "Its own" doesn\'t follow it.',
    '',
    ...table('small', withSmall),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}: ${names.length} pages`)
