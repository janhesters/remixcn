// Compares where Context Menu opens on shadcn's page, in Nova, with two
// RemixCN builds, the one before #1591 and the one after it: at each edge and
// corner of a phone, a desktop and a short window, in right-to-left text and
// on each explicit side, by mouse, touch and Shift+F10, with its submenu,
// release, Escape and focus return, then Dropdown Menu and Menubar, sizes and
// colors, the two builds' HTML, and pictures. It reaches ui.shadcn.com, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/1591/context-menu.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes context-menu.json, summary.md and pairs/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

import { createFileCache, settle } from '../../style-capture.ts'
import { themeNames } from '../../style-records.ts'
import type { ThemeName } from '../../style-records.ts'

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
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }
const windows = {
  desktop: { width: 1280, height: 800 },
  phone: { width: 390, height: 844 },
  // Too short to fit the menu above or below most points.
  short: { width: 320, height: 256 },
}
type WindowName = keyof typeof windows
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')

const placement: Table = {}
const behavior: Table = {}
const others: Table = {}
const measures: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const cache = createFileCache()

const pathOf = (side: Side, component: string) =>
  side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`

async function openPage(side: Side, size: WindowName, options: BrowserContextOptions = {}, path?: string) {
  let context = await browser.newContext({
    viewport: windows[size],
    reducedMotion: 'reduce',
    colorScheme: 'light',
    locale: 'en-US',
    ...options,
  })
  context.setDefaultTimeout(15_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let page = await context.newPage()
  let address = new URL(path ?? pathOf(side, 'context-menu'), origins[side]).href
  let response = await page.goto(address, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${address}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (options.javaScriptEnabled === false) return page
  // RemixCN names Inter and loads no font, so the capture gives it the file Create ships.
  if (side !== 'shadcn') {
    await page.evaluate(async (file) => {
      let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
      document.fonts.add(await face.load())
    }, inter)
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
  }
  await page.waitForTimeout(1200)
  return page
}

const areasOf = (page: Page) => page.locator('[data-slot="context-menu-trigger"]')
const menuOf = (page: Page) => page.locator('[data-slot="context-menu-content"]').filter({ visible: true }).first()
const submenuOf = (page: Page) =>
  page.locator('[data-slot="context-menu-sub-content"]').filter({ visible: true }).first()

/** The example's area: the lead's, the right-to-left one's, or the one that names its side. */
async function areaOf(page: Page, example: string): Promise<Locator> {
  let index = await areasOf(page).evaluateAll((areas, example) => {
    if (example === 'lead') return 0
    if (example === 'rtl') return areas.findIndex((area) => getComputedStyle(area).direction === 'rtl')
    return areas.findIndex((area) => area.textContent!.toLowerCase().includes(`(${example})`))
  }, example)
  if (index === -1) throw new Error(`no ${example} example`)
  return areasOf(page).nth(index)
}

/** Lays the area over a part of the window, so every page opens the menu at the same points. */
function moveArea(area: Locator, inset: string) {
  return area.evaluate((element: HTMLElement, inset) => {
    let set = (target: HTMLElement, styles: Record<string, string>) => {
      for (let [name, value] of Object.entries(styles)) target.style.setProperty(name, value, 'important')
    }
    for (let parent = element.parentElement; parent; parent = parent.parentElement)
      set(parent, { contain: 'none', transform: 'none', 'container-type': 'normal', overflow: 'visible' })
    set(element, {
      position: 'fixed',
      inset,
      width: 'auto',
      height: 'auto',
      'max-width': 'none',
      'max-height': 'none',
      'aspect-ratio': 'auto',
      'z-index': '1000',
      background: 'var(--background)',
    })
  }, inset)
}

const round = (value: number) => Math.round(value * 10) / 10

async function boxOf(menu: Locator) {
  await menu.waitFor()
  // The placement settles within a frame or two; the motion is off.
  await menu.page().waitForTimeout(250)
  return menu.evaluate((element: HTMLElement) => {
    let { left, top, right, bottom, width, height } = element.getBoundingClientRect()
    return { left, top, right, bottom, width, height }
  })
}
type Box = Awaited<ReturnType<typeof boxOf>>

/** Where the menu lies from the point it opened at. */
function describePlace(box: Box, x: number, y: number) {
  let across =
    box.left >= x - 0.5
      ? `${round(box.left - x)}px right of it`
      : box.right <= x + 0.5
        ? `${round(x - box.right)}px left of it`
        : `over it, ${round(x - box.left)}px to its left`
  let along =
    box.top >= y - 0.5
      ? `${round(box.top - y)}px below`
      : box.bottom <= y + 0.5
        ? `${round(y - box.bottom)}px above`
        : `over it, ${round(y - box.top)}px up`
  return `${across}; ${along}`
}

const points = (size: WindowName): Record<string, [number, number]> => {
  let { width, height } = windows[size]
  let y = Math.min(100, height / 2)
  return {
    middle: [Math.min(80, width / 2), y],
    '150px from the right': [width - 150, y],
    '10px from the right': [width - 10, y],
    '150px from the left': [150, y],
    '10px from the left': [10, y],
    '10px from the bottom': [60, height - 10],
    'bottom right corner': [width - 10, height - 10],
    'bottom left corner': [10, height - 10],
    'top right corner': [width - 10, 10],
  }
}

async function readPlacement(side: Side, size: WindowName, example: string) {
  let page = await openPage(side, size)
  let area = await areaOf(page, example)
  await moveArea(area, '0')
  let label = example === 'lead' ? size : `${size}, ${example === 'rtl' ? 'right to left' : `side ${example}`}`
  for (let [name, [x, y]] of Object.entries(points(size))) {
    await page.mouse.click(x, y, { button: 'right' })
    put(placement, `${label}: ${name}`, side, describePlace(await boxOf(menuOf(page)), x, y))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
  }
  await page.context().close()
}

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    if (active.matches('[data-slot="context-menu-trigger"]')) return 'the area'
    if (active.matches('[role="menu"]')) return 'the menu'
    return (active.firstChild?.textContent ?? '').trim()
  })
}

/** Counts the clicks that reach an item, as an app's listener would. */
async function countRuns(page: Page) {
  await page.evaluate(() => {
    let runs: string[] = []
    Object.assign(window, { runs1591: runs })
    document.addEventListener('click', (event) => {
      let item = (event.target as Element).closest('[role^="menuitem"]')
      if (item) runs.push(item.textContent!)
    })
  })
  return () => page.evaluate(() => `${(window as unknown as { runs1591: string[] }).runs1591.length} items ran`)
}

const openWord = async (page: Page) => ((await menuOf(page).count()) ? 'the menu is open' : 'the menu is closed')

async function readTouch(side: Side, size: WindowName) {
  let page = await openPage(side, size, { hasTouch: true })
  let runs = await countRuns(page)
  await moveArea(await areaOf(page, 'lead'), '0')
  let point = { x: windows[size].width - 150, y: 100 }
  let cdp = await page.context().newCDPSession(page)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] })
  put(behavior, `${size}, held touch: place`, side, describePlace(await boxOf(menuOf(page)), point.x, point.y))
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await page.waitForTimeout(500)
  put(behavior, `${size}, held touch: after letting go`, side, `${await openWord(page)}, ${await runs()}`)
  if (!(await menuOf(page).count())) {
    put(behavior, `${size}, held touch: after a tap on an item`, side, 'the menu had closed')
    return page.context().close()
  }
  await menuOf(page).locator('[role="menuitem"]:not([aria-disabled="true"], [aria-haspopup])').first().tap()
  await page.waitForTimeout(300)
  put(behavior, `${size}, held touch: after a tap on an item`, side, `${await openWord(page)}, ${await runs()}`)
  await page.context().close()
}

async function readSlowRelease(side: Side) {
  let page = await openPage(side, 'short')
  let runs = await countRuns(page)
  await moveArea(await areaOf(page, 'lead'), '0')
  await page.mouse.move(170, 100)
  await page.mouse.down({ button: 'right' })
  await menuOf(page).waitFor()
  await page.waitForTimeout(700)
  await page.mouse.up({ button: 'right' })
  await page.waitForTimeout(300)
  let step = 'short, right button held 700ms over the menu, let go'
  put(behavior, step, side, `${await openWord(page)}, ${await runs()}`)
  await page.context().close()
}

async function readKeys(side: Side) {
  let page = await openPage(side, 'phone')
  let area = await areaOf(page, 'lead')
  await moveArea(area, '100px 0 500px 230px')
  // shadcn's area takes no focus of its own.
  await area.evaluate((element: HTMLElement) => {
    element.tabIndex = 0
    element.focus()
  })
  let box = (await area.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.keyboard.press('Shift+F10')
  put(behavior, 'phone, Shift+F10 80px from the right: place', side, describePlace(await boxOf(menuOf(page)), x, y))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  put(behavior, 'phone, Shift+F10: Escape', side, `${await openWord(page)}, ${await focused(page)} has focus`)

  await page.mouse.click(240, y, { button: 'right' })
  await boxOf(menuOf(page))
  let more = menuOf(page).locator('[data-slot="context-menu-sub-trigger"]').first()
  for (let press = 0; press < 8 && !(await more.evaluate((item) => item === document.activeElement)); press++)
    await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowRight')
  let sub = await boxOf(submenuOf(page))
  let item = (await more.boundingBox())!
  let place = sub.top >= item.y + item.height - 1 ? 'below' : sub.bottom <= item.y + 1 ? 'above' : 'beside'
  put(
    behavior,
    'phone, submenu of the menu at 150px: place',
    side,
    `${place} its item, ${round(sub.left)}px to ${round(sub.right)}px of 390px`,
  )
  await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(300)
  put(behavior, 'phone, submenu: Arrow Left', side, `${await focused(page)} has focus`)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  put(behavior, 'phone, right click: Escape', side, `${await openWord(page)}, ${await focused(page)} has focus`)
  await page.context().close()
}

/** Dropdown Menu's and Menubar's leads, which share the engine and must stay where they were. */
async function readOther(side: Side, component: 'dropdown-menu' | 'menubar', size: WindowName) {
  let page = await openPage(side, size, {}, pathOf(side, component))
  let preview = page.locator(side === 'shadcn' ? '[data-slot="preview"]' : '[data-docs-preview]').first()
  let trigger = preview.locator('[aria-haspopup="menu"]').first()
  await trigger.evaluate((element: HTMLElement) => {
    element.style.cssText += ';position:fixed!important;right:20px!important;top:200px!important;z-index:1000!important'
    for (let parent = element.parentElement; parent; parent = parent.parentElement)
      parent.style.cssText += ';contain:none!important;transform:none!important;overflow:visible!important'
  })
  let at = (await trigger.boundingBox())!
  await page.mouse.click(at.x + at.width / 2, at.y + at.height / 2)
  let menu = page.locator(`[data-slot="${component}-content"]`).filter({ visible: true }).first()
  let box = await boxOf(menu)
  let { width } = windows[size]
  let place = `${round(box.top - at.y - at.height)}px below, ends ${round(width - box.right)}px from the right`
  put(others, `${component}, ${size}, trigger 20px from the right`, side, place)
  await page.keyboard.press('Escape')
  await page.context().close()
}

/** The menu's box, edges and colors, as painted. */
async function readPart(part: Locator) {
  return part.evaluate((element: HTMLElement) => {
    let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
      if (alpha === 0) return 'none'
      return `rgb(${red}, ${green}, ${blue}${alpha === 255 ? '' : ` / ${Math.round(alpha / 2.55)}%`})`
    }
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    let line = (width: string, color: string) => (width === '0px' ? 'none' : `${width} ${paint(color)}`)
    return [
      `${Math.round(box.width * 10) / 10}×${Math.round(box.height * 10) / 10}px`,
      `padding ${style.padding}`,
      `border ${line(style.borderTopWidth, style.borderTopColor)}`,
      `radius ${style.borderRadius}`,
      `text ${style.fontSize}/${style.lineHeight} ${paint(style.color)}`,
      `fill ${paint(style.backgroundColor)}`,
      `outline ${style.outlineStyle === 'none' ? 'none' : line(style.outlineWidth, style.outlineColor)}`,
    ].join('; ')
  })
}

async function readParts(page: Page, side: Side, where: string) {
  put(measures, `Menu (${where})`, side, await readPart(menuOf(page)))
  let item = menuOf(page).locator('[role="menuitem"]').first()
  put(measures, `Item (${where})`, side, await readPart(item))
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(150)
  put(measures, `Item with keyboard focus (${where})`, side, await readPart(item))
}

async function shoot(page: Page, side: Side, name: string) {
  await settle(page)
  ;(shots[name] ??= {})[side] = await page.screenshot()
}

async function readLook(side: Side, size: 'desktop' | 'phone', theme: ThemeName) {
  let page = await openPage(side, size, { colorScheme: theme, deviceScaleFactor: size === 'phone' ? 2 : 1 })
  let area = await areaOf(page, 'lead')
  await area.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  // A desktop page keeps its example away from the window's edge.
  if (size === 'desktop') await moveArea(area, '300px 0 320px 960px')
  let box = (await area.boundingBox())!
  let x = windows[size].width - 150
  let y = Math.round(box.y + 40)
  await page.mouse.click(x, y, { button: 'right' })
  await boxOf(menuOf(page))
  // A screenshot shows no pointer, so a dot marks where the menu opened.
  await page.evaluate(
    ([x, y]) => {
      let dot = document.createElement('div')
      dot.popover = 'manual'
      dot.style.cssText = `position:fixed;inset:auto;left:${x - 5}px;top:${y - 5}px;width:10px;height:10px;margin:0;padding:0;border:0;border-radius:50%;background:#e11d48;pointer-events:none`
      document.body.append(dot)
      dot.showPopover()
    },
    [x, y] as const,
  )
  await shoot(page, side, `${size} ${theme} open`)
  await readParts(page, side, `${size} ${theme}`)
  await shoot(page, side, `${size} ${theme} focused item`)
  let more = menuOf(page).locator('[data-slot="context-menu-sub-trigger"]').first()
  for (let press = 0; press < 8 && !(await more.evaluate((item) => item === document.activeElement)); press++)
    await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowRight')
  await boxOf(submenuOf(page))
  await shoot(page, side, `${size} ${theme} submenu`)
  await page.context().close()
}

