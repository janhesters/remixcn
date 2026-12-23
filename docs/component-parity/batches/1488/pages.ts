// Reads the menus and tab lists on every component page that #1488's rows of
// the earlier decisions list, on shadcn's live pages and in two RemixCN
// builds, before and after, in headless Chromium at 1280×800 in light. It
// opens up to five menus a page with the mouse and reads their widths and
// shortcuts, tries to reach each disabled item with Arrow Down, chooses a
// radio item, and closes a submenu under a resting pointer. It reads each tab's height and cursor. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1488/pages.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <component>]
// It writes pages.json and pages.md into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string', multiple: true },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const readJson = (file: string) => JSON.parse(readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8'))
const inventory = readJson('inventory.json').components as {
  name: string
  shadcn: { url: string }
  remixcn: { url: string }
}[]
const findings = readJson('outstanding.json').findings as { owner: number; components?: string[] }[]
const listed = new Set(findings.filter(({ owner }) => owner === 1488).flatMap(({ components }) => components ?? []))
const pages = inventory.filter(({ name }) => (values.only ? values.only.includes(name) : listed.has(name)))
/** shadcn's Sidebar page shows no live preview, so this reads the demo's own page. */
const demoPages: Record<string, string> = { sidebar: 'https://ui.shadcn.com/view/base-nova/sidebar-demo' }

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const properties = [
  'Popup width',
  'Popup minimum width',
  'Shortcut padding',
  'Disabled items by Arrow Down',
  'Choosing a radio item',
  'Submenu after Arrow Left, pointer resting',
  'Tab height',
  'Tab cursor',
] as const
type Property = (typeof properties)[number]
type Readings = Partial<Record<Property, string[]>>

const browser = await chromium.launch()
const builds = new Set<string>()
const problems: string[] = []
const openMenus = (page: Page) => page.locator('[role="menu"]').filter({ visible: true })
const settle = (page: Page) => page.waitForTimeout(350)

async function closeMenus(page: Page) {
  for (let tries = 0; tries < 4 && (await openMenus(page).count()); tries++) {
    await page.keyboard.press('Escape')
    await settle(page)
  }
}

/** Opens one menu, with a right press where its trigger is a context menu's area, and reads it. */
async function readMenu(page: Page, trigger: Locator, add: (property: Property, value: string) => void) {
  await page.mouse.move(0, 0)
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let area = await trigger.evaluate((element) => element.matches('[data-slot="context-menu-trigger"]'))
  let open = async () => {
    await trigger.click(area ? { button: 'right', position: { x: 20, y: 20 } } : {})
    await openMenus(page).first().waitFor()
    await settle(page)
  }
  // A press before the page's script runs opens nothing, so an opening gets a second try.
  await open().catch(open)
  let menu = openMenus(page).first()
  let looks = await menu.evaluate((element: HTMLElement) => ({
    width: `${element.offsetWidth}px`,
    minimum: getComputedStyle(element).minWidth,
    shortcuts: [...element.querySelectorAll('[data-slot$="shortcut"]')].map(
      (shortcut) => getComputedStyle(shortcut).paddingInlineStart,
    ),
    items: element.querySelectorAll('[role^="menuitem"]').length,
    disabled: element.querySelectorAll('[role^="menuitem"]:is(:disabled, [aria-disabled="true"], [data-disabled])')
      .length,
  }))
  add('Popup width', looks.width)
  add('Popup minimum width', looks.minimum)
  for (let padding of looks.shortcuts) add('Shortcut padding', padding)
  if (looks.disabled) {
    let reached = false
    for (let step = 0; step < looks.items && !reached; step++) {
      await page.keyboard.press('ArrowDown')
      reached = await page.evaluate(() =>
        Boolean(document.activeElement?.matches(':disabled, [aria-disabled="true"], [data-disabled]')),
      )
    }
    add('Disabled items by Arrow Down', reached ? 'reached' : 'skipped')
  }
  let choose = async (among: Locator) => {
    let choice = among.locator('[role="menuitemradio"][aria-checked="false"]').filter({ visible: true }).first()
    if (!(await choice.count())) return
    await choice.click()
    await settle(page)
    add('Choosing a radio item', (await openMenus(page).count()) ? 'keeps the menu open' : 'closes the menu')
  }
  let sub = menu.locator('[role^="menuitem"][aria-haspopup="menu"]').first()
  if (await sub.count()) {
    await sub.hover()
    await openMenus(page).nth(1).waitFor()
    await settle(page)
    let radios = await openMenus(page).nth(1).locator('[role="menuitemradio"]').count()
    await page.keyboard.press('ArrowRight')
    await settle(page)
    await page.keyboard.press('ArrowLeft')
    await page.waitForTimeout(700)
    let opened = (await openMenus(page).count()) > 1
    add('Submenu after Arrow Left, pointer resting', opened ? 'opens again' : 'stays closed')
    if (radios) {
      if (!opened) await page.keyboard.press('ArrowRight')
      await openMenus(page).nth(1).waitFor()
      await choose(openMenus(page).nth(1))
    }
  }
  if (await openMenus(page).count()) await choose(menu)
  await closeMenus(page)
}

