// Compares Calendar on shadcn's docs page, which draws it in Nova, with two
// RemixCN builds, the one before #1503 and the one after it, in headless
// Chromium at 1280×800 and, by touch, at 390×844, in light and dark. Every
// page gets the day shadcn's server rendered as its clock, so all three mark
// the same today. It reads each example's parts at rest, under the pointer,
// with focus and in forced colors, counts the pixels each caption select
// takes, presses days, arrows and selects, walks the Persian calendar over
// its new year and leap day, and pictures the examples. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1503/calendar.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes calendar.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn, before: values.before, after: values.after }
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const scale = 2
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

/** The examples of shadcn's page in its order, with RemixCN's name for each. */
const examples = [
  ['demo', 'CalendarDemo'],
  ['persian', 'CalendarPersian'],
  ['basic', 'CalendarBasic'],
  ['range', 'CalendarRange'],
  ['caption', 'CalendarCaption'],
  ['presets', 'CalendarWithPresets'],
  ['time', 'CalendarWithTime'],
  ['booked', 'CalendarBookedDates'],
  ['custom', 'CalendarCustomDays'],
  ['weeks', 'CalendarWeekNumbers'],
  ['rtl', 'CalendarRtl'],
] as const
type Example = (typeof examples)[number][0]
const sheets: Record<string, Example[]> = {
  first: ['demo', 'persian', 'basic', 'presets'],
  second: ['range', 'booked', 'custom'],
  third: ['time', 'weeks', 'rtl'],
}

const readings: Record<string, Partial<Record<Side, string>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

/** Runs in the page: the example's calendar and its parts, on either site, and how they look now, with colors as sRGB. */
function installReader() {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'none'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100}px`
  let box = (element: Element) => {
    let { width, height } = element.getBoundingClientRect()
    return `${px(width)} × ${px(height)}`
  }
  let opacity = (element: Element | null): number =>
    element ? Number(getComputedStyle(element).opacity) * opacity(element.parentElement) : 1
  let cursor = (element: Element) => {
    let value = getComputedStyle(element).cursor
    return value === 'auto' ? 'default' : value
  }
  let reader = {
    look(element: Element) {
      let style = getComputedStyle(element)
      let border = style.borderTopStyle === 'none' ? 'none' : `${style.borderTopWidth} ${style.borderTopStyle}`
      return {
        size: box(element),
        radius: style.borderRadius,
        text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`,
        color: rgb(style.color),
        fill: rgb(style.backgroundColor),
        opacity: `${Math.round(opacity(element) * 100)}%`,
        cursor: cursor(element),
        padding: style.padding,
        gap: style.gap,
        border,
        outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
        moved:
          style.transform === 'none' && style.translate === 'none' ? 'no' : `${style.transform} ${style.translate}`,
      }
    },
    pixels(element: Element) {
      let { left, right, top, bottom } = element.getBoundingClientRect()
      let taken = 0
      for (let y = Math.floor(top) - 6; y < bottom + 6; y++)
        for (let x = Math.floor(left) - 6; x < right + 6; x++)
          if (document.elementFromPoint(x + 0.5, y + 0.5) === element) taken++
      return `${box(element)}, ${taken} px²`
    },
  }
  Object.assign(window, { reader })
}
interface Look {
  size: string
  radius: string
  text: string
  color: string
  fill: string
  opacity: string
  cursor: string
  padding: string
  gap: string
  border: string
  outline: string
  moved: string
}
type Reader = { look: (element: Element) => Look; pixels: (element: Element) => string }

async function look(part: Locator, ...properties: (keyof Look)[]) {
  let read = await part.evaluate((element) => (window as unknown as { reader: Reader }).reader.look(element))
  return properties.map((property) => `${property} ${read[property]}`).join('; ')
}

/** Waits until every finite transition ended, so no color reads mid-way. */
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

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, day: string, path: string) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(8000)
  await page.clock.setFixedTime(`${day}T12:00:00Z`)
  await page.addInitScript('globalThis.__name = (value) => value')
  let url = new URL(
    side === 'shadcn' ? path.replace('/components/', '/components/base/').replace(/\/$/, '') : path,
    origins[side],
  )
  let response = await page.goto(url.href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (side !== 'shadcn')
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert], [data-docs-preview][inert]'))
  await page.evaluate(() => document.fonts.ready)
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(1500)
  await page.evaluate(installReader)
  return page
}

/** The example's calendar, or `null` where the page has none. */
async function calendarOf(page: Page, side: Side, name: Example) {
  let index = examples.findIndex(([example]) => example === name)
  let found =
    side === 'shadcn'
      ? page.locator('[data-slot="calendar"]').nth(index)
      : page.locator(`[data-docs-example="${examples[index]![1]}"] [data-slot="calendar"]`)
  return (await found.count()) === 1 ? found : null
}

