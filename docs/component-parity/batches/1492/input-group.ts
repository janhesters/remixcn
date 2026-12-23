// Compares Input Group in shadcn's Nova style with two RemixCN builds, the one
// before #1492 and the one after it, in headless Chromium. It builds the same
// groups on each page from that page's own rendered parts, in one column of
// one width, font and words, so only the style can differ. It reads and
// pictures them in every state, counts the pixels a press reaches and the ones
// painted differently, and measures how readable an enabled field stays beside
// a disabled button. On the docs pages, whose examples run, it presses, taps
// and types, and measures each example and every component page that shows a
// group. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1492/input-group.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes input-group.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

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
type Row = Partial<Record<Side, string>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/input-group-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const panelWidth = 360

/** A group of the column: its control, then its addons, each with what it holds. */
interface Sample {
  control?: 'input' | 'textarea'
  value?: string
  attributes?: Record<string, string>
  addons?: { align: string; holds: string[] }[]
  dir?: string
}
const samples: Record<string, Sample> = {
  'input alone': {},
  'icon at the start': { addons: [{ align: 'inline-start', holds: ['icon'] }] },
  'text at both ends': {
    value: '120.00',
    addons: [
      { align: 'inline-start', holds: ['text:CHF'] },
      { align: 'inline-end', holds: ['text:incl. VAT'] },
    ],
  },
  'icon button': { value: '0042', addons: [{ align: 'inline-end', holds: ['icon-xs'] }] },
  'text button': { value: 'Acme', addons: [{ align: 'inline-end', holds: ['xs:Search'] }] },
  'button at the start': { addons: [{ align: 'inline-start', holds: ['xs:Search'] }] },
  key: { addons: [{ align: 'inline-end', holds: ['kbd'] }] },
  'text above an input': { addons: [{ align: 'block-start', holds: ['text:Full name'] }] },
  'text below an input': { addons: [{ align: 'block-end', holds: ['text:USD'] }] },
  'button below a textarea': {
    control: 'textarea',
    addons: [{ align: 'block-end', holds: ['text:0/280', 'sm:Post'] }],
  },
  invalid: {
    value: '123.456',
    attributes: { 'aria-invalid': 'true' },
    addons: [{ align: 'inline-start', holds: ['icon'] }],
  },
  disabled: { value: 'Acme', attributes: { disabled: '' }, addons: [{ align: 'inline-start', holds: ['icon'] }] },
  'disabled button': { value: 'Acme', addons: [{ align: 'inline-end', holds: ['icon-xs:disabled'] }] },
  'right to left': {
    value: 'فاتورة',
    dir: 'rtl',
    addons: [
      { align: 'inline-start', holds: ['icon'] },
      { align: 'inline-end', holds: ['text:١٢'] },
    ],
  },
}
const focusable = ['icon at the start', 'button below a textarea', 'invalid']

