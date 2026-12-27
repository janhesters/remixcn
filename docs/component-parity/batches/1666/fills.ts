// Compares the fill of Questionnaire's choices under a mouse at 1280×800 on
// shadcn's page, in Nova, and on two RemixCN builds, the one before #1666 and
// the one after it, in headless Chromium. Each theme comes from the device,
// and from the page against the device's other one. On the lead's radios and
// Multiple Selection's checkboxes, it follows one choice each over its row,
// its text and its control: at rest, under the mouse, clicked with the mouse
// still there, without it, and under it again. ../1658/taps.ts measures touch
// and the invalid, disabled and focused choices, and takes the pictures.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1666/fills.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes fills.json and fills.md into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { installHelpers, locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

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
mkdirSync(out, { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
/** Who asks for the theme: the device alone, or the reader's saved pick on the page, against the device. */
const sources = ['device', 'page'] as const
type Source = (typeof sources)[number]
const kinds = [
  ['radio', 'lead'],
  ['checkbox', 'multiple-selection'],
] as const
const parts = ['row', 'text', 'control'] as const
type Part = (typeof parts)[number]

interface Reading {
  fill: string
  picked: boolean
  /** The cursor where the mouse is. */
  cursor?: string
}

const spec = specs.find(({ name }) => name === 'questionnaire')!
const builds = new Set<string>()
const viewOf = (theme: Theme, source: Source) => `${theme}, from the ${source}`
const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = Object.fromEntries(
  sources.flatMap((source) => themes.map((theme) => [viewOf(theme, source), {}])),
)

async function openPage(browser: Browser, side: Side, theme: Theme, source: Source) {
  let other: Theme = theme === 'dark' ? 'light' : 'dark'
  let context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    colorScheme: source === 'device' ? theme : other,
    reducedMotion: 'no-preference',
  })
  context.setDefaultTimeout(90_000)
  let page = await context.newPage()
  await page.addInitScript(installHelpers)
  if (source === 'page')
    await page.addInitScript(([key, theme]) => localStorage.setItem(key, theme), [
      side === 'shadcn' ? 'theme' : 'remixcn-theme',
      theme,
    ] as const)
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 90_000 })
  // A slow or dropped network gets three more tries.
  let retry = () => page.waitForTimeout(4000).then(visit)
  let response = await visit().catch(retry).catch(retry).catch(retry)
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // RemixCN's previews are inert until they run, and shadcn's answer once React holds their controls.
  await page.waitForFunction((shadcn) => {
    let inputs = [...document.querySelectorAll('[data-slot="questionnaire-choice"] input')]
    let runs = (input: Element) =>
      shadcn
        ? Object.keys(input).some((key) => key.startsWith('__reactFiber'))
        : !input.closest('[data-docs-preview][inert], [data-docs-preview] [inert]:not(fieldset)')
    return inputs.length > 0 && inputs.every(runs)
  }, side === 'shadcn')
  let shown = await page.evaluate(() => {
    let probe = document.createElement('div')
    probe.style.cssText = 'display: none; background: var(--background)'
    document.documentElement.append(probe)
    let light = window.__parity.luminance(probe) > 0.5
    probe.remove()
    return light ? 'light' : 'dark'
  })
  if (shown !== theme) throw new Error(`${side}: the page shows ${shown}, not ${theme} from the ${source}`)
  return page
}

/** Longer than a color's transition. */
const rest = (page: Page) => page.waitForTimeout(400)

/** The middle of a choice's control or first words, or its empty edge. */
const pointOn = (choice: Locator, side: Side, part: Part) =>
  choice.evaluate(
    (label, { part, control }) => {
      let middle = ({ left, top, width, height }: DOMRect) => ({ x: left + width / 2, y: top + height / 2 })
      let box = label.getBoundingClientRect()
      if (part === 'row') return { x: box.right - 5, y: box.top + 5 }
      if (part === 'control') return middle(label.querySelector(control)!.getBoundingClientRect())
      let walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent!.trim()) continue
        let range = document.createRange()
        range.selectNodeContents(walker.currentNode)
        let line = range.getClientRects()[0]
        if (line && line.width > 10) return middle(line)
      }
      throw new Error('This choice shows no text')
    },
    {
      part,
      control: side === 'shadcn' ? '[data-slot="questionnaire-choice-indicator"]' : 'input',
    },
  )

