// Compares the menus and tooltips that examples open, on the shadcn Base UI
// reference and on RemixCN, in headless Chromium, in light and dark at
// 1280×800 and 390×844. capture.ts measures panels that open in place, such
// as an accordion's; these popups open in the top layer, beside their
// trigger. For each popup it records what opened it, where it sits against
// its trigger, its size, items and keys, where focus goes, and whether focus
// comes back, and photographs the open popup on both sites. It records each
// popup's motion from the action that opens or closes it until the popup has
// settled: its opacity and transform, and every animation and transition
// that ran, with when it started and ended. A record that couldn't see the
// whole motion says why in `incomplete`. A reveal case presses a control that shows hidden content in
// place, such as collapsed breadcrumb levels, by pointer and by Enter, and
// says so where the reference has no control to press. It reaches external
// sites, so no check lane runs it.
//
// Usage: bun docs/component-parity/popups.ts <component> [--out <dir>] [--remixcn <origin> --ref <build>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'

interface Popup {
  id: string
  title: string
  kind: 'menu' | 'tooltip' | 'reveal'
  /** The heading the reference's preview follows, or none for its lead preview. */
  shadcnHeading?: string
  /** RemixCN's example export, or none for its lead preview. */
  remixcnExample?: string
  /** The trigger inside the preview: the nth button, counting from 0. */
  trigger?: number
}

const popups: Record<string, { shadcnPath: string; remixcnPath: string; cases: Popup[] }> = {
  avatar: {
    shadcnPath: '/docs/components/base/avatar',
    remixcnPath: '/docs/components/avatar/',
    cases: [
      { id: 'dropdown', title: 'Dropdown', kind: 'menu', shadcnHeading: 'dropdown', remixcnExample: 'AvatarDropdown' },
    ],
  },
  breadcrumb: {
    shadcnPath: '/docs/components/base/breadcrumb',
    remixcnPath: '/docs/components/breadcrumb/',
    cases: [
      { id: 'lead', title: 'Lead preview', kind: 'menu' },
      {
        id: 'dropdown',
        title: 'Dropdown',
        kind: 'menu',
        shadcnHeading: 'dropdown',
        remixcnExample: 'BreadcrumbDropdown',
      },
      { id: 'rtl', title: 'RTL', kind: 'menu', shadcnHeading: 'rtl', remixcnExample: 'BreadcrumbRtl' },
      {
        id: 'collapsed',
        title: 'Collapsed',
        kind: 'reveal',
        shadcnHeading: 'collapsed',
        remixcnExample: 'BreadcrumbCollapsed',
      },
    ],
  },
  kbd: {
    shadcnPath: '/docs/components/base/kbd',
    remixcnPath: '/docs/components/kbd/',
    cases: [
      {
        id: 'tooltip-save',
        title: 'Tooltip: Save',
        kind: 'tooltip',
        shadcnHeading: 'tooltip',
        remixcnExample: 'KbdTooltip',
      },
      {
        id: 'tooltip-print',
        title: 'Tooltip: Print',
        kind: 'tooltip',
        shadcnHeading: 'tooltip',
        remixcnExample: 'KbdTooltip',
        trigger: 1,
      },
    ],
  },
  item: {
    shadcnPath: '/docs/components/base/item',
    remixcnPath: '/docs/components/item/',
    cases: [
      { id: 'dropdown', title: 'Dropdown', kind: 'menu', shadcnHeading: 'dropdown', remixcnExample: 'ItemDropdown' },
    ],
  },
}

const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes = ['light', 'dark'] as const
const sides: Side[] = ['shadcn', 'remixcn']
const popupSelector = {
  menu: '[role="menu"]',
  tooltip: '[data-slot="tooltip-content"]',
}

/**
 * Starts recording the popup that matches the selector, just before the
 * action that opens or closes it. It samples the popup's opacity and
 * transform on every frame and every 8ms, since a busy page may draw few
 * frames, and listens for every animation and transition event on it, so a
 * short animation between two samples still counts. Read it with stopMotion().
 */