const inMonth = ':not([data-outside])'
const dayCell = (calendar: Locator, date: string) => calendar.locator(`td[data-day="${date}"]${inMonth}`)
const day = (calendar: Locator, date: string) => dayCell(calendar, date).locator('button')
const next = (calendar: Locator) => calendar.locator('.rdp-button_next, [data-slot="calendar-next"]')
const previous = (calendar: Locator) => calendar.locator('.rdp-button_previous, [data-slot="calendar-previous"]')
const caption = (calendar: Locator) =>
  calendar.evaluate((root) => root.querySelector('[role="grid"]')?.getAttribute('aria-label') ?? '')
const picked = (calendar: Locator) =>
  calendar
    .locator(`td[aria-selected="true"]${inMonth}`)
    .evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-day')).join(' '))

async function readSide(browser: Browser, side: Side, viewport: Viewport, theme: Theme, today: string) {
  let page = await openPage(browser, side, viewport, theme, today, '/docs/components/calendar/')
  try {
    let at = `${viewport.name} ${theme}`
    let note = (row: string, value: string) => void ((readings[`${at} · ${row}`] ??= {})[side] = value)
    let away = () => page.mouse.move(viewport.width - 1, viewport.height - 1)
    let year = today.slice(0, 4)

    for (let [name] of examples) {
      let calendar = await calendarOf(page, side, name)
      if (!calendar) {
        note(`${name}: calendar`, 'no such example')
        continue
      }
      await calendar.scrollIntoViewIfNeeded()
      await settle(page)
      note(`${name}: calendar`, await look(calendar, 'size', 'padding'))
      let framed =
        name === 'presets' || name === 'time' ? calendar.locator('xpath=ancestor::*[@data-slot="card"][1]') : calendar
      await framed.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      ;(shots[`${name} ${at}`] ??= {})[side] = await framed.screenshot({ animations: 'disabled' })
    }

    let demo = (await calendarOf(page, side, 'demo'))!
    await demo.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let plain = `${year}-12-09`
    note('demo: weekdays', (await demo.locator('thead th').allTextContents()).join(' '))
    note('demo: weekday', await look(demo.locator('thead th').first(), 'size', 'text', 'color'))
    note(
      'demo: weekday, 14px text on 20px lines around it',
      await demo.evaluate((root) => {
        let [size, height] = [root.style.fontSize, root.style.lineHeight]
        Object.assign(root.style, { fontSize: '14px', lineHeight: 'calc(1.25 / 0.875)' })
        let read = (window as unknown as { reader: Reader }).reader.look(root.querySelector('thead th')!)
        Object.assign(root.style, { fontSize: size, lineHeight: height })
        return `size ${read.size}; text ${read.text}`
      }),
    )
    note('demo: day', await look(day(demo, plain), 'size', 'radius', 'text', 'cursor'))
    note('demo: picked today', await look(day(demo, today), 'radius', 'text', 'color', 'fill'))
    note('demo: cell of picked today', await look(dayCell(demo, today), 'radius', 'fill'))
    note('demo: previous', await look(previous(demo), 'size', 'radius', 'gap', 'cursor'))
    note('demo: next at the last month', await look(next(demo), 'size', 'opacity', 'cursor'))
    note('demo: select', await look(demo.locator('select').first(), 'cursor'))

    let basic = (await calendarOf(page, side, 'basic'))!
    note('basic: today', await look(day(basic, today), 'text', 'color'))
    note('basic: cell of today', await look(dayCell(basic, today), 'radius', 'fill'))

    let range = (await calendarOf(page, side, 'range'))!
    for (let [part, date] of [
      ['start', '01-12'],
      ['middle at the start of a row', '01-18'],
      ['middle', '01-20'],
      ['middle at the end of a row', '01-17'],
      ['end', '02-11'],
    ])
      note(`range: ${part}`, await look(day(range, `${year}-${date}`), 'radius', 'fill'))

    let booked = (await calendarOf(page, side, 'booked'))!
    note('booked: booked day', await look(day(booked, `${year}-01-14`), 'opacity', 'color'))
    let presets = (await calendarOf(page, side, 'presets'))!.locator('xpath=ancestor::*[@data-slot="card"][1]')
    let footerButtons = presets.locator('[data-slot="card-footer"] button')
    let widths = () =>
      footerButtons.evaluateAll((buttons) =>
        buttons.map((button) => Math.round(button.getBoundingClientRect().width)).join(' '),
      )
    note('presets: button widths', await widths())

    // States, on the demo and Basic.
    let states: Buffer[] = []
    let clipOf = async (part: Locator) => {
      let area = (await part.boundingBox())!
      return { x: area.x + area.width / 2 - 60, y: area.y + area.height / 2 - 40, width: 120, height: 80 }
    }
    let state = async (row: string, part: Locator, ...properties: (keyof Look)[]) => {
      await settle(page)
      note(row, await look(part, ...properties))
      states.push(await page.screenshot({ clip: await clipOf(part) }))
    }
    let single = (await calendarOf(page, side, 'booked'))!
    if (!viewport.touch) {
      for (let [row, calendar, part] of [
        ['basic: day, hover', basic, day(basic, plain)],
        ['basic: today, hover', basic, day(basic, today)],
        ['booked: picked day, hover', single, day(single, `${year}-01-06`)],
        ['demo: next at the last month, hover', demo, next(demo)],
      ] as const) {
        await calendar.evaluate((element) => element.scrollIntoView({ block: 'center' }))
        await part.hover()
        await state(row, part, 'fill', 'color')
      }
      await page.mouse.down()
      await settle(page)
      note('demo: next at the last month, pressed', await look(next(demo), 'moved'))
      await page.mouse.up()
      await away()
    }
    await basic.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await page.keyboard.press('Shift')
    await day(basic, plain).focus()
    await state('basic: day, focus', day(basic, plain), 'outline', 'border')
    ;(shots[`states ${at}`] ??= {})[side] = await stack(browser, states, 1)

    note(
      'booked: disabled day that isn’t booked',
      await dayCell(booked, `${year}-01-14`).evaluate((cell) => {
        // shadcn's example lifts the dimming of its booked cells, so take that away to see a disabled day's own.
        cell.classList.remove('opacity-100')
        cell.removeAttribute('data-booked')
        if (cell.classList.length) cell.classList.add('opacity-50')
        return `opacity ${(window as unknown as { reader: Reader }).reader.look(cell.querySelector('button')!).opacity}`
      }),
    )

    // Presses, with the mouse or by touch.
    let press = async (part: Locator, x = 0.5, y = 0.5) => {
      await part.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      let area = (await part.boundingBox())!
      let point = [area.x + area.width * x, area.y + area.height * y] as const
      await (viewport.touch ? page.touchscreen.tap(...point) : page.mouse.click(...point))
      await settle(page)
    }
    let hits = 0
    let edge = 1 / 28
    for (let [index, [x, y]] of [
      [0.5, 0.5],
      [edge, 0.5],
      [1 - edge, 0.5],
      [0.5, edge],
      [0.5, 1 - edge],
    ].entries()) {
      let date = `${year}-12-${String(index + 21)}`
      await press(day(basic, date), x, y)
      if ((await picked(basic)) === date) hits++
    }
    note('basic: presses on a day’s middle and edges', `${hits} of 5 pick it`)
    await day(basic, `${year}-12-25`).focus()
    await page.keyboard.press('Enter')
    await settle(page)
    note('basic: Enter on the picked day', (await picked(basic)) || 'unpicks it')
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await press(next(demo))
    note(
      'demo: a press on next at the last month',
      `${await caption(demo)}, focus ${await next(demo).evaluate((button) => (document.activeElement === button ? 'on the button' : 'elsewhere'))}`,
    )
    await press(previous(demo))
    note('demo: a press on previous', await caption(demo))
    await demo.locator('select').nth(0).selectOption({ index: 2 })
    await demo.locator('select').nth(1).selectOption({ label: '2024' })
    await settle(page)
    note('demo: March and 2024 from the selects', await caption(demo))

    // The Persian example, back over the new year to the leap day and forward again.
    let persian = await calendarOf(page, side, 'persian')
    if (persian) {
      let days = persian.locator(`td[data-day]${inMonth}`)
      // shadcn names a Persian cell by its Persian day, so its button's Gregorian day stands in.
      let gregorian = (cells: Locator) =>
        cells.evaluateAll((all) =>
          all.map((cell) => {
            let [month, date, year] = (cell.querySelector('button')?.getAttribute('data-day') ?? '').split('/')
            return year
              ? [year, month!.padStart(2, '0'), date!.padStart(2, '0')].join('-')
              : cell.getAttribute('data-day')
          }),
        )
      let pickedDay = async () =>
        (await gregorian(persian.locator(`td[aria-selected="true"]${inMonth}`))).join(' ') || 'nothing'
      let walk = [await caption(persian), `${await pickedDay()} picked`]
      for (let step = 0; step < 3; step++) await press(previous(persian))
      walk.push(await caption(persian), `${await days.count()} days`)
      await press(days.last().locator('button'))
      walk.push(`its last day picks ${await pickedDay()}, ${await days.last().locator('button').textContent()}`)
      await press(next(persian))
      walk.push(await caption(persian), `starts ${(await gregorian(days))[0]}`)
      note('persian: walk', walk.join(' → '))
      note('persian: weekdays', (await persian.locator('thead th').allTextContents()).join(' '))
    } else note('persian: walk', 'no such example')

    // One font on all three sites, so a width compares the style and not the font (row 9).
    await page.addStyleTag({ content: '* { font-family: sans-serif !important }' })
    let selects = (await calendarOf(page, side, 'caption'))!.locator('select')
    await selects.first().evaluate((element) => element.scrollIntoView({ block: 'center' }))
    for (let [index, name] of ['month', 'year'].entries())
      note(
        `caption: ${name} select in one font`,
        await selects
          .nth(index)
          .evaluate((element) => (window as unknown as { reader: Reader }).reader.pixels(element)),
      )

    // shadcn's preview on a phone leaves its card 260px, and RemixCN's 300px.
    await presets.evaluate((card: HTMLElement) => void (card.style.width = '260px'))
    note('presets: button widths in one font and a card of 260px', await widths())
    note(
      'weeks: numbers',
      (await (await calendarOf(page, side, 'weeks'))!.locator('tbody th, tbody td:first-child').allTextContents()).join(
        ' ',
      ),
    )

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await settle(page)
    note('range: start in forced colors', await look(day(range, `${year}-01-12`), 'border'))
    note('caption: select in forced colors', await look(selects.first().locator('xpath=parent::*'), 'border'))
  } finally {
    await page.context().close()
  }
}

