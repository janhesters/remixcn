// Opens the popups on every component page that rows 13, 30, 35, 80 and 146
// of the earlier decisions list, after #1489, in headless Chromium at
// 1280×800 and 390×844 in light. On shadcn's live page and on a RemixCN build
// it opens up to five popups of each kind with a real pointer, and every card
// on Hover Card's page. It reads how each grows and fades in and out, its
// padding, its corner and the side it opens on. It reaches ui.shadcn.com, so
// no check lane runs it.
//
// Usage: node docs/component-parity/batches/1489/catalog.ts --after <origin> --out <dir> [--after-ref <build>] [--only <component>]
// It writes catalog.json and catalog.md into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

const { values } = parseArgs({
  options: {
    after: { type: 'string' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string', multiple: true },
    out: { type: 'string' },
  },
})
if (!values.after || !values.out) throw new Error('Name --after and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const readJson = (file: string) => JSON.parse(readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8'))
const inventory = readJson('inventory.json').components as {
  name: string
  shadcn: { url: string }
  remixcn: { url: string }
}[]
const findings = readJson('outstanding.json').findings as { decision?: number; owner: number; components?: string[] }[]
const listed = new Set(findings.filter(({ owner }) => owner === 1489).flatMap(({ components }) => components ?? []))
const pages = inventory.filter(({ name }) => (values.only ? values.only.includes(name) : listed.has(name)))
/** shadcn's Sidebar page shows no live preview, so this reads the demo's own page. */
const demoPages: Record<string, string> = { sidebar: 'https://ui.shadcn.com/view/base-nova/sidebar-demo' }
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
] as const

const kinds = {
  popover: 'click',
  'hover-card': 'hover',
  tooltip: 'hover',
  'dropdown-menu': 'click',
  'context-menu': 'contextmenu',
  menubar: 'click',
  'navigation-menu': 'click',
  select: 'click',
  combobox: 'click',
} as const
type Kind = keyof typeof kinds
const popupOf = (kind: Kind) =>
  kind === 'navigation-menu'
    ? '[data-slot="navigation-menu-viewport"], [class*="data-ending-style:scale-90"]'
    : `[data-slot="${kind}-content"]`

interface Reading {
  opens: string
  closes: string
  padding: string
  corner: string
  side: string
}
type Readings = Partial<Record<Kind, Reading[]>>

/** Runs in the page: records each popup's motion as it starts, at its first and last moment. */
function recordMotion(selector: string) {
  let motions: { popup: Element; motion: string }[] = []
  Object.assign(window, { __motions: motions })
  let seen = new WeakSet<Animation>()
  let read = (event: Event) => {
    let popup = event.target
    if (!(popup instanceof HTMLElement) || !popup.matches(selector)) return
    let running = popup.getAnimations().filter((animation) => !seen.has(animation))
    if (!running.length) return
    let length = Math.max(...running.map((animation) => Number(animation.effect!.getComputedTiming().endTime)))
    let at = (time: number) => {
      for (let animation of running) {
        seen.add(animation)
        animation.pause()
        animation.currentTime = time
      }
      let percent = (value: number) => `${Math.round(value * 100)}%`
      let style = getComputedStyle(popup)
      return {
        strong: percent(Number(style.opacity)),
        large: percent(popup.getBoundingClientRect().width / parseFloat(style.width)),
      }
    }
    // A browser never paints an animation's very last moment, so this reads just before it.
    let [start, end] = [at(0), at(length - 0.01)]
    motions.push({
      popup,
      motion: `${Math.round(length)}ms, ${start.strong} to ${end.strong} strong, ${start.large} to ${end.large} large`,
    })
    for (let animation of running) animation.finish()
  }
  document.addEventListener('transitionrun', read, true)
  document.addEventListener('animationstart', read, true)
}

