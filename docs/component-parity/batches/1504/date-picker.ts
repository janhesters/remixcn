// Compares Date Picker on shadcn's docs page, which draws it in Nova, with two
// RemixCN builds, the one before #1504 and the one after it, in headless
// Chromium at 1280×800 and, by touch, at 390×844, in light and dark. Every
// page gets the day shadcn's server rendered as its clock, so all three count
// from the same today. It reads each example at rest, under the pointer and
// with its calendar open, sweeps the pixels a text field takes, types the same
// texts into each field, picks days, and pictures the examples. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1504/date-picker.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes date-picker.json, summary.md and pairs/ into the folder --out names.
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
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

/** The examples of shadcn's page in its order, with RemixCN's name for each. */
const examples = [
  ['demo', 'DatePickerDemo'],
  ['basic', 'DatePickerBasic'],
  ['range', 'DatePickerRange'],
  ['date of birth', 'DatePickerDateOfBirth'],
  ['input', 'DatePickerInput'],
  ['time', 'DatePickerTime'],
  ['natural language', 'DatePickerNaturalLanguage'],
  ['rtl', 'DatePickerRtl'],
] as const
type Example = (typeof examples)[number][0]
const typedExamples: Example[] = ['input', 'natural language']

/** What each field is given. The comparison says which day each site reads. */
const typedTexts: Partial<Record<Example, string[]>> = {
  input: [
    'June 1, 2026',
    '1 June 2026',
    'Jun 1, 2026',
    '2026-06-01',
    '03/04/2026',
    'June 1',
    'February 30, 2026',
    '2026-02-30',
    'soon',
  ],
  'natural language': [
    'today',
    'tomorrow',
    'yesterday',
    'in 2 days',
    'in two days',
    '2 days ago',
    'next week',
    'last week',
    'in 3 weeks',
    'June 1, 2026',
    '2026-06-01',
    '03/04/2026',
    'June 1',
    'February 30, 2026',
    'next friday',
    'next month',
    'soon',
  ],
}

const readings: Record<string, Partial<Record<Side, string>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

/** Runs in the page: how an element looks now, with colors as sRGB, and where it takes a press. */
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
  let reader = {
    look(element: Element) {
      let style = getComputedStyle(element)
      let { width, height } = element.getBoundingClientRect()
      return {
        size: `${px(width)} × ${px(height)}`,
        radius: style.borderRadius,
        text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`,
        color: rgb(style.color),
        fill: rgb(style.backgroundColor),
        cursor: style.cursor === 'auto' ? 'default' : style.cursor,
        padding: style.padding,
        gap: style.gap,
        border:
          style.borderTopStyle === 'none' || style.borderTopWidth === '0px'
            ? 'none'
            : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`,
        outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
      }
    },
    /** The width and height that take a press for the element, through its middle, in steps of a fifth of a pixel. */
    target(element: Element) {
      let { left, right, top, bottom } = element.getBoundingClientRect()
      let step = 0.2
      let across = 0
      let down = 0
      for (let x = left - 8; x < right + 8; x += step)
        if (document.elementFromPoint(x, (top + bottom) / 2) === element) across++
      for (let y = top - 8; y < bottom + 8; y += step)
        if (document.elementFromPoint((left + right) / 2, y) === element) down++
      return `${px(Math.round(across * step * 10) / 10)} × ${px(Math.round(down * step * 10) / 10)}`
    },
  }
  Object.assign(window, { reader })
}
type Look = Record<
  'size' | 'radius' | 'text' | 'color' | 'fill' | 'cursor' | 'padding' | 'gap' | 'border' | 'outline',
  string
>
type Reader = { look: (element: Element) => Look; target: (element: Element) => string }

async function look(part: Locator, ...properties: (keyof Look)[]) {
  let read = await part.evaluate((element) => (window as unknown as { reader: Reader }).reader.look(element))
  return properties.map((property) => `${property} ${read[property]}`).join('; ')
}
const target = (part: Locator) =>
  part.evaluate((element) => (window as unknown as { reader: Reader }).reader.target(element))

