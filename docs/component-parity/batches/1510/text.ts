// Compares Kbd and Typography with shadcn on two RemixCN builds, the one before
// #1510 and the one after it, in headless Chromium at 1280×800 with a mouse and
// 390×844 with touch, in light and dark. Kbd's reference is its Nova docs page.
// Typography's is the standalone view of each example, since its Base UI page
// redirects to Typeset, whose inline code it reads too. Every side gets the
// same fonts, words, width and surrounding text size, so only the two parts'
// own styles can differ. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1510/text.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes text.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache } from '../../style-capture.ts'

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
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
] as const
type Viewport = (typeof viewports)[number]
const order = viewports.flatMap(({ name }) => themes.map((theme) => `${name} ${theme}`))
const font = (path: string) =>
  readFileSync(new URL(`../../../../registry/presets/fonts/${path}`, import.meta.url)).toString('base64')
const fonts = {
  Measured: font('inter/inter-latin-wght-normal.woff2'),
  'Measured Mono': font('geist-mono/geist-mono-latin-wght-normal.woff2'),
}

type Reading = Record<string, string>
type PerSide<Value> = Partial<Record<Side, Value>>
/** Each part's readings: example and part, then width and theme, then side. */
const record: Record<string, Record<string, PerSide<Reading>>> = {}
const ownText: Record<string, Record<string, PerSide<Reading>>> = {}
const uses: Record<string, Record<string, PerSide<string>>> = {}
const modes: Record<string, Reading> = {}
const shots: Record<'kbd' | 'typography', Record<string, PerSide<Record<string, Buffer>>>> = { kbd: {}, typography: {} }
const builds = new Set<string>()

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
  let style = getComputedStyle(element)
  let round = (value: number) => String(Math.round(value * 100) / 100)
  let rounded = (text: string) => text.replace(/\d+\.\d{3,}/g, (value) => round(Number(value)))
  let box = element.getBoundingClientRect()
  let borders = (['Top', 'Right', 'Bottom', 'Left'] as const).map((edge) =>
    style[`border${edge}Width`] === '0px'
      ? 'none'
      : `${style[`border${edge}Width`]} ${rgb(style[`border${edge}Color`])}`,
  )
  return {
    width: `${round(box.width)}px`,
    height: `${round(box.height)}px`,
    margin: style.margin,
    padding: style.padding,
    gap: style.gap.replaceAll('normal', '0px'),
    'font size': style.fontSize,
    'line height': rounded(style.lineHeight),
    weight: style.fontWeight,
    spacing: rounded(style.letterSpacing),
    'font style': style.fontStyle,
    border: new Set(borders).size === 1 ? borders[0]! : borders.join(' / '),
    corners: style.borderRadius,
    fill: rgb(style.backgroundColor),
    text: rgb(style.color),
    align: style.textAlign.replace(/^(start|-webkit-auto)$/, style.direction === 'rtl' ? 'right' : 'left'),
    underline:
      style.textDecorationLine === 'none' ? 'none' : `${style.textDecorationLine}, ${style.textUnderlineOffset}`,
    'takes presses': style.pointerEvents === 'none' ? 'no' : 'yes',
  }
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await frame()
    let running = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    for (let animation of running) animation.finish()
    await frame()
  })
const center = (locator: Locator) =>
  locator.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))

const cache = createFileCache()

