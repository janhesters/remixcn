// Compares Input in shadcn's Nova style with two RemixCN builds, the one
// before #1491 and the one after it, in headless Chromium. It copies each
// page's rendered input into one column of the same width, font and words, so
// only its style can differ, and gives the copies every state and native type.
// It reads and pictures them, counts the pixels a press reaches and the ones
// painted differently, presses, taps and types into them, and opens the file
// picker. It also measures the docs page's examples, the open Dialog, whose
// fields are inputs, and every component page that shows one. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1491/input.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes input.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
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
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/input-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2

/** The copies in the column: a name, and what each sets on its input. */
const parts: Record<string, Record<string, string>> = {
  placeholder: { placeholder: 'Enter text' },
  value: { value: 'ada@example.com' },
  disabled: { value: 'ada@example.com', disabled: '' },
  invalid: { value: 'ada@', 'aria-invalid': 'true' },
  'file, empty': { type: 'file' },
  'file, chosen': { type: 'file' },
  'file, disabled': { type: 'file', disabled: '' },
  'file, invalid': { type: 'file', 'aria-invalid': 'true' },
  password: { type: 'password', value: 'secret words' },
  number: { type: 'number', value: '42' },
  search: { type: 'search', value: 'invoices' },
  date: { type: 'date', value: '2026-11-20' },
  time: { type: 'time', value: '09:30' },
  'datetime-local': { type: 'datetime-local', value: '2026-11-20T09:30' },
  month: { type: 'month', value: '2026-11' },
  week: { type: 'week', value: '2026-W47' },
  color: { type: 'color', value: '#336699' },
}
const focusable = ['value', 'invalid', 'file, chosen']

