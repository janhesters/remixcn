// Compares what following Sidebar 01's current link does on shadcn's page, in
// Nova, with two RemixCN builds, the one before #1592 and the one after it:
// the focus after each press by mouse, touch and keyboard, where Tab goes on,
// a modified click, Back, the drawer, forced colors, reduced motion and no
// script, then the block's sizes and colors, the two builds' HTML, and
// pictures. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1592/sidebar-01.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes sidebar-01.json, summary.md and pairs/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Page } from 'playwright'

import { createFileCache, settle, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ThemeName, ViewportName } from '../../style-records.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
const { before, after, out: target } = values
if (!before || !after || !target) throw new Error('Name --before, --after and --out')
const out = resolve(target)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Table = Record<string, Partial<Record<Side, string>>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
// b0 is shadcn/create's code for Nova, Neutral, Inter, Lucide and the default radius. Without it, the page draws Rhea.
const pages: Record<Side, string> = {
  shadcn: 'https://ui.shadcn.com/preview/base/sidebar-01?preset=b0',
  before: new URL('/blocks/view/sidebar-01/', before).href,
  after: new URL('/blocks/view/sidebar-01/', after).href,
}
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')

const behavior: Table = {}
const measures: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const cache = createFileCache()

async function openPage(side: Side, viewport: ViewportName, options: BrowserContextOptions = {}) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    hasTouch: viewport === 'mobile',
    reducedMotion: 'reduce',
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC',
    ...options,
  })
  context.setDefaultTimeout(15_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let page = await context.newPage()
  let response = await page.goto(pages[side], { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${pages[side]}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (options.javaScriptEnabled === false) return page
  // RemixCN names Inter and loads no font, so the capture gives it the file Create ships.
  if (side !== 'shadcn')
    await page.evaluate(async (file) => {
      let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
      document.fonts.add(await face.load())
    }, inter)
  await page.waitForTimeout(1200)
  if (side === 'shadcn') {
    let look = await page.evaluate(() => document.body.className)
    if (!/style-nova base-color-neutral theme-default/.test(look)) throw new Error(`shadcn draws ${look}`)
  }
  return page
}

const linkOf = (page: Page) => page.locator('a', { hasText: /^Data Fetching$/ }).filter({ visible: true })
const triggerOf = (page: Page) => page.locator('[data-sidebar="trigger"]').filter({ visible: true }).first()
const drawerOf = (page: Page) =>
  page.locator('[data-mobile="true"], dialog[data-slot="sidebar"]').filter({ visible: true })

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    return (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 32)
  })
}

/** Lets a navigation that renders the page again, and the browser's focus reset after it, end. */
const rest = (page: Page) => page.waitForTimeout(900)

async function openDrawer(page: Page) {
  await triggerOf(page).click()
  await drawerOf(page).waitFor()
  await page.waitForTimeout(500)
}

const hashOf = (page: Page) => (page.url().endsWith('#') ? 'the address with #' : 'the address without #')
const ways = {
  click: (page: Page) => linkOf(page).click(),
  tap: (page: Page) => linkOf(page).tap(),
  Enter: async (page: Page) => {
    await linkOf(page).focus()
    await page.keyboard.press('Enter')
  },
}

async function readPresses(side: Side, way: 'click' | 'Enter', name = way as string, options?: BrowserContextOptions) {
  let page = await openPage(side, 'desktop', options)
  // shadcn's page is empty without its script.
  if (options?.javaScriptEnabled === false && !(await linkOf(page).count())) {
    put(behavior, `${name}: focus after the first press`, side, 'no page')
    await page.context().close()
    return
  }
  for (let time of ['first', 'second', 'third']) {
    // Only the first press goes to the link. The others stay on the keyboard as long as focus does.
    await ways[way](page)
    await rest(page)
    put(behavior, `${name}: focus after the ${time} press`, side, await focused(page))
  }
  await page.keyboard.press('Tab')
  put(behavior, `${name}: Tab after that`, side, await focused(page))
  await page.context().close()
}

async function readHistory(side: Side) {
  let page = await openPage(side, 'desktop')
  let entries = await page.evaluate(() => history.length)
  await ways.Enter(page)
  await rest(page)
  await ways.Enter(page)
  await rest(page)
  put(behavior, 'Two presses: history entries added', side, `${(await page.evaluate(() => history.length)) - entries}`)
  let [tab] = await Promise.all([
    page.context().waitForEvent('page'),
    linkOf(page).click({ modifiers: ['ControlOrMeta'] }),
  ])
  await tab.close()
  await rest(page)
  put(behavior, 'Ctrl and click after them', side, `opens a tab; ${await focused(page)} has focus here`)
  await page.goBack()
  await rest(page)
  put(behavior, 'Back after them', side, `${hashOf(page)}; ${await focused(page)} has focus`)
  await page.context().close()
}