/** Runs in the page: builds the column from the classes of the page's own parts. */
function buildPanel({ width, samples }: { width: number; samples: Record<string, Sample> }) {
  let within = '[data-slot="input-group"]'
  let pick = (what: string, selector: string, matches: (element: Element) => boolean = () => true) => {
    let found = [...document.querySelectorAll(selector)].find(matches)
    if (!found) throw new Error(`The page shows no ${what}`)
    return found
  }
  // shadcn writes a button's variant only into its classes, and RemixCN into data-variant.
  let isVariant = (element: Element, variant: string) =>
    element.getAttribute('data-variant') === variant || element.classList.contains(`cn-button-variant-${variant}`)
  let button = (size: string, variant: string) =>
    pick(
      `${variant} ${size} button`,
      `${within} button[data-size="${size}"]`,
      (element) => isVariant(element, variant) && !element.closest('[style*="--radius"]'),
    )
  let classes = {
    group: pick('group', within, (element) => !element.closest('[data-slot="button-group"]')).className,
    input: pick('input', `${within} > input[data-slot="input-group-control"]`).className,
    textarea: pick(
      'textarea',
      `${within} > textarea[data-slot="input-group-control"]`,
      (element) =>
        getComputedStyle(element).minHeight === '64px' && !/mono/i.test(getComputedStyle(element).fontFamily),
    ).className,
    kbd: pick('key', `${within} kbd[data-slot="kbd"]`).className,
    'icon-xs': button('icon-xs', 'ghost').className,
    xs: button('xs', 'secondary').className,
    sm: button('sm', 'default').className,
  } as Record<string, string>
  let addonOf = (align: string) => pick(`${align} addon`, `${within} > [data-align="${align}"]`)
  let textOf = pick(
    'addon text',
    `${within} > [data-align] > span:not([data-slot="spinner"])`,
    (element) => getComputedStyle(element).fontSize === '14px' && getComputedStyle(element).flexGrow === '0',
  )
  let svg = (paths: string) => {
    let holder = document.createElement('div')
    holder.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`
    return holder.firstElementChild!
  }
  let search = '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
  let copy =
    '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'
  let build = (what: string) => {
    let [kind, words = ''] = what.split(':') as [string, string?]
    if (kind === 'icon') return svg(search)
    if (kind === 'text') {
      let span = document.createElement('span')
      span.className = textOf.className
      if (textOf.hasAttribute('data-slot')) span.setAttribute('data-slot', textOf.getAttribute('data-slot')!)
      span.textContent = words
      return span
    }
    if (kind === 'kbd') {
      let key = document.createElement('kbd')
      key.className = classes.kbd!
      key.setAttribute('data-slot', 'kbd')
      key.textContent = 'K'
      return key
    }
    let made = document.createElement('button')
    made.type = 'button'
    made.className = classes[kind]!
    made.setAttribute('data-slot', 'button')
    made.setAttribute('data-size', kind)
    made.setAttribute('data-variant', { xs: 'secondary', sm: 'default' }[kind] ?? 'ghost')
    if (kind === 'icon-xs') {
      made.setAttribute('aria-label', 'Copy')
      made.append(svg(copy))
      made.disabled = words === 'disabled'
    } else made.textContent = words
    return made
  }
  let panel = document.createElement('div')
  panel.id = 'panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:12px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let [name, { control = 'input', value = '', attributes = {}, addons = [], dir }] of Object.entries(samples)) {
    let group = document.createElement('div')
    group.className = classes.group!
    group.setAttribute('role', 'group')
    group.setAttribute('data-slot', 'input-group')
    group.setAttribute('data-part', name)
    if (dir) group.dir = dir
    let field = document.createElement(control)
    field.className = classes[control]!
    field.setAttribute('data-slot', 'input-group-control')
    field.setAttribute('aria-label', name)
    field.placeholder = 'Type here'
    field.defaultValue = value
    for (let [attribute, content] of Object.entries(attributes)) field.setAttribute(attribute, content)
    group.append(field)
    for (let { align, holds } of addons) {
      let addon = document.createElement('div')
      addon.className = addonOf(align).className
      addon.setAttribute('role', 'group')
      addon.setAttribute('data-slot', 'input-group-addon')
      addon.setAttribute('data-align', align)
      addon.append(...holds.map(build))
      if (holds.length > 1) (addon.lastElementChild as HTMLElement).style.marginInlineStart = 'auto'
      group.append(addon)
    }
    panel.append(group)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a picture compares the style and not the font (row 9).
  sheet.textContent = '#panel * { font-family: sans-serif !important; caret-color: transparent }'
  document.head.append(sheet)
  // The page behind the column would only slow every picture down.
  for (let element of document.body.children)
    (element as HTMLElement).style?.setProperty('display', 'none', 'important')
  document.body.append(panel)
}

type Reading = Record<string, string>

/** Runs in the page: how a group and its parts look now, with their colors as sRGB. */
function readGroup(selector: string): Reading {
  let group = document.querySelector<HTMLElement>(selector)!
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
  // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  let shadow = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let box = group.getBoundingClientRect()
  let size = (element: Element) => {
    let { width, height } = element.getBoundingClientRect()
    return `${round(width)} × ${round(height)}`
  }
  let place = (element: Element) => {
    let { left, top } = element.getBoundingClientRect()
    return `${round(left - box.left)} in, ${round(top - box.top)} down`
  }
  // The pixels of the group, and up to 8 around it, that take a press on each part.
  let presses = new Map<Element | null, number>()
  let field = { inside: 0, past: 0 }
  for (let y = Math.floor(box.top) - 5; y < box.bottom + 5; y++)
    for (let x = Math.floor(box.left) - 8; x < box.right + 8; x++) {
      let hit = document.elementFromPoint(x + 0.5, y + 0.5)
      let part = hit?.closest('button, [data-slot="input-group-addon"], [data-slot="input-group-control"]') ?? null
      presses.set(part, (presses.get(part) ?? 0) + 1)
      if (!part || !group.contains(part) || part.tagName === 'BUTTON') continue
      let isInside = x + 0.5 > box.left && x + 0.5 < box.right && y + 0.5 > box.top && y + 0.5 < box.bottom
      field[isInside ? 'inside' : 'past']++
    }
  let pressed = (element: Element) => `${presses.get(element) ?? 0} px²`
  let reading: Reading = {}
  let style = getComputedStyle(group)
  let moving = style.transitionProperty
    .split(', ')
    .filter((name) => /^(color|background-color|border-color|box-shadow)$/.test(name))
  Object.assign(reading, {
    'group: size': size(group),
    'group: border': line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    'group: radius': style.borderTopLeftRadius,
    'group: fill': rgb(style.backgroundColor),
    'group: shadow': shadow(style.boxShadow),
    'group: outline': line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    'group: opacity': style.opacity,
    'group: transition': moving.join(', '),
    'group: press on the field and addons, inside the border box': `${field.inside} px²`,
    'group: press on the field and addons, past the border box': `${field.past} px²`,
  })
  let control = group.querySelector('[data-slot="input-group-control"]')!
  let own = getComputedStyle(control)
  Object.assign(reading, {
    'control: size': size(control),
    'control: place': place(control),
    'control: padding': own.padding,
    'control: text': `${own.fontSize} / ${own.lineHeight}`,
    'control: color': rgb(own.color),
    'control: fill': rgb(own.backgroundColor),
    'control: opacity': own.opacity,
    'control: cursor': own.pointerEvents === 'none' ? 'of the group behind it' : own.cursor,
    'control: press': pressed(control),
  })
  for (let addon of group.querySelectorAll('[data-slot="input-group-addon"]')) {
    let name = `${addon.getAttribute('data-align')} addon`
    let look = getComputedStyle(addon)
    Object.assign(reading, {
      [`${name}: size`]: size(addon),
      [`${name}: place`]: place(addon),
      [`${name}: padding`]: look.padding,
      [`${name}: color`]: rgb(look.color),
      [`${name}: text`]: `${look.fontSize} / ${look.lineHeight}, ${look.fontWeight}`,
      [`${name}: cursor`]: look.cursor,
      [`${name}: opacity`]: look.opacity,
      [`${name}: press`]: pressed(addon),
    })
    for (let part of addon.children) {
      let is = part.tagName.toLowerCase()
      let kind = `${addon.getAttribute('data-align')} ${{ svg: 'icon', span: 'text', kbd: 'key' }[is] ?? 'button'}`
      let looks = getComputedStyle(part)
      let icon = part.querySelector('svg')
      Object.assign(reading, {
        [`${kind}: size`]: size(part),
        [`${kind}: place`]: place(part),
        [`${kind}: color`]: rgb(looks.color),
        ...(is === 'button' && {
          [`${kind}: padding`]: looks.padding,
          [`${kind}: radius`]: looks.borderTopLeftRadius,
          [`${kind}: fill`]: rgb(looks.backgroundColor),
          [`${kind}: opacity`]: looks.opacity,
          [`${kind}: press`]: pressed(part),
          [`${kind}: moves`]: looks.translate === 'none' && looks.transform === 'none' ? 'no' : '1px down',
          ...(icon && { [`${kind}: icon`]: size(icon) }),
        }),
        ...(is === 'kbd' && { [`${kind}: radius`]: looks.borderTopLeftRadius }),
      })
    }
  }
  return reading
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

const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = {}
const presses: Record<string, Row> = {}
const examples: Record<string, Row> = {}
const readable: Record<string, Row> = {}
const contrast: Record<string, Row> = {}
const forced: Record<string, Row> = {}
const large: Record<string, Row> = {}
const catalog: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const crops: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const note = (record: Record<string, Row>, name: string, side: Side, value: string) => {
  ;(record[name] ??= {})[side] = value
}

const newContext = (browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> =>
  browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  page.setDefaultTimeout(20_000)
  let load = async () => {
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 20_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    // A stylesheet that failed to load would leave plain browser controls to measure.
    let styled = await page.evaluate(() => {
      let sheets = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')]
      let group = document.querySelector('[data-slot="input-group"]')
      return sheets.every((link) => link.sheet) && (!group || getComputedStyle(group).borderTopLeftRadius !== '0px')
    })
    if (!styled) throw new Error(`${side} ${path} loaded without its styles`)
    return response
  }
  // The live site drops a request now and then; a third failure ends the run.
  let response = await load().catch(load).catch(load)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Opens a component's docs page, once its examples run unless it's only measured. */
async function openDocs(context: BrowserContext, side: Side, name: string, isUsed = true) {
  let page = await openPage(
    context,
    side,
    side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`,
  )
  if (!isUsed) return page
  // React marks each element it hydrated.
  if (side === 'shadcn')
    await page.waitForFunction(() => {
      let buttons = [...document.querySelectorAll('.preview [data-slot="input-group"] button')]
      return buttons.every((button) => Object.keys(button).some((name) => name.startsWith('__reactProps')))
    })
  else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
  return page
}

