// Compares open sheets on shadcn's live docs page, which draws them in Nova,
// with two RemixCN builds, the one before #1506 and the one after it, in
// headless Chromium. It opens the real examples, reads and pictures the panel
// and its parts, counts the pixels that take a press on the close button,
// presses its middle and edges with the mouse or, on the phone, by touch, and
// closes it with the keyboard and a press outside. It also reads which element
// takes the first focus and how the keyboard reaches the scroll area, in
// Firefox too, sets a long title, and opens Trace's sheet and, on the phone,
// the Sidebar's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1506/sheet.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes sheet.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium, firefox } from 'playwright'
import type { Browser, BrowserContextOptions, Locator, Page } from 'playwright'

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
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]

/** The examples, by their trigger's words on both sites. The order matters where words repeat. */
const examples = {
  form: { name: /^open$/i, state: 'form' },
  right: { name: /^right$/i, state: 'right edge' },
  bottom: { name: /^bottom$/i, state: 'bottom edge' },
  rtl: { name: 'فتح', state: 'right to left' },
} as const
type Example = keyof typeof examples

type Values = Record<string, string>
type Row = Partial<Record<Side, string>>
/** Each table's rows, by part and property, then size and theme. */
const tables: Record<'styles' | 'presses' | 'behavior' | 'forced' | 'trace' | 'sidebar', Record<string, Row>> = {
  styles: {},
  presses: {},
  behavior: {},
  forced: {},
  trace: {},
  sidebar: {},
}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

function note(table: keyof typeof tables, side: Side, viewport: Viewport, theme: Theme, read: Values) {
  for (let [property, value] of Object.entries(read))
    (tables[table][`${property} | ${viewport.name} ${theme}`] ??= {})[side] = value
}