/** The Date Picker demo with its calendar open, which shows Calendar in a popover. */
async function openPicker(browser: Browser, side: Side, viewport: Viewport, theme: Theme, today: string) {
  let page = await openPage(browser, side, viewport, theme, today, '/docs/components/date-picker/')
  try {
    let trigger = page
      .locator(
        side === 'shadcn' ? 'button[data-empty]:visible' : '[data-docs-example="DatePickerDemo"] button[data-empty]',
      )
      .first()
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await (viewport.touch ? trigger.tap() : trigger.click())
    let calendar = page.locator('[data-slot="popover-content"]:visible [data-slot="calendar"]').first()
    await calendar.waitFor({ timeout: 5000 })
    await settle(page)
    await page.waitForTimeout(250)
    let at = `${viewport.name} ${theme}`
    ;(readings[`${at} · date picker: open calendar`] ??= {})[side] = await look(calendar, 'size', 'padding')
    ;(readings[`${at} · date picker: weekday`] ??= {})[side] = await look(
      calendar.locator('thead th').first(),
      'size',
      'text',
    )
    ;(readings[`${at} · date picker: weekdays`] ??= {})[side] = (
      await calendar.locator('thead th').allTextContents()
    ).join(' ')
    ;(readings[`${at} · date picker: day`] ??= {})[side] = await look(
      day(calendar, `${today.slice(0, 4)}-12-09`),
      'size',
      'radius',
      'cursor',
    )
    ;(readings[`${at} · date picker: previous`] ??= {})[side] = await look(previous(calendar), 'size', 'cursor')
    let area = (await trigger.boundingBox())!
    let width = Math.min(360, viewport.width)
    ;(shots[`picker ${at}`] ??= {})[side] = await page.screenshot({
      clip: {
        x: Math.min(Math.max(0, area.x - 40), viewport.width - width),
        y: Math.min(area.y - 16, viewport.height - 360),
        width,
        height: 360,
      },
    })
  } finally {
    await page.context().close()
  }
}