/** The contrast of a group's typed text or placeholder, as its opacities paint it over the page. */
const readContrast = (group: Locator) =>
  group.evaluate((element) => {
    let canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    let context = canvas.getContext('2d', { willReadFrequently: true })!
    let paint = (layers: [color: string, alpha: number][]) => {
      for (let [color, alpha] of layers) {
        context.globalAlpha = alpha
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
      }
      return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).map((byte) => byte / 255)
    }
    let luminance = (bytes: number[]) => {
      let [red, green, blue] = bytes.map((byte) => (byte <= 0.04045 ? byte / 12.92 : ((byte + 0.055) / 1.055) ** 2.4))
      return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!
    }
    let page = getComputedStyle(document.querySelector('#panel')!).backgroundColor
    let box = getComputedStyle(element)
    let dim = Number(box.opacity)
    let control = element.querySelector('[data-slot="input-group-control"]')!
    let surface: [string, number][] = [
      [page, 1],
      [box.backgroundColor, dim],
    ]
    let ratio = (color: string) => {
      let [ground, ink] = [luminance(paint(surface)), luminance(paint([...surface, [color, dim]]))]
      return ((Math.max(ground, ink) + 0.05) / (Math.min(ground, ink) + 0.05)).toFixed(2)
    }
    return `text ${ratio(getComputedStyle(control).color)}:1, placeholder ${ratio(getComputedStyle(control, '::placeholder').color)}:1`
  })

