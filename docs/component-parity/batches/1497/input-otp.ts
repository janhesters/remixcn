// Compares Input OTP on shadcn's docs page, which shows Nova, with two RemixCN
// builds, the one before #1497 and the one after it, in headless Chromium. It
// presses, types into and pastes into the page's own examples, copies each code
// at rest and in each state into one column with one font and text color, so
// only its style can differ, then reads and pictures the copies and counts the
// pixels painted differently. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1497/input-otp.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes input-otp.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
const referencePath = '/docs/components/base/input-otp'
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

const examples = [
  { name: 'Lead', heading: undefined, remixcn: 'InputOTPDemo' },
  { name: 'Pattern', heading: 'pattern', remixcn: 'InputOTPDigitsOnly' },
  { name: 'Separator', heading: 'separator', remixcn: 'InputOTPWithSeparator' },
  { name: 'Disabled', heading: 'disabled', remixcn: 'InputOTPDisabled' },
  { name: 'Controlled', heading: 'controlled', remixcn: 'InputOTPControlled' },
  { name: 'Invalid', heading: 'invalid', remixcn: 'InputOTPInvalid' },
  { name: 'Four Digits', heading: 'four-digits', remixcn: 'InputOTPFourDigits' },
  { name: 'Alphanumeric', heading: 'alphanumeric', remixcn: 'InputOTPAlphanumeric' },
  { name: 'Form', heading: 'form', remixcn: 'InputOTPForm' },
  { name: 'RTL', heading: 'rtl', remixcn: 'InputOTPRtl' },
] as const
const states = ['Pattern, focused', 'Pattern, 123 typed', 'Pattern, 123456 typed', 'Invalid, focused'] as const

const codes: Record<string, Record<string, Partial<Record<Side, Record<string, string>>>>> = {}
const actions: Record<string, Row> = {}
const modes: Record<string, Row> = {}
const inPlace: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const crops: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()
const note = (record: Record<string, Row>, name: string, side: Side, value: string) => {
  ;(record[name] ??= {})[side] = value
}