async function readDrawer(side: Side, way: 'tap' | 'Enter') {
  let page = await openPage(side, 'mobile')
  for (let time of ['first', 'second']) {
    if (!(await drawerOf(page).count())) await openDrawer(page)
    await ways[way](page)
    await rest(page)
    let drawer = (await drawerOf(page).count()) ? 'the drawer stays open' : 'the drawer closes'
    put(behavior, `Phone, ${way}: the ${time} press`, side, `${drawer}; ${await focused(page)} has focus`)
  }
  await page.context().close()
}

/** The boxes, edges and colors of the parts around the link, as painted. */
async function readParts(page: Page, side: Side, where: string, parts: string[]) {
  let found = await page.evaluate((parts) => {
    let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
      return alpha === 0
        ? 'none'
        : `rgb(${red}, ${green}, ${blue}${alpha === 255 ? '' : ` / ${Math.round(alpha / 2.55)}%`})`
    }
    return parts.map((name) => {
      let shown = [...document.querySelectorAll<HTMLElement>('a, input, button, header, [data-slot="sidebar-group"]')]
        .filter((element) => element.checkVisibility({ visibilityProperty: true }))
        .find((element) => {
          if (name === 'Search field') return element.matches('input')
          if (name === 'Version switcher')
            return element.matches('button') && /Documentation/.test(element.textContent!)
          if (name === 'Section')
            return element.matches('[data-slot="sidebar-group"]') && /Routing/.test(element.textContent!)
          return element.matches('a') && element.textContent!.trim() === name
        })!
      let box = shown.getBoundingClientRect()
      let style = getComputedStyle(shown)
      let round = (value: number) => Math.round(value * 100) / 100
      return [
        name,
        [
          `${round(box.width)}×${round(box.height)}px at ${round(box.left)}, ${round(box.top)}`,
          `padding ${style.padding}`,
          `border ${style.borderTopWidth}${style.borderTopWidth === '0px' ? '' : ` ${paint(style.borderTopColor)}`}`,
          `radius ${style.borderRadius}`,
          `text ${style.fontSize}/${style.lineHeight} ${style.fontWeight} ${paint(style.color)}`,
          `fill ${paint(style.backgroundColor)}`,
        ].join('; '),
      ]
    })
  }, parts)
  for (let [name, value] of found) put(measures, `${name} (${where})`, side, value)
}

/** The mark the link shows while it has focus. */
function readRing(page: Page) {
  return linkOf(page).evaluate((element) => {
    if (element !== document.activeElement) return 'none: focus is elsewhere'
    let { outlineStyle, outlineWidth, outlineOffset, boxShadow } = getComputedStyle(element)
    let widths = [...boxShadow.matchAll(/0px 0px 0px (\d+(?:\.\d+)?)px/g)].map(([, width]) => Number(width))
    let ring = Math.max(0, ...widths)
    let outline = outlineStyle === 'none' ? '' : `a ${outlineWidth} outline, ${outlineOffset} away`
    return [outline, ring ? `a ${ring}px shadow` : ''].filter(Boolean).join(' and ') || 'nothing'
  })
}

async function shoot(page: Page, side: Side, name: string) {
  await settle(page)
  ;(shots[name] ??= {})[side] = await page.screenshot()
}

async function readLook(side: Side, viewport: ViewportName, theme: ThemeName) {
  let phone = viewport === 'mobile'
  let page = await openPage(side, viewport, { colorScheme: theme, deviceScaleFactor: phone ? 2 : 1 })
  let where = `${viewport} ${theme}`
  await shoot(page, side, `${where} at rest`)
  if (phone) await openDrawer(page)
  await readParts(page, side, where, ['Version switcher', 'Search field', 'Section', 'Data Fetching', 'Rendering'])
  if (phone) await shoot(page, side, `${where} drawer`)
  let switcher = page.getByRole('button', { name: /Documentation/ }).filter({ visible: true })
  await switcher.focus()
  await page.keyboard.press('Enter')
  await page.getByRole('menu').waitFor()
  await page.waitForTimeout(300)
  await shoot(page, side, `${where} version menu`)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  for (let press = 0; press < 2; press++) {
    if (phone && !(await drawerOf(page).count())) await openDrawer(page)
    await ways.Enter(page)
    await rest(page)
  }
  if (!phone) put(measures, `Mark on the link after the second Enter (${where})`, side, await readRing(page))
  await shoot(page, side, `${where} after the second press`)
  await page.context().close()
}