/** Reads and pictures the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/input-group/')
    if (side === 'shadcn') await page.locator('body.style-nova [data-slot="input-group"]').first().waitFor()
    await page.setViewportSize({ width: viewport.width, height: 1200 })
    await page.evaluate(buildPanel, { width: panelWidth, samples })
    let panel = page.locator('#panel')
    let part = (name: string) => panel.locator(`[data-part="${name}"]`)
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let read = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readGroup, `#panel [data-part="${name}"]`)
    }
    for (let name of Object.keys(samples)) {
      await read(name, 'rest')
      ;(crops[`${name}, ${at}`] ??= {})[side] = await part(name).screenshot({ animations: 'disabled' })
    }
    ;(shots[`rest ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })
    note(readable, `beside a disabled button, ${at}`, side, await readContrast(part('disabled button')))

    let states: Buffer[] = []
    for (let name of focusable) {
      let box = (await part(name).boundingBox())!
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part(name).locator('[data-slot="input-group-control"]').focus()
      await settle(page)
      await read(name, 'focus')
      states.push(await page.screenshot({ clip: { x: 0, y: box.y - 10, width: panelWidth, height: box.height + 20 } }))
      await part(name)
        .locator('[data-slot="input-group-control"]')
        .evaluate((element: HTMLElement) => element.blur())
    }
    ;(shots[`focus ${at}`] ??= {})[side] = await stack(browser, states)

    if (!viewport.touch)
      for (let name of ['icon button', 'text button']) {
        await part(name).locator('button').hover()
        await settle(page)
        await read(name, 'hover')
        await page.mouse.down()
        await settle(page)
        await read(name, 'pressed')
        await page.mouse.up()
        await page.mouse.move(viewport.width - 1, 1199)
      }

    // An app's own larger text, as with text at 200%.
    let grown = await part('text at both ends').evaluate((element: HTMLElement) => {
      let parts = element.querySelectorAll<HTMLElement>('input, div, span')
      for (let each of parts) each.style.cssText = 'font-size:32px;line-height:1.5'
      let box = element.getBoundingClientRect()
      let words = [...element.querySelectorAll('span')].map((span) => span.getBoundingClientRect())
      let cut = words.some((word) => word.top < box.top || word.bottom > box.bottom || word.right > box.right)
      for (let each of parts) each.style.cssText = ''
      return `${box.height}px tall, its text ${cut ? 'reaches past the box' : 'fits'}`
    })
    note(large, `Text at 32px, ${at}`, side, grown)

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await page.keyboard.press('Shift')
    await part('icon at the start').locator('input').focus()
    await settle(page)
    for (let name of ['icon at the start', 'invalid', 'disabled']) {
      let look = await page.evaluate(readGroup, `#panel [data-part="${name}"]`)
      let state = name === 'icon at the start' ? 'focused' : name
      note(forced, `${state}, ${at}`, side, `border ${look['group: border']}, outline ${look['group: outline']}`)
    }
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'none', contrast: 'more' })
    await page.mouse.move(viewport.width - 1, 1199)
    await settle(page)
    for (let name of ['input alone', 'invalid', 'disabled']) {
      let look = await page.evaluate(readGroup, `#panel [data-part="${name}"]`)
      note(contrast, `${name}: border, ${at}`, side, look['group: border']!)
    }
  } finally {
    await context.close()
  }
}

const docsExamples: [name: string, remixcn: string][] = [
  ['lead', 'InputGroupDemo'],
  ['inline-start', 'InputGroupInlineStart'],
  ['inline-end', 'InputGroupInlineEnd'],
  ['block-start', 'InputGroupBlockStart'],
  ['block-end', 'InputGroupBlockEnd'],
  ['icon', 'InputGroupIcon'],
  ['text', 'InputGroupTextAddons'],
  ['button', 'InputGroupButtons'],
  ['kbd', 'InputGroupKbd'],
  ['dropdown', 'InputGroupDropdown'],
  ['spinner', 'InputGroupSpinner'],
  ['textarea', 'InputGroupCodeEditor'],
  ['custom-input', 'InputGroupCustom'],
  ['rtl', 'InputGroupRtl'],
]

async function findExample(page: Page, side: Side, name: string, remixcn: string) {
  let locate =
    side === 'shadcn'
      ? { selector: '.preview', heading: name === 'lead' ? undefined : name }
      : { selector: `[data-docs-example="${remixcn}"] [data-docs-preview]` }
  let mark = `data-example-${name}`
  let found = await locatePreview(page, locate, mark, '[data-slot="input-group"]')
  if (found !== 'found') throw new Error(`${side} shows no ${name}`)
  let preview = page.locator(`[${mark}]`)
  await preview.scrollIntoViewIfNeeded()
  await settle(page)
  return preview
}

/** Measures and pictures the docs page's own examples, then presses, taps and types in them. */
async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openDocs(context, side, 'input-group')
    let at = key(viewport, theme)
    let pictures: Buffer[] = []
    let previews: Record<string, Locator> = {}
    for (let [name, remixcn] of docsExamples) {
      let preview = (previews[name] = await findExample(page, side, name, remixcn))
      let measured = await preview.evaluate((element) => {
        // Layout sizes, since a page may scale a preview.
        let list = (selector: string) =>
          [...element.querySelectorAll<HTMLElement>(selector)]
            .filter((each) => each.checkVisibility())
            .map((each) => `${each.offsetHeight}`)
            .join(', ') || 'none'
        let addon = '[data-slot="input-group"] > [data-align]'
        let icons = [...element.querySelectorAll(`${addon} svg`)].map((icon) => getComputedStyle(icon).width)
        return {
          'groups, px tall': list('[data-slot="input-group"]'),
          'addons, px tall': [...element.querySelectorAll<HTMLElement>(addon)]
            .map((each) => each.offsetHeight)
            .sort((left, right) => left - right)
            .join(', '),
          'buttons, px tall': list(`${addon} > button`),
          // As painted: a corner rounds by half the height at most.
          'corners of groups and buttons':
            [...element.querySelectorAll<HTMLElement>(`[data-slot="input-group"], ${addon} > button`)]
              .filter((each) => each.checkVisibility())
              .map((each) => {
                let radius = Math.min(parseFloat(getComputedStyle(each).borderTopLeftRadius), each.offsetHeight / 2)
                return `${Math.round(radius * 10) / 10}`
              })
              .join(', ') || 'none',
          'icons, wide': icons.join(', ') || 'none',
          shadow: getComputedStyle(element.querySelector('[data-slot="input-group"]')!).boxShadow.includes(
            '0px 1px 2px',
          )
            ? 'small'
            : 'none',
        }
      })
      for (let [part, value] of Object.entries(measured)) note(examples, `${name}: ${part}, ${at}`, side, value)
      let groups = preview.locator('[data-slot="input-group"]')
      let first = (await groups.first().boundingBox())!
      let last = (await groups.last().boundingBox())!
      let width = Math.min(480, viewport.width)
      let left = Math.max(0, Math.min(viewport.width - width, first.x - 16))
      let clip = { x: left, y: Math.max(0, first.y - 12), width, height: last.y + last.height - first.y + 24 }
      if (['icon', 'text', 'button', 'dropdown', 'spinner', 'textarea'].includes(name))
        pictures.push(await page.screenshot({ clip, animations: 'disabled' }))
    }
    ;(shots[`docs examples ${at}`] ??= {})[side] = await stack(browser, pictures)

    let how = viewport.touch ? 'taps' : 'clicks'
    let focused = (what: Locator) => what.evaluate((element) => element === document.activeElement)
    let hit = async (preview: Locator, name: string, target: string, points: (box: Box) => [number, number][]) => {
      await preview.scrollIntoViewIfNeeded()
      let control = preview.locator('[data-slot="input-group-control"]').first()
      let count = 0
      let all = points((await preview.locator(target).first().boundingBox())!)
      for (let [x, y] of all) {
        await control.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
        await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
        if (await focused(control)) count++
      }
      note(presses, `${name}, ${at}`, side, `${count} of ${all.length} ${how} focus the field`)
    }
    let edges = ({ x, y, width, height }: Box): [number, number][] => [
      [x + width / 2, y + height / 2],
      [x + width / 2, y + 1],
      [x + width / 2, y + height - 1],
    ]
    await hit(previews.lead!, "the input's middle, top and bottom edge", '[data-slot="input-group-control"]', edges)
    await hit(previews.lead!, "the icon's addon, middle, top and bottom edge", '[data-align="inline-start"]', edges)
    await hit(previews.lead!, "the text's addon, middle, top and bottom edge", '[data-align="inline-end"]', edges)
    await hit(previews['block-end']!, 'the footer below an input', '[data-align="block-end"]', edges)

    if (!viewport.touch) {
      // Tab from the first group of the Button example to the third one's button.
      let buttons = previews.button!
      await buttons.locator('[data-slot="input-group-control"]').first().focus()
      let stops: string[] = []
      for (let index = 0; index < 8; index++) {
        stops.push(
          await buttons.evaluate((element) => {
            let active = document.activeElement
            if (!active || !element.contains(active)) return ''
            let name = active.getAttribute('aria-label') ?? active.getAttribute('placeholder') ?? active.textContent
            return `${active.tagName.toLowerCase()} ${name?.trim() || 'without a name'}`
          }),
        )
        await page.keyboard.press('Tab')
      }
      note(presses, `Button example: Tab stops, ${at}`, side, stops.filter(Boolean).join(' → '))
    }
    // The info button opens its popover, and Escape gives the focus back.
    let info = previews.button!.locator('[data-slot="input-group"]').nth(1).locator('button').first()
    await info.scrollIntoViewIfNeeded()
    await (viewport.touch ? info.tap() : info.click())
    let notice = page.getByText('Your connection is not secure.', { exact: true })
    await notice.waitFor({ state: 'visible' }).catch((error: unknown) => {
      throw new Error(`${side}'s info popover stayed closed, ${at}`, { cause: error })
    })
    let small = await notice.evaluate((element) => {
      let box = element.closest('[data-slot="popover-content"], [popover]')!.getBoundingClientRect()
      return box.left >= 0 && box.right <= innerWidth ? 'in the window' : 'past the window'
    })
    await settle(page)
    let place = await notice.evaluate((element) => {
      let popup = element.closest<HTMLElement>('[data-slot="popover-content"], [popover]')!
      // shadcn draws the popup's edge around its box, and RemixCN inside it.
      let edge = getComputedStyle(popup).borderTopWidth === '0px' ? 1 : 0
      let group = [...document.querySelectorAll('[data-slot="input-group"]')].find((each) =>
        each.querySelector('button[aria-expanded="true"], [data-popup-open], [aria-expanded="true"]'),
      )!
      let [box, around] = [popup.getBoundingClientRect(), group.getBoundingClientRect()]
      let lines = [element, element.nextElementSibling!].map((line) => line.getBoundingClientRect())
      let round = (value: number) => Math.round(value * 10) / 10
      return `${round(box.top - edge - around.bottom)}px below the group, ${round(around.left - box.left + edge)}px out from its start, ${round(lines[1]!.top - lines[0]!.bottom)}px between its lines`
    })
    note(presses, `the info popover's place, ${at}`, side, place)
    ;(shots[`popover ${at}`] ??= {})[side] = await clipAround(page, info, viewport)
    await page.keyboard.press('Escape')
    await notice.waitFor({ state: 'hidden' })
    // shadcn's trigger is the addon around the button, and RemixCN's the button itself.
    let back = await info.evaluate((button) => {
      let active = document.activeElement
      return active === button || (active === button.parentElement && active?.hasAttribute('aria-expanded') === true)
    })
    note(
      presses,
      `the info button, ${at}`,
      side,
      `opens its popover ${small}; Escape closes it, focus ${back ? 'back on its trigger' : 'elsewhere'}`,
    )

    let growing = previews['custom-input']!.locator('textarea')
    await growing.focus()
    let height = () => growing.evaluate((element) => element.getBoundingClientRect().height)
    let empty = await height()
    for (let line = 1; line <= 5; line++) {
      await page.keyboard.type(`Line ${line}`)
      if (line < 5) await page.keyboard.press('Enter')
    }
    await settle(page)
    note(presses, `Custom Input with five typed lines, ${at}`, side, `${empty}px to ${await height()}px tall`)
  } finally {
    await context.close()
  }
}

