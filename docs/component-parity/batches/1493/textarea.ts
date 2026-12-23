// Compares Textarea in shadcn's Nova style with two RemixCN builds, the one
// before #1493 and the one after it, in headless Chromium. It copies each
// page's rendered textarea into one column of the same width, font and words,
// so only its style can differ, and gives the copies every state. It reads and
// pictures them, counts the pixels a press reaches and the ones painted
// differently, presses, taps and types into them, drags the resize handle, and
// submits, validates and resets them in a form. It also measures the docs
// page's examples and every component page that shows a textarea. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1493/textarea.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes textarea.json, summary.md and pairs/ into the folder --out names.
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
const novaPath = '/preview/base/textarea-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2

const words = 'Thanks for your order. The invoice is due on 20 November.'
const lines = Array.from({ length: 5 }, (_, line) => `Line ${line + 1}`).join('\n')
/** The copies in the column: a name, what each sets on its textarea, and its text. */
const parts: Record<string, { attributes?: Record<string, string>; text?: string }> = {
  placeholder: { attributes: { placeholder: 'Type your message here.' } },
  value: { text: words },
  'five lines': { text: lines },
  'six rows': { attributes: { rows: '6' }, text: words },
  'read-only': { attributes: { readonly: '' }, text: words },
  disabled: { attributes: { disabled: '' }, text: words },
  'disabled, empty': { attributes: { disabled: '', placeholder: 'Type your message here.' } },
  invalid: { attributes: { 'aria-invalid': 'true' }, text: words },
  'invalid, disabled': { attributes: { 'aria-invalid': 'true', disabled: '' }, text: words },
  'right to left': { attributes: { dir: 'rtl' }, text: 'شكرًا لطلبك.' },
}
const focusable = ['value', 'invalid', 'read-only']