/** Runs in the page: builds the column from copies of the page's own input. */
function buildPanel({ width, parts }: { width: number; parts: Record<string, Record<string, string>> }) {
  let source = document.querySelector<HTMLInputElement>('input[data-slot="input"]')
  if (!source) throw new Error('The page shows no input')
  let panel = document.createElement('div')
  panel.id = 'input-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:16px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let [name, attributes] of Object.entries(parts)) {
    let copy = document.createElement('input')
    copy.className = source.className
    copy.setAttribute('data-slot', 'input')
    copy.setAttribute('data-part', name)
    copy.setAttribute('aria-label', name)
    for (let [attribute, value] of Object.entries(attributes)) copy.setAttribute(attribute, value)
    panel.append(copy)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a picture compares the style and not the font (row 9).
  sheet.textContent = '#input-panel * { font-family: sans-serif !important; caret-color: transparent }'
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
  'file button',
  'file button text',
  'press',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: how an input looks now, with its colors as sRGB. */
function readPart(selector: string): Reading {
  let element = document.querySelector<HTMLInputElement>(selector)!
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
  let file = getComputedStyle(element, '::file-selector-button')
  let isFile = element.type === 'file'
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
  let taken = 0
  for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
    for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
      if (document.elementFromPoint(x + 0.5, y + 0.5) === element) taken++
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)!
  // Only the properties Input itself changes between its states.
  let moving = style.transitionProperty
    .split(', ')
    .filter((name) => /^(color|background-color|border-color|box-shadow)$/.test(name))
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
    opacity: style.opacity,
    // A disabled input of shadcn's lets the pointer through, to the arrow of the page behind it.
    cursor: hit === element ? style.cursor : getComputedStyle(hit).cursor.replace('auto', 'default'),
    transition: moving.join(', '),
    'file button': isFile ? `${file.height} tall, ${file.marginInlineEnd} after it` : 'none',
    'file button text': isFile ? `${file.fontSize} at ${file.fontWeight}, ${rgb(file.color)}` : 'none',
    press: `${taken} px²`,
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
const dialogs: Record<string, Row> = {}
const catalog: Record<string, Row> = {}
const large: Record<string, Row> = {}
const forced: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const crops: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const note = (record: Record<string, Row>, name: string, side: Side, value: string) => {
  ;(record[name] ??= {})[side] = value
}

const newContext = (browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> =>
  browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Counts the clicks an input gets, which open a file input's picker, and keeps the page from waiting on one. */
const countClicks = (page: Page) =>
  page.evaluate(() => {
    let clicks: string[] = []
    Object.assign(window, { clicks })
    document.querySelector('#input-panel')!.addEventListener('click', (event) => {
      let part = (event.target as Element).getAttribute('data-part')
      if (part?.startsWith('file')) event.preventDefault()
      if (part) clicks.push(part)
    })
  })
const takeClicks = (page: Page) =>
  page.evaluate(() => (window as unknown as { clicks: string[] }).clicks.splice(0).length)

/** Presses the middle and one pixel inside each edge, and says how many clicks and focuses the input got. */
async function press(page: Page, viewport: Viewport, name: string) {
  let input = page.locator(`#input-panel [data-part="${name}"]`)
  let box = (await input.boundingBox())!
  let points = [
    [0.5, 0.5],
    [1 / box.width, 0.5],
    [1 - 1 / box.width, 0.5],
    [0.5, 1 / box.height],
    [0.5, 1 - 1 / box.height],
  ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
  let focused = 0
  await takeClicks(page)
  for (let [x, y] of points) {
    await input.evaluate((element: HTMLElement) => element.blur())
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    if (await input.evaluate((element) => element === document.activeElement)) focused++
  }
  return `${await takeClicks(page)} of ${points.length}, ${focused} focus it`
}

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/input/')
    if (side === 'shadcn') await page.locator('body.style-nova input[data-slot="input"]').first().waitFor()
    await page.setViewportSize({ width: viewport.width, height: 1000 })
    await page.evaluate(buildPanel, { width: Math.min(360, viewport.width), parts })
    let panel = page.locator('#input-panel')
    let part = (name: string) => panel.locator(`[data-part="${name}"]`)
    await part('file, chosen').setInputFiles({
      name: 'invoice.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('invoice'),
    })
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let read = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, `#input-panel [data-part="${name}"]`)
    }
    for (let name of Object.keys(parts)) {
      await read(name, 'rest')
      ;(crops[`${name}, ${at}`] ??= {})[side] = await part(name).screenshot({ animations: 'disabled' })
    }
    ;(shots[`rest ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })

    let states: Buffer[] = []
    for (let name of focusable) {
      let box = (await part(name).boundingBox())!
      let clip = { x: 0, y: box.y - 12, width: Math.min(360, viewport.width), height: box.height + 24 }
      if (!viewport.touch) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await read(name, 'hover')
        await page.mouse.move(viewport.width - 1, 999)
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part(name).evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
      await read(name, 'focus')
      states.push(await page.screenshot({ clip }))
      await part(name).evaluate((element: HTMLElement) => element.blur())
    }
    ;(shots[`focus ${at}`] ??= {})[side] = await stack(browser, states)

    await countClicks(page)
    let how = viewport.touch ? 'taps' : 'clicks'
    for (let name of ['value', 'invalid', 'file, empty', 'disabled', 'file, disabled'])
      note(presses, `${name}: ${how} that reach it, ${at}`, side, await press(page, viewport, name))
    await part('placeholder').focus()
    await page.keyboard.type('Hello 123')
    note(presses, `placeholder: typed text, ${at}`, side, await part('placeholder').inputValue())
    for (let button of ['Enter', 'Space']) {
      await part('file, empty').focus()
      await takeClicks(page)
      await page.keyboard.press(button)
      note(presses, `file, empty: clicks from ${button}, ${at}`, side, String(await takeClicks(page)))
    }

    // An app's own larger text, which a fixed height cuts.
    let grown = await part('value').evaluate((element) => {
      element.style.fontSize = '32px'
      element.style.lineHeight = '1.5'
      let height = element.getBoundingClientRect().height
      element.style.fontSize = element.style.lineHeight = ''
      return `${height}px box around a 48px line`
    })
    note(large, `Text at 32px, ${at}`, side, grown)

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await page.keyboard.press('Shift')
    await part('value').focus()
    await settle(page)
    for (let name of ['value', 'invalid', 'disabled']) {
      let { border, outline } = await page.evaluate(readPart, `#input-panel [data-part="${name}"]`)
      note(forced, `${name}${name === 'value' ? ', focused' : ''}, ${at}`, side, `border ${border}, outline ${outline}`)
    }
  } finally {
    await context.close()
  }
}

