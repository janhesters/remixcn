// Compares what a held press does to a day of Calendar and Date Picker on
// shadcn's docs pages, which draw them in Nova, and on two RemixCN builds, the
// one before #1636 and the one after it, in headless Chromium: with the mouse
// at 1280×800, by touch at 390×844, and with Space and Enter, in light and
// dark. Every page gets the day shadcn's server rendered as its clock, so all
// three mark the same today. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1636/press.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes press.json, summary.md and pairs/ into the folder --out names.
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
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn, before: values.before, after: values.after }
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const components = ['calendar', 'date-picker'] as const
type Component = (typeof components)[number]
const scale = 3

interface Shot {
  rest: Buffer
  pressed: Buffer
  /** The resting day's top edge in the picture, in CSS pixels. */
  edge: number
}
const readings: Record<string, Partial<Record<Side, string>>> = {}
const shots: Record<string, Partial<Record<Side, Shot>>> = {}
const builds = new Set<string>()
const round = (value: number) => Math.round(value * 100) / 100 || 0

/** Waits until every finite transition ended, a second at most. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    let frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frames()
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
    await frames()
  })

async function openPage(browser: Browser, side: Side, viewport: Viewport, component: Component) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    hasTouch: viewport.touch,
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(8000)
  // Only the date stands still. Playwright's own clock also replaces the animation frames a tap is read by.
  await page.addInitScript(
    (now) => {
      let Real = Date
      globalThis.Date = class extends Real {
        constructor(...parts: unknown[]) {
          super(...((parts.length ? parts : [now]) as [number]))
        }
        static override now = () => now
      } as DateConstructor
    },
    Date.parse(`${today}T12:00:00Z`),
  )
  let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 30_000 })
  // A slow network gets one more try.
  let response = await visit().catch(visit)
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // React marks the elements it runs. RemixCN's previews are inert until their script runs.
  await page.waitForFunction(
    (reference) => {
      let last = [...document.querySelectorAll('[data-slot="preview"] button, [data-docs-preview] button')].at(-1)
      if (!last) return false
      return reference
        ? Object.keys(last).some((key) => key.startsWith('__reactProps'))
        : !document.querySelector('[data-docs-preview] [inert], [data-docs-preview][inert]')
    },
    side === 'shadcn',
    { timeout: 60_000 },
  )
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Runs in the page: where a day and what surrounds it stand, and what shows its focus. */
function readPlace(button: Element) {
  let calendar = button.closest('[data-slot="calendar"]')!
  let row = button.closest('tr')!
  let style = getComputedStyle(button)
  let mark = button.matches(':focus-visible') && (style.outlineStyle !== 'none' || style.boxShadow !== 'none')
  return {
    day: button.getBoundingClientRect().top - button.closest('td')!.getBoundingClientRect().top,
    around: [calendar, row, row.nextElementSibling ?? row, button.closest('td')!].flatMap((element) => {
      let { x, y, width, height } = element.getBoundingClientRect()
      return [x, y, width, height]
    }),
    scrolls: calendar.scrollHeight > calendar.clientHeight && /auto|scroll/.test(getComputedStyle(calendar).overflowY),
    mark,
  }
}

/** Runs in the page: follows a day for a while, since Chromium shows a tap as a press only for a moment after the finger lifts. */
async function followPlace(button: Element) {
  let calendar = button.closest('[data-slot="calendar"]')!
  let row = button.closest('tr')!
  let cell = button.closest('td')!
  let around = () =>
    [calendar, row, row.nextElementSibling ?? row, cell].flatMap((element) => {
      let { x, y, width, height } = element.getBoundingClientRect()
      return [x, y, width, height]
    })
  let offset = () => button.getBoundingClientRect().top - cell.getBoundingClientRect().top
  let [rest, resting] = [offset(), around()]
  let [day, moved, scrolls] = [rest, false, false]
  for (let start = performance.now(); performance.now() - start < 900;) {
    await new Promise(requestAnimationFrame)
    if (Math.abs(offset() - rest) > Math.abs(day - rest)) day = offset()
    moved ||= around().some((value, index) => Math.abs(value - resting[index]!) > 0.01)
    scrolls ||=
      calendar.scrollHeight > calendar.clientHeight && /auto|scroll/.test(getComputedStyle(calendar).overflowY)
  }
  return { day, moved, scrolls }
}