async function open(browser: Browser, side: Side, path: string, viewport: Viewport, scale = 2) {
  // One origin serves each build's files, so the cache may keep shadcn's alone.
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: 'light',
    hasTouch: viewport.name === 'phone',
    bypassCSP: true,
  })
  if (side === 'shadcn') await context.route('**/*', cache)
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 90_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  let faces = Object.entries(fonts).map(
    ([family, data]) =>
      `@font-face { font-family: '${family}'; src: url(data:font/woff2;base64,${data}); font-weight: 100 900 }`,
  )
  await page.addStyleTag({
    content: `${faces.join('\n')}
      [data-measured], [data-measured] *, [data-slot="tooltip-content"], [data-slot="tooltip-content"] * { font-family: Measured, sans-serif !important }
      [data-measured] code, [data-measured] [data-slot="kbd-group"], [data-measured] [data-slot="kbd-group"] > span { font-family: 'Measured Mono', monospace !important }`,
  })
  // Room around a standalone view, so a picture keeps its edge.
  if (path.startsWith('/view/')) await page.addStyleTag({ content: 'body { padding: 24px !important }' })
  if (side !== 'shadcn')
    await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'), null, { timeout: 60_000 })
  await page.waitForTimeout(1500)
  await page.evaluate(() =>
    Promise.all(['500 12px Measured', "600 14px 'Measured Mono'"].map((one) => document.fonts.load(one))),
  )
  return { page, close: () => context.close() }
}

/** A picture of some parts alone: what stands around them stays out of it. */
async function picture(page: Page, locators: Locator[], room = 8) {
  await Promise.all(locators.map((locator) => locator.evaluate((element) => element.setAttribute('data-shown', ''))))
  let alone = await page.addStyleTag({
    content: `body *:not([data-shown], [data-shown] *) { visibility: hidden !important } [data-shown] { visibility: visible !important }`,
  })
  await settle(page)
  let boxes = (await Promise.all(locators.map((locator) => locator.boundingBox()))).filter((box) => box !== null)
  let [left, top] = [Math.min(...boxes.map((box) => box.x)), Math.min(...boxes.map((box) => box.y))]
  let right = Math.max(...boxes.map((box) => box.x + box.width))
  let bottom = Math.max(...boxes.map((box) => box.y + box.height))
  let image = await page.screenshot({
    clip: {
      x: Math.max(0, left - room),
      y: Math.max(0, top - room),
      width: right - left + room * 2,
      height: bottom - top + room * 2,
    },
  })
  await alone.evaluate((element) => (element as Element).remove())
  await Promise.all(locators.map((locator) => locator.evaluate((element) => element.removeAttribute('data-shown'))))
  await settle(page)
  return image
}

function keep(store: typeof record, part: string, key: string, side: Side, reading: Reading) {
  ;((store[part] ??= {})[key] ??= {})[side] = reading
}

const kbdExamples = specs
  .find(({ name }) => name === 'kbd')!
  .examples.filter(({ shadcn, remixcn }) => shadcn && remixcn)