/** Runs in the page: a copy's sizes, colors as sRGB, caret and cursor. */
function readCode(copy: Element): Record<string, string> {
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
  let shadow = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let size = (box: { width: number; height: number }) => `${round(box.width)} × ${round(box.height)}`
  let once = (all: string[]) => [...new Set(all)].join(' and ')
  let find = (slot: string) => [...copy.querySelectorAll<HTMLElement>(`[data-slot="input-otp-${slot}"]`)]
  let boxOf = (element: Element) => element.getBoundingClientRect()
  let border = (slot: Element) => {
    let style = getComputedStyle(slot)
    return (['top', 'right', 'bottom', 'left'] as const)
      .map((edge) => {
        let width = style.getPropertyValue(`border-${edge}-width`)
        return width === '0px' ? 'none' : `${width} ${rgb(style.getPropertyValue(`border-${edge}-color`))}`
      })
      .join(' | ')
  }

  let groups = find('group')
  let slots = find('slot')
  let [separator] = find('separator')
  let input = copy.querySelector('input')!
  let rtl = getComputedStyle(slots[0]!).direction === 'rtl'
  let edges = groups.map(boxOf)
  let whole = {
    width: Math.max(...edges.map((box) => box.right)) - Math.min(...edges.map((box) => box.left)),
    height: Math.max(...edges.map((box) => box.bottom)) - Math.min(...edges.map((box) => box.top)),
  }
  let first = groups.map((group) => group.querySelector('[data-slot="input-otp-slot"]')!)
  let inner = slots.filter((slot) => !first.includes(slot))
  let slot = getComputedStyle(slots[0]!)
  let last = getComputedStyle(slots.at(-1)!)
  let middle = boxOf(slots[1]!)
  let hit = document.elementFromPoint(middle.x + middle.width / 2, middle.y + middle.height / 2)!
  let taken = 0
  let area = boxOf(copy)
  for (let y = Math.floor(area.top) - 4; y < area.bottom + 4; y++)
    for (let x = Math.floor(area.left) - 4; x < area.right + 4; x++)
      if (document.elementFromPoint(x + 0.5, y + 0.5) === input) taken++
  // Only the properties a slot itself changes between its states.
  let moving = slot.transitionProperty.replace(/^all$/, 'color, border-color')
  let result: Record<string, string> = {
    'whole code': size(whole),
    groups: once(edges.map(size)),
    slots: once(slots.map((element) => size(boxOf(element)))),
    'room between groups':
      once(edges.slice(1).map((box, index) => round(box.left - edges[index]!.right))) || 'one group',
    "each group's first slot, border top | right | bottom | left": once(first.map(border)),
    'other slots, border top | right | bottom | left': once(
      inner.filter((each) => !each.matches('[data-active="true"]')).map(border),
    ),
    'corners of the outer slots': once([
      rtl ? slot.borderTopRightRadius : slot.borderTopLeftRadius,
      rtl ? last.borderBottomLeftRadius : last.borderBottomRightRadius,
    ]),
    text: `${slot.fontSize} / ${slot.lineHeight}`,
    'fill of a slot': rgb(slot.backgroundColor),
    'shadow of a slot': shadow(
      getComputedStyle(slots.find((each) => !each.matches('[data-active="true"]'))!).boxShadow,
    ),
    'halo of a group': shadow(getComputedStyle(groups[0]!).boxShadow),
    'color changes': `${moving.replace(', outline-color', '').replace(', box-shadow', ' and shadow')} over ${slot.transitionDuration.split(',')[0]}`,
    opacity: getComputedStyle(copy).opacity,
    'cursor over a slot': getComputedStyle(hit).cursor,
    'cursor a slot inherits': slot.cursor,
    'area that takes a press': `${taken} px²`,
  }
  if (separator) {
    let svg = separator.querySelector('svg')
    let mark = getComputedStyle(separator, '::after')
    let times = mark.scale === 'none' ? 1 : Number(mark.scale)
    result.dash = round(svg ? boxOf(svg).width : Number.parseFloat(mark.width) * times)
  }
  let active = slots.find((each) => each.matches('[data-active="true"]'))
  if (active) {
    let style = getComputedStyle(active)
    result['active slot, border top | right | bottom | left'] = border(active)
    result['active slot, ring'] =
      style.outlineStyle === 'none'
        ? `shadow ${shadow(style.boxShadow)}`
        : `outline ${style.outlineWidth} ${rgb(style.outlineColor)}`
    let line = active.querySelector('.animate-caret-blink')
    let box = boxOf(active)
    if (line) {
      let own = boxOf(line)
      let look = getComputedStyle(line)
      result.caret = `${size(own)}, ${round(own.left - box.left)} from the left, ${round(own.top - box.top)} from the top, blinks every ${look.animationDuration}`
    } else if (active.hasAttribute('data-caret')) {
      let look = getComputedStyle(active, '::after')
      let from = Number.parseFloat(look.left) + active.clientLeft
      let top = (box.height - Number.parseFloat(look.height)) / 2
      result.caret = `${look.borderLeftWidth} × ${look.height}, ${round(from)} from the left, ${round(top)} from the top, blinks every ${look.animationDuration}`
    }
  }
  return result
}

/** Runs in the page: keeps a copy of the code in the marked preview, as it shows now. */
function keepCopy(name: string) {
  let kept = ((window as unknown as { copies?: Map<string, Element> }).copies ??= new Map<string, Element>())
  let group = document.querySelector('[data-measured] [data-slot="input-otp-group"]')!
  let copy = group.parentElement!.cloneNode(true) as HTMLElement
  copy.dir = getComputedStyle(group).direction
  kept.set(name, copy)
}

/** Runs in the page: shows the kept copies in one column. */
function showCopies(names: readonly string[]) {
  document.querySelector('#otp-panel')?.remove()
  let kept = (window as unknown as { copies: Map<string, Element> }).copies
  let panel = document.createElement('div')
  panel.id = 'otp-panel'
  panel.style.cssText =
    'position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:344px;padding:20px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;background:var(--background)'
  for (let name of names) {
    let row = document.createElement('div')
    row.dataset.copy = name
    row.append(kept.get(name)!)
    panel.append(row)
  }
  document.body.append(panel)
}

