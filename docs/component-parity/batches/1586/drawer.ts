// Compares how Drawer moves and measures in shadcn's Nova style and on two
// RemixCN builds, before and after #1586, in headless Chromium. shadcn's docs
// page draws Drawer in Rhea, so the reference is its own example page with the
// default preset, which is Nova. It pauses the drawer's real animations at
// fixed times as it opens, closes, turns around, settles after a swipe, snaps
// and stacks, so no value depends on the machine's speed. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1586/drawer.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes drawer.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, CDPSession, ElementHandle, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const reference = `${values.shadcn}/preview/base/drawer-example?preset=b0`
const urls: Record<Side, string> = {
  shadcn: reference,
  before: new URL('/docs/components/drawer/', values.before).href,
  after: new URL('/docs/components/drawer/', values.after).href,
}
const titles: Record<Side, string> = {
  shadcn: 'shadcn example (Nova)',
  before: 'RemixCN before',
  after: 'RemixCN after',
}
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]

/** Each example's card on shadcn's page and its preview on RemixCN's. RemixCN's nested one opens on the right on a wide window. */
const examples = {
  handle: { card: 'Swipe Handle', preview: 'DrawerWithSwipeHandle', trigger: () => /^down$/i },
  nested: {
    card: 'Nested',
    preview: 'DrawerNested',
    trigger: (viewport: Viewport) => (viewport.touch ? /^down$/i : /^right$/i),
  },
  snap: { card: 'Snap Points', preview: 'DrawerSnapPoints', trigger: () => /^open snap drawer$/i },
}
type Example = keyof typeof examples

type Values = Record<string, string>
type Table = 'motion' | 'turns' | 'swipes' | 'stack' | 'use' | 'styles' | 'overrides'
const tables: Record<Table, Record<string, Partial<Record<Side, string>>>> = {
  motion: {},
  turns: {},
  swipes: {},
  stack: {},
  use: {},
  styles: {},
  overrides: {},
}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const loadInter = (file: string) => {
  let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
  document.fonts.add(face)
  void face.load()
}

/** What one page reads: its side, window and theme, and where its values go. */
interface Visit {
  page: Page
  side: Side
  viewport: Viewport
  theme: Theme
  note(table: Table, property: string, value: string): void
}

type Phase = 'opening' | 'closing' | 'moving'
/** What the page keeps to read its animations, which installMotion() adds. */
interface Motion {
  /** Pauses the next motion as it starts, `at` milliseconds in, once each of `parts` moves. */
  hold(phase: Phase, parts: string[], at: number): void
  /** The held parts' looks and timing, or null until they move. */
  held(): { looks: Values; timing: Values } | null
  /** The looks at each time. The motion stays held. */
  sample(times: number[]): Values
  play(): void
  look(): Values
  /** What it still waits for, and what moved last, for an error. */
  waiting(): string
}
declare global {
  interface Window {
    motion1586: Motion
  }
}