/** Every key and group of Kbd's examples, a tooltip open, and a press on a key in a field and in a button. */
async function readKbd(browser: Browser, side: Side, viewport: Viewport) {
  let phone = viewport.name === 'phone'
  let path = side === 'shadcn' ? '/docs/components/base/kbd' : '/docs/components/kbd/'
  let { page, close } = await open(browser, side, path, viewport)
  let preview = (id: string) => page.locator(`[data-measured-${id}]`)
  try {
    for (let { id, shadcn, remixcn } of kbdExamples) {
      let found = await locatePreview(page, side === 'shadcn' ? shadcn! : remixcn!, `data-measured-${id}`, '*')
      if (found !== 'found') throw new Error(`${side}: ${id} is ${found}`)
      await preview(id).evaluate((element) => element.setAttribute('data-measured', ''))
    }
    for (let theme of themes) {
      await page.emulateMedia({ colorScheme: theme })
      let key = `${viewport.name} ${theme}`
      let pictures: Record<string, Buffer> = ((shots.kbd[key] ??= {})[side] = {})
      // First as each docs page sets its text, then with the same text around the examples on every page.
      for (let store of [ownText, record]) {
        if (store === record)
          await page.evaluate(() => {
            for (let element of document.querySelectorAll<HTMLElement>('[data-measured]'))
              element.style.cssText += '; font-size: 16px; line-height: 24px'
          })
        else
          await page.evaluate(() => {
            for (let element of document.querySelectorAll<HTMLElement>('[data-measured]'))
              for (let property of ['font-size', 'line-height']) element.style.removeProperty(property)
          })
        await settle(page)
        for (let { id, title } of kbdExamples) {
          for (let slot of ['kbd-group', 'kbd']) {
            let parts = preview(id).locator(`[data-slot="${slot}"]`).filter({ visible: true })
            for (let index = 0; index < (await parts.count()); index++)
              keep(store, `${title}, ${slot} ${index + 1}`, key, side, await parts.nth(index).evaluate(read))
          }
        }
      }
      for (let { id, title } of kbdExamples) {
        if (id === 'tooltip') continue
        let parts = preview(id).locator(
          id === 'input-group' ? '[data-slot="input-group"]' : id === 'button' ? 'button' : '[data-slot^="kbd"]',
        )
        await center(parts.first())
        await page.mouse.move(2, 2)
        await settle(page)
        pictures[title] = await picture(page, await parts.all())
      }
      let field = preview('input-group').locator('input')
      let keyIn = async (id: string) => {
        let one = preview(id).locator('[data-slot="kbd"]').last()
        await center(one)
        let box = (await one.boundingBox())!
        return [box.x + box.width / 2, box.y + box.height / 2] as const
      }
      let press = async ([x, y]: readonly [number, number]) =>
        phone ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)
      await press(await keyIn('input-group'))
      let used = ((uses['A press on the K key'] ??= {})[key] ??= {})
      used[side] = (await field.evaluate((element) => element === document.activeElement))
        ? 'focuses the field'
        : 'does nothing'
      await field.focus()
      await page.keyboard.type('a')
      await settle(page)
      pictures['Input Group, focused'] = await picture(page, [
        preview('input-group').locator('[data-slot="input-group"]'),
      ])
      await page.keyboard.press('Backspace')
      await field.evaluate((element) => (element as HTMLElement).blur())

      let button = preview('button').locator('button')
      await button.evaluate((element) => {
        element.dataset.clicks = '0'
        element.onclick = () => (element.dataset.clicks = String(Number(element.dataset.clicks) + 1))
      })
      await press(await keyIn('button'))
      for (let one of ['Enter', 'Space']) {
        await button.focus()
        await page.keyboard.press(one)
      }
      let clicks = (await button.getAttribute('data-clicks'))!
      ;((uses["Clicks of Button's button from a press on its key, Enter and Space"] ??= {})[key] ??= {})[side] = clicks
      await button.evaluate((element) => (element as HTMLElement).blur())

      let print = preview('tooltip').getByRole('button', { name: 'Print' })
      await center(print)
      await page.keyboard.press('Shift')
      await print.focus()
      let tip = page.locator('[data-slot="tooltip-content"]').filter({ visible: true, hasText: 'Print Document' })
      await tip.waitFor()
      await settle(page)
      for (let slot of ['kbd-group', 'kbd'])
        keep(
          record,
          `Tooltip, open, ${slot} 1`,
          key,
          side,
          await tip.locator(`[data-slot="${slot}"]`).first().evaluate(read),
        )
      pictures['Tooltip, open'] = await picture(page, [tip, print])
      await page.keyboard.press('Escape')
      await print.evaluate((element) => (element as HTMLElement).blur())
      await settle(page)
    }
    if (side === 'after' && !phone) {
      let one = preview('input-group').locator('[data-slot="kbd"]').last()
      await readModes(page, "Input Group's K key", one)
    }
  } finally {
    await close()
  }
}

/** What only some readers ask for. */
async function readModes(page: Page, name: string, part: Locator) {
  for (let theme of themes) {
    for (let [mode, media] of Object.entries({
      'more contrast': { contrast: 'more' },
      'forced colors': { forcedColors: 'active' },
      'reduced motion': { reducedMotion: 'reduce' },
    } as const)) {
      await page.emulateMedia({
        colorScheme: theme,
        contrast: 'no-preference',
        forcedColors: 'none',
        reducedMotion: 'no-preference',
        ...media,
      })
      await settle(page)
      let { corners, border, fill, text } = await part.evaluate(read)
      modes[`${name}, ${mode}, ${theme}`] = { corners: corners!, border: border!, fill: fill!, text: text! }
    }
  }
}