/** Waits until every finite transition ended, so nothing reads mid-way. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    let frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frames()
    let running = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
    await frames()
  })

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, today: string) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(8000)
  await page.clock.setFixedTime(`${today}T12:00:00Z`)
  await page.addInitScript('globalThis.__name = (value) => value')
  let path = side === 'shadcn' ? '/docs/components/base/date-picker' : '/docs/components/date-picker/'
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  else
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert], [data-docs-preview][inert]'))
  await page.evaluate(() => document.fonts.ready)
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(1500)
  await page.evaluate(installReader)
  return page
}

async function readSide(browser: Browser, side: Side, viewport: Viewport, theme: Theme, today: string) {
  let page = await openPage(browser, side, viewport, theme, today)
  try {
    let at = `${viewport.name} ${theme}`
    let note = (row: string, value: string) => void ((readings[`${at} · ${row}`] ??= {})[side] = value)
    let press = async (part: Locator) => {
      let area = (await part.boundingBox())!
      let point = [area.x + area.width / 2, area.y + area.height / 2] as const
      await (viewport.touch ? page.touchscreen.tap(...point) : page.mouse.click(...point))
      await settle(page)
    }
    let popup = page.locator('[data-slot="popover-content"]:visible')
    let picked = () =>
      popup
        .locator('td[aria-selected="true"]:not([data-outside])')
        .evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-day')).join(' '))
    /** What has focus, in words that hold on every site. */
    let focus = () =>
      page.evaluate(() => {
        let element = document.activeElement
        let day = element?.closest('td')?.getAttribute('data-day')
        if (day) return `the day ${day}`
        if (element instanceof HTMLInputElement) return 'the text field'
        if (element?.getAttribute('aria-haspopup')) return 'the button that opens the calendar'
        return element?.getAttribute('aria-label') ?? element?.tagName.toLowerCase() ?? 'nothing'
      })
    let away = () => page.mouse.move(viewport.width - 1, viewport.height - 1)
    let picture = async (name: string, area: Locator, height: number) => {
      let box = (await area.boundingBox())!
      let width = Math.min(380, viewport.width)
      let x = Math.min(Math.max(0, box.x + box.width / 2 - width / 2), viewport.width - width)
      let y = Math.min(Math.max(0, box.y - 16), viewport.height - height)
      ;(shots[`${name} ${at}`] ??= {})[side] = await page.screenshot({ clip: { x, y, width, height } })
    }

    for (let [index, [name, remixName]] of examples.entries()) {
      let example =
        side === 'shadcn'
          ? page.locator('[data-slot="preview"]').nth(index)
          : page.locator(`[data-docs-example="${remixName}"]`)
      if ((await example.count()) === 0) {
        note(`${name}: example`, 'missing')
        continue
      }
      note(`${name}: example`, 'shown')
      let trigger = example.locator('button[aria-haspopup="dialog"]:visible')
      let typed = typedExamples.includes(name)
      let field = example.locator('input:visible').first()
      let group = example.locator('[data-slot="input-group"]').first()
      let line =
        side === 'shadcn'
          ? example.getByText('Your post will be published on')
          : example.locator('[data-slot="field-description"]')
      let part = typed ? group : trigger
      let top = async () => {
        await part.evaluate((element) => {
          let y = element.getBoundingClientRect().top + scrollY
          scrollTo({ top: y - 160, behavior: 'instant' })
        })
        await settle(page)
      }
      await away()
      await top()

      // The time stands beside the day, so its group is the example; every other one is a field, or a button alone.
      let slot = name === 'time' ? 'field-group' : 'field'
      let resting = part.locator(`xpath=ancestor-or-self::*[@data-slot="${slot}"][1]`)
      let whole = (await resting.count()) ? resting : part
      await picture(`${name} at rest`, whole, name === 'natural language' ? 140 : 90)
      if (typed) {
        note(`${name}: group`, await look(group, 'size', 'radius', 'fill', 'border'))
        note(`${name}: text`, await look(field, 'text', 'color', 'padding', 'cursor'))
        note(`${name}: value`, `${await field.inputValue()}; placeholder ${await field.getAttribute('placeholder')}`)
        note(`${name}: pixels that take a press for the text`, await target(field))
        note(`${name}: pixels that take a press for the calendar button`, await target(trigger))
        note(`${name}: calendar button`, await look(trigger, 'size', 'radius', 'color', 'cursor'))
        let named = await trigger.evaluate((button) => button.getAttribute('aria-label') ?? button.textContent?.trim())
        note(`${name}: calendar button's name`, named ?? '')
        if (name === 'natural language') {
          note(`${name}: line below`, `${await line.innerText()}; ${await look(line, 'text', 'color', 'padding')}`)
        }
      } else {
        note(`${name}: trigger`, await look(trigger, 'size', 'radius', 'padding', 'border'))
        note(`${name}: trigger's text`, await look(trigger, 'text', 'color', 'fill', 'cursor'))
        note(`${name}: trigger's words`, (await trigger.innerText()).trim())
      }
      if (!viewport.touch) {
        await trigger.hover()
        await settle(page)
        note(`${name}: calendar button, hover`, await look(trigger, 'fill', 'color'))
        await away()
      }

      // The calendar, by pointer or touch.
      await press(trigger)
      await popup.waitFor()
      await page.waitForTimeout(250)
      let calendar = popup.locator('[data-slot="calendar"]')
      let edge = (await part.boundingBox())!
      let button = (await trigger.boundingBox())!
      let surface = (await popup.boundingBox())!
      let distance = Math.round((surface.y - (button.y + button.height)) * 100) / 100
      note(`${name}: open popup`, `${await look(popup, 'radius', 'padding', 'gap')}; ${distance}px below its button`)
      note(`${name}: open calendar`, await look(calendar, 'size', 'padding'))
      let ends = `${Math.round(surface.x - edge.x)}px, ${Math.round(surface.x + surface.width - edge.x - edge.width)}px`
      note(`${name}: open popup's left and right against the field`, ends)
      note(`${name}: button while open`, `aria-expanded ${await trigger.getAttribute('aria-expanded')}`)
      note(`${name}: focus once open`, await focus())
      note(`${name}: previous, open`, await look(calendar.locator('button').first(), 'size', 'gap', 'radius'))
      note(`${name}: day, open`, await look(calendar.locator('td button').nth(10), 'size', 'radius', 'cursor'))
      await picture(`${name} open`, whole, 400)
      await page.keyboard.press('Escape')
      await settle(page)
      await popup.waitFor({ state: 'hidden' })
      note(`${name}: focus after Escape`, await focus())
      if (!typed) continue

      // Focused, and a day picked by pointer or touch, then by keyboard.
      await press(field)
      note(`${name}: group, focused`, await look(group, 'border', 'outline'))
      await picture(`${name} focused`, whole, 140)
      await press(trigger)
      await popup.waitFor()
      let choice = popup.locator('td:not([data-outside]) button').nth(19)
      await choice.click({ trial: true })
      await press(choice)
      await popup.waitFor({ state: 'hidden' })
      note(`${name}: value after picking the 20th`, `${await field.inputValue()}; focus on ${await focus()}`)
      await field.focus()
      await page.keyboard.press('ArrowDown')
      await popup.waitFor()
      await page.waitForTimeout(250)
      let first = await focus()
      let presses = 0
      while (!(await focus()).startsWith('the day') && presses < 8) {
        await page.keyboard.press('Tab')
        presses++
      }
      await page.keyboard.press('ArrowRight')
      await settle(page)
      await page.keyboard.press('Enter')
      await popup.waitFor({ state: 'hidden' })
      await settle(page)
      let steps = `${presses} Tabs to a day; ArrowRight and Enter write ${await field.inputValue()}`
      note(`${name}: Arrow Down in the field`, `focus on ${first}; ${steps}`)

      // The same text in every field. Desktop light alone says what each reads, since neither theme nor width changes it.
      if (at === 'desktop light')
        for (let text of typedTexts[name]!) {
          await field.fill('')
          await field.fill(text)
          await field.press('Tab')
          await settle(page)
          let invalid = await field.evaluate((input: HTMLInputElement) => input.ariaInvalid === 'true')
          let read = 'no day'
          if (name === 'natural language') {
            // shadcn's calendar can show another month than the day its line names, so the line says what was read.
            read = (await line.innerText()).match(/published on (.*)\.$/)?.[1] ?? read
          } else {
            await trigger.click()
            await popup.waitFor()
            read = (await picked()) || 'no day'
            await page.keyboard.press('Escape')
            await popup.waitFor({ state: 'hidden' })
          }
          note(`${name}: typed "${text}"`, invalid ? `${read}, with an error` : read)
        }
      await field.fill('03/04/2026')
      await field.press('Tab')
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      await settle(page)
      await top()
      note(`${name}: group with 03/04/2026`, await look(group, 'border'))
      await picture(`${name} with 03/04/2026`, whole, 170)
    }
  } catch (error) {
    throw new Error(`${side}, ${viewport.name} ${theme}`, { cause: error })
  } finally {
    await page.context().close()
  }
}

