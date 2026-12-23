// Compares Combobox on shadcn's live page with two RemixCN builds, the one
// before #1496 and the one after it, in headless Chromium. It reaches
// ui.shadcn.com, so no check lane runs it. It has two parts, which can run
// side by side, and each writes <part>.json and <part>.md into --out:
//
// looks  Reads and pictures the control, its parts, the list and its items at
//        both sizes, in light and dark: at rest, under the pointer, focused
//        and open. Clicks or taps just inside each edge of the control, its
//        chevron and an item. Reads the build after again with more contrast,
//        in forced colors and with reduced motion.
// moves  Runs the keys, clicks and taps of moves.ts on each site, and reads
//        what has focus, what's highlighted, chosen and typed, and where the
//        caret is.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/1496/combobox.ts --part <part> --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <text in a move>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { allMoves } from './moves.ts'
import type { Move } from './moves.ts'

const { values } = parseArgs({
  options: {
    part: { type: 'string' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string', default: '' },
  },
})
if (!values.part || !values.before || !values.after || !values.out)
  throw new Error('Name --part, --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
// One build named twice is measured once.
const measured = sides.filter((side) => side !== 'before' || values.before !== values.after)
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes = ['light', 'dark'] as const
const modes = {
  'more contrast': { contrast: 'more' },
  'forced colors': { forcedColors: 'active' },
  'reduced motion': { reducedMotion: 'reduce' },
} as const
type Mode = keyof typeof modes
const plain = { contrast: 'no-preference', forcedColors: 'none', reducedMotion: 'no-preference' } as const
const spec = specs.find(({ name }) => name === 'combobox')!
const builds = new Set<string>()

type Reading = Record<string, string>

/** Runs in the page: how an element looks now, with its colors as sRGB. */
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
  let round = (value: number) => `${Math.round(value * 100) / 100}px`
  let box = element.getBoundingClientRect()
  let sidesOf = (name: string) =>
    ['top', 'right', 'bottom', 'left'].map((side) => style.getPropertyValue(`border-${side}-${name}`))
  let widths = sidesOf('width')
  let drawn = widths.findIndex((width) => width !== '0px')
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && rgb(layer.match(colors)![0]) !== 'transparent')
    .filter((layer) => layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
  return {
    width: round(box.width),
    height: round(box.height),
    padding: style.padding,
    margin: style.margin,
    gap: style.gap.replace('normal', '0px'),
    'font size': style.fontSize,
    'line height': style.lineHeight === 'normal' ? 'normal' : round(parseFloat(style.lineHeight)),
    weight: style.fontWeight,
    'border width': [...new Set(widths)].join(' '),
    border: drawn < 0 ? 'none' : rgb(sidesOf('color')[drawn]!).replace('transparent', 'none'),
    radius: style.borderRadius,
    fill: rgb(style.backgroundColor),
    text: rgb(style.color),
    opacity: style.opacity,
    shadow: shadow.join(' and ') || 'none',
    cursor: style.cursor.replace('auto', 'default'),
    ring:
      style.outlineStyle === 'none' || style.outlineWidth === '0px'
        ? 'none'
        : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
  }
}

/** Waits until every finite transition and animation ended, so nothing reads mid-way. */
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
/** Each part by the same name on both sites, inside an example's preview. */
const parts: Record<string, string> = {
  control:
    ':is([data-slot="input-group"], [data-slot="combobox-box"], [data-slot="combobox-chips"], [data-slot="combobox-trigger"]:not([data-slot="input-group"] *))',
  input: 'input:is([role="combobox"], [data-slot="combobox-chip-input"]):not([aria-hidden="true"])',
  toggle: ':is([data-slot="input-group-button"], [data-slot="combobox-toggle"])',
  addon: '[data-slot="input-group-addon"]:has(button)',
  clear: '[data-slot="combobox-clear"]',
  trigger: '[data-slot="combobox-trigger"]:not([data-slot="input-group-addon"] *)',
  chip: '[data-slot="combobox-chip"]',
  remove: '[data-slot="combobox-chip-remove"]',
}
const popup = '[data-slot="combobox-content"]:visible'

/** A window on one site. Its pages share the browser's cache, and load no pictures or analytics. */
async function windowOf(browser: Browser, side: Side, options: Parameters<Browser['newContext']>[0] = {}) {
  let context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options })
  let own = new URL(origins[side]).host
  await context.route(
    (url) =>
      url.host !== own || /\.(png|jpe?g|webp|avif|mp4)$/.test(url.pathname) || url.pathname.startsWith('/_vercel'),
    (route) => route.abort(),
  )
  return context
}