/** Each standalone view of shadcn's, with the element of RemixCN's page that shows it. The demo is a whole article. */
const views: Record<string, { title: string; example: string; element: string }> = {
  demo: { title: 'Demo', example: 'TypographyDemo', element: '' },
  h1: { title: 'h1', example: 'TypographyHeadings', element: 'h1' },
  h2: { title: 'h2', example: 'TypographyHeadings', element: 'h2' },
  h3: { title: 'h3', example: 'TypographyHeadings', element: 'h3' },
  h4: { title: 'h4', example: 'TypographyHeadings', element: 'h4' },
  p: { title: 'p', example: 'TypographyDemo', element: 'p:last-child' },
  blockquote: { title: 'blockquote', example: 'TypographyDemo', element: 'blockquote' },
  list: { title: 'list', example: 'TypographyDemo', element: 'ul' },
  table: { title: 'table', example: 'TypographyTable', element: 'table' },
  'inline-code': { title: 'Inline code', example: 'TypographyText', element: 'code' },
  lead: { title: 'Lead', example: 'TypographyText', element: '[data-variant="lead"]' },
  large: { title: 'Large', example: 'TypographyText', element: '[data-variant="large"]' },
  small: { title: 'Small', example: 'TypographyText', element: 'small' },
  muted: { title: 'Muted', example: 'TypographyText', element: '[data-variant="muted"]' },
}
const viewSelector: Record<string, string> = { 'inline-code': 'code', small: 'small', table: 'table', list: 'ul' }
const wordless = new Set(['demo', 'list', 'table'])
const demoParts = 'h1, h2, h3, p, a, blockquote, ul, li, table, tr, th, td'
/** The width of a view's text: RemixCN's article on a wide window, and shadcn's preview on a phone. */
const columns = { desktop: 590, phone: 260 }

/** shadcn's view of one example, as the demo's article or the one element it shows. */
async function findView(page: Page, side: Side, view: string) {
  let { example, element } = views[view]!
  if (side !== 'shadcn') {
    let scope = page.locator(`[data-docs-example="${example}"] [data-docs-preview] [data-slot="typography"]`)
    return element ? scope.locator(element).first() : scope
  }
  if (view === 'demo') return page.locator('div:has(> h1):has(> blockquote)').first()
  let tag = viewSelector[view] ?? (views[view]!.element.startsWith('h') || view === 'blockquote' ? view : undefined)
  return page
    .locator(tag ?? (view === 'large' ? 'div.text-lg.font-semibold' : 'p'))
    .filter({ visible: true })
    .first()
}

