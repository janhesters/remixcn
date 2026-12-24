// Compares how Dialog and Alert Dialog move on shadcn's live docs pages, which
// draw them in Nova, and on two RemixCN builds, before and after #1585, in
// headless Chromium. It pauses the panel's and the backdrop's real animations
// at fixed times as the dialog opens and closes, turns them around halfway,
// closes the dialog each way, and reads and pictures the open panel. It also
// reads the motion of what shares Dialog's styles: Sheet, the Sidebar's sheet,
// Drawer, Command and Sidebar 13. It reaches ui.shadcn.com, so no check lane
// runs it.
//
// Usage: node docs/component-parity/batches/1585/dialogs.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes dialogs.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContextOptions, ElementHandle, Locator, Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn docs (Nova)', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]

/** The two dialogs, by their lead demo's trigger. A press outside leaves an alert dialog open. */
const dialogs = [
  {
    name: 'Dialog',
    shadcn: '/docs/components/base/dialog',
    remixcn: '/docs/components/dialog/',
    trigger: 'Open Dialog',
    confirm: 'Save changes',
  },
  {
    name: 'Alert Dialog',
    shadcn: '/docs/components/base/alert-dialog',
    remixcn: '/docs/components/alert-dialog/',
    trigger: 'Show Dialog',
    confirm: 'Continue',
  },
] as const
type Dialog = (typeof dialogs)[number]

/** What shares Dialog's styles. Sidebar's sheet shows only on the phone. */
const users: { name: string; shadcn: string; remixcn: string; trigger: string | RegExp; only?: string }[] = [
  { name: 'Sheet', shadcn: '/docs/components/base/sheet', remixcn: '/docs/components/sheet/', trigger: /^open$/i },
  {
    name: 'Sidebar 07',
    shadcn: '/preview/base/sidebar-07?preset=b0',
    remixcn: '/blocks/view/sidebar-07/',
    trigger: 'Toggle Sidebar',
    only: 'phone',
  },
  {
    name: 'Drawer',
    shadcn: '/docs/components/base/drawer',
    remixcn: '/docs/components/drawer/',
    trigger: 'Open Drawer',
  },
  {
    name: 'Command',
    shadcn: '/docs/components/base/command',
    remixcn: '/docs/components/command/',
    trigger: 'Open Menu',
  },
  {
    name: 'Sidebar 13',
    shadcn: '/preview/base/sidebar-13?preset=b0',
    remixcn: '/blocks/view/sidebar-13/',
    trigger: 'Open Dialog',
  },
]