// The browser's pages share one clipboard, so only one of them pastes at a time.
let lastPaste = Promise.resolve()
function alone(work: () => Promise<void>) {
  lastPaste = lastPaste.then(work)
  return lastPaste
}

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

/** Runs in the page: what each slot of the marked preview shows, with the active ones in brackets. */
const shown = () =>
  [...document.querySelectorAll<HTMLElement>('[data-measured] [data-slot="input-otp-slot"]')]
    .map((slot) => {
      let text = (slot.dataset.char ?? slot.textContent ?? '').trim() || '_'
      return slot.matches('[data-active="true"]') ? `[${text}]` : text
    })
    .join(' ')

/** Focuses the marked code until its script shows the active slot. */
async function focusCode(page: Page, input: Locator) {
  let active = page.locator('[data-measured] [data-slot="input-otp-slot"][data-active="true"]')
  for (let tries = 0; tries < 20; tries++) {
    await input.focus()
    if (await active.count()) return
    await page.waitForTimeout(100)
    if (await active.count()) return
    await input.blur()
  }
  throw new Error('The focused code shows no active slot')
}

async function read(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let at = key(viewport, theme)
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  try {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    let page = await context.newPage()
    let path = side === 'shadcn' ? referencePath : '/docs/components/input-otp/'
    let response = await page.goto(new URL(path, origins[side]).href, {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates its previews without a mark to wait for.
    if (side === 'shadcn') await page.waitForTimeout(4000)
    else await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))

    let show = async (name: string) => {
      let { heading, remixcn } = examples.find((example) => example.name === name)!
      await page.evaluate(() =>
        document.querySelectorAll('[data-measured]').forEach((each) => each.removeAttribute('data-measured')),
      )
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading }
          : { selector: `[data-docs-example="${remixcn}"] [data-docs-preview]` }
      let found = await locatePreview(page, locate, 'data-measured', '[data-slot="input-otp-group"]')
      if (found !== 'found') throw new Error(`${side} shows no ${name}`)
      let input = page.locator('[data-measured] input[maxlength]')
      await input.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      return input
    }
    let press = ([x, y]: readonly [number, number]) =>
      viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)
    let how = viewport.touch ? 'taps' : 'clicks'

    for (let { name } of examples) {
      let input = await show(name)
      await page.evaluate(keepCopy, name)
      note(
        inPlace,
        `${name}, ${at}`,
        side,
        await page.locator('[data-measured]').evaluate((preview) => {
          // Layout sizes, since a page may scale a preview.
          let all = [...preview.querySelectorAll<HTMLElement>('[data-slot="input-otp-slot"]')]
          let size = (slot: Element) => {
            let { width, height } = getComputedStyle(slot)
            return `${Math.round(Number.parseFloat(width) * 10) / 10}px × ${height}`
          }
          return [...new Set(all.map(size))].join(' and ')
        }),
      )
      if (name === 'Form') {
        let card = (await page.locator('[data-measured] [data-slot="card"]').boundingBox())!
        let width = Math.min(376, viewport.width)
        ;(shots[`form ${at}`] ??= {})[side] = await page.screenshot({
          animations: 'disabled',
          clip: { x: card.x + card.width / 2 - width / 2, y: card.y - 16, width, height: 400 },
        })
      }
      // Presses the middle, one pixel inside each edge of the code, and the separator.
      let points = await page.evaluate(() => {
        let boxes = [...document.querySelectorAll('[data-measured] [data-slot="input-otp-group"]')].map((group) =>
          group.getBoundingClientRect(),
        )
        let left = Math.min(...boxes.map((box) => box.left))
        let right = Math.max(...boxes.map((box) => box.right))
        let { top, bottom } = boxes[0]!
        let middle = [(left + right) / 2, (top + bottom) / 2] as const
        let dash = document.querySelector('[data-measured] [data-slot="input-otp-separator"]')?.getBoundingClientRect()
        return [
          middle,
          [left + 1, middle[1]],
          [right - 1, middle[1]],
          [middle[0], top + 1],
          [middle[0], bottom - 1],
          ...(dash ? [[(dash.left + dash.right) / 2, middle[1]] as const] : []),
        ] as (readonly [number, number])[]
      })
      let focused = 0
      for (let point of points) {
        await input.evaluate((element: HTMLElement) => element.blur())
        await press(point)
        if (await input.evaluate((element) => element === document.activeElement)) focused++
      }
      note(actions, `${name}: ${how} that focus it, ${at}`, side, `${focused} of ${points.length}`)
      await input.evaluate((element: HTMLElement) => element.blur())
    }

    let input = await show('Pattern')
    await page.keyboard.press('Shift')
    await focusCode(page, input)
    await settle(page)
    let tell = async (what: string) => {
      await page.waitForTimeout(50)
      note(actions, `Pattern: ${what}, ${at}`, side, await page.evaluate(shown))
    }
    await tell('focused')
    await page.evaluate(keepCopy, 'Pattern, focused')
    await page.keyboard.type('12a3')
    await settle(page)
    await tell('then 12a3 typed')
    await page.evaluate(keepCopy, 'Pattern, 123 typed')
    await page.keyboard.type('456')
    await settle(page)
    await tell('then 456 typed')
    await page.evaluate(keepCopy, 'Pattern, 123456 typed')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await tell('then Left twice')
    await page.keyboard.type('9')
    await tell('then 9 typed')
    await page.keyboard.press('Backspace')
    await tell('then Backspace')
    await alone(async () => {
      for (let text of ['654321', '123-456']) {
        await page.evaluate((words) => navigator.clipboard.writeText(words), text)
        await page.keyboard.press('ControlOrMeta+A')
        await page.keyboard.press('ControlOrMeta+V')
        await tell(`then ${text} pasted over it`)
      }
    })

    input = await show('Invalid')
    await focusCode(page, input)
    await settle(page)
    await page.evaluate(keepCopy, 'Invalid, focused')

    input = await show('Form')
    await focusCode(page, input)
    await page.keyboard.type('123456')
    await page.locator('[data-measured]').getByRole('button', { name: 'Verify' }).click()
    await page.waitForTimeout(200)
    let sent = await page.evaluate(
      () => document.querySelector('[data-measured]')!.parentElement!.textContent!.match(/would send ([^.]*)/)?.[1],
    )
    note(actions, `Form: Verify after 123456, ${at}`, side, sent ? `sends ${sent}` : 'sends nothing')

    // One font and one text color on all three, so a picture compares the style (rows 8 and 9).
    await page.addStyleTag({
      content: `#otp-panel * { font-family: sans-serif !important } #otp-panel { --foreground: ${theme === 'light' ? '#0a0a0a' : '#fafafa'}; color: var(--foreground) }`,
    })
    await page.setViewportSize({ width: viewport.width, height: 1000 })
    let rest = examples.map(({ name }) => name)
    for (let [group, names] of [
      ['rest', rest],
      ['states', states],
    ] as const) {
      await page.evaluate(showCopies, names)
      await settle(page)
      for (let name of names) {
        let row = page.locator(`#otp-panel [data-copy="${name}"]`)
        ;((codes[at] ??= {})[name] ??= {})[side] = await row.locator('> *').evaluate(readCode)
        let box = (await row.boundingBox())!
        // The code's own start, since a right-to-left code may leave room before it.
        ;(crops[`${name}, ${at}`] ??= {})[side] = await page.screenshot({
          animations: 'disabled',
          clip: { x: 0, y: box.y - 8, width: 344, height: box.height + 16 },
        })
      }
      ;(shots[`${group} ${at}`] ??= {})[side] = await page.locator('#otp-panel').screenshot({ animations: 'disabled' })
    }

    let look = (name: string, slot: string) =>
      page.locator(`#otp-panel [data-copy="${name}"] ${slot}`).evaluate((element) => {
        let style = getComputedStyle(element)
        return { border: `${style.borderTopWidth} ${style.borderTopColor}`, outline: style.outlineStyle }
      })
    let active = '[data-slot="input-otp-slot"][data-active="true"]'
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    let forced = await look('Pattern, focused', active)
    note(modes, `Forced colors: active slot's outline, ${at}`, side, forced.outline)
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'none', reducedMotion: 'reduce' })
    let still = await page.locator(`#otp-panel [data-copy="Pattern, focused"] ${active}`).evaluate((element) => {
      let line = element.querySelector('.animate-caret-blink')
      let style = line ? getComputedStyle(line) : getComputedStyle(element, '::after')
      return style.animationName === 'none' ? 'still' : 'blinks'
    })
    note(modes, `Reduced motion: caret, ${at}`, side, still)
  } finally {
    await context.close()
  }
}

