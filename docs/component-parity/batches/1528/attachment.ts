// Compares Attachment in shadcn's Nova style with two RemixCN builds, the one
// before #1528 and the one after it, in headless Chromium. shadcn's docs page
// draws Attachment in Rhea, so the reference is shadcn's own example page with
// the default preset, which draws the same parts in Nova. The capture copies
// each page's rendered parts into one column of the same width, font, words
// and icons, so only their style can differ. It reads and pictures them at
// rest, under the pointer, with keyboard focus and in forced colors, counts
// the pixels that take a press, and presses each trigger and its action with
// the mouse or, on the phone, by touch, and with the keyboard. It also presses
// the real Trigger example on both docs pages. It reaches ui.shadcn.com, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/1528/attachment.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes attachment.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Page } from 'playwright'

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
const novaPath = '/preview/base/attachment-example?preset=b0'
const docsPaths: Record<Side, string> = {
  shadcn: '/docs/components/base/attachment',
  before: '/docs/components/attachment/',
  after: '/docs/components/attachment/',
}
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const panelHeight = 3400

type Reading = Record<string, string>
type Row<Value = string> = Partial<Record<Side, Value>>

/** Runs in the page: builds the column from copies of the page's own parts. */
function buildPanel(width: number) {
  let slot = (name: string) => `[data-slot="attachment${name && `-${name}`}"]`
  let find = (selector: string) => {
    let element = document.querySelector<HTMLElement>(selector)
    if (!element) throw new Error(`The page shows no ${selector}`)
    return element
  }
  let shell = (selector: string, tag?: string) => {
    let element = find(selector)
    let copy = document.createElement(tag ?? element.tagName)
    for (let { name, value } of element.attributes)
      if (/^(class|data-slot|data-variant|data-size|data-orientation|data-state)$/.test(name))
        copy.setAttribute(name, value)
    return copy
  }
  let icon = (path: string) => {
    let svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    for (let [name, value] of Object.entries({
      viewBox: '0 0 24 24',
      width: '24',
      height: '24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
    }))
      svg.setAttribute(name, value)
    svg.innerHTML = `<path d="${path}"/>`
    return svg
  }
  let photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="#475569"/><circle cx="112" cy="40" r="18" fill="#fde68a"/></svg>')}`

  interface Card {
    name: string
    size?: string
    orientation?: string
    state?: string
    media?: 'icon' | 'image'
    title?: string
    details?: string
    actions?: boolean
    trigger?: 'button' | 'a'
  }
  let build = (options: Card) => {
    let { name, size = 'default', orientation = 'horizontal', state = 'done', media, trigger } = options
    let part = (element: Element, kind: string) => {
      element.setAttribute('data-part', kind ? `${name}: ${kind}` : name)
      return element as HTMLElement
    }
    let root = part(shell(`${slot('')}[data-size="${size}"][data-orientation="${orientation}"]`), '')
    root.setAttribute('data-state', state)
    if (orientation === 'horizontal') root.style.width = '100%'
    if (media) {
      let holder = part(shell(`${slot('media')}[data-variant="${media}"]`), 'media')
      if (media === 'icon') holder.append(part(icon('M6 3h9l4 4v14H6zM9 12h7M9 16h7'), 'icon'))
      else {
        let image = document.querySelector(slot('image')) ? shell(slot('image')) : document.createElement('img')
        image.setAttribute('src', photo)
        image.setAttribute('alt', '')
        holder.append(image)
      }
      root.append(holder)
    }
    let content = part(shell(slot('content')), 'content')
    let title = part(shell(slot('title')), 'title')
    title.textContent = options.title ?? 'notes.pdf'
    content.append(title)
    if (options.details !== '') {
      let details = part(shell(slot('description')), 'description')
      details.textContent = options.details ?? 'PDF · 2.4 MB'
      content.append(details)
    }
    root.append(content)
    if (options.actions !== false) {
      let actions = part(shell(slot('actions')), 'actions')
      let action = part(shell(slot('action')), 'action')
      action.setAttribute('type', 'button')
      action.setAttribute('aria-label', 'Remove')
      action.append(icon('M18 6 6 18M6 6l12 12'))
      actions.append(action)
      root.append(actions)
    }
    if (trigger) {
      let cover = part(shell(slot('trigger'), trigger), 'trigger')
      cover.setAttribute('aria-label', 'Open')
      cover.setAttribute(trigger === 'a' ? 'href' : 'type', trigger === 'a' ? '#attachment-panel' : 'button')
      root.append(cover)
    }
    return root
  }

  let panel = document.createElement('div')
  panel.id = 'attachment-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  let row = (cards: HTMLElement[]) => {
    let line = document.createElement('div')
    line.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px'
    line.append(...cards)
    panel.append(line)
  }
  let group = (name: string, cards: HTMLElement[]) => {
    let line = shell(slot('group'))
    line.setAttribute('data-part', name)
    line.append(...cards)
    panel.append(line)
  }
  for (let state of ['idle', 'uploading', 'processing', 'error', 'done'])
    panel.append(build({ name: state, state, media: 'icon' }))
  for (let state of ['uploading', 'done']) panel.append(build({ name: `${state} image`, state, media: 'image' }))
  for (let size of ['sm', 'xs']) panel.append(build({ name: size, size, media: 'icon' }))
  for (let size of ['default', 'sm', 'xs'])
    panel.append(build({ name: `${size} content only`, size, title: 'Release notes' }))
  panel.append(
    build({ name: 'long name', media: 'icon', title: 'quarterly-revenue-reconciliation-for-every-region-final.xlsx' }),
  )
  row([
    build({ name: 'vertical', orientation: 'vertical', media: 'icon' }),
    build({ name: 'vertical image', orientation: 'vertical', media: 'image' }),
  ])
  row([
    build({ name: 'vertical error', orientation: 'vertical', media: 'icon', state: 'error' }),
    build({ name: 'vertical uploading image', orientation: 'vertical', media: 'image', state: 'uploading' }),
  ])
  group('group', [
    build({ name: 'group card', orientation: 'vertical', media: 'image', trigger: 'button' }),
    ...['b', 'c', 'd'].map((id) =>
      build({ name: `group card ${id}`, orientation: 'vertical', media: 'icon', trigger: 'button' }),
    ),
  ])
  panel.append(build({ name: 'button card', media: 'icon', trigger: 'button' }))
  panel.append(build({ name: 'link card', media: 'icon', trigger: 'a' }))
  row([build({ name: 'vertical button card', orientation: 'vertical', media: 'image', trigger: 'button' })])

  let sheet = document.createElement('style')
  // One font on all three, so a width compares the style and not the font (row 9).
  sheet.textContent = '#attachment-panel, #attachment-panel * { font-family: sans-serif !important }'
  document.head.append(sheet)
  document.body.append(panel)
  let log: string[] = []
  Object.assign(window, { pressed: log })
  panel.addEventListener('click', (event) => {
    event.preventDefault()
    log.push((event.target as Element).closest('button, a')?.getAttribute('data-part') ?? 'nothing')
  })
}