type Values = Record<string, string>
type Row = Partial<Record<Side, string>>
const tables: Record<'motion' | 'turns' | 'styles' | 'use' | 'users' | 'overrides', Record<string, Row>> = {
  motion: {},
  turns: {},
  styles: {},
  use: {},
  users: {},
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

function note(table: keyof typeof tables, side: Side, viewport: Viewport, theme: Theme, read: Values) {
  for (let [property, value] of Object.entries(read))
    (tables[table][`${property} | ${viewport.name} ${theme}`] ??= {})[side] = value
}

const under = (prefix: string, read: Values) =>
  Object.fromEntries(Object.entries(read).map(([key, value]) => [`${prefix}, ${key}`, value]))

const panels: Record<'shadcn' | 'remixcn', string> = {
  shadcn:
    '[data-slot="dialog-content"], [data-slot="alert-dialog-content"], [data-slot="sheet-content"], [data-slot="drawer-content"], [data-slot="drawer-popup"], [data-slot="sidebar"][data-mobile="true"]',
  remixcn: 'dialog',
}
const overlays =
  '[data-slot="dialog-overlay"], [data-slot="alert-dialog-overlay"], [data-slot="sheet-overlay"], [data-slot="drawer-overlay"]'
const siteOf = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')
const panelOf = (page: Page, side: Side) =>
  page.locator(side === 'shadcn' ? panels.shadcn : 'dialog[open]').filter({ visible: true })

/** What the page keeps to read its animations, which installMotion() adds. */
interface Motion {
  /** Pauses the next opening or closing as it starts, `at` milliseconds in. */
  hold(closing: boolean, at: number): void
  /** The held panel's and backdrop's looks, or null until both move. */
  held(): Values | null
  /** The looks at each time, then the motion plays on from its start. */
  sample(times: number[]): Values
  play(): void
  timing(): Values
}

/** Runs in the page: finds the panel's and the backdrop's own opening or closing motion and holds it. */
function installMotion({ panels, overlays }: { panels: string; overlays: string }) {
  let caught: Animation[] = []
  let armed: { closing: boolean; at: number } | null = null
  let part = (animation: Animation) => {
    let effect = animation.effect as KeyframeEffect | null
    let target = effect?.target
    if (!target) return null
    if (effect!.pseudoElement === '::backdrop' && target.matches('dialog')) return 'backdrop'
    if (effect!.pseudoElement) return null
    return target.matches(overlays) ? 'backdrop' : target.matches(panels) ? 'panel' : null
  }
  // With display and overlay held too, a closing <dialog> stays up while its other motion waits.
  let moves = (animation: Animation) =>
    animation instanceof CSSAnimation ||
    ['opacity', 'scale', 'display', 'overlay'].includes((animation as CSSTransition).transitionProperty)
  let isClosing = (target: Element) =>
    target.matches('dialog') ? !target.hasAttribute('open') : !target.hasAttribute('data-open')
  let round = (value: number) => String(Math.round(value * 100) / 100)
  let look = (): Values => {
    let read: Values = {}
    for (let animation of caught) {
      let { target, pseudoElement } = animation.effect as KeyframeEffect
      let style = getComputedStyle(target!, pseudoElement)
      let grown = style.scale === 'none' ? 1 : Number.parseFloat(style.scale)
      if (style.transform !== 'none') grown *= new DOMMatrix(style.transform).a
      let name = part(animation)!
      read[name] = `opacity ${round(Number(style.opacity))}${name === 'panel' ? `, scale ${round(grown)}` : ''}`
    }
    return read
  }
  let watch = () => {
    if (armed) {
      let { closing, at } = armed
      let found = document.getAnimations().filter((animation) => {
        let name = part(animation)
        return name && moves(animation) && isClosing((animation.effect as KeyframeEffect).target!) === closing
      })
      if (new Set(found.map(part)).size === 2) {
        armed = null
        caught = found
        for (let animation of caught) {
          animation.pause()
          animation.currentTime = at
        }
      }
    }
    requestAnimationFrame(watch)
  }
  requestAnimationFrame(watch)
  let motion: Motion = {
    hold(closing, at) {
      caught = []
      armed = { closing, at }
    },
    held: () => (caught.length ? look() : null),
    sample(times) {
      let read: Values = {}
      for (let time of times) {
        for (let animation of caught) animation.currentTime = time
        for (let [name, value] of Object.entries(look())) read[`${name} at ${time}ms`] = value
      }
      for (let animation of caught) animation.currentTime = 0
      motion.play()
      return read
    },
    play() {
      for (let animation of caught) if (animation.playState === 'paused') animation.play()
      caught = []
    },
    timing() {
      let read: Record<string, Set<string>> = {}
      for (let animation of caught) {
        let effect = animation.effect as KeyframeEffect
        let { duration, easing } = effect.getTiming()
        let curve = animation instanceof CSSAnimation ? effect.getKeyframes()[0]!.easing : easing
        ;(read[part(animation)!] ??= new Set()).add(`${round(Number(duration))}ms ${curve}`)
      }
      return Object.fromEntries(Object.entries(read).map(([name, found]) => [name, [...found].join(' and ')]))
    },
  }
  ;(window as unknown as { motion1585: Motion }).motion1585 = motion
}

const motionIn = <Result>(page: Page, use: (motion: Motion) => Result) =>
  page.evaluate(`(${use.toString()})(window.motion1585)`) as Promise<Result>
const hold = (page: Page, closing: boolean, at: number) =>
  page.evaluate(([closing, at]) => (window as unknown as { motion1585: Motion }).motion1585.hold(closing, at), [
    closing,
    at,
  ] as const)
async function held(page: Page) {
  await page.waitForFunction(() => (window as unknown as { motion1585: Motion }).motion1585.held())
  return (await motionIn(page, (motion) => motion.held()))!
}

/** Runs in the page: the computed motion of an open panel and its backdrop. */
function readTiming(panel: Element, overlays: string): Values {
  let read = (element: Element | null, pseudo?: string) => {
    if (!element) return 'not there'
    let style = getComputedStyle(element, pseudo)
    let [duration, curve] =
      style.animationName !== 'none'
        ? [style.animationDuration, style.animationTimingFunction]
        : [style.transitionDuration, style.transitionTimingFunction]
    let seconds = [...new Set(duration.split(', '))].map(
      (value) => `${Math.round(Number.parseFloat(value) * 1e5) / 100}ms`,
    )
    let curves = [...new Set(curve.split(/, (?![^(]*\))/))]
    return `${seconds.join(' and ')} ${curves.join(' and ')}`
  }
  let native = panel.matches('dialog')
  return {
    panel: read(panel),
    backdrop: native ? read(panel, '::backdrop') : read(document.querySelector(overlays)),
  }
}

/** Runs in the page: the panel's and its parts' measures, with colors as sRGB. */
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
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let ring = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let border = (style: CSSStyleDeclaration) =>
    style.borderTopStyle === 'none' || style.borderTopWidth === '0px'
      ? 'none'
      : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`
  let origin = panel.getBoundingClientRect()
  let own = getComputedStyle(panel)
  let read: Values = {
    'panel size': `${px(origin.width)} × ${px(origin.height)}`,
    'panel padding': own.padding,
    'panel gap': own.rowGap,
    'panel radius': own.borderRadius,
    'panel border': border(own),
    'panel ring': ring(own.boxShadow),
    'panel fill': rgb(own.backgroundColor),
    'panel text': rgb(own.color),
  }
  let backdrop = panel.matches('dialog')
    ? getComputedStyle(panel, '::backdrop')
    : getComputedStyle(document.querySelector('[data-slot$="dialog-overlay"]')!)
  read['backdrop fill'] = rgb(backdrop.backgroundColor)
  read['backdrop filter'] = backdrop.backdropFilter
  for (let name of ['header', 'title', 'description', 'footer']) {
    let box = panel.querySelector(`[data-slot$="dialog-${name}"]`)?.getBoundingClientRect()
    if (box)
      read[`${name} size and place`] =
        `${px(box.width)} × ${px(box.height)} at ${px(box.x - origin.x)}, ${px(box.y - origin.y)}`
  }
  return read
}

/** Runs in the page: what the focused element is, and its focus mark. */
function readFocus() {
  let active = document.activeElement
  if (!active || active === document.body) return 'the page'
  if (active.matches('dialog, [role="dialog"], [role="alertdialog"]')) return 'the panel'
  if (active.matches('input')) return `the field "${active.getAttribute('name') ?? active.id}"`.toLowerCase()
  return active.textContent?.trim() || active.localName
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1500)),
    ])
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function withPage(
  browser: Browser,
  side: Side,
  viewport: Viewport,
  theme: Theme,
  page: { shadcn: string; remixcn: string },
  job: (page: Page) => Promise<void>,
  options: BrowserContextOptions = {},
) {
  let path = page[siteOf(side)]
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    ...options,
  })
  try {
    if (side !== 'shadcn') await context.addInitScript(loadInter, inter)
    let opened = await context.newPage()
    opened.setDefaultTimeout(10_000)
    let response = await opened.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(String(response?.status()))
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await opened.evaluate(() => document.fonts.ready)
    // shadcn's page and the blocks hydrate without a mark to wait for.
    if (side === 'shadcn' || path.startsWith('/blocks/')) await opened.waitForTimeout(2000)
    else await opened.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
    await opened.evaluate(installMotion, { panels: panels[siteOf(side)], overlays })
    await job(opened)
  } catch (error) {
    throw new Error(`${side} ${path}, ${viewport.name} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** The trigger itself, since an open dialog hides it from the roles a locator searches. */
async function triggerOf(page: Page, name: string | RegExp) {
  let found = page
    .getByRole('button', { name, exact: typeof name === 'string' })
    .filter({ visible: true })
    .first()
  await found.waitFor()
  return (await found.elementHandle()) as ElementHandle<HTMLElement>
}

/** Presses a trigger as a reader does: Enter on the desktop, a tap on the phone. */
async function press(page: Page, viewport: Viewport, trigger: ElementHandle<HTMLElement>) {
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (viewport.touch) await trigger.tap()
  else {
    await trigger.focus()
    await page.keyboard.press('Enter')
  }
}

const isOpen = async (page: Page, side: Side) => ((await panelOf(page, side).count()) ? 'open' : 'closed')

const times = [0, 25, 50, 75]

/** The motion itself: its time and curve, and how far along it is at fixed times. */
async function readMotion(browser: Browser, side: Side, viewport: Viewport, theme: Theme, dialog: Dialog) {
  await withPage(browser, side, viewport, theme, dialog, async (page) => {
    let trigger = await triggerOf(page, dialog.trigger)
    let take = async (phase: string) => {
      await held(page)
      note(
        'motion',
        side,
        viewport,
        theme,
        under(`${dialog.name} ${phase}`, await motionIn(page, (motion) => motion.timing())),
      )
      let read = await page.evaluate(
        (times) => (window as unknown as { motion1585: Motion }).motion1585.sample(times),
        times,
      )
      note('motion', side, viewport, theme, under(`${dialog.name} ${phase}`, read))
      await settle(page)
    }
    await hold(page, false, 0)
    await press(page, viewport, trigger)
    await take('opens')
    await hold(page, true, 0)
    await page.keyboard.press('Escape')
    await take('closes')

    // Closing it halfway through its opening, and opening it halfway through its closing.
    await hold(page, false, 50)
    await press(page, viewport, trigger)
    let opening = await held(page)
    await hold(page, true, 0)
    await page.keyboard.press('Escape')
    let turned = await held(page)
    let step = (from: Values, to: Values) => `from ${from.panel} to ${to.panel}`
    note('turns', side, viewport, theme, { [`${dialog.name}, Escape halfway open: the panel`]: step(opening, turned) })
    await motionIn(page, (motion) => motion.play())
    await settle(page)
    note('turns', side, viewport, theme, {
      [`${dialog.name}, Escape halfway open: then`]: `${await isOpen(page, side)}, focus on ${await page.evaluate(readFocus)}`,
    })

    await press(page, viewport, trigger)
    await panelOf(page, side).waitFor()
    await settle(page)
    await hold(page, true, 50)
    await page.keyboard.press('Escape')
    let closing = await held(page)
    await hold(page, false, 0)
    await trigger.focus()
    await page.keyboard.press('Enter')
    let returned = await held(page)
    note('turns', side, viewport, theme, {
      [`${dialog.name}, opened again halfway closed: the panel`]: step(closing, returned),
    })
    await motionIn(page, (motion) => motion.play())
    await settle(page)
    note('turns', side, viewport, theme, {
      [`${dialog.name}, opened again halfway closed: then`]: await isOpen(page, side),
    })
  })
}

/** The open panel's looks, its pictures, and what reduced motion and forced colors change. */
async function readLooks(browser: Browser, side: Side, viewport: Viewport, theme: Theme, dialog: Dialog) {
  await withPage(browser, side, viewport, theme, dialog, async (page) => {
    let trigger = await triggerOf(page, dialog.trigger)
    let picture = async (state: string) => {
      ;(shots[`${dialog.name}, ${state}, ${viewport.name} ${theme}`] ??= {})[side] = await page.screenshot({
        scale: 'css',
      })
    }
    await hold(page, false, 50)
    await press(page, viewport, trigger)
    await held(page)
    await picture('halfway open')
    await motionIn(page, (motion) => motion.play())
    await settle(page)
    let panel = panelOf(page, side)
    note('styles', side, viewport, theme, under(dialog.name, await panel.evaluate(readPanel)))
    note('motion', side, viewport, theme, under(`${dialog.name} style`, await panel.evaluate(readTiming, overlays)))
    await picture('open')
    let confirm = panel.getByRole('button', { name: dialog.confirm })
    await page.keyboard.press('Shift')
    await confirm.focus()
    await settle(page)
    note('styles', side, viewport, theme, {
      [`${dialog.name}, focused button outline`]: await confirm.evaluate((element) => {
        let { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(element)
        let ring = /(?:^|\D)3px/.test(boxShadow) ? '3px ring' : 'no ring'
        return `${outlineStyle === 'none' ? 'no outline' : `${outlineWidth} outline`}, ${ring}`
      }),
    })
    await picture('focused')
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await settle(page)
    note('motion', side, viewport, theme, {
      [`${dialog.name} style in forced colors, panel`]: (await panel.evaluate(readTiming, overlays)).panel!,
    })
    await picture('forced colors')
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'none', reducedMotion: 'reduce' })
    await settle(page)
    note(
      'motion',
      side,
      viewport,
      theme,
      under(`${dialog.name} style with reduced motion`, await panel.evaluate(readTiming, overlays)),
    )
  })
}