async function readTypography(browser: Browser, side: Side, viewport: Viewport) {
  let shared = side === 'shadcn' ? null : await open(browser, side, '/docs/components/typography/', viewport)
  try {
    for (let [view, { title }] of Object.entries(views)) {
      let { page, close } = shared ?? (await open(browser, side, `/view/new-york-v4/typography-${view}`, viewport))
      let part = await findView(page, side, view)
      await part.waitFor()
      let words = wordless.has(view) ? undefined : await sharedWords(view, side, part)
      await part.evaluate(
        (element, { words, width, view }) => {
          let html = element as HTMLElement
          html.setAttribute('data-measured', '')
          if (words !== undefined && html.textContent !== words) html.textContent = words
          let block = view === 'inline-code' || view === 'small' ? null : view === 'table' ? html.parentElement! : html
          if (view === 'inline-code') html.style.whiteSpace = 'nowrap'
          if (block) block.style.cssText += `; width: ${width}px; max-width: none; box-sizing: border-box`
        },
        { words, width: columns[viewport.name], view },
      )
      for (let theme of themes) {
        await page.emulateMedia({ colorScheme: theme })
        await page.mouse.move(2, 2)
        let key = `${viewport.name} ${theme}`
        let pictures = ((shots.typography[key] ??= {})[side] ??= {})
        await settle(page)
        let parts = view === 'demo' ? part.locator(demoParts) : part
        let seen: Record<string, number> = {}
        for (let index = 0; index < (await parts.count()); index++) {
          let one = parts.nth(index)
          let tag = await one.evaluate((element) => element.localName)
          seen[tag] = (seen[tag] ?? 0) + 1
          keep(record, view === 'demo' ? `Demo, ${tag} ${seen[tag]}` : title, key, side, await one.evaluate(read))
        }
        await part.evaluate((element) => element.scrollIntoView({ block: 'start', behavior: 'instant' }))
        if (view !== 'demo') await center(part)
        if (view !== 'demo') pictures[title] = await picture(page, [part])
        else {
          // The whole article is taller than the window, so the page shows it alone.
          await page.setViewportSize({ width: viewport.width, height: 2600 })
          await center(part)
          await settle(page)
          pictures[title] = await picture(page, [part])
          await page.setViewportSize({ width: viewport.width, height: viewport.height })
        }
      }
      if (side === 'after' && viewport.name === 'desktop' && view === 'inline-code')
        await readModes(page, 'Inline code', part)
      if (!shared) await close()
    }
  } finally {
    await shared?.close()
  }
}

/** shadcn's own words for a view, so RemixCN's element wraps the same text. */
const words = new Map<string, Promise<string>>()
let tell = new Map<string, (text: string) => void>()
for (let view of Object.keys(views)) words.set(view, new Promise((done) => tell.set(view, done)))
async function sharedWords(view: string, side: Side, part: Locator) {
  if (side === 'shadcn') tell.get(view)!((await part.textContent())!.trim())
  return words.get(view)!
}

/** Typeset's inline code, the page shadcn's Typography now leads to. */
const typeset: Record<string, Reading> = {}
async function readTypeset(browser: Browser) {
  let { page, close } = await open(browser, 'shadcn', '/docs/typeset', viewports[0])
  try {
    for (let theme of themes) {
      await page.emulateMedia({ colorScheme: theme })
      await settle(page)
      let code = page.locator('p code').filter({ visible: true }).first()
      typeset[theme] = await code.evaluate(read)
    }
  } finally {
    await close()
  }
}

/** Keys and inline code in other components' examples, first as shadcn's page has them, then as RemixCN's does. */
const addon = '[data-slot="input-group-addon"]'
const others: Record<string, { path: string; selector: string; ours?: string; opens?: string }> = {
  'Input Group, a key': { path: 'input-group', selector: `${addon} > [data-slot="kbd"]` },
  'Input Group, a key in a group': {
    path: 'input-group',
    selector: `${addon} > [data-slot="kbd-group"] [data-slot="kbd"]`,
  },
  'Empty, the / key': { path: 'empty', selector: `${addon} > [data-slot="kbd"]` },
  'Command, a key': {
    path: 'command',
    selector: '.preview [data-slot="kbd"]',
    ours: '[data-docs-preview] [data-slot="kbd"]',
  },
  'Tooltip, the S key': {
    path: 'tooltip',
    selector: '[data-slot="tooltip-content"] [data-slot="kbd"]',
    opens: 'keyboard',
  },
  'Code Block, inline code in text': {
    path: 'code-block',
    selector: '.preview p > code',
    ours: '[data-docs-preview] p > code',
  },
}
const elsewhere: Record<string, PerSide<string>> = {}
async function readOthers(browser: Browser, side: Side) {
  for (let [name, { path, selector, ours, opens }] of Object.entries(others)) {
    let url = side === 'shadcn' ? `/docs/components/base/${path}` : `/docs/components/${path}/`
    let { page, close } = await open(browser, side, url, viewports[0])
    try {
      if (opens) {
        let example = specs.find((one) => one.name === path)!.examples.find((one) => one.id === opens)!
        await locatePreview(page, side === 'shadcn' ? example.shadcn! : example.remixcn!, 'data-measured', '*')
        let trigger = page.locator('[data-measured] button')
        await center(trigger)
        await trigger.hover()
        await page.locator(selector).filter({ visible: true }).waitFor()
        await settle(page)
      }
      let part = page
        .locator(side === 'shadcn' ? selector : (ours ?? selector))
        .filter({ visible: true })
        .first()
      if (!(await part.count())) {
        ;(elsewhere[name] ??= {})[side] = 'not there'
        continue
      }
      let { corners, fill } = await part.evaluate(read)
      ;(elsewhere[name] ??= {})[side] = `${corners} on ${fill}`
    } finally {
      await close()
    }
  }
}