/** Runs in the page: how parts look now, with their colors as sRGB. Without names, it reads every part. */
function readParts(names: string[] | null): Record<string, Reading> {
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
  let known = new Map<string, string>()
  // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
  let rgb = (color: string) => {
    let before = known.get(color)
    if (before) return before
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    let text = alpha <= 0 ? 'transparent' : alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
    known.set(color, text)
    return text
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${kind} ${rgb(color)}`
  let read = (element: Element): Reading => {
    let style = getComputedStyle(element)
    let box = element.getBoundingClientRect()
    let owner = (
      element.parentElement!.closest('[data-slot="attachment"], [data-slot="attachment-group"]') ?? element
    ).getBoundingClientRect()
    let ring = style.boxShadow
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ')
    let pressable = element.matches('button, a')
    let taken = 0
    if (pressable && element.matches('[data-slot="attachment-trigger"]'))
      for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
        for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
          if (element.contains(document.elementFromPoint(x + 0.5, y + 0.5))) taken++
    let outline = line(style.outlineWidth, style.outlineStyle, style.outlineColor)
    let shimmers = style.backgroundClip === 'text' || style.webkitBackgroundClip === 'text'
    return {
      size: `${round(box.width)} × ${round(box.height)}`,
      place: `${round(box.x - owner.x)}, ${round(box.y - owner.y)}`,
      padding: style.padding,
      gap: style.gap,
      border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
      radius: style.borderRadius,
      text: `${style.fontSize} / ${style.lineHeight} / ${style.fontWeight}`,
      color: rgb(style.color),
      fill: shimmers ? 'shimmer' : rgb(style.backgroundColor),
      opacity: style.opacity,
      ring: ring || 'none',
      outline: outline === 'none' ? outline : `${outline}, offset ${style.outlineOffset}`,
      // auto over a control without text is the arrow.
      cursor: pressable ? style.cursor.replace('auto', 'default') : 'not a control',
      press: taken ? `${taken} px²` : 'not counted',
    }
  }
  return Object.fromEntries(
    [...document.querySelectorAll('#attachment-panel [data-part]')]
      .map((element) => [element.getAttribute('data-part')!, element] as const)
      .filter(([name]) => !names || names.includes(name))
      .map(([name, element]) => [name, read(element)]),
  )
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

const covered = ['button card', 'link card', 'vertical button card', 'group card']
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const readings: Record<string, Record<string, Row<Reading>>> = {}
const presses: Record<string, Row> = {}
const real: Record<string, Row> = {}
const contrast: Record<string, Row> = {}
const forced: Record<string, Row> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const wide = (viewport: Viewport) => Math.min(416, viewport.width)

function newContext(browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    // Holds the shimmer still, so two pictures of it compare.
    reducedMotion: 'reduce',
    hasTouch: viewport.touch,
  })
}

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : docsPaths[side])
    if (side === 'shadcn') await page.locator('body.style-nova [data-slot="attachment-trigger"]').first().waitFor()
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    // The column is taller than the window, so the window grows for it. Its width, which layouts read, stays.
    await page.setViewportSize({ width: viewport.width, height: panelHeight })
    await page.evaluate(buildPanel, wide(viewport))
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let note = async (names: string[] | null, state: string) => {
      for (let [name, reading] of Object.entries(await page.evaluate(readParts, names)))
        (rows[`${name}, ${state}`] ??= {})[side] = reading
    }
    let panel = page.locator('#attachment-panel')
    let picture = async (state: string) => {
      ;(shots[`${state} ${at}`] ??= {})[side] = await panel.screenshot()
    }
    await note(null, 'rest')
    await picture('rest')

    let states: Buffer[] = []
    let clearLog = () => page.evaluate(() => (window as unknown as { pressed: string[] }).pressed.splice(0))
    for (let name of covered) {
      let trigger = panel.locator(`[data-part="${name}: trigger"]`)
      let box = (await trigger.boundingBox())!
      let height = Math.ceil(box.height) + 26
      let clip = { x: 0, y: Math.max(0, box.y - 13), width: wide(viewport), height }
      // A phone has no pointer to rest on a card, so only the desktop reads the hover.
      if (!viewport.touch) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await note([name], 'hover')
        states.push(await page.screenshot({ clip }))
        await page.mouse.move(viewport.width - 1, panelHeight - 1)
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await trigger.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
      await note([name], 'focus')
      states.push(await page.screenshot({ clip }))

      // The middle, then one pixel inside each edge, clear of the action.
      let press = (x: number, y: number) => (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      await clearLog()
      for (let [x, y] of [
        [box.width / 2, box.height / 2],
        [1, box.height / 2],
        [box.width - 1, box.height / 2],
        [box.width / 2, 1],
        [box.width / 2, box.height - 1],
      ])
        await press(box.x + x!, box.y + y!)
      let pointed = await clearLog()
      let action = (await panel.locator(`[data-part="${name}: action"]`).boundingBox())!
      await press(action.x + action.width / 2, action.y + action.height / 2)
      let acted = await clearLog()
      let keys = name === 'link card' ? ['Enter'] : ['Enter', 'Space']
      for (let turn = 0; turn < 5; turn++)
        for (let pressed of keys) {
          await trigger.focus()
          await page.keyboard.press(pressed)
        }
      await settle(page)
      let keyed = await clearLog()
      let took = (list: string[], part: string) => list.filter((pressed) => pressed === `${name}: ${part}`).length
      ;(presses[`${name}, ${at}`] ??= {})[side] =
        `${took(pointed, 'trigger')} of 5 ${viewport.touch ? 'taps' : 'clicks'}, ${took(keyed, 'trigger')} of ${keys.length * 5} keys, a press on the action reaches ${took(acted, 'action') === 1 && acted.length === 1 ? 'only the action' : acted.join(' and ')}`
      await trigger.evaluate((element: HTMLElement) => element.blur())
      if (!viewport.touch) await page.mouse.move(viewport.width - 1, panelHeight - 1)
    }
    ;(shots[`states ${at}`] ??= {})[side] = await stack(browser, states)

    await page.emulateMedia({ contrast: 'more' })
    await settle(page)
    for (let [name, { color }] of Object.entries(await page.evaluate(readParts, ['error: description', 'error: icon'])))
      (contrast[`${name}, ${at}`] ??= {})[side] = color!
    await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
    await settle(page)
    await picture('forced')
    let shown = await page.evaluate(readParts, ['idle', 'done', 'error', 'xs'])
    for (let [name, { border }] of Object.entries(shown)) (forced[`${name}, ${at}`] ??= {})[side] = `border ${border}`
    await page.keyboard.press('Shift')
    for (let name of ['button card', 'group card']) {
      await panel.locator(`[data-part="${name}: trigger"]`).focus()
      let { outline } = (await page.evaluate(readParts, [name]))[name]!
      ;(forced[`${name} with focus, ${at}`] ??= {})[side] = `outline ${outline}`
    }
  } finally {
    await context.close()
  }
}

/** Presses the docs page's own Trigger example, whose card opens a dialog. shadcn's page draws it in Rhea. */
async function pressExample(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, docsPaths[side])
    // shadcn's page hydrates its previews without a mark to wait for.
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    let trigger = page
      .locator('[data-slot="attachment"]')
      .filter({ hasText: 'research-summary.pdf' })
      .locator('[data-slot="attachment-trigger"], [data-slot="dialog-trigger"]')
      .filter({ visible: true })
      .first()
    await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let dialog = page.getByRole('dialog').filter({ hasText: 'research-summary.pdf' })
    let note = (step: string, outcome: string) => {
      ;(real[`${step}, ${key(viewport, theme)}`] ??= {})[side] = outcome
    }
    note('Cursor', await trigger.evaluate((element) => `${element.localName}, ${getComputedStyle(element).cursor}`))
    let box = (await trigger.boundingBox())!
    let press = (x: number, y: number) => (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    let ways: [string, () => Promise<void>][] = [
      ['Press in the middle', () => press(box.x + box.width / 2, box.y + box.height / 2)],
      ['Press 2px inside the start edge', () => press(box.x + 2, box.y + box.height / 2)],
      ['Enter', () => page.keyboard.press('Enter')],
      ['Space', () => page.keyboard.press('Space')],
    ]
    for (let [step, act] of ways) {
      if (step === 'Enter' || step === 'Space') await trigger.focus()
      await act()
      let opened = await dialog.waitFor({ timeout: 4000 }).then(
        () => true,
        () => false,
      )
      await page.waitForTimeout(150)
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      await page.waitForTimeout(150)
      let back = await trigger.evaluate((element) => element === document.activeElement)
      note(
        step,
        `${opened ? 'opens the dialog' : 'nothing'}, Escape ${back ? 'returns focus to the card' : 'loses focus'}`,
      )
    }
    let action = page
      .locator('[data-slot="attachment"]')
      .filter({ hasText: 'research-summary.pdf' })
      .getByRole('button', { name: 'Copy link' })
      .first()
    let place = (await action.boundingBox())!
    await press(place.x + place.width / 2, place.y + place.height / 2)
    await page.waitForTimeout(300)
    note('Press on Copy link', (await dialog.isVisible()) ? 'opens the dialog' : 'the dialog stays closed')
  } finally {
    await context.close()
  }
}

/** Draws pictures below each other. */
async function stack(browser: Browser, pictures: Buffer[]) {
  return draw(browser, { sources: [pictures], titles: [], caption: '', type: 'image/png' })
}

interface Drawing {
  /** Each column's pictures, from the top down. */
  sources: Buffer[][]
  titles: string[]
  caption: string
  type: 'image/png' | 'image/webp'
}

/** Sets columns of pictures beside each other at one scale, under their titles if they have any. */
async function draw(browser: Browser, { sources, titles, caption, type }: Drawing) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ columns, titles, caption, type }) => {
        let loaded = await Promise.all(
          columns.map((sources) =>
            Promise.all(
              sources.map(async (source) => {
                let image = new Image()
                image.src = source
                await image.decode()
                return image
              }),
            ),
          ),
        )
        let gap = titles.length ? 24 : 0
        let head = titles.length ? 84 : 0
        let sum = (list: number[]) => list.reduce((total, value) => total + value, 0)
        let canvas = document.createElement('canvas')
        canvas.width = gap + sum(loaded.map((images) => images[0]!.width + gap))
        canvas.height = head + Math.max(...loaded.map((images) => sum(images.map(({ height }) => height)))) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let [index, images] of loaded.entries()) {
          if (titles.length) context.fillText(titles[index]!, left, 68)
          let top = head
          for (let image of images) {
            context.drawImage(image, left, top)
            top += image.height
          }
          left += images[0]!.width + gap
        }
        return canvas.toDataURL(type, 0.85)
      },
      {
        columns: sources.map((pictures) =>
          pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
        ),
        titles,
        caption,
        type,
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) => [readPanel, pressExample].map((job) => () => job(browser, side, viewport, theme))),
  ),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(
  Object.entries(shots).map(async ([name, row]) =>
    writeFileSync(
      join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`),
      await draw(browser, {
        sources: sides.map((side) => [row[side]!]),
        titles: ['shadcn Nova', 'RemixCN before', 'RemixCN after'],
        caption: `Attachment, ${name}`,
        type: 'image/webp',
      }),
    ),
  ),
)
await browser.close()