/** Closes it each way, with the motion on and reduced, and reads the focus before and after. */
async function readUse(browser: Browser, side: Side, viewport: Viewport, theme: Theme, dialog: Dialog) {
  for (let reducedMotion of ['no-preference', 'reduce'] as const) {
    await withPage(
      browser,
      side,
      viewport,
      theme,
      dialog,
      async (page) => {
        let trigger = await triggerOf(page, dialog.trigger)
        let at = (x: number, y: number) => (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
        let ways: Record<string, (panel: Locator) => Promise<void>> = {
          Escape: () => page.keyboard.press('Escape'),
          Cancel: async (panel) => {
            let cancel = panel.getByRole('button', { name: 'Cancel' })
            await (viewport.touch ? cancel.tap() : cancel.click())
          },
          'a press outside': () => at(8, 100),
        }
        let when = reducedMotion === 'reduce' ? `${dialog.name} with reduced motion` : dialog.name
        for (let [way, act] of Object.entries(ways)) {
          await press(page, viewport, trigger)
          let panel = panelOf(page, side)
          await panel.waitFor()
          await settle(page)
          if (way === 'Escape')
            note('use', side, viewport, theme, { [`${when}, first focus`]: await page.evaluate(readFocus) })
          await act(panel)
          let state = await panelOf(page, side)
            .waitFor({ state: 'hidden', timeout: 2000 })
            .then(
              () => 'closed',
              () => 'open',
            )
          await settle(page)
          let back = await trigger.evaluate((element) => document.activeElement === element)
          note('use', side, viewport, theme, {
            [`${when}, ${way}`]:
              state === 'open' ? 'leaves it open' : `closes it, focus ${back ? 'on' : 'not on'} the trigger`,
          })
          if (state === 'open') {
            await page.keyboard.press('Escape')
            await panelOf(page, side).waitFor({ state: 'hidden' })
          }
        }
      },
      { reducedMotion },
    )
  }
}

async function readUsers(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  for (let user of users) {
    if (user.only && user.only !== viewport.name) continue
    await withPage(browser, side, viewport, theme, user, async (page) => {
      let panel = panelOf(page, side).first()
      // Sidebar 13 may start with its dialog open.
      if (!(await panel.count())) await press(page, viewport, await triggerOf(page, user.trigger))
      await panel.waitFor()
      await settle(page)
      note('users', side, viewport, theme, under(user.name, await panel.evaluate(readTiming, overlays)))
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
      note(
        'users',
        side,
        viewport,
        theme,
        under(`${user.name} with reduced motion`, await panel.evaluate(readTiming, overlays)),
      )
    })
  }
}

/** What an app's own tokens and rules change. */
async function readOverrides(browser: Browser, side: Side, viewport: Viewport, theme: Theme, dialog: Dialog) {
  if (side === 'shadcn') return
  let rules = {
    '--duration-fast: 300ms': ':root { --duration-fast: 300ms }',
    '--ease-out: linear': ':root { --ease-out: linear }',
    '--ease-out: linear on an ancestor': 'body { --ease-out: linear }',
    'a rule in @layer app': '@layer app { dialog, dialog::backdrop { transition-timing-function: linear } }',
  }
  await withPage(browser, side, viewport, theme, dialog, async (page) => {
    await press(page, viewport, await triggerOf(page, dialog.trigger))
    let panel = panelOf(page, side)
    await panel.waitFor()
    await settle(page)
    for (let [name, content] of Object.entries(rules)) {
      let style = await page.addStyleTag({ content })
      note(
        'overrides',
        side,
        viewport,
        theme,
        under(`${dialog.name}, ${name}`, await panel.evaluate(readTiming, overlays)),
      )
      await style.evaluate((element: HTMLElement) => element.remove())
    }
  })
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
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) => [
      ...dialogs.flatMap((dialog) =>
        [readMotion, readLooks, readUse, readOverrides].map((job) => () => job(browser, side, viewport, theme, dialog)),
      ),
      () => readUsers(browser, side, viewport, theme),
    ]),
  ),
)
const failures: string[] = []
// Five pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 5 }, async () => {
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
const sortedTables = Object.fromEntries(
  Object.entries(tables).map(([table, rows]) => [
    table,
    Object.fromEntries(Object.entries(rows).sort(([left], [right]) => left.localeCompare(right, 'en'))),
  ]),
)
writeFileSync(
  join(out, 'dialogs.json'),
  `${JSON.stringify(
    {
      captured,
      reference: dialogs.map(({ shadcn }) => `${values.shadcn}${shadcn}`),
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...sortedTables,
    },
    null,
    1,
  )}\n`,
)