/** Runs in the page: marks each trigger with its kind of popup, and says how many there are. */
function markTriggers({ root, kinds }: { root: string; kinds: string[] }) {
  let previews = [...document.querySelectorAll(root)]
  let inPreviews = (selector: string) => previews.flatMap((preview) => [...preview.querySelectorAll(selector)])
  let mark = (trigger: Element | null | undefined, kind: string) => {
    if (!trigger || trigger.hasAttribute('data-parity') || !trigger.checkVisibility()) return
    if (trigger.matches(':disabled, [aria-disabled="true"]')) return
    trigger.setAttribute('data-parity', kind)
  }
  for (let kind of kinds) {
    for (let trigger of inPreviews(`[data-slot="${kind}-trigger"]`)) mark(trigger, kind)
    // Base UI marks a trigger that keeps its button's slot.
    if (kind === 'tooltip') for (let trigger of inPreviews('[data-base-ui-tooltip-trigger]')) mark(trigger, kind)
    if (kind === 'dropdown-menu')
      for (let trigger of inPreviews('[data-slot="button"][id^="base-ui"][aria-haspopup="menu"]')) mark(trigger, kind)
    if (kind === 'popover')
      for (let trigger of inPreviews('[data-slot="button"][data-base-ui-click-trigger][aria-haspopup="dialog"]'))
        mark(trigger, kind)
    // RemixCN's callers render their own triggers, which name their popup by its ID.
    for (let trigger of inPreviews('[aria-controls], [aria-describedby]')) {
      let ids = `${trigger.getAttribute('aria-controls') ?? ''} ${trigger.getAttribute('aria-describedby') ?? ''}`
      if (ids.split(/\s+/).some((id) => id && document.getElementById(id)?.dataset.slot === `${kind}-content`))
        mark(trigger, kind)
    }
    if (kind === 'tooltip')
      for (let trigger of inPreviews('[data-state="collapsed"] [data-sidebar="menu-button"]:not([aria-haspopup])'))
        mark(trigger, kind)
    // A tooltip that only repeats its button's label, and a card, leave just their anchor beside the trigger.
    if (kind === 'tooltip' || (kind === 'hover-card' && document.querySelector('[data-slot="hover-card-content"]')))
      for (let anchor of inPreviews('[data-slot="portal-anchor"]')) {
        let trigger = anchor.previousElementSibling
        if (!trigger || trigger.matches('[aria-controls], [aria-describedby]')) continue
        if (trigger.hasAttribute('aria-label') === (kind === 'tooltip')) mark(trigger, kind)
      }
    // shadcn's cards are the only popups whose buttons carry Base UI's ID and nothing else.
    if (kind === 'hover-card' && location.pathname.endsWith('/hover-card'))
      for (let trigger of inPreviews('[data-slot="button"][id^="base-ui"]:not([aria-haspopup])')) mark(trigger, kind)
    if (kind === 'combobox' && !document.querySelector('[data-parity="combobox"]'))
      for (let input of inPreviews('[role="combobox"]')) mark(input, kind)
  }
  return Object.fromEntries(
    kinds.map((kind) => [kind, document.querySelectorAll(`[data-parity="${kind}"]`).length]),
  ) as Record<string, number>
}

const browser = await chromium.launch()
const builds = new Set<string>()
const problems: string[] = []

async function readPopup(page: Page, kind: Kind, nth: number): Promise<Reading | undefined> {
  let trigger = page.locator(`[data-parity="${kind}"]`).nth(nth)
  let popup = page.locator(popupOf(kind)).filter({ visible: true }).first()
  let motionsOf = () => page.evaluate(() => (window as unknown as { __motions: { motion: string }[] }).__motions)
  let clear = () => page.evaluate(() => void ((window as unknown as { __motions: unknown[] }).__motions.length = 0))
  await page.mouse.move(0, 0)
  await clear()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let by = kinds[kind]
  if (by === 'hover') await trigger.hover({ timeout: 10_000 })
  else await trigger.click({ button: by === 'contextmenu' ? 'right' : 'left', timeout: 10_000 })
  await popup.waitFor({ timeout: 10_000 })
  // Long enough for a busy machine to start the motion.
  await page.waitForTimeout(800)
  let opens = (await motionsOf())[0]?.motion ?? 'at once'
  let rest = await popup.evaluate((element) => {
    let style = getComputedStyle(element)
    let placed = element.closest<HTMLElement>('[data-side]') ?? (element as HTMLElement)
    let side = (placed.dataset.side ?? 'none').replace('inline-end', 'right').replace('inline-start', 'left')
    return { padding: style.padding, corner: style.borderTopLeftRadius, side }
  })
  await clear()
  await page.keyboard.press('Escape')
  if (by === 'hover') await page.mouse.move(0, 0)
  await popup.waitFor({ state: 'hidden', timeout: 10_000 })
  return { opens, closes: (await motionsOf())[0]?.motion ?? 'at once', ...rest }
}