const docsExamples = [
  { name: 'lead', heading: undefined, remixcn: 'InputDemo' },
  { name: 'field', heading: 'field', remixcn: 'InputField' },
  { name: 'field-group', heading: 'field-group', remixcn: 'InputFieldGroup' },
  { name: 'disabled', heading: 'disabled', remixcn: 'InputDisabled' },
  { name: 'invalid', heading: 'invalid', remixcn: 'InputInvalid' },
  { name: 'file', heading: 'file', remixcn: 'InputFile' },
  { name: 'inline', heading: 'inline', remixcn: 'InputInline' },
  { name: 'grid', heading: 'grid', remixcn: 'InputGrid' },
  { name: 'required', heading: 'required', remixcn: 'InputRequired' },
  { name: 'badge', heading: 'badge', remixcn: 'InputBadge' },
  { name: 'button-group', heading: 'button-group', remixcn: 'InputButtonGroup' },
  { name: 'form', heading: 'form', remixcn: 'InputForm' },
  { name: 'rtl', heading: 'rtl', remixcn: 'InputRtl' },
] as const

/** Measures the docs page's own examples: the inputs, the button beside them and the gaps in a field. */
async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? '/docs/components/base/input' : '/docs/components/input/',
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
      let found = await locatePreview(page, locate, 'data-measured', '[data-slot="input"]')
      if (found !== 'found') throw new Error(`${side} shows no ${name}`)
      let preview = page.locator('[data-measured]')
      await preview.scrollIntoViewIfNeeded()
      await settle(page)
      let measured = await preview.evaluate((element) => {
        // Layout sizes, since a page may scale a preview.
        let inputs = [...element.querySelectorAll<HTMLElement>('[data-slot="input"]')]
        let list = (all: number[]) => [...new Set(all)].map((value) => `${value}px`).join(' and ')
        let buttons = [...element.querySelectorAll<HTMLElement>('[data-slot="button"]')]
        let gaps = [...element.querySelectorAll<HTMLElement>('[data-slot="field"]')].map((field) =>
          Number.parseFloat(getComputedStyle(field).rowGap),
        )
        return {
          Inputs: list(inputs.map((input) => input.offsetHeight)),
          Buttons: list(buttons.map((button) => button.offsetHeight)) || 'none',
          "A field's gap": list(gaps) || 'none',
        }
      })
      for (let [part, value] of Object.entries(measured))
        note(examples, `${name}: ${part}, ${viewport.name} ${theme}`, side, value)
      if (['file', 'invalid', 'disabled', 'button-group'].includes(name)) {
        let input = (await preview.locator('[data-slot="input"]').first().boundingBox())!
        let width = Math.min(360, viewport.width)
        let left = Math.max(0, Math.min(viewport.width - width, input.x - 20))
        pictures.push(await page.screenshot({ clip: { x: left, y: input.y - 50, width, height: 130 } }))
      }
      await preview.evaluate((element) => element.removeAttribute('data-measured'))
    }
    ;(shots[`docs examples ${key(viewport, theme)}`] ??= {})[side] = await stack(browser, pictures)
  } finally {
    await context.close()
  }
}

/** Every component page the prior decisions name for Input's size (row 24). */
const pages =
  'button-group calendar card collapsible combobox data-table date-picker dialog direction drawer empty field input input-group kbd label message-scroller popover questionnaire select sheet sidebar spinner table'.split(
    ' ',
  )