/** Draws each side's pictures in rows under their titles, all at the same scale. */
async function writePicture(browser: Browser, name: string, rows: string[]) {
  let titles = ['shadcn', 'RemixCN before', 'RemixCN after']
  let pictures = rows.map((row) => sides.map((side) => shots[row]?.[side]?.toString('base64')))
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ pictures, titles, caption }) => {
        let images = await Promise.all(
          pictures.map((row) =>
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
        let gap = 24
        let head = 84
        let width = Math.max(...images.flat().map((image) => image?.width ?? 0))
        let heights = images.map((row) => Math.max(...row.map((image) => image?.height ?? 0)))
        let canvas = document.createElement('canvas')
        canvas.width = gap + titles.length * (width + gap)
        canvas.height = head + heights.reduce((sum, height) => sum + height + gap, 0)
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        for (let [column, title] of titles.entries()) {
          let left = gap + column * (width + gap)
          context.fillText(title, left, 68)
          let top = head
          for (let [row, height] of heights.entries()) {
            let image = images[row]![column]
            if (image) context.drawImage(image, left, top)
            else context.fillText('No such example', left, top + 32)
            top += height + gap
          }
        }
        return canvas.toDataURL('image/webp', 0.8)
      },
      { pictures, titles, caption: `Date Picker, ${name}` },
    )
    let file = join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`)
    writeFileSync(file, Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// shadcn's page is built once, so its server marks an older today. That day is every page's clock.
const html = await (await fetch(new URL('/docs/components/base/calendar', values.shadcn))).text()
const today = [...html.matchAll(/<td[^>]*>/g)]
  .find(([tag]) => tag.includes('data-today="true"') && !tag.includes('data-outside'))?.[0]
  .match(/data-day="(\d{4}-\d{2}-\d{2})"/)?.[1]
if (!today) throw new Error("shadcn's page marks no today")

const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) => sides.map((side) => () => readSide(browser, side, viewport, theme, today))),
)
// Eight pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const sheets: Record<string, string[]> = {
  examples: examples.map(([name]) => `${name} at rest`),
  'typed fields': typedExamples.flatMap((name) => [`${name} focused`, `${name} with 03/04/2026`]),
  'open calendars': ['demo open', 'input open', 'natural language open'],
}
await Promise.all(
  viewports.flatMap(({ name: viewport }) =>
    themes.flatMap((theme) =>
      Object.entries(sheets).map(([sheet, rows]) =>
        writePicture(
          browser,
          `${sheet} ${viewport} ${theme}`,
          rows.map((row) => `${row} ${viewport} ${theme}`),
        ),
      ),
    ),
  ),
)
await browser.close()

const build = {
  captured,
  today,
  shadcn: `${values.shadcn}/docs/components/base/date-picker, deployment ${[...builds].join(', ')}`,
  before: values['before-ref'],
  after: values['after-ref'],
}
const rank = (row: string) =>
  viewports.findIndex(({ name }) => row.startsWith(name)) * 2 + Number(row.includes(' dark ·'))
const order = Object.keys(readings).sort((a, b) => rank(a) - rank(b))
writeFileSync(
  join(out, 'date-picker.json'),
  `${JSON.stringify({ ...build, readings: Object.fromEntries(order.map((row) => [row, readings[row]])) }, null, 2)}\n`,
)

const cell = (value: string | undefined) => (value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ')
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
  `# Date Picker beside shadcn's Nova

Captured ${captured}, with ${today} as every page's today.

- shadcn: ${build.shadcn}
- RemixCN before: ${build.before}
- RemixCN after: ${build.after}

Sizes are CSS pixels, and colors are sRGB. [date-picker.json](date-picker.json) holds the same readings.

## Same as shadcn now

${table(same)}

## Still different

${table(differs)}

## Pictures

${viewports
  .flatMap(({ name }) =>
    themes.map(
      (theme) =>
        `- ${name} ${theme}: ${Object.keys(sheets)
          .map((sheet) => `[${sheet}](pairs/${`${sheet} ${name} ${theme}`.replaceAll(' ', '-')}.webp)`)
          .join(' · ')}`,
    ),
  )
  .join('\n')}
`,
)
console.log(`${same.length} same, ${differs.length} different; ${out}`)
