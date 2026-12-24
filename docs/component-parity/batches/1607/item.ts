// Compares the icons of Item's examples on shadcn's page, in Nova, with two
// RemixCN builds, the one before #1607 and the one after it, in headless
// Chromium at 1280×800 with a mouse and 390×844 with touch, in light and dark:
// each icon's drawing, size, place and color, its tile, what assistive
// technology gets, hover, keyboard focus, presses, forced colors, reduced
// motion, a long label, and pictures. It also counts every element of the
// examples whose box or style the change moved. Each example has one width and
// the pinned Inter on all three pages, so only Item's own look can differ. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1607/item.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes item.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { checkIdentity, createFileCache, openDemo, readIdentity, settle, showTheme } from '../../style-capture.ts'
import { viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ViewportName } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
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
type Row = Partial<Record<Side, string>>
type Table = Record<string, Row>
const titles: Record<Side, string> = { shadcn: 'shadcn, Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const siteOf = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')

const spec = specs.find(({ name }) => name === 'item')!
const styleSpec = styleSpecs.find(({ name }) => name === 'item')!
/** Each example with an icon, and its column on a wide window, as shadcn's classes set it. A phone gives each shadcn's 260px. */
const columns: Record<string, number> = {
  lead: 448,
  variant: 448,
  size: 448,
  icon: 512,
  avatar: 512,
  group: 384,
  link: 448,
  rtl: 448,
  'with-media': 448,
}
const phoneColumn = 260
const examples = spec.examples.filter(({ id }) => id in columns)
const markOf = (id: string) => `data-icons-${id}`
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

const tables = {
  drawings: {} as Table,
  looks: {} as Table,
  places: {} as Table,
  colors: {} as Table,
  semantics: {} as Table,
  states: {} as Table,
  presses: {} as Table,
  modes: {} as Table,
  labels: {} as Table,
}
const boxes: Record<string, Partial<Record<Side, string[]>>> = {}
const shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
const builds = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

