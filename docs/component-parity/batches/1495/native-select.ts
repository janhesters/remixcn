// Compares Native Select in shadcn's Nova style with two RemixCN builds, the
// one before #1495 and the one after it, in headless Chromium. It copies each
// page's rendered select into one column of the same font, options and words,
// so only its style can differ, and gives the copies every size and state. It
// reads and pictures them, counts the pixels a press reaches and the ones
// painted differently, clicks, taps and keys through them, and submits,
// validates and resets them in a form. It also measures the docs page's
// examples and the pages of the other components that row 24 names. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1495/native-select.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--cache <dir>]
// --cache keeps shadcn's files in a scratch folder, so a run a slow network broke off resumes.
// It writes native-select.json, summary.md and pairs/ into the folder --out names.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    cache: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })
if (values.cache) mkdirSync(values.cache, { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/native-select-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2
const panelWidth = 300

interface Part {
  size?: 'sm'
  attributes?: Record<string, string>
  /** The option it starts on. */
  value?: string
  /** How wide its container is, when it isn't the column. */
  width?: number
}
/** The copies in the column: each one's name, size, attributes and starting option. */
const parts: Record<string, Part> = {
  default: {},
  small: { size: 'sm' },
  chosen: { value: 'progress' },
  disabled: { attributes: { disabled: '' } },
  'disabled, small': { size: 'sm', attributes: { disabled: '' } },
  invalid: { attributes: { 'aria-invalid': 'true' } },
  'invalid, small': { size: 'sm', attributes: { 'aria-invalid': 'true' } },
  'invalid, disabled': { attributes: { 'aria-invalid': 'true', disabled: '' } },
  'right to left': { attributes: { dir: 'rtl' } },
  'in 110px': { width: 110, value: 'progress' },
}
const focusable = ['default', 'small', 'invalid']

/** Runs in the page: builds the column from copies of the page's own select, with its wrapper and icon if it has them. */
function buildPanel({ width, parts }: { width: number; parts: Record<string, Part> }) {
  let source = document.querySelector<HTMLSelectElement>('select[data-slot="native-select"]')
  if (!source) throw new Error('The page shows no native select')
  let wrapper = source.closest('[data-slot="native-select-wrapper"]')
  let panel = document.createElement('div')
  panel.id = 'select-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;align-items:flex-start;gap:14px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let [name, { size = 'default', attributes = {}, value = '', width: limit }] of Object.entries(parts)) {
    let copy = (wrapper ?? source).cloneNode(true) as HTMLElement
    let select = copy instanceof HTMLSelectElement ? copy : copy.querySelector('select')!
    for (let attribute of ['id', 'name', 'aria-label']) select.removeAttribute(attribute)
    select.setAttribute('data-part', name)
    select.setAttribute('aria-label', name)
    for (let element of new Set([copy, select])) element.setAttribute('data-size', size)
    for (let [attribute, text] of Object.entries(attributes)) select.setAttribute(attribute, text)
    // The direction reaches shadcn's icon through the wrapper, as a page's own does.
    if (attributes.dir) copy.setAttribute('dir', attributes.dir)
    let options = [
      ['', 'Select status'],
      ['todo', 'Todo'],
      ['progress', 'In Progress'],
      ['done', 'Done'],
      ['cancelled', 'Cancelled'],
    ]
    let template = select.querySelector('option')!
    select.replaceChildren(
      ...options.map(([id, label]) => {
        let option = template.cloneNode() as HTMLOptionElement
        option.value = id!
        option.textContent = label!
        option.defaultSelected = id === value
        return option
      }),
    )
    let box = document.createElement('div')
    if (limit) box.style.width = `${limit}px`
    box.append(copy)
    panel.append(box)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a picture compares the style and not the font (row 9).
  sheet.textContent = '#select-panel * { font-family: sans-serif !important }'
  document.head.append(sheet)
  document.body.append(panel)
}

const properties = [
  'size',
  'padding',
  'border',
  'radius',
  'text',
  'color',
  'fill',
  'shadow',
  'outline',
  'opacity',
  'cursor',
  'transition',
  'press',
  'options',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: how a select looks now, with its colors as sRGB. */
function readPart(selector: string): Reading {
  let element = document.querySelector<HTMLSelectElement>(selector)!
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
  let style = getComputedStyle(element)
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let box = element.getBoundingClientRect()
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
    .join(' and ')
  let rows: number[] = []
  let taken = 0
  for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++) {
    let row = 0
    for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
      if (document.elementFromPoint(x + 0.5, y + 0.5) === element) row++
    if (row) rows.push(row)
    taken += row
  }
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)!
  // Only the properties the select itself changes between its states.
  let moving = style.transitionProperty
    .split(', ')
    .filter((name) => /^(color|background-color|border-color|box-shadow)$/.test(name))
  // shadcn dims the wrapper, RemixCN the select.
  let opacity = 1
  for (let node: Element | null = element; node; node = node.parentElement)
    opacity *= Number(getComputedStyle(node).opacity)
  let option = getComputedStyle(element.options[0]!)
  return {
    size: `${round(box.width)} × ${round(box.height)}`,
    padding: style.padding,
    border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    radius: style.borderTopLeftRadius,
    text: `${style.fontSize} / ${style.lineHeight}`,
    color: rgb(style.color),
    fill: rgb(style.backgroundColor),
    shadow: shadow || 'none',
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    opacity: String(opacity),
    cursor: getComputedStyle(hit).cursor.replace('auto', 'default'),
    transition: `${moving.join(', ')} over ${style.transitionDuration.split(', ')[0]}`,
    press: taken ? `${Math.max(...rows)} × ${rows.length}px` : 'none',
    options: `${rgb(option.color)} on ${rgb(option.backgroundColor)}`,
  }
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
const native: Record<string, Row> = {}
const contrast: Record<string, Row> = {}
const catalog: Record<string, Row> = {}
const large: Record<string, Row> = {}
const chevrons: Record<string, Row> = {}
const forced: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const crops: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const note = (record: Record<string, Row>, name: string, side: Side, value: string) => {
  ;(record[name] ??= {})[side] = value
}

interface Stored {
  status: number
  headers: Record<string, string>
  body: Buffer
}
const store = new Map<string, Promise<Stored>>()

async function download(url: string, headers: Record<string, string>, tries = 3): Promise<Stored> {
  try {
    let response = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) })
    let kept = [...response.headers].filter(
      ([name]) => !['content-encoding', 'content-length', 'transfer-encoding', 'set-cookie'].includes(name),
    )
    return {
      status: response.status,
      headers: Object.fromEntries(kept),
      body: Buffer.from(await response.arrayBuffer()),
    }
  } catch (error) {
    if (tries === 1) throw error
    return download(url, headers, tries - 1)
  }
}