interface Box {
  x: number
  y: number
  width: number
  height: number
}

/** Pictures the window around an open popup's trigger. */
async function clipAround(page: Page, trigger: Locator, viewport: Viewport) {
  await settle(page)
  let box = (await trigger.boundingBox())!
  let width = Math.min(480, viewport.width)
  let x = Math.max(0, Math.min(viewport.width - width, box.x - 20))
  let y = Math.max(0, Math.min(viewport.height - 220, box.y - 90))
  return page.screenshot({ clip: { x, y, width, height: 220 } })
}

/** Every component page that finding 24 names for Input Group. */
const pages = [
  'button-group',
  'calendar',
  'combobox',
  'date-picker',
  'empty',
  'input',
  'input-group',
  'kbd',
  'message-scroller',
  'spinner',
]

/** Lists the heights and shadows of the groups a component's page shows. */
async function readPage(browser: Browser, side: Side, viewport: Viewport, name: string) {
  let context = await newContext(browser, viewport, 'light')
  try {
    let page = await openDocs(context, side, name, false)
    let shown = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[data-slot="input-group"], [data-slot="combobox-box"]')]
        .filter((group) => group.checkVisibility() && group.closest('.preview, [data-docs-preview]'))
        .map((group) => {
          let falls = getComputedStyle(group)
            .boxShadow.split(/,(?![^(]*\))/)
            .some((layer) => / 0px 1px 2px/.test(layer))
          return `${group.offsetHeight}px${falls ? ' with a shadow' : ''}`
        }),
    )
    let sizes = new Map<string, number>()
    for (let size of shown) sizes.set(size, (sizes.get(size) ?? 0) + 1)
    let listed = [...sizes].sort(([left], [right]) => left.localeCompare(right, 'en', { numeric: true }))
    note(
      catalog,
      `${name}, ${viewport.name}`,
      side,
      listed.map(([size, count]) => `${count} at ${size}`).join(', ') || 'none',
    )
  } finally {
    await context.close()
  }
}