/** The menu 150px from a phone's right edge under one more setting. */
async function readSetting(side: Side, name: string, options: BrowserContextOptions, css?: string) {
  let page = await openPage(side, 'phone', options)
  if (css) await page.addStyleTag({ content: css })
  await moveArea(await areaOf(page, 'lead'), '0')
  await page.mouse.click(240, 100, { button: 'right' })
  let place = describePlace(await boxOf(menuOf(page)), 240, 100)
  let motion = await menuOf(page).evaluate((menu) => {
    let { transitionDuration, animationDuration, animationName } = getComputedStyle(menu)
    let times = [...transitionDuration.split(','), animationName === 'none' ? '0s' : animationDuration].map(parseFloat)
    return `${Math.max(...times) * 1000}ms of motion`
  })
  put(behavior, `phone, ${name}: place at 150px`, side, `${place}; ${motion}`)
  put(measures, `Menu (phone, ${name})`, side, await readPart(menuOf(page)))
  await page.context().close()
}

async function readWithoutScript(side: Side) {
  let page = await openPage(side, 'phone', { javaScriptEnabled: false })
  await areasOf(page).first().scrollIntoViewIfNeeded()
  let { x, y } = (await areasOf(page).first().boundingBox())!
  await page.mouse.click(x + 50, y + 50, { button: 'right' })
  put(behavior, 'phone, without a script: right click', side, await openWord(page))
  await page.context().close()
}