/** Opens the Combobox page, with everything on it running. */
async function openPage(context: BrowserContext, side: Side, page?: Page) {
  page ??= await context.newPage()
  let url = new URL(side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath, origins[side]).href
  for (let attempt = 1; ; attempt++) {
    try {
      let response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 })
      if (!response?.ok()) throw new Error(`${side}: ${response?.status()}`)
      if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
      // React marks an element with its props once it runs there.
      await page.waitForFunction(
        (shadcn) => {
          if (!shadcn) return !document.querySelector('[data-docs-preview] [inert]')
          let part = document.querySelector('.preview :is(button, input)')
          return !!part && Object.keys(part).some((key) => key.startsWith('__reactProps'))
        },
        side === 'shadcn',
        { timeout: 20_000 },
      )
      break
    } catch (error) {
      if (attempt === 6) throw error
    }
  }
  await page.evaluate(async () => {
    // RemixCN's docs let a press focus the page itself, for the skip link. shadcn's don't.
    document.querySelector('main')?.removeAttribute('tabindex')
    await document.fonts.ready
  })
  await page.waitForTimeout(500)
  return page
}

/** An example's preview, with its control in the middle of the window. */
async function exampleOf(page: Page, side: Side, id: string) {
  let example = spec.examples.find((candidate) => candidate.id === id)!
  let attribute = `data-m-${id}`
  let found = await locatePreview(page, (side === 'shadcn' ? example.shadcn : example.remixcn)!, attribute, spec.root)
  if (found !== 'found') throw new Error(`${side} ${id}: ${found}`)
  let preview = page.locator(`[${attribute}]`).first()
  await partOf(preview, 'control').evaluate((element) =>
    element.scrollIntoView({ block: 'center', behavior: 'instant' }),
  )
  await page.waitForTimeout(100)
  return preview
}
const partOf = (preview: Locator, name: string) => preview.locator(parts[name]!).filter({ visible: true }).first()

async function centerOf(target: Locator): Promise<[number, number]> {
  let box = (await target.boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2]
}