async function readPage(name: string, url: string, root: string, viewport: (typeof viewports)[number]) {
  let page = await browser.newPage({ viewport, colorScheme: 'light' })
  let readings: Readings = {}
  try {
    await page.addInitScript(recordMotion, (Object.keys(kinds) as Kind[]).map(popupOf).join(', '))
    let response = await page.goto(url, { waitUntil: 'load', timeout: 90_000 })
    if (!response?.ok()) throw new Error(`${url}: ${response?.status()}`)
    let build = (await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1]
    if (build) builds.add(build)
    await page.locator(root).first().waitFor({ state: 'attached', timeout: 20_000 })
    await page.waitForTimeout(2500)
    // A sidebar's sections show their tooltips once it's collapsed to icons.
    if (name === 'sidebar' && viewport.name === 'desktop') {
      await page.locator(`${root} [data-sidebar="trigger"]`).first().click()
      await page.waitForTimeout(500)
    }
    // Slowed down, no motion ends between two frames of a busy machine.
    let session = await page.context().newCDPSession(page)
    await session.send('Animation.enable')
    await session.send('Animation.setPlaybackRate', { playbackRate: 0.1 })
    let counts = await page.evaluate(markTriggers, { root, kinds: Object.keys(kinds) })
    for (let kind of Object.keys(kinds) as Kind[]) {
      for (let nth = 0; nth < Math.min(counts[kind]!, name === 'hover-card' ? 12 : 5); nth++) {
        try {
          let reading = await readPopup(page, kind, nth)
          if (reading) (readings[kind] ??= []).push(reading)
        } catch (error) {
          problems.push(`${name}, ${viewport.name}, ${url}: ${kind} ${nth + 1}: ${String(error).split('\n')[0]}`)
          await page.keyboard.press('Escape')
        }
      }
    }
    return readings
  } finally {
    await page.close()
  }
}

type Row = Record<(typeof viewports)[number]['name'], { shadcn: Readings; after: Readings }>
const rows: Record<string, Row> = {}
const jobs = pages.flatMap((page) => viewports.map((viewport) => ({ page, viewport })))
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    let { page, viewport } = job
    let path = new URL(page.remixcn.url).pathname
    let demo = demoPages[page.name]
    let [shadcn, after] = await Promise.all([
      readPage(page.name, demo ?? page.shadcn.url, demo ? 'body' : '.preview', viewport),
      readPage(page.name, new URL(path, values.after).href, '[data-docs-preview]', viewport),
    ])
    rows[page.name] = { ...rows[page.name], [viewport.name]: { shadcn, after } } as Row
  }
}
await Promise.all(Array.from({ length: 4 }, work))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless, in light`
await browser.close()

/** The different values of a property over the popups read, such as `10px`. */
const valuesOf = (readings: Reading[] | undefined, property: keyof Reading) =>
  [...new Set(readings?.map((reading) => reading[property]))].sort().join(' or ') || 'None opened'
const lines = pages.flatMap(({ name }) =>
  viewports.flatMap((viewport) => {
    let { shadcn, after } = rows[name]![viewport.name]
    return (Object.keys(kinds) as Kind[])
      .filter((kind) => shadcn[kind] || after[kind])
      .flatMap((kind) =>
        (['opens', 'closes', 'padding', 'corner', 'side'] as const).map((property) => {
          let [theirs, ours] = [valuesOf(shadcn[kind], property), valuesOf(after[kind], property)]
          return { name, viewport: viewport.name, kind, property, theirs, ours, same: theirs === ours }
        }),
      )
  }),
)
const row = (cells: string[]) => `| ${cells.join(' | ')} |`
const overview = pages.map(({ name }) => {
  let mine = lines.filter((line) => line.name === name)
  let opened = [...new Set(mine.filter(({ ours }) => ours !== 'None opened').map(({ kind }) => kind))]
  let state = (properties: string[]) => {
    let read = mine.filter(
      ({ property, theirs, ours }) =>
        properties.includes(property) && theirs !== 'None opened' && ours !== 'None opened',
    )
    if (!read.length) return 'Not on both'
    return read.every(({ same }) => same) ? 'The same' : 'Differs, below'
  }
  return row([
    name,
    opened.join(', ') || 'None',
    state(['opens', 'closes']),
    state(['padding']),
    state(['corner']),
    state(['side']),
  ])
})
writeFileSync(
  join(out, 'catalog.json'),
  `${JSON.stringify({ captured, builds: { shadcn: [...builds], after: values['after-ref'] }, rows, problems })}\n`,
)
writeFileSync(
  join(out, 'catalog.md'),
  [
    '# The popups on every page the rows list, after #1489',
    '',
    `Captured ${captured}, at 1280×800 and 390×844. shadcn: ${[...builds].join(', ')}. After: ${values['after-ref']}.`,
    '',
    'Up to five popups of each kind opened on each page. Each motion reads how strong and how large the popup shows at its first and last moment.',
    '',
    '| Page | Opened on RemixCN | Motion | Padding | Corner | Side |',
    '| --- | --- | --- | --- | --- | --- |',
    ...overview,
    '',
    '## Differences',
    '',
    '| Page | Window | Popup | Property | shadcn | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...lines
      .filter(({ same }) => !same)
      .map(({ name, viewport, kind, property, theirs, ours }) => row([name, viewport, kind, property, theirs, ours])),
    '',
    ...(problems.length ? ['## Not opened', '', ...problems.map((problem) => `- ${problem}`), ''] : []),
  ].join('\n'),
)
console.log(`Wrote ${out}: ${pages.length} pages, ${problems.length} popups not opened`)