/** Draws pictures in rows under titles, each column as wide as its widest one, on one canvas. */
async function draw(browser: Browser, rows: (Buffer | undefined)[][], titles: string[], caption: string, type: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ rows, titles, caption, type }) => {
        let images = await Promise.all(
          rows.map((row) =>
            Promise.all(
              row.map(async (source) => {
                if (!source) return null
                let image = new Image()
                image.src = `data:image/png;base64,${source}`
                await image.decode()
                return image
              }),
            ),
          ),
        )
        let gap = titles.length ? 24 : 0
        let head = titles.length ? 84 : 0
        let widths = images[0]!.map((_, column) => Math.max(320, ...images.map((row) => row[column]?.width ?? 0)))
        let heights = images.map((row) => Math.max(...row.map((image) => image?.height ?? 0)))
        let canvas = document.createElement('canvas')
        canvas.width = (titles.length ? gap : 0) + widths.reduce((sum, width) => sum + width + gap, 0)
        canvas.height = head + heights.reduce((sum, height) => sum + height + gap, 0)
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        if (caption) context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let [column, width] of widths.entries()) {
          if (titles[column]) context.fillText(titles[column]!, left, 68)
          let top = head
          for (let [row, height] of heights.entries()) {
            let image = images[row]![column]
            if (image) context.drawImage(image, left, top)
            else context.fillText('No such example', left, top + 32)
            top += height + gap
          }
          left += width + gap
        }
        return canvas.toDataURL(type, 0.8)
      },
      { rows: rows.map((row) => row.map((picture) => picture?.toString('base64'))), titles, caption, type },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const stack = (browser: Browser, pictures: Buffer[], columns: number) =>
  draw(
    browser,
    Array.from({ length: pictures.length / columns }, (_, row) => pictures.slice(row * columns, (row + 1) * columns)),
    [],
    '',
    'image/png',
  )