const read = (choice: Locator, at?: { x: number; y: number }): Promise<Reading> =>
  choice.evaluate((label, at) => {
    let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    canvas.fillStyle = getComputedStyle(label).backgroundColor
    canvas.fillRect(0, 0, 1, 1)
    let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
    let color =
      alpha === 255 ? `rgb(${red}, ${green}, ${blue})` : `rgba(${red}, ${green}, ${blue}, ${(alpha! / 255).toFixed(2)})`
    let reading: Reading = { fill: alpha ? color : 'none', picked: label.querySelector('input')!.checked }
    if (at) {
      let under = document.elementFromPoint(at.x, at.y)
      if (!under || !label.contains(under)) throw new Error('The mouse is on something else')
      reading.cursor = getComputedStyle(under).cursor
    }
    return reading
  }, at)

async function measure(page: Page, side: Side, theme: Theme, source: Source) {
  let view = readings[viewOf(theme, source)]!
  for (let [kind, id] of kinds) {
    let locate = spec.examples.find((example) => example.id === id)![side === 'shadcn' ? 'shadcn' : 'remixcn']!
    if ((await locatePreview(page, locate, `data-frame-${id}`, spec.root!)) !== 'found')
      throw new Error(`${side}: no ${id}`)
    let choices = page.locator(`[data-frame-${id}] [data-slot="questionnaire-choice"]`).filter({ visible: true })
    // A choice of its own for each part, so each starts unpicked.
    for (let [index, part] of parts.entries()) {
      let choice = choices.nth(index)
      let keep = (state: string, reading: Reading) => {
        ;(view[`${kind}, ${part}: ${state}`] ??= {})[side] = reading
      }
      let point = async () => {
        let at = await pointOn(choice, side, part)
        await page.mouse.move(at.x, at.y)
        await rest(page)
        return at
      }
      let leave = async () => {
        await page.mouse.move(0, 0)
        await rest(page)
      }
      await leave()
      await choice.evaluate((label) => label.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await rest(page)
      keep('unpicked, at rest', await read(choice))
      keep('unpicked, under the mouse', await read(choice, await point()))
      await leave()
      keep('unpicked, once it left', await read(choice))
      await point()
      await page.mouse.down()
      await page.mouse.up()
      await rest(page)
      keep('picked by a click, the mouse still there', await read(choice, await point()))
      await leave()
      keep('picked, once it left', await read(choice))
      keep('picked, under the mouse again', await read(choice, await point()))
      await leave()
      keep('picked, once it left again', await read(choice))
    }
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await Promise.all(
  sides.flatMap((side) =>
    sources.flatMap((source) =>
      themes.map(async (theme) => {
        let page = await openPage(browser, side, theme, source)
        await measure(page, side, theme, source)
        await page.context().close()
        console.log(`${side}, ${theme} from the ${source}`)
      }),
    ),
  ),
)
await browser.close()

const reference = `${values.shadcn}${spec.shadcnPath}`
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(join(out, 'fills.json'), `${JSON.stringify({ captured, reference, builds: refs, readings }, null, 1)}\n`)

/** A fill and the state and cursor beside it, bold where it isn't shadcn's. */
function tell(row: Partial<Record<Side, Reading>>, side: Side) {
  let { fill, picked, cursor } = row[side]!
  let text = [fill, picked ? 'picked' : 'unpicked', ...(cursor ? [cursor] : [])].join(', ')
  return fill === row.shadcn!.fill ? text : `**${text}**`
}

const states = Object.values(readings).flatMap((view) => Object.values(view))
const apart = (side: Side) => states.filter((row) => JSON.stringify(row[side]) !== JSON.stringify(row.shadcn)).length
writeFileSync(
  join(out, 'fills.md'),
  [
    "# Questionnaire's fills under a mouse beside shadcn's Nova, before and after #1666",
    '',
    `Captured ${captured}, at 1280×800. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    `Of ${states.length} readings, ${apart('before')} differ from shadcn's before and ${apart('after')} after. Bold marks a fill that isn't shadcn's. Each reading names the fill, whether the choice is picked, and the cursor where the mouse is.`,
    '',
    ...Object.entries(readings).flatMap(([view, rows]) => [
      `## ${view[0]!.toUpperCase()}${view.slice(1)}${view.endsWith('page') ? ', against the device' : ''}`,
      '',
      '| State | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- |',
      ...Object.entries(rows).map(
        ([state, row]) => `| ${state} | ${sides.map((side) => tell(row, side)).join(' | ')} |`,
      ),
      '',
    ]),
  ]
    .join('\n')
    .replace(/\n+$/, '\n'),
)
console.log(`Wrote ${out}: ${apart('before')} and ${apart('after')} of ${states.length} readings differ from shadcn's`)
