// Compares Sidebar 11's current file, button.tsx, on shadcn's page, in Nova,
// with two RemixCN builds, the one before #1588 and the one after it: its
// fill, weight and box beside the file next to it, at rest, hovered, pressed
// and focused, collapsed and reopened, by touch in the drawer, with an app's
// own accent, more contrast, forced colors, reduced motion and no script. It
// also lists every element the two builds draw another way, and takes
// pictures. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1588/sidebar-11.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes sidebar-11.json, summary.md and pairs/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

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
  shadcn: 'https://ui.shadcn.com/preview/base/sidebar-11?preset=b0',
  before: new URL('/blocks/view/sidebar-11/', before).href,
  after: new URL('/blocks/view/sidebar-11/', after).href,
}
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')

const looks: Table = {}
const steps: Table = {}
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

const rowOf = (page: Page, name: string) =>
  page
    .locator('[data-slot="sidebar-menu-button"]')
    .filter({ hasText: new RegExp(`^${name.replace('.', '\\.')}$`), visible: true })
    .first()
const current = (page: Page) => rowOf(page, 'button.tsx')
const neighbor = (page: Page) => rowOf(page, 'card.tsx')
const triggerOf = (page: Page) => page.locator('[data-sidebar="trigger"]').filter({ visible: true }).first()
const drawerOf = (page: Page) =>
  page.locator('[data-mobile="true"], dialog[data-slot="sidebar"]').filter({ visible: true })

async function openDrawer(page: Page) {
  await triggerOf(page).tap()
  await drawerOf(page).waitFor()
  await page.waitForTimeout(500)
}

/** A row's box, edges, colors and mark, with colors as sRGB bytes and as the style names them. */
async function readRow(row: Locator) {
  return row.evaluate((element) => {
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
    let style = getComputedStyle(element)
    let box = element.getBoundingClientRect()
    let round = (value: number) => Math.round(value * 100) / 100
    let fill = paint(style.backgroundColor)
    let ring = Math.max(
      0,
      ...[...style.boxShadow.matchAll(/0px 0px 0px (\d+(?:\.\d+)?)px/g)].map(([, width]) => Number(width)),
    )
    let outline =
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? ''
        : `${style.outlineWidth} outline ${paint(style.outlineColor)}, ${style.outlineOffset} away`
    return {
      box: `${round(box.width)}×${round(box.height)}px at ${round(box.left)}, ${round(box.top)}; padding ${style.padding}; gap ${style.columnGap}; border ${style.borderTopWidth}; radius ${style.borderRadius}`,
      fill: fill === 'none' ? 'none' : `${style.backgroundColor}, ${fill}`,
      text: `${style.fontSize}/${style.lineHeight} ${style.fontWeight} ${paint(style.color)}`,
      mark: [outline, ring ? `${ring}px shadow` : ''].filter(Boolean).join(' and ') || 'none',
      cursor: style.cursor,
      motion: [...new Set(style.transitionDuration.split(', '))].join(', '),
      state: element.getAttribute('aria-current') ?? 'not said',
    }
  })
}
type Read = keyof Awaited<ReturnType<typeof readRow>>

async function note(side: Side, name: string, row: Locator, keys: Read[]) {
  let read = await readRow(row)
  for (let key of keys) put(looks, `${name}: ${key}`, side, read[key])
}

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    return (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 32)
  })
}
const fillOf = async (page: Page) => (await readRow(current(page))).fill

async function shoot(page: Page, side: Side, name: string) {
  await settle(page)
  ;(shots[name] ??= {})[side] = await page.screenshot()
}