/** Reads a file of shadcn's from the cache folder, or downloads it and keeps it there. */
async function obtain(id: string, url: string, headers: Record<string, string>): Promise<Stored> {
  if (!values.cache) return download(url, headers)
  let file = join(values.cache, `${createHash('sha256').update(id).digest('hex')}.json`)
  if (existsSync(file)) {
    let kept = JSON.parse(readFileSync(file, 'utf8')) as Omit<Stored, 'body'> & { body: string }
    return { ...kept, body: Buffer.from(kept.body, 'base64') }
  }
  let response = await download(url, headers)
  if (response.status === 200)
    writeFileSync(file, JSON.stringify({ ...response, body: response.body.toString('base64') }))
  return response
}

/** Opens a context that downloads each of shadcn's files once per run, so its many pages stay quick on a slow network. */
async function newContext(browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  await context.route(
    (url) => url.origin === origins.shadcn,
    async (route) => {
      let request = route.request()
      let headers = request.headers()
      // A prefetch loads pages this run never opens.
      if (request.method() !== 'GET' || headers['next-router-prefetch']) return route.abort().catch(() => {})
      let id = `${headers.rsc ?? ''} ${request.url()}`
      let stored = store.get(id) ?? obtain(id, request.url(), headers)
      store.set(id, stored)
      // The page may close while a file is still on its way.
      await stored.then((response) => route.fulfill(response)).catch(() => route.abort().catch(() => {}))
    },
  )
  return context
}

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Presses the middle and one pixel inside each edge, and says how many presses open the browser's list. */
async function press(page: Page, viewport: Viewport, name: string) {
  let field = page.locator(`#select-panel [data-part="${name}"]`)
  let box = (await field.boundingBox())!
  let points = [
    [0.5, 0.5],
    [1 / box.width, 0.5],
    [1 - 1 / box.width, 0.5],
    [0.5, 1 / box.height],
    [0.5, 1 - 1 / box.height],
  ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
  let [opened, focused] = [0, 0]
  for (let [x, y] of points) {
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    let state = await field.evaluate((element) => ({
      isOpen: element.matches(':open'),
      isFocused: element === document.activeElement,
    }))
    if (state.isOpen) {
      opened++
      await page.keyboard.press('Escape')
    }
    if (state.isFocused) focused++
    await field.evaluate((element: HTMLElement) => element.blur())
  }
  return `${opened} of ${points.length} open the list, ${focused} focus it`
}

/** Keys through a closed select and then its open list, and says what each step leaves chosen. */
async function useKeys(page: Page, viewport: Viewport) {
  let field = page.locator('#select-panel [data-part="default"]')
  let value = () => field.evaluate((element: HTMLSelectElement) => element.value || 'none')
  await field.focus()
  let closed: string[] = []
  for (let name of ['ArrowDown', 'ArrowDown', 'ArrowUp', 'End', 'Home', 'd']) {
    await page.keyboard.press(name)
    closed.push(`${name} ${await value()}`)
  }
  await field.evaluate((element: HTMLSelectElement) => {
    element.value = ''
    element.blur()
  })
  let box = (await field.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let isOpen = await field.evaluate((element) => element.matches(':open'))
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  let chosen = await value()
  let isClosed = await field.evaluate((element) => !element.matches(':open') && element === document.activeElement)
  await page.keyboard.press('Tab')
  let next = await page.evaluate(() => document.activeElement?.getAttribute('data-part') ?? 'elsewhere')
  await field.evaluate((element: HTMLSelectElement) => (element.value = ''))
  return {
    'closed, key by key': closed.join(', '),
    'opened by a press, then ArrowDown twice and Enter': `${isOpen ? 'opens' : 'stays closed'}, chooses ${chosen}, ${isClosed ? 'closes and keeps focus' : 'loses its place'}`,
    'Tab moves on to': next,
  }
}

/** Submits, validates and resets copies in a form of their own, natively. */
const useForm = (page: Page) =>
  page.evaluate(() => {
    let source = document.querySelector('#select-panel [data-part="default"]')!
    let form = document.createElement('form')
    let add = (name: string, value: string, attributes: Record<string, string> = {}) => {
      let copy = source.cloneNode(true) as HTMLSelectElement
      copy.name = name
      for (let option of copy.options) option.defaultSelected = option.value === value
      for (let [attribute, text] of Object.entries(attributes)) copy.setAttribute(attribute, text)
      form.append(copy)
      return copy
    }
    let status = add('status', 'todo')
    add('locked', 'done', { disabled: '' })
    let reason = add('reason', '', { required: '' })
    document.body.append(form)
    let empty = form.checkValidity()
    reason.value = 'cancelled'
    status.value = 'done'
    let sent = [...new FormData(form)].map(([name, value]) => `${name}=${value}`).join('&')
    let filled = form.checkValidity()
    form.reset()
    let result = `valid ${empty} while a required one is empty, then ${filled}; sends ${sent}; resets to ${status.value}`
    form.remove()
    return result
  })

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/native-select/')
    // The preview shows a square until its icon library loads.
    if (side === 'shadcn')
      await page
        .locator('body.style-nova [data-slot="native-select-wrapper"] svg.lucide-chevron-down')
        .first()
        .waitFor({ timeout: 60_000 })
    await page.evaluate(buildPanel, { width: panelWidth, parts })
    let panel = page.locator('#select-panel')
    let part = (name: string) => panel.locator(`[data-part="${name}"]`)
    let around = async (name: string, room: number) => {
      let box = (await part(name).boundingBox())!
      return {
        box,
        clip: { x: box.x - room, y: box.y - room, width: box.width + 2 * room, height: box.height + 2 * room },
      }
    }
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let read = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, `#select-panel [data-part="${name}"]`)
    }
    for (let name of Object.keys(parts)) {
      await read(name, 'rest')
      let { clip } = await around(name, 5)
      ;(crops[`${name}, ${at}`] ??= {})[side] = await page.screenshot({ clip, animations: 'disabled' })
    }
    ;(shots[`rest ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })

    let states: Buffer[] = []
    for (let name of focusable) {
      let { box } = await around(name, 0)
      let clip = { x: 0, y: box.y - 10, width: panelWidth, height: box.height + 20 }
      let middle = [box.x + box.width / 2, box.y + box.height / 2] as const
      if (!viewport.touch) {
        await page.mouse.move(...middle)
        await settle(page)
        await read(name, 'hover')
        states.push(await page.screenshot({ clip }))
        await page.mouse.move(viewport.width - 1, viewport.height - 1)
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part(name).evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
      await read(name, 'focus')
      states.push(await page.screenshot({ clip }))
      await part(name).evaluate((element: HTMLElement) => element.blur())
      await (viewport.touch ? page.touchscreen.tap(...middle) : page.mouse.click(...middle))
      await page.mouse.move(viewport.width - 1, viewport.height - 1)
      // The browser drops a tap's hover a moment after the tap.
      await page.waitForTimeout(250)
      await settle(page)
      if (!(await part(name).evaluate((element) => element.matches(':open'))))
        throw new Error(`${side} ${name} is closed`)
      await read(name, 'open')
      states.push(await page.screenshot({ clip }))
      await page.keyboard.press('Escape')
      await part(name).evaluate((element: HTMLElement) => element.blur())
    }
    ;(shots[`states ${at}`] ??= {})[side] = await stack(browser, states)

    let how = viewport.touch ? 'taps' : 'clicks'
    for (let name of ['default', 'small', 'invalid', 'right to left', 'disabled'])
      note(presses, `${name}: ${how}, ${at}`, side, await press(page, viewport, name))
    for (let [step, result] of Object.entries(await useKeys(page, viewport)))
      note(presses, `default: ${step}, ${at}`, side, result)
    note(native, `In a form, ${at}`, side, await useForm(page))

    // An app's own larger text.
    let grown = await part('default').evaluate((element: HTMLElement) => {
      element.style.fontSize = '32px'
      element.style.lineHeight = '1.5'
      let { height } = element.getBoundingClientRect()
      element.style.fontSize = element.style.lineHeight = ''
      return `${height}px tall`
    })
    note(large, `Text at 32px, ${at}`, side, grown)

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await page.keyboard.press('Shift')
    await part('default').focus()
    await settle(page)
    for (let name of ['default', 'small', 'invalid', 'disabled']) {
      let { border, outline } = await page.evaluate(readPart, `#select-panel [data-part="${name}"]`)
      note(
        forced,
        `${name}${name === 'default' ? ', focused' : ''}, ${at}`,
        side,
        `border ${border}, outline ${outline}`,
      )
    }
    await part('default').evaluate((element: HTMLElement) => element.blur())
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'none', contrast: 'more' })
    await settle(page)
    for (let name of ['default', 'small', 'invalid', 'disabled']) {
      let { border } = await page.evaluate(readPart, `#select-panel [data-part="${name}"]`)
      note(contrast, `${name}: border, ${at}`, side, border)
    }
    await page.emulateMedia({ colorScheme: theme, contrast: 'no-preference', reducedMotion: 'reduce' })
    let { transition } = await page.evaluate(readPart, '#select-panel [data-part="default"]')
    note(contrast, `default: transition with reduced motion, ${at}`, side, transition)
  } finally {
    await context.close()
  }
}