/** Names an element whose box or style the change moved, with the properties that differ. */
function compare(before: string, after: string) {
  let [old, now] = [before, after].map((one) => JSON.parse(one) as Record<string, string | number>)
  let differ = Object.keys(now!).filter((name) => old![name] !== now![name])
  if (!differ.length) return []
  return [`${now!.element}: ${differ.map((name) => `${name} ${old![name]} to ${now![name]}`).join(', ')}`]
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const cache = createFileCache()

async function openPage(side: Side, viewport: ViewportName, media: { forced?: boolean; reduced?: boolean } = {}) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    deviceScaleFactor: 2,
    forcedColors: media.forced ? 'active' : 'none',
    reducedMotion: media.reduced ? 'reduce' : 'no-preference',
    hasTouch: viewport === 'mobile',
    bypassCSP: true,
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  context.setDefaultTimeout(20_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let path = side === 'shadcn' ? styleSpec.shadcnPath : styleSpec.remixcnPath
  let { page, html } = await openDemo(context, siteOf(side), new URL(path, origins[side]).href, styleSpec)
  let identity = await readIdentity(page, siteOf(side), html, styleSpec)
  checkIdentity(identity, styleSpec, siteOf(side), identity.theme, viewportSizes[viewport].width)
  if (side === 'shadcn') builds.add(`${identity.build}, style ${identity.style}`)
  if (side !== 'shadcn')
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'), null, { timeout: 60_000 })
  await page.addStyleTag({
    content: `@font-face { font-family: Measured; src: url(data:font/woff2;base64,${inter}); font-weight: 100 900 }
      [data-measured], [data-measured] *, [role="menu"] * { font-family: Measured, sans-serif !important }`,
  })
  await page.evaluate(() => document.fonts.load('500 14px Measured'))
  for (let example of examples) {
    let locate = example[siteOf(side)]
    if (!locate) continue
    let found = await locatePreview(page, locate, markOf(example.id), '[data-slot="item"]')
    if (found !== 'found') throw new Error(`${side} shows no ${example.id}`)
    await page.evaluate(
      ({ mark, width }) => {
        let preview = document.querySelector(`[${mark}]`)!
        preview.setAttribute('data-measured', '')
        let items = [...preview.querySelectorAll('[data-slot="item"]')]
        let column = items[0]!.parentElement!
        while (!items.every((item) => column.contains(item))) column = column.parentElement!
        column.style.cssText += `; width: ${width}px; max-width: none; flex: none`
        column.setAttribute(`${mark}-column`, '')
      },
      { mark: markOf(example.id), width: viewport === 'mobile' ? phoneColumn : columns[example.id]! },
    )
  }
  let dropdown = spec.examples.find(({ id }) => id === 'dropdown')!
  await locatePreview(page, dropdown[siteOf(side)]!, markOf('dropdown'), '*')
  await page.evaluate(
    (mark) => document.querySelector(`[${mark}]`)!.setAttribute('data-measured', ''),
    markOf('dropdown'),
  )
  await settle(page)
  return page
}

const columnOf = (page: Page, id: string) => page.locator(`[${markOf(id)}-column]`)
const center = (locator: Locator) =>
  locator.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
async function rest(page: Page) {
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(2, 2)
  await settle(page)
}

/** Reads every visible icon of an example: its shapes, box, colors, tile and name. */
function readIcons(column: Locator) {
  return column.evaluate((column) => {
    let round = (value: number) => Math.round(value * 100) / 100
    let seen: Record<string, number> = {}
    return [...column.querySelectorAll('svg')]
      .filter((svg) => svg.checkVisibility())
      .map((svg) => {
        let item = svg.closest('[data-slot="item"]')!
        let holder = svg.closest('button, [data-slot="item-media"], [data-slot="item-actions"]')!
        let kind = holder.matches('button') ? 'button' : holder.getAttribute('data-slot')!.replace('item-', '')
        seen[kind] = (seen[kind] ?? 0) + 1
        let [box, row, tile] = [svg, item, holder].map((element) => element.getBoundingClientRect())
        let [style, around] = [getComputedStyle(svg), getComputedStyle(holder)]
        let color = (value: string) => window.__parity.normalize(value)
        let geometry = ['d', 'points', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'rx']
        return {
          name: `${kind} ${seen[kind]}`,
          drawing: [...svg.querySelectorAll('*')]
            .map((shape) =>
              [
                shape.tagName,
                ...geometry.filter((name) => shape.hasAttribute(name)).map((name) => shape.getAttribute(name)),
              ].join(' '),
            )
            .join(' | '),
          look: [
            `${round(box!.width)}×${round(box!.height)}px`,
            `line ${style.strokeWidth} ${style.strokeLinecap} ${style.strokeLinejoin}`,
            `fill ${style.fill}`,
            new DOMMatrix(style.transform).a === -1 ? 'mirrored' : 'as drawn',
            `around it ${round(tile!.width)}×${round(tile!.height)}px, border ${around.borderTopWidth}, ${parseFloat(around.borderTopLeftRadius) > 999 ? 'round' : `corners ${around.borderTopLeftRadius}`}`,
          ].join('; '),
          place: `${round(box!.left - row!.left)}px from the left, ${round(box!.top - row!.top)}px from the top`,
          color: `line ${color(style.stroke)}, around it ${color(around.backgroundColor)}`,
          semantics: [
            svg.getAttribute('aria-hidden') === 'true' ? 'hidden' : 'exposed',
            `the control's name ${JSON.stringify(
              (svg.closest('a, button')?.getAttribute('aria-label') ?? svg.closest('a, button')?.textContent ?? 'none')
                .trim()
                .replace(/\s+/g, ' '),
            )}`,
          ].join(', '),
        }
      })
  })
}

/** Every element of an example but an icon's own shapes, with its box and all its computed styles. */
function readBoxes(column: Locator) {
  return column.evaluate((column) => {
    let origin = column.getBoundingClientRect()
    return [column, ...column.querySelectorAll('*')]
      .filter((element) => !element.parentElement?.closest('svg'))
      .map((element) => {
        let box = element.getBoundingClientRect()
        let style = getComputedStyle(element)
        let holder = element.closest('[data-slot]')?.getAttribute('data-slot')
        return JSON.stringify({
          element: `${element.tagName.toLowerCase()} in ${holder}`,
          left: box.left - origin.left,
          top: box.top - origin.top,
          ...Object.fromEntries([...style].map((name) => [name, style.getPropertyValue(name)])),
        })
      })
  })
}

async function picture(page: Page, ...shown: Locator[]) {
  let found = await Promise.all(shown.map((one) => one.boundingBox()))
  let [left, top] = [Math.min(...found.map((box) => box!.x)), Math.min(...found.map((box) => box!.y))]
  let right = Math.max(...found.map((box) => box!.x + box!.width))
  let bottom = Math.max(...found.map((box) => box!.y + box!.height))
  let x = Math.max(0, left - 8)
  return page.screenshot({ clip: { x, y: top - 8, width: right + 8 - x, height: bottom - top + 16 } })
}

/** The controls that hold an icon, by where they stand. */
const controls = [
  { name: "Lead preview's link", id: 'lead', selector: 'a' },
  { name: "Avatar's plus button", id: 'avatar', selector: 'button:has(svg)' },
  { name: "Group's first plus button", id: 'group', selector: 'button >> nth=0' },
  { name: "Link's first row", id: 'link', selector: 'a >> nth=0' },
  { name: "Link's outlined row", id: 'link', selector: 'a >> nth=1' },
  { name: "RTL's link", id: 'rtl', selector: 'a' },
]

const readState = (control: Locator) =>
  control.evaluate((element) => {
    let style = getComputedStyle(element)
    let icon = [...element.querySelectorAll('svg')].map((svg) =>
      window.__parity.normalize(getComputedStyle(svg).stroke),
    )
    let [border, fill, outline] = [style.borderTopColor, style.backgroundColor, style.outlineColor].map((value) =>
      window.__parity.normalize(value),
    )
    return [
      `icon ${[...new Set(icon)].join(' and ')}`,
      `fill ${fill}`,
      `border ${style.borderTopWidth} ${border}`,
      `outline ${style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${outline}`}`,
    ].join('; ')
  })

async function focusByKeyboard(page: Page, control: Locator) {
  await page.keyboard.press('Shift')
  await control.evaluate((element) => (element as HTMLElement).focus({ preventScroll: true }))
  await settle(page)
}

/** Counts the clicks a control gets on the icon, at its four edges, and from Enter and Space. */
async function press(page: Page, control: Locator, touch: boolean) {
  await control.evaluate((element) => {
    let holder = element as HTMLElement
    holder.dataset.clicks = '0'
    holder.addEventListener(
      'click',
      (event) => {
        event.preventDefault()
        event.stopPropagation()
        holder.dataset.clicks = String(Number(holder.dataset.clicks) + 1)
      },
      { capture: true },
    )
    // Space scrolls the page on a link, and the next press would land while it moves.
    if (holder.matches('a')) holder.addEventListener('keydown', (event) => event.key === ' ' && event.preventDefault())
  })
  let clicks = () =>
    control.evaluate((element) => {
      let count = (element as HTMLElement).dataset.clicks!
      ;(element as HTMLElement).dataset.clicks = '0'
      return count
    })
  let at = async (x: number, y: number) => (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let icon = (await control.locator('svg').last().boundingBox())!
  await at(icon.x + icon.width / 2, icon.y + icon.height / 2)
  let onIcon = await clicks()
  let box = (await control.boundingBox())!
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  await at(Math.ceil(box.x) + 1, middleY)
  await at(Math.floor(box.x + box.width) - 2, middleY)
  await at(middleX, Math.ceil(box.y) + 1)
  await at(middleX, Math.floor(box.y + box.height) - 2)
  let edges = await clicks()
  let keys: string[] = []
  for (let key of ['Enter', 'Space']) {
    await control.focus()
    await page.keyboard.press(key)
    keys.push(await clicks())
  }
  let size = `${Math.round(box.width * 100) / 100}×${Math.round(box.height * 100) / 100}px`
  return `${size}; on the icon ${onIcon} of 1; at the edges ${edges} of 4; Enter ${keys[0]}; Space ${keys[1]}`
}

async function readSide(side: Side, viewport: ViewportName) {
  let page = await openPage(side, viewport)
  let touch = viewport === 'mobile'
  for (let theme of themeNames) {
    await showTheme(page, theme)
    let key = `${viewport} ${theme}`
    let still: Record<string, Buffer> = ((shots[`at rest ${key}`] ??= {})[side] = {})
    for (let example of examples) {
      if (!example[siteOf(side)]) continue
      let column = columnOf(page, example.id)
      await center(column)
      await rest(page)
      for (let icon of await readIcons(column)) {
        put(tables.looks, `${example.title}, ${icon.name} (${key})`, side, icon.look)
        put(tables.places, `${example.title}, ${icon.name} (${key})`, side, icon.place)
        put(tables.colors, `${example.title}, ${icon.name} (${key})`, side, icon.color)
        put(tables.drawings, `${example.title}, ${icon.name}`, side, icon.drawing)
        put(tables.semantics, `${example.title}, ${icon.name}`, side, icon.semantics)
      }
      if (side !== 'shadcn') (boxes[`${example.title}, ${key}`] ??= {})[side] = await readBoxes(column)
      still[example.title] = await picture(page, column)
    }
    let states: Record<string, Buffer> = ((shots[`states ${key}`] ??= {})[side] = {})
    for (let { name, id, selector } of controls) {
      let control = columnOf(page, id).locator(selector)
      await center(control)
      await rest(page)
      if (!touch) {
        await control.hover()
        await settle(page)
        put(tables.states, `${name}, hovered (${key})`, side, await readState(control))
        states[`${name}, hovered`] = await picture(page, control)
        await rest(page)
      }
      await focusByKeyboard(page, control)
      put(tables.states, `${name}, focused (${key})`, side, await readState(control))
      states[`${name}, focused`] = await picture(page, control)
    }
    let trigger = page.locator(`[${markOf('dropdown')}] [aria-haspopup="menu"]`)
    let menu = page.locator('[role="menu"]').filter({ visible: true })
    await center(trigger)
    await rest(page)
    if (touch) await trigger.tap()
    else await trigger.click()
    await menu.waitFor()
    await page.mouse.move(2, 2)
    await settle(page)
    states['Dropdown, open'] = await picture(page, trigger, menu)
    let people = await menu.getByRole('menuitem').count()
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    let returned = await trigger.evaluate((element) => element === document.activeElement)
    put(
      tables.presses,
      `Dropdown's Select (${key})`,
      side,
      `opens ${people} people; Escape closes it, focus ${returned ? 'back on Select' : 'elsewhere'}`,
    )
  }
  for (let { name, id, selector } of controls) {
    let control = columnOf(page, id).locator(selector)
    await center(control)
    await rest(page)
    put(tables.presses, `${name} (${viewport})`, side, await press(page, control, touch))
  }
  let link = columnOf(page, 'lead').locator('a')
  await link
    .locator('[data-slot="item-title"]')
    .evaluate((title) => (title.textContent = 'Your profile has been verified by the billing team of Acme Labs today.'))
  await center(link)
  await rest(page)
  let label = await link.evaluate((link) => {
    let [box, first, last] = [link, ...link.querySelectorAll('svg')].map((one) => one.getBoundingClientRect())
    let title = link.querySelector('[data-slot="item-title"]')!
    let lines = Math.round(title.getBoundingClientRect().height / parseFloat(getComputedStyle(title).lineHeight))
    return `row ${Math.round(box!.width)}×${Math.round(box!.height * 100) / 100}px, ${lines} lines, ${title.scrollHeight > title.clientHeight + 1 ? 'text cut off' : 'whole text'}; icons ${first!.width}px and ${last!.width}px`
  })
  put(tables.labels, viewport, side, label)
  await page.context().close()
}