type Press = { down: () => Promise<unknown>; up: () => Promise<unknown>; cancel: () => Promise<unknown> }

/** The days of Basic each theme presses, so what the first theme picked never answers for the second. */
const pressedDays: Record<Theme, Record<'free' | 'Space' | 'Enter' | 'edge' | 'still', string>> = {
  light: { free: '09', Space: '10', Enter: '11', edge: '16', still: '17' },
  dark: { free: '21', Space: '22', Enter: '23', edge: '28', still: '24' },
}

/** Reads both themes on one page, since shadcn's takes long to load. */
async function readSide(browser: Browser, side: Side, viewport: Viewport, component: Component) {
  let page = await openPage(browser, side, viewport, component)
  try {
    for (let theme of themes) {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: null, forcedColors: null })
      await settle(page)
      await readTheme(page, side, viewport, theme, component)
    }
  } catch (error) {
    throw new Error(`${side}, ${component}, ${viewport.name}`, { cause: error })
  } finally {
    await page.context().close()
  }
}

async function readTheme(page: Page, side: Side, viewport: Viewport, theme: Theme, component: Component) {
  let at = `${viewport.name} ${theme}`
  let note = (row: string, value: string) => void ((readings[`${at} · ${component}, ${row}`] ??= {})[side] = value)
  let session = await page.context().newCDPSession(page)
  /** Holds the mouse button or a finger on a point; a cancel lets go without a pick. */
  let pointer = (x: number, y: number): Press => {
    let touch = (type: 'touchStart' | 'touchEnd') =>
      session.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchStart' ? [{ x, y }] : [] })
    if (viewport.touch) {
      // A canceled touch never shows as a press, so the finger lifts and the page never hears the click.
      let cancel = async () => {
        await page.evaluate(() => {
          let stop = (event: Event) => event.stopImmediatePropagation()
          addEventListener('click', stop, true)
          setTimeout(() => removeEventListener('click', stop, true), 500)
        })
        await touch('touchEnd')
      }
      return { down: () => touch('touchStart'), up: () => touch('touchEnd'), cancel }
    }
    return {
      down: () => page.mouse.move(x, y).then(() => page.mouse.down()),
      up: () => page.mouse.up(),
      cancel: () => page.mouse.move(2, 2).then(() => page.mouse.up()),
    }
  }
  /** Pictures a day with `:active` held by the browser's inspector, since a tap's press ends before a screenshot does. */
  let pictureTapped = async (day: Locator, clip: { x: number; y: number; width: number; height: number }) => {
    if (await day.isDisabled()) return page.screenshot({ clip })
    await day.evaluate((button) => button.setAttribute('data-press-picture', ''))
    await session.send('DOM.enable')
    await session.send('CSS.enable')
    let { root } = await session.send('DOM.getDocument', { depth: 0 })
    let { nodeId } = await session.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-press-picture]' })
    await session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['active'] })
    await settle(page)
    let image = await page.screenshot({ clip })
    await session.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] })
    await session.send('CSS.disable')
    await session.send('DOM.disable')
    await day.evaluate((button) => button.removeAttribute('data-press-picture'))
    await settle(page)
    return image
  }
  let away = () => (viewport.touch ? Promise.resolve() : page.mouse.move(2, 2))
  let center = async (day: Locator) => {
    await day.evaluate((button) => button.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await away()
    await settle(page)
  }
  let middle = async (day: Locator) => {
    let box = (await day.boundingBox())!
    return pointer(box.x + box.width / 2, box.y + box.height / 2)
  }
  let picked = (day: Locator) =>
    day.evaluate((button) => button.closest('td')!.getAttribute('aria-selected') === 'true')

  /** Holds a press on a day, lets go, and says where the day was each time. */
  let hold = async (name: string, day: Locator, press: Press, { pick = false, picture = false, key = false } = {}) => {
    let tap = viewport.touch && !key
    let box = (await day.boundingBox())!
    let clip = { x: Math.max(0, box.x + box.width / 2 - 48), y: box.y + box.height / 2 - 24, width: 96, height: 48 }
    let rest = await day.evaluate(readPlace)
    let resting = picture ? await page.screenshot({ clip }) : null
    let pressed = resting && tap ? await pictureTapped(day, clip) : null
    let was = await picked(day)
    let letGo = pick ? press.up : press.cancel
    let held: { day: number; moved: boolean; scrolls: boolean; mark?: boolean }
    if (tap) {
      let followed = day.evaluate(followPlace)
      await press.down()
      await page.waitForTimeout(60)
      await letGo()
      held = await followed
    } else {
      await press.down()
      await settle(page)
      let place = await day.evaluate(readPlace)
      let moved = place.around.some((value, index) => Math.abs(value - rest.around[index]!) > 0.01)
      held = { ...place, moved }
      if (resting) pressed = await page.screenshot({ clip })
      await letGo()
    }
    if (resting && pressed) (shots[`${name} ${at}`] ??= {})[side] = { rest: resting, pressed, edge: box.y - clip.y }
    await away()
    await settle(page)
    let back = await day.evaluate(readPlace)
    let parts = [
      `${tap ? Math.round((held.day - rest.day) * 10) / 10 : round(held.day - rest.day)}px while pressed, ${round(back.day - rest.day)}px after`,
      held.moved ? 'the grid moves' : 'the grid stays',
    ]
    if (held.scrolls) parts.push('the calendar scrolls')
    if (pick) parts.push((await picked(day)) === was ? 'no change of the pick' : was ? 'cleared' : 'picked')
    note(name, parts.join('; '))
    return held
  }
  let dayOf = (calendar: Locator, date: string) => calendar.locator(`td[data-day="${date}"]:not([data-outside]) button`)
  let year = today.slice(0, 4)
  let month = today.slice(0, 7)
  let days = pressedDays[theme]

  if (component === 'calendar') {
    let names = { demo: 'Demo', basic: 'Basic', range: 'Range', time: 'WithTime', booked: 'BookedDates' }
    let order = { demo: 0, basic: 2, range: 3, time: 6, booked: 7 }
    let calendar = (name: keyof typeof names) =>
      side === 'shadcn'
        ? page.locator('[data-slot="calendar"]').nth(order[name])
        : page.locator(`[data-docs-example="Calendar${names[name]}"] [data-slot="calendar"]`)
    let day = dayOf(calendar('basic'), `${month}-${days.free}`)
    await center(day)
    await hold('a day', day, await middle(day), { pick: true, picture: true })
    // A page without a pointer over it, so only the key acts.
    for (let key of ['Space', 'Enter'] as const) {
      let other = dayOf(calendar('basic'), `${month}-${days[key]}`)
      await other.focus()
      // A key makes it the keyboard's focus.
      await page.keyboard.press('Shift')
      await settle(page)
      let release = () => page.keyboard.up(key)
      let press = { down: () => page.keyboard.down(key), up: release, cancel: release }
      let held = await hold(`a day by ${key}`, other, press, { pick: true, picture: key === 'Space', key: true })
      if (key === 'Space') note('focus mark while Space is held', held.mark ? 'shown' : 'none')
    }
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())

    let chosen = dayOf(calendar('demo'), today)
    await center(chosen)
    await hold('the picked day', chosen, await middle(chosen), { picture: true })
    let range = [
      ['start', `${year}-01-12`],
      ['middle', `${year}-01-20`],
      ['end', `${year}-02-11`],
    ] as const
    for (let [part, date] of range) {
      let one = dayOf(calendar('range'), date)
      await center(one)
      await hold(`a range's ${part}`, one, await middle(one), { picture: true })
    }
    let last = calendar('time').locator('tr:last-child td:not([data-outside]) button').last()
    await center(last)
    await hold('the last row, without padding', last, await middle(last), { picture: true })
    let disabled = calendar('booked').locator('td:not([data-outside]) button:disabled').first()
    await center(disabled)
    await hold('a disabled day', disabled, await middle(disabled), { pick: true, picture: true })

    // On whole pixels, so the press lands on the first row, which the day leaves.
    let edge = dayOf(calendar('basic'), `${month}-${days.edge}`)
    await center(edge)
    let { x, y, width } = await edge.evaluate((button) => {
      let root = button.closest<HTMLElement>('[data-slot="calendar"]')!
      let { top } = button.getBoundingClientRect()
      root.style.position = 'relative'
      root.style.top = `${Math.round(top) - top}px`
      return button.getBoundingClientRect().toJSON() as DOMRect
    })
    await hold('its top pixel', edge, pointer(x + width / 2, Math.round(y)), { pick: true })

    let still = dayOf(calendar('basic'), `${month}-${days.still}`)
    let transition = () =>
      still.evaluate((button) => {
        let style = getComputedStyle(button)
        return `${style.transitionDuration.split(',')[0]} ${style.transitionTimingFunction.split(/,(?![^(]*\))/)[0]}`
      })
    note('transition', await transition())
    await page.emulateMedia({ reducedMotion: 'reduce' })
    note('transition with reduced motion', await transition())
    await hold('a day with reduced motion', still, await middle(still))
    await page.emulateMedia({ reducedMotion: null, forcedColors: 'active' })
    await settle(page)
    await hold('a day in forced colors', still, await middle(still))
  } else {
    let examples = [
      ['demo', 'DatePickerDemo', 0],
      ['range', 'DatePickerRange', 2],
    ] as const
    for (let [name, remixName, index] of examples) {
      let example =
        side === 'shadcn'
          ? page.locator('[data-slot="preview"]').nth(index)
          : page.locator(`[data-docs-example="${remixName}"]`)
      let trigger = example.locator('button[aria-haspopup="dialog"]:visible').first()
      await trigger.evaluate((button) => {
        scrollTo({ top: button.getBoundingClientRect().top + scrollY - 160, behavior: 'instant' })
      })
      await settle(page)
      await trigger.click()
      let popup = page.locator('[data-slot="popover-content"]:visible')
      await popup.waitFor()
      await page.waitForTimeout(250)
      await settle(page)
      let day =
        name === 'demo'
          ? dayOf(popup, `${month}-09`)
          : popup
              .locator('td:not([data-outside]) button:is([data-range-middle=""], [data-range-middle="true"])')
              .first()
      await day.waitFor()
      await hold(
        name === 'demo' ? 'a day, opened' : "a range's middle, opened",
        day,
        await middle(day),
        // The demo's calendar stays open or closes on a pick, so its press lets go without one.
        { picture: true },
      )
      await page.keyboard.press('Escape')
      await popup.waitFor({ state: 'hidden' })
    }
  }
}