/** shadcn's docs page against its own preview page, which `b0` sets to Nova, Neutral, Inter, Lucide and 0.625rem. */
async function checkReference() {
  let page = await openPage('shadcn', 'desktop', {}, '/preview/base/context-menu-example?preset=b0')
  let look = await page.evaluate(() => document.body.className)
  if (!/style-nova base-color-neutral theme-default/.test(look)) throw new Error(`shadcn draws ${look}`)
  await areasOf(page).first().click({ button: 'right' })
  let read = (menu: Locator) =>
    menu.evaluate((element) => {
      let pick = ({ padding, borderRadius, minWidth, fontSize }: CSSStyleDeclaration) =>
        `padding ${padding}, radius ${borderRadius}, least width ${minWidth}, text ${fontSize}`
      let item = element.querySelector('[role="menuitem"]')!
      return `menu: ${pick(getComputedStyle(element))}; item: ${pick(getComputedStyle(item))}`
    })
  await boxOf(menuOf(page))
  let nova = await read(menuOf(page))
  await page.context().close()
  page = await openPage('shadcn', 'desktop')
  await areasOf(page).first().click({ button: 'right' })
  await boxOf(menuOf(page))
  let docs = await read(menuOf(page))
  await page.context().close()
  return { nova, docs }
}
let reference = { nova: '', docs: '' }