/** The K key and the inline code at eight times their size, since a corner's pixel or two hardly shows otherwise. */
const closeUps: Record<string, PerSide<Record<string, Buffer>>> = {}
async function readCloseUps(browser: Browser, side: Side) {
  let example = kbdExamples.find(({ id }) => id === 'input-group')!
  let paths =
    side === 'shadcn'
      ? ['/docs/components/base/kbd', '/view/new-york-v4/typography-inline-code']
      : ['/docs/components/kbd/', '/docs/components/typography/']
  let [keys, text] = await Promise.all(paths.map((path) => open(browser, side, path, viewports[0], 8)))
  try {
    await locatePreview(keys!.page, side === 'shadcn' ? example.shadcn! : example.remixcn!, 'data-measured', '*')
    let key = keys!.page.locator('[data-measured] [data-slot="kbd"]').last()
    let code = await findView(text!.page, side, 'inline-code')
    await code.evaluate((element) => {
      element.setAttribute('data-measured', '')
      element.textContent = 'code'
    })
    for (let theme of themes) {
      let pictures: Record<string, Buffer> = ((closeUps[theme] ??= {})[side] = {})
      for (let [name, page, part] of [
        ['Key in an Input Group', keys!.page, key],
        ['Inline code', text!.page, code],
      ] as const) {
        await page.emulateMedia({ colorScheme: theme })
        await center(part)
        // The browser paints a box on whole pixels, so each one starts on one.
        await part.evaluate((element) => {
          let { style } = element as HTMLElement
          style.cssText += '; position: relative; left: 0px; top: 0px'
          let { x, y } = element.getBoundingClientRect()
          style.left = `${Math.ceil(x) - x}px`
          style.top = `${Math.ceil(y) - y}px`
        })
        await settle(page)
        pictures[name] = await picture(page, [part], 2)
      }
    }
  } finally {
    await keys!.close()
    await text!.close()
  }
}