async function readModes(side: Side, viewport: ViewportName) {
  let forced = await openPage(side, viewport, { forced: true })
  for (let theme of themeNames) {
    await showTheme(forced, theme)
    let pictures: Record<string, Buffer> = ((shots[`forced colors ${viewport} ${theme}`] ??= {})[side] = {})
    for (let example of examples) {
      if (!example[siteOf(side)]) continue
      let column = columnOf(forced, example.id)
      await center(column)
      await rest(forced)
      let read = await column.evaluate((column) => {
        let probe = document.createElement('span')
        column.append(probe)
        let named = ['CanvasText', 'LinkText', 'ButtonText'].map((name) => {
          probe.style.color = name
          return [name, getComputedStyle(probe).color] as const
        })
        probe.remove()
        return [...column.querySelectorAll('svg')]
          .filter((svg) => svg.checkVisibility())
          .map((svg) => {
            let stroke = getComputedStyle(svg).stroke
            return named.find(([, color]) => color === stroke)?.[0] ?? stroke
          })
          .join(', ')
      })
      put(tables.modes, `Forced colors, ${example.title} (${viewport} ${theme})`, side, read)
      pictures[example.title] = await picture(forced, column)
    }
  }
  await forced.context().close()
  if (viewport === 'mobile') return
  let reduced = await openPage(side, viewport, { reduced: true })
  for (let { name, id, selector } of controls) {
    let read = await columnOf(reduced, id)
      .locator(selector)
      .evaluate((element) => {
        let icons = [...element.querySelectorAll('svg')]
        let moves = icons.filter(
          (icon) => icon.getAnimations().length || getComputedStyle(icon).animationName !== 'none',
        )
        return `row's color change ${getComputedStyle(element).transitionDuration.split(',')[0]}; ${moves.length} moving icons`
      })
    put(tables.modes, `Reduced motion, ${name}`, side, read)
  }
  await reduced.context().close()
}