/** Both files in every state, and what a press on them does. */
async function readLook(side: Side, viewport: ViewportName, theme: ThemeName) {
  let phone = viewport === 'mobile'
  let page = await openPage(side, viewport, { colorScheme: theme, deviceScaleFactor: phone ? 2 : 1 })
  let where = `${viewport} ${theme}`
  if (phone) {
    await shoot(page, side, `${where} page`)
    await openDrawer(page)
  }
  await page.mouse.move(viewportSizes[viewport].width - 10, viewportSizes[viewport].height - 10)
  await settle(page)
  await note(side, `button.tsx, ${where}, at rest`, current(page), ['box', 'fill', 'text', 'mark', 'cursor', 'state'])
  await note(side, `card.tsx, ${where}, at rest`, neighbor(page), ['box', 'fill', 'text', 'state'])
  await note(side, `ui, ${where}, at rest`, rowOf(page, 'ui'), ['fill', 'text'])
  await shoot(page, side, `${where} at rest`)

  if (!phone) {
    for (let [name, row] of [
      ['button.tsx', current(page)],
      ['card.tsx', neighbor(page)],
    ] as const) {
      await row.hover()
      await settle(page)
      await note(side, `${name}, ${where}, hovered`, row, ['fill'])
      if (name === 'card.tsx') await shoot(page, side, `${where} card.tsx hovered`)
      await page.mouse.down()
      await settle(page)
      await note(side, `${name}, ${where}, pressed`, row, ['fill'])
      await page.mouse.up()
    }
    await page.mouse.move(900, 700)
  }

  await rowOf(page, 'ui').focus()
  await page.keyboard.press('Tab')
  await settle(page)
  await note(side, `button.tsx, ${where}, keyboard focus`, current(page), ['fill', 'mark'])
  let first = await focused(page)
  await shoot(page, side, `${where} focused`)
  await page.keyboard.press('Tab')
  await settle(page)
  await note(side, `card.tsx, ${where}, keyboard focus`, neighbor(page), ['fill', 'mark'])
  put(steps, `Tab from ui (${where})`, side, `${first}, then ${await focused(page)}`)
  await page.context().close()
}

/** What pressing the current file and hiding it does. */
async function readSteps(side: Side) {
  let page = await openPage(side, 'desktop')
  let address = page.url()
  let press = async (name: string, act: () => Promise<void>) => {
    await act()
    await page.waitForTimeout(400)
    await page.mouse.move(900, 700)
    await settle(page)
    let moved = page.url() === address ? 'the address stays' : 'the address changes'
    put(steps, name, side, `${moved}; ${await focused(page)} has focus; fill ${await fillOf(page)}`)
  }
  await press('Click on button.tsx', () => current(page).click())
  await press('Enter on button.tsx', () => page.keyboard.press('Enter'))
  await press('Click on card.tsx', () => neighbor(page).click())

  await rowOf(page, 'ui').click()
  await page.waitForTimeout(500)
  let hidden = (await current(page).count()) ? 'still shows' : 'is hidden'
  await rowOf(page, 'ui').click()
  await page.waitForTimeout(500)
  put(steps, 'Close and open ui', side, `button.tsx ${hidden}, then has fill ${await fillOf(page)}`)

  await triggerOf(page).click()
  await page.waitForTimeout(600)
  let outside = await page
    .locator('[data-slot="sidebar-menu-button"]', { hasText: 'button.tsx' })
    .evaluate((row) => (row.getBoundingClientRect().right <= 0 ? 'outside the window' : 'in the window'))
  await shoot(page, side, 'desktop light collapsed')
  await triggerOf(page).click()
  await page.waitForTimeout(600)
  put(steps, 'Collapse and expand the sidebar', side, `button.tsx is ${outside}, then has fill ${await fillOf(page)}`)
  await page.context().close()
}

async function readTouch(side: Side) {
  let page = await openPage(side, 'mobile')
  await openDrawer(page)
  for (let [name, row] of [
    ['button.tsx', current(page)],
    ['card.tsx', neighbor(page)],
  ] as const) {
    await row.tap()
    await page.waitForTimeout(500)
    let drawer = (await drawerOf(page).count()) ? 'the drawer stays open' : 'the drawer closes'
    put(steps, `Tap on ${name} in the drawer`, side, `${drawer}; ${await focused(page)} has focus`)
  }
  await page.context().close()
}