/** A table's rows, with the sizes and themes that read alike on one line. */
function lines(table: keyof typeof tables) {
  let joined = new Map<string, string[]>()
  for (let [id, { shadcn = '—', before = '—', after = '—' }] of Object.entries(sortedTables[table]!)) {
    let [property, place] = id.split(' | ') as [string, string]
    let verdict = [
      before === after ? 'unchanged' : 'changed',
      shadcn === '—' ? '' : shadcn === after ? 'same as shadcn' : 'differs from shadcn',
    ]
    let key = [property, shadcn, before, after, verdict.filter(Boolean).join(', ')].join('|')
    joined.set(key, [...(joined.get(key) ?? []), place])
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = key.split('|')
    let where = places.filter((place) => at.includes(place))
    return `| ${property} | ${where.length === places.length ? 'all' : where.join(', ')} | ${cells.join(' | ')} |`
  })
}
const section = (title: string, text: string, table: keyof typeof tables) => [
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
    "# Dialog's and Alert Dialog's motion beside shadcn's Nova, before and after #1585",
    '',
    `Captured ${captured}. Reference: ${dialogs.map(({ shadcn }) => `${values.shadcn}${shadcn}`).join(' and ')}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section(
      'Motion',
      '"Opens" and "closes" read the real animations, paused at each time. "Style" is the computed style of the open dialog.',
      'motion',
    ),
    ...section('Turned around halfway', "The panel's look as one motion takes over from the other, 50ms in.", 'turns'),
    ...section('Closing and focus', 'Opened with Enter on the desktop and a tap on the phone.', 'use'),
    ...section('Sizes, spacing, borders and colors', 'Places are from the corner of the panel.', 'styles'),
    ...section("What shares Dialog's styles", 'Read while open.', 'users'),
    ...section("An app's own values", 'Set on the page while the dialog is open.', 'overrides'),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