const docsExamples = [
  { name: 'lead', heading: undefined, remixcn: 'NativeSelectBasic' },
  { name: 'groups', heading: 'groups', remixcn: 'NativeSelectWithGroups' },
  { name: 'disabled', heading: 'disabled', remixcn: 'NativeSelectDisabled' },
  { name: 'invalid', heading: 'invalid', remixcn: 'NativeSelectInvalid' },
  { name: 'rtl', heading: 'rtl', remixcn: 'NativeSelectRtl' },
] as const

/** Measures the docs page's own examples. */
async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? '/docs/components/base/native-select' : '/docs/components/native-select/',
    )
    // shadcn's page hydrates its previews without a mark to wait for.
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    let pictures: Buffer[] = []
    for (let { name, heading, remixcn } of docsExamples) {
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading }
          : { selector: `[data-docs-example="${remixcn}"] [data-docs-preview]` }
      let found = await locatePreview(page, locate, 'data-measured', '[data-slot="native-select"]')
      if (found !== 'found') throw new Error(`${side} shows no ${name}`)
      let select = page.locator('[data-measured] [data-slot="native-select"]').first()
      await select.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      await settle(page)
      let measured = await select.evaluate((element: HTMLElement) => ({
        Height: `${element.offsetHeight}px`,
        Width: `${element.offsetWidth}px`,
        Shadow: getComputedStyle(element).boxShadow.includes('0px 1px 2px') ? 'small' : 'none',
      }))
      for (let [part, value] of Object.entries(measured))
        note(examples, `${name}: ${part}, ${viewport.name} ${theme}`, side, value)
      let box = (await select.boundingBox())!
      let left = Math.max(0, Math.min(viewport.width - panelWidth, box.x + box.width / 2 - panelWidth / 2))
      pictures.push(
        await page.screenshot({ clip: { x: left, y: box.y - 24, width: panelWidth, height: box.height + 48 } }),
      )
      await page.locator('[data-measured]').evaluate((element) => element.removeAttribute('data-measured'))
    }
    ;(shots[`docs examples ${key(viewport, theme)}`] ??= {})[side] = await stack(browser, pictures)
  } finally {
    await context.close()
  }
}

