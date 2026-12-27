// Compares the controls that write Button's hover look into rules of their own
// on shadcn's Nova pages and on two RemixCN builds, the one before #1653 and
// the one after it: Pagination, Collapsible, Combobox, Calendar, Date Picker,
// Sheet, Trace and Message Scroller. In light and dark it taps each control at
// 390×844 with touch, and hovers, presses and focuses it at 1280×800. Motion
// stays on: Chromium then hovers a tapped control again, as a phone does.
// The controls that a tap takes away are also pictured on their way out, from
// the frames the browser drew.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1653/hover.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <component>] [--closing] [--jobs 8]
// It writes hover.json, summary.md, closing.json and pairs/ into the folder --out names. --closing writes only closing.json and its pictures.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, settle } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string' },
    closing: { type: 'boolean', default: false },
    out: { type: 'string' },
    jobs: { type: 'string', default: '8' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const site = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')
const views = {
  phone: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
} as const
type View = keyof typeof views
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]

interface Place {
  page: Page
  preview: Locator
}
interface Control {
  component: string
  /** The example both sites show it in, by its ID in specs.ts. */
  example: string
  name: string
  /** Brings the control into the state it's read in, and finds it. */
  find: (place: Place) => Promise<Locator>
  /** What a tap changes, so the record shows the control still works. */
  answer?: (place: Place, control: Locator) => Promise<string>
  /** Whether a tap takes the control away for good, as a close button's does. */
  leaves?: boolean
  /** Which moment of its way out the pictures show. Left out where it goes at once, as a chip does. */
  closes?: 'fading' | 'scrolling to it'
  /** Whether a pointer changes nothing on RemixCN's, as on a picked day. */
  steady?: boolean
}

/** Opens a popup from the keyboard, unless it's open. */
async function opened({ page }: Place, trigger: Locator, popup: string) {
  let shown = page.locator(popup).filter({ visible: true })
  if (!(await shown.count())) {
    await trigger.focus()
    await trigger.press('Enter')
    await shown.first().waitFor()
    await settle(page)
  }
  return shown.last()
}

const expanded = async (_: Place, control: Locator) => `expanded: ${await control.getAttribute('aria-expanded')}`
const picked = async (_: Place, control: Locator) =>
  `picked: ${await control.evaluate((day) => day.closest('td')!.getAttribute('aria-selected') === 'true')}`
const gone = async (_: Place, control: Locator) =>
  (await control.evaluateAll((all) => all.some((one) => one.checkVisibility({ visibilityProperty: true }))))
    ? 'shown'
    : 'gone'

/** A day of the month a calendar shows, away from today, by its number. */
const day = (calendar: Locator, number: number) =>
  calendar
    .locator('td:not([data-outside], [data-outside="true"]) button')
    .filter({ hasText: new RegExp(`^${number}$`) })
    .first()

/** Goes to the first or last month the menus offer, where the arrow in that direction is off. */
async function atLimit(calendar: Locator, arrow: 'Previous' | 'Next') {
  let off = calendar.locator(`button[aria-label*="${arrow}"][aria-disabled="true"]`)
  if (await off.count()) return off
  let [month, year] = [calendar.locator('select').first(), calendar.locator('select').nth(1)]
  let last = async (menu: Locator) => (arrow === 'Previous' ? 0 : (await menu.locator('option').count()) - 1)
  await year.selectOption({ index: await last(year) })
  await month.selectOption({ index: await last(month) })
  await off.waitFor()
  return off
}

const calendarIn = ({ preview }: Place) => preview.locator('[data-slot="calendar"]').first()
const pickerIn = async (place: Place) =>
  (
    await opened(
      place,
      place.preview.locator('button[aria-haspopup="dialog"], [data-slot="popover-trigger"]').first(),
      '[data-slot="popover-content"]',
    )
  ).locator('[data-slot="calendar"]')
const sheetClose = async (place: Place, trigger: string) => {
  let sheet = await opened(place, place.preview.locator(trigger).first(), '[role="dialog"], dialog[open]')
  return sheet.getByRole('button', { name: 'Close', exact: true }).last()
}