/** Runs the jobs side by side, a few at a time. */
async function runAll<Job>(jobs: Job[], run: (job: Job) => Promise<void>, width: number) {
  let left = [...jobs]
  await Promise.all(
    Array.from({ length: width }, async () => {
      for (let job = left.shift(); job; job = left.shift()) await run(job)
    }),
  )
}
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`)
function save(part: string, title: string, captured: string, data: object, lines: string[]) {
  let refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
  writeFileSync(join(out, `${part}.json`), `${JSON.stringify({ captured, builds: refs, ...data }, null, 1)}\n`)
  let head = [
    `# ${title}`,
    '',
    `Captured ${captured}, by [\`combobox.ts\`](../../../batches/1496/combobox.ts). shadcn is deployment \`${refs.shadcn}\`, before is \`${refs.before}\` and after is \`${refs.after}\`. [\`${part}.json\`](${part}.json) has every reading.`,
    '',
  ]
  writeFileSync(join(out, `${part}.md`), `${[...head, ...lines].join('\n')}\n`)
}
const stamp = (browser: Browser) => `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

/** The examples it reads, and what it does with each beside reading it at rest. */
const wanted: Record<string, ('hover' | 'focus' | 'open' | 'search')[]> = {
  lead: ['hover', 'focus', 'open', 'search'],
  groups: ['open'],
  'custom-items': ['open'],
  'clear-button': ['hover'],
  'input-group': ['focus', 'open'],
  multiple: ['hover', 'focus', 'open'],
  popup: ['hover', 'focus', 'open', 'search'],
  invalid: ['focus'],
  disabled: ['hover'],
  rtl: ['focus', 'open'],
}

async function looks() {
  type Rows = Record<string, Partial<Record<Side | Mode, Reading>>>
  let record: Record<string, Rows> = {}
  let shots: Record<string, Partial<Record<Side, Record<string, Buffer>>>> = {}
  let presses: Record<string, Partial<Record<Side, string>>> = {}
  let browser = await chromium.launch()
  let list = '[role="listbox"]'

  async function visit({ side, viewport, theme }: { side: Side; viewport: (typeof viewports)[number]; theme: string }) {
    let touch = viewport.name === 'mobile'
    let key = `${viewport.name} ${theme}`
    let context = await windowOf(browser, side, {
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 2,
      colorScheme: theme as 'light' | 'dark',
      hasTouch: touch,
    })
    let page = await openPage(context, side)
    let rows = (record[key] ??= {})
    let pictures: Record<string, Buffer> = {}
    ;(shots[key] ??= {})[side] = pictures
    let popups = page.locator(popup)
    let note = async (name: string, target: Locator, as: Side | Mode = side) => {
      if ((await target.count()) > 0) (rows[name] ??= {})[as] = await target.first().evaluate(read)
    }
    let noteParts = async (id: string, state: string, preview: Locator, as: Side | Mode = side) => {
      for (let name of Object.keys(parts)) await note(`${id}, ${name} ${state}`, partOf(preview, name), as)
      let icon = preview.locator('[data-slot="input-group-addon"]:not(:has(button)) > svg')
      await note(`${id}, addon's icon ${state}`, icon, as)
      if (state !== 'at rest' || as !== side) return
      let control = (await partOf(preview, 'control').boundingBox())!
      for (let name of ['toggle', 'clear', 'chip', 'remove', "addon's icon"]) {
        let part = name === "addon's icon" ? icon.first() : partOf(preview, name)
        if ((await part.count()) === 0) continue
        let box = (await part.boundingBox())!
        let round = (value: number) => `${Math.round(value * 100) / 100}px`
        // A chip and an icon start the control, and the buttons end it.
        let starts = !['toggle', 'clear'].includes(name)
        ;(rows[`${id}, ${name}'s place`] ??= {})[side] = {
          'from the top': round(box.y - control.y),
          ...(starts
            ? { 'from the left edge': round(box.x - control.x) }
            : { 'from the right edge': round(control.x + control.width - box.x - box.width) }),
        }
      }
    }
    let shoot = async (name: string, preview: Locator) => {
      let boxes = [(await partOf(preview, 'control').boundingBox())!]
      if ((await popups.count()) > 0) boxes.push((await popups.first().boundingBox())!)
      let left = Math.max(0, Math.min(...boxes.map((box) => box.x)) - 10)
      let top = Math.max(0, Math.min(...boxes.map((box) => box.y)) - 10)
      let right = Math.min(viewport.width, Math.max(...boxes.map((box) => box.x + box.width)) + 10)
      let bottom = Math.min(viewport.height, Math.max(...boxes.map((box) => box.y + box.height)) + 10)
      pictures[name] = await page.screenshot({ clip: { x: left, y: top, width: right - left, height: bottom - top } })
    }
    let press = (x: number, y: number) => (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    /** What opens the list: the input, or the trigger of a popup with a search. */
    let openerOf = (id: string, preview: Locator) => partOf(preview, id === 'popup' ? 'trigger' : 'input')
    let isShown = async () => (await popups.count()) > 0
    let reaches = async (open: boolean) => {
      for (let attempt = 0; attempt < 20; attempt++) {
        if ((await isShown()) === open) {
          await settle(page)
          await page.waitForTimeout(250)
          return true
        }
        await page.waitForTimeout(50)
      }
      return false
    }
    let close = async () => {
      if (await isShown()) await page.keyboard.press('Escape')
      if (!(await reaches(false))) throw new Error(`${side} ${key}: a list stays open`)
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      await page.mouse.move(2, 2)
      await settle(page)
    }
    let noteList = async (id: string, preview: Locator, as: Side | Mode = side) => {
      let part = (name: string) => popups.locator(`[data-slot="combobox-${name}"]:visible`)
      await note(`${id}, popup`, popups, as)
      await note(`${id}, list`, popups.locator(list), as)
      await note(`${id}, label`, part('label'), as)
      await note(`${id}, separator`, part('separator'), as)
      await note(`${id}, item`, popups.locator('[role="option"]:visible:not([data-highlighted])'), as)
      await note(`${id}, highlighted item`, popups.locator('[role="option"][data-highlighted]'), as)
      await note(`${id}, highlighted description`, popups.locator('[role="option"][data-highlighted] p'), as)
      await note(`${id}, search box`, popups.locator('[data-slot="input-group"]'), as)
      // Where the list is from its control, and how much it scrolls.
      let from = (await partOf(preview, 'control').boundingBox())!
      let box = (await popups.first().boundingBox())!
      let round = (value: number) => `${Math.round(value * 100) / 100}px`
      let below = box.y >= from.y + from.height
      ;(rows[`${id}, popup's place`] ??= {})[as] = {
        side: below ? 'below' : 'above',
        away: round(below ? box.y - from.y - from.height : from.y - box.y - box.height),
        'from the left edge': round(box.x - from.x),
        'from the right edge': round(from.x + from.width - box.x - box.width),
        scrolls: await popups
          .locator(list)
          .first()
          .evaluate((element) => `${element.scrollHeight - element.clientHeight}px`),
      }
    }
    let open = async (id: string, preview: Locator) => {
      await press(...(await centerOf(openerOf(id, preview))))
      if (!(await reaches(true))) throw new Error(`${side} ${key}: the list of ${id} doesn't open`)
    }

    for (let [id, states] of Object.entries(wanted)) {
      let preview = await exampleOf(page, side, id)
      await settle(page)
      await noteParts(id, 'at rest', preview)
      await shoot(`${id}, at rest`, preview)
      if (states.includes('hover') && !touch)
        for (let name of ['control', 'toggle', 'clear', 'trigger', 'remove']) {
          let part = partOf(preview, name)
          if ((await part.count()) === 0) continue
          await page.mouse.move(...(await centerOf(part)))
          await settle(page)
          await note(`${id}, ${name} under the pointer`, part)
          // What's under the pointer, also where a disabled button lets it through.
          let cursor = await part.evaluate((element) => {
            let { x, y, width, height } = element.getBoundingClientRect()
            return getComputedStyle(document.elementFromPoint(x + width / 2, y + height / 2)!).cursor
          })
          ;(rows[`${id}, over its ${name}`] ??= {})[side] = { cursor: cursor.replace('auto', 'default') }
          await page.mouse.move(2, 2)
        }
      if (states.includes('focus')) {
        await page.keyboard.press('Shift')
        await openerOf(id, preview).evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
        await settle(page)
        await noteParts(id, 'with keyboard focus', preview)
        await shoot(`${id}, keyboard focus`, preview)
        await close()
      }
      if (states.includes('open')) {
        await open(id, preview)
        await noteParts(id, 'while open', preview)
        if (id === 'lead' && !touch) {
          await page.mouse.move(...(await centerOf(partOf(preview, 'toggle'))))
          await settle(page)
          await note(`${id}, toggle while open, under the pointer`, partOf(preview, 'toggle'))
          await page.mouse.move(2, 2)
        }
        await page.keyboard.press('ArrowDown')
        await settle(page)
        await noteList(id, preview)
        await shoot(`${id}, open`, preview)
        if (states.includes('search')) {
          await page.keyboard.type('zz')
          await page.waitForTimeout(200)
          await note(`${id}, no match`, popups.locator('[data-slot="combobox-empty"]:visible'))
          await shoot(`${id}, no match`, preview)
          for (let count = 0; count < 2; count++) await page.keyboard.press('Backspace')
        }
        await close()
      }
    }

    if (theme === 'light') {
      let put = (name: string, value: string) => ((presses[`${viewport.name}: ${name}`] ??= {})[side] = value)
      let edgesOf = async (target: Locator) => {
        let box = (await target.boundingBox())!
        return [
          [Math.ceil(box.x) + 1, box.y + box.height / 2],
          [Math.floor(box.x + box.width) - 2, box.y + box.height / 2],
          [box.x + box.width / 2, Math.ceil(box.y) + 1],
          [box.x + box.width / 2, Math.floor(box.y + box.height) - 2],
        ] as [number, number][]
      }
      /** The box around the middle in which a press lands on the target. */
      let areaOf = (target: Locator) =>
        target.evaluate((element) => {
          let box = element.getBoundingClientRect()
          let hits = (x: number, y: number) => element.contains(document.elementFromPoint(x, y))
          let [width, height] = [0, 0]
          for (let x = box.left - 20; x < box.right + 20; x += 0.5) if (hits(x, box.y + box.height / 2)) width += 0.5
          for (let y = box.top - 20; y < box.bottom + 20; y += 0.5) if (hits(box.x + box.width / 2, y)) height += 0.5
          return `${width} × ${height}px`
        })
      let where = touch ? 'taps' : 'clicks'
      for (let [id, name] of [
        ['lead', 'input'],
        ['lead', 'toggle'],
        ['popup', 'trigger'],
      ] as const) {
        let preview = await exampleOf(page, side, id)
        let part = partOf(preview, name)
        put(`${id}'s ${name}, area that takes a press`, await areaOf(part))
        let opened = 0
        for (let point of await edgesOf(part)) {
          await press(...point)
          if (await reaches(true)) opened++
          await close()
        }
        put(`${where} just inside the 4 edges of ${id}'s ${name} that open the list`, String(opened))
      }
      let preview = await exampleOf(page, side, 'lead')
      let chosen = 0
      for (let edge of [0, 1, 2, 3]) {
        // Opened from the keyboard, so the list shows every option.
        await partOf(preview, 'input').fill('')
        await close()
        await open('lead', preview)
        let name = ['Remix', 'Astro'][edge % 2]!
        let option = page.locator('[role="option"]:visible', { hasText: name }).first()
        if (edge === 0) put("lead's item, area that takes a press", await areaOf(option))
        await press(...(await edgesOf(option))[edge]!)
        await reaches(false)
        if ((await partOf(preview, 'input').inputValue()) === name) chosen++
        await close()
      }
      put(`${where} just inside an item's 4 edges that choose it`, String(chosen))
      preview = await exampleOf(page, side, 'multiple')
      put("multiple's remove button, area that takes a press", await areaOf(partOf(preview, 'remove')))
      preview = await exampleOf(page, side, 'clear-button')
      put("clear-button's clear button, area that takes a press", await areaOf(partOf(preview, 'clear')))
    }
    if (side === 'after')
      for (let mode of Object.keys(modes) as Mode[]) {
        await page.emulateMedia({ colorScheme: theme as 'light' | 'dark', ...plain, ...modes[mode] })
        for (let id of ['lead', 'multiple', 'popup', 'disabled']) {
          let preview = await exampleOf(page, side, id)
          await settle(page)
          await noteParts(id, 'at rest', preview, mode)
          if (id === 'disabled') {
            await shoot(`${mode}: ${id}`, preview)
            continue
          }
          await page.keyboard.press('Shift')
          await openerOf(id, preview).evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
          await settle(page)
          await noteParts(id, 'with keyboard focus', preview, mode)
          await shoot(`${mode}: ${id}, keyboard focus`, preview)
          await close()
          await open(id, preview)
          await page.keyboard.press('ArrowDown')
          await settle(page)
          await noteList(id, preview, mode)
          await shoot(`${mode}: ${id}, open`, preview)
          await close()
        }
      }
    await context.close()
  }
  let jobs = viewports.flatMap((viewport) =>
    themes.flatMap((theme) => measured.map((side) => ({ side, viewport, theme }))),
  )
  await runAll(jobs, visit, 6)
  let order = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
  let kinds = {
    states: (name: string) => !name.includes(': ') && !/, (open|no match)$/.test(name),
    lists: (name: string) => !name.includes(': ') && /, (open|no match)$/.test(name),
    settings: (name: string) => name.includes(': '),
  }
  await Promise.all(
    order.flatMap((key) =>
      Object.entries(kinds).map(([kind, picks]) => {
        let picked = Object.entries(shots[key]!).map(([side, all]) => [
          side,
          Object.fromEntries(Object.entries(all).filter(([name]) => picks(name))),
        ])
        return drawPairs(browser, `${key} ${kind}`, Object.fromEntries(picked))
      }),
    ),
  )
  let captured = stamp(browser)
  await browser.close()

  // Type the element only passes on, since its own children set theirs.
  let unseen = (name: string, property: string) =>
    (/, (popup|list|separator|search box)$/.test(name) && ['font size', 'line height', 'text'].includes(property)) ||
    (/, (control|addon) /.test(name) && ['font size', 'line height', 'text', 'weight'].includes(property))
  /** Joins the parts, windows and themes that read the same, so each difference is one line. */
  let lines = (pick: (cells: string[]) => boolean) => {
    let places = new Map<string, { cells: string[]; where: string[] }>()
    for (let key of order)
      for (let [name, readings] of Object.entries(record[key]!)) {
        if (!measured.every((side) => readings[side])) continue
        for (let property of Object.keys(readings.after!)) {
          let cells = sides.map((side) => (readings[side] ?? readings.after)![property]!)
          if (!pick(cells) || unseen(name, property)) continue
          let id = [name, property, ...cells].join('|')
          let line = places.get(id) ?? { cells: [name, property, ...cells], where: [] }
          line.where.push(key)
          places.set(id, line)
        }
      }
    let joined = new Map<string, string[]>()
    for (let { cells, where } of places.values()) {
      let id = [...cells.slice(1), where.length === 4 ? 'all' : where.join(', ')].join('|')
      joined.set(id, [...(joined.get(id) ?? []), cells[0]!])
    }
    return [...joined].map(([id, names]) => {
      // A part's examples together, such as "toggle at rest (lead, groups)".
      let byPart = Map.groupBy(names, (name) => name.slice(name.indexOf(', ') + 2))
      let said = [...byPart].map(([part, all]) => `${part} (${all.map((name) => name.split(', ')[0]).join(', ')})`)
      return [said.join('; '), ...id.split('|')]
    })
  }
  let onlyOn = [
    ...new Set(
      order.flatMap((key) =>
        Object.entries(record[key]!)
          .filter(([, readings]) => !readings.shadcn !== !readings.after)
          .map(([name, readings]) => `${name}: only on ${readings.after ? 'RemixCN' : 'shadcn'}`),
      ),
    ),
  ]
  let head = ['Part', 'Property', 'shadcn', 'Before', 'After', 'Window and theme']
  let modeRows = themes.flatMap((theme) =>
    Object.entries(record[`desktop ${theme}`]!)
      .filter(([, readings]) => readings['more contrast'] && readings.after)
      .flatMap(([name, readings]) =>
        ['border', 'ring', 'fill', 'text', 'opacity', 'height'].map((property) => [
          name,
          theme,
          property,
          readings.after![property] ?? '',
          ...(Object.keys(modes) as Mode[]).map((mode) => readings[mode]?.[property] ?? 'not there'),
        ]),
      )
      .filter((cells) => cells[3] && new Set(cells.slice(3)).size > 1),
  )
  save('looks', "Combobox's sizes, states and presses", captured, { presses, readings: record }, [
    'The names in parentheses are the examples of the Combobox page.',
    '',
    `Pictures: ${order
      .map(
        (key) =>
          `${key} (${Object.keys(kinds)
            .map((kind) => `[${kind}](pairs/${`${key} ${kind}`.replaceAll(' ', '-')}.webp)`)
            .join(', ')})`,
      )
      .join('; ')}. Settings shows the build after only.`,
    '',
    '## What matches now and did not before',
    '',
    ...table(
      head,
      lines(([shadcn, before, after]) => shadcn === after && before !== after),
    ),
    '',
    '## What still differs',
    '',
    ...table(
      head,
      lines(([shadcn, , after]) => shadcn !== after),
    ),
    '',
    ...onlyOn.map((line) => `- ${line}`),
    '',
    '## Presses',
    '',
    ...table(
      ['What', 'shadcn', 'Before', 'After'],
      Object.entries(presses).map(([name, cells]) => [name, ...sides.map((side) => cells[side] ?? 'not there')]),
    ),
    '',
    '## The build after, by what the reader asks for',
    '',
    'On the desktop, where a setting changes something.',
    '',
    ...table(['Part', 'Theme', 'Property', 'Default', 'More contrast', 'Forced colors', 'Reduced motion'], modeRows),
  ])
}