async function startMotion(page: Page, selector: string) {
  await page.evaluate((selector) => {
    let start = performance.now()
    let now = () => Math.round(performance.now() - start)
    let samples: { t: number; present: boolean; opacity: number; transform: string }[] = []
    let events: { t: number; type: string; name: string }[] = []
    let seen = new Map<
      Animation,
      {
        kind: string
        name: string
        duration: number
        easing: string
        seenAt: number
        endedAt: number | null
        end: string
      }
    >()
    let find = () =>
      [...document.querySelectorAll<HTMLElement>(selector)].find(
        (candidate) => candidate.getClientRects().length > 0 && getComputedStyle(candidate).visibility !== 'hidden',
      )
    let track = (element: Element) => {
      for (let animation of element.getAnimations()) {
        if (seen.has(animation)) continue
        let css = animation as CSSAnimation & CSSTransition
        let kind = 'animationName' in css && css.animationName ? 'animation' : 'transition'
        let record = {
          kind,
          name: kind === 'animation' ? css.animationName : css.transitionProperty,
          duration: Number(animation.effect?.getComputedTiming().duration ?? 0),
          easing: animation.effect?.getTiming().easing ?? '',
          seenAt: now(),
          endedAt: null as number | null,
          end: 'running',
        }
        seen.set(animation, record)
        animation.finished.then(
          () => Object.assign(record, { endedAt: now(), end: 'finished' }),
          () => Object.assign(record, { endedAt: now(), end: 'cancelled' }),
        )
      }
    }
    let sample = () => {
      let element = find()
      if (element) {
        let style = getComputedStyle(element)
        samples.push({ t: now(), present: true, opacity: Number(style.opacity), transform: style.transform })
        track(element)
      } else {
        samples.push({ t: now(), present: false, opacity: 0, transform: 'none' })
      }
    }
    let onEvent = (event: Event) => {
      let target = event.target
      if (!(target instanceof Element)) return
      let popup = target.closest(selector) ?? target.querySelector(selector)
      if (!popup) return
      let name = (event as AnimationEvent).animationName ?? (event as TransitionEvent).propertyName ?? ''
      events.push({ t: now(), type: event.type, name })
      track(target)
    }
    let types = [
      'animationstart',
      'animationend',
      'animationcancel',
      'transitionrun',
      'transitionstart',
      'transitionend',
      'transitioncancel',
    ]
    for (let type of types) document.addEventListener(type, onEvent, true)
    let state = { running: true, now, find, samples, events, seen, timer: 0, types, onEvent }
    state.timer = window.setInterval(sample, 8)
    let frame = () => {
      sample()
      if (state.running) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
    Object.assign(window, { __parityMotion: state })
  }, selector)
}

/**
 * Waits until the popup has reached the end the action leads to, shown or
 * hidden, and no animation or transition on it still runs, for 100ms in a
 * row, or until `limit` ms after startMotion(). Then it stops recording and
 * summarizes: what ran and when, when the popup showed or went, when it last
 * changed, and whether the record is complete. A record that hit the limit,
 * or whose samples left a gap over 50ms, says so in `incomplete`.
 */
async function stopMotion(page: Page, end: 'shown' | 'hidden', limit = 3000) {
  return page.evaluate(
    async ({ end, limit }) => {
      let state = (window as any).__parityMotion as {
        running: boolean
        now: () => number
        find: () => HTMLElement | undefined
        samples: { t: number; present: boolean; opacity: number; transform: string }[]
        events: { t: number; type: string; name: string }[]
        seen: Map<Animation, { endedAt: number | null } & Record<string, unknown>>
        timer: number
        types: string[]
        onEvent: (event: Event) => void
      }
      let reached = () => (end === 'shown' ? Boolean(state.find()) : !state.find())
      let active = () => [...state.seen.values()].some((record) => record.endedAt === null)
      let timedOut = await new Promise<boolean>((resolve) => {
        let quietSince: number | null = null
        let check = () => {
          let t = state.now()
          if (reached() && !active()) {
            quietSince ??= t
            if (t - quietSince >= 100) return resolve(false)
          } else {
            quietSince = null
          }
          if (t >= limit) return resolve(true)
          setTimeout(check, 10)
        }
        check()
      })
      state.running = false
      clearInterval(state.timer)
      for (let type of state.types) document.removeEventListener(type, state.onEvent, true)

      let { samples } = state
      let shown = samples.filter((sample) => sample.present)
      let changes = samples.filter((sample, index) => {
        let previous = samples[index - 1]
        return (
          previous &&
          (previous.present !== sample.present ||
            previous.opacity !== sample.opacity ||
            previous.transform !== sample.transform)
        )
      })
      let gaps = samples.slice(1).map((sample, index) => sample.t - samples[index]!.t)
      let maxGap = gaps.length ? Math.max(...gaps) : 0
      let last = samples.at(-1)
      let incomplete: string[] = []
      if (timedOut) {
        incomplete.push(
          reached()
            ? `an animation or transition still ran ${limit}ms after the action`
            : `the popup wasn't ${end} ${limit}ms after the action`,
        )
      }
      if (maxGap > 50) incomplete.push(`the samples left a ${maxGap}ms gap`)
      return {
        end,
        complete: incomplete.length === 0,
        incomplete,
        samples: samples.length,
        maxGap,
        animations: [...state.seen.values()],
        events: state.events,
        shownAt: shown[0]?.t ?? null,
        goneAt: end === 'hidden' ? (samples.find((sample) => !sample.present)?.t ?? null) : null,
        changedUntil: changes.at(-1)?.t ?? 0,
        first: shown[0] ? { t: shown[0].t, opacity: shown[0].opacity, transform: shown[0].transform } : null,
        last: last ? { t: last.t, present: last.present, opacity: last.opacity, transform: last.transform } : null,
        opacities: [...new Set(shown.map((sample) => Math.round(sample.opacity * 100) / 100))].slice(0, 12),
      }
    },
    { end, limit },
  )
}

/** Marks the case's preview with data-parity-popup, and returns whether it found one. */
async function markPreview(page: Page, side: Side, popup: Popup) {
  return page.evaluate(
    ({ side, heading, example }) => {
      let anchor = heading ? document.getElementById(heading) : null
      if (heading && !anchor) return false
      let selector =
        side === 'shadcn'
          ? '.preview'
          : example
            ? `[data-docs-example="${example}"] [data-docs-preview]`
            : '[data-docs-example] [data-docs-preview]'
      let found = [...document.querySelectorAll(selector)].find(
        (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
      found?.setAttribute('data-parity-popup', '')
      return Boolean(found)
    },
    { side, heading: side === 'shadcn' ? popup.shadcnHeading : undefined, example: popup.remixcnExample },
  )
}

const label = (page: Page) =>
  page.evaluate(() => {
    let element = document.activeElement
    if (!element || element === document.body) return 'body'
    let text = (element.getAttribute('aria-label') ?? element.textContent ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 40)
    return `${element.tagName.toLowerCase()}[${element.getAttribute('role') ?? element.getAttribute('data-slot') ?? ''}] "${text}"`
  })

/** The open popup's box against its trigger's, its styles, its items and the keys it shows. */
async function describe(trigger: Locator, open: Locator) {
  let [triggerBox, box] = [(await trigger.boundingBox())!, (await open.boundingBox())!]
  let details = await open.evaluate((element) => {
    let style = getComputedStyle(element)
    let items = [...element.querySelectorAll('[role^="menuitem"]')].map((item) => {
      let itemStyle = getComputedStyle(item)
      return {
        text: (item.textContent ?? '').trim().replace(/\s+/g, ' '),
        tag: item.tagName.toLowerCase(),
        height: Math.round(item.getBoundingClientRect().height),
        padding: itemStyle.padding,
        fontSize: itemStyle.fontSize,
        color: itemStyle.color,
      }
    })
    return {
      text: (element.textContent ?? '').trim().replace(/\s+/g, ' '),
      role: element.getAttribute('role'),
      dir: getComputedStyle(element).direction,
      padding: style.padding,
      borderRadius: style.borderRadius,
      backgroundColor: style.backgroundColor,
      color: style.color,
      boxShadow: style.boxShadow,
      fontSize: style.fontSize,
      keys: element.querySelectorAll('kbd').length,
      items,
    }
  })
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    ...details,
    width: round(box.width),
    height: round(box.height),
    /** The gap between the trigger and the popup, and how far their start edges sit apart. */
    gapBelow: round(box.y - (triggerBox.y + triggerBox.height)),
    gapAbove: round(triggerBox.y - (box.y + box.height)),
    startOffset: round(box.x - triggerBox.x),
    endOffset: round(box.x + box.width - (triggerBox.x + triggerBox.width)),
  }
}

/** A clip around the trigger and the popup, with some room. */
async function shot(page: Page, trigger: Locator, open: Locator) {
  let a = (await trigger.boundingBox())!
  let b = (await open.boundingBox())!
  let x = Math.max(0, Math.min(a.x, b.x) - 24)
  let y = Math.max(0, Math.min(a.y, b.y) - 24)
  let viewport = page.viewportSize()!
  let width = Math.min(viewport.width - x, Math.max(a.x + a.width, b.x + b.width) + 24 - x)
  let height = Math.min(viewport.height - y, Math.max(a.y + a.height, b.y + b.height) + 24 - y)
  return page.screenshot({ clip: { x, y, width, height }, animations: 'disabled' })
}

async function runCase(page: Page, side: Side, popup: Popup) {
  if (!(await markPreview(page, side, popup))) return { found: false }
  if (popup.kind === 'reveal') return { found: true, ...(await reveal(page, side, popup)) }
  let preview = page.locator('[data-parity-popup]')
  let trigger = preview.locator('button').nth(popup.trigger ?? 0)
  await trigger.scrollIntoViewIfNeeded()
  await page.evaluate(() => window.scrollBy(0, 0))
  let open = page.locator(`${popupSelector[popup.kind as 'menu' | 'tooltip']}:visible`).first()
  let steps: Record<string, unknown> = {
    trigger: await trigger.evaluate((element) => ({
      text: (element.getAttribute('aria-label') ?? element.textContent ?? '').trim().replace(/\s+/g, ' '),
      ariaHaspopup: element.getAttribute('aria-haspopup'),
      ariaExpanded: element.getAttribute('aria-expanded'),
    })),
  }
  let image: Buffer | null = null
  if (popup.kind === 'menu') {
    let triggerTop = (await trigger.boundingBox())!.y
    await startMotion(page, popupSelector.menu)
    await trigger.click()
    steps.openMotion = await stopMotion(page, 'shown')
    await open.waitFor({ timeout: 5000 })
    steps.pointerOpen = {
      ...(await describe(trigger, open)),
      expanded: await trigger.getAttribute('aria-expanded'),
      focus: await label(page),
      triggerShift: Math.round(((await trigger.boundingBox())!.y - triggerTop) * 10) / 10,
    }
    image = await shot(page, trigger, open)
    await page.keyboard.press('ArrowDown')
    steps.arrowDown = await label(page)
    await startMotion(page, popupSelector.menu)
    await page.keyboard.press('Escape')
    steps.closeMotion = await stopMotion(page, 'hidden')
    await open.waitFor({ state: 'hidden', timeout: 5000 })
    steps.escape = { focus: await label(page), expanded: await trigger.getAttribute('aria-expanded') }
    await trigger.focus()
    await page.keyboard.press('Enter')
    await open.waitFor({ timeout: 5000 })
    await page.waitForTimeout(200)
    steps.enterOpen = { focus: await label(page) }
    await page.keyboard.press('Escape')
    await open.waitFor({ state: 'hidden', timeout: 5000 })
    steps.enterEscape = { focus: await label(page) }
  } else {
    let box = (await trigger.boundingBox())!
    await startMotion(page, popupSelector.tooltip)
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    steps.openMotion = await stopMotion(page, 'shown')
    await open.waitFor({ timeout: 5000 })
    steps.hoverOpen = await describe(trigger, open)
    image = await shot(page, trigger, open)
    await startMotion(page, popupSelector.tooltip)
    await page.mouse.move(0, 0)
    steps.closeMotion = await stopMotion(page, 'hidden')
    await open.waitFor({ state: 'hidden', timeout: 5000 })
    steps.leave = 'hidden'
    await trigger.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    steps.keyboardFocusShows = await open
      .waitFor({ timeout: 3000 })
      .then(() => true)
      .catch(() => false)
    await page.keyboard.press('Escape')
    steps.escapeHides = await open
      .waitFor({ state: 'hidden', timeout: 3000 })
      .then(() => true)
      .catch(() => false)
  }
  return { found: true, steps, image }
}

/** The breadcrumb's visible links and current page, in order. */
const levels = (preview: Locator) =>
  preview.evaluate((element) =>
    [...element.querySelectorAll('[data-slot="breadcrumb-link"], [data-slot="breadcrumb-page"]')]
      .filter((level) => level.getClientRects().length > 0)
      .map((level) => (level.textContent ?? '').trim()),
  )

/**
 * Presses the control around the breadcrumb's dots, by pointer and then by
 * Enter on a fresh load, and records the levels and focus before and after,
 * with a photo of the result. Where the dots sit in no control, it presses
 * the dots and records that nothing changed.
 */
async function reveal(page: Page, side: Side, popup: Popup) {
  let preview = page.locator('[data-parity-popup]')
  let dots = preview.locator('[data-slot="breadcrumb-ellipsis"]').first()
  await dots.scrollIntoViewIfNeeded()
  let control = await dots.evaluate((element) => {
    let found = element.closest('button, a[href], [tabindex]:not([tabindex="-1"])')
    if (!found) return null
    return {
      tag: found.tagName.toLowerCase(),
      name: (found.getAttribute('aria-label') ?? found.textContent ?? '').trim(),
      expanded: found.getAttribute('aria-expanded'),
    }
  })
  let before = await levels(preview)
  let tabStops = await preview.evaluate(
    (element) =>
      [...element.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')].filter(
        (stop) => !(stop as HTMLButtonElement).disabled,
      ).length,
  )
  await dots.click({ force: true })
  await page.waitForTimeout(400)
  let steps: Record<string, unknown> = {
    control,
    tabStops,
    before,
    pointer: { levels: await levels(preview), focus: await label(page) },
  }
  let box = (await preview.boundingBox())!
  let image = await page.screenshot({
    clip: { x: box.x, y: box.y, width: Math.min(box.width, page.viewportSize()!.width - box.x), height: box.height },
    animations: 'disabled',
  })
  if (control) {
    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForFunction(() => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'))
    await markPreview(page, side, popup)
    let fresh = page.locator('[data-parity-popup] [data-slot="breadcrumb-ellipsis"]').first()
    await fresh.evaluate((element) => (element.closest('button, a[href], [tabindex]') as HTMLElement).focus())
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    steps.enter = { levels: await levels(page.locator('[data-parity-popup]')), focus: await label(page) }
  } else {
    steps.unavailable =
      'The dots sit in no button, link or focusable element, so the reference offers nothing to press or reach by keyboard.'
  }
  return { steps, image }
}

/** Puts two screenshots side by side under a caption, as WebP. */
async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, Buffer>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.toString('base64')}` : null]),
  )
  let data = await page.evaluate(
    async ({ caption, images }) => {
      let load = (source: string | null) =>
        source
          ? new Promise<HTMLImageElement>((done) => {
              let image = new Image()
              image.onload = () => done(image)
              image.src = source
            })
          : null
      let [left, right] = await Promise.all([load(images.shadcn), load(images.remixcn)])
      let gap = 16
      let head = 52
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + Math.max(left?.height ?? 120, right?.height ?? 120)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42)
      context.fillText('RemixCN', width(left) + gap + 4, 42)
      if (left) context.drawImage(left, 0, head)
      else context.fillText('No counterpart', 12, head + 64)
      if (right) context.drawImage(right, width(left) + gap, head)
      else context.fillText('No counterpart', width(left) + gap + 12, head + 64)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    },
  })
  let name = positionals[0]
  let spec = popups[name]
  if (!spec) throw new Error(`Name a component: ${Object.keys(popups).join(', ')}`)
  let out = resolve(values.out ?? join(tmpdir(), 'parity', name))
  mkdirSync(join(out, 'pairs'), { recursive: true })
  let urls: Record<Side, string> = {
    shadcn: new URL(spec.shadcnPath, values.shadcn).href,
    remixcn: new URL(spec.remixcnPath, values.remixcn).href,
  }
  let browser = await chromium.launch()
  let results: Record<string, Record<string, Partial<Record<Side, unknown>>>> = {}
  let pairs: Record<string, string> = {}
  for (let viewport of viewports) {
    for (let theme of themes) {
      let combo = `${viewport.name}-${theme}`
      let images = new Map<string, Partial<Record<Side, Buffer>>>()
      for (let side of sides) {
        let context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          colorScheme: theme,
          reducedMotion: 'no-preference',
          deviceScaleFactor: 1,
        })
        let page = await context.newPage()
        await page.goto(urls[side], { waitUntil: 'networkidle' })
        await page.waitForFunction(
          () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
        )
        for (let popup of spec.cases) {
          await page.evaluate(() => document.querySelector('[data-parity-popup]')?.removeAttribute('data-parity-popup'))
          await page.mouse.move(0, 0)
          let result = await runCase(page, side, popup).catch((error: Error) => ({
            found: true,
            error: error.message.split('\n')[0],
          }))
          let { image, ...recorded } = result as { image?: Buffer | null }
          ;(results[popup.id] ??= {})[combo] ??= {}
          results[popup.id][combo][side] = recorded
          if (image) images.set(popup.id, { ...images.get(popup.id), [side]: image })
        }
        await context.close()
      }
      for (let popup of spec.cases) {
        let file = `pairs/${popup.id}-${combo}-popup.webp`
        let state = popup.kind === 'reveal' ? 'after pressing the dots' : `open ${popup.kind}`
        let caption = `${name} · ${popup.title} · ${state} · ${theme} · ${viewport.width}×${viewport.height}`
        writeFileSync(join(out, file), await pair(browser, caption, images.get(popup.id) ?? {}))
        pairs[`${popup.id}-${combo}`] = file
      }
      process.stdout.write(`${combo} done\n`)
    }
  }
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    urls,
    remixcnBuild: values.ref ?? 'the deployed site',
  }
  await browser.close()
  writeFileSync(
    join(out, 'popups.json'),
    `${JSON.stringify({ component: name, inputs, cases: spec.cases, results, pairs }, null, 1)}\n`,
  )
  process.stdout.write(`Wrote ${out}\n`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