/** Draws pictures below each other. */
async function stack(browser: Browser, pictures: Buffer[]) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async (sources) => {
        let images = await Promise.all(
          sources.map(async (source) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return image
          }),
        )
        let canvas = document.createElement('canvas')
        canvas.width = images[0]!.width
        canvas.height = images.reduce((sum, image) => sum + image.height, 0)
        let top = 0
        for (let image of images) {
          canvas.getContext('2d')!.drawImage(image, 0, top)
          top += image.height
        }
        return canvas.toDataURL('image/png')
      },
      pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

/** Counts the pixels that two pictures paint more than a rounding step apart, or says that their sizes differ. */
async function countDifferent(page: Page, pictures: [Buffer, Buffer]) {
  return page.evaluate(
    async (sources) => {
      let [left, right] = await Promise.all(
        sources.map(async (source) => {
          let image = new Image()
          image.src = source
          await image.decode()
          let canvas = document.createElement('canvas')
          canvas.width = image.width
          canvas.height = image.height
          let context = canvas.getContext('2d')!
          context.drawImage(image, 0, 0)
          return context.getImageData(0, 0, image.width, image.height)
        }),
      )
      if (left!.width !== right!.width || left!.height !== right!.height)
        return `another size: ${right!.width / 2} × ${right!.height / 2}px against ${left!.width / 2} × ${left!.height / 2}px`
      let different = 0
      for (let index = 0; index < left!.data.length; index += 4)
        if ([0, 1, 2].some((byte) => Math.abs(left!.data[index + byte]! - right!.data[index + byte]!) > 3)) different++
      return `${different} of ${left!.data.length / 4}`
    },
    pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
  )
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let isDocs = /^(docs|popover)/.test(name)
  let titles = { shadcn: isDocs ? 'shadcn docs' : 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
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
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: `Input Group, ${name}`,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs: (() => Promise<void>)[] = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) => [readPanel, readExamples].map((job) => () => job(browser, side, viewport, theme))),
  ),
)
for (let viewport of viewports)
  for (let name of pages) for (let side of sides) jobs.push(() => readPage(browser, side, viewport, name))
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const painted: Record<string, Row> = {}
let counter = await browser.newPage()
for (let [name, crop] of Object.entries(crops))
  for (let side of ['before', 'after'] as const)
    note(painted, name, side, await countDifferent(counter, [crop.shadcn!, crop[side]!]))
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
writeFileSync(
  join(out, 'input-group.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${novaPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      painted,
      presses,
      readable,
      large,
      forced,
      contrast,
      examples,
      catalog,
    },
    null,
    1,
  )}\n`,
)

/** Joins the sizes and themes that read alike, so each row of values shows once. */
function joined(rows: [name: string, at: string, values: (string | undefined)[]][]) {
  let places = new Map<string, string[]>()
  for (let [name, at, row] of rows) {
    let id = [name, ...row].join('|')
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, all]) => {
    let [name, ...row] = id.split('|')
    return `| ${name} | ${all.length === order.length ? 'all' : all.join(', ')} | ${row.join(' | ')} |`
  })
}
const compared = (matches: boolean) =>
  joined(
    order.flatMap((at) =>
      Object.entries(readings[at]!).flatMap(([part, row]) =>
        Object.keys(row.shadcn!).flatMap((property): [string, string, string[]][] => {
          let [shadcn, before, after] = sides.map((side) => row[side]![property] ?? 'missing') as [
            string,
            string,
            string,
          ]
          if ((shadcn === after) !== matches || (matches && before === after)) return []
          return [[`${part}: ${property}`, at, [shadcn, before, after]]]
        }),
      ),
    ),
  )
const table = (first: string, record: Record<string, Row>, columns: readonly Side[] = sides) => [
  `| ${first} | Size and theme | ${columns.map((side) => ({ shadcn: 'shadcn', before: 'Before', after: 'After' })[side]).join(' | ')} |`,
  `| --- | --- |${' --- |'.repeat(columns.length)}`,
  ...joined(
    Object.entries(record)
      .sort(([left], [right]) => left.localeCompare(right, 'en'))
      .map(([name, row]) => {
        let split = name.lastIndexOf(', ')
        return [name.slice(0, split), name.slice(split + 2), columns.map((side) => row[side])]
      }),
  ),
]
const header = [
  '| Group, state: part: property | Size and theme | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Input Group beside shadcn's Nova, before and after #1492",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${novaPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...compared(true),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...compared(false),
    '',
    '## Pixels painted differently from Nova, at rest',
    '',
    'The same words in the same font, at two device pixels per CSS pixel.',
    '',
    ...table('Group', painted, ['before', 'after']),
    '',
    '## Presses and keys',
    '',
    "On each site's own docs page, whose examples run. Clicks and taps land on the middle and one pixel inside the top and bottom edge.",
    '',
    ...table('What', presses),
    '',
    '## An enabled field beside a disabled button',
    '',
    'The contrast of its text and placeholder against its fill, as painted.',
    '',
    ...table('Field', readable),
    '',
    '## Larger text',
    '',
    ...table('Group', large),
    '',
    '## In forced colors',
    '',
    ...table('Group', forced),
    '',
    '## With more contrast',
    '',
    ...table('Group', contrast),
    '',
    "## The docs page's examples",
    '',
    ...table('Example: part', examples),
    '',
    '## Every component page with an Input Group (row 24)',
    '',
    'The heights of the groups each docs page shows in its examples, in the light theme.',
    '',
    '| Page | Window | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...pages.flatMap((name) =>
      viewports.map((viewport) => {
        let row = catalog[`${name}, ${viewport.name}`]!
        return `| ${name} | ${viewport.name} | ${sides.map((side) => row[side]).join(' | ')} |`
      }),
    ),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
