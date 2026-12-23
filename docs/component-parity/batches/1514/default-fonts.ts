// Measures Data Table's controls in the catalog's own setup, which table.ts
// leaves for one font on every side: shadcn's page in the fonts it loads, and
// RemixCN's in the pinned Inter, opened by the catalog's openDemo() and measured
// by its target(). It splits each width into the words and the rest, and presses
// the edges with a mouse or a finger, in English and in Arabic.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1514/default-fonts.ts --after <origin> --out <dir> [--after-ref <build>]
// It writes default-fonts.json and default-fonts.md into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, CDPSession, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { installPageHelpers } from '../../page-helpers.ts'
import { createFileCache, openDemo, viewportSizes } from '../../style-capture.ts'
import { targetWidthTolerance } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'
import { closeMenu, mark, pressEdges, settle } from './parts.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    after: { type: 'string' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.after || !values.out) throw new Error('Name --after and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const spec = styleSpecs.find(({ name }) => name === 'data-table')!
const sides = ['shadcn', 'remixcn'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.after }
const viewports = ['desktop', 'mobile'] as const
const themes = ['light', 'dark'] as const
const examples = { English: [undefined, 'DataTableDemo'], Arabic: ['rtl', 'DataTableRtl'] } as const
const controls = ['filter', 'columns', 'sort', 'row actions', 'previous', 'next'] as const
const pressed = ['columns', 'sort', 'row actions'] as const

type Reading = Record<string, string>
const readings: Record<string, Partial<Record<Side, Reading>>> = {}
const builds = new Set<string>()

/** Runs in the page: a control's pressable size, and what its width is made of. */
function measure(element: Element): Record<string, string> {
  let px = (value: number) => `${Math.round(value * 10) / 10 || 0}px`
  let style = getComputedStyle(element)
  let box = element.getBoundingClientRect()
  let target = window.__page.target(element)
  let range = document.createRange()
  range.selectNodeContents(element)
  let texts = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim())
  let words = texts.reduce((sum, node) => {
    range.selectNodeContents(node)
    return sum + range.getBoundingClientRect().width
  }, 0)
  let reading: Record<string, string> = {
    'target width': target ? px(target.width) : 'takes no press',
    'target height': target ? px(target.height) : 'takes no press',
    box: `${px(box.width)} × ${px(box.height)}`,
    padding: style.padding,
    'line height': style.lineHeight,
    'font size': style.fontSize,
  }
  if (words) {
    reading['width of the words'] = px(words)
    reading['width of the rest'] = px(box.width - words)
  }
  return reading
}

/** The fonts Chromium drew an element's words with. */
async function fontsOf(page: Page, session: CDPSession, name: string) {
  await session.send('DOM.enable')
  await session.send('CSS.enable')
  let { root } = await session.send('DOM.getDocument')
  let { nodeId } = await session.send('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: `[data-now] [data-part="${name}"]`,
  })
  let { fonts } = await session.send('CSS.getPlatformFontsForNode', { nodeId })
  return (
    fonts
      .map(({ familyName, isCustomFont }) => `${familyName} (${isCustomFont ? 'loaded by the page' : "the machine's"})`)
      .join(', ') || 'none'
  )
}

/** Downloads each of shadcn's files once for all its pages. */
const files = createFileCache()