const pictured = [
  'a day',
  'a day by Space',
  'the picked day',
  "a range's start",
  "a range's middle",
  "a range's end",
  'the last row, without padding',
  'a disabled day',
  'a day, opened',
  "a range's middle, opened",
]

/** Draws each state at rest and pressed for each side at one scale. The ticks mark the resting day's top edge. */
async function writePicture(browser: Browser, at: string) {
  let rows = pictured.map((name) => ({
    label: name.includes('opened') ? `Date Picker: ${name.replace(', opened', '')}` : `Calendar: ${name}`,
    cells: sides.map((side) => {
      let shot = shots[`${name} ${at}`]?.[side]
      if (!shot) throw new Error(`No picture of ${name}, ${at}, ${side}`)
      return { edge: shot.edge, images: [shot.rest.toString('base64'), shot.pressed.toString('base64')] }
    }),
  }))
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ rows, titles, caption, scale }) => {
        let [width, height, gap, group, head, line] = [96 * scale, 48 * scale, 28, 64, 116, 34]
        let canvas = document.createElement('canvas')
        canvas.width = gap + titles.length * (2 * (width + gap) + group) - group
        canvas.height = head + rows.length * (height + line + gap)
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        let left = (side: number, state: number) => gap + side * (2 * (width + gap) + group) + state * (width + gap)
        for (let [side, title] of titles.entries())
          for (let [state, name] of ['at rest', 'pressed'].entries())
            context.fillText(`${title}, ${name}`, left(side, state), 84, width)
        for (let [index, { label, cells }] of rows.entries()) {
          let top = head + index * (height + line + gap)
          context.fillStyle = '#111111'
          context.font = '22px sans-serif'
          context.fillText(label, gap, top + 22)
          for (let [side, { edge, images }] of cells.entries())
            for (let [state, source] of images.entries()) {
              let image = new Image()
              image.src = `data:image/png;base64,${source}`
              await image.decode()
              let x = left(side, state)
              context.drawImage(image, x, top + line)
              context.fillStyle = '#e11d48'
              for (let tick of [x - 14, x + width]) context.fillRect(tick, top + line + Math.round(edge * scale), 14, 1)
            }
        }
        return canvas.toDataURL('image/webp', 0.9)
      },
      {
        rows,
        titles: sides.map((side) => titles[side]),
        caption: `A pressed day, ${at}, at ${scale} times its size`,
        scale,
      },
    )
    let file = join(out, 'pairs', `pressed-${at.replace(' ', '-')}.webp`)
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
  .match(/data-day="(\d{4}-\d{2}-\d{2})"/)?.[1] as string