/** Every component page that finding 24 leaves to #1495. */
const pages = ['data-table', 'field', 'input', 'native-select', 'pagination', 'questionnaire', 'select', 'table']

/** Lists the native selects a component's page shows, and the select triggers shadcn's shows there, with the controls beside each. */
async function readPage(browser: Browser, side: Side, viewport: Viewport, name: string) {
  let context = await newContext(browser, viewport, 'light')
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`,
    )
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    let found = await page.evaluate((isShadcn) => {
      let selects = '[data-slot="native-select"]'
      let wanted = isShadcn ? `${selects}, [data-slot="select-trigger"]` : selects
      let controls = 'input:not([type="checkbox"], [type="radio"]), button, select, [data-slot="button"]'
      let describe = (element: HTMLElement) => {
        let falls = / 0px 1px 2px/.test(getComputedStyle(element).boxShadow)
        return `${element.offsetHeight}px${falls ? ' with a shadow' : ''}`
      }
      return [...document.querySelectorAll<HTMLElement>(wanted)]
        .filter((element) => element.offsetHeight > 1 && element.checkVisibility())
        .map((element) => {
          let row = element.closest('form, [data-slot="data-table-page-size"], [data-slot="field"], div')!
          let box = element.getBoundingClientRect()
          let beside = [...row.querySelectorAll<HTMLElement>(controls)].filter((other) => {
            let next = other.getBoundingClientRect()
            return other !== element && next.height > 1 && next.top < box.bottom && next.bottom > box.top
          })
          let heights = [...new Set(beside.map((other) => `${other.offsetHeight}px`))]
          let kind = element.dataset.slot === 'native-select' ? 'native select' : 'Select'
          return `${kind} ${describe(element)}${heights.length ? ` beside ${heights.join(' and ')}` : ''}`
        })
    }, side === 'shadcn')
    let counted = new Map<string, number>()
    for (let size of found) counted.set(size, (counted.get(size) ?? 0) + 1)
    let sizes = [...counted].sort(([left], [right]) => left.localeCompare(right, 'en'))
    note(
      catalog,
      `${name}, ${viewport.name}`,
      side,
      sizes.map(([size, count]) => `${count} × ${size}`).join('; ') || 'none',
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

/** Says where a cropped select paints its chevron, read from the pixels at its end that differ from its fill. */
async function findChevron(page: Page, picture: Buffer) {
  return page.evaluate(
    async (source) => {
      let image = new Image()
      image.src = source
      await image.decode()
      let canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      let { data, width, height } = context.getImageData(0, 0, image.width, image.height)
      let at = (x: number, y: number) => [0, 1, 2].map((byte) => data[(y * width + x) * 4 + byte]!)
      // The crop has 5px around the select, at two device pixels per CSS pixel.
      let edge = width - 10
      let fill = at(edge - 8, height / 2)
      let columns: number[] = []
      let rows: number[] = []
      for (let x = edge - 56; x < edge - 6; x++)
        for (let y = 20; y < height - 20; y++)
          if (at(x, y).some((byte, index) => Math.abs(byte - fill[index]!) > 24)) {
            columns.push(x)
            rows.push(y)
          }
      let [left, right, top, bottom] = [
        Math.min(...columns),
        Math.max(...columns),
        Math.min(...rows),
        Math.max(...rows),
      ]
      return `${(right - left + 1) / 2} × ${(bottom - top + 1) / 2}px, ${(edge - right - 1) / 2}px from the end and ${(top - 10) / 2}px from the top`
    },
    `data:image/png;base64,${picture.toString('base64')}`,
  )
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let isDocs = name.startsWith('docs')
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
        caption: `Native Select, ${name}`,
        columns: sides.map((side) => ({
          title: { shadcn: isDocs ? 'shadcn docs' : 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }[
            side
          ],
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
// shadcn's right-to-left icon follows a class of its own docs example, which the pictures of those show.
for (let [name, crop] of Object.entries(crops))
  if (!name.startsWith('right to left'))
    for (let side of sides) note(chevrons, name, side, await findChevron(counter, crop[side]!))
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
writeFileSync(
  join(out, 'native-select.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${origins.shadcn}${novaPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      painted,
      chevrons,
      presses,
      large,
      forced,
      examples,
      native,
      contrast,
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
    return `| ${name} | ${all.length === order.length ? 'all' : order.filter((at) => all.includes(at)).join(', ')} | ${row.join(' | ')} |`
  })
}
type Outcome = 'fixed' | 'same' | 'different'
const compared = (outcome: Outcome) =>
  joined(
    order.flatMap((at) =>
      Object.entries(readings[at]!).flatMap(([part, row]) =>
        properties.flatMap((property): [string, string, string[]][] => {
          let [shadcn, before, after] = sides.map((side) => row[side]![property]) as [string, string, string]
          let is: Outcome = shadcn !== after ? 'different' : before === after ? 'same' : 'fixed'
          return is === outcome ? [[`${part}: ${property}`, at, [shadcn, before, after]]] : []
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
  '| Part, state: property | Size and theme | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Native Select beside shadcn's Nova, before and after #1495",
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}${novaPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...compared('fixed'),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...compared('different'),
    '',
    '## The same on all three',
    '',
    ...header,
    ...compared('same'),
    '',
    '## Pixels painted differently from Nova, at rest',
    '',
    'The same words in the same font, at two device pixels per CSS pixel, with 5px around each select.',
    '',
    ...table('Select', painted, ['before', 'after']),
    '',
    '## Presses and keys',
    '',
    'Clicks and taps land on the middle and one pixel inside each edge.',
    '',
    ...table('Select', presses),
    '',
    '## Larger text',
    '',
    ...table('Select', large),
    '',
    '## Where the chevron is painted',
    '',
    'Its painted size and its distance from the outer edges, read from the pictures.',
    '',
    ...table('Select', chevrons),
    '',
    '## In forced colors',
    '',
    ...table('Select', forced),
    '',
    "## The docs page's examples",
    '',
    ...table('Example: part', examples),
    '',
    '## In a native form',
    '',
    ...table('Select', native),
    '',
    '## With more contrast, and with reduced motion',
    '',
    ...table('Select', contrast),
    '',
    '## Every component page row 24 leaves to #1495',
    '',
    "The native selects each docs page shows in the light theme, with the height of the controls beside each. shadcn's pages show a Select where RemixCN's show a native select.",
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