const jobs = [
  ...sides.flatMap((side) =>
    (['desktop', 'phone'] as const).flatMap((size) => themeNames.map((theme) => () => readLook(side, size, theme))),
  ),
  ...sides.flatMap((side) =>
    (['phone', 'desktop', 'short'] as const).map((size) => () => readPlacement(side, size, 'lead')),
  ),
  ...sides.flatMap((side) =>
    ['rtl', 'top', 'right', 'bottom', 'left'].map((example) => () => readPlacement(side, 'phone', example)),
  ),
  ...sides.flatMap((side) => (['phone', 'short'] as const).map((size) => () => readTouch(side, size))),
  ...sides.flatMap((side) => [() => readSlowRelease(side), () => readKeys(side)]),
  ...sides.flatMap((side) =>
    (['dropdown-menu', 'menubar'] as const).flatMap((name) =>
      (['phone', 'desktop'] as const).map((size) => () => readOther(side, name, size)),
    ),
  ),
  ...sides.flatMap((side) => [
    () => readSetting(side, 'forced colors', { forcedColors: 'active' }),
    () => readSetting(side, 'motion on', { reducedMotion: 'no-preference' }),
    () => readSetting(side, 'theme overrides', {}, ':root { --popover: rgb(255, 240, 200); --radius: 0px }'),
  ]),
  ...(['before', 'after'] as const).map((side) => () => readWithoutScript(side)),
  async () => void (reference = await checkReference()),
]
const failures: string[] = []
await Promise.all(
  Array.from({ length: 12 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error).slice(0, 600)))
  }),
)