async function writePicture(browser: Browser, name: string, rows: string[]) {
  let pictures = rows.map((row) => sides.map((side) => shots[row]?.[side]))
  let titles = ['shadcn', 'RemixCN before', 'RemixCN after']
  let data = await draw(browser, pictures, titles, `Calendar, ${name}`, 'image/webp')
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), data)
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// shadcn's page is built once, so its server marks an older today. That day is every page's clock.
let html = await (await fetch(new URL('/docs/components/base/calendar', values.shadcn))).text()
let today = [...html.matchAll(/<td[^>]*>/g)]
  .find(([tag]) => tag.includes('data-today="true"') && !tag.includes('data-outside'))?.[0]
  .match(/data-day="(\d{4}-\d{2}-\d{2})"/)?.[1]
if (!today) throw new Error("shadcn's page marks no today")

const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) => [
      () => readSide(browser, side, viewport, theme, today),
      () => openPicker(browser, side, viewport, theme, today),
    ]),
  ),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(
  viewports.flatMap(({ name: viewport }) =>
    themes.flatMap((theme) => {
      let at = `${viewport} ${theme}`
      return [
        ...Object.entries(sheets).map(([sheet, names]) =>
          writePicture(
            browser,
            `${sheet} examples ${at}`,
            names.map((name) => `${name} ${at}`),
          ),
        ),
        writePicture(browser, `states ${at}`, [`states ${at}`]),
        writePicture(browser, `open picker ${at}`, [`picker ${at}`]),
      ]
    }),
  ),
)
await browser.close()

const build = {
  captured,
  today,
  shadcn: `${values.shadcn}/docs/components/base/calendar, deployment ${[...builds].join(', ')}`,
  before: values['before-ref'],
  after: values['after-ref'],
}
const order = Object.keys(readings).sort((a, b) => {
  let rank = (row: string) =>
    viewports.findIndex(({ name }) => row.startsWith(name)) * 2 + Number(row.includes(' dark '))
  return rank(a) - rank(b)
})
writeFileSync(
  join(out, 'calendar.json'),
  `${JSON.stringify({ ...build, readings: Object.fromEntries(order.map((row) => [row, readings[row]])) }, null, 2)}\n`,
)

const cell = (value: string | undefined) => (value ?? '—').replaceAll('|', '\\|')
const table = (rows: string[]) =>
  [
    '| Part | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...rows.map((row) => `| ${row} | ${sides.map((side) => cell(readings[row]?.[side])).join(' | ')} |`),
  ].join('\n')
const differs = order.filter((row) => readings[row]?.shadcn !== readings[row]?.after)
const same = order.filter((row) => readings[row]?.shadcn === readings[row]?.after)
writeFileSync(
  join(out, 'summary.md'),
  `# Calendar beside shadcn's Nova

Captured ${captured}, with ${today} as every page's today.

- shadcn: ${build.shadcn}
- RemixCN before: ${build.before}
- RemixCN after: ${build.after}

Sizes are CSS pixels, and colors are sRGB. [calendar.json](calendar.json) holds the same readings.

## Same as shadcn now

${table(same)}

## Still different

${table(differs)}

## Pictures

${viewports
  .flatMap(({ name }) =>
    themes.map(
      (theme) =>
        `- ${name} ${theme}: ${[...Object.keys(sheets).map((sheet) => `${sheet} examples`), 'states', 'open picker']
          .map((picture) => `[${picture}](pairs/${`${picture} ${name} ${theme}`.replaceAll(' ', '-')}.webp)`)
          .join(' · ')}`,
    ),
  )
  .join('\n')}
`,
)
console.log(`${same.length} same, ${differs.length} different; ${out}`)