const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
/** One line per part: what all three sides share once, and the rest as shadcn, before and after. */
const lines = (record: Record<string, Row<Reading | string>>, indent: string) =>
  Object.entries(record)
    .map(([name, row]) => `${indent}${JSON.stringify(name)}: ${JSON.stringify(compact(row))}`)
    .join(',\n')
function compact(row: Row<Reading | string>) {
  let read = sides.map((side) => row[side]!)
  let brief = (all: unknown[]) => (all.every((value) => value === all[0]) ? all[0] : all)
  let [first] = read
  if (typeof first === 'string') return brief(read)
  return Object.fromEntries(
    Object.keys(first!).map((property) => [property, brief(read.map((side) => (side as Reading)[property]))]),
  )
}
const inputs = {
  captured,
  reference: `${values.shadcn}${novaPath}`,
  builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
}
writeFileSync(
  join(out, 'attachment.json'),
  `{
 "inputs": ${JSON.stringify(inputs)},
 "sides": "One value holds for shadcn, before and after. A list holds one for each, in that order.",
 "readings": {
${order.map((at) => `  ${JSON.stringify(at)}: {\n${lines(readings[at]!, '   ')}\n  }`).join(',\n')}
 },
${Object.entries({ presses, example: real, contrast, forced })
  .map(([name, record]) => ` ${JSON.stringify(name)}: {\n${lines(sorted(record), '  ')}\n }`)
  .join(',\n')}
}\n`,
)