const jobs = [
  ...sides.flatMap((side) => (['click', 'Enter'] as const).map((way) => () => readPresses(side, way))),
  ...sides.map((side) => () => readPresses(side, 'Enter', 'Enter, motion on', { reducedMotion: 'no-preference' })),
  ...sides.map((side) => () => readPresses(side, 'Enter', 'Enter, no script', { javaScriptEnabled: false })),
  ...sides.map((side) => async () => {
    let page = await openPage(side, 'desktop', { forcedColors: 'active' })
    await ways.Enter(page)
    await rest(page)
    await ways.Enter(page)
    await rest(page)
    put(behavior, 'Enter, forced colors: mark on the link after the second press', side, await readRing(page))
    await page.context().close()
  }),
  ...sides.map((side) => () => readHistory(side)),
  ...sides.flatMap((side) => (['tap', 'Enter'] as const).map((way) => () => readDrawer(side, way))),
  ...sides.flatMap((side) =>
    viewportNames.flatMap((viewport) => themeNames.map((theme) => () => readLook(side, viewport, theme))),
  ),
]
const failures: string[] = []
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)

/** The two builds' tags that differ, once each build's own file hashes and generated ids are out. */
async function compareHtml() {
  let read = async (side: Side) =>
    (await (await fetch(pages[side])).text())
      .replace(/<script\b.*?<\/script>|<!--.*?-->/gs, '')
      .replaceAll(/\bs[0-9a-f]{8}-(?=\d)/g, '')
      .replaceAll(/\.@?[\w-]{6,}(?=\.(?:js|css))/g, '')
      .match(/<[^>]+>/g) ?? []
  let [old, now] = [await read('before'), await read('after')]
  if (old.length !== now.length) return [`${old.length} tags before, ${now.length} after`]
  return old.flatMap((tag, index) => {
    if (tag === now[index]) return []
    let attributes = (text: string): string[] => text.match(/[\w-]+="[^"]*"/g) ?? []
    let added = attributes(now[index]).filter((one) => !attributes(tag).includes(one))
    let gone = attributes(tag).filter((one) => !attributes(now[index]).includes(one))
    return [
      `${tag.match(/^<\/?\w+/)![0]}>: added ${added.join(' ') || 'nothing'}, removed ${gone.join(' ') || 'nothing'}`,
    ]
  })
}
const html = Object.entries(Object.groupBy(await compareHtml(), (change) => change)).map(
  ([change, all]) => `${all!.length} × ${change}`,
)

const board = await browser.newPage()
/** Draws the three sides beside each other, at one scale. */
async function draw(caption: string, columns: { title: string; picture: string }[]) {
  let data = await board.evaluate(
    async ({ caption, columns }) => {
      let images = await Promise.all(
        columns.map(async ({ picture }) => {
          let image = new Image()
          image.src = picture
          await image.decode()
          return image
        }),
      )
      let [{ width, height }] = images
      let canvas = Object.assign(document.createElement('canvas'), {
        width: 24 + images.length * (width + 24),
        height: height + 108,
      })
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, 24, 32)
      context.font = '22px sans-serif'
      for (let [index, image] of images.entries()) {
        let left = 24 + index * (width + 24)
        context.fillText(columns[index].title, left, 68)
        context.drawImage(image, left, 84)
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    { caption, columns },
  )
  return Buffer.from(data.split(',')[1], 'base64')
}
for (let [name, row] of Object.entries(shots)) {
  if (sides.some((side) => !row[side])) continue
  let picture = await draw(
    `Sidebar 01, ${name}`,
    sides.map((side) => ({ title: titles[side], picture: `data:image/png;base64,${row[side]!.toString('base64')}` })),
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
}
await browser.close()

const sort = (table: Table) =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => one.localeCompare(other, 'en')))
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'sidebar-01.json'),
  `${JSON.stringify({ captured, reference: pages.shadcn, builds: refs, failures, html, behavior: sort(behavior), measures: sort(measures) }, null, 1)}\n`,
)
const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let header = ['What', ...sides.map((side) => titles[side])]
  let rows = Object.entries(sort(table)).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Following Sidebar 01's current link, beside shadcn's Nova, before and after #1592",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${refs.shadcn.join(', ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    ...section(
      'What a press does',
      'The link is Data Fetching, the current page, whose `href` is `#`. Each cell names what has focus once the press has settled.',
      behavior,
    ),
    ...section(
      'Sizes, edges and colors',
      'Boxes are in the window. Desktop is 1280×800, mobile 390×844 with the drawer open. Colors are the bytes Chromium paints.',
      measures,
    ),
    "## The page's HTML, before and after",
    '',
    "Each tag of the server's page that differs between the builds, without scripts, comments, file hashes and generated ids:",
    '',
    ...html.map((change) => `- \`${change}\``),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
