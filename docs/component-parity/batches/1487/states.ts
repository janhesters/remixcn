// Compares the invalid, disabled and focused states, the cursors and the
// transitions of the controls on shadcn's live pages with two RemixCN builds,
// the one before #1487 and the one after it, in headless Chromium. At both
// sizes, in light and dark, it reads each part's border, ring, fill, focus
// outline and opacity, the cursor a real pointer gets at its middle, and its
// transition's length and curve, and pictures the same crop on all three. It
// reads the build after again with more contrast asked for, in forced colors
// and with reduced motion. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1487/states.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <component>]
// It writes states.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import type { Locate } from '../../specs.ts'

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
  { name: 'mobile', width: 390, height: 844 },
] as const
/** How the build after is read again: with more contrast, in forced colors and with reduced motion. */
const extraModes = {
  more: { contrast: 'more' },
  forced: { forcedColors: 'active' },
  reduced: { reducedMotion: 'reduce' },
} as const
type Mode = keyof typeof extraModes
const plain = { contrast: 'no-preference', forcedColors: 'none', reducedMotion: 'no-preference' } as const

type State = 'rest' | 'focus' | 'checked'

interface PartSpec {
  name: string
  /** The example that shows it: shadcn's heading, or none for the page's lead, and RemixCN's example name. */
  example: { shadcn?: string; remixcn: string }
  selector: string | { shadcn: string; remixcn: string }
  states: State[]
  /**
   * The state no example of the page shows. The capture sets its attributes on
   * the part, or on the control `on` names inside it, on all three alike.
   */
  set?: { attributes: Record<string, string>; on?: string }
  /** The control inside the part that takes the focus. */
  focus?: string
  /** The part inside it to read and picture, when that isn't the part itself. */
  read?: string
}

const slot = (name: string) => `[data-slot="${name}"]`
const invalid = { 'aria-invalid': 'true' }
const disabled = { disabled: '', 'data-disabled': '' }

/** A control whose page shows an invalid and a disabled example. */
const examples = (selector: PartSpec['selector'], prefix: string, focus?: string): PartSpec[] => [
  { name: 'Rest', example: { remixcn: 'lead' }, selector, states: ['rest', 'focus'], focus },
  {
    name: 'Invalid',
    example: { shadcn: 'invalid', remixcn: `${prefix}Invalid` },
    selector,
    states: ['rest', 'focus'],
    focus,
  },
  { name: 'Disabled', example: { shadcn: 'disabled', remixcn: `${prefix}Disabled` }, selector, states: ['rest'] },
]

/** The parts of an Input Group while its input, textarea or button is disabled. */
const groupParts = (
  name: string,
  shadcn: string,
  remixcn: string,
  on: 'input' | 'textarea' | 'button',
  parts: ('group' | 'control' | 'addon' | 'button')[],
): PartSpec[] =>
  parts.map((part) => ({
    name: `${name}, ${part}`,
    example: { shadcn, remixcn },
    selector: `${slot('input-group')}:has(${on})`,
    states: ['rest'],
    set: { attributes: { disabled: '' }, on },
    read: part === 'group' ? undefined : part === 'button' ? 'button' : slot(`input-group-${part}`),
  }))