/** The current file under a reader's settings and an app's own accent. */
async function readSettings(side: Side) {
  for (let theme of themeNames) {
    let forced = await openPage(side, 'desktop', { forcedColors: 'active', colorScheme: theme })
    await note(side, `button.tsx, forced colors, ${theme}`, current(forced), ['fill', 'mark'])
    await note(side, `card.tsx, forced colors, ${theme}`, neighbor(forced), ['fill', 'mark'])
    await shoot(forced, side, `desktop ${theme} forced colors`)
    await rowOf(forced, 'ui').focus()
    await forced.keyboard.press('Tab')
    await settle(forced)
    await note(side, `button.tsx, forced colors, ${theme}, keyboard focus`, current(forced), ['mark'])
    await forced.context().close()

    let contrast = await openPage(side, 'desktop', { contrast: 'more', colorScheme: theme })
    await note(side, `button.tsx, more contrast, ${theme}`, current(contrast), ['fill', 'text'])
    await contrast.context().close()
  }

  let page = await openPage(side, 'desktop')
  await note(side, 'button.tsx, reduced motion', current(page), ['motion'])
  await page.evaluate(() => document.documentElement.style.setProperty('--sidebar-accent', 'rgb(190, 227, 248)'))
  await settle(page)
  await note(side, 'button.tsx, --sidebar-accent set to rgb(190, 227, 248)', current(page), ['fill'])
  await page.context().close()
  let moving = await openPage(side, 'desktop', { reducedMotion: 'no-preference' })
  await note(side, 'button.tsx, motion on', current(moving), ['motion', 'fill'])
  await moving.context().close()

  let plain = await openPage(side, 'desktop', { javaScriptEnabled: false })
  // shadcn's page is empty without its script.
  if (await current(plain).count()) await note(side, 'button.tsx, no script', current(plain), ['fill', 'text', 'state'])
  else for (let key of ['fill', 'text', 'state']) put(looks, `button.tsx, no script: ${key}`, side, 'no page')
  await plain.context().close()
}

const jobs = sides.flatMap((side) => [
  () => readSteps(side),
  () => readTouch(side),
  () => readSettings(side),
  ...viewportNames.flatMap((viewport) => themeNames.map((theme) => () => readLook(side, viewport, theme))),
])
const failures: string[] = []
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)

/** Every shown element's box and painted properties, to compare the two builds. */
function readAll() {
  return [...document.body.querySelectorAll('*')]
    .filter((element) => element.checkVisibility({ visibilityProperty: true }))
    .map((element) => {
      let style = getComputedStyle(element)
      let { x, y, width, height } = element.getBoundingClientRect()
      let names = [
        'color',
        'background-color',
        'border',
        'border-radius',
        'padding',
        'margin',
        'gap',
        'font',
        'outline',
      ]
      return {
        name: `${element.tagName.toLowerCase()} "${element.textContent!.trim().slice(0, 24)}"`,
        look: Object.fromEntries([
          ['box', [x, y, width, height].join(', ')],
          ...names.map((name) => [name, style.getPropertyValue(name)]),
        ]) as Record<string, string>,
      }
    })
}
const changed: string[] = []
let compared = 0
await Promise.all(
  viewportNames.flatMap((viewport) =>
    themeNames.map(async (theme) => {
      let [old, now] = await Promise.all(
        (['before', 'after'] as const).map(async (side) => {
          let page = await openPage(side, viewport, { colorScheme: theme })
          if (viewport === 'mobile') await openDrawer(page)
          await settle(page)
          let all = await page.evaluate(readAll)
          await page.context().close()
          return all
        }),
      )
      compared += old.length
      let where = `${viewport} ${theme}`
      if (old.length !== now.length) changed.push(`${where}: ${old.length} elements before, ${now.length} after`)
      else
        for (let [index, { name, look }] of old.entries())
          for (let [property, value] of Object.entries(look))
            if (value !== now[index].look[property])
              changed.push(`${where}: ${name}, ${property} from ${value} to ${now[index].look[property]}`)
    }),
  ),
).catch((error: unknown) => failures.push(String(error)))
changed.sort()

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
    `Sidebar 11, ${name}`,
    sides.map((side) => ({ title: titles[side], picture: `data:image/png;base64,${row[side]!.toString('base64')}` })),
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(/[ .]/g, '-')}.webp`), picture)
}
await browser.close()

const sort = (table: Table) =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => one.localeCompare(other, 'en')))
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'sidebar-11.json'),
  `${JSON.stringify({ captured, reference: pages.shadcn, builds: refs, failures, compared, changed, looks: sort(looks), steps: sort(steps) }, null, 1)}\n`,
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
    "# Sidebar 11's current file, beside shadcn's Nova, before and after #1588",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${refs.shadcn.join(', ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    ...section(
      'How the rows look',
      '`button.tsx` is the current file, `card.tsx` the file below it and `ui` their folder. Desktop is 1280×800, mobile 390×844 with the drawer open. Boxes are in the window. A fill names its style, then the bytes Chromium paints. "Mark" is an outline or a ring.',
      looks,
    ),
    ...section('What a press does', 'Each cell says what has focus once the press has settled.', steps),
    '## What else changed between the builds',
    '',
    `The box, colors, border, radius, padding, margin, gap, font and outline of all ${compared} elements that show, over both windows and themes. These differ:`,
    '',
    ...(changed.length ? changed.map((change) => `- ${change}`) : ['- Nothing']),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
