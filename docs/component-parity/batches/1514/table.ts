// Compares shadcn's Table and Data Table pages with two RemixCN builds, the one
// before #1514 and the one after it, in headless Chromium. Every side gets the
// same Geist, so only the parts' own styles and words can differ. It reads the
// sizes, spacing, text and colors of each example, presses the edges of the
// controls with a mouse or a finger, sorts, filters, selects, opens the menus,
// and follows Tab and the arrow keys.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1514/table.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes table.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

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
type Reading = Record<string, string>
type Row<Value = Reading> = Partial<Record<Side, Value>>
type Records = Record<string, Record<string, Row>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const order = [...places.map(({ viewport, theme }) => `${viewport.name} ${theme}`), 'desktop', 'phone']

/** Each example, by its heading on shadcn's page, or none for the lead, and its export in RemixCN. */
const examples = {
  'data-table': { lead: [undefined, 'DataTableDemo'], rtl: ['rtl', 'DataTableRtl'] },
  table: {
    lead: [undefined, 'TableDemo'],
    footer: ['footer', 'TableWithFooter'],
    actions: ['actions', 'TableWithActions'],
    rtl: ['rtl', 'TableRtl'],
  },
} as const
type PageName = keyof typeof examples

const geist = readFileSync(
  new URL('../../../../registry/presets/fonts/geist/geist-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const sameFont = `
  @font-face { font-family: Measured; src: url(data:font/woff2;base64,${geist}); font-weight: 100 900 }
  [data-measured], [data-measured] *, [data-slot^="dropdown-menu"], [data-slot^="dropdown-menu"] * { font-family: Measured, sans-serif !important }`

/** Runs in the page: names the parts every side has, wherever its markup keeps them. */
function mark(root: Element) {
  for (let element of root.querySelectorAll('[data-part]')) element.removeAttribute('data-part')
  let name = (element: Element | null | undefined, part: string) => element?.setAttribute('data-part', part)
  let table = root.querySelector('table')!
  let frame: Element = table
  while (frame !== root && getComputedStyle(frame).borderTopWidth === '0px') frame = frame.parentElement!
  if (frame !== root) name(frame, 'frame')
  table.parentElement!.setAttribute('data-scrolls', '')
  let own = [...root.querySelectorAll('button, a')].filter((element) => !element.closest('table, [popover]'))
  let before = own.filter((element) => element.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING)
  let after = own.filter((element) => !before.includes(element))
  let filter = root.querySelector('input:not([type="checkbox"])')
  if (filter) {
    name(filter, 'filter')
    name(filter.parentElement, 'toolbar')
    name(before[0], 'columns')
    name(root.querySelector('th:nth-child(3) button'), 'sort')
    let [previous, next] = after.slice(-2)
    name(previous, 'previous')
    name(next, 'next')
    let footer: Element = next!
    while (!/5/.test(footer.textContent!)) footer = footer.parentElement!
    name(footer, 'footer')
    name(root.querySelector('thead [data-slot="checkbox"]'), 'select all')
    name(root.querySelector('tbody [data-slot="checkbox"]'), 'select row')
  }
  name(root.querySelector('tbody tr:first-child > :last-child button'), 'row actions')
}

/** Runs in the page: the sizes, spacing, text and colors of an example. */
function read(root: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'none' : `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let px = (value: number) => `${Math.round(value * 10) / 10 || 0}px`
  let box = (element: Element) => element.getBoundingClientRect()
  let size = (element: Element) => `${px(box(element).width)} × ${px(box(element).height)}`
  let border = (style: CSSStyleDeclaration) =>
    style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`
  let type = (style: CSSStyleDeclaration) => `${style.fontSize} / ${style.fontWeight}`
  let part = (name: string) => root.querySelector(`[data-part="${name}"]`)
  let rtl = getComputedStyle(root.querySelector('table')!).direction === 'rtl'
  let start = (inner: DOMRect, outer: DOMRect) => (rtl ? outer.right - inner.right : inner.left - outer.left)
  let end = (inner: DOMRect, outer: DOMRect) => (rtl ? inner.left - outer.left : outer.right - inner.right)
  let words = (element: Element) => {
    let range = document.createRange()
    let walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    let texts = []
    while (walk.nextNode()) if (walk.currentNode.textContent!.trim()) texts.push(walk.currentNode)
    range.setStart(texts[0]!, 0)
    range.setEnd(texts.at(-1)!, texts.at(-1)!.textContent!.length)
    return { box: range.getBoundingClientRect(), style: getComputedStyle(texts[0]!.parentElement!) }
  }
  let control = (name: string): Record<string, string> => {
    let element = part(name)
    if (!element) return {}
    let style = getComputedStyle(element)
    return {
      [`${name}: size`]: size(element),
      [`${name}: corners`]: style.borderTopLeftRadius,
      [`${name}: inline padding and gap`]: `${style.paddingInline}, ${style.gap}`,
      [`${name}: text`]: type(style),
      [`${name}: text color`]: rgb(style.color),
      [`${name}: border`]: border(style),
      [`${name}: fill`]: rgb(style.backgroundColor),
      [`${name}: opacity`]: style.opacity,
      [`${name}: shadow`]: /[1-9]\d*px/.test(style.boxShadow) ? style.boxShadow : 'none',
      [`${name}: cursor`]: style.cursor,
    }
  }
  let heads = [...root.querySelectorAll('thead th')]
  let first = [...root.querySelectorAll('tbody tr:first-child > *')]
  let bodyRows = [...root.querySelectorAll('tbody tr')]
  let line = getComputedStyle(root.querySelector('tbody tr')!)
  let total = root.querySelector('tfoot tr')
  let reading: Record<string, string> = {
    'width of the table’s place': px(box(root.querySelector('table')!.parentElement!).width),
    'header row': px(box(root.querySelector('thead tr')!).height),
    'rows, on average': px(bodyRows.reduce((sum, row) => sum + box(row).height, 0) / bodyRows.length),
    'line between rows': `${line.borderBottomWidth} ${rgb(line.borderBottomColor)}`,
    'columns begin at': heads.map((head) => px(start(box(head), box(heads[0]!)))).join(', '),
    'header texts': heads
      .map((head) => (head.querySelector('input') ? '' : (head as HTMLElement).innerText.trim()))
      .join(', '),
    'text color': rgb(getComputedStyle(root.querySelector('tbody tr')!).color),
    'header text': type(words(heads.find((head) => head.textContent!.trim())!).style),
    'weights of the first row': first
      .map((cell) => (cell.textContent!.trim() && !cell.querySelector('button') ? words(cell).style.fontWeight : '-'))
      .join(', '),
    'first column': [...root.querySelectorAll('tbody tr')]
      .map((row) => row.querySelector<HTMLElement>(':scope > :not(:has(input, [role="checkbox"]))')!.innerText)
      .join(', '),
    ...(total
      ? {
          'footer row': `${px(box(total).height)}, ${type(words(total.lastElementChild!).style)}, ${rgb(getComputedStyle(total.parentElement!).backgroundColor)}`,
          total: total.lastElementChild!.textContent!,
        }
      : {}),
    ...control('row actions'),
  }
  if (part('row actions'))
    reading['row actions: from the cell’s start and end'] =
      `${px(start(box(part('row actions')!), box(first.at(-1)!)))}, ${px(end(box(part('row actions')!), box(first.at(-1)!)))}`
  let filter = part('filter') as HTMLInputElement | null
  if (!filter) return reading
  let [toolbar, frame, footer] = ['toolbar', 'frame', 'footer'].map((name) => part(name)!)
  let [previous, next] = [part('previous')!, part('next')!]
  let summary = [...footer!.querySelectorAll('*')].find(
    (element) => /5/.test(element.textContent!) && !element.querySelector('div, p'),
  )!
  let amount = heads[3]!
  let icon = part('sort')!.querySelector('svg')!
  return {
    ...reading,
    placeholder: filter.placeholder,
    ...control('filter'),
    ...control('columns'),
    ...control('sort'),
    'sort: from the cell’s start': px(start(box(part('sort')!), box(heads[2]!))),
    'sort: icon': [...icon.children]
      .map((shape) => shape.getAttribute('d'))
      .sort()
      .join('; '),
    'Amount: text ends past the amounts by': px(end(words(first[3]!).box, words(amount).box)),
    ...Object.fromEntries(
      Object.entries(control('select row')).filter(([key]) => /size|corners|border|fill/.test(key)),
    ),
    'space above the filter': px(box(filter).top - box(toolbar!).top),
    'filter to the frame': px(box(frame!).top - box(filter).bottom),
    'filter to Columns': px(start(box(part('columns')!), box(filter)) - box(filter).width),
    frame: `${px(box(frame!).height)}, corners ${getComputedStyle(frame!).borderTopLeftRadius}, ${border(getComputedStyle(frame!))}`,
    'frame to Previous': px(box(previous).top - box(frame!).bottom),
    'space below Previous': px(box(footer!).bottom - box(previous).bottom),
    footer: [...footer!.querySelectorAll('*')]
      .filter((element) => !element.closest('select') && element.getClientRects().length > 0)
      .flatMap((element) => [...element.childNodes])
      .filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim())
      .map((node) => node.textContent!.trim())
      .join(' '),
    'selection text': `${type(getComputedStyle(summary))}, ${rgb(getComputedStyle(summary).color)}`,
    ...control('previous'),
    ...control('next'),
    'Previous to Next': px(start(box(next), box(previous)) - box(previous).width),
  }
}

const styles: Records = {}
const actions: Records = {}
const media: Records = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const put = (into: Records, at: string, name: string, side: Side, value: Reading) => {
  let row = ((into[at] ??= {})[name] ??= {})
  row[side] = { ...row[side], ...value }
}
const settle = (page: Page) => page.waitForTimeout(100)

async function center(page: Page, target: Locator) {
  let go = () => target.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await go()
  await settle(page)
  await go()
}
async function shoot(page: Page, name: string, side: Side, target: Locator, below = 0) {
  let box = (await target.boundingBox())!
  let clip = { x: Math.max(0, box.x - 8), y: box.y - 8, width: box.width + 16, height: box.height + 16 + below }
  ;(shots[name] ??= {})[side] = await page.screenshot({ clip })
}
const menuOf = (page: Page) => page.locator('[data-slot="dropdown-menu-content"]:visible')

/** Runs in the page: what holds focus, by its part, its label or its text. */
function focusName() {
  let focused = document.activeElement
  if (!focused || focused === document.body) return 'nothing'
  if (focused.closest('thead') && focused.localName === 'button') return `sort ${focused.textContent!.trim()}`
  if (focused.closest('tbody'))
    return focused.closest('[data-slot="checkbox"]') ? 'a row’s checkbox' : 'a row’s actions'
  if (focused.hasAttribute('data-scrolls')) return 'the table’s scroll area'
  if (focused.hasAttribute('data-part')) return focused.getAttribute('data-part')!
  return focused.getAttribute('data-slot') ?? focused.localName
}

/** Presses the edges of a control and just past them, and says which presses count. */
async function pressEdges(page: Page, target: Locator, touch: boolean, worked: () => Promise<boolean>) {
  let box = (await target.boundingBox())!
  let [middle, center] = [box.x + box.width / 2, box.y + box.height / 2]
  let points = {
    top: [middle, box.y + 1.5],
    bottom: [middle, box.y + box.height - 1.5],
    left: [box.x + 1.5, center],
    right: [box.x + box.width - 1.5, center],
    'past the bottom': [middle, box.y + box.height + 2],
  }
  let counted: string[] = []
  for (let [name, [x, y]] of Object.entries(points)) {
    await (touch ? page.touchscreen.tap(x!, y!) : page.mouse.click(x!, y!))
    await settle(page)
    if (await worked()) counted.push(name)
  }
  return counted.join(', ') || 'none'
}

/** Presses Tab and then Arrow Right, and says what took focus and whether the table scrolled. */
async function scrollByKey(page: Page, preview: Locator) {
  let area = preview.locator('[data-scrolls]')
  await area.evaluate((element) => (element.scrollLeft = 0))
  await page.keyboard.press('Tab')
  let here = await page.evaluate(focusName)
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(300)
  let [moved, room] = await area.evaluate((element) => [
    Math.abs(element.scrollLeft),
    element.scrollWidth - element.clientWidth,
  ])
  await area.evaluate((element) => (element.scrollLeft = 0))
  return `focus on ${here}, ${room! < 1 ? 'nothing to scroll' : moved! > 0 ? 'scrolls the table' : 'scrolls nothing'}`
}

/** Uses the data table as a reader does. */
async function use(page: Page, preview: Locator, side: Side, at: string, touch: boolean) {
  let reading: Reading = {}
  let area = preview.locator('[data-scrolls]')
  // What a control does doesn't depend on the theme, so the dark page only gets its pictures.
  let thorough = at.endsWith('light')
  let part = (name: string) => preview.locator(`[data-part="${name}"]`)
  let press = async (target: Locator) => {
    let box = (await target.boundingBox())!
    let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await settle(page)
  }
  let emails = () =>
    preview.evaluate((root) =>
      [...root.querySelectorAll('tbody tr')]
        .map((row) =>
          row.children.length > 1
            ? row.children[2]!.textContent!.split('@')[0]!.toLowerCase()
            : row.textContent!.trim(),
        )
        .join(', '),
    )
  let summary = () =>
    preview.evaluate((root) => /\d+ of \d+ row\(s\) selected\./.exec(root.textContent!)?.[0] ?? 'none')

  // Tab from the filter to the last control, and what the arrow keys do on the way.
  if (thorough) {
    await part('filter').focus()
    let stops: string[] = []
    for (let count = 0; count < 22; count += 1) {
      stops.push(await page.evaluate(focusName))
      await page.keyboard.press('Tab')
      let inside = await preview.evaluate((root) => root.contains(document.activeElement))
      if (!inside) break
    }
    reading['Tab stops'] = stops
      .join(', ')
      .replace(/(a row’s checkbox, a row’s actions(, )?){5}/, 'each row’s checkbox and actions$2')
    await part('columns').focus()
    reading['Tab from Columns, then Arrow Right'] = await scrollByKey(page, preview)
  }

  // Keyboard focus, drawn.
  await part('filter').focus()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Shift+Tab')
  await settle(page)
  let ring = await part('filter').evaluate((element) => {
    let { outlineStyle, outlineWidth, outlineOffset, boxShadow } = getComputedStyle(element)
    let shadow = /(\d+)px(?=\s*(?:,|$))/.exec(boxShadow.replaceAll('0px 0px 0px 0px', ''))?.[0]
    return outlineStyle === 'none' ? `${shadow} ring` : `${outlineWidth} outline, ${outlineOffset} away`
  })
  reading['focus on the filter'] = ring
  await shoot(page, `data-table filter focused ${at}`, side, part('toolbar'))

  if (thorough) {
    await page.keyboard.type('abe')
    await settle(page)
    reading['the filter “abe” leaves'] = `${await emails()}; ${await summary()}`
    await part('filter').fill('nobody')
    await settle(page)
    reading['the filter “nobody” leaves'] = `${await emails()}; ${await summary()}`
    await part('filter').fill('')
    await settle(page)
  }
  // Rows a filter took away came back as new elements.
  await preview.evaluate(mark)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await settle(page)

  if (!thorough) {
    await press(part('sort'))
    await press(part('sort'))
  } else {
    let last = await emails()
    let presses = await pressEdges(page, part('sort'), touch, async () => {
      let now = await emails()
      let changed = now !== last
      last = now
      return changed
    })
    reading['presses that sort'] = presses
    reading['a sorted table begins with'] = (await emails()).split(', ')[0]!
  }
  await preview.evaluate(mark)
  await press(part('select row'))
  reading['a pressed checkbox'] = await summary()
  await page.mouse.move(1, 1)
  await settle(page)
  await shoot(
    page,
    `data-table sorted and selected ${at}`,
    side,
    preview.locator('[data-part="toolbar"]').locator('..'),
  )
  if (thorough) {
    await press(part('select all'))
    reading['a press on the page’s checkbox'] = await summary()
    await press(part('select all'))
    reading['and another'] = await summary()

    reading['presses that open Columns'] = await pressEdges(page, part('columns'), touch, async () => {
      let open = (await menuOf(page).count()) > 0
      if (open) {
        await page.keyboard.press('Escape')
        await menuOf(page).waitFor({ state: 'hidden' })
        await settle(page)
      }
      return open
    })
  }
  for (let [name, target, item] of [
    ['Columns', part('columns'), 'dropdown-menu-checkbox-item'],
    ['Row actions', part('row actions'), 'dropdown-menu-item'],
  ] as const) {
    if (name === 'Row actions') await area.evaluate((element) => (element.scrollLeft = element.scrollWidth))
    await settle(page)
    await press(target)
    await menuOf(page).waitFor()
    await page.waitForTimeout(250)
    let [button, menu] = [(await target.boundingBox())!, (await menuOf(page).boundingBox())!]
    let round = (value: number) => Math.round(value * 10) / 10
    reading[`${name} menu`] =
      `${round(menu.width)}px wide, ${round(menu.y - button.y - button.height)}px below, ends ${round(button.x + button.width - menu.x - menu.width)}px from its button’s end`
    let items = menuOf(page).locator(`[data-slot="${item}"]`)
    reading[`${name} items`] = (await items.allInnerTexts()).map((text) => text.trim().toLowerCase()).join(', ')
    await shoot(
      page,
      `data-table ${name.toLowerCase()} open ${at}`,
      side,
      preview.locator('[data-part="toolbar"]').locator('..'),
    )
    if (name === 'Columns' && thorough) {
      await press(items.first())
      let heads = await preview.evaluate((root) => root.querySelectorAll('thead th').length)
      reading['a pressed column'] =
        `${heads} columns left, menu ${(await menuOf(page).count()) > 0 ? 'open' : 'closed'}`
      await press(items.first())
    }
    await page.keyboard.press('Escape')
    await menuOf(page).waitFor({ state: 'hidden' })
    await settle(page)
    reading[`Escape in ${name}`] = `focus on ${await page.evaluate(focusName)}`
  }
  if (thorough) put(actions, at.split(' ')[0]!, 'data-table lead', side, reading)
}

async function visit(browser: Browser, side: Side, viewport: Viewport, theme: Theme, name: PageName) {
  let at = `${viewport.name} ${theme}`
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: 'reduce',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(8_000)
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/dpl_[A-Za-z0-9]+/)?.[0] ?? 'unknown')
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  await page.addStyleTag({ content: sameFont })
  await page.waitForTimeout(600)
  for (let [id, [heading, component]] of Object.entries(examples[name])) {
    let locate =
      side === 'shadcn'
        ? { selector: '.preview', heading }
        : { selector: `[data-docs-example="${component}"] [data-docs-preview]` }
    if ((await locatePreview(page, locate, `data-example-${id}`, 'table')) !== 'found')
      throw new Error(`${side}: no ${name} ${id}`)
    let preview = page.locator(`[data-example-${id}]`)
    await preview.evaluate((element) => element.setAttribute('data-measured', ''))
    await page.evaluate(() =>
      Promise.all(['400', '500'].map((weight) => document.fonts.load(`${weight} 14px Measured`))),
    )
    await center(page, preview.locator('table'))
    await preview.evaluate(mark)
    await settle(page)
    put(styles, at, `${name} ${id}`, side, await preview.evaluate(read))
    let whole =
      name === 'table' ? preview.locator('table').locator('..') : preview.locator('[data-part="toolbar"]').locator('..')
    await shoot(page, `${name} ${id} ${at}`, side, whole)
    if (name === 'data-table' && id === 'lead') {
      await use(page, preview, side, at, viewport.touch)
      for (let [setting, emulate] of Object.entries({
        'more contrast': { contrast: 'more' },
        'forced colors': { contrast: 'no-preference', forcedColors: 'active' },
      } as const)) {
        await page.emulateMedia(emulate)
        await settle(page)
        let all = await preview.evaluate(read)
        let kept = Object.entries(all).filter(([key]) => /color$|border$|fill$|^frame$|line between/.test(key))
        put(media, `${setting}, ${at}`, 'data-table lead', side, Object.fromEntries(kept))
        if (setting === 'forced colors') await shoot(page, `data-table forced colors ${at}`, side, whole)
      }
      await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'none' })
    }
    if (name === 'table' && id === 'lead' && theme === 'light') {
      // A button right before the table, to press Tab from.
      await preview.evaluate((element) => {
        let button = document.createElement('button')
        element.before(button)
        button.focus({ preventScroll: true })
      })
      let keyed = await scrollByKey(page, preview)
      await preview.evaluate((element) => element.previousElementSibling!.remove())
      put(actions, viewport.name, 'table lead', side, { 'Tab to the table, then Arrow Right': keyed })
    }
    if (name === 'table' && id === 'actions') {
      let button = preview.locator('[data-part="row actions"]')
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      // On a phone the table scrolls to show the whole button.
      await preview.locator('[data-scrolls]').evaluate((element) => (element.scrollLeft = element.scrollWidth))
      await settle(page)
      let opens = 'not pressed'
      if (theme === 'light')
        opens = await pressEdges(page, button, viewport.touch, async () => {
          let open = (await menuOf(page).count()) > 0
          if (open) {
            await page.keyboard.press('Escape')
            await menuOf(page).waitFor({ state: 'hidden' })
            await settle(page)
          }
          return open
        })
      await button.focus()
      await page.keyboard.press('Enter')
      await menuOf(page).waitFor()
      await page.waitForTimeout(250)
      await shoot(page, `table actions open ${at}`, side, whole, 40)
      await page.keyboard.press('Escape')
      await menuOf(page).waitFor({ state: 'hidden' })
      await settle(page)
      if (theme === 'light')
        put(actions, viewport.name, 'table actions', side, {
          'presses that open a row’s menu': opens,
          'Enter, then Escape': `opens it, then focus on ${await page.evaluate(focusName)}`,
        })
    }
  }
  if (side !== 'shadcn' && name === 'data-table') {
    let paged = page.locator('[data-docs-example="DataTableControlled"] [data-slot="data-table"]')
    await paged.evaluate((element) => element.setAttribute('data-measured', ''))
    await center(page, paged)
    let link = paged.locator('[data-page-link="next"]')
    let box = (await link.boundingBox())!
    await (viewport.touch
      ? page.touchscreen.tap(box.x + 2, box.y + box.height / 2)
      : page.mouse.click(box.x + 2, box.y + box.height / 2))
    await settle(page)
    await shoot(page, `data-table with more pages ${at}`, side, paged)
  }
  await context.close()
}

/** Draws the pictures beside each other at one scale, each under its name. */
async function pair(page: Page, row: Row<Buffer>, caption: string) {
  let data = await page.evaluate(
    async ({ sources, caption }) => {
      let images = await Promise.all(
        sources.map(async ({ source }) => {
          let image = new Image()
          image.src = `data:image/png;base64,${source}`
          await image.decode()
          return image
        }),
      )
      let gap = 24
      let canvas = document.createElement('canvas')
      canvas.width = images.reduce((total, { width }) => total + width + gap, gap)
      canvas.height = 84 + Math.max(...images.map(({ height }) => height)) + gap
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(sources[index]!.title, left, 68)
        context.drawImage(image, left, 84)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    {
      sources: sides
        .filter((side) => row[side])
        .map((side) => ({ title: titles[side], source: row[side]!.toString('base64') })),
      caption,
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = (['data-table', 'table'] as const).flatMap((name) =>
  places.flatMap(({ viewport, theme }) => sides.map((side) => () => visit(browser, side, viewport, theme, name))),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const drawn = Object.entries(shots)
await Promise.all(
  Array.from({ length: 4 }, async () => {
    let board = await browser.newPage()
    for (let next = drawn.shift(); next; next = drawn.shift()) {
      let [name, row] = next
      writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), await pair(board, row, name))
    }
  }),
)
await browser.close()

const kinds = ['more contrast', 'forced colors']
const place = (key: string) =>
  kinds.findIndex((kind) => key.startsWith(kind)) * order.length + order.findIndex((at) => key.endsWith(at))
const inOrder = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(
    Object.keys(record)
      .sort((left, right) => place(left) - place(right))
      .map((key) => [key, record[key]!]),
  )
writeFileSync(
  join(out, 'table.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}/docs/components/base/table and /data-table`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      styles: inOrder(styles),
      actions: inOrder(actions),
      media: inOrder(media),
    },
    null,
    1,
  )}\n`,
)

/** Sizes within half a pixel are the same: a table's lines land on half pixels in one of the two. */
const same = (left: string, right: string) => {
  let numbers = (text: string) => (text.match(/-?\d+(\.\d+)?(?=px)/g) ?? []).map(Number)
  let shape = (text: string) => text.replace(/-?\d+(\.\d+)?(?=px)/g, '#')
  let [a, b] = [numbers(left), numbers(right)]
  return shape(left) === shape(right) && a.every((value, index) => Math.abs(value - b[index]!) <= 0.5)
}
type Wanted = (shadcn: string, before: string, after: string) => boolean
/** Each value, with the sizes, themes and examples that read alike on one line. */
function table(records: Records, wanted: Wanted) {
  let joined = new Map<string, Map<string, string[]>>()
  for (let [at, cases] of Object.entries(inOrder(records)))
    for (let [name, row] of Object.entries(cases))
      for (let property of Object.keys({ ...row.shadcn, ...row.after })) {
        let values = sides.map((side) => row[side]?.[property] ?? 'not there')
        if (!wanted(values[0]!, values[1]!, values[2]!)) continue
        let id = `${property} | ${values.join(' | ')}`
        let where = joined.get(id) ?? new Map<string, string[]>()
        joined.set(id, where.set(name, [...(where.get(name) ?? []), at]))
      }
  let all = Object.keys(records).length
  let lines = [...joined].map(([id, where]) => {
    let names = [...where].map(([name, ats]) => (ats.length === all ? name : `${name} (${ats.join(', ')})`))
    return `| ${names.join('; ')} | ${id} |`
  })
  if (lines.length === 0) return ['None.', '']
  return ['| Example | Property | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |', ...lines, '']
}
const section = (title: string, text: string, records: Records) => [
  `## ${title}`,
  '',
  text,
  '',
  '### Changed, and the same as Nova now',
  '',
  ...table(records, (shadcn, before, after) => same(shadcn, after) && !same(before, after)),
  '### Still different from Nova',
  '',
  ...table(records, (shadcn, _before, after) => !same(shadcn, after)),
  '### The same before and after',
  '',
  ...table(records, (shadcn, before, after) => same(shadcn, after) && same(before, after)),
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Table and Data Table beside shadcn's Nova, before and after #1514",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}/docs/components/base/table and /data-table, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Every side has the same Geist. Sizes within half a pixel count as the same. A place without a size and theme read the same in all four.`,
    '',
    ...section('Styles', 'Sizes, spacing, text and colors.', styles),
    ...section('Presses and keys', 'A mouse on the desktop and taps on the phone, at real coordinates.', actions),
    ...section('More contrast and forced colors', 'The Data Table lead again, under each setting.', media),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