/** Draws every example as a row, with the three sides beside each other at one scale. */
async function writePicture(
  browser: Browser,
  sources: PerSide<Record<string, Buffer>>,
  only: string[],
  { file, caption, scale }: { file: string; caption: string; scale: number },
) {
  let page = await browser.newPage()
  let data = await page.evaluate(
    async ({ caption, titles, rows, scale, dark }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, sources }) => ({ name, images: await Promise.all(sources.map(load)) })),
      )
      let [gap, label] = [24, 150]
      let widths = titles.map((_, column) => Math.max(...loaded.map(({ images }) => images[column]!.width * scale)))
      let heights = loaded.map(({ images }) => Math.max(...images.map((image) => image.height * scale)))
      let canvas = document.createElement('canvas')
      canvas.width = label + widths.reduce((sum, width) => sum + width + gap, 0)
      canvas.height = 56 + heights.reduce((sum, height) => sum + height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#0a0a0a' : '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
      context.font = '600 16px sans-serif'
      context.fillText(caption, 4, 20)
      let left = label
      for (let [column, title] of titles.entries()) {
        context.fillText(title, left, 46)
        left += widths[column]! + gap
      }
      let top = 56
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(name, 4, top + 24, label - 8)
        left = label
        for (let [column, image] of images.entries()) {
          context.drawImage(image, left, top, image.width * scale, image.height * scale)
          left += widths[column]! + gap
        }
        top += heights[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    {
      caption,
      dark: caption.endsWith('dark'),
      scale,
      titles: ['shadcn', 'RemixCN before', 'RemixCN after'],
      rows: only.map((name) => ({
        name,
        sources: sides.map((side) => `data:image/png;base64,${sources[side]![name]!.toString('base64')}`),
      })),
    },
  )
  await page.close()
  writeFileSync(join(out, 'pairs', `${file}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

const browser = await chromium.launch()
await Promise.all([
  ...sides.flatMap((side) =>
    viewports.flatMap((viewport) => [readKbd(browser, side, viewport), readTypography(browser, side, viewport)]),
  ),
  ...sides.map((side) => readOthers(browser, side)),
  ...sides.map((side) => readCloseUps(browser, side)),
  readTypeset(browser),
])
await Promise.all([
  ...order.flatMap((key) => {
    let name = key.replace(' ', '-')
    let examples = Object.keys(shots.typography[key]!.shadcn!).filter((title) => title !== 'Demo')
    let phone = key.startsWith('phone')
    return [
      writePicture(browser, shots.kbd[key]!, Object.keys(shots.kbd[key]!.shadcn!), {
        file: `kbd-${name}`,
        caption: `Kbd, ${key}`,
        scale: 1,
      }),
      writePicture(browser, shots.typography[key]!, examples, {
        file: `typography-${name}`,
        caption: `Typography, ${key}`,
        scale: phone ? 0.75 : 0.5,
      }),
      writePicture(browser, shots.typography[key]!, ['Demo'], {
        file: `typography-demo-${name}`,
        caption: `Typography's demo, ${key}`,
        scale: 0.5,
      }),
    ]
  }),
  ...themes.map((theme) =>
    writePicture(browser, closeUps[theme]!, Object.keys(closeUps[theme]!.shadcn!), {
      file: `corners-${theme}`,
      caption: `Corners at eight times their size, ${theme}`,
      scale: 1,
    }),
  ),
])
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
const lines = (store: typeof record) =>
  Object.entries(store)
    .map(([part, readings]) => `${JSON.stringify(part)}: ${JSON.stringify(readings)}`)
    .join(',\n')
writeFileSync(
  join(out, 'text.json'),
  `{"captured": ${JSON.stringify(captured)}, "builds": ${JSON.stringify(refs)},
"typeset": ${JSON.stringify(typeset)},
"uses": ${JSON.stringify(uses)},
"modes": ${JSON.stringify(modes)},
"elsewhere": ${JSON.stringify(elsewhere)},
"with each page's own text around Kbd": {\n${lines(ownText)}\n},
"readings": {\n${lines(record)}\n}}\n`,
)