/** Draws every state as a row, with the three sides beside each other at one scale. */
async function drawPairs(browser: Browser, key: string, sources: Partial<Record<Side, Record<string, Buffer>>>) {
  let shown = sides.filter((side) => Object.keys(sources[side] ?? {}).length > 0)
  let rows = [...new Set(shown.flatMap((side) => Object.keys(sources[side]!)))]
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, dark }) => {
      let scale = 0.75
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
      let [gap, label] = [20, 230]
      let widths = titles.map((_, column) =>
        Math.max(160, ...loaded.map(({ images }) => (images[column]?.width ?? 0) * scale)),
      )
      let heights = loaded.map(({ images }) => Math.max(40, ...images.map((image) => (image?.height ?? 0) * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#0a0a0a' : '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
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
        context.fillText(name, 4, top + Math.min(heights[index]! / 2, 40), label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          if (image) context.drawImage(image, left, top, image.width * scale, image.height * scale)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      caption: `Combobox, ${key}`,
      dark: key.includes('dark'),
      titles: shown.map((side) => titles[side]),
      rows: rows.map((name) => ({
        name,
        sources: shown.map((side) => {
          let shot = sources[side]?.[name]
          return shot ? `data:image/png;base64,${shot.toString('base64')}` : null
        }),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', `${key.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

async function moves() {
  let browser = await chromium.launch()
  let seen = new Map<Move, Partial<Record<Side, string>>>()
  let wanted = allMoves.filter(({ steps }) => steps.join(', ').includes(values.only))
  for (let move of wanted) seen.set(move, {})

  // Moves with the same example, site and input share a page, which loads anew once a move changed the value.
  let jobs = [...Map.groupBy(wanted, ({ example, touch }) => `${example} ${touch}`).values()].flatMap((moves) =>
    measured.map((side) => ({ moves, side })),
  )

  async function follow({ moves, side }: { moves: Move[]; side: Side }) {
    let context = await windowOf(browser, side, { hasTouch: moves[0]!.touch })
    let page = await openPage(context, side)
    let first: string | undefined
    for (let move of moves) {
      let preview = await exampleOf(page, side, move.example)
      let valueOf = () =>
        preview.evaluate((element, parts) => {
          let fields = [...element.querySelectorAll<HTMLInputElement>(parts.input!)].map((field) => field.value)
          return `${fields.join()} ${(element as HTMLElement).innerText}`
        }, parts)
      first ??= await valueOf()
      seen.get(move)![side] = await run(page, preview, move)
      console.log(`${side} ${move.example}: ${move.steps.join(', ')} → ${seen.get(move)![side]}`)
      await page.mouse.move(2, 2)
      for (let press = 0; press < 3 && (await page.locator(popup).count()) > 0; press++) {
        await page.keyboard.press('Escape')
        await page.waitForTimeout(300)
      }
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      await page.waitForTimeout(200)
      if ((await valueOf()) !== first) await openPage(context, side, page)
    }
    await context.close()
  }

  async function run(page: Page, preview: Locator, move: Move) {
    // A mouse button stays down for a moment, as a hand's does, so focus moves before the click.
    let press = (x: number, y: number) =>
      move.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y, { delay: 80 })
    let option = (name: string) => page.locator('[role="option"]:visible', { hasText: name }).first()
    for (let step of move.steps) {
      let [, verb, name] = /^(@|click:|tap:|type:|hover:|choose:)(.+)$/.exec(step) ?? []
      if (verb === '@') {
        await page.keyboard.press('Shift')
        await partOf(preview, name!).focus()
      } else if (verb === 'click:' || verb === 'tap:') await press(...(await centerOf(partOf(preview, name!))))
      else if (verb === 'type:') await page.keyboard.type(name!, { delay: 40 })
      else if (verb === 'choose:') await press(...(await centerOf(option(name!))))
      else if (verb === 'hover:') await page.mouse.move(...(await centerOf(option(name!))), { steps: 3 })
      else if (step === 'leave') await page.mouse.move(20, 780, { steps: 6 })
      else if (step === 'outside') {
        // An empty corner of the preview, so no link of the page around it takes the focus.
        let box = (await preview.boundingBox())!
        await press(box.x + 12, box.y + 12)
      } else await page.keyboard.press(step)
      // Base UI ignores the release of the press that opened the list for its first 200ms or so.
      await page.waitForTimeout(600)
    }
    return preview.evaluate(
      (preview, { parts, popup }) => {
        let shown = (element: Element) => element.checkVisibility()
        let active = document.activeElement!
        let list = [...document.querySelectorAll(popup)].find(shown)
        let inPopup = !!list?.contains(active)
        let name = Object.entries(parts)
          .filter(([part]) => !['control', 'addon'].includes(part))
          .find(([, selector]) => active.matches(selector))?.[0]
        let focus =
          active === document.body
            ? 'the page'
            : inPopup
              ? active.matches('input')
                ? 'the search'
                : 'the popup'
              : preview.contains(active)
                ? `the ${name === 'toggle' ? 'chevron' : (name ?? active.tagName.toLowerCase())}`
                : 'a control after it'
        let field = active.matches('input') ? (active as HTMLInputElement) : undefined
        let caret =
          field && field.value !== ''
            ? field.selectionStart === field.selectionEnd
              ? `, caret at ${field.selectionStart} of “${field.value}”`
              : `, “${field.value.slice(field.selectionStart!, field.selectionEnd!)}” selected in “${field.value}”`
            : ''
        let lit = list?.querySelector('[role="option"][data-highlighted]')
        let input = [...preview.querySelectorAll<HTMLInputElement>(parts.input!)].find(shown)
        let trigger = [...preview.querySelectorAll<HTMLElement>(parts.trigger!)].find(shown)
        let chips = [...preview.querySelectorAll<HTMLElement>(parts.chip!)].map((chip) => chip.innerText.trim())
        let value =
          preview.querySelector(parts.chip!) || input?.closest('[data-slot="combobox-chips"]')
            ? `chips ${chips.join(', ') || 'none'}`
            : `value ${(trigger ? trigger.innerText.trim() : input?.value) || 'none'}`
        return [
          list ? 'open' : 'closed',
          ...(list ? [`on ${lit?.textContent?.trim() ?? 'nothing'}`] : []),
          value,
          `focus in ${focus}${caret}`,
        ].join('; ')
      },
      { parts, popup: '[data-slot="combobox-content"]' },
    )
  }
  await runAll(jobs, follow, 6)
  let captured = stamp(browser)
  await browser.close()
  let rows = [...seen].map(([{ group, example, steps }, by]) => ({ group, example, steps: steps.join(', '), by }))
  save('moves', "Combobox's keys, clicks and taps", captured, { moves: rows }, [
    'Each row starts on a closed combobox without focus, with the value the page loaded with. `@` focuses a part from script, a step after `choose:` presses that option, `type:` types, and the rest are keys. “On” names the highlighted option.',
    ...[...Map.groupBy(rows, ({ group }) => group)].flatMap(([group, own]) => [
      '',
      `## ${group}`,
      '',
      ...table(
        ['Example', 'Steps', 'shadcn', 'Before', 'After', 'Result'],
        own.map(({ example, steps, by }) => [
          example,
          steps,
          by.shadcn!,
          by.before === by.after ? 'as after' : by.before!,
          by.after!,
          by.shadcn === by.after ? 'same' : 'differs',
        ]),
      ),
    ]),
  ])
}

const all: Record<string, () => Promise<void>> = { looks, moves }
if (!Object.hasOwn(all, values.part)) throw new Error(`No part ${values.part}`)
await all[values.part]!()