/** Runs in the page: builds the column from copies of the page's own textarea. */
function buildPanel({
  width,
  parts,
}: {
  width: number
  parts: Record<string, { attributes?: Record<string, string>; text?: string }>
}) {
  let source = document.querySelector<HTMLTextAreaElement>('textarea[data-slot="textarea"]')
  if (!source) throw new Error('The page shows no textarea')
  let panel = document.createElement('div')
  panel.id = 'textarea-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:12px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let [name, { attributes = {}, text = '' }] of Object.entries(parts)) {
    let copy = document.createElement('textarea')
    copy.className = source.className
    copy.setAttribute('data-slot', 'textarea')
    copy.setAttribute('data-part', name)
    copy.setAttribute('aria-label', name)
    for (let [attribute, value] of Object.entries(attributes)) copy.setAttribute(attribute, value)
    copy.defaultValue = text
    panel.append(copy)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a picture compares the style and not the font (row 9).
  sheet.textContent = '#textarea-panel * { font-family: sans-serif !important; caret-color: transparent }'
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
  'resizes',
  'sizes to text',
  'press',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: how a textarea looks now, with its colors as sRGB. */
function readPart(selector: string): Reading {
  let element = document.querySelector<HTMLTextAreaElement>(selector)!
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
  let taken = 0
  for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
    for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
      if (document.elementFromPoint(x + 0.5, y + 0.5) === element) taken++
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)!
  // Only the properties Textarea itself changes between its states.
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
    cursor: hit === element ? style.cursor : `${getComputedStyle(hit).cursor}, of what is behind it`,
    transition: moving.join(', '),
    resizes: style.resize,
    'sizes to text': style.getPropertyValue('field-sizing'),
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
const native: Record<string, Row> = {}
const contrast: Record<string, Row> = {}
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

/** Presses the middle and one pixel inside each edge, and says how many presses focus the textarea. */
async function press(page: Page, viewport: Viewport, name: string) {
  let field = page.locator(`#textarea-panel [data-part="${name}"]`)
  let box = (await field.boundingBox())!
  let points = [
    [0.5, 0.5],
    [1 / box.width, 0.5],
    [1 - 1 / box.width, 0.5],
    [0.5, 1 / box.height],
    [0.5, 1 - 1 / box.height],
  ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
  let focused = 0
  for (let [x, y] of points) {
    await field.evaluate((element: HTMLElement) => element.blur())
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    if (await field.evaluate((element) => element === document.activeElement)) focused++
  }
  return `${focused} of ${points.length} focus it`
}

/** Drags the corner handle with the mouse: down and to the side, then far up. */
async function resize(page: Page, name: string) {
  let field = page.locator(`#textarea-panel [data-part="${name}"]`)
  let sizes: string[] = []
  for (let [x, y] of [
    [-60, 40],
    [0, -300],
  ] as const) {
    let box = (await field.boundingBox())!
    let [left, top] = [box.x + box.width - 5, box.y + box.height - 5]
    await page.mouse.move(left, top)
    await page.mouse.down()
    await page.mouse.move(left + x, top + y, { steps: 5 })
    await page.mouse.up()
    let after = (await field.boundingBox())!
    sizes.push(`${after.width} × ${after.height}px`)
  }
  await field.evaluate((element: HTMLElement) => element.removeAttribute('style'))
  return `${sizes[0]} after 40px down and 60px to the side, ${sizes[1]} after 300px up`
}

/** Submits, validates and resets copies in a form of their own, natively. */
const useForm = (page: Page) =>
  page.evaluate(() => {
    let source = document.querySelector('#textarea-panel textarea')!
    let form = document.createElement('form')
    let add = (name: string, text: string, attributes: Record<string, string> = {}) => {
      let copy = document.createElement('textarea')
      copy.className = source.className
      copy.name = name
      copy.defaultValue = text
      for (let [attribute, value] of Object.entries(attributes)) copy.setAttribute(attribute, value)
      form.append(copy)
      return copy
    }
    let note = add('note', 'Paid')
    add('locked', 'No', { disabled: '' })
    let reason = add('reason', '', { required: '' })
    document.body.append(form)
    let empty = form.checkValidity()
    reason.value = 'Late'
    note.value = 'Changed'
    let sent = [...new FormData(form)].map(([name, value]) => `${name}=${value}`).join('&')
    let filled = form.checkValidity()
    form.reset()
    let result = `valid ${empty} while a required one is empty, then ${filled}; sends ${sent}; resets to ${note.value}`
    form.remove()
    return result
  })

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/textarea/')
    if (side === 'shadcn') await page.locator('body.style-nova textarea[data-slot="textarea"]').first().waitFor()
    await page.setViewportSize({ width: viewport.width, height: 1200 })
    await page.evaluate(buildPanel, { width: Math.min(360, viewport.width), parts })
    let panel = page.locator('#textarea-panel')
    let part = (name: string) => panel.locator(`[data-part="${name}"]`)
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let read = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, `#textarea-panel [data-part="${name}"]`)
    }
    for (let name of Object.keys(parts)) {
      await read(name, 'rest')
      ;(crops[`${name}, ${at}`] ??= {})[side] = await part(name).screenshot({ animations: 'disabled' })
    }
    ;(shots[`rest ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })

    let states: Buffer[] = []
    for (let name of focusable) {
      let box = (await part(name).boundingBox())!
      let clip = { x: 0, y: box.y - 10, width: Math.min(360, viewport.width), height: box.height + 20 }
      if (!viewport.touch) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await read(name, 'hover')
        await page.mouse.move(viewport.width - 1, 1199)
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

    let how = viewport.touch ? 'taps' : 'clicks'
    for (let name of ['value', 'invalid', 'read-only', 'disabled'])
      note(presses, `${name}: ${how}, ${at}`, side, await press(page, viewport, name))
    if (!viewport.touch)
      for (let name of ['value', 'invalid'])
        note(presses, `${name}: dragged by its corner, ${at}`, side, await resize(page, name))
    let field = part('placeholder')
    let height = () => field.evaluate((element) => element.getBoundingClientRect().height)
    await field.focus()
    let empty = await height()
    await page.keyboard.type('Hello 123')
    for (let line = 0; line < 4; line++) {
      await page.keyboard.press('Enter')
      await page.keyboard.type('more')
    }
    let typed = JSON.stringify(await field.inputValue())
    note(
      presses,
      `placeholder: typed with Enter between lines, ${at}`,
      side,
      `${typed}, ${empty}px to ${await height()}px`,
    )
    await page.keyboard.press('Tab')
    let next = await page.evaluate(() => document.activeElement?.getAttribute('data-part') ?? 'elsewhere')
    note(presses, `placeholder: Tab moves on to, ${at}`, side, next)
    await part('read-only').focus()
    await page.keyboard.type('x')
    let kept = (await part('read-only').inputValue()) === words
    note(presses, `read-only: typed text, ${at}`, side, kept ? 'ignored' : 'taken')
    note(native, `In a form, ${at}`, side, await useForm(page))

    // An app's own larger text.
    let grown = await part('value').evaluate((element: HTMLElement) => {
      element.style.fontSize = '32px'
      element.style.lineHeight = '1.5'
      let { height } = element.getBoundingClientRect()
      element.style.fontSize = element.style.lineHeight = ''
      return `${height}px tall`
    })
    note(large, `Text at 32px, ${at}`, side, grown)

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await page.keyboard.press('Shift')
    await part('value').focus()
    await settle(page)
    for (let name of ['value', 'invalid', 'disabled']) {
      let { border, outline } = await page.evaluate(readPart, `#textarea-panel [data-part="${name}"]`)
      note(forced, `${name}${name === 'value' ? ', focused' : ''}, ${at}`, side, `border ${border}, outline ${outline}`)
    }
    await part('value').evaluate((element: HTMLElement) => element.blur())
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'none', contrast: 'more' })
    await settle(page)
    for (let name of ['value', 'invalid', 'disabled']) {
      let { border } = await page.evaluate(readPart, `#textarea-panel [data-part="${name}"]`)
      note(contrast, `${name}: border, ${at}`, side, border)
    }
  } finally {
    await context.close()
  }
}