/** Runs in the page: the panel's and its parts' measures, from the panel's own corner, with colors as sRGB. */
function readSheet(panel: Element): Values {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let paint = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let rgb = (color: string) => {
    let [black, white] = [paint('#000', color), paint('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100}px`
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let shadow = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let border = (style: CSSStyleDeclaration) =>
    (['Top', 'Right', 'Bottom', 'Left'] as const)
      .filter((edge) => style[`border${edge}Style`] !== 'none' && style[`border${edge}Width`] !== '0px')
      .map((edge) => `${edge.toLowerCase()} ${style[`border${edge}Width`]} ${rgb(style[`border${edge}Color`])}`)
      .join(', ') || 'none'
  let first = (list: string) => [...new Set(list.split(/,(?![^(]*\))/).map((part) => part.trim()))].join(', ')

  let origin = panel.getBoundingClientRect()
  let own = getComputedStyle(panel)
  let overlay = document.querySelector('[data-slot="sheet-overlay"]')
  let backdrop = overlay ? getComputedStyle(overlay) : getComputedStyle(panel, '::backdrop')
  let read: Values = {
    'panel: size': `${px(origin.width)} × ${px(origin.height)}`,
    'panel: gap': own.rowGap,
    'panel: border': border(own),
    'panel: fill': rgb(own.backgroundColor),
    'panel: color': rgb(own.color),
    'panel: shadow': shadow(own.boxShadow),
    'panel: motion': `${first(own.transitionDuration)} ${first(own.transitionTimingFunction)}`,
    'backdrop: fill': rgb(backdrop.backgroundColor),
    'backdrop: filter': backdrop.backdropFilter,
    'backdrop: motion': `${first(backdrop.transitionDuration)} ${first(backdrop.transitionTimingFunction)}`,
  }
  let part = (name: string, element: Element | null | undefined) => {
    if (!element) return
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    read[`${name}: size`] = `${px(box.width)} × ${px(box.height)}`
    read[`${name}: place`] = `${px(box.x - origin.x)}, ${px(box.y - origin.y)}`
    read[`${name}: padding`] = style.padding
    read[`${name}: color`] = rgb(style.color)
    read[`${name}: fill`] = rgb(style.backgroundColor)
    read[`${name}: text`] = `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`
    if (name === 'header' || name === 'footer') read[`${name}: gap`] = style.rowGap
    if (name === 'close') {
      read['close: border'] = border(style)
      read['close: radius'] = style.borderRadius
      read['close: insets'] =
        `${px(box.top - origin.top)} from the top, ${px(Math.min(origin.right - box.right, box.left - origin.left))} from the side`
    }
  }
  for (let name of ['header', 'footer']) part(name, panel.querySelector(`[data-slot="sheet-${name}"]`))
  part('title', panel.querySelector('[data-slot="sheet-title"], [data-slot="dialog-title"]'))
  part('description', panel.querySelector('[data-slot="sheet-description"], [data-slot="dialog-description"]'))
  part('close', panel.querySelector(':scope > button:last-child'))
  return read
}

/** Runs in the page: what the focused element is, and how far the scroll area moved. */
function readFocus(panel: Element) {
  let active = document.activeElement
  let area = [...panel.querySelectorAll('*')].find(
    (element) =>
      element.scrollHeight > element.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(element).overflowY),
  )
  let name =
    active === panel
      ? 'the panel'
      : active === area && area
        ? 'the scroll area'
        : !active || !panel.contains(active)
          ? 'outside'
          : active === panel.querySelector(':scope > button:last-child')
            ? 'the close button'
            : active instanceof HTMLInputElement
              ? 'the first field'
              : active?.textContent?.trim() || active?.tagName || 'nothing'
  return { name, top: area?.scrollTop ?? 0 }
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

/** Presses a Tab key and names where focus lands, once a focus guard around the panel passed it on. */
async function tabTo(page: Page, panel: Locator, key: 'Tab' | 'Shift+Tab') {
  await page.keyboard.press(key)
  await page.waitForTimeout(60)
  let { name } = await panel.evaluate(readFocus)
  for (let wait = 0; name === 'outside' && wait < 10; wait++) {
    await page.waitForTimeout(50)
    name = (await panel.evaluate(readFocus)).name
  }
  return name
}

/** Whether Page Down moves the scroll area, given up to a second to start. */
async function pageDownScrolls(page: Page, panel: Locator) {
  let { top } = await panel.evaluate(readFocus)
  await page.keyboard.press('PageDown')
  for (let wait = 0; wait < 10; wait++) {
    await page.waitForTimeout(100)
    if ((await panel.evaluate(readFocus)).top > top) return true
  }
  return false
}

const panelOf = (page: Page, side: Side) =>
  page.locator(side === 'shadcn' ? '[data-slot="sheet-content"], [data-slot="sidebar"][data-mobile]' : 'dialog[open]')
const closeOf = (panel: Locator) => panel.locator(':scope > button:last-child')

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function withPage(
  browser: Browser,
  side: Side,
  viewport: Viewport,
  theme: Theme,
  component: string,
  job: (page: Page) => Promise<void>,
  options: BrowserContextOptions = {},
) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1.5,
    colorScheme: theme,
    hasTouch: viewport.touch,
    ...options,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(10_000)
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates its previews without a mark to wait for.
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await job(page)
  } catch (error) {
    throw new Error(`${side} ${component}, ${viewport.name} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Opens a sheet as a reader does: Enter on the desktop, a tap on the phone. */
async function openSheet(page: Page, side: Side, viewport: Viewport, name: string | RegExp) {
  let trigger = page.getByRole('button', { name }).first()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (viewport.touch) await trigger.tap()
  else {
    await trigger.focus()
    await page.keyboard.press('Enter')
  }
  let panel = panelOf(page, side)
  await panel.waitFor()
  await settle(page)
  return { panel, trigger }
}

async function closeSheet(page: Page, side: Side) {
  await page.keyboard.press('Escape')
  await panelOf(page, side).waitFor({ state: 'hidden' })
}

async function picture(page: Page, side: Side, name: string, viewport: Viewport, theme: Theme) {
  // The panel's side of the window, so each picture stays at the page's own scale.
  let left = !viewport.touch && !name.includes('right to left') && !name.includes('bottom') ? 640 : 0
  let clip = { x: left, y: 0, width: Math.min(640, viewport.width), height: viewport.height }
  ;(shots[`${name}, ${viewport.name} ${theme}`] ??= {})[side] = await page.screenshot({ clip })
}

/** Reads and pictures each example open, then its close button focused, and the form in forced colors. */
async function readLooks(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  await withPage(browser, side, viewport, theme, 'sheet', async (page) => {
    for (let id of Object.keys(examples) as Example[]) {
      let { name, state } = examples[id]
      let { panel } = await openSheet(page, side, viewport, name)
      let read = await panel.evaluate(readSheet)
      note(
        'styles',
        side,
        viewport,
        theme,
        Object.fromEntries(Object.entries(read).map(([key, value]) => [`${state}, ${key}`, value])),
      )
      await picture(page, side, state, viewport, theme)
      if (id === 'form') {
        let close = closeOf(panel)
        if (!viewport.touch) {
          await close.hover()
          await settle(page)
          note('styles', side, viewport, theme, {
            'form, close hovered: fill': (await panel.evaluate(readSheet))['close: fill']!,
          })
          await page.mouse.move(700, 400)
        }
        // A key press first, so the focus counts as the keyboard's.
        await page.keyboard.press('Shift')
        await close.focus()
        await settle(page)
        await picture(page, side, 'close button focused', viewport, theme)
        await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
        await settle(page)
        let forced = await panel.evaluate(readSheet)
        note('forced', side, viewport, theme, {
          'panel: border': forced['panel: border']!,
          'close: insets': forced['close: insets']!,
        })
        await picture(page, side, 'forced colors', viewport, theme)
        await page.emulateMedia({ colorScheme: theme, forcedColors: 'none' })
        await close.evaluate((element) => element.blur())
        let covered = await panel.evaluate((element) => {
          let title = element.querySelector('h2')!
          title.textContent = 'Edit the profile of every member of the Zurich team'
          let lines = document.createRange()
          lines.selectNodeContents(title)
          let button = element.querySelector(':scope > button:last-child')!.getBoundingClientRect()
          return [...lines.getClientRects()].some((line) => line.right > button.left && line.top < button.bottom)
        })
        note('behavior', side, viewport, theme, {
          'form: a long title': covered ? 'runs under the close button' : 'wraps before the close button',
        })
        await settle(page)
        await picture(page, side, 'long title', viewport, theme)
      }
      await closeSheet(page, side)
    }
  })
}

/** Counts the close button's pixels, presses its middle and edges, and reads each way to close, its focus and the scroll area's. */
async function readUse(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  await withPage(
    browser,
    side,
    viewport,
    theme,
    'sheet',
    async (page) => {
      let { name } = examples.form
      let gone = async (trigger: Locator) => {
        await panelOf(page, side).waitFor({ state: 'hidden', timeout: 2000 })
        await settle(page)
        return trigger.evaluate((element) => document.activeElement === element)
      }
      let opened = await openSheet(page, side, viewport, name)
      let area = await closeOf(opened.panel).evaluate((button) => {
        let box = button.getBoundingClientRect()
        let taken = 0
        for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
          for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
            if (button.contains(document.elementFromPoint(x + 0.5, y + 0.5))) taken++
        return taken
      })
      note('presses', side, viewport, theme, { 'close: press area': `${area} px²` })
      note('behavior', side, viewport, theme, {
        'form: submit button belongs to a form': String(
          await opened.panel
            .locator('button[type="submit"]')
            .evaluate((button: HTMLButtonElement) => button.form !== null),
        ),
        'form: first focus': (await opened.panel.evaluate(readFocus)).name,
      })
      await closeSheet(page, side)

      // The middle, and one pixel inside each edge, on the example's own button.
      let closed = 0
      let restored = 0
      for (let [x, y] of [
        [0.5, 0.5],
        [1 / 28, 0.5],
        [27 / 28, 0.5],
        [0.5, 1 / 28],
        [0.5, 27 / 28],
      ] as const) {
        let { panel, trigger } = await openSheet(page, side, viewport, name)
        let box = (await closeOf(panel).boundingBox())!
        let [left, top] = [box.x + box.width * x, box.y + box.height * y]
        await (viewport.touch ? page.touchscreen.tap(left, top) : page.mouse.click(left, top))
        if (await gone(trigger)) restored++
        closed++
      }
      note('presses', side, viewport, theme, {
        'close: presses that close it': `${closed} of 5 ${viewport.touch ? 'taps' : 'clicks'}, focus back on the trigger after ${restored}`,
      })
      for (let way of ['Enter', 'Space', 'Escape', 'a press outside']) {
        let { panel, trigger } = await openSheet(page, side, viewport, name)
        if (way === 'Enter' || way === 'Space') await closeOf(panel).focus()
        if (way !== 'a press outside') await page.keyboard.press(way)
        else if (viewport.touch) await page.touchscreen.tap(30, 400)
        else await page.mouse.click(300, 400)
        note('behavior', side, viewport, theme, {
          [`form: ${way}`]: `closes it, focus ${(await gone(trigger)) ? 'on' : 'not on'} the trigger`,
        })
      }
    },
    { reducedMotion: 'reduce' },
  )
}

/** How the keyboard gets to a sheet's long text: the first focus, the Tab order both ways, and Page Down on the way. */
async function readScroll(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let engine = browser.browserType().name() === 'firefox' ? 'Firefox, right edge' : 'right edge'
  await withPage(
    browser,
    side,
    viewport,
    theme,
    'sheet',
    async (page) => {
      let { panel } = await openSheet(page, side, viewport, examples.right.name)
      let first = (await panel.evaluate(readFocus)).name
      let forward: string[] = []
      for (let index = 0; index < 8; index++) forward.push(await tabTo(page, panel, 'Tab'))
      await closeSheet(page, side)

      let again = await openSheet(page, side, viewport, examples.right.name)
      let back = [await tabTo(page, again.panel, 'Shift+Tab')]
      while (back.at(-1) !== 'the scroll area' && back.length < 6)
        back.push(await tabTo(page, again.panel, 'Shift+Tab'))
      let scrolls = back.at(-1) === 'the scroll area' && (await pageDownScrolls(page, again.panel))
      note('behavior', side, viewport, theme, {
        [`${engine}: first focus`]: first,
        [`${engine}: Tab, eight times`]: forward.join(', '),
        [`${engine}: Shift+Tab after opening`]: back.join(', '),
        [`${engine}: Page Down on the scroll area`]: scrolls ? 'scrolls the text' : 'never reached',
      })
    },
    { reducedMotion: 'reduce' },
  )
}

/** Trace's sheet, which shadcn's page draws in Rhea, and the Sidebar's on a phone. */
async function readUsers(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  await withPage(browser, side, viewport, theme, 'trace', async (page) => {
    let { panel } = await openSheet(page, side, viewport, /^explored 4 files$/i)
    let read = await panel.evaluate(readSheet)
    note(
      'trace',
      side,
      viewport,
      theme,
      Object.fromEntries(
        ['close: insets', 'header: gap', 'header: size', 'backdrop: motion'].map((key) => [key, read[key] ?? 'none']),
      ),
    )
    await picture(page, side, 'trace', viewport, theme)
  })
}

async function readSidebar(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  if (!viewport.touch) return
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: true,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(10_000)
    let path = side === 'shadcn' ? '/view/base-nova/sidebar-demo' : '/blocks/view/sidebar-07/'
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    await page.waitForTimeout(2000)
    await page.locator('[data-slot="sidebar-trigger"], [data-sidebar="trigger"]').first().tap()
    let panel = page.locator('[data-sidebar="sidebar"][data-mobile="true"]')
    await panel.waitFor()
    await settle(page)
    let read = await panel.evaluate(readSheet)
    note('sidebar', side, viewport, theme, {
      'backdrop: motion': read['backdrop: motion']!,
      'close button': String(
        await panel.evaluate((element) =>
          [...element.querySelectorAll<HTMLElement>(':scope > button')].some(
            (button) => button.offsetParent !== null || button.getClientRects().length > 0,
          )
            ? 'shown'
            : 'none',
        ),
      ),
    })
  } catch (error) {
    throw new Error(`${side} sidebar, ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let loaded = await Promise.all(
          columns.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let gap = 24
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: `Sheet, ${name}`,
        columns: sides.map((side) => ({
          title: side === 'shadcn' ? `shadcn docs (${name.startsWith('trace') ? 'Rhea' : 'Nova'})` : titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.replaceAll(',', '').replaceAll(' ', '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const second = await firefox.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) =>
      [readLooks, readUse, readScroll, readUsers, readSidebar].map((job) => () => job(browser, side, viewport, theme)),
    ),
  ),
)
jobs.push(...sides.map((side) => () => readScroll(second, side, viewports[0], 'light')))
const failures: string[] = []
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)
await second.close()
if (failures.length) {
  await browser.close()
  throw new Error(`${failures.length} readings failed:\n${failures.join('\n')}`)
}
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const places = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
const sortedTables = Object.fromEntries(
  Object.entries(tables).map(([table, rows]) => [
    table,
    Object.fromEntries(Object.entries(rows).sort(([left], [right]) => left.localeCompare(right, 'en'))),
  ]),
)
writeFileSync(
  join(out, 'sheet.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}/docs/components/base/sheet`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...sortedTables,
    },
    null,
    1,
  )}\n`,
)

type Verdict = 'fixed' | 'different' | 'any'
/** A table's rows, with the sizes and themes that read alike on one line. */
function lines(table: keyof typeof tables, verdict: Verdict) {
  let joined = new Map<string, string[]>()
  for (let [id, row] of Object.entries(sortedTables[table]!)) {
    let [property, place] = id.split(' | ') as [string, string]
    let { shadcn = 'none', before = 'none', after = 'none' } = row
    if (verdict === 'fixed' && (shadcn !== after || before === after)) continue
    if (verdict === 'different' && shadcn === after) continue
    let key = [property, shadcn, before, after].join('|')
    joined.set(key, [...(joined.get(key) ?? []), place])
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = key.split('|')
    let where = places.filter((place) => at.includes(place))
    return `| ${property} | ${where.length === places.length ? 'all' : where.join(', ')} | ${cells.join(' | ')} |`
  })
}
const header = (reference = 'shadcn Nova') => [
  `| What | Size and theme | ${reference} | Before | After |`,
  '| --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Sheet beside shadcn's Nova, before and after #1506",
    '',
    `Captured ${captured}, and Firefox ${second.version()} where a row says so. Reference: ${values.shadcn}/docs/components/base/sheet, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'Places are from the corner of the panel. Every value not listed under the first two headings is the same on all three; `sheet.json` holds them all.',
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header(),
    ...lines('styles', 'fixed'),
    '',
    '## Still different from Nova',
    '',
    ...header(),
    ...lines('styles', 'different'),
    '',
    '## Presses on the close button',
    '',
    "Clicks and taps land on the example's own button, in its middle and one pixel inside each edge, on a sheet opened anew for each.",
    '',
    ...header(),
    ...lines('presses', 'any'),
    '',
    '## Closing, focus and scrolling',
    '',
    ...header(),
    ...lines('behavior', 'any'),
    '',
    '## In forced colors',
    '',
    ...header(),
    ...lines('forced', 'any'),
    '',
    "## Trace's sheet",
    '',
    "shadcn's Trace page draws Rhea, whose close button and header have measures of their own.",
    '',
    ...header('shadcn docs (Rhea)'),
    ...lines('trace', 'any'),
    '',
    "## The Sidebar's sheet on a phone",
    '',
    ...header(),
    ...lines('sidebar', 'any'),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