const components: Record<string, PartSpec[]> = {
  button: (['default', 'outline', 'destructive'] as const).flatMap((variant): PartSpec[] => {
    let example = { shadcn: variant, remixcn: `Button${variant[0]!.toUpperCase()}${variant.slice(1)}` }
    let selector = slot('button')
    return [
      { name: variant, example, selector, states: ['rest'] },
      { name: `${variant}, invalid`, example, selector, states: ['rest', 'focus'], set: { attributes: invalid } },
      { name: `${variant}, disabled`, example, selector, states: ['rest'], set: { attributes: { disabled: '' } } },
    ]
  }),
  input: examples('input', 'Input'),
  textarea: examples('textarea', 'Textarea'),
  checkbox: [
    {
      name: 'Basic',
      example: { shadcn: 'basic', remixcn: 'CheckboxBasic' },
      selector: slot('checkbox'),
      states: ['rest', 'focus'],
    },
    {
      name: 'Invalid',
      example: { shadcn: 'invalid-state', remixcn: 'CheckboxInvalid' },
      selector: slot('checkbox'),
      states: ['rest', 'focus', 'checked'],
    },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'CheckboxDisabled' },
      selector: slot('checkbox'),
      states: ['rest'],
    },
  ],
  'radio-group': examples(slot('radio-group-item'), 'RadioGroup').map((part) =>
    part.name === 'Invalid'
      ? { ...part, selector: `${slot('radio-group-item')}:nth-of-type(1)`, states: ['rest', 'focus', 'checked'] }
      : part,
  ),
  switch: examples(slot('switch'), 'Switch').map((part) =>
    part.name === 'Invalid' ? { ...part, states: ['rest', 'focus', 'checked'] } : part,
  ),
  select: examples(slot('select-trigger'), 'Select'),
  'native-select': examples('select', 'NativeSelect'),
  combobox: [
    ...examples(slot('input-group'), 'Combobox', 'input'),
    ...(['invalid', 'disabled'] as const).map((state): PartSpec => ({
      name: `Chips, ${state}`,
      example: { shadcn: 'multiple', remixcn: 'ComboboxMultiple' },
      selector: slot('combobox-chips'),
      states: ['rest'],
      set: { attributes: state === 'invalid' ? invalid : disabled, on: 'input' },
    })),
  ],
  'input-group': [
    ...(['rest', 'invalid', 'disabled'] as const).map((state): PartSpec => ({
      name: state[0]!.toUpperCase() + state.slice(1),
      example: { shadcn: 'inline-start', remixcn: 'InputGroupInlineStart' },
      selector: slot('input-group'),
      states: state === 'disabled' ? ['rest'] : ['rest', 'focus'],
      focus: 'input',
      set: state === 'rest' ? undefined : { attributes: state === 'invalid' ? invalid : { disabled: '' }, on: 'input' },
    })),
    ...groupParts('Disabled', 'inline-start', 'InputGroupInlineStart', 'input', ['control', 'addon']),
    ...groupParts('Disabled textarea', 'block-end', 'InputGroupBlockEnd', 'textarea', ['group', 'control', 'addon']),
    ...groupParts('Disabled button', 'block-end', 'InputGroupBlockEnd', 'button', [
      'group',
      'control',
      'addon',
      'button',
    ]),
  ],
  'input-otp': [
    { name: 'Rest', example: { remixcn: 'lead' }, selector: slot('input-otp-group'), states: ['rest'] },
    ...['input-otp-group', 'input-otp-slot'].map((part): PartSpec => ({
      name: `Invalid, ${part === 'input-otp-group' ? 'group' : 'slot'}`,
      example: { shadcn: 'invalid', remixcn: 'InputOTPInvalid' },
      selector: slot(part),
      states: ['rest'],
    })),
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'InputOTPDisabled' },
      selector: slot('input-otp-group'),
      states: ['rest'],
    },
  ],
  toggle: [
    {
      name: 'Outline',
      example: { shadcn: 'outline', remixcn: 'ToggleOutline' },
      selector: slot('toggle'),
      states: ['rest'],
    },
    {
      name: 'Outline, invalid',
      example: { shadcn: 'outline', remixcn: 'ToggleOutline' },
      selector: slot('toggle'),
      states: ['rest', 'focus'],
      set: { attributes: invalid },
    },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'ToggleDisabled' },
      selector: slot('toggle'),
      states: ['rest'],
    },
  ],
  tabs: [
    { name: 'Rest', example: { remixcn: 'lead' }, selector: slot('tabs-trigger'), states: ['rest'] },
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'TabsDisabled' },
      selector: `${slot('tabs-trigger')}:is(:disabled, [aria-disabled="true"])`,
      states: ['rest'],
    },
  ],
  accordion: [
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'AccordionWithDisabled' },
      selector: `${slot('accordion-trigger')}:is(:disabled, [aria-disabled="true"])`,
      states: ['rest'],
    },
  ],
  badge: [
    { name: 'Rest', example: { remixcn: 'lead' }, selector: slot('badge'), states: ['rest'] },
    {
      name: 'Invalid',
      example: { remixcn: 'lead' },
      selector: slot('badge'),
      states: ['rest'],
      set: { attributes: invalid },
    },
  ],
  slider: [
    {
      name: 'Disabled',
      example: { shadcn: 'disabled', remixcn: 'SliderDisabled' },
      selector: slot('slider'),
      states: ['rest'],
    },
  ],
  calendar: [
    {
      name: 'Booked day',
      example: { shadcn: 'booked-dates', remixcn: 'CalendarBookedDates' },
      selector: {
        shadcn: `${slot('calendar')} button:disabled[data-day]`,
        remixcn: `${slot('calendar-day-button')}:disabled`,
      },
      states: ['rest'],
    },
  ],
  field: (['rest', 'invalid', 'disabled'] as const).map((state) => ({
    name: `Input, ${state}`,
    example: { shadcn: 'input', remixcn: 'FieldInputs' },
    selector: 'input',
    states: state === 'invalid' ? ['rest', 'focus'] : ['rest'],
    set: state === 'rest' ? undefined : { attributes: state === 'invalid' ? invalid : { disabled: '' } },
  })),
  label: [
    {
      name: 'Input, disabled',
      example: { shadcn: 'label-in-field', remixcn: 'LabelInField' },
      selector: 'input:not([type="checkbox"])',
      states: ['rest'],
      set: { attributes: { disabled: '' } },
    },
  ],
  spinner: [
    {
      name: 'Input Group, disabled',
      example: { shadcn: 'input-group', remixcn: 'SpinnerInputGroup' },
      selector: `${slot('input-group')}:has(:is(input, textarea):disabled)`,
      states: ['rest'],
    },
  ],
  'date-picker': [
    {
      name: 'Trigger, invalid',
      example: { remixcn: 'lead' },
      selector: 'button',
      states: ['rest', 'focus'],
      set: { attributes: invalid },
    },
  ],
}