/** The two builds' tags that differ, once each build's own file hashes and generated ids are out. */
async function compareHtml() {
  let read = async (side: Side) =>
    (await (await fetch(new URL(pathOf(side, 'context-menu'), origins[side]))).text())
      .replace(/<script\b.*?<\/script>|<!--.*?-->/gs, '')
      .replaceAll(/\bs[0-9a-f]{8}-(?=\d)/g, '')
      .replaceAll(/\.@?[\w-]{6,}(?=\.(?:js|css))/g, '')
      // The page also shows its components' source, which this change edits.
      .replace(/<pre\b.*?<\/pre>/gs, '')
      .match(/<[^>]+>/g) ?? []
  let [old, now] = [await read('before'), await read('after')]
  let changed = old.filter((tag, index) => tag !== now[index]).length
  return old.length === now.length
    ? `${changed} of ${old.length} tags differ`
    : `${old.length} tags, then ${now.length}`
}
const html = await compareHtml()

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
    `Context Menu 150px from the right edge, ${name}. The red dot is the pointer`,
    sides.map((side) => ({ title: titles[side], picture: `data:image/png;base64,${row[side]!.toString('base64')}` })),
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
}
await browser.close()

const sort = (table: Table) =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => one.localeCompare(other, 'en')))
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'context-menu.json'),
  `${JSON.stringify({ captured, reference: { page: origins.shadcn + pathOf('shadcn', 'context-menu'), ...reference }, builds: refs, failures, html, placement: sort(placement), behavior: sort(behavior), others: sort(others), measures: sort(measures) }, null, 1)}\n`,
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
    "# Where Context Menu opens, beside shadcn's Nova, before and after #1591",
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}${pathOf('shadcn', 'context-menu')}, build ${refs.shadcn.join(', ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    `shadcn's docs page draws ${reference.docs}. Its Nova preview, \`?preset=b0\`, draws ${reference.nova}.`,
    '',
    ...section(
      'Where a right click opens the menu',
      "Each cell says where the menu lies from the pointer. The example's area covers the window, so every page opens it at the same points. Desktop is 1280×800, phone 390×844, short 320×256.",
      placement,
    ),
    ...section('Touch, keys, submenus and settings', 'The first menu of the page, as above.', behavior),
    ...section('Dropdown Menu and Menubar', "The page's first trigger, moved near the window's right edge.", others),
    ...section(
      'Sizes, edges and colors',
      'The menu opened 150px from the right edge. Colors are the bytes Chromium paints.',
      measures,
    ),
    "## The page's HTML, before and after",
    '',
    `Without scripts, comments, shown source, file hashes and generated ids: ${html}.`,
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