async function readPage(side: Side, { name, shadcn, remixcn }: (typeof pages)[number]): Promise<Readings> {
  let demo = side === 'shadcn' ? demoPages[name] : undefined
  let url = side === 'shadcn' ? (demo ?? shadcn.url) : new URL(new URL(remixcn.url).pathname, values[side]).href
  let root = demo ? 'body' : side === 'shadcn' ? '.preview' : '[data-docs-preview]'
  let page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  page.setDefaultTimeout(20_000)
  let readings: Readings = {}
  let add = (property: Property, value: string) => void (readings[property] ??= []).push(value)
  try {
    // A busy machine may miss a page's first load, so a slow one gets two more tries.
    let load = () => page.goto(url, { waitUntil: 'load', timeout: 45_000 })
    let response = await load().catch(load).catch(load)
    if (!response?.ok()) throw new Error(`${url}: ${response?.status()}`)
    let build = (await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1]
    if (build) builds.add(build)
    await page.locator(root).first().waitFor({ state: 'attached' })
    await page.waitForTimeout(2500)
    let tabs = await page.locator(`${root} [data-slot="tabs-list"] [role="tab"]`).evaluateAll((found) =>
      found.map((tab) => {
        let style = getComputedStyle(tab)
        return { height: style.height, cursor: tab.matches(':disabled, [aria-disabled="true"]') ? '' : style.cursor }
      }),
    )
    for (let { height, cursor } of tabs) {
      add('Tab height', height)
      if (cursor) add('Tab cursor', cursor)
    }
    let count = await page.evaluate((selector) => {
      let found = [...document.querySelectorAll(selector)]
        .flatMap((preview) => [
          ...preview.querySelectorAll('[aria-haspopup="menu"], [data-slot="context-menu-trigger"]'),
        ])
        .filter((trigger) => trigger.checkVisibility() && !trigger.closest('[role="menu"]'))
        .filter((trigger) => !trigger.matches(':disabled, [aria-disabled="true"]'))
      for (let trigger of new Set(found)) trigger.setAttribute('data-batch-trigger', '')
      return document.querySelectorAll('[data-batch-trigger]').length
    }, root)
    for (let nth = 0; nth < Math.min(count, 5); nth++) {
      try {
        await readMenu(page, page.locator('[data-batch-trigger]').nth(nth), add)
      } catch (error) {
        problems.push(`${name}, ${side}, menu ${nth + 1}: ${String(error).split('\n')[0]}`)
        await closeMenus(page)
      }
    }
    return readings
  } finally {
    await page.close()
  }
}

const rows: Record<string, Record<Side, Readings>> = {}
const jobs = pages.flatMap((page) => sides.map((side) => ({ page, side })))
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    let { page, side } = job
    let read = () => readPage(side, page)
    // A page that didn't load whole gets a fresh window.
    let readings = await read().catch(read)
    rows[page.name] = { ...rows[page.name], [side]: readings } as Record<Side, Readings>
  }
}
await Promise.all(Array.from({ length: 4 }, work))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless, at 1280×800 in light`
await browser.close()

const seen = (readings: Readings, property: Property) =>
  [...new Set(readings[property])].sort((a, b) => parseFloat(a) - parseFloat(b) || a.localeCompare(b)).join(', ') ||
  'none here'
const row = (cells: string[]) => `| ${cells.join(' | ')} |`
const table = properties.flatMap((property) => [
  `## ${property}`,
  '',
  row(['Page', 'shadcn', 'Before', 'After']),
  '| --- | --- | --- | --- |',
  ...pages
    .filter(({ name }) => sides.some((side) => rows[name]![side][property]))
    .map(({ name }) => row([name, ...sides.map((side) => seen(rows[name]![side], property))])),
  '',
])
writeFileSync(
  join(out, 'pages.json'),
  `${JSON.stringify({ captured, builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }, rows, problems })}\n`,
)
writeFileSync(
  join(out, 'pages.md'),
  [
    "# Menus and tab lists on every page #1488's rows list",
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'Up to five menus on each page, in the order of its examples. A page shows every different value it has.',
    '',
    ...table,
    ...(problems.length ? ['## Not read', '', ...problems.map((problem) => `- ${problem}`), ''] : []),
  ].join('\n'),
)
console.log(`Wrote ${out}: ${pages.length} pages, ${problems.length} menus not read`)
