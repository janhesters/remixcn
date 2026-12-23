// Compares the popups of nine components on shadcn's live pages with two
// RemixCN builds, the one before #1489 and the one after it, in headless
// Chromium. At both sizes, in light and dark, it opens each popup with a real
// pointer, or a tap on the phone-sized window, slows the page's motion down
// and reads it at its start, middle and end: how strong the popup shows, how
// large, and how far from where it lands. It then reads the open popup's box,
// side, gap to its trigger, padding, corner, border and colors, whether a
// press in its middle and near its edges reaches it, and whether it stays put.
// It closes the popup with Escape, reads that motion and where focus goes,
// opens it again from the keyboard, and pictures both on all three sites at
// one scale. It reads a context menu in full for each way in: a right click, a
// held touch and Shift+F10. It reads the build after again with reduced motion
// and in forced colors. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1489/popups.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <component>]
// It writes popups.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, CDPSession, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string', multiple: true },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
] as const

interface PopupSpec {
  name: string
  /** The example that shows it: shadcn's heading, or none for the page's lead, and RemixCN's example name. */
  example: { shadcn?: string; remixcn: string }
  /** Its trigger, the nth of `trigger` in the preview. */
  trigger: string
  nth?: number
  popup: string | Record<'shadcn' | 'remixcn', string>
  /** What opens it. A phone taps where a desktop clicks. */
  by: 'click' | 'hover' | 'contextmenu' | 'held touch' | 'Shift+F10'
  /** Lets shadcn's area take focus first, which it can't by itself, so a key can open its menu too. */
  focusable?: boolean
  /** The one window it's read in. */
  only?: 'phone'
  /** The key that opens it from its trigger. Focus alone opens one without a key. */
  key?: string
  /** Pressed first, such as the switch that sets a list beside its trigger. */
  first?: string
  /** The item of the open popup that opens a second popup, which is the one read. */
  sub?: { trigger: string; popup: string }
}

const slot = (name: string) => `[data-slot="${name}"]`
const hoverSides = (names: string[], remixcn: string, shadcn: string, name: string): PopupSpec[] =>
  names.map((side, nth) => ({
    name: `Sides, ${side}`,
    example: { shadcn, remixcn },
    trigger: 'button, a',
    nth,
    popup: slot(`${name}-content`),
    by: 'hover',
  }))
const submenu = (family: string, by: PopupSpec['by'], remixcn: string, trigger: string): PopupSpec => ({
  name: 'Submenu',
  example: { shadcn: 'submenu', remixcn },
  trigger,
  popup: slot(`${family}-content`),
  by,
  key: by === 'click' ? 'Enter' : undefined,
  sub: { trigger: slot(`${family}-sub-trigger`), popup: slot(`${family}-sub-content`) },
})

/** Each way to open a context menu, and a submenu in it. */
const contextMenus = (popup: PopupSpec): PopupSpec[] => [
  popup,
  { ...popup, name: `${popup.name}, held touch`, by: 'held touch', only: 'phone' },
  { ...popup, name: `${popup.name}, Shift+F10`, by: 'Shift+F10' },
  { ...popup, name: `${popup.name}, Shift+F10, focusable`, by: 'Shift+F10', focusable: true },
]