const docsExamples = [
  { name: 'lead', heading: undefined, remixcn: 'TextareaBasic' },
  { name: 'field', heading: 'field', remixcn: 'TextareaField' },
  { name: 'disabled', heading: 'disabled', remixcn: 'TextareaDisabled' },
  { name: 'invalid', heading: 'invalid', remixcn: 'TextareaInvalid' },
  { name: 'button', heading: 'button', remixcn: 'TextareaButton' },
  { name: 'rtl', heading: 'rtl', remixcn: 'TextareaRtl' },
] as const

/** Measures the docs page's own examples: the textareas, the button below one and the gaps in a field. */
async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(
      context,
      side,
      side === 'shadcn' ? '/docs/components/base/textarea' : '/docs/components/textarea/',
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
      let found = await locatePreview(page, locate, 'data-measured', '[data-slot="textarea"]')
      if (found !== 'found') throw new Error(`${side} shows no ${name}`)
      let preview = page.locator('[data-measured]')
      await preview.scrollIntoViewIfNeeded()
      await settle(page)
      let measured = await preview.evaluate((element) => {
        // Layout sizes, since a page may scale a preview.
        let fields = [...element.querySelectorAll<HTMLElement>('[data-slot="textarea"]')]
        let list = (all: number[]) => [...new Set(all)].map((value) => `${value}px`).join(' and ')
        let buttons = [...element.querySelectorAll<HTMLElement>('[data-slot="button"]')]
        let gaps = [...element.querySelectorAll<HTMLElement>('[data-slot="field"]')].map((field) =>
          Number.parseFloat(getComputedStyle(field).rowGap),
        )
        return {
          Textarea: list(fields.map((field) => field.offsetHeight)),
          Shadow: getComputedStyle(fields[0]!).boxShadow.includes('0px 1px 2px') ? 'small' : 'none',
          Buttons: list(buttons.map((button) => button.offsetHeight)) || 'none',
          "A field's gap": list(gaps) || 'none',
        }
      })
      for (let [part, value] of Object.entries(measured))
        note(examples, `${name}: ${part}, ${viewport.name} ${theme}`, side, value)
      let field = (await preview.locator('[data-slot="textarea"]').first().boundingBox())!
      let width = Math.min(360, viewport.width)
      let left = Math.max(0, Math.min(viewport.width - width, field.x - 20))
      pictures.push(
        await page.screenshot({ clip: { x: left, y: Math.max(0, field.y - 60), width, height: field.height + 120 } }),
      )
      await preview.evaluate((element) => element.removeAttribute('data-measured'))
    }
    ;(shots[`docs examples ${key(viewport, theme)}`] ??= {})[side] = await stack(browser, pictures)
  } finally {
    await context.close()
  }
}

/** Every component page that finding 25 names. */
const pages = ['button-group', 'field', 'input-group', 'label', 'textarea']

/** Lists the heights and shadows of the textareas a component's page shows, also inside the popups its examples open. */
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
        [...document.querySelectorAll<HTMLElement>('textarea:not([data-counted])')]
          .filter((field) => field.offsetHeight > 1 && field.checkVisibility())
          .map((field) => {
            field.setAttribute('data-counted', '')
            // An empty layer is no shadow, and neither is the ring of an invalid textarea.
            let shadow = getComputedStyle(field).boxShadow.split(/,(?![^(]*\))/)
            let falls = shadow.some((layer) => / 0px 1px 2px/.test(layer))
            return `${field.dataset.slot ?? 'plain textarea'} ${field.offsetHeight}px${falls ? ' with a shadow' : ''}`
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
        caption: `Textarea, ${name}`,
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
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
writeFileSync(
  join(out, 'textarea.json'),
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
    "# Textarea beside shadcn's Nova, before and after #1493",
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
    ...table('Textarea', painted, ['before', 'after']),
    '',
    '## Presses and keys',
    '',
    'Clicks and taps land on the middle and one pixel inside each edge. The mouse drags the corner handle.',
    '',
    ...table('Textarea', presses),
    '',
    '## Larger text',
    '',
    ...table('Textarea', large),
    '',
    '## In forced colors',
    '',
    ...table('Textarea', forced),
    '',
    "## The docs page's examples",
    '',
    ...table('Example: part', examples),
    '',
    '## In a native form',
    '',
    ...table('Textarea', native),
    '',
    '## With more contrast',
    '',
    ...table('Textarea', contrast),
    '',
    '## Every component page with a textarea (row 25)',
    '',
    'The heights of the textareas each docs page shows, also in the popups its examples open, in the light theme.',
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