/** Each value that isn't the same on all three. Parts, sizes and themes that read alike share a line. */
function differences(matches: boolean) {
  let places = new Map<string, string[]>()
  for (let at of order)
    for (let [part, row] of Object.entries(readings[at]!)) {
      if (sides.some((side) => !row[side])) throw new Error(`${part} is missing on a side`)
      for (let property of Object.keys(row.after!)) {
        let [shadcn, before, after] = sides.map((side) => row[side]![property])
        if ((shadcn === after) !== matches || (matches && before === after)) continue
        let id = [part, property, shadcn, before, after].join('|')
        places.set(id, [...(places.get(id) ?? []), at])
      }
    }
  let parts = new Map<string, string[]>()
  for (let [id, found] of places) {
    let [part, property, ...read] = id.split('|')
    let where = found.length === order.length ? 'all' : found.join(', ')
    let line = `${property} | ${where} | ${read.join(' | ')}`
    parts.set(line, [...(parts.get(line) ?? []), part!])
  }
  return [...parts].map(([line, names]) => `| ${names.join('<br>')} | ${line} |`)
}
const header = [
  '| Part, state | Property | Size and theme | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
const table = (first: string, reference: string, record: Record<string, Row>) => [
  `| ${first} | ${reference} | Before | After |`,
  '| --- | --- | --- | --- |',
  ...Object.entries(sorted(record)).map(([name, row]) => `| ${name} | ${sides.map((side) => row[side]).join(' | ')} |`),
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Attachment beside shadcn's Nova, before and after #1528",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${novaPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'A size is width × height, a place is measured from the card or, for a card in a group, from the group, and text is size / line height / weight.',
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...differences(true),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...differences(false),
    '',
    '## Presses on the copied cards',
    '',
    'Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.',
    '',
    ...table('Card, size and theme', 'shadcn Nova', presses),
    '',
    "## The docs page's Trigger example",
    '',
    "shadcn's docs page draws Rhea. These are presses on the real example.",
    '',
    ...table('Step, size and theme', 'shadcn docs', real),
    '',
    '## Red text for readers who ask for more contrast',
    '',
    ...table('Part, size and theme', 'shadcn Nova', contrast),
    '',
    '## In forced colors',
    '',
    ...table('Part, size and theme', 'shadcn Nova', forced),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