interface Reading {
  border: string
  ring: string
  fill: string
  outline: string
  opacity: string
  /** The cursor under a pointer at the part's middle, from the element that takes the press there. */
  cursor: string
  duration: string
  curve: string
}
const properties = ['border', 'ring', 'fill', 'outline', 'opacity', 'cursor', 'duration', 'curve'] as const

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function read(element: Element): Reading {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    context.clearRect(0, 0, 1, 1)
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
  let ring = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    // A ring of no size draws nothing, such as the one shadcn's group turns off on its control.
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
    .join(' and ')
  let opacity = 1
  for (let node: Element | null = element; node; node = node.parentElement)
    opacity *= Number(getComputedStyle(node).opacity)
  let box = element.getBoundingClientRect()
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  let first = (list: string) => list.split(/,(?![^(]*\))/)[0]!.trim()
  return {
    border: style.borderTopStyle === 'none' || style.borderTopWidth === '0px' ? 'none' : rgb(style.borderTopColor),
    ring: ring || 'none',
    fill: rgb(style.backgroundColor),
    outline:
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? 'none'
        : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
    opacity: String(Math.round(opacity * 100) / 100),
    cursor: hit ? getComputedStyle(hit).cursor.replace('auto', 'default') : 'out of view',
    duration: first(style.transitionDuration),
    curve: first(style.transitionTimingFunction),
  }
}

/** Waits until every finite transition and animation ended, so no color reads mid-way. */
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

const locateOn = (side: Side, { shadcn, remixcn }: PartSpec['example']): Locate => {
  if (side === 'shadcn') return { selector: '.preview', heading: shadcn }
  let preview = remixcn === 'lead' ? '[data-docs-lead]' : `[data-docs-example="${remixcn}"]`
  return { selector: `${preview} [data-docs-preview]` }
}

const isChecked = (target: Locator) =>
  target.evaluate((element) =>
    element instanceof HTMLInputElement ? element.checked : element.getAttribute('aria-checked') === 'true',
  )

type Row = Partial<Record<Side | Mode, Reading>>
const record: Record<string, Record<string, Row>> = {}
const shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
const builds = new Set<string>()