const jobs = sides.flatMap((side) =>
  viewportNames.flatMap((viewport) => [() => readSide(side, viewport), () => readModes(side, viewport)]),
)
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)

const board = await browser.newPage()
/** Draws a table of pictures at one scale: a row per name, a column per side. */
async function draw(
  caption: string,
  dark: boolean,
  rows: { name: string; cells: (string | undefined)[] }[],
  scale: number,
) {
  let data = await board.evaluate(
    async ({ caption, dark, rows, scale, heads }) => {
      let load = async (source?: string) => {
        if (!source) return undefined
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, cells }) => ({ name, images: await Promise.all(cells.map(load)) })),
      )
      let [gap, label] = [24, 300]
      let widths = heads.map((_, column) =>
        Math.max(200, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 84 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#0a0a0a' : '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
      context.font = '600 22px sans-serif'
      context.fillText(caption, 8, 30)
      context.font = '20px sans-serif'
      let left = label
      for (let [column, head] of heads.entries()) {
        context.fillText(head, left, 66)
        left += widths[column]! + gap
      }
      let top = 84
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 8, top + 28, label - 16)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          else context.fillText('Not on this page', left, top + 28)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    { caption, dark, rows, scale, heads: sides.map((side) => titles[side]) },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const sorted = Object.fromEntries(
  Object.entries(tables).map(([name, table]) => [
    name,
    Object.fromEntries(
      Object.entries(table).sort(([one], [other]) => one.localeCompare(other, 'en', { numeric: true })),
    ),
  ]),
) as typeof tables

for (let [name, row] of Object.entries(shots)) {
  let rows = Object.keys(row.after!).map((title) => ({
    name: title,
    cells: sides.map((side) => {
      let shot = row[side]?.[title]
      return shot && `data:image/png;base64,${shot.toString('base64')}`
    }),
  }))
  let file = `${name.replaceAll(' ', '-')}.webp`
  writeFileSync(join(out, 'pairs', file), await draw(`Item's examples, ${name}`, name.endsWith('dark'), rows, 1))
}

/** Each symbol once, eight times its 16px, from the shapes each page draws. */
const symbols = {
  BadgeCheck: 'Lead preview, media 1',
  Inbox: 'Variant, media 1',
  ShieldAlert: 'Icon, media 1',
  Plus: 'Avatar, button 1',
  ExternalLink: 'Link, actions 2',
  'Bell, RemixCN only': 'With media, media 1',
}
const large = (drawing: string | undefined, color: string) => {
  if (!drawing) return undefined
  let shapes = drawing
    .split(' | ')
    .map((shape) =>
      shape.replace(/^(\S+) (.*)$/, (_, tag, value) => `<${tag} ${tag === 'path' ? 'd' : 'points'}="${value}"/>`),
    )
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes.join('')}</svg>`,
  )}`
}
for (let theme of themeNames) {
  let rows = Object.entries(symbols).map(([name, place]) => ({
    name,
    cells: sides.map((side) => large(tables.drawings[place]?.[side], theme === 'dark' ? '#fafafa' : '#0a0a0a')),
  }))
  writeFileSync(
    join(out, 'pairs', `icons-${theme}.webp`),
    await draw(`Item's icons, large, ${theme}`, theme === 'dark', rows, 1),
  )
}
await browser.close()