const components: Record<string, PopupSpec[]> = {
  popover: [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: 'button',
      popup: slot('popover-content'),
      by: 'click',
      key: 'Enter',
    },
    {
      name: 'Basic',
      example: { shadcn: 'basic', remixcn: 'PopoverBasic' },
      trigger: 'button',
      popup: slot('popover-content'),
      by: 'click',
      key: 'Enter',
    },
  ],
  'hover-card': [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: 'button, a',
      popup: slot('hover-card-content'),
      by: 'hover',
    },
    ...hoverSides(['left', 'top', 'bottom', 'right'], 'HoverCardSides', 'sides', 'hover-card'),
  ],
  tooltip: [
    { name: 'Lead', example: { remixcn: 'lead' }, trigger: 'button', popup: slot('tooltip-content'), by: 'hover' },
    ...hoverSides(['left', 'top', 'bottom', 'right'], 'TooltipSides', 'side', 'tooltip'),
  ],
  'dropdown-menu': [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: 'button',
      popup: slot('dropdown-menu-content'),
      by: 'click',
      key: 'Enter',
    },
    submenu('dropdown-menu', 'click', 'DropdownMenuSubmenu', 'button'),
  ],
  'context-menu': [
    ...contextMenus({
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: slot('context-menu-trigger'),
      popup: slot('context-menu-content'),
      by: 'contextmenu',
    }),
    ...contextMenus(submenu('context-menu', 'contextmenu', 'ContextMenuSubmenu', slot('context-menu-trigger'))),
  ],
  menubar: [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: slot('menubar-trigger'),
      popup: slot('menubar-content'),
      by: 'click',
      key: 'Enter',
    },
    submenu('menubar', 'click', 'MenubarSubmenu', slot('menubar-trigger')),
  ],
  'navigation-menu': [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: slot('navigation-menu-trigger'),
      popup: { shadcn: '[class*="data-ending-style:scale-90"]', remixcn: slot('navigation-menu-viewport') },
      by: 'click',
      key: 'Enter',
    },
  ],
  select: [
    {
      name: 'Lead, over its trigger',
      example: { remixcn: 'lead' },
      trigger: slot('select-trigger'),
      popup: slot('select-content'),
      by: 'click',
      key: 'Enter',
    },
    {
      name: 'Beside its trigger',
      example: { shadcn: 'align-item-with-trigger', remixcn: 'SelectItemAligned' },
      trigger: slot('select-trigger'),
      popup: slot('select-content'),
      by: 'click',
      key: 'Enter',
      first: slot('switch'),
    },
  ],
  combobox: [
    {
      name: 'Lead',
      example: { remixcn: 'lead' },
      trigger: 'input',
      popup: slot('combobox-content'),
      by: 'click',
      key: 'ArrowDown',
    },
    {
      name: 'In a popup',
      example: { shadcn: 'popup', remixcn: 'ComboboxInPopup' },
      trigger: 'button',
      popup: slot('combobox-content'),
      by: 'click',
      key: 'Enter',
    },
  ],
}

/** One end or the middle of a motion: how strong the popup shows, its size against where it rests, and its distance. */
interface Moment {
  opacity: number
  scale: number
  x: number
  y: number
}
interface Motion {
  length: string
  curve: string
  start: Moment
  middle: Moment
  end: Moment
}
interface Reading {
  side: string
  align: string
  box: string
  gap?: string
  left: string
  /** How far a context menu starts from its area's corner. */
  from?: string
  padding: string
  contentGap: string
  corner: string
  edge: string
  background: string
  foreground: string
  edgeColor: string
  origin: string
  hits: string
  moved: string
  opens: Motion | 'at once' | 'stays closed'
  closes: Motion | 'at once' | 'stays open'
  focusAfterEscape: string
  keyboard: string
}
type Mode = 'reduced' | 'forced'

// Slow enough that a motion of 100ms never ends before it's read.
const slow = 0.02

/** Waits for the popup to start moving, or to show without moving, and reads its motion. The popup then stands still at its end. */
async function readMotion(page: Page, popup: Locator): Promise<Motion | 'at once'> {
  let handle = await popup.elementHandle({ timeout: 8000 })
  return handle!.evaluate(async (element) => {
    let moves = () =>
      element.getAnimations().filter((animation) => {
        let effect = animation.effect as KeyframeEffect
        return effect
          .getKeyframes()
          .some((frame) => ['opacity', 'transform', 'scale', 'translate'].some((name) => name in frame))
      })
    let until = performance.now() + 1500
    while (moves().length === 0 && performance.now() < until) await new Promise((done) => requestAnimationFrame(done))
    let running = moves()
    if (running.length === 0) return 'at once' as const
    for (let animation of running) animation.pause()
    let length = Math.max(...running.map((animation) => Number(animation.effect!.getComputedTiming().endTime)))
    let at = (time: number) => {
      for (let animation of running) animation.currentTime = time
      let box = element.getBoundingClientRect()
      return { opacity: Number(getComputedStyle(element).opacity), box }
    }
    let frames = [at(0), at(length / 2), at(length - 0.001)]
    let own = (element as HTMLElement).offsetWidth
    let style = getComputedStyle(element)
    let [originX, originY] = style.transformOrigin.split(' ').map(parseFloat)
    // Where it rests: the last moment's box when it opens, the first one's when it closes.
    let rest = [...frames].sort((a, b) => Math.abs(a.box.width - own) - Math.abs(b.box.width - own))[0]!.box
    let round = (value: number, digits = 0) => Math.round(value * 10 ** digits) / 10 ** digits + 0
    let moments = frames.map(({ opacity, box }) => {
      let scale = box.width / rest.width
      return {
        opacity: round(opacity, 2),
        scale: round(scale, 3),
        // How far it is from there beyond what shrinking toward its origin moves it.
        x: round(box.x - rest.x - originX! * (1 - scale), 1),
        y: round(box.y - rest.y - originY! * (1 - scale), 1),
      }
    })
    let effect = running.find((animation) => 'animationName' in animation) ?? running[0]!
    let timing = (effect.effect as KeyframeEffect).getKeyframes()[0]!.easing
    let curve = 'transitionProperty' in effect ? effect.effect!.getTiming().easing! : timing
    for (let animation of running) animation.finish()
    return { length: `${round(length)}ms`, curve, start: moments[0]!, middle: moments[1]!, end: moments[2]! }
  }) as Promise<Motion | 'at once'>
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    for (let animation of document.getAnimations()) {
      let end = animation.effect?.getComputedTiming().endTime
      if (typeof end === 'number' && Number.isFinite(end)) animation.finish()
    }
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })

/** Reads the open popup as it rests. */
const readOpen = (popup: Locator, trigger: Locator) =>
  trigger.elementHandle().then((from) =>
    popup.evaluate((element, from) => {
      let round = (value: number) => Math.round(value * 10) / 10 + 0
      // Both sites write their colors in several color spaces, so each is read as sRGB.
      let color = (value: string) => {
        let probe = document.body.appendChild(document.createElement('i'))
        probe.style.color = `color(from ${value} srgb r g b / alpha)`
        let [red, green, blue, alpha = 1] = getComputedStyle(probe)
          .color.match(/-?[\d.]+(?:e-?\d+)?/g)!
          .map(Number)
        probe.remove()
        let bytes = [red, green, blue].map((part) => Math.round(Math.min(Math.max(part!, 0), 1) * 255)).join(' ')
        return `rgb(${bytes}${alpha < 1 ? ` / ${round(alpha * 100)}%` : ''})`
      }
      let box = element.getBoundingClientRect()
      let anchor = from!.getBoundingClientRect()
      let style = getComputedStyle(element)
      let placed = element.closest<HTMLElement>('[data-side]') ?? (element as HTMLElement)
      let side = placed.dataset.side ?? 'none'
      let gap = {
        top: anchor.top - box.bottom,
        bottom: box.top - anchor.bottom,
        left: anchor.left - box.right,
        right: box.left - anchor.right,
      }[side.replace('inline-end', 'right').replace('inline-start', 'left')]
      let points = [
        [0.5, 0.5],
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ].map(([x, y]) => {
        // 5px inside each corner, past its rounding.
        let hit = document.elementFromPoint(box.left + 5 + (box.width - 10) * x!, box.top + 5 + (box.height - 10) * y!)
        return Boolean(hit && (element.contains(hit) || hit.closest('[data-slot="navigation-menu-content"]')))
      })
      let ring = /([a-z]+\([^)]*\)) 0px 0px 0px 1px/.exec(style.boxShadow)?.[1]
      return {
        side,
        align: placed.dataset.align ?? 'none',
        box: `${round(box.width)}×${round(box.height)}`,
        left: `${Math.round(box.left)}px`,
        // A context menu opens over its area, so it's measured from the area's corner.
        ...(from!.matches('[data-slot="context-menu-trigger"]')
          ? { from: `${Math.round(box.left - anchor.left)}px ${Math.round(box.top - anchor.top)}px` }
          : { gap: gap === undefined ? 'over it' : `${Math.round(gap)}px` }),
        padding: style.padding,
        contentGap: style.rowGap,
        corner: style.borderTopLeftRadius,
        edge: style.borderTopWidth !== '0px' ? `${style.borderTopWidth} border` : ring ? '1px ring' : 'none',
        background: color(style.backgroundColor),
        foreground: color(style.color),
        edgeColor: style.borderTopWidth !== '0px' ? color(style.borderTopColor) : ring ? color(ring) : 'none',
        origin: style.transformOrigin.replace(/-?[\d.]+/g, (value) => String(Math.round(Number(value)))),
        hits: `${points.filter(Boolean).length} of ${points.length}`,
      }
    }, from),
  )