/** Reads and pictures one page of one side, in both themes. */
async function readPage(browser: Browser, side: Side, component: string, viewport: (typeof viewports)[number]) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 3,
    colorScheme: 'light',
  })
  try {
    let page = await context.newPage()
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
    if (!response?.ok()) throw new Error(`${side} ${component}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    if (side === 'shadcn') await page.locator('.preview').first().waitFor()
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await page.waitForTimeout(500)

    for (let theme of themes) {
      let key = `${component} ${viewport.name} ${theme}`
      let rows = (record[key] ??= {})
      let pictures: Record<string, Buffer> = {}
      ;(shots[key] ??= {})[side] = pictures
      for (let mode of ['default', ...(side === 'after' ? (Object.keys(extraModes) as Mode[]) : [])] as const) {
        await page.emulateMedia({
          colorScheme: theme,
          ...plain,
          ...(mode === 'default' ? {} : extraModes[mode as Mode]),
        })
        for (let [index, part] of components[component]!.entries()) {
          let attribute = `data-states-${index}`
          let selector =
            typeof part.selector === 'string' ? part.selector : part.selector[side === 'shadcn' ? side : 'remixcn']
          if ((await locatePreview(page, locateOn(side, part.example), attribute, selector)) !== 'found') continue
          let target = page.locator(`[${attribute}] :is(${selector})`).filter({ visible: true }).first()
          if ((await target.count()) === 0) continue
          let shown = part.read ? target.locator(part.read).first() : target
          await target.evaluate((element) => element.scrollIntoView({ block: 'center' }))
          let set = (on: boolean) =>
            target.evaluate(
              (element, { on, attributes, inner }) => {
                let control = inner ? element.querySelector(inner)! : element
                for (let [name, value] of Object.entries(attributes)) {
                  if (on) control.setAttribute(name, value)
                  else control.removeAttribute(name)
                }
              },
              { on, attributes: part.set?.attributes ?? {}, inner: part.set?.on },
            )
          for (let state of part.states) {
            await page.mouse.move(2, 2)
            await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
            let toggled = state === 'checked' && !(await isChecked(target))
            if (toggled) {
              await target.click()
              await page.mouse.move(2, 2)
              await target.evaluate((element: HTMLElement) => element.blur())
            }
            await set(true)
            if (state === 'focus') {
              // A key press first, so the focus counts as the keyboard's.
              await page.keyboard.press('Shift')
              await (part.focus ? target.locator(part.focus) : target).evaluate((element: HTMLElement) =>
                element.focus({ preventScroll: true }),
              )
            }
            await settle(page)
            let name = `${part.name}, ${state}`
            ;(rows[name] ??= {})[mode === 'default' ? side : (mode as Mode)] = await shown.evaluate(read)
            if (mode === 'default') {
              let box = (await shown.boundingBox())!
              let pad = 8
              pictures[name] = await page.screenshot({
                clip: {
                  x: Math.max(0, box.x - pad),
                  y: Math.max(0, box.y - pad),
                  width: Math.min(box.width, 150) + pad * 2,
                  height: Math.min(box.height, 64) + pad * 2,
                },
              })
            }
            await set(false)
            // The next mode and theme start from the page's own state. A radio can't be unchecked, so it stays.
            if (toggled && component !== 'radio-group') await target.click()
          }
        }
      }
    }
  } finally {
    await context.close()
  }
}

interface Overlay {
  opacity: string
  duration: string
  curve: string
}
/** How the overlay behind each open panel fades: shadcn's own element, and RemixCN's `::backdrop`. */
const overlays: Record<string, Partial<Record<Side, Overlay>>> = {}

async function readOverlay(browser: Browser, side: Side, component: string) {
  let page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  try {
    let path = side === 'shadcn' ? `/docs/components/base/${component}` : `/docs/components/${component}/`
    await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
    let preview = side === 'shadcn' ? '.preview' : '[data-docs-lead] [data-docs-preview]:not(:has([inert]))'
    await page.locator(preview).first().waitFor()
    await page.waitForTimeout(1500)
    await page.locator(`${preview} button`).first().click()
    let shown = side === 'shadcn' ? slot(`${component}-overlay`) : 'dialog[open]'
    await page.locator(shown).first().waitFor({ state: 'attached' })
    await settle(page)
    ;(overlays[component] ??= {})[side] = await page
      .locator(shown)
      .first()
      .evaluate(
        (element, pseudo) => {
          let style = getComputedStyle(element, pseudo)
          // An overlay that runs a named animation fades by it; the others fade by their transition.
          let animated = style.animationName !== 'none'
          let first = (list: string) => list.split(/,(?![^(]*\))/)[0]!.trim()
          return {
            opacity: style.opacity,
            duration: first(animated ? style.animationDuration : style.transitionDuration),
            curve: first(animated ? style.animationTimingFunction : style.transitionTimingFunction),
          }
        },
        side === 'shadcn' ? undefined : '::backdrop',
      )
  } finally {
    await page.close()
  }
}

/** Draws every part and state as a row, with the three sides beside each other at one scale. */
async function writePicture(browser: Browser, key: string) {
  let sources = shots[key]!
  let rows = Object.keys(record[key]!)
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
      let [gap, label] = [16, 190]
      let widths = titles.map((_, column) =>
        Math.max(160, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(40, ...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      let left = label
      for (let [column, title] of titles.entries()) {
        context.fillText(title, left, 46)
        left += widths[column]! + gap
      }
      let top = 56
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 4, top + heights[index]! / 2, label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          else context.fillText('Not on the page', left, top + 24)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption: key,
      scale: 0.67,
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

const browser = await chromium.launch()
const names = Object.keys(components).filter((name) => !values.only || values.only.includes(name))
const jobs = names.flatMap((component) =>
  viewports.flatMap((viewport) => sides.map((side) => ({ component, viewport, side }))),
)
async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) await readPage(browser, job.side, job.component, job.viewport)
}
await Promise.all(Array.from({ length: 12 }, work))
const order = names.flatMap((component) =>
  viewports.flatMap((viewport) => themes.map((theme) => `${component} ${viewport.name} ${theme}`)),
)
await Promise.all(order.map((key) => writePicture(browser, key)))
const overlayNames = ['alert-dialog', 'dialog', 'drawer', 'sheet'].filter(
  (name) => !values.only || values.only.includes(name),
)
await Promise.all(overlayNames.flatMap((name) => sides.map((side) => readOverlay(browser, side, name))))
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const readings = Object.fromEntries(order.map((key) => [key, record[key]!]))
writeFileSync(
  join(out, 'states.json'),
  `${JSON.stringify({ captured, builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }, readings, overlays }, null, 1)}\n`,
)

interface Difference {
  where: string
  part: string
  property: string
  values: string[]
}
/** Joins the widths and themes that read the same, so each difference is one line. */
function differences(same: boolean) {
  let joined = new Map<string, Difference>()
  for (let [key, rows] of Object.entries(readings)) {
    for (let [part, row] of Object.entries(rows)) {
      for (let property of properties) {
        let [shadcn, before, after] = sides.map((side) => row[side]?.[property] ?? 'not on the page')
        if ((shadcn === after) !== same || (same && before === after)) continue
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
  '| Part and state | Width and theme | Property | shadcn | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
const modeTable = (mode: Mode, shown: readonly (typeof properties)[number][]) => [
  `| Part and state | Theme | ${shown.join(' | ')} |`,
  `| --- | --- | ${shown.map(() => '---').join(' | ')} |`,
  ...Object.entries(readings)
    .filter(([key]) => key.includes('desktop'))
    .flatMap(([key, rows]) => {
      let [component, , theme] = key.split(' ')
      return Object.entries(rows).flatMap(([part, row]) =>
        row[mode]
          ? [`| ${component}: ${part} | ${theme} | ${shown.map((name) => row[mode]![name]).join(' | ')} |`]
          : [],
      )
    }),
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# shadcn's control states, before and after #1487",
    '',
    `Captured ${captured}. shadcn: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...header,
    ...differences(true),
    '',
    '## Still different from shadcn',
    '',
    ...header,
    ...differences(false),
    '',
    '## Overlays',
    '',
    'How the overlay behind an open panel fades in, at 1280×800 in light.',
    '',
    '| Panel | Property | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...overlayNames.flatMap((name) =>
      (['duration', 'curve'] as const).map(
        (property) =>
          `| ${name} | ${property} | ${sides.map((side) => overlays[name]![side]![property]).join(' | ')} |`,
      ),
    ),
    '',
    '## With more contrast, after',
    '',
    ...modeTable('more', ['border', 'ring', 'fill', 'outline', 'opacity']),
    '',
    '## In forced colors, after',
    '',
    ...modeTable('forced', ['border', 'ring', 'fill', 'outline', 'opacity']),
    '',
    '## With reduced motion, after',
    '',
    ...modeTable('reduced', ['duration']),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