const all: Control[] = [
  {
    component: 'pagination',
    example: 'lead',
    name: 'the current page',
    find: async ({ preview }) => preview.locator('[aria-current="page"]'),
  },
  {
    component: 'collapsible',
    example: 'file-tree',
    name: 'a closed folder',
    find: async ({ preview }) => preview.getByRole('button', { name: 'components', exact: true }),
    answer: expanded,
  },
  {
    component: 'collapsible',
    example: 'file-tree',
    name: 'an open folder',
    find: async ({ page, preview }) => {
      let folder = preview.getByRole('button', { name: 'lib', exact: true })
      if (!(await folder.evaluate((button) => 'opened' in (button as HTMLElement).dataset))) {
        await folder.focus()
        await folder.press('Enter')
        await folder.evaluate((button) => ((button as HTMLElement).dataset.opened = ''))
        await settle(page)
      }
      return folder
    },
    answer: expanded,
  },
  {
    component: 'combobox',
    example: 'popup',
    name: 'the Popup trigger',
    find: async ({ preview }) => preview.locator('[data-slot="combobox-trigger"]'),
    answer: expanded,
  },
  {
    component: 'combobox',
    example: 'multiple',
    name: "a chip's remove button",
    find: async ({ preview }) => preview.locator('[data-slot="combobox-chip-remove"]').first(),
    answer: async ({ preview }) => `chips: ${await preview.locator('[data-slot="combobox-chip"]').count()}`,
    leaves: true,
  },
  {
    component: 'calendar',
    example: 'basic',
    name: 'a day',
    find: async (place) => day(calendarIn(place), 9),
    answer: picked,
  },
  {
    component: 'calendar',
    example: 'range',
    name: "a range's middle day",
    find: async (place) => day(calendarIn(place), 16),
    answer: async (place) =>
      `picked days: ${await calendarIn(place).locator('td[aria-selected="true"]:not([data-outside])').count()}`,
    steady: true,
  },
  {
    component: 'calendar',
    example: 'caption',
    name: 'Previous at the first month',
    find: (place) => atLimit(calendarIn(place), 'Previous'),
  },
  {
    component: 'calendar',
    example: 'caption',
    name: 'Next at the last month',
    find: (place) => atLimit(calendarIn(place), 'Next'),
  },
  {
    component: 'date-picker',
    example: 'range',
    name: 'a day',
    find: async (place) => day(await pickerIn(place), 9),
    answer: picked,
  },
  {
    component: 'date-picker',
    example: 'range',
    name: "a range's middle day",
    find: async (place) => day(await pickerIn(place), 24),
    answer: async (place) =>
      `picked days: ${await (await pickerIn(place)).locator('td[aria-selected="true"]:not([data-outside])').count()}`,
    steady: true,
  },
  {
    component: 'date-picker',
    example: 'birth',
    name: 'Previous at the first month',
    find: async (place) => atLimit(await pickerIn(place), 'Previous'),
  },
  {
    component: 'date-picker',
    example: 'birth',
    name: 'Next at the last month',
    find: async (place) => atLimit(await pickerIn(place), 'Next'),
  },
  {
    component: 'sheet',
    example: 'lead',
    name: 'the close button',
    find: (place) => sheetClose(place, 'button'),
    answer: gone,
    leaves: true,
    closes: 'fading',
  },
  {
    component: 'trace',
    example: 'sheet',
    name: "the sheet's close button",
    find: (place) => sheetClose(place, 'button'),
    answer: gone,
    leaves: true,
    closes: 'fading',
  },
  {
    component: 'trace',
    example: 'collapsible',
    name: 'a row that opens',
    find: async ({ preview }) => preview.locator('button[aria-expanded]').first(),
    answer: expanded,
  },
  {
    component: 'trace',
    example: 'link',
    name: 'a linked line',
    find: async ({ preview }) =>
      preview.locator('a[href^="#"]').locator('xpath=descendant-or-self::*[@data-slot="trace-line"]').first(),
  },
  {
    component: 'message-scroller',
    example: 'opening-position',
    name: 'the jump button',
    find: async ({ page, preview }) => {
      let jump = preview.locator('button[data-direction="end"]')
      if ((await jump.getAttribute('data-active')) !== 'true')
        await preview.locator('[data-slot="message-scroller-viewport"]').evaluate((viewport) => viewport.scrollTo(0, 0))
      await preview.locator('button[data-direction="end"][data-active="true"]').waitFor()
      await settle(page)
      return jump
    },
    answer: async (_, control) => `active: ${await control.getAttribute('data-active')}`,
    leaves: true,
    closes: 'fading',
  },
  {
    component: 'message-scroller',
    example: 'visibility',
    name: 'a question of the outline',
    find: async ({ page, preview }) => {
      let card = page.locator('[data-slot="hover-card-content"]').filter({ visible: true })
      if (!(await card.count())) {
        let trigger = preview.getByRole('button', { name: 'Open transcript outline' })
        // Only a focus from the keyboard opens it.
        await trigger.focus()
        await page.keyboard.press('Shift+Tab')
        await page.keyboard.press('Tab')
        await card.waitFor()
        await settle(page)
      }
      return card.locator('button:not([aria-current])').first()
    },
    leaves: true,
    closes: 'scrolling to it',
  },
]
const controls = all.filter(({ component }) => !values.only || component === values.only)