type Row = Partial<Record<Side, Partial<Reading> & { missing?: string }>> &
  Partial<Record<Mode, { opens: string; edge: string; box: string }>>
const record: Record<string, Record<string, Row>> = {}
const shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
const builds = new Set<string>()

/** Pictures the popup with its trigger, or as much as the window shows. */
async function picture(page: Page, popup: Locator, trigger: Locator, viewport: { width: number; height: number }) {
  let [a, b] = [(await popup.boundingBox())!, (await trigger.boundingBox())!]
  // A context menu's area is larger than its menu, so the picture keeps to the menu.
  if (b.width > 240 || b.height > 80) b = a
  let pad = 14
  let x = Math.max(0, Math.min(a.x, b.x) - pad)
  let y = Math.max(0, Math.min(a.y, b.y) - pad)
  let right = Math.min(viewport.width, Math.max(a.x + a.width, b.x + b.width) + pad)
  let bottom = Math.min(viewport.height, Math.max(a.y + a.height, b.y + b.height) + pad)
  return page.screenshot({ clip: { x, y, width: right - x, height: Math.min(bottom - y, 420) } })
}

async function setRate(session: CDPSession, playbackRate: number) {
  await session.send('Animation.setPlaybackRate', { playbackRate })
}

async function readPage(browser: Browser, side: Side, component: string, viewport: (typeof viewports)[number]) {
  let phone = viewport.name === 'phone'
  let context = await browser.newContext({ viewport: null, colorScheme: 'light', hasTouch: phone })
  try {
    let page = await context.newPage()
    let size = await page.evaluate(() => [innerWidth, innerHeight, devicePixelRatio].join(' '))
    if (size !== `${viewport.width} ${viewport.height} 2`) throw new Error(`The window is ${size}`)
    let session = await context.newCDPSession(page)
    await session.send('Animation.enable')
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
    if (!response?.ok()) throw new Error(`${side} ${component}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    if (side === 'shadcn') await page.locator('.preview').first().waitFor()
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await page.waitForTimeout(1500)

    for (let theme of themes) {
      let key = `${component} ${viewport.name} ${theme}`
      let rows = (record[key] ??= {})
      let pictures: Record<string, Buffer> = {}
      ;(shots[key] ??= {})[side] = pictures
      let modes = ['default', ...(side === 'after' ? (['reduced', 'forced'] as const) : [])] as const
      for (let mode of modes) {
        await page.emulateMedia({
          colorScheme: theme,
          reducedMotion: mode === 'reduced' ? 'reduce' : 'no-preference',
          forcedColors: mode === 'forced' ? 'active' : 'none',
        })
        for (let [index, spec] of components[component]!.entries()) {
          if (spec.only && spec.only !== viewport.name) continue
          let row = (rows[spec.name] ??= {})
          // A busy machine can miss a popup once, so one that wasn't read gets two more tries.
          for (let tries = 0, read = false; !read && tries < 3; tries++) {
            read = await readPopup(
              page,
              session,
              side,
              mode,
              spec,
              `data-popups-${index}`,
              viewport,
              row,
              pictures,
            ).then(
              () => true,
              (error: unknown) => {
                if (mode === 'default') row[side] = { missing: String(error).split('\n')[0]!.slice(0, 160) }
                return false
              },
            )
            await setRate(session, 1)
            await page.keyboard.press('Escape')
            await page.keyboard.press('Escape')
            await page.mouse.move(2, 2)
            // The next popup's picture shows no focus this one left.
            await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
            await page.waitForTimeout(250)
          }
        }
      }
    }
  } finally {
    await context.close()
  }
}

async function readPopup(
  page: Page,
  session: CDPSession,
  side: Side,
  mode: 'default' | Mode,
  spec: PopupSpec,
  attribute: string,
  viewport: (typeof viewports)[number],
  row: Row,
  pictures: Record<string, Buffer>,
) {
  let preview =
    side === 'shadcn'
      ? { selector: '.preview', heading: spec.example.shadcn }
      : {
          selector: `${spec.example.remixcn === 'lead' ? '[data-docs-lead]' : `[data-docs-example="${spec.example.remixcn}"]`} [data-docs-preview]`,
        }
  if ((await locatePreview(page, preview, attribute, spec.trigger)) !== 'found') throw new Error('Not on the page')
  let trigger = page
    .locator(`[${attribute}] :is(${spec.trigger})`)
    .filter({ visible: true })
    .nth(spec.nth ?? 0)
  let selector = typeof spec.popup === 'string' ? spec.popup : spec.popup[side === 'shadcn' ? side : 'remixcn']
  let shown = (selector: string) => page.locator(selector).filter({ visible: true }).last()
  let target = spec.sub ? shown(spec.sub.popup) : shown(selector)
  let anchor = spec.sub ? shown(spec.sub.trigger) : trigger
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (spec.first) {
    let first = page.locator(`[${attribute}] ${spec.first}`)
    if ((await first.getAttribute('aria-checked')) !== 'false' && (await first.isChecked())) await first.click()
  }
  let phone = viewport.name === 'phone'
  let press = async (locator: Locator) => (phone ? locator.tap() : locator.click())
  let focus = async () => {
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    // A key press first, so the focus counts as the keyboard's.
    await page.keyboard.press('Shift')
    await trigger.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
  }
  let open = async () => {
    if (spec.by === 'hover') await trigger.hover()
    else if (spec.by === 'Shift+F10') {
      await focus()
      await page.keyboard.press('Shift+F10')
    } else if (spec.by === 'held touch') {
      let { x, y } = (await trigger.boundingBox())!
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x + 20, y: y + 20 }] })
      await shown(selector).waitFor({ timeout: 4000 })
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } else if (spec.by === 'contextmenu') await trigger.click({ button: 'right', position: { x: 20, y: 20 } })
    else await press(trigger)
  }

  let hasFocus = (locator: Locator) =>
    locator
      .evaluate((element) => element === document.activeElement || element.contains(document.activeElement))
      .catch(() => false)
  let openSubmenuWithKeys = async () => {
    for (let step = 0; step < 12 && !(await hasFocus(anchor)); step++) await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowRight')
  }
  let openSubmenu = async () => {
    if (spec.by === 'Shift+F10') await openSubmenuWithKeys()
    else await (phone ? press(anchor) : anchor.hover())
  }
  let contextMenu = spec.by === 'contextmenu' || spec.by === 'held touch' || spec.by === 'Shift+F10'
  if (contextMenu && side === 'shadcn') {
    await trigger.evaluate(
      (element, focusable) => (focusable ? element.setAttribute('tabindex', '0') : element.removeAttribute('tabindex')),
      spec.focusable,
    )
  }
  if (spec.by === 'Shift+F10' && !spec.focusable && side === 'shadcn') {
    await open()
    await page.waitForTimeout(1500)
    if (await shown(selector).isVisible()) throw new Error('Opens without focus')
    row[side] = { opens: 'stays closed' }
    return
  }

  // Playwright scrolls the page to hover an item that still moves, which takes the menu from under the pointer.
  let openMenuFirst = async () => {
    await open()
    await shown(selector).waitFor()
    await page.waitForTimeout(250)
  }

  if (mode !== 'default') {
    if (spec.sub) {
      await openMenuFirst()
      await openSubmenu()
    } else await open()
    let motion = await readMotion(page, target)
    let { box, edge } = await readOpen(target, anchor)
    row[mode] = { opens: motion === 'at once' ? motion : motion.length, box, edge }
    return
  }

  if (spec.sub) {
    await openMenuFirst()
    await setRate(session, slow)
    await openSubmenu()
  } else {
    await setRate(session, slow)
    await open()
  }
  let opens = await readMotion(page, target)
  await settle(page)
  let resting = await readOpen(target, anchor)
  // Beside its trigger, since a page that shifts takes both along.
  let measure = () =>
    anchor.elementHandle().then((from) =>
      target.evaluate((element, from) => {
        let [popup, beside] = [element.getBoundingClientRect(), from!.getBoundingClientRect()]
        return { x: popup.x - beside.x, y: popup.y - beside.y, width: popup.width }
      }, from),
    )
  let landed = await measure()
  await setRate(session, 1)
  await page.evaluate(() => document.dispatchEvent(new Event('scroll')))
  await page.waitForTimeout(200)
  let later = await measure()
  let moved = Math.max(Math.abs(later.x - landed.x), Math.abs(later.y - landed.y), Math.abs(later.width - landed.width))
  let inside = () => target.evaluate((element) => element.contains(document.activeElement))
  let way =
    spec.by === 'held touch' || spec.by === 'Shift+F10' ? '' : phone && spec.by === 'click' ? ', tapped' : ', pointer'
  pictures[`${spec.name}${way}`] = await picture(page, target, anchor, viewport)
  let keyboard = spec.by === 'Shift+F10' ? ((await inside()) ? 'focus inside' : 'focus elsewhere') : undefined

  await setRate(session, slow)
  await page.keyboard.press('Escape')
  let closes: Reading['closes'] = await readMotion(page, target).catch(() => 'at once' as const)
  await settle(page)
  await setRate(session, 1)
  await page.waitForTimeout(250)
  if (await target.isVisible()) closes = 'stays open'
  let focusAfterEscape = (await hasFocus(anchor)) ? 'on its trigger' : 'elsewhere'
  row[side] = { ...resting, moved: `${Math.round(moved * 10) / 10}px`, opens, closes, focusAfterEscape, keyboard }

  // From the keyboard, which rows of their own read in full for a context menu.
  await page.keyboard.press('Escape')
  await page.mouse.move(2, 2)
  await page.waitForTimeout(spec.by === 'hover' ? 500 : 200)
  if (spec.by !== 'click' && spec.by !== 'hover') return
  await focus()
  if (spec.key) await page.keyboard.press(spec.key)
  if (spec.sub) {
    await shown(selector).waitFor({ timeout: 4000 })
    await page.waitForTimeout(300)
    await openSubmenuWithKeys()
  }
  let opened = await target.waitFor({ timeout: 4000 }).then(
    () => true,
    () => false,
  )
  await page.waitForTimeout(400)
  row[side]!.keyboard = !opened ? 'stays closed' : (await inside()) ? 'focus inside' : 'focus on its trigger'
  if (opened) pictures[`${spec.name}, keyboard`] = await picture(page, target, anchor, viewport)
}

/** Draws every popup as a row, with the three sides beside each other at one scale. */
async function writePicture(browser: Browser, key: string) {
  let sources = shots[key]!
  let rows = [...new Set(sides.flatMap((side) => Object.keys(sources[side] ?? {})))]
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, scale }) => {
      let load = async (source: string | null) => {
        if (!source) return null
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, sources }) => ({ name, images: await Promise.all(sources.map(load)) })),
      )
      let [gap, label] = [20, 190]
      let widths = titles.map((_, column) =>
        Math.max(160, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(40, ...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 6, 18)
      context.font = '13px sans-serif'
      let left = label
      for (let [column, title] of titles.entries()) {
        context.fillText(title, left, 46)
        left += widths[column]! + gap
      }
      let top = 56
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 6, top + heights[index]! / 2, label - 12)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          else context.fillText("Doesn't open", left, top + 24)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.86)
    },
    {
      caption: key,
      scale: 0.6,
      titles: sides.map((side) => titles[side]),
      rows: rows.map((name) => ({
        name,
        sources: sides.map((side) => {
          let shot = sources[side]?.[name]
          return shot ? `data:image/png;base64,${shot.toString('base64')}` : null
        }),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', `${key.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

// A browser per window size that really runs at 2x: with an emulated scale, a screenshot sometimes leaves out a popup
// that CSS anchor positioning flipped, though the page shows it.
const [desktopBrowser, phoneBrowser] = await Promise.all(
  viewports.map(({ width, height }) =>
    chromium.launch({ args: ['--force-device-scale-factor=2', `--window-size=${width},${height}`] }),
  ),
)
const browsers = { desktop: desktopBrowser!, phone: phoneBrowser! }
const names = Object.keys(components).filter((name) => !values.only || values.only.includes(name))
const jobs = names.flatMap((component) =>
  viewports.flatMap((viewport) => sides.map((side) => ({ component, viewport, side }))),
)
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift())
    await readPage(browsers[job.viewport.name], job.side, job.component, job.viewport)
}
await Promise.all(Array.from({ length: 8 }, work))
const order = names.flatMap((component) =>
  viewports.flatMap((viewport) => themes.map((theme) => `${component} ${viewport.name} ${theme}`)),
)
const painter = await chromium.launch()
await Promise.all(order.map((key) => writePicture(painter, key)))
const captured = `${new Date().toISOString()} in Chromium ${painter.version()}, headless`
await Promise.all([painter, ...Object.values(browsers)].map((browser) => browser.close()))

const readings = Object.fromEntries(order.map((key) => [key, record[key]!]))
writeFileSync(
  join(out, 'popups.json'),
  `${JSON.stringify({ captured, builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }, readings }, null, 1)}\n`,
)

const moment = ({ opacity, scale, x, y }: Moment) =>
  `${opacity * 100}% strong, ${scale * 100}% large, ${x}px ${y}px away`
const show = (value: unknown): string => {
  if (value === undefined) return 'not read'
  if (typeof value !== 'object' || value === null) return String(value)
  let { length, curve, start, middle, end } = value as Motion
  return `${length} ${curve}: from ${moment(start)}, halfway ${moment(middle)}, to ${moment(end)}`
}
const properties = [
  'side',
  'align',
  'box',
  'gap',
  'left',
  'from',
  'padding',
  'contentGap',
  'corner',
  'edge',
  'background',
  'foreground',
  'edgeColor',
  'origin',
  'hits',
  'moved',
  'opens',
  'closes',
  'focusAfterEscape',
  'keyboard',
] as const
interface Line {
  where: string
  part: string
  property: string
  values: string[]
}
/** Joins the widths and themes that read the same, so each value is one line. */
function lines(which: 'fixed' | 'different' | 'same') {
  let joined = new Map<string, Line>()
  for (let [key, rows] of Object.entries(readings)) {
    for (let [part, row] of Object.entries(rows)) {
      for (let property of properties) {
        // A popup that stays closed has nothing else to compare.
        if (property !== 'opens' && sides.some((side) => row[side]?.opens === 'stays closed')) continue
        if (sides.every((side) => row[side]?.[property] === undefined)) continue
        let [shadcn, before, after] = sides.map((side) => show(row[side]?.[property]))
        let kind = shadcn !== after ? 'different' : before !== after ? 'fixed' : 'same'
        if (kind !== which) continue
        let [component, ...place] = key.split(' ')
        let id = [component, part, property, shadcn, before, after].join('|')
        let line = joined.get(id)
        if (line) line.where += `, ${place.join(' ')}`
        else
          joined.set(id, {
            where: place.join(' '),
            part: `${component}: ${part}`,
            property,
            values: [shadcn!, before!, after!],
          })
      }
    }
  }
  return [...joined.values()].map(({ where, part, property, values }) => {
    let places = where.split(', ').length === 4 ? 'all' : where
    return `| ${part} | ${places} | ${property} | ${values.join(' | ')} |`
  })
}
const header = [
  '| Popup | Width and theme | Property | shadcn | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
const missing = Object.entries(readings).flatMap(([key, rows]) =>
  Object.entries(rows).flatMap(([part, row]) =>
    sides.flatMap((side) => (row[side]?.missing ? [`- ${key}, ${part}, ${titles[side]}: ${row[side]!.missing}`] : [])),
  ),
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# shadcn's popups, before and after #1489",
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'A motion reads how strong and large the popup shows, and how far it is from where it lands, beyond what shrinking toward its origin moves it.',
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...header,
    ...lines('fixed'),
    '',
    '## Still different from shadcn',
    '',
    ...header,
    ...lines('different'),
    '',
    '## The same before and after',
    '',
    ...header,
    ...lines('same'),
    '',
    '## With reduced motion and in forced colors, after',
    '',
    '| Popup | Width and theme | Reduced motion opens | Edge in forced colors |',
    '| --- | --- | --- | --- |',
    ...Object.entries(readings).flatMap(([key, rows]) =>
      Object.entries(rows).map(
        ([part, row]) =>
          `| ${key.split(' ')[0]}: ${part} | ${key.split(' ').slice(1).join(' ')} | ${row.reduced?.opens ?? 'not read'} | ${row.forced?.edge ?? 'not read'} |`,
      ),
    ),
    '',
    ...(missing.length > 0 ? ['## Not read', '', ...missing, ''] : []),
  ].join('\n'),
)
console.log(`Wrote ${out}${missing.length > 0 ? `, ${missing.length} not read` : ''}`)