/** Runs in the page: finds the drawers' own motion, holds it and reads it. */
function installMotion() {
  let caught: Animation[] = []
  let armed: { phase: Phase; parts: string[]; at: number } | null = null
  let popup = '[data-slot="drawer-popup"]'
  // The frontmost drawer is the panel, and the one right behind it is behind.
  let drawers = () =>
    [...document.querySelectorAll<HTMLElement>(popup)].filter((element) => element.getClientRects().length > 0)
  let partOf = (target: Element, pseudo: string | null) => {
    let open = drawers()
    let own = target.closest(popup)
    if (target.matches('[data-slot="drawer-overlay"]') || (pseudo === '::backdrop' && target === open[0]))
      return 'backdrop'
    if (pseudo || !own) return null
    let who = own === open.at(-1) ? 'panel' : own === open.at(-2) ? 'behind' : null
    if (!who || target === own) return who
    let inner = { 'drawer-content': 'content', 'drawer-swipe-handle': 'handle' }[
      (target as HTMLElement).dataset.slot ?? ''
    ]
    return inner ? `${who} ${inner}` : null
  }
  let animated = () =>
    document.getAnimations().flatMap((animation) => {
      let effect = animation.effect as KeyframeEffect | null
      let part = effect?.target ? partOf(effect.target, effect.pseudoElement) : null
      return part ? [{ animation, part, target: effect!.target as HTMLElement }] : []
    })
  let isClosing = (target: Element) =>
    target.matches('dialog') ? !target.hasAttribute('open') : target.hasAttribute('data-ending-style')
  let round = (value: number, digits = 1) => String(Number(value.toFixed(digits)))
  // How far a drawer is from its open place, in percent of its size.
  let away = (element: HTMLElement) => {
    let box = element.getBoundingClientRect()
    let vertical = element.dataset.swipeAxis === 'y'
    let moved = vertical ? innerHeight - box.bottom : innerWidth - box.right
    return (-moved / (vertical ? element.offsetHeight : element.offsetWidth)) * 100
  }
  let look = (): Values => {
    let open = drawers()
    let read: Values = {}
    let panel = open.at(-1)
    if (panel) read.panel = `${round(away(panel))}% away`
    let overlay = document.querySelector('[data-slot="drawer-overlay"]')
    let backdrop = overlay
      ? getComputedStyle(overlay)
      : open[0]?.matches('dialog')
        ? getComputedStyle(open[0], '::backdrop')
        : null
    if (backdrop) read.backdrop = `opacity ${round(Number(backdrop.opacity), 2)}`
    let behind = open.at(-2)
    if (behind) {
      let box = behind.getBoundingClientRect()
      let scale = behind.dataset.swipeAxis === 'y' ? box.width / behind.offsetWidth : box.height / behind.offsetHeight
      let body = behind.querySelector('[data-slot="drawer-content"]')!
      read.behind = `scale ${round(scale, 3)}, content opacity ${round(Number(getComputedStyle(body).opacity), 2)}`
    }
    return read
  }
  let seen: string[] = []
  let check = () => {
    if (armed) {
      let { phase, parts, at } = armed
      let found = animated().filter(
        ({ target, part }) =>
          phase === 'moving' ||
          part.startsWith('behind') ||
          isClosing(target.closest(popup) ?? target) === (phase === 'closing'),
      )
      if (found.length) seen = [...new Set(found.map(({ part }) => part))]
      // Parts may start a frame apart, so each waits as soon as it moves.
      for (let { animation } of found) {
        if (caught.includes(animation)) continue
        animation.pause()
        animation.currentTime = at
        caught.push(animation)
      }
      if (parts.every((part) => animated().some((one) => one.part === part && caught.includes(one.animation))))
        armed = null
    }
  }
  let watch = () => {
    check()
    requestAnimationFrame(watch)
  }
  requestAnimationFrame(watch)
  // A fast swipe closes in a few frames, so its motion is caught as it starts.
  document.addEventListener('transitionrun', check, true)
  let timing = () => {
    let read: Record<string, Set<string>> = {}
    for (let { animation, part } of animated()) {
      let moves = part === 'panel' || part === 'behind' ? /^(transform|translate|scale)$/ : /^opacity$/
      if (!caught.includes(animation) || !moves.test((animation as CSSTransition).transitionProperty)) continue
      let { duration, easing } = animation.effect!.getTiming()
      ;(read[part] ??= new Set()).add(`${round(Number(duration), 0)}ms ${easing}`)
    }
    return Object.fromEntries(Object.entries(read).map(([part, found]) => [part, [...found].join(' and ')]))
  }
  window.motion1586 = {
    hold(phase, parts, at) {
      caught = []
      armed = { phase, parts, at }
    },
    held: () => (caught.length && !armed ? { looks: look(), timing: timing() } : null),
    sample(times) {
      let read: Values = {}
      for (let time of times) {
        for (let animation of caught) animation.currentTime = time
        for (let [part, value] of Object.entries(look())) read[`${part} at ${time}ms`] = value
      }
      return read
    },
    play() {
      for (let animation of caught) if (animation.playState === 'paused') animation.play()
      caught = []
    },
    look,
    waiting: () => JSON.stringify({ armed, seen, open: drawers().length }),
  }
}

const hold = (page: Page, phase: Phase, parts: string[], at = 0) =>
  page.evaluate(([phase, parts, at]) => window.motion1586.hold(phase, parts, at), [phase, parts, at] as const as [
    Phase,
    string[],
    number,
  ])