async function visit(
  browser: Browser,
  side: Side,
  viewport: (typeof viewports)[number],
  theme: (typeof themes)[number],
) {
  let touch = viewport === 'mobile'
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    colorScheme: theme,
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    hasTouch: touch,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(8_000)
  await context.addInitScript(installPageHelpers)
  if (side === 'shadcn') await context.route('**/*', files)
  let { page, html } = await openDemo(context, side, new URL(spec[`${side}Path`], origins[side]).href, spec)
  if (side === 'shadcn') builds.add(html.match(/dpl_[A-Za-z0-9]+/)?.[0] ?? 'unknown')
  let session = await context.newCDPSession(page)
  for (let [language, [heading, component]] of Object.entries(examples)) {
    let locate =
      side === 'shadcn'
        ? { selector: '.preview', heading }
        : { selector: `[data-docs-example="${component}"] [data-docs-preview]` }
    if ((await locatePreview(page, locate, `data-example-${language}`, 'table')) !== 'found')
      throw new Error(`${side}: no ${language} example`)
    let preview = page.locator(`[data-example-${language}]`)
    let area = preview.locator('[data-scrolls]')
    await preview.evaluate((element) => {
      document.querySelector('[data-now]')?.removeAttribute('data-now')
      element.setAttribute('data-now', '')
    })
    let part = (name: string) => preview.locator(`[data-part="${name}"]`)
    /** On a phone the table scrolls sideways, so its end shows before the row's menu is measured or pressed. */
    let show = async (name: string) => {
      await part(name).evaluate((element) =>
        element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }),
      )
      await area.evaluate((element, toEnd) => {
        let end = element.scrollWidth * (getComputedStyle(element).direction === 'rtl' ? -1 : 1)
        element.scrollLeft = toEnd ? end : 0
      }, name === 'row actions')
      await settle(page)
    }
    await preview.evaluate(mark)
    let put = (name: string, reading: Reading) => {
      let row = (readings[`${language} | ${name} | ${viewport} ${theme}`] ??= {})
      row[side] = { ...row[side], ...reading }
    }
    for (let name of controls) {
      await show(name)
      put(name, await part(name).evaluate(measure))
      if (name !== 'row actions' && name !== 'filter') put(name, { font: await fontsOf(page, session, name) })
    }
    put('checkbox cell', {
      padding: await part('select row').evaluate((element) => getComputedStyle(element.closest('td, th')!).padding),
    })
    let rows = () =>
      preview.evaluate((root) => [...root.querySelectorAll('tbody tr')].map((row) => row.textContent).join())
    for (let name of pressed) {
      await show(name)
      let last = await rows()
      let worked = async () => {
        if (name !== 'sort') return closeMenu(page)
        let now = await rows()
        let changed = now !== last
        last = now
        return changed
      }
      put(name, { [touch ? 'taps that work' : 'clicks that work']: await pressEdges(page, part(name), touch, worked) })
      // Sorted rows can be new elements.
      await preview.evaluate(mark)
    }
  }
  await context.close()
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await Promise.all(
  sides.flatMap((side) =>
    viewports.flatMap((viewport) => themes.map((theme) => visit(browser, side, viewport, theme))),
  ),
)
await browser.close()

const order = Object.keys(examples).flatMap((language) =>
  [...controls, 'checkbox cell'].flatMap((name) =>
    viewports.flatMap((viewport) => themes.map((theme) => `${language} | ${name} | ${viewport} ${theme}`)),
  ),
)
writeFileSync(
  join(out, 'default-fonts.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], after: values['after-ref'] },
      controls: Object.fromEntries(order.filter((key) => readings[key]).map((key) => [key, readings[key]!])),
    },
    null,
    1,
  )}\n`,
)

/** What a difference is, by the catalog's own tolerance. */
function verdict(property: string, shadcn: string, remixcn: string) {
  if (shadcn === remixcn) return 'the same'
  let [a, b] = [parseFloat(shadcn), parseFloat(remixcn)]
  if (Number.isNaN(a) || Number.isNaN(b)) return 'differs'
  let share = Math.abs(a - b) / Math.max(a, b)
  if (property === 'target width')
    return `${(share * 100).toFixed(1)}%, ${Math.abs(a - b) <= Math.max(4, targetWidthTolerance * Math.max(a, b)) ? 'within' : 'over'} the catalog's ${targetWidthTolerance * 100}%`
  return Math.abs(a - b) <= 0.5 ? 'the same' : 'differs'
}
const lines = new Map<string, string[]>()
for (let key of order) {
  let row = readings[key]
  if (!row) continue
  let [language, name, place] = key.split(' | ')
  for (let property of Object.keys({ ...row.shadcn, ...row.remixcn })) {
    let [shadcn, remixcn] = sides.map((side) => row[side]?.[property] ?? 'not there')
    let line = `${language} | ${name} | ${property} | ${shadcn} | ${remixcn} | ${verdict(property, shadcn!, remixcn!)}`
    lines.set(line, [...(lines.get(line) ?? []), place!])
  }
}
writeFileSync(
  join(out, 'default-fonts.md'),
  [
    "# Data Table's controls in each site's own font, #1514",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}, in the fonts it loads. RemixCN: ${values['after-ref']}, in the pinned Inter. Both are the catalog's setup. The words' width and the rest add up to the box.`,
    '',
    '| Example | Control | Property | shadcn Nova | RemixCN | Compared | Where |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...[...lines].map(([line, where]) => `| ${line} | ${where.length === 4 ? 'all four' : where.join(', ')} |`),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