const moved = Object.fromEntries(
  Object.entries(boxes).map(([name, { before = [], after = [] }]) => {
    if (before.length !== after.length) throw new Error(`${name} has another number of elements`)
    return [name, { elements: after.length, changed: after.flatMap((one, index) => compare(before[index]!, one)) }]
  }),
)
const refs = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
const reference = `${origins.shadcn}${styleSpec.shadcnPath}`
writeFileSync(
  join(out, 'item.json'),
  `${JSON.stringify({ captured, reference, builds: refs, ...sorted, moved }, null, 1)}\n`,
)

const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
/** Joins the windows and themes in which a row reads the same. */
function fold(table: Table) {
  let folded = new Map<string, string[]>()
  for (let [name, row] of Object.entries(table)) {
    let [, title, place] = /^(.*?)(?: \(([^)]+)\))?$/.exec(name)!
    let key = JSON.stringify([title, ...sides.map((side) => row[side] ?? 'not there')])
    folded.set(key, [...(folded.get(key) ?? []), ...(place ? [place] : [])])
  }
  return [...folded].map(([key, places]) => {
    let [title, ...cells] = JSON.parse(key) as string[]
    let all = Object.keys(table).filter((name) => name.startsWith(`${title} (`)).length
    let where = places.length === all ? '' : ` (${places.join(', ')})`
    return line(`${title}${where}`, ...cells)
  })
}
function section(title: string, note: string, table: Table) {
  let header = ['Where', ...sides.map((side) => titles[side])]
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...fold(table), '']
}
const same: Table = Object.fromEntries(
  Object.entries(sorted.drawings).map(([name, row]) => {
    let own = (side: Side) => (!row.shadcn ? 'No reference' : row[side] === row.shadcn ? "shadcn's" : 'Another drawing')
    return [name, { shadcn: row.shadcn ? 'Its own' : 'not there', before: own('before'), after: own('after') }]
  }),
)
const counts = Object.values(moved)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The icons of Item's examples beside shadcn's Nova, before and after #1607",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${refs.shadcn.join(' and ')}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    `Each example has one width on all three pages, shadcn's own on a wide window and ${phoneColumn}px on the phone, and the same Inter. A row names a window and theme only where they differ.`,
    '',
    ...section(
      "The icons' drawings",
      "Whether each icon's shapes equal the ones shadcn's page draws. `item.json` has the shapes.",
      same,
    ),
    ...section('Size, line and tile', 'The tile or button around the icon comes last.', sorted.looks),
    ...section('Place', "From the outer edge of the icon's row.", sorted.places),
    ...section('Color', "The icon's line, and the fill of the tile or button around it.", sorted.colors),
    '## What else moved',
    '',
    `Of ${counts.reduce((sum, { elements }) => sum + elements, 0)} elements in the ${examples.length} examples, at both windows in both themes and apart from the shapes inside an icon, only these have another box or computed style after the change:`,
    '',
    ...Object.entries(moved).flatMap(([name, { changed }]) => changed.map((one) => `- ${name}: ${one}`)),
    '',
    ...section(
      'What assistive technology gets',
      'The icon itself, then the name of the link or button around it.',
      sorted.semantics,
    ),
    ...section('Hover and keyboard focus', 'The controls that hold an icon.', sorted.states),
    ...section(
      'Presses',
      'Real clicks at 1280×800 and taps at 390×844, on the icon and one pixel inside each edge, then the keys.',
      sorted.presses,
    ),
    ...section('Forced colors and reduced motion', "Forced colors list each icon's line color in order.", sorted.modes),
    ...section('A long label', 'The verified row of the lead preview with a longer title.', sorted.labels),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