async function held(page: Page) {
  await page
    .waitForFunction(() => window.motion1586.held())
    .catch(async (cause: unknown) => {
      let waiting = await page.evaluate(() => window.motion1586.waiting())
      throw new Error(`nothing moved: ${waiting}`, { cause })
    })
  return (await page.evaluate(() => window.motion1586.held()))!
}
const settle = (page: Page) =>
  page.evaluate(async () => {
    window.motion1586.play()
    let frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frames()
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1500)),
    ])
    await frames()
  })

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function visit(
  browser: Browser,
  side: Side,
  viewport: Viewport,
  theme: Theme,
  job: (visit: Visit) => Promise<void>,
) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  try {
    if (side !== 'shadcn') await context.addInitScript(loadInter, inter)
    let page = await context.newPage()
    page.setDefaultTimeout(12_000)
    let response = await page.goto(urls[side], { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(String(response?.status()))
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates without a mark to wait for.
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
    await page.evaluate(installMotion)
    await job({
      page,
      side,
      viewport,
      theme,
      note: (table, property, value) =>
        void ((tables[table][`${property} | ${viewport.name} ${theme}`] ??= {})[side] = value),
    })
  } catch (error) {
    throw new Error(`${job.name} on ${side}, ${viewport.name} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** An example's trigger itself, since an open drawer hides it from the roles a locator searches. */
async function triggerOf({ page, side, viewport }: Visit, example: Example) {
  let { card, preview, trigger } = examples[example]
  let scope =
    side === 'shadcn'
      ? page
          .locator('div')
          .filter({ has: page.getByText(card, { exact: true }) })
          .filter({ has: page.locator('[data-slot="drawer-trigger"]') })
          .last()
      : page.locator(`[data-docs-example="${preview}"] [data-docs-preview]`)
  let button =
    side === 'shadcn'
      ? scope.locator('[data-slot="drawer-trigger"]').filter({ hasText: trigger(viewport) })
      : scope.locator('button').filter({ visible: true })
  let found = (await button.first().elementHandle()) as ElementHandle<HTMLElement> | null
  if (!found) throw new Error(`no trigger of ${card}`)
  return found
}

/** Presses a control as a reader does: Enter on the desktop, a tap on the phone. */
async function press({ page, viewport }: Visit, control: ElementHandle<HTMLElement>) {
  await control.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (viewport.touch) return control.tap()
  await control.focus()
  await page.keyboard.press('Enter')
}

const drawersOf = (page: Page) => page.locator('[data-slot="drawer-popup"]').filter({ visible: true })
const isOpen = async (page: Page) => ((await drawersOf(page).count()) ? 'open' : 'closed')
async function openExample(on: Visit, example: Example) {
  let trigger = await triggerOf(on, example)
  await press(on, trigger)
  await drawersOf(on.page).last().waitFor()
  await settle(on.page)
  return trigger
}

/** Runs in the page: what has focus. */
function readFocus() {
  let active = document.activeElement
  if (!active || active === document.body) return 'the page'
  if (active.matches('[data-slot="drawer-popup"]')) return 'the drawer'
  return active.matches('[data-slot="drawer-trigger"], [aria-expanded]')
    ? 'its trigger'
    : active.textContent!.trim() || active.localName
}

type Point = { x: number; y: number }
/**
 * A drag of the frontmost handle by `distance` toward its edge, with the mouse
 * on the desktop and a finger on the phone. Its return lets go. A slow one
 * stamps its moves 60ms apart and a fast one 16ms, so its speed doesn't depend
 * on the machine's.
 */
async function drag({ page, viewport }: Visit, distance: number, { steps = 12, fast = false } = {}) {
  let panel = drawersOf(page).last()
  let box = (await panel.boundingBox())!
  let vertical = (await panel.getAttribute('data-swipe-axis')) === 'y'
  let at = (step: number): Point => {
    let moved = 8 + (distance * step) / steps
    return vertical ? { x: box.x + box.width / 2, y: box.y + moved } : { x: box.x + moved, y: box.y + box.height / 2 }
  }
  let cdp: CDPSession = await page.context().newCDPSession(page)
  let pace = fast ? 16 : 60
  let start = Date.now() - pace * (steps + 1)
  let send = (kind: 'Start' | 'Move' | 'End', step: number) => {
    let timestamp = (start + pace * (kind === 'End' ? step + 0.5 : step)) / 1000
    if (viewport.touch) {
      let touchPoints = kind === 'End' ? [] : [at(step)]
      return cdp.send('Input.dispatchTouchEvent', { type: `touch${kind}`, touchPoints, timestamp })
    }
    let type = ({ Start: 'mousePressed', Move: 'mouseMoved', End: 'mouseReleased' } as const)[kind]
    return cdp.send('Input.dispatchMouseEvent', {
      type,
      ...at(step),
      button: 'left',
      buttons: kind === 'End' ? 0 : 1,
      clickCount: kind === 'Move' ? 0 : 1,
      timestamp,
    })
  }
  if (!viewport.touch) await page.mouse.move(at(0).x, at(0).y)
  // Each send waits for its frame, so the browser doesn't join two moves into one.
  await send('Start', 0)
  for (let step = 1; step <= steps; step++) {
    await send('Move', step)
  }
  let release = async () => {
    await send('End', steps)
    await cdp.detach()
  }
  return release
}

const times = [0, 50, 100, 200, 300]
const both = ['panel', 'backdrop']

/** The motion itself, turned around partway, and the ways to close it. */
async function readMotion(on: Visit) {
  let { page, note, viewport } = on
  let take = async (phase: string) => {
    for (let [part, value] of Object.entries((await held(page)).timing)) note('motion', `${phase}, ${part}`, value)
    let read = await page.evaluate((times) => window.motion1586.sample(times), times)
    for (let [part, value] of Object.entries(read)) note('motion', `${phase}, ${part}`, value)
    await page.evaluate(() => window.motion1586.sample([0]))
    await settle(page)
  }
  let trigger = await triggerOf(on, 'handle')
  await hold(page, 'opening', both)
  await press(on, trigger)
  await take('Opens')
  note('use', 'First focus', await page.evaluate(readFocus))
  await hold(page, 'closing', both)
  await page.keyboard.press('Escape')
  await take('Closes')
  note('use', 'Escape', `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)

  await hold(page, 'opening', both, 50)
  await press(on, trigger)
  let from = await held(page)
  await hold(page, 'closing', both)
  await page.keyboard.press('Escape')
  let to = await held(page)
  note('turns', 'Escape 50ms into opening, panel', `from ${from.looks.panel} to ${to.looks.panel}, ${to.timing.panel}`)
  await settle(page)
  note('turns', 'Escape 50ms into opening, then', `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)

  await press(on, trigger)
  await drawersOf(page).last().waitFor()
  await settle(page)
  await hold(page, 'closing', both, 50)
  await page.keyboard.press('Escape')
  from = await held(page)
  await hold(page, 'opening', both)
  await trigger.focus()
  await page.keyboard.press('Enter')
  to = await held(page)
  note(
    'turns',
    'Opened again 50ms into closing, panel',
    `from ${from.looks.panel} to ${to.looks.panel}, ${to.timing.panel}`,
  )
  await settle(page)
  note('turns', 'Opened again 50ms into closing, then', await isOpen(page))

  if (viewport.touch) await page.touchscreen.tap(8, 60)
  else await page.mouse.click(8, 60)
  await settle(page)
  note('use', 'A press outside', `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)
}

/** What a swipe's end does: a short one settles, a fast one and a long one close. */
async function readSwipes(on: Visit) {
  let { page, note } = on
  await openExample(on, 'handle')
  let release = await drag(on, 60)
  note(
    'swipes',
    'While a slow 60px drag moves it, panel',
    await page.evaluate(() => {
      let panel = document.querySelector<HTMLElement>('[data-slot="drawer-popup"][data-swiping]')!
      let moved = Math.round(panel.getBoundingClientRect().bottom - innerHeight)
      return `${moved}px down, transitions ${getComputedStyle(panel).transitionDuration.split(', ')[0]}`
    }),
  )
  await hold(page, 'moving', ['panel'])
  await release()
  note('swipes', 'A slow 60px drag, let go, panel', (await held(page)).timing.panel!)
  await settle(page)
  note('swipes', 'A slow 60px drag, then', await isOpen(page))
  let close = async (name: string, distance: number, options: { steps?: number; fast?: boolean }) => {
    // Waiting for the close before the drag keeps the release right behind the last move.
    await hold(page, 'closing', both)
    await (
      await drag(on, distance, options)
    )()
    let { timing } = await held(page)
    for (let part of both) note('swipes', `${name}, ${part}`, timing[part]!)
    await settle(page)
    note('swipes', `${name}, then`, `${await isOpen(page)}, focus on ${await page.evaluate(readFocus)}`)
  }
  await close('A fast 160px flick', 160, { steps: 5, fast: true })
  await openExample(on, 'handle')
  await close('A slow drag past half', 300, {})
}

/** Snap points: where it opens, a drag to the full height and back, and a flick that closes it. */
async function readSnaps(on: Visit) {
  let { page, note, viewport } = on
  let shown = () =>
    drawersOf(page)
      .last()
      .evaluate((panel) => `${Math.round(innerHeight - panel.getBoundingClientRect().top)}px of it shows`)
  await openExample(on, 'snap')
  note('swipes', 'Snap points, opens', await shown())
  for (let [name, distance] of [
    ['dragged up', -(viewport.height * 0.35)],
    ['dragged back down', viewport.height * 0.25],
  ] as const) {
    let release = await drag(on, distance)
    await hold(page, 'moving', ['panel'])
    await release()
    note('swipes', `Snap points, ${name}, panel`, (await held(page)).timing.panel!)
    await settle(page)
    note(
      'swipes',
      `Snap points, ${name}, then`,
      name === 'dragged up'
        ? (await drawersOf(page).last().getAttribute('data-expanded')) === null
          ? 'at the peek'
          : 'at the full height'
        : await shown(),
    )
  }
  await hold(page, 'closing', ['panel'])
  await (
    await drag(on, 200, { steps: 5, fast: true })
  )()
  await held(page)
  await settle(page)
  note('swipes', 'Snap points, flicked down, then', await isOpen(page))
}

/** The stack: the drawer behind as one opens in front of it, follows its swipe, and comes back. */
async function readStack(on: Visit) {
  let { page, note, viewport } = on
  await openExample(on, 'nested')
  let next = (await drawersOf(page)
    .last()
    .getByRole('button', { name: /nested/i })
    .elementHandle()) as ElementHandle<HTMLElement>
  let behind = ['behind', 'behind content', 'panel']
  await hold(page, 'opening', behind)
  await press(on, next)
  let { timing } = await held(page)
  // RemixCN's nested example shows its handle only on a narrow window.
  for (let part of viewport.touch ? [...behind, 'behind handle'] : behind)
    note('stack', `One opens in front, ${part}`, timing[part] ?? 'does not move')
  await settle(page)
  note('stack', 'One in front, the drawer behind', (await page.evaluate(() => window.motion1586.look())).behind!)
  // The front drawer has no handle, so only a touch drags it.
  if (viewport.touch) {
    let release = await drag(on, 60)
    note(
      'stack',
      'The front one dragged 60px, the drawer behind',
      await drawersOf(page)
        .first()
        .evaluate((panel) => {
          let body = getComputedStyle(panel.querySelector('[data-slot="drawer-content"]')!)
          return `transitions ${getComputedStyle(panel).transitionDuration.split(', ')[0]}, its content fades in ${body.transitionDuration.split(', ')[0]}`
        }),
    )
    await hold(page, 'moving', ['panel', 'behind'])
    await release()
    ;({ timing } = await held(page))
    note('stack', 'The front one let go, panel', timing.panel!)
    note('stack', 'The front one let go, behind', timing.behind!)
    await settle(page)
    note('stack', 'The front one let go, then', `${await drawersOf(page).count()} open`)
  }
  await page.keyboard.press('Escape')
  await settle(page)
  note('stack', 'Escape, then', `${await drawersOf(page).count()} open, focus on ${await page.evaluate(readFocus)}`)
}

/** Runs in the page: the drawer's and its parts' measures, with colors as sRGB. */
function readPanel(panel: Element): Values {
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
  let part = (slot: string) => panel.querySelector(`[data-slot="drawer-${slot}"]`)!
  let own = getComputedStyle(panel)
  let overlay = document.querySelector('[data-slot="drawer-overlay"]')
  let backdrop = overlay ? getComputedStyle(overlay) : getComputedStyle(panel, '::backdrop')
  let bar = getComputedStyle(part('swipe-handle'), '::after')
  let header = getComputedStyle(part('header'))
  let text = (slot: string) => {
    let { fontSize, lineHeight, fontWeight, color, textAlign } = getComputedStyle(part(slot))
    return `${fontSize}/${lineHeight} ${fontWeight} ${rgb(color)}, ${textAlign === 'start' ? 'left' : textAlign}`
  }
  let drawn = Number.parseFloat(bar.borderTopWidth) > 0
  return {
    width: px(panel.getBoundingClientRect().width),
    corners: own.borderRadius,
    border: ['Top', 'Right', 'Bottom', 'Left']
      .map((edge) => own.getPropertyValue(`border-${edge.toLowerCase()}-width`))
      .join(' '),
    'border color': rgb(own.borderTopColor),
    shadow: own.boxShadow.replaceAll(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?/g, '') || 'none',
    fill: rgb(own.backgroundColor),
    'text color': rgb(own.color),
    'backdrop fill': rgb(backdrop.backgroundColor),
    'backdrop blur': backdrop.backdropFilter,
    'handle area': `${px(part('swipe-handle').getBoundingClientRect().width)} × ${px(part('swipe-handle').getBoundingClientRect().height)}`,
    'handle bar': `${bar.width} × ${drawn ? bar.borderTopWidth : bar.height}`,
    'handle bar color': rgb(drawn ? bar.borderTopColor : bar.backgroundColor),
    'header gap': header.rowGap,
    'header padding': header.padding,
    'title to description': px(
      part('description').getBoundingClientRect().top - part('title').getBoundingClientRect().bottom,
    ),
    title: text('title'),
    description: text('description'),
  }
}

/** Runs in the page: the computed motion of an open drawer and its backdrop. */
function readTiming(panel: Element) {
  let read = ({ transitionDuration, transitionTimingFunction }: CSSStyleDeclaration) =>
    `${Math.round(Number.parseFloat(transitionDuration) * 1000)}ms ${transitionTimingFunction}`
  let overlay = document.querySelector('[data-slot="drawer-overlay"]')
  return {
    panel: read(getComputedStyle(panel)),
    backdrop: read(overlay ? getComputedStyle(overlay) : getComputedStyle(panel, '::backdrop')),
  }
}

/** The open drawer's looks, its pictures, and what the width, reduced motion, forced colors and an app's values change. */
async function readLooks(on: Visit) {
  let { page, side, viewport, theme, note } = on
  let picture = async (state: string) => {
    ;(shots[`${state}, ${viewport.name} ${theme}`] ??= {})[side] = await page.screenshot({ scale: 'css' })
  }
  let trigger = await triggerOf(on, 'handle')
  await hold(page, 'opening', both, 50)
  await press(on, trigger)
  await held(page)
  await picture('Drawer opening at 50ms')
  await settle(page)
  let panel = drawersOf(page).last()
  for (let [name, value] of Object.entries(await panel.evaluate(readPanel))) note('styles', `Open, ${name}`, value)
  await picture('Drawer open')

  for (let width of [767, 768]) {
    await page.setViewportSize({ width, height: viewport.height })
    await settle(page)
    let read = await panel.evaluate(readPanel)
    for (let name of ['handle bar', 'header gap', 'title to description'])
      note('styles', `Open at ${width}px, ${name}`, read[name]!)
  }
  await page.setViewportSize({ width: viewport.width, height: viewport.height })
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
  await settle(page)
  for (let [part, value] of Object.entries(await panel.evaluate(readTiming)))
    note('motion', `Reduced motion, ${part}`, value)
  await page.emulateMedia({ colorScheme: theme, reducedMotion: null, forcedColors: 'active' })
  await settle(page)
  for (let [part, value] of Object.entries(await panel.evaluate(readTiming)))
    note('motion', `Forced colors, ${part}`, value)
  await picture('Drawer in forced colors')
  await page.emulateMedia({ colorScheme: theme, forcedColors: null })
  if (side !== 'shadcn') {
    for (let [name, css] of [
      ['--duration-normal: 300ms', ':root { --duration-normal: 300ms }'],
      ['--ease-out: linear', ':root { --ease-out: linear }'],
      ['A curve in @layer app', '@layer app { dialog, dialog::backdrop { transition-timing-function: linear } }'],
    ] as const) {
      let style = await page.addStyleTag({ content: css })
      for (let [part, value] of Object.entries(await panel.evaluate(readTiming)))
        note('overrides', `${name}, ${part}`, value)
      await style.evaluate((element) => (element as Element).remove())
    }
  }
  await page.keyboard.press('Escape')
  await settle(page)
  await openExample(on, 'nested')
  let close = drawersOf(page).last().getByRole('button', { name: 'Close' })
  await page.keyboard.press('Shift')
  await close.focus()
  await settle(page)
  note(
    'styles',
    'Focused Close button',
    await close.evaluate((element) => {
      let { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(element)
      let ring = /(?:^|\D)3px/.test(boxShadow) ? '3px ring' : 'no ring'
      return `${outlineStyle === 'none' ? 'no outline' : `${outlineWidth} outline`}, ${ring}`
    }),
  )
  await picture('Drawer with a focused button')
}

/** Draws the three sides' pictures of one state beside each other, at one scale. */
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
        canvas.height = 76 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 20px sans-serif'
        context.fillText(caption, gap, 30)
        context.font = '18px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 62)
          context.drawImage(image, left, 76)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: name,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(',', '').replaceAll(' ', '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
// The theme changes no motion, so only the looks run in both.
const jobs = viewports.flatMap((viewport) =>
  sides.flatMap((side) =>
    [readMotion, readSwipes, readSnaps, readStack, readLooks]
      // --only runs one kind of reading, to look into it.
      .filter((job) => !values.only || job.name === values.only)
      .flatMap((job) =>
        themes
          .filter((theme) => theme === 'light' || job === readLooks)
          .map((theme) => () => visit(browser, side, viewport, theme, job)),
      ),
  ),
)
const failures: string[] = []
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)
if (failures.length) {
  await browser.close()
  throw new Error(`${failures.length} readings failed:\n${failures.join('\n')}`)
}
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const places = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
writeFileSync(
  join(out, 'drawer.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...tables,
    },
    null,
    1,
  )}\n`,
)

/** A table's rows, with the sizes and themes that read alike on one line. */
function lines(table: Table) {
  let joined = new Map<string, string[]>()
  let read = new Map<string, Set<string>>()
  for (let [id, { shadcn = '—', before = '—', after = '—' }] of Object.entries(tables[table]).sort(([left], [right]) =>
    left.localeCompare(right, 'en', { numeric: true }),
  )) {
    let [property, place] = id.split(' | ') as [string, string]
    let verdict = [
      before === after ? 'unchanged' : 'changed',
      shadcn === '—' ? '' : shadcn === after ? 'same as shadcn' : 'differs from shadcn',
    ]
    let key = [property, shadcn, before, after, verdict.filter(Boolean).join(', ')].join('|')
    joined.set(key, [...(joined.get(key) ?? []), place])
    read.set(property, (read.get(property) ?? new Set()).add(place))
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = key.split('|')
    let where = places.filter((place) => at.includes(place))
    return `| ${property} | ${where.length === read.get(property!)!.size ? 'all read' : where.join(', ')} | ${cells.join(' | ')} |`
  })
}
const section = (title: string, text: string, table: Table) => [
  `## ${title}`,
  '',
  text,
  '',
  '| What | Size and theme | shadcn Nova | Before | After | Result |',
  '| --- | --- | --- | --- | --- | --- |',
  ...lines(table),
  '',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Drawer's motion and sizes beside shadcn's Nova, before and after #1586",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section(
      'Motion',
      'The bottom drawer with a swipe handle. "Opens" and "Closes" read the real animations, paused at each time, with how far the panel still is from its open place. The rest is the computed style of the open drawer. Read in light, apart from the computed styles.',
      'motion',
    ),
    ...section('Turned around partway', 'What the panel does as one motion takes over from the other.', 'turns'),
    ...section('Swipes and snap points', 'With the mouse on the desktop and by touch on the phone.', 'swipes'),
    ...section(
      'Nested drawers',
      'Two drawers on the right on the desktop and at the bottom on the phone. "Behind" is the first one.',
      'stack',
    ),
    ...section('Closing and focus', 'Opened with Enter on the desktop and a tap on the phone.', 'use'),
    ...section('Sizes, spacing, borders and colors', 'The bottom drawer with a swipe handle.', 'styles'),
    ...section("An app's own values", 'Set on the page while the drawer is open.', 'overrides'),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