type Look = Record<string, string>
interface Reading {
  rest: Look
  /** What each state changes from rest. */
  states: Record<string, Look>
  /** What the control answered before the tap and after it. */
  works?: string
  /** What a pointer left on the control still changes after the tap, against the same control without it. */
  stays?: Look
  /** The fills a control showed while its tap took it away. */
  fills?: string[]
}

/** What the pictures call the press. */
const held = { phone: 'pressed, a held mouse button standing in for a finger', desktop: 'pressed with the mouse' }
const pointed = 'the pointer left on it'
const picturedStates: Record<View, string[]> = {
  phone: ['at rest', pointed, held.phone, 'after a tap'],
  desktop: ['at rest', 'under the mouse', held.desktop, 'focused'],
}

const readings: Record<string, Partial<Record<Side, Reading>>> = {}
const shots: Record<string, Buffer> = {}
const failures: string[] = []
const deployments = new Set<string>()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const browser = await chromium.launch()
const id = ({ component, name }: Control) => `${component}: ${name}`

function look(control: Locator): Promise<Look> {
  return control.evaluate((element) => {
    let style = getComputedStyle(element)
    let color = (value: string) => window.__parity.normalize(value)
    return {
      fill: color(style.backgroundColor),
      text: color(style.color),
      border: color(style.borderTopColor),
      underline: style.textDecorationLine,
      moves: style.transform === 'none' && style.translate === 'none' ? 'no' : `${style.transform} ${style.translate}`,
      ring: `${style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${color(style.outlineColor)}`}, ${color(
        style.boxShadow,
      )
        .replaceAll(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?/g, '')
        .replace(/, $/, '')}`,
      opacity: style.opacity,
    }
  })
}

const changed = (rest: Look, now: Look) =>
  Object.fromEntries(Object.entries(now).filter(([property, value]) => value !== rest[property]))

/** Settles what a press started, once Chromium had the time to hover the control again. */
async function rested(page: Page) {
  await page.waitForTimeout(450)
  await settle(page)
}

async function point(page: Page, control: Locator) {
  let box = (await control.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await rested(page)
}

async function clipOf(page: Page, control: Locator) {
  let box = (await control.boundingBox())!
  let { width, height } = page.viewportSize()!
  let clip = { width: 340, height: 72 }
  return {
    ...clip,
    x: Math.min(Math.max(box.x + box.width / 2 - clip.width / 2, 0), width - clip.width),
    y: Math.min(Math.max(box.y + box.height / 2 - clip.height / 2, 0), height - clip.height),
  }
}

/** Follows a control's fill from its tap until it's gone or selected, as a question the reader jumped to, a second at most. */
const follow = (control: Locator) =>
  control.evaluate(async (element) => {
    let fills: string[] = []
    for (let start = performance.now(); performance.now() - start < 1000 && element.isConnected;) {
      let style = getComputedStyle(element)
      if (!element.checkVisibility({ visibilityProperty: true }) || style.opacity === '0') break
      if (element.hasAttribute('aria-current')) break
      let fill = window.__parity.normalize(style.backgroundColor)
      if (fills.at(-1) !== fill) fills.push(fill)
      await new Promise(requestAnimationFrame)
    }
    return fills
  })

type Shoot = (state: string, control: Locator) => Promise<void>

async function touch(control: Control, place: Place, shoot: Shoot): Promise<Reading> {
  let { page } = place
  let find = async () => {
    let found = await control.find(place)
    await found.evaluate((element) => element.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
    return found
  }
  let found = await find()
  await rested(page)
  let rest = await look(found)
  await shoot('at rest', found)
  // The pointer Chromium may leave on a tapped control, on a screen that still can't hover.
  await point(page, found)
  let states: Record<string, Look> = { hovered: changed(rest, await look(found)) }
  await shoot(pointed, found)
  await page.mouse.down()
  await settle(page)
  states.press = changed(rest, await look(found))
  await shoot(held.phone, found)
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await rested(page)

  found = await find()
  let before = await control.answer?.(place, found)
  let fills = control.leaves ? follow(found).catch(() => []) : undefined
  // Playwright waits for an arrow that's off to come on, and a finger doesn't.
  await found.tap({ force: true, timeout: 3000 })
  let reading: Reading = { rest, states }
  if (fills) reading.fills = await fills
  await rested(page)
  if (control.answer) reading.works = `${before} to ${await control.answer(place, found)}`
  if (control.leaves) return reading
  if ((await found.getAttribute('aria-haspopup')) && (await found.getAttribute('aria-expanded')) === 'true') {
    await page.keyboard.press('Escape')
    await rested(page)
  }
  let tapped = await look(found)
  await shoot('after a tap', found)
  await point(page, found)
  let left = await look(found)
  await page.mouse.move(0, 0)
  await rested(page)
  let away = await look(found)
  // Against the control without a pointer, so a pick or an open state doesn't count.
  reading.stays = { ...changed(away, tapped), ...changed(away, left) }
  return reading
}

async function mouse(control: Control, place: Place, shoot: Shoot): Promise<Reading> {
  let { page } = place
  let found = await control.find(place)
  await found.evaluate((element) => element.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
  await rested(page)
  let rest = await look(found)
  await shoot('at rest', found)
  let states: Record<string, Look> = {}
  await point(page, found)
  states.hover = changed(rest, await look(found))
  await shoot('under the mouse', found)
  await page.mouse.down()
  await settle(page)
  states.press = changed(rest, await look(found))
  await shoot(held.desktop, found)
  // Let go elsewhere, so nothing is clicked.
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await rested(page)
  // Tab leaves the popup of a control that sits in one, and find opens it again.
  await page.keyboard.press('Tab')
  await rested(page)
  found = await control.find(place)
  await found.evaluate((element: HTMLElement) => (element.closest('a, button') as HTMLElement).focus())
  await settle(page)
  states.focus = changed(rest, await look(found))
  await shoot('focused', found)
  let before = await control.answer?.(place, found)
  if (before === undefined) return { rest, states }
  // The keyboard still works it.
  await page.keyboard.press('Enter')
  await rested(page)
  return { rest, states, works: `${before} to ${await control.answer!(place, found)}` }
}

/** Opens a control's example on one side, and closes it again once `use` is done with it. */
async function visit(
  browser: Browser,
  { component, example: name }: Control,
  side: Side,
  view: View,
  theme: Theme,
  use: (place: Place) => Promise<void>,
) {
  let spec = specs.find((one) => one.name === component)!
  let style = styleSpecs.find((one) => one.name === component)!
  let example = spec.examples.find((one) => one.id === name)!
  let context = await browser.newContext({
    viewport: views[view],
    colorScheme: theme,
    hasTouch: view === 'phone',
    deviceScaleFactor: 2,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(8_000)
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
    let { page, html } = await openDemo(context, site(side), new URL(path, origins[side]).href, style)
    if (side === 'shadcn') deployments.add(/data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown')
    if ((await locatePreview(page, example[site(side)]!, 'data-hover-demo', spec.root)) === 'missing')
      throw new Error(`no ${name} example`)
    let preview = page.locator('[data-hover-demo]')
    await preview.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await rested(page)
    await use({ page, preview })
  } finally {
    await context.close()
  }
}

const measure = (control: Control, side: Side, view: View, theme: Theme) =>
  visit(browser, control, side, view, theme, async (place) => {
    let shoot: Shoot = async (state, found) => {
      shots[[id(control), state, view, theme, side].join()] = await place.page.screenshot({
        clip: await clipOf(place.page, found),
      })
    }
    let reading = await (view === 'phone' ? touch : mouse)(control, place, shoot)
    ;(readings[`${id(control)}, ${view} ${theme}`] ??= {})[side] = reading
  })

/** How a control is dismissed: by a finger, or by the mouse that stands in for it, which stays on it. */
const dismissals = ['tapped', 'mouse left on it'] as const
type Dismissal = (typeof dismissals)[number]

/** A frame of a control on its way out: when it was drawn, and the control's fill and opacity, with its popup's. */
interface Leaving {
  ms: number
  fill: string
  opacity: number
  hovered: boolean
  current: boolean
  /** Whether any of it is inside the window. */
  inView: boolean
}

/** Reads a control in every frame from its press until it's gone, two seconds at most. It resolves once it
 * listens. A corner pixel on top of everything carries each frame's number, so a picture finds its reading. */
const watchLeaving = (control: Locator) =>
  control.evaluate((element) => {
    let read = async () => {
      let frames: Leaving[] = []
      let pressed = 0
      document.querySelector('[data-hover-corner]')?.remove()
      let corner = document.createElement('div')
      corner.dataset.hoverCorner = ''
      corner.popover = 'manual'
      corner.style.cssText =
        'position: fixed; inset: 0 auto auto 0; width: 4px; height: 4px; padding: 0; border: 0; margin: 0'
      document.body.append(corner)
      corner.showPopover()
      addEventListener('pointerdown', () => (pressed = performance.now()), { capture: true, once: true })
      for (let start = performance.now(); performance.now() - start < 2000 && element.isConnected;) {
        await new Promise(requestAnimationFrame)
        let now = performance.now()
        if (!pressed) continue
        if (!element.checkVisibility({ visibilityProperty: true })) break
        let opacity = 1
        for (let at: Element | null = element; at; at = at.parentElement)
          opacity *= Number(getComputedStyle(at).opacity)
        if (opacity < 0.005) break
        let box = element.getBoundingClientRect()
        frames.push({
          ms: Math.round(now - pressed),
          fill: window.__parity.normalize(getComputedStyle(element).backgroundColor),
          opacity: Math.round(opacity * 100) / 100,
          hovered: element.matches(':hover'),
          current: element.hasAttribute('aria-current'),
          inView: box.top < innerHeight && box.bottom > 0 && box.left < innerWidth && box.right > 0,
        })
        corner.style.background = `rgb(${frames.length}, 0, 255)`
      }
      return frames
    }
    ;(window as unknown as { __leaving: ReturnType<typeof read> }).__leaving = read()
  })

interface Closing {
  /** The frame the picture shows. */
  shown: Leaving
  /** The fills it had on its way, each with its first frame. */
  fills: Leaving[]
}
const closings: Record<string, Partial<Record<Side, Closing>>> = {}

/** Dismisses a control at full speed, and keeps the frame the browser drew at the moment its pictures show. */
const dismiss = async (control: Control, dismissal: Dismissal, side: Side, theme: Theme) => {
  // The screencast ignores an emulated scale, and pages that share a browser cost each other frames.
  let caster = await chromium.launch({ args: ['--force-device-scale-factor=2'] })
  await visit(caster, control, side, 'phone', theme, async (place) => {
    let { page } = place
    let session = await page.context().newCDPSession(page)
    await session.send('Emulation.setDeviceMetricsOverride', { ...views.phone, deviceScaleFactor: 0, mobile: false })
    let images: string[] = []
    session.on('Page.screencastFrame', ({ data, sessionId }) => {
      images.push(data)
      session.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
    })
    let { width, height } = views.phone
    // A busy machine skips frames, so one that misses the moment dismisses the control again.
    for (let tries = 0; tries < 8; tries++) {
      let found = await control.find(place)
      await found.evaluate((element) => element.scrollIntoView({ block: 'nearest', behavior: 'instant' }))
      await rested(page)
      let clip = await clipOf(page, found)
      if (dismissal === 'mouse left on it') await point(page, found)
      images = []
      await session.send('Page.startScreencast', { format: 'png', maxWidth: width * 2, maxHeight: height * 2 })
      await watchLeaving(found)
      if (dismissal === 'tapped') await found.tap({ force: true, timeout: 3000 })
      else {
        await page.mouse.down()
        await page.mouse.up()
      }
      let frames = await page.evaluate(() => (window as unknown as { __leaving: Promise<Leaving[]> }).__leaving)
      await page.waitForTimeout(100)
      await session.send('Page.stopScreencast')

      // A question stays until the transcript scrolled to it, and then takes the mark of the current one.
      let current = frames.findIndex((one) => one.current)
      let fits = (number: number) =>
        control.closes === 'fading'
          ? frames[number]!.opacity < 1 && frames[number]!.opacity > 0.5
          : Math.abs(number - current * 0.75) <= 2
      // The first such frame the browser drew.
      let numbers = await numbersOf(images)
      let drawn = numbers.findIndex((number) => number >= 0 && number < frames.length && fits(number))
      if (drawn < 0) {
        await page.mouse.move(0, 0)
        await rested(page)
        continue
      }
      ;(closings[`${id(control)}, ${dismissal}, ${theme}`] ??= {})[side] = {
        shown: frames[numbers[drawn]!]!,
        fills: frames.filter((one, index) => one.fill !== frames[index - 1]?.fill),
      }
      shots[[id(control), dismissal, 'closing', theme, side].join()] = await crop(images[drawn]!, clip)
      return
    }
    throw new Error('no frame at the moment to show')
  }).finally(() => caster.close())
}

/** The number of the reading each frame belongs to, from its corner, or -1. */
const numbersOf = async (images: string[]) =>
  (await canvasPage).evaluate(async (images) => {
    let context = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true })!
    let numbers: number[] = []
    for (let image of images) {
      let frame = new Image()
      frame.src = `data:image/png;base64,${image}`
      await frame.decode()
      context.drawImage(frame, -2, -2)
      let [red, green, blue] = context.getImageData(0, 0, 1, 1).data
      numbers.push(green === 0 && blue === 255 ? red! - 1 : -1)
    }
    return numbers
  }, images)

/** Cuts a control's place out of a frame, at the scale of the other pictures. */
async function crop(image: string, clip: { x: number; y: number; width: number; height: number }) {
  let data = await (
    await canvasPage
  ).evaluate(
    async ({ image, clip }) => {
      let frame = new Image()
      frame.src = `data:image/png;base64,${image}`
      await frame.decode()
      let scale = frame.width / 390
      let canvas = document.createElement('canvas')
      canvas.width = clip.width * scale
      canvas.height = clip.height * scale
      canvas.getContext('2d')!.drawImage(frame, -clip.x * scale, -clip.y * scale)
      return canvas.toDataURL('image/png')
    },
    { image, clip },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

/** One picture of several states, a column per side, all at one scale, with a side's reading above its shot where there is one. */
async function board(sheet: Page, caption: string, rows: { label: string; notes?: string[]; shots: Buffer[] }[]) {
  let data = await sheet.evaluate(
    async ({ caption, titles, rows }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(rows.map(({ shots }) => Promise.all(shots.map(load))))
      let [gap, head] = [12, 64]
      let label = rows.some(({ notes }) => notes) ? 48 : 26
      let { width, height } = images[0]![0]!
      let canvas = document.createElement('canvas')
      canvas.width = gap + titles.length * (width + gap)
      canvas.height = head + rows.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 20px sans-serif'
      context.fillText(caption, gap, 26)
      for (let [column, title] of titles.entries()) context.fillText(title, gap + column * (width + gap), 54)
      context.font = '17px sans-serif'
      for (let [row, { label: text, notes }] of rows.entries()) {
        let top = head + row * (label + height + gap)
        context.fillText(text, gap, top + 18)
        for (let [column, note] of (notes ?? []).entries())
          context.fillText(note, gap + column * (width + gap), top + 40)
        for (let [column, image] of images[row]!.entries())
          context.drawImage(image, gap + column * (width + gap), top + label)
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      caption,
      titles: sides.map((side) => titles[side]),
      rows: rows.map(({ label, notes, shots }) => ({
        label,
        notes,
        shots: shots.map((shot) => `data:image/png;base64,${shot.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const started = Date.now()
/** Runs a reading, and once more where a page loaded too slowly on a busy machine. */
const attempt = (name: string, run: () => Promise<void>) =>
  limit(() =>
    run()
      .catch(run)
      .catch((error) => void failures.push(`${name}: ${String(error).split('\n')[0]}`)),
  )
const canvasPage = browser.newPage()
const capital = (text: string) => `${text[0]!.toUpperCase()}${text.slice(1)}`
if (!values.closing)
  await Promise.all(
    controls.flatMap((control) =>
      (Object.keys(views) as View[]).flatMap((view) =>
        themes.flatMap((theme) =>
          sides.map((side) =>
            attempt(`${id(control)}, ${view} ${theme}, ${side}`, () => measure(control, side, view, theme)),
          ),
        ),
      ),
    ),
  )
const closers = controls.filter(({ closes }) => closes)
await Promise.all(
  closers.flatMap((control) =>
    dismissals.flatMap((dismissal) =>
      themes.flatMap((theme) =>
        sides.map((side) =>
          attempt(`${id(control)}, ${dismissal}, ${theme}, ${side}`, () => dismiss(control, dismissal, side, theme)),
        ),
      ),
    ),
  ),
)
const sheet = await canvasPage
for (let component of new Set(controls.map((control) => control.component))) {
  for (let view of Object.keys(views) as View[]) {
    for (let theme of themes) {
      let rows = controls
        .filter((control) => control.component === component)
        .flatMap((control) =>
          picturedStates[view].map((state) => ({
            label: `${capital(control.name)}, ${state}`,
            shots: sides.map((side) => shots[[id(control), state, view, theme, side].join()]!),
          })),
        )
        .filter(({ shots }) => shots.every(Boolean))
      if (!rows.length) continue
      let { width, height } = views[view]
      writeFileSync(
        join(out, 'pairs', `${component}-${view}-${theme}.webp`),
        await board(sheet, `${width}×${height}, ${theme}, ${view === 'phone' ? 'touch' : 'mouse and keyboard'}`, rows),
      )
    }
  }
}
const moments = { fading: 'while it fades', 'scrolling to it': 'as the transcript scrolls to it' }
const ways: Record<Dismissal, string> = {
  tapped: 'after a tap',
  'mouse left on it': 'after a click of the mouse that stands in for a finger and stays on it',
}
for (let component of new Set(closers.map((control) => control.component))) {
  for (let theme of themes) {
    let rows = closers
      .filter((control) => control.component === component)
      .flatMap((control) =>
        dismissals.map((dismissal) => ({
          label: `${capital(control.name)}, ${moments[control.closes!]} ${ways[dismissal]}`,
          notes: sides.map((side) => {
            let shown = closings[`${id(control)}, ${dismissal}, ${theme}`]?.[side]?.shown
            return shown
              ? `${shown.ms}ms: fill ${shown.fill}, opacity ${Math.round(shown.opacity * 100)}%${shown.inView ? '' : ', outside the window'}`
              : ''
          }),
          shots: sides.map((side) => shots[[id(control), dismissal, 'closing', theme, side].join()]!),
        })),
      )
      .filter(({ shots }) => shots.every(Boolean))
    if (rows.length)
      writeFileSync(
        join(out, 'pairs', `${component}-closing-${theme}.webp`),
        await board(sheet, `390×844, ${theme}, touch, on the way out`, rows),
      )
  }
}
const version = browser.version()
await browser.close()

const builds = { shadcn: [...deployments], before: values['before-ref']!, after: values['after-ref']! }
const captured = `${new Date().toISOString()} in headless Chromium ${version}`
/** A line per reading keeps a file short and its changes readable. */
const save = (name: string, places: string[], from: Record<string, Partial<Record<Side, object>>>) =>
  writeFileSync(
    join(out, name),
    `${JSON.stringify({ captured, builds, failures: failures.sort() }, null, 1).slice(0, -2)},
 "readings": {\n${places
   .map(
     (place) =>
       `  ${JSON.stringify(place)}: {\n${sides
         .map((side) => `   "${side}": ${JSON.stringify(from[place]?.[side] ?? null)}`)
         .join(',\n')}\n  }`,
   )
   .join(',\n')}\n }\n}\n`,
  )
if (closers.length)
  save(
    'closing.json',
    closers.flatMap((control) =>
      dismissals.flatMap((dismissal) => themes.map((theme) => `${id(control)}, ${dismissal}, ${theme}`)),
    ),
    closings,
  )
if (!values.closing) {
  const places = controls.flatMap((control) =>
    (Object.keys(views) as View[]).flatMap((view) => themes.map((theme) => `${id(control)}, ${view} ${theme}`)),
  )
  save('hover.json', places, readings)

  const looks = ['fill', 'text', 'border', 'underline', 'opacity']
  const show = (state: Look | undefined) =>
    looks
      .filter((property) => state && property in state)
      .map((property) => `${property} ${state![property]}`)
      .join(', ')
  const both = (control: Control, view: View, side: Side, read: (reading: Reading) => string) => {
    let [light, dark] = themes.map((theme) => {
      let reading = readings[`${id(control)}, ${view} ${theme}`]?.[side]
      return reading ? read(reading) : '**not read**'
    })
    return light === dark ? light! : `${light}; dark: ${dark}`
  }
  /** What a tap leaves: the pointer's look on a control that can keep it, before the tap or after, or the fills on its way out. */
  const lingers = (reading: Reading) => {
    let left = show({ ...reading.states.hovered, ...reading.stays })
    let moved = (reading.fills ?? []).filter((fill) => fill !== reading.rest.fill)
    return [left || 'nothing', moved.length ? `on its way out, up to ${moved.at(-1)}` : ''].filter(Boolean).join('; ')
  }
  const same = (control: Control) =>
    themes.every((theme) => {
      let { before, after } = readings[`${id(control)}, desktop ${theme}`] ?? {}
      return before && after && JSON.stringify(before) === JSON.stringify(after)
    })
  const row = (cells: string[]) => `| ${cells.join(' | ')} |`
  const summary = [
    "# Controls with Button's hover look in rules of their own, beside shadcn’s Nova, before and after #1653",
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}, build ${builds.shadcn.join(', ')}. Before: ${builds.before}. After: ${builds.after}.`,
    '',
    '## By touch, at 390×844',
    '',
    'What the control keeps of a pointer left on it, before a tap and after it, against the same control without the pointer. A pick, an open state and the focus don’t count. A control that its tap takes away also lists the fill it reached on its way out.',
    '',
    '| Control | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...controls.map((control) => row([id(control), ...sides.map((side) => both(control, 'phone', side, lingers))])),
    '',
    'What the tap did:',
    '',
    '| Control | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...controls
      .filter(({ answer }) => answer)
      .map((control) => row([id(control), ...sides.map((side) => both(control, 'phone', side, (one) => one.works!))])),
    '',
    '## With the mouse and the keyboard, at 1280×800',
    '',
    'What the mouse changes, and whether hover, press, focus and Enter read the same before and after.',
    '',
    '| Control | shadcn | Before | After | Before and after |',
    '| --- | --- | --- | --- | --- |',
    ...controls.map((control) =>
      row([
        id(control),
        ...sides.map((side) => both(control, 'desktop', side, (one) => show(one.states.hover) || 'nothing')),
        same(control) ? 'the same' : '**differs**',
      ]),
    ),
    '',
  ]
  writeFileSync(join(out, 'summary.md'), summary.join('\n'))
}
console.log(`Wrote ${out} in ${Math.round((Date.now() - started) / 1000)}s`)
for (let failure of failures) console.log(`failed: ${failure}`)
if (failures.length) process.exitCode = 1