/** Counts the pixels that two pictures paint more than a rounding step apart. */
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
      for (let index = 0; index < left!.data.length; index += 4)
        if ([0, 1, 2].some((byte) => Math.abs(left!.data[index + byte]! - right!.data[index + byte]!) > 3)) different++
      return String(different)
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
        caption: `Input OTP, ${name}`,
        columns: sides.map((side) => ({
          title: { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }[side],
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
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) => sides.map((side) => () => read(browser, side, viewport, theme))),
)
// Twelve pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 12 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const painted: Record<string, Row> = {}
const counter = await browser.newPage()
for (let [name, crop] of Object.entries(crops))
  for (let side of ['before', 'after'] as const)
    note(painted, name, side, await countDifferent(counter, [crop.shadcn!, crop[side]!]))
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const reference = `${values.shadcn}${referencePath}`
writeFileSync(
  join(out, 'input-otp.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      codes: Object.fromEntries(order.map((at) => [at, codes[at]!])),
      inPlace,
      painted,
      actions,
      modes,
    },
    null,
    1,
  )}\n`,
)

/** Joins the sizes and themes that read alike, so each row of values shows once. */
function joined(rows: [name: string, at: string, values: (string | undefined)[]][]) {
  let places = new Map<string, string[]>()
  for (let [name, at, row] of rows) {
    let id = JSON.stringify([name, ...row])
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, all]) => {
    let cells = (JSON.parse(id) as (string | null)[]).map((cell) => (cell ?? 'none').replaceAll('|', '\\|'))
    let where = all.length === order.length ? 'all' : order.filter((at) => all.includes(at)).join(', ')
    return `| ${[cells[0], where, ...cells.slice(1)].join(' | ')} |`
  })
}
const compared = (matches: boolean) =>
  joined(
    order.flatMap((at) =>
      Object.entries(codes[at]!).flatMap(([name, row]) =>
        [...new Set(sides.flatMap((side) => Object.keys(row[side]!)))].flatMap(
          (property): [string, string, (string | undefined)[]][] => {
            let [shadcn, before, after] = sides.map((side) => row[side]![property])
            if ((shadcn === after) !== matches || (matches && before === after)) return []
            return [[`${name}: ${property}`, at, [shadcn, before, after]]]
          },
        ),
      ),
    ),
  )
const table = (first: string, record: Record<string, Row>, columns: readonly Side[] = sides) => [
  `| ${first} | Size and theme | ${columns.map((side) => ({ shadcn: 'shadcn', before: 'Before', after: 'After' })[side]).join(' | ')} |`,
  `| --- | --- |${' --- |'.repeat(columns.length)}`,
  ...joined(
    order.flatMap((at) =>
      Object.entries(record)
        .filter(([name]) => name.endsWith(`, ${at}`))
        .map(([name, row]): [string, string, (string | undefined)[]] => [
          name.slice(0, -at.length - 2),
          at,
          columns.map((side) => row[side]),
        ]),
    ),
  ),
]
const header = ['| Code: part | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Input OTP beside shadcn's Nova, before and after #1497",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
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
    '## Pixels painted differently from Nova',
    '',
    'The same words in the same font and text color, at two device pixels per CSS pixel.',
    '',
    ...table('Code', painted, ['before', 'after']),
    '',
    '## Slots in the page itself',
    '',
    ...table('Example', inPlace),
    '',
    '## Presses, keys and pastes',
    '',
    'Presses land on the middle, one pixel inside each edge and on the first dash. Brackets mark the active slots.',
    '',
    ...table('Example: action', actions),
    '',
    '## Forced colors and reduced motion',
    '',
    ...table('Mode', modes),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