/** Lists the heights and shadows of the inputs a component's page shows, also inside the popups its examples open. */
async function readPage(browser: Browser, side: Side, viewport: Viewport, name: string) {
  let context = await newContext(browser, viewport, 'light')
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`,
    )
    let preview = side === 'shadcn' ? '.preview' : '[data-docs-preview]'
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    let found = new Map<string, number>()
    let collect = async () => {
      let shown = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('input[data-slot="input"]:not([data-counted])')]
          .filter((input) => input.offsetHeight > 1 && input.checkVisibility())
          .map((input) => {
            input.setAttribute('data-counted', '')
            // An empty layer is no shadow, and neither is the ring of an invalid input.
            let shadow = getComputedStyle(input).boxShadow.split(/,(?![^(]*\))/)
            let falls = shadow.some((layer) => / 0px 1px 2px/.test(layer))
            return `${input.offsetHeight}px${falls ? ' with a shadow' : ''}`
          }),
      )
      for (let size of shown) found.set(size, (found.get(size) ?? 0) + 1)
    }
    await collect()
    let triggers = page.locator(`${preview} button[aria-haspopup="dialog"]`)
    for (let index = 0; index < (await triggers.count()); index++) {
      let trigger = triggers.nth(index)
      if (!(await trigger.isVisible()) || !(await trigger.isEnabled())) continue
      await trigger.focus()
      await page.keyboard.press('Enter')
      await page.waitForTimeout(400)
      await collect()
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
    }
    let sizes = [...found].sort(([left], [right]) => left.localeCompare(right, 'en'))
    note(
      catalog,
      `${name}, ${viewport.name}`,
      side,
      sizes.map(([size, count]) => `${count} at ${size}`).join(' and ') || 'none',
    )
  } finally {
    await context.close()
  }
}

/** Opens the Dialog page's lead and measures its panel and what fills it. */
async function readDialog(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? '/docs/components/base/dialog' : '/docs/components/dialog/',
    )
    if (side === 'shadcn') await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    let trigger = page.getByRole('button', { name: 'Open Dialog' }).first()
    await trigger.scrollIntoViewIfNeeded()
    await trigger.focus()
    await page.keyboard.press('Enter')
    let popup = page.locator('[data-slot="dialog-content"]').filter({ visible: true }).first()
    await popup.waitFor({ timeout: 5000 })
    await settle(page)
    await page.waitForTimeout(250)
    let measured = await popup.evaluate((element: HTMLElement) => {
      let all = (slot: string) => [...element.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`)]
      let gap = (slot: string) => (all(slot)[0] ? getComputedStyle(all(slot)[0]!).rowGap : 'none')
      let style = getComputedStyle(element)
      return {
        'Panel, height': `${element.offsetHeight}px`,
        'Panel, width': `${element.offsetWidth}px`,
        'Panel, border': style.borderTopWidth,
        'Panel, padding and gap': `${style.paddingTop}, ${style.rowGap}`,
        'Header, height': `${all('dialog-header')[0]?.offsetHeight}px`,
        'Inputs, height': [...new Set(all('input').map((input) => `${input.offsetHeight}px`))].join(' and '),
        'Fields, height': [...new Set(all('field').map((field) => `${field.offsetHeight}px`))].join(' and '),
        'Fields, gap inside': gap('field'),
        'Fields, gap between': gap('field-group'),
        'Footer, height': `${all('dialog-footer')[0]?.offsetHeight}px`,
        'Focus on open': document.activeElement?.getAttribute('data-slot') ?? 'none',
      }
    })
    let input = popup.locator('[data-slot="input"]').nth(1)
    let box = (await input.boundingBox())!
    // One pixel inside the lower edge, which the shorter input moved.
    let [x, y] = [box.x + box.width / 2, box.y + box.height - 1]
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    let focused = await input.evaluate((element) => element === document.activeElement)
    for (let [part, value] of Object.entries({
      ...measured,
      'Username, pressed at its lower edge': focused ? 'focused' : 'missed',
    }))
      note(dialogs, `${part}, ${key(viewport, theme)}`, side, value)
    await page.keyboard.press('Shift+Tab')
    await settle(page)
    let panel = (await popup.boundingBox())!
    let width = Math.min(424, viewport.width)
    ;(shots[`dialog open ${key(viewport, theme)}`] ??= {})[side] = await page.screenshot({
      clip: { x: panel.x + panel.width / 2 - width / 2, y: panel.y + panel.height / 2 - 200, width, height: 400 },
    })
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
  let isDocs = /^(docs|dialog)/.test(name)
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
        caption: `Input, ${name}`,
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
    sides.flatMap((side) =>
      [readPanel, readExamples, readDialog].map((job) => () => job(browser, side, viewport, theme)),
    ),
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
  join(out, 'input.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${novaPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      painted,
      presses,
      large,
      forced,
      examples,
      dialogs,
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
const compared = (matches: boolean) =>
  joined(
    order.flatMap((at) =>
      Object.entries(readings[at]!).flatMap(([part, row]) =>
        properties.flatMap((property): [string, string, string[]][] => {
          let [shadcn, before, after] = sides.map((side) => row[side]![property]) as [string, string, string]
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
  '| Part, state: property | Size and theme | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Input beside shadcn's Nova, before and after #1491",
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
    ...table('Input', painted, ['before', 'after']),
    '',
    '## Presses and keys',
    '',
    'Clicks and taps land on the middle and one pixel inside each edge. A click on a file input opens its picker.',
    '',
    ...table('Input', presses),
    '',
    '## Larger text',
    '',
    ...table('Input', large),
    '',
    '## In forced colors',
    '',
    ...table('Input', forced),
    '',
    "## The docs page's examples",
    '',
    ...table('Example: part', examples),
    '',
    '## The open Dialog',
    '',
    ...table('Part', dialogs),
    '',
    '## Every component page with an input (row 24)',
    '',
    'The heights of the inputs each docs page shows, also in the popups its examples open, in the light theme.',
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
