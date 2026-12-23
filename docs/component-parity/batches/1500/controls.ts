// Compares Checkbox, Radio Group and Switch in shadcn's Nova style with two
// RemixCN builds, the one before #1500 and the one after it, in headless
// Chromium. It copies each page's rendered control into one sheet of the same
// layout, font and words, so only the control can differ, gives the copies
// every state, and reads, pictures and compares them. On the docs pages it
// measures the examples, presses and taps around their controls, uses the
// keyboard, and looks on every component page row 153 names for a press area
// that covers another target. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1500/controls.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes controls.json, summary.md and pairs/ into the folder --out names.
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
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))

const anyControl = '[data-slot="checkbox"], [data-slot="radio-group-item"], [data-slot="switch"]'
const slots = { checkbox: 'checkbox', 'radio-group': 'radio-group-item', switch: 'switch' } as const
type Control = keyof typeof slots
const controls = Object.keys(slots) as Control[]

/** The copies on a control's sheet, and what each sets. */
const states = ['rest', 'checked', 'disabled', 'disabled, checked', 'invalid', 'invalid, checked']
const copies: Record<Control, string[]> = {
  checkbox: states,
  'radio-group': states,
  switch: [...states, 'small', 'small, checked'],
}

/** Runs in the page: draws the sheet from copies of the page's own control. */
function buildSheet({ slot, names, width }: { slot: string; names: string[]; width: number }) {
  let all = [...document.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`)]
  let isInput = all[0] instanceof HTMLInputElement
  let of = (small: boolean, checked: boolean) =>
    all.find(
      (element) =>
        (isInput || element.hasAttribute('data-checked') === checked) &&
        (element.dataset.size === 'sm') === small &&
        !element.matches('[data-disabled], :disabled, [aria-invalid="true"]'),
    ) ?? all.find((element) => isInput || element.hasAttribute('data-checked') === checked)
  let sheet = document.createElement('div')
  sheet.id = 'control-sheet'
  sheet.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:8px 24px;display:grid;background:var(--background);color:var(--foreground);font:14px/20px sans-serif`
  for (let name of names) {
    let [small, checked] = [name.startsWith('small'), name.endsWith('checked')]
    let source = of(small, checked)
    if (!source) throw new Error(`The page shows no ${name} ${slot}`)
    let copy = source.cloneNode(true) as HTMLElement
    for (let id of [copy, ...copy.querySelectorAll('[id]')]) id.removeAttribute('id')
    copy.removeAttribute('aria-labelledby')
    copy.setAttribute('aria-label', name)
    copy.setAttribute('data-part', name)
    if (small) copy.setAttribute('data-size', 'sm')
    if (copy instanceof HTMLInputElement) {
      copy.name = `sheet-${name}`
      copy.checked = checked
      copy.disabled = name.startsWith('disabled')
    } else {
      copy.tabIndex = 0
      // A switch has no small checked example, so its copy takes the attributes of one.
      for (let part of [copy, ...copy.querySelectorAll('[data-checked], [data-unchecked]')]) {
        part.toggleAttribute('data-checked', checked)
        part.toggleAttribute('data-unchecked', !checked)
        part.toggleAttribute('data-disabled', name.startsWith('disabled'))
      }
    }
    if (name.startsWith('invalid')) copy.setAttribute('aria-invalid', 'true')
    let row = document.createElement('div')
    row.style.cssText = 'height:48px;display:flex;align-items:center;gap:24px'
    row.append(copy, name)
    sheet.append(row)
  }
  document.body.append(sheet)
}

const properties = [
  'size',
  'radius',
  'border',
  'fill',
  'ring',
  'outline',
  'opacity',
  'cursor',
  'press area',
  'press reach',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: how a control looks now, with its colors as sRGB, and where it takes a press. */
function readControl(element: Element): Reading {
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
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  let ring = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
    .join(' and ')
  let box = element.getBoundingClientRect()
  let taken = 0
  let reach = { left: 0, top: 0, right: 0, bottom: 0 }
  // Starting half a pixel off the box's edge counts whole pixels, also where the box starts on a fraction.
  for (let y = -11.5; y < box.height + 12; y++)
    for (let x = -15.5; x < box.width + 16; x++) {
      let hit = document.elementFromPoint(box.left + x, box.top + y)
      if (!hit || !(hit === element || element.contains(hit))) continue
      taken++
      reach.left = Math.max(reach.left, -Math.floor(x))
      reach.top = Math.max(reach.top, -Math.floor(y))
      reach.right = Math.max(reach.right, Math.ceil(x - box.width))
      reach.bottom = Math.max(reach.bottom, Math.ceil(y - box.height))
    }
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  return {
    size: `${round(box.width)} × ${round(box.height)}`,
    // Past half the height, every radius draws the same circle.
    radius:
      Number.parseFloat(style.borderTopLeftRadius) >= box.height / 2 || style.borderTopLeftRadius.includes('%')
        ? 'round'
        : style.borderTopLeftRadius,
    border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    fill: rgb(style.backgroundColor),
    ring: ring || 'none',
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    opacity: style.opacity,
    cursor: style.cursor.replace('auto', 'default'),
    'press area': `${taken}px²`,
    'press reach': `${reach.left} start, ${reach.top} above, ${reach.right} end, ${reach.bottom} below`,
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

const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = {}
const forced: Record<string, Row> = {}
const examples: Record<string, Row> = {}
const presses: Record<string, Row> = {}
const targets: Record<string, Row> = {}
const covered: Record<string, Row> = {}
const compact: Record<string, Row> = {}
const kept: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const crops: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const note = (record: Record<string, Row>, name: string, side: Side, value: string) => {
  ;(record[name] ??= {})[side] = value
}

const newContext = (browser: Browser, viewport: Viewport, theme: Theme, javaScriptEnabled = true) =>
  browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
    javaScriptEnabled,
  })

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  page.setDefaultTimeout(30_000)
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Opens a component's docs page once its examples run. */
async function openDocs(context: BrowserContext, side: Side, name: string) {
  let page = await openPage(
    context,
    side,
    side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`,
  )
  // shadcn's page hydrates its previews without a mark to wait for.
  if (side === 'shadcn') await page.waitForTimeout(2000)
  else await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
  return page
}

/** Reads and pictures one control's sheet on one side at one size and theme. */
async function readSheet(browser: Browser, side: Side, viewport: Viewport, theme: Theme, control: Control) {
  let context = await newContext(browser, viewport, theme)
  try {
    let path = side === 'shadcn' ? `/preview/base/${control}-example?preset=b0` : `/docs/components/${control}/`
    let page = await openPage(context, side, path)
    if (side === 'shadcn') await page.locator(`body.style-nova [data-slot="${slots[control]}"]`).first().waitFor()
    // The preview shows a square until its icons load.
    if (side === 'shadcn' && control === 'checkbox')
      await page.locator('[data-slot="checkbox-indicator"] svg.lucide-check').first().waitFor()
    await page.evaluate(buildSheet, { slot: slots[control], names: copies[control], width: 240 })
    await settle(page)
    let sheet = page.locator('#control-sheet')
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let picture = async (part: Locator) => {
      let box = (await part.boundingBox())!
      return page.screenshot({ clip: { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16 } })
    }
    for (let name of copies[control]) {
      let part = sheet.locator(`[data-part="${name}"]`)
      ;(rows[`${control} ${name}`] ??= {})[side] = await part.evaluate(readControl)
      ;(crops[`${control} ${name}, ${at}`] ??= {})[side] = await picture(part)
    }
    ;(shots[`${control} rest ${at}`] ??= {})[side] = await sheet.screenshot()
    let focused: Buffer[] = []
    for (let name of copies[control].filter((name) => !/disabled|small/.test(name))) {
      let part = sheet.locator(`[data-part="${name}"]`)
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part.focus()
      await settle(page)
      ;(rows[`${control} ${name}, focused`] ??= {})[side] = await part.evaluate(readControl)
      let box = (await part.boundingBox())!
      focused.push(await page.screenshot({ clip: { x: 0, y: box.y + box.height / 2 - 24, width: 240, height: 48 } }))
    }
    ;(shots[`${control} focus ${at}`] ??= {})[side] = await stack(browser, focused)
    if (viewport.touch) return
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await settle(page)
    for (let name of ['rest', 'checked', 'disabled']) {
      let reading = await sheet.locator(`[data-part="${name}"]`).evaluate(readControl)
      note(
        forced,
        `${control} ${name}, ${at}`,
        side,
        `border ${reading.border}, outline ${reading.outline}, press area ${reading['press area']}`,
      )
    }
  } finally {
    await context.close()
  }
}

/** The docs examples the ticket's parts show in: shadcn's heading and RemixCN's export. */
const docsExamples: Record<Control, { name: string; heading?: string; remixcn: string }[]> = {
  checkbox: [
    { name: 'lead', remixcn: 'CheckboxDemo' },
    { name: 'invalid', heading: 'invalid-state', remixcn: 'CheckboxInvalid' },
    { name: 'disabled', heading: 'disabled', remixcn: 'CheckboxDisabled' },
    { name: 'group', heading: 'group', remixcn: 'CheckboxGroup' },
    { name: 'table', heading: 'table', remixcn: 'CheckboxSelectAll' },
  ],
  'radio-group': [
    { name: 'lead', remixcn: 'RadioGroupBasic' },
    { name: 'choice card', heading: 'choice-card', remixcn: 'RadioGroupChoiceCard' },
    { name: 'fieldset', heading: 'fieldset', remixcn: 'RadioGroupWithFieldset' },
    { name: 'disabled', heading: 'disabled', remixcn: 'RadioGroupDisabled' },
    { name: 'invalid', heading: 'invalid', remixcn: 'RadioGroupInvalid' },
  ],
  switch: [
    { name: 'lead', remixcn: 'SwitchBasic' },
    { name: 'choice card', heading: 'choice-card', remixcn: 'SwitchChoiceCard' },
    { name: 'disabled', heading: 'disabled', remixcn: 'SwitchDisabled' },
    { name: 'invalid', heading: 'invalid', remixcn: 'SwitchInvalid' },
    { name: 'sizes', heading: 'size', remixcn: 'SwitchSizes' },
  ],
}

const isOn = (control: Locator) =>
  control.evaluate((element) =>
    element instanceof HTMLInputElement ? element.checked : element.getAttribute('aria-checked') === 'true',
  )

/** Presses points around a control and counts the ones that change it. A radio starts from another choice each time. */
async function pressAround(page: Page, viewport: Viewport, control: Locator, other?: Locator) {
  await control.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let box = (await control.boundingBox())!
  let [middle, center] = [box.x + box.width / 2, box.y + box.height / 2]
  // A pixel inside each edge of shadcn's area, and a pixel past it.
  let around = (x: number, y: number): [number, number][] => [
    [box.x - x, center],
    [box.x + box.width + x, center],
    [middle, box.y - y],
    [middle, box.y + box.height + y],
  ]
  let changed = async (points: [number, number][]) => {
    let count = 0
    for (let [x, y] of points) {
      if (other) await other.click()
      let start = await isOn(control)
      await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      await page.waitForTimeout(30)
      if ((await isOn(control)) !== start) count++
    }
    return count
  }
  let [inside, past] = [await changed(around(10, 6)), await changed(around(13, 9))]
  return `${inside} of 4 inside, ${past} of 4 past it`
}

/** Presses points and says for each which control changed: one of the named ones, another one, or none. */
async function whichChange(page: Page, viewport: Viewport, named: Record<string, Locator>, points: [number, number][]) {
  let all = page.locator(anyControl)
  let read = () =>
    all.evaluateAll((elements) =>
      elements.map((element) =>
        element instanceof HTMLInputElement ? element.checked : element.getAttribute('aria-checked') === 'true',
      ),
    )
  let names: Record<number, string> = {}
  for (let [name, control] of Object.entries(named)) {
    let index = await control.evaluate(
      (element, selector) => [...document.querySelectorAll(selector)].indexOf(element),
      anyControl,
    )
    names[index] = name
  }
  let counts: Record<string, number> = {}
  for (let [x, y] of points) {
    // A radio only changes when another one was selected, so each press starts from the last choice.
    if (named.reset) await named.reset.click()
    let start = await read()
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await page.waitForTimeout(30)
    let end = await read()
    // The radio that lost the selection changed only because another one took it.
    let changed = end.flatMap((on, index) =>
      on !== start[index] && names[index] !== 'reset' ? [names[index] ?? 'another control'] : [],
    )
    let result = changed.length ? changed.join(' with ') : 'none'
    counts[result] = (counts[result] ?? 0) + 1
  }
  return Object.entries(counts)
    .map(([name, count]) => `${name} ${count}`)
    .join(', ')
}

/**
 * Presses or taps a control on its own, its label, the pixels between two
 * rows, and a disabled control, and records which control each one changes.
 */
async function pressTargets(
  page: Page,
  viewport: Viewport,
  side: Side,
  control: Control,
  part: (name: string) => Locator,
) {
  let how = viewport.touch ? 'taps' : 'clicks'
  let save = (name: string, value: string) => note(targets, `${control} ${name}, ${how}`, side, value)
  let show = async (locator: Locator) => {
    await locator.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    return (await locator.boundingBox())!
  }
  let sides = (box: { x: number; y: number; width: number; height: number }): [number, number][] => {
    let [middle, center] = [box.x + box.width / 2, box.y + box.height / 2]
    return [
      [middle, center],
      [box.x - 10, center],
      [box.x + box.width + 10, center],
      [middle, box.y - 6],
      [middle, box.y + box.height + 6],
    ]
  }
  let between = async (name: string, upper: Locator, lower: Locator, reset?: Locator) => {
    let first = await show(upper)
    let second = (await lower.boundingBox())!
    let x = first.x + first.width / 2
    let points: [number, number][] = []
    for (let y = first.y + first.height + 0.5; y < second.y; y++) points.push([x, y])
    let named: Record<string, Locator> = { upper, lower }
    if (reset) named.reset = reset
    save(`${name}, each pixel between two rows`, await whichChange(page, viewport, named, points))
    if (viewport.touch) return
    let overlap = await upper.evaluate(
      (element, { selector, points }) => {
        let both = points.filter(([x, y]) => {
          let stack = document.elementsFromPoint(x!, y!).map((hit) => hit.closest(selector))
          return new Set(stack.filter(Boolean)).size > 1
        })
        return `${both.length} of ${points.length}`
      },
      { selector: anyControl, points },
    )
    note(targets, `${control} ${name}, pixels in two areas at once`, side, overlap)
  }
  let lead = part('lead')
  let single = control === 'checkbox' ? lead.nth(1) : lead.last()
  let reset = control === 'radio-group' ? { reset: lead.first() } : undefined
  let label = page.locator('label').and(
    page.locator(`[for="${(await single.getAttribute('id')) ?? ''}"]`).or(
      // shadcn's label names the hidden input beside the control.
      page.locator(
        `[for="${await single.evaluate((element) => element.parentElement?.querySelector('label')?.htmlFor ?? '')}"]`,
      ),
    ),
  )
  await show(single)
  let words = (await label.first().boundingBox())!
  save(
    'label',
    await whichChange(page, viewport, { it: single, ...reset }, [
      [words.x + words.width / 2, words.y + words.height / 2],
    ]),
  )
  // Without its label, only the control's own area can take the press.
  await label.first().evaluate((element) => (element.style.visibility = 'hidden'))
  save(
    'on its own, in the middle and at four sides',
    await whichChange(page, viewport, { it: single, ...reset }, sides(await show(single))),
  )
  await label.first().evaluate((element) => (element.style.visibility = ''))
  if (control === 'checkbox') {
    let [group, rows] = [part('group'), part('table')]
    save(
      'in a table, without a visible label, in the middle and at four sides',
      await whichChange(page, viewport, { it: rows.nth(2) }, sides(await show(rows.nth(2)))),
    )
    await between('group', group.nth(0), group.nth(1))
    await between('table', rows.nth(2), rows.nth(3))
  } else if (control === 'radio-group') {
    let fieldset = part('fieldset')
    await between('basic', lead.nth(0), lead.nth(1), lead.nth(2))
    await between('fieldset', fieldset.nth(0), fieldset.nth(1), fieldset.nth(2))
  } else {
    let sizes = part('sizes')
    await between('sizes', sizes.nth(0), sizes.nth(1))
  }
  let disabled = part('disabled').first()
  save(
    'disabled, in the middle and at four sides',
    await whichChange(page, viewport, { it: disabled }, sides(await show(disabled))),
  )
  if (control === 'radio-group') await between('disabled', disabled, part('disabled').nth(1), part('disabled').nth(2))
}

/** Measures one control's docs examples, then presses, taps and types on them. */
async function readExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme, control: Control) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openDocs(context, side, control)
    let at = key(viewport, theme)
    let slot = `[data-slot="${slots[control]}"]`
    let find = async ({ name, heading, remixcn }: (typeof docsExamples)[Control][number]) => {
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading }
          : { selector: `[data-docs-example="${remixcn}"] [data-docs-preview]` }
      let mark = `data-measured-${name.replace(' ', '-')}`
      if ((await locatePreview(page, locate, mark, slot)) !== 'found') throw new Error(`${side} shows no ${name}`)
      return page.locator(`[${mark}]`)
    }
    let pictures: Buffer[] = []
    for (let example of docsExamples[control]) {
      let preview = await find(example)
      await preview.scrollIntoViewIfNeeded()
      // A choice card pictures its focus too, which the card shows with its control.
      let cards = preview.locator('label:has(> [data-slot="field"])')
      let count = await cards.count()
      if (count > 0) {
        await page.keyboard.press('Shift')
        await cards
          .nth(Math.min(1, count - 1))
          .locator(slot)
          .focus()
      }
      await settle(page)
      let measured = await preview.evaluate((element, slot) => {
        let list = (all: (string | undefined)[]) => [...new Set(all.filter(Boolean))].join(' and ') || 'none'
        let round = (value: number) => `${Math.round(value * 100) / 100}px`
        let cards = [...element.querySelectorAll<HTMLElement>('label[data-slot="field-label"]')].filter((label) =>
          label.querySelector(':scope > [data-slot="field"]'),
        )
        let place = (card: HTMLElement) => {
          let [outer, inner] = [card.getBoundingClientRect(), card.querySelector(slot)!.getBoundingClientRect()]
          let side = Math.min(inner.left - outer.left, outer.right - inner.right)
          return `${round(inner.top - outer.top)} down, ${round(side)} in`
        }
        return {
          Sizes: list(
            [...element.querySelectorAll(slot)].map((mark) => {
              let { width, height } = mark.getBoundingClientRect()
              return `${round(width)} × ${round(height)}`
            }),
          ),
          'Gap between choices': list(
            [...element.querySelectorAll('[data-slot="radio-group"]')].map((group) => getComputedStyle(group).rowGap),
          ),
          "A card's padding": list(
            cards.map((card) => getComputedStyle(card.querySelector(':scope > [data-slot="field"]')!).paddingTop),
          ),
          "A control's place in its card": list(cards.map(place)),
          "A card's width": list(cards.map((card) => round(card.offsetWidth))),
        }
      }, slot)
      for (let [part, value] of Object.entries(measured))
        if (value !== 'none') note(examples, `${control} ${example.name}: ${part}, ${at}`, side, value)
      let first = (await preview.locator(slot).first().boundingBox())!
      let card = count > 0 ? await cards.first().boundingBox() : null
      let width = 390
      let left = Math.max(0, Math.min(viewport.width - width, (card?.x ?? first.x) - 20))
      // Two cards whole, with the focused one's ring.
      let last = count > 1 ? await cards.nth(1).boundingBox() : card
      let height = card && last ? Math.ceil(last.y + last.height - card.y) + 48 : 120
      let top = Math.max(0, Math.min(viewport.height - height, (card?.y ?? first.y) - 24))
      // Past the site's sticky header, which would cover a preview at the window's top.
      await page.mouse.move(viewport.width - 1, viewport.height - 1)
      pictures.push(await page.screenshot({ clip: { x: left, y: top, width, height } }))
    }
    ;(shots[`${control} docs examples ${at}`] ??= {})[side] = await stack(browser, pictures)
    if (theme === 'dark') return

    let lead = (await find(docsExamples[control][0]!)).locator(slot)
    let target = control === 'checkbox' ? lead.nth(1) : lead.last()
    let how = viewport.touch ? 'Taps' : 'Clicks'
    let other = control === 'radio-group' ? lead.first() : undefined
    note(
      presses,
      `${control}: ${how} around it, ${viewport.name}`,
      side,
      await pressAround(page, viewport, target, other),
    )
    let disabled = page.locator('[data-measured-disabled]').locator(slot).first()
    note(
      presses,
      `${control}, disabled: ${how} around it, ${viewport.name}`,
      side,
      await pressAround(page, viewport, disabled),
    )
    if (control === 'radio-group') {
      // Which radio owns each pixel between two rows, down the middle of the marks.
      await lead.nth(1).evaluate((element) => element.scrollIntoView({ block: 'center' }))
      let owners = await lead.evaluateAll((radios) => {
        let [first, second] = radios.map((radio) => radio.getBoundingClientRect())
        let owned = [0, 0, 0]
        for (let y = first!.bottom + 0.5; y < second!.top; y++) {
          let hit = document.elementFromPoint(first!.left + 8, y)
          owned[radios.findIndex((radio) => radio === hit || radio.contains(hit)) + 1]!++
        }
        return `${owned[1]} to the upper, ${owned[2]} to the lower, ${owned[0]} to neither`
      })
      note(presses, `${control}: Pixels between two rows, ${viewport.name}`, side, owners)
      await lead.first().click()
      await page.keyboard.press('ArrowDown')
      let moved = (await isOn(lead.nth(1))) ? 'selects the next' : 'does nothing'
      note(presses, `${control}: Arrow down, ${viewport.name}`, side, moved)
    } else {
      let start = await isOn(target)
      await target.focus()
      await page.keyboard.press('Space')
      await page.waitForTimeout(50)
      let toggled = (await isOn(target)) !== start ? 'changes it' : 'does nothing'
      note(presses, `${control}: Space, ${viewport.name}`, side, toggled)
    }
    await pressTargets(page, viewport, side, control, (name) =>
      page.locator(`[data-measured-${name.replace(' ', '-')}]`).locator(slot),
    )
  } finally {
    await context.close()
  }
}

/** Every component page row 153 names. */
const pages = 'checkbox data-table drawer field label questionnaire radio-group select sidebar switch'.split(' ')

/**
 * Counts the controls a component's page shows, also in the popups its
 * examples open, and the other targets one's press area covers: a button, a
 * link, a field, or a label of another control.
 */
async function findCovered(browser: Browser, side: Side, viewport: Viewport, name: string) {
  let context = await newContext(browser, viewport, 'light')
  try {
    let page = await openDocs(context, side, name)
    let found = 0
    let hits: string[] = []
    let shared = 0
    let collect = async () => {
      let shown = await page.evaluate((anyControl) => {
        let preview = '.preview, [data-docs-preview], [data-slot$="-content"], [data-slot$="-popup"]'
        let marks = [...document.querySelectorAll<HTMLElement>(anyControl)].filter(
          (mark) =>
            !mark.hasAttribute('data-counted') &&
            mark.offsetWidth > 0 &&
            mark.checkVisibility({ visibilityProperty: true }) &&
            mark.closest(preview),
        )
        let hits: string[] = []
        let shared = 0
        for (let mark of marks) {
          mark.setAttribute('data-counted', '')
          // An open popup lies over the page, so only its own targets count.
          let room = mark.closest('dialog, [role="dialog"]') ?? document.body
          mark.scrollIntoView({ block: 'center', inline: 'nearest' })
          let box = mark.getBoundingClientRect()
          let over = new Set<string>()
          let meets = new Set<Element>()
          for (let y = box.top - 8.5; y < box.bottom + 9; y++)
            for (let x = box.left - 12.5; x < box.right + 13; x++) {
              let stack = document.elementsFromPoint(x, y)
              // Two areas that take the same pixel, each pair once, from its later control.
              let here = new Set(stack.map((element) => element.closest(anyControl)))
              if (here.has(mark))
                for (let other of here)
                  if (other && other !== mark && room.contains(other) && mark.compareDocumentPosition(other) & 2)
                    meets.add(other)
              if (!stack[0] || !(stack[0] === mark || mark.contains(stack[0]))) continue
              for (let element of stack.slice(1)) {
                if (element === mark || mark.contains(element) || element.contains(mark)) continue
                let target = element.closest(
                  `button, a[href], input, select, textarea, label, [role="button"], ${anyControl}`,
                )
                if (!target || !room.contains(target) || target.contains(mark)) continue
                if (target.matches('[aria-hidden="true"]')) continue
                // Another control counts by its box here, and its area in the count of overlaps.
                let own = target.getBoundingClientRect()
                if (x < own.left || x > own.right || y < own.top || y > own.bottom) continue
                // A press on a control's own label does the same.
                if (target instanceof HTMLLabelElement) {
                  let labels = target.control
                  if (!labels || labels === mark || labels === mark.nextElementSibling) continue
                }
                over.add(target.textContent.trim().slice(0, 30) || target.tagName.toLowerCase())
              }
            }
          hits.push(...over)
          shared += meets.size
        }
        return { count: marks.length, hits, shared }
      }, anyControl)
      found += shown.count
      hits.push(...shown.hits)
      shared += shown.shared
    }
    await collect()
    let preview = side === 'shadcn' ? '.preview' : '[data-docs-preview]'
    let triggers = page.locator(`${preview} button[aria-haspopup="dialog"]`)
    for (let index = 0; index < (await triggers.count()); index++) {
      let trigger = triggers.nth(index)
      if (!(await trigger.isVisible()) || !(await trigger.isEnabled())) continue
      await trigger.focus()
      await page.keyboard.press('Enter')
      await page.waitForTimeout(600)
      await collect()
      await page.keyboard.press('Escape')
      await page.waitForTimeout(500)
    }
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    note(
      covered,
      `${name}, ${viewport.name}`,
      side,
      `${found} shown, ${hits.length ? `cover ${[...new Set(hits)].join('; ')}` : 'none covers another'}, ${shared || 'no'} ${shared === 1 ? 'pair' : 'pairs'} of areas overlap${wide ? ', scrolls sideways' : ''}`,
    )
  } finally {
    await context.close()
  }
}

/**
 * Measures controls without a row or a visible label of their own: the four
 * side by side on each site's home page, and a radio group's column, drawn
 * from copies of the page's own group and radios, since no example shows one.
 * It presses each pixel between two neighbors on the home page and counts the
 * controls whose area holds each pixel between and beside them.
 */
async function readCompact(browser: Browser, side: Side, viewport: Viewport) {
  let context = await newContext(browser, viewport, 'light')
  try {
    let home = await openPage(context, side, '/')
    if (side === 'shadcn') await home.waitForTimeout(2000)
    else await home.waitForFunction(() => !document.querySelector('[data-docs-showcase] [inert]'))
    let names = ['Apple', 'Banana', 'Checkbox', 'Switch']
    let marks = home.locator('[data-slot="radio-group"]:has([aria-label="Apple"]):visible').first()
    let how = viewport.touch ? 'taps' : 'clicks'
    if ((await marks.count()) === 0)
      note(compact, `home page row, ${how}`, side, 'the page shows no such row at this width')
    else {
      await marks.evaluate((group, selector) => {
        // shadcn's row also holds a checkbox and a switch that show only on wider windows.
        let all = [...document.querySelectorAll<HTMLElement>(selector)].filter((mark) => mark.offsetWidth > 0)
        let first = all.indexOf(group.querySelector<HTMLElement>(selector)!)
        for (let index = 0; index < 4; index++) all[first + index]!.setAttribute('data-compact', String(index))
        group.scrollIntoView({ block: 'center' })
        addEventListener('click', (event) => {
          let mark = (event.target as Element).closest('[data-compact]')
          document.documentElement.dataset.pressed = mark?.getAttribute('data-compact') ?? ''
        })
      }, anyControl)
      let boxes = await Promise.all(
        names.map(async (_, index) => (await home.locator(`[data-compact="${index}"]`).boundingBox())!),
      )
      for (let [index, box] of boxes.slice(0, -1).entries()) {
        let next = boxes[index + 1]!
        let pair = `${names[index]} and ${names[index + 1]}`
        let start = box.x + box.width
        let y = box.y + box.height / 2
        let answers: Record<string, number> = {}
        let both = 0
        let nearer = 0
        let count = 0
        for (let x = start + 0.5; x < next.x; x++) {
          count++
          both += await home.evaluate(
            ([x, y]) => {
              let hits = document.elementsFromPoint(x!, y!).map((hit) => hit.closest('[data-compact]'))
              return new Set(hits.filter(Boolean)).size > 1 ? 1 : 0
            },
            [x, y],
          )
          await home.evaluate(() => (document.documentElement.dataset.pressed = ''))
          await (viewport.touch ? home.touchscreen.tap(x, y) : home.mouse.click(x, y))
          await home.waitForTimeout(30)
          let pressed = await home.evaluate(() => document.documentElement.dataset.pressed)
          let answer = pressed ? names[Number(pressed)]! : 'none'
          answers[answer] = (answers[answer] ?? 0) + 1
          if (answer === names[x < (start + next.x) / 2 ? index : index + 1]) nearer++
        }
        let list = Object.entries(answers).map(([name, count]) => `${name} ${count}`)
        note(
          compact,
          `home page, ${pair}, ${how}`,
          side,
          `${Math.round((next.x - start) * 10) / 10}px apart: ${list.join(', ')}, ${nearer} of ${count} the nearer one, ${both} in two areas`,
        )
      }
    }

    let page = await openDocs(context, side, 'radio-group')
    let owned = await page.evaluate((selector) => {
      let group = document.querySelector<HTMLElement>('[data-slot="radio-group"]')!.cloneNode(false) as HTMLElement
      let source = document.querySelector(`[data-slot="radio-group"] ${selector}`)!
      let radios = [0, 1].map((index) => {
        let copy = source.cloneNode(true) as HTMLElement
        copy.removeAttribute('id')
        if (copy instanceof HTMLInputElement) copy.name = 'compact-column'
        copy.setAttribute('aria-label', `Copy ${index}`)
        return copy
      })
      group.style.cssText = 'position:fixed;inset:80px auto auto 80px;width:200px;z-index:2147483647'
      group.replaceChildren(...radios)
      document.body.append(group)
      let [upper, lower] = radios.map((radio) => radio.getBoundingClientRect())
      let hits = (x: number, y: number) => document.elementsFromPoint(x, y).map((hit) => hit.closest(selector))
      let taken = { upper: 0, lower: 0, neither: 0, both: 0 }
      let x = upper!.left + 8
      for (let y = upper!.bottom + 0.5; y < lower!.top; y++) {
        let stack = hits(x, y).filter((hit) => hit === radios[0] || hit === radios[1])
        taken[stack[0] === radios[0] ? 'upper' : stack[0] === radios[1] ? 'lower' : 'neither']++
        if (new Set(stack).size > 1) taken.both++
      }
      let reach = (radio: Element, at: (away: number) => [number, number]) => {
        let away = 0
        while (away < 20 && hits(...at(away + 0.5))[0] === radio) away++
        return away
      }
      let above = reach(radios[0]!, (away) => [x, upper!.top - away])
      let below = reach(radios[1]!, (away) => [x, lower!.bottom + away])
      let beside = reach(radios[0]!, (away) => [upper!.right + away, upper!.top + 8])
      return `${lower!.top - upper!.bottom}px apart: upper ${taken.upper}, lower ${taken.lower}, neither ${taken.neither}, ${taken.both} in two areas; reach ${above}px above, ${below}px below, ${beside}px beside`
    }, `[data-slot="${slots['radio-group']}"]`)
    note(compact, `radio column without rows, ${viewport.name}`, side, owned)
  } finally {
    await context.close()
  }
}

/** Compares the choices the server rendered with the ones a page keeps once its examples run (row 112). */
async function readKept(browser: Browser, side: Exclude<Side, 'shadcn'>, name: string) {
  let read = (page: Page) =>
    page
      .locator('[data-docs-preview] input[type="radio"]')
      .evaluateAll((radios) => radios.filter((radio) => (radio as HTMLInputElement).checked).map((radio) => radio.id))
  let [plain, scripted] = await Promise.all(
    [false, true].map((javaScript) => newContext(browser, viewports[0], 'light', javaScript)),
  )
  try {
    let server = await plain!.newPage()
    await server.goto(new URL(`/docs/components/${name}/`, origins[side]).href)
    let first = await read(server)
    let after = await read(await openDocs(scripted!, side, name))
    let lost = first.filter((id) => !after.includes(id))
    note(kept, name, side, `${first.length} from the server, ${lost.length} lost`)
  } finally {
    await Promise.all([plain!.close(), scripted!.close()])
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
        canvas.width = Math.max(...images.map((image) => image.width))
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
      if (left!.width !== right!.width || left!.height !== right!.height) return 'another size'
      let different = 0
      let most = 0
      for (let index = 0; index < left!.data.length; index += 4) {
        let apart = Math.max(
          ...[0, 1, 2].map((byte) => Math.abs(left!.data[index + byte]! - right!.data[index + byte]!)),
        )
        if (apart > 3) different++
        most = Math.max(most, apart)
      }
      return different === 0 ? 'none' : `${different}, at most ${most} of 255 apart`
    },
    pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
  )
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
        caption: name.replace('radio-group', 'Radio Group').replace(/^[cs]/, (first) => first.toUpperCase()),
        columns: sides.map((side) => ({
          title: {
            shadcn: name.includes('docs') ? 'shadcn docs' : 'shadcn Nova',
            before: 'RemixCN before',
            after: 'RemixCN after',
          }[side],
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
const jobs: (() => Promise<void>)[] = viewports.flatMap((viewport) => [
  ...themes.flatMap((theme) =>
    sides.flatMap((side) =>
      controls.flatMap((control) => [
        () => readExamples(browser, side, viewport, theme, control),
        () => readSheet(browser, side, viewport, theme, control),
      ]),
    ),
  ),
  ...sides.map((side) => () => readCompact(browser, side, viewport)),
  ...pages.flatMap((name) => sides.map((side) => () => findCovered(browser, side, viewport, name))),
])
for (let name of ['drawer', 'field', 'questionnaire', 'radio-group'])
  for (let side of ['before', 'after'] as const) jobs.push(() => readKept(browser, side, name))
// Twelve pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 12 }, async () => {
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

const reference = `${values.shadcn}/preview/base/<component>-example?preset=b0`
writeFileSync(
  join(out, 'controls.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      painted,
      presses,
      targets,
      covered,
      compact,
      kept,
      forced,
      examples,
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
      Object.entries(readings[at]!)
        .sort(([left], [right]) => left.localeCompare(right, 'en'))
        .flatMap(([part, row]) =>
          properties.flatMap((property): [string, string, string[]][] => {
            let [shadcn, before, after] = sides.map((side) => row[side]![property]) as [string, string, string]
            if ((shadcn === after) !== matches || (matches && before === after)) return []
            return [[`${part}: ${property}`, at, [shadcn, before, after]]]
          }),
        ),
    ),
  )
const table = (first: string, record: Record<string, Row>, columns: readonly Side[] = sides) => [
  `| ${first} | Where | ${columns.map((side) => ({ shadcn: 'shadcn', before: 'Before', after: 'After' })[side]).join(' | ')} |`,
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
const header = ['| Part: property | Where | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Checkbox, Radio Group and Switch beside shadcn's Nova, before and after #1500",
    '',
    `Captured ${captured}. Reference: \`${reference}\`, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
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
    'Each control with 8px around it, at two device pixels per CSS pixel.',
    '',
    ...table('Control', painted, ['before', 'after']),
    '',
    '## Presses and keys on the docs pages',
    '',
    "Clicks and taps land a pixel inside each side of shadcn's area, 10px beside the control and 6px above and below it, and a pixel or two past it, 13px and 9px away. The label beside a control answers one press past it, and Chromium moves a tap that misses to a target close by.",
    '',
    ...table('Control: input', presses),
    '',
    '## Which control a press changes',
    '',
    "Real clicks at 1280×800 and taps at 390×844, on shadcn's docs pages and RemixCN's. Each entry says how many presses changed which control: the one named, the upper or lower of two, another one, or none. On its own, a control's label is hidden, so only its own area can take the press.",
    '',
    ...table('Control and place', targets),
    '',
    '## Other targets a press area covers (row 153)',
    '',
    'Every checkbox, radio and switch the examples of a page show, also in the popups they open, and the pairs of them whose areas take the same pixel.',
    '',
    ...table('Page', covered),
    '',
    '## Controls close together without rows of their own (row 153)',
    '',
    "The two radios, the checkbox and the switch side by side on each site's home page, by a real press on each pixel between two neighbors, and two copied radios in a radio group's own column, by the control on top at each pixel. shadcn's home page hides the row on a phone. Its gaps there are 12px, 8px and 8px, against 12px each on RemixCN's.",
    '',
    ...table('Place', compact),
    '',
    '## Starting choices of radio groups on hydration (row 112)',
    '',
    '| Page | Before | After |',
    '| --- | --- | --- |',
    ...Object.entries(kept).map(([name, row]) => `| ${name} | ${row.before} | ${row.after} |`),
    '',
    '## In forced colors',
    '',
    ...table('Control', forced),
    '',
    "## The docs pages' examples",
    '',
    ...table('Example: part', examples),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
