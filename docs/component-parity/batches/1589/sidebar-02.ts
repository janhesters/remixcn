// Compares how Sidebar 02's section chevron turns on shadcn's page, in Nova,
// with two RemixCN builds, the one before #1589 and the one after it: each
// turn as Chromium runs it, by mouse, keyboard and touch, in both text
// directions and on an upright and a sideways phone, a press halfway through a
// turn, fast presses, reduced motion, forced colors, an app's own motion
// tokens and no script, then the section's sizes and colors, and pictures. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1589/sidebar-02.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes sidebar-02.json, summary.md and pairs/.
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
  shadcn: 'https://ui.shadcn.com/preview/base/sidebar-02?preset=b0',
  before: new URL('/blocks/view/sidebar-02/', before).href,
  after: new URL('/blocks/view/sidebar-02/', after).href,
}
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')

const turns: Table = {}
const behavior: Table = {}
const measures: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const failures: string[] = []
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const cache = createFileCache()

type Dir = 'ltr' | 'rtl'
interface Visit extends BrowserContextOptions {
  dir?: Dir
  /** Custom properties an app sets on the root. */
  tokens?: Record<string, string>
}

/** Opens the block with motion on, unless the options say otherwise. */
async function openPage(side: Side, { dir = 'ltr', tokens = {}, ...options }: Visit = {}) {
  let context = await browser.newContext({
    viewport: viewportSizes.desktop,
    reducedMotion: 'no-preference',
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
  await page.evaluate(
    ({ dir, tokens }) => {
      document.documentElement.dir = dir
      for (let [name, value] of Object.entries(tokens)) document.documentElement.style.setProperty(name, value)
    },
    { dir, tokens },
  )
  // A press before the page hydrates does nothing. React marks each element it took over, and the site its root.
  await page.waitForFunction(
    (react) => {
      if (!react) return document.documentElement.hasAttribute('data-ready')
      let trigger = document.querySelector('[data-sidebar="trigger"]')
      return trigger && Object.keys(trigger).some((key) => key.startsWith('__reactProps'))
    },
    side === 'shadcn',
    { timeout: 30_000 },
  )
  await page.waitForTimeout(500)
  if (side === 'shadcn') {
    let look = await page.evaluate(() => document.body.className)
    if (!/style-nova base-color-neutral theme-default/.test(look)) throw new Error(`shadcn draws ${look}`)
  }
  return page
}

const phone = { viewport: viewportSizes.mobile, hasTouch: true }
const phoneSideways = { viewport: { width: 844, height: 390 }, hasTouch: true }

const sectionOf = (page: Page) =>
  page
    .locator('[data-slot="sidebar-content"] button[aria-expanded]', { hasText: 'Getting Started' })
    .filter({ visible: true })

async function openDrawer(page: Page) {
  await page.locator('[data-sidebar="trigger"]').filter({ visible: true }).first().click()
  await sectionOf(page).waitFor()
  await page.waitForTimeout(500)
}

/** Keeps each turn the chevron starts: how long, on which curve, from and to which angle, and the angle on its way. */
async function watchTurns(page: Page) {
  await page.evaluate(() => {
    let kept: string[] = ((window as unknown as { turns: string[] }).turns = [])
    let angle = (rotate: string) => (rotate === 'none' ? 0 : Math.round(Number.parseFloat(rotate) * 10) / 10)
    // On the document, since React may still replace the icon while it hydrates.
    document.addEventListener('transitionrun', (event) => {
      let svg = event.target as Element
      if (!svg.matches('button[aria-expanded] > svg') || !/Getting Started/.test(svg.parentElement!.textContent!))
        return
      let turn = svg
        .getAnimations()
        .find((animation) => (animation as CSSTransition).transitionProperty === event.propertyName)
      if (!turn) return
      let { duration, easing } = turn.effect!.getTiming()
      turn.pause()
      let angles = [0, 25, 50, 75, 100, 125].map((time) => {
        turn.currentTime = time
        return angle(getComputedStyle(svg).rotate)
      })
      turn.currentTime = 0
      turn.play()
      let end = angle(String((turn.effect as KeyframeEffect).getKeyframes().at(-1)!.rotate))
      kept.push(
        `${event.propertyName} over ${Math.round(Number(duration))}ms on ${easing}: ${angles.join('°, ')}° at every 25ms, to ${end}°`,
      )
    })
  })
}

const atOnce = 'none: it changes at once'

/** The turns since the last call, once they ended. */
async function takeTurns(page: Page) {
  await page.waitForTimeout(500)
  let found = await page.evaluate(() => (window as unknown as { turns: string[] }).turns.splice(0))
  return found.join('; then ') || atOnce
}

const readState = (page: Page) =>
  sectionOf(page).evaluate((section) => {
    let expanded = section.getAttribute('aria-expanded') === 'true'
    let links = [...document.querySelectorAll('a')].filter((link) => link.textContent!.trim() === 'Installation')
    let shown = links.some((link) => link.checkVisibility({ visibilityProperty: true }))
    let { rotate, scale } = getComputedStyle(section.querySelector('svg')!)
    let angle = rotate === 'none' ? 0 : Number.parseFloat(rotate)
    return [
      `aria-expanded ${expanded}`,
      `its pages ${shown ? 'show' : 'are hidden'}`,
      `chevron at ${angle}°${scale === 'none' ? '' : ', mirrored'}`,
      section === document.activeElement ? 'focus on the section' : 'focus elsewhere',
    ].join(', ')
  })

const ways = {
  click: (page: Page) => sectionOf(page).click(),
  tap: (page: Page) => sectionOf(page).tap(),
  Enter: (page: Page) => sectionOf(page).press('Enter'),
  Space: (page: Page) => sectionOf(page).press('Space'),
}

async function readTurns(side: Side, name: string, way: keyof typeof ways, visit: Visit = {}) {
  let page = await openPage(side, visit)
  if (visit.viewport === phone.viewport) await openDrawer(page)
  await watchTurns(page)
  for (let step of ['closing', 'opening']) {
    await ways[way](page)
    let found = await takeTurns(page)
    if (found === atOnce && visit.reducedMotion !== 'reduce') failures.push(`${side}: ${name}, ${step}: no turn ran`)
    put(turns, `${name}, ${step}`, side, found)
    put(behavior, `${name}: after ${step}`, side, await readState(page))
  }
  await page.context().close()
}

/** Presses again while the chevron is halfway, then five times without waiting. */
async function readRapid(side: Side) {
  let page = await openPage(side)
  let [start, turned] = await sectionOf(page).evaluate(async (section: HTMLElement) => {
    let svg = section.querySelector('svg')!
    let started = () =>
      new Promise<CSSTransition>((done) => {
        svg.addEventListener('transitionrun', () => done(svg.getAnimations().at(-1) as CSSTransition), { once: true })
      })
    let first = started()
    section.click()
    let closing = await first
    closing.pause()
    closing.currentTime = 75
    let halfway = getComputedStyle(svg).rotate
    let second = started()
    section.click()
    let opening = await second
    let from = String((opening.effect as KeyframeEffect).getKeyframes()[0].rotate)
    return [halfway, from]
  })
  let round = (rotate: string) => `${Math.round(Number.parseFloat(rotate))}°`
  put(
    behavior,
    'Press halfway through closing: the turn back starts',
    side,
    `at ${round(turned)}, from ${round(start)}`,
  )
  await page.waitForTimeout(500)
  put(behavior, 'Press halfway through closing: at the end', side, await readState(page))
  await sectionOf(page).focus()
  for (let press = 0; press < 5; press++) await page.keyboard.press('Enter')
  await page.waitForTimeout(600)
  put(behavior, 'Five fast presses of Enter: at the end', side, await readState(page))
  await page.context().close()
}

async function readWithoutScript(side: Side) {
  let page = await openPage(side, { javaScriptEnabled: false })
  let name = 'No script'
  if (!(await sectionOf(page).count())) put(behavior, name, side, 'no page')
  else {
    await sectionOf(page).click()
    put(behavior, name, side, `after a press: ${await readState(page)}`)
  }
  await page.context().close()
}

/** The boxes, edges and colors of the section, as painted, and its mark when focused. */
async function readParts(page: Page, side: Side, where: string) {
  let found = await sectionOf(page).evaluate((section) => {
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
    let group = section.closest('[data-slot="sidebar-group"]')!
    let link = [...group.querySelectorAll('a')].find((one) => one.textContent!.trim() === 'Installation')
    let parts = { Section: group, 'Section row': section, Chevron: section.querySelector('svg')!, 'First page': link }
    return Object.entries(parts).map(([name, element]) => {
      if (!element?.checkVisibility()) return [name, 'hidden']
      let box = element.getBoundingClientRect()
      let style = getComputedStyle(element)
      let round = (value: number) => Math.round(value * 100) / 100
      return [
        name,
        [
          `${round(box.width)}×${round(box.height)}px at ${round(box.left)}, ${round(box.top)}`,
          `padding ${style.padding}`,
          `border ${style.borderTopWidth}${style.borderTopWidth === '0px' ? '' : ` ${paint(style.borderTopColor)}`}`,
          `radius ${style.borderRadius}`,
          `gap ${style.gap}`,
          `text ${style.fontSize}/${style.lineHeight} ${style.fontWeight} ${paint(style.color)}`,
          `fill ${paint(style.backgroundColor)}`,
        ].join('; '),
      ]
    })
  })
  for (let [name, value] of found) put(measures, `${name} (${where})`, side, value)
}

function readRing(page: Page) {
  return sectionOf(page).evaluate((element) => {
    if (element !== document.activeElement) return 'none: focus is elsewhere'
    let { outlineStyle, outlineWidth, outlineOffset, boxShadow } = getComputedStyle(element)
    let widths = [...boxShadow.matchAll(/0px 0px 0px (\d+(?:\.\d+)?)px/g)].map(([, width]) => Number(width))
    let ring = Math.max(0, ...widths)
    let outline = outlineStyle === 'none' ? '' : `a ${outlineWidth} outline, ${outlineOffset} away`
    return [outline, ring ? `a ${ring}px shadow` : ''].filter(Boolean).join(' and ') || 'nothing'
  })
}

async function shoot(page: Page, side: Side, name: string) {
  ;(shots[name] ??= {})[side] = await page.screenshot()
}

const frames = [0, 25, 50, 75, 100, 125, 150]
const strips: Record<string, Partial<Record<Side, Buffer[]>>> = {}

/** Starts a turn and holds it, so a picture can show the chevron at any time of it. */
async function holdTurn(page: Page) {
  let chevron = sectionOf(page).locator('svg')
  await sectionOf(page).evaluate(async (section: HTMLElement) => {
    let svg = section.querySelector('svg')!
    let started = new Promise((done) => svg.addEventListener('transitionrun', done, { once: true }))
    section.click()
    await started
    for (let turn of svg.getAnimations()) turn.pause()
  })
  return (time: number) =>
    chevron.evaluate((svg, time) => {
      for (let turn of svg.getAnimations()) turn.currentTime = time
    }, time)
}

async function readLook(side: Side, viewport: ViewportName, theme: ThemeName) {
  let small = viewport === 'mobile'
  let options: Visit = { ...(small ? phone : {}), colorScheme: theme, deviceScaleFactor: small ? 2 : 1 }
  let page = await openPage(side, options)
  let where = `${viewport} ${theme}`
  if (small) await openDrawer(page)
  // Off every row, so nothing is hovered. On a phone, that's beside the drawer.
  await page.mouse.move(viewportSizes[viewport].width - 2, 2)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await settle(page)
  await readParts(page, side, `${where}, open`)
  await shoot(page, side, `${where} open`)
  let showAt = await holdTurn(page)
  await showAt(75)
  await shoot(page, side, `${where} halfway closing`)
  await settle(page)
  await readParts(page, side, `${where}, closed`)
  await shoot(page, side, `${where} closed`)
  await ways.Enter(page)
  await settle(page)
  put(measures, `Mark on the focused section (${where})`, side, await readRing(page))
  await shoot(page, side, `${where} focused`)
  if (!small) {
    await sectionOf(page).hover()
    await settle(page)
    await readParts(page, side, `${where}, open and hovered`)
  }
  await page.context().close()
}

/** The chevron alone, every 25ms of a turn each way, at eight times its size. */
async function readStrip(side: Side, theme: ThemeName) {
  let page = await openPage(side, { colorScheme: theme, deviceScaleFactor: 4 })
  for (let step of ['closing', 'opening']) {
    await page.mouse.move(viewportSizes.desktop.width - 2, 2)
    await settle(page)
    let showAt = await holdTurn(page)
    let box = (await sectionOf(page).boundingBox())!
    let clip = { x: box.x + box.width - 32, y: box.y, width: 32, height: 32 }
    let pictures: Buffer[] = []
    for (let time of frames) {
      // At its very end the browser drops the transition, so the last frame shows just before.
      await showAt(Math.min(time, 149.9))
      pictures.push(await page.screenshot({ clip }))
    }
    ;(strips[`${theme} ${step}, every 25ms`] ??= {})[side] = pictures
    await settle(page)
  }
  await page.context().close()
}

const each = (run: (side: Side) => Promise<void>) => sides.map((side) => () => run(side))
const jobs = [
  ...each((side) => readTurns(side, 'Click', 'click')),
  ...each((side) => readTurns(side, 'Enter', 'Enter')),
  ...each((side) => readTurns(side, 'Space', 'Space')),
  ...each((side) => readTurns(side, 'Enter, right to left', 'Enter', { dir: 'rtl' })),
  ...each((side) => readTurns(side, 'Tap, phone upright', 'tap', phone)),
  ...each((side) => readTurns(side, 'Tap, phone upright, right to left', 'tap', { ...phone, dir: 'rtl' })),
  ...each((side) => readTurns(side, 'Tap, phone sideways', 'tap', phoneSideways)),
  ...each((side) => readTurns(side, 'Enter, reduced motion', 'Enter', { reducedMotion: 'reduce' })),
  ...each((side) => readTurns(side, 'Enter, forced colors', 'Enter', { forcedColors: 'active' })),
  ...(['before', 'after'] as const).flatMap((side) => [
    () =>
      readTurns(side, "Enter, an app's --duration-fast: 300ms", 'Enter', { tokens: { '--duration-fast': '300ms' } }),
    () => readTurns(side, "Enter, an app's --ease-in-out: linear", 'Enter', { tokens: { '--ease-in-out': 'linear' } }),
    () => readTurns(side, "Enter, an app's --ease-out: linear", 'Enter', { tokens: { '--ease-out': 'linear' } }),
  ]),
  ...each(readRapid),
  ...each(readWithoutScript),
  ...sides.flatMap((side) =>
    viewportNames.flatMap((viewport) => themeNames.map((theme) => () => readLook(side, viewport, theme))),
  ),
  ...sides.flatMap((side) => themeNames.map((theme) => () => readStrip(side, theme))),
]
await Promise.all(
  Array.from({ length: 5 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)

const board = await browser.newPage()
interface Row {
  title: string
  pictures: Buffer[]
}
/** Draws the three sides at one scale: beside each other, or as rows of frames. */
async function draw(caption: string, rows: Row[], columns: string[], scale = 1) {
  let data = await board.evaluate(
    async ({ caption, rows, columns, scale }) => {
      let load = async (picture: string) => {
        let image = new Image()
        image.src = `data:image/png;base64,${picture}`
        await image.decode()
        return image
      }
      let images = await Promise.all(rows.map(({ pictures }) => Promise.all(pictures.map(load))))
      let width = images[0][0].width * scale
      let height = images[0][0].height * scale
      let side = rows.some(({ title }) => title) ? 210 : 0
      let canvas = Object.assign(document.createElement('canvas'), {
        width: side + 24 + images[0].length * (width + 24),
        height: 84 + images.length * (height + 24),
      })
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, 24, 32)
      context.font = '22px sans-serif'
      for (let [index, name] of columns.entries()) context.fillText(name, side + 24 + index * (width + 24), 68)
      for (let [row, line] of images.entries()) {
        let top = 84 + row * (height + 24)
        context.fillText(rows[row].title, 24, top + height / 2 + 8)
        for (let [index, image] of line.entries())
          context.drawImage(image, side + 24 + index * (width + 24), top, width, height)
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption,
      rows: rows.map(({ title, pictures }) => ({ title, pictures: pictures.map((one) => one.toString('base64')) })),
      columns,
      scale,
    },
  )
  return Buffer.from(data.split(',')[1], 'base64')
}
const fileOf = (name: string) => join(out, 'pairs', `${name.replaceAll(',', '').replaceAll(' ', '-')}.webp`)
for (let [name, row] of Object.entries(shots)) {
  if (sides.some((side) => !row[side])) continue
  let pictures = sides.map((side) => row[side]!)
  let picture = await draw(`Sidebar 02, ${name}`, [{ title: '', pictures }], Object.values(titles))
  writeFileSync(fileOf(name), picture)
}
for (let [name, row] of Object.entries(strips)) {
  if (sides.some((side) => !row[side])) continue
  let rows = sides.map((side) => ({ title: titles[side], pictures: row[side]! }))
  let columns = frames.map((time) => `${time}ms`)
  writeFileSync(fileOf(name), await draw(`Sidebar 02's section chevron, ${name}`, rows, columns))
}
await browser.close()

const sort = (table: Table) =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => one.localeCompare(other, 'en')))
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
const record = { turns: sort(turns), behavior: sort(behavior), measures: sort(measures) }
writeFileSync(
  join(out, 'sidebar-02.json'),
  `${JSON.stringify({ captured, reference: pages.shadcn, builds: refs, failures, ...record }, null, 1)}\n`,
)
const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let header = ['What', ...sides.map((side) => titles[side])]
  let rows = Object.entries(table).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Sidebar 02's section chevron, beside shadcn's Nova, before and after #1589",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${refs.shadcn.join(', ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    ...section(
      'Each turn',
      'The section is Getting Started. Each cell is the transition Chromium runs, with the chevron held at 0, 25, 50, 75, 100 and 125ms. `-` marks a token shadcn has no counterpart of.',
      record.turns,
    ),
    ...section('What a press does', 'Read once the turn ended.', record.behavior),
    ...section(
      'Sizes, edges and colors',
      'Boxes are in the window. Desktop is 1280×800, mobile 390×844 with the drawer open. Colors are the bytes Chromium paints.',
      record.measures,
    ),
  ].join('\n'),
)
console.log(`Wrote ${out}, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