if (!today) throw new Error("shadcn's page marks no today")

await Promise.all(
  viewports.flatMap((viewport) =>
    components.flatMap((component) => sides.map((side) => readSide(browser, side, viewport, component))),
  ),
)
const places = viewports.flatMap(({ name }) => themes.map((theme) => `${name} ${theme}`))
await Promise.all(places.map((at) => writePicture(browser, at)))
await browser.close()

const build = {
  captured,
  today,
  shadcn: `${values.shadcn}/docs/components/base/calendar and /date-picker, deployment ${[...builds].join(', ')}`,
  before: values['before-ref'],
  after: values['after-ref'],
}
const order = places.flatMap((at) =>
  components.flatMap((component) => Object.keys(readings).filter((row) => row.startsWith(`${at} · ${component},`))),
)
writeFileSync(
  join(out, 'press.json'),
  `${JSON.stringify({ ...build, readings: Object.fromEntries(order.map((row) => [row, readings[row]])) }, null, 2)}\n`,
)

const table = (rows: string[]) =>
  [
    '| Press | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...rows.map((row) => `| ${row} | ${sides.map((side) => readings[row]?.[side] ?? '—').join(' | ')} |`),
  ].join('\n')
const same = order.filter((row) => readings[row]?.shadcn === readings[row]?.after)
const differs = order.filter((row) => !same.includes(row))
writeFileSync(
  join(out, 'summary.md'),
  `# A pressed day beside shadcn's Nova

Captured ${captured}, with ${today} as every page's today.

- shadcn: ${build.shadcn}
- RemixCN before: ${build.before}
- RemixCN after: ${build.after}

Desktop presses with the mouse, and phone taps with a finger, where the reading is the farthest the day went, to a tenth of a pixel. Each reading says how far the day sits below its resting place. The phone pictures hold the pressed state through the browser's inspector, since a tap's ends too soon for a screenshot. [press.json](press.json) holds the same readings.

## Same as shadcn now

${table(same)}

## Still different

${table(differs)}

## Pictures

${places.map((at) => `- [${at}](pairs/pressed-${at.replace(' ', '-')}.webp)`).join('\n')}
`,
)
console.log(`${same.length} same, ${differs.length} different; ${out}`)