/** Joins the parts, widths and themes that read the same, so each difference is one line. `text.json` names them all. */
function table(store: typeof record, wanted: (cells: string[], property: string) => boolean) {
  let joined = new Map<string, Map<string, string[]>>()
  for (let [part, readings] of Object.entries(store))
    for (let key of order)
      for (let property of Object.keys(readings[key]?.after ?? readings[key]?.shadcn ?? {})) {
        let cells = sides.map((side) => readings[key]?.[side]?.[property] ?? 'not there')
        if (!wanted(cells, property)) continue
        let places = joined.get(`${property} | ${cells.join(' | ')}`) ?? new Map<string, string[]>()
        places.set(part, [...(places.get(part) ?? []), key])
        joined.set(`${property} | ${cells.join(' | ')}`, places)
      }
  let rows = [...joined].map(([cells, places]) => {
    let names = [...places.keys()]
    let where = [...new Set([...places.values()].flat())]
    let shown = names.length > 5 ? `${names.slice(0, 4).join('; ')}; and ${names.length - 4} more` : names.join('; ')
    return `| ${shown} | ${cells} | ${where.length === 4 ? 'all' : where.join(', ')} |`
  })
  if (!rows.length) return ['None.']
  return [
    '| Parts | Property | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- | --- |',
    ...rows,
  ]
}
const near = (one: string, other: string) => {
  let [left, right] = [parseFloat(one), parseFloat(other)]
  return one === other || (/^[\d.]+px$/.test(one) && /^[\d.]+px$/.test(other) && Math.abs(left - right) < 0.5)
}
const count = (store: typeof record, equal: boolean) =>
  Object.values(store)
    .flatMap((readings) => Object.values(readings))
    .flatMap(({ shadcn = {}, after = {} }) => Object.keys(after).map((name) => near(shadcn[name] ?? '', after[name]!)))
    .filter((same) => same === equal).length

writeFileSync(
  join(out, 'summary.md'),
  [
    '# Kbd and Typography beside shadcn, before and after #1510',
    '',
    `Captured ${captured}. shadcn: ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    `Every side has the same Inter and Geist Mono, 16px text on a 24px line around Kbd's examples, and the same words and width for Typography, ${columns.desktop}px on a wide window and ${columns.phone}px on the phone. ${count(record, true)} values are the same as shadcn's after the change and ${count(record, false)} differ. \`text.json\` has every value.`,
    '',
    '## Changed, and the same as shadcn now',
    '',
    ...table(record, ([shadcn, before, after]) => near(shadcn!, after!) && !near(before!, after!)),
    '',
    '## Changed otherwise',
    '',
    ...table(record, ([shadcn, before, after]) => !near(shadcn!, after!) && !near(before!, after!)),
    '',
    '## Still different from shadcn',
    '',
    ...table(record, ([shadcn, , after]) => !near(shadcn!, after!)),
    '',
    "## Kbd with each docs page's own text around it",
    '',
    'A group sets no text size on either site, so it takes the page’s. These are the heights and sizes that differ only for that.',
    '',
    ...table(
      ownText,
      ([shadcn, , after], property) =>
        ['height', 'font size', 'line height'].includes(property) && !near(shadcn!, after!),
    ),
    '',
    '## What a press on a key does',
    '',
    'With the mouse on the wide window and by touch on the phone, in the middle of the key.',
    '',
    '| What | shadcn | Before | After | Width and theme |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(uses).flatMap(([what, places]) => {
      let joined = new Map<string, string[]>()
      for (let key of order) {
        let cells = sides.map((side) => places[key]?.[side] ?? 'not there').join(' | ')
        joined.set(cells, [...(joined.get(cells) ?? []), key])
      }
      return [...joined].map(
        ([cells, where]) => `| ${what} | ${cells} | ${where.length === 4 ? 'all' : where.join(', ')} |`,
      )
    }),
    '',
    "## Keys in other components' examples",
    '',
    'Corners and fill at 1280×800, light.',
    '',
    '| Part | shadcn | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(elsewhere).map(
      ([name, cells]) => `| ${name} | ${sides.map((side) => cells[side]).join(' | ')} |`,
    ),
    '',
    "## Typeset's inline code",
    '',
    'The page shadcn’s Typography leads to, as it is, with its own text.',
    '',
    '| Theme | Font size | Line height | Weight | Padding | Corners | Fill | Text |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...Object.entries(typeset).map(
      ([theme, one]) =>
        `| ${[theme, one['font size'], one['line height'], one.weight, one.padding, one.corners, one.fill, one.text].join(' | ')} |`,
    ),
    '',
    '## For readers who ask for it, after',
    '',
    '| Part and mode | Corners | Border | Fill | Text |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(modes).map(([name, reading]) => `| ${name} | ${Object.values(reading).join(' | ')} |`),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
