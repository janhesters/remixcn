// Compares Bubble in shadcn's Nova style with two RemixCN builds, the one
// before #1511 and the one after it, in headless Chromium. shadcn's docs page
// draws Bubble in Rhea, so the reference is shadcn's own example page with the
// default preset, which draws the same parts in Nova. The capture copies each
// page's rendered parts into one column of the same width, font and words, so
// only their style can differ. It reads and pictures them at rest, under the
// pointer and with keyboard focus, counts the pixels that take a press, and
// presses their middle and edges with the mouse or, on the phone, by touch. It
// also opens the docs pages' tooltip, popover and Show more, and reads the
// reaction rows of every component page that shows one. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1511/bubble.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes bubble.json, summary.md and pairs/ into the folder --out names.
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
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/bubble-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2

interface Reading {
  size: string
  padding: string
  border: string
  radius: string
  text: string
  color: string
  fill: string
  ring: string
  outline: string
  cursor: string
  /** The pixels of the page that a press on this part takes. */
  press: string
  /** Where the part starts, from the bubble's own corner. */
  place: string
}
const properties = [
  'size',
  'place',
  'padding',
  'border',
  'radius',
  'text',
  'color',
  'fill',
  'ring',
  'outline',
  'cursor',
  'press',
] as const satisfies readonly (keyof Reading)[]

/** Runs in the page: builds the column from copies of the page's own parts. */
function buildPanel(width: number) {
  let slot = (name: string) => `[data-slot="${name}"]`
  let find = (selector: string) => {
    let element = document.querySelector<HTMLElement>(selector)
    if (!element) throw new Error(`The page shows no ${selector}`)
    return element
  }
  let shell = (element: Element, tag = element.tagName) => {
    let copy = document.createElement(tag)
    for (let { name, value } of element.attributes)
      if (/^(class|data-slot|data-variant|data-size|data-align|data-side)$/.test(name)) copy.setAttribute(name, value)
    return copy
  }
  let bubble = (variant: string, align = 'start') => {
    let copy = shell(find(`${slot('bubble')}[data-variant="${variant}"]`))
    copy.setAttribute('data-align', align)
    return copy
  }
  let content = (variant: string, text: string, tag = 'div') => {
    let copy = shell(find(`${slot('bubble')}[data-variant="${variant}"] > ${slot('bubble-content')}`), tag)
    copy.textContent = text
    if (tag === 'a') copy.setAttribute('href', '#bubble-panel')
    if (tag === 'button') copy.setAttribute('type', 'button')
    return copy
  }
  let reactions = (side: string, align: string, ...emoji: string[]) => {
    let row = `${slot('bubble-reactions')}[data-side="${side}"][data-align="${align}"]`
    // RemixCN's one rule reads the attributes, and shadcn's class names each place, so its own example is copied.
    let copy = shell(document.querySelector(row) ?? find(slot('bubble-reactions')))
    copy.setAttribute('data-side', side)
    copy.setAttribute('data-align', align)
    for (let text of emoji) copy.append(Object.assign(document.createElement('span'), { textContent: text }))
    return copy
  }

  let panel = document.createElement('div')
  panel.id = 'bubble-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px 28px;display:flex;flex-direction:column;gap:24px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  let add = (name: string, root: HTMLElement, part: HTMLElement) => {
    part.setAttribute('data-part', name)
    panel.append(root)
  }

  for (let variant of ['default', 'secondary', 'muted', 'tinted', 'outline', 'ghost', 'destructive']) {
    let root = bubble(variant)
    let part = content(variant, 'Shall I merge the fix now?')
    root.append(part)
    add(`${variant} bubble`, root, part)
  }
  let long = bubble('muted', 'end')
  let words = content('muted', 'The export finished. Every invoice from March is in the archive, and the totals match.')
  long.append(words)
  add('long bubble at the end', long, words)
  for (let [side, align, ...emoji] of [
    ['bottom', 'end', '👍'],
    ['bottom', 'start', '👍', '🔥', '👀', '+2'],
    ['top', 'start', '🎉', '👏'],
    ['top', 'end', '👍'],
  ] as const) {
    let root = bubble('secondary')
    // Room above, so no row covers the one before it.
    root.style.marginTop = '20px'
    let part = reactions(side, align, ...emoji)
    root.append(content('secondary', 'Tests passed on the first try.'), part)
    add(`reactions, ${side} ${align}`, root, part)
  }
  let root = bubble('secondary')
  let row = reactions('bottom', 'end')
  // shadcn's button names its variant only in its class, so its confetti button, a ghost icon-xs, is the one.
  let press = shell(
    [...document.querySelectorAll(`${slot('bubble-reactions')} button`)].find(
      (button) => button.matches('[data-variant="ghost"][data-size="icon-xs"]') || button.textContent?.trim() === '🎉',
    ) ?? find('the ghost icon button'),
  )
  press.setAttribute('type', 'button')
  press.setAttribute('aria-label', 'Party popper')
  press.textContent = '🎉'
  press.dataset.part = 'reaction button'
  row.append(press)
  root.append(content('secondary', 'Tests passed on the first try.'), row)
  add('reactions with a button', root, row)
  for (let [variant, tag] of [
    ['secondary', 'button'],
    ['tinted', 'button'],
    ['ghost', 'button'],
    ['default', 'a'],
  ] as const) {
    let root = bubble(variant)
    let part = content(variant, 'I forgot my password', tag)
    root.append(part)
    add(`${variant} ${tag === 'a' ? 'link' : 'button'}`, root, part)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a width compares the style and not the font (row 9).
  sheet.textContent = '#bubble-panel, #bubble-panel * { font-family: sans-serif !important }'
  document.head.append(sheet)
  document.body.append(panel)
  let log: string[] = []
  Object.assign(window, { pressed: log })
  panel.addEventListener('click', (event) => {
    event.preventDefault()
    let part = (event.target as Element).closest('button, a')
    log.push(part?.getAttribute('data-part') ?? 'nothing')
  })
}

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function readPart(name: string): Reading {
  let element = document.querySelector<HTMLElement>(`#bubble-panel [data-part="${name}"]`)!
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
  let owner = element.closest('[data-slot="bubble"]')!.getBoundingClientRect()
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  let ring = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
    .join(' and ')
  let taken = 0
  let pressable = element.matches('button, a')
  if (pressable)
    for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
      for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
        if (element.contains(document.elementFromPoint(x + 0.5, y + 0.5))) taken++
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  let cursor = getComputedStyle(hit!).cursor
  return {
    size: `${round(box.width)} × ${round(box.height)}`,
    place: `${round(box.x - owner.x)}, ${round(box.y - owner.y)}`,
    padding: style.padding,
    border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    radius: Number.parseFloat(style.borderRadius) > 1000 ? 'full' : style.borderRadius,
    text: `${style.fontSize} / ${style.lineHeight}`,
    color: rgb(style.color),
    fill: rgb(style.backgroundColor),
    ring: ring || 'none',
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    // auto over text is the browser's text cursor on plain text and its arrow on a button.
    cursor: pressable ? cursor.replace('auto', 'default') : cursor,
    press: pressable ? `${taken} px²` : 'none',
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

const pressables = ['reaction button', 'secondary button', 'tinted button', 'ghost button', 'default link']
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
type Row = Partial<Record<Side, Reading>>
const readings: Record<string, Record<string, Row>> = {}
const presses: Record<string, Partial<Record<Side, string>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const forced: Record<string, Partial<Record<Side, Record<string, string>>>> = {}
const builds = new Set<string>()

function newContext(browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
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
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/bubble/')
    if (side === 'shadcn') {
      await page.locator('body.style-nova [data-slot="bubble-reactions"] button').first().waitFor()
    } else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    // The column is taller than the window, so the window grows for it. Its width, which layouts read, stays.
    await page.setViewportSize({ width: viewport.width, height: 1600 })
    await page.evaluate(buildPanel, Math.min(416, viewport.width))
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let note = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, name)
    }
    let panel = page.locator('#bubble-panel')
    let picture = async (state: string) => {
      ;(shots[`${state} ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })
    }
    let names = await panel
      .locator('[data-part]')
      .evaluateAll((parts) => parts.map((part) => part.getAttribute('data-part')!))
    for (let name of names) await note(name, 'rest')
    await picture('rest')

    let states: Buffer[] = []
    for (let name of pressables) {
      let part = panel.locator(`[data-part="${name}"]`)
      let box = (await part.boundingBox())!
      let clip = { x: Math.max(0, box.x - 12), y: box.y - 12, width: 200, height: box.height + 24 }
      // A phone has no pointer to rest on a part, so only the desktop reads the hover.
      if (!viewport.touch) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await note(name, 'hover')
        states.push(await page.screenshot({ clip }))
        await page.mouse.move(viewport.width - 1, 1599)
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
      await note(name, 'focus')
      states.push(await page.screenshot({ clip }))

      // The middle, and one pixel inside each edge, where the corners don't cut the part.
      let points = [
        [0.5, 0.5],
        [1 / box.width, 0.5],
        [1 - 1 / box.width, 0.5],
        [0.5, 1 / box.height],
        [0.5, 1 - 1 / box.height],
      ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
      await page.evaluate(() => void ((window as unknown as { pressed: string[] }).pressed.length = 0))
      for (let [x, y] of points) await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      let pointed = await page.evaluate(() => (window as unknown as { pressed: string[] }).pressed.splice(0))
      await part.focus()
      await page.keyboard.press('Enter')
      if (name !== 'default link') await page.keyboard.press('Space')
      await settle(page)
      let keyed = await page.evaluate(() => (window as unknown as { pressed: string[] }).pressed.splice(0))
      let took = (list: string[]) => list.filter((pressed) => pressed === name).length
      ;(presses[`${name}, ${at}`] ??= {})[side] =
        `${took(pointed)} of 5 ${viewport.touch ? 'taps' : 'clicks'}, ${took(keyed)} of ${name === 'default link' ? 1 : 2} keys`
      await part.evaluate((element: HTMLElement) => element.blur())
      if (!viewport.touch) await page.mouse.move(viewport.width - 1, 1599)
    }
    ;(shots[`states ${at}`] ??= {})[side] = await stack(browser, states, viewport.touch ? 1 : 2)

    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await settle(page)
    await picture('forced')
    ;(forced[at] ??= {})[side] = Object.fromEntries(
      await Promise.all(
        ['reactions, bottom end', 'reactions with a button', 'secondary bubble', 'ghost bubble'].map(async (name) => {
          let { size, border, outline } = await page.evaluate(readPart, name)
          return [name, `${size}, border ${border}, outline ${outline}`]
        }),
      ),
    )
  } finally {
    await context.close()
  }
}

/** The docs page's examples that open something. shadcn's page draws them in Rhea. */
const opened = [
  {
    name: 'tooltip',
    shadcn: 'tooltip',
    remixcn: 'BubbleTooltip',
    button: 'button',
    open: 'focus',
    shown: '[data-slot="tooltip-content"]',
  },
  {
    name: 'popover',
    shadcn: 'popover',
    remixcn: 'BubblePopover',
    button: 'button',
    open: 'Enter',
    shown: '[data-slot="popover-content"]',
  },
  {
    name: 'show-more',
    shadcn: 'show-more--collapsible',
    remixcn: 'BubbleShowMore',
    button: 'button',
    open: 'Enter',
    shown: '[aria-expanded="true"]',
  },
] as const

async function openExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let path = side === 'shadcn' ? '/docs/components/base/bubble' : '/docs/components/bubble/'
    let page = await openPage(context, side, path)
    await page
      .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
      .first()
      .waitFor()
    // shadcn's page hydrates its previews without a mark to wait for.
    await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
    for (let example of opened) {
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading: example.shadcn }
          : { selector: `[data-docs-example="${example.remixcn}"] [data-docs-preview]` }
      let found = await locatePreview(page, locate, 'data-opened', '[data-slot="bubble"]')
      if (found !== 'found') throw new Error(`${side} shows no ${example.name}`)
      let preview = page.locator('[data-opened]')
      let button = preview.locator(example.button).last()
      await button.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      await page.keyboard.press('Shift')
      await button.focus()
      if (example.open !== 'focus') await page.keyboard.press(example.open)
      await page.locator(example.shown).filter({ visible: true }).first().waitFor({ timeout: 5000 })
      await settle(page)
      await page.waitForTimeout(250)
      let box = (await preview.boundingBox())!
      let middle = (await button.boundingBox())!
      let width = Math.min(480, viewport.width)
      let height = example.name === 'show-more' ? 480 : 260
      ;(shots[`${example.name} ${key(viewport, theme)}`] ??= {})[side] = await page.screenshot({
        clip: {
          x: Math.min(Math.max(0, box.x + box.width / 2 - width / 2), viewport.width - width),
          y: Math.max(0, Math.min(viewport.height - height, middle.y + middle.height / 2 - height * 0.6)),
          width,
          height,
        },
      })
      await page.keyboard.press(example.name === 'show-more' ? 'Enter' : 'Escape')
      await button.blur()
      await preview.evaluate((element) => element.removeAttribute('data-opened'))
    }
  } finally {
    await context.close()
  }
}

/** The component pages whose previews show a reaction row (row 35). */
const pages = ['bubble', 'code-block', 'message', 'message-scroller', 'trace']
const rowsOnPages: Record<string, Partial<Record<Side, string>>> = {}

async function readPages(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    await Promise.all(
      pages.map(async (name) => {
        let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
        // shadcn has no such page of its own for some of RemixCN's, so a missing one reads as such.
        let page = await openPage(context, side, path).catch(() => null)
        let id = `${name}, ${key(viewport, theme)}`
        if (!page) return void ((rowsOnPages[id] ??= {})[side] = 'no page')
        await page.waitForTimeout(500)
        ;(rowsOnPages[id] ??= {})[side] = await page.evaluate(() => {
          // Layout sizes, since shadcn's page may scale a preview.
          let heights = [...document.querySelectorAll<HTMLElement>('[data-slot="bubble-reactions"]')]
            .filter((row) => row.offsetParent)
            .map((row) => `${row.offsetHeight}px`)
          return heights.length ? `${heights.length} rows, ${[...new Set(heights)].join(' and ')}` : 'no row'
        })
      }),
    )
  } finally {
    await context.close()
  }
}

/** Draws pictures below each other, `columns` in a row. */
async function stack(browser: Browser, pictures: Buffer[], columns: number) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ sources, columns }) => {
        let images = await Promise.all(
          sources.map(async (source) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return image
          }),
        )
        let width = images[0]!.width
        let rows = Array.from({ length: images.length / columns }, (_, row) => images[row * columns]!.height)
        let canvas = document.createElement('canvas')
        canvas.width = width * columns
        canvas.height = rows.reduce((sum, height) => sum + height, 0)
        let context = canvas.getContext('2d')!
        for (let [index, image] of images.entries()) {
          let top = rows.slice(0, Math.floor(index / columns)).reduce((sum, height) => sum + height, 0)
          context.drawImage(image, (index % columns) * width, top)
        }
        return canvas.toDataURL('image/png')
      },
      { sources: pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`), columns },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let isDocs = opened.some((example) => name.startsWith(`${example.name} `))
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
        caption: `Bubble, ${name}`,
        columns: sides.map((side) => ({
          title: {
            shadcn: isDocs ? 'shadcn docs (Rhea)' : 'shadcn Nova',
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
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) =>
      [readPanel, openExamples, readPages].map((job) => () => job(browser, side, viewport, theme)),
    ),
  ),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
writeFileSync(
  join(out, 'bubble.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${novaPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      presses: sorted(presses),
      forced: sorted(forced),
      pages: sorted(rowsOnPages),
    },
    null,
    1,
  )}\n`,
)

/** Each value that isn't the same on all three, with the sizes and themes that read alike on one line. */
function differences(matches: boolean) {
  let joined = new Map<string, string[]>()
  for (let at of order)
    for (let [part, row] of Object.entries(readings[at]!))
      for (let property of properties) {
        let [shadcn, before, after] = sides.map((side) => row[side]![property])
        if ((shadcn === after) !== matches || (matches && before === after)) continue
        let id = `${part}: ${property}|${shadcn}|${before}|${after}`
        joined.set(id, [...(joined.get(id) ?? []), at])
      }
  return [...joined].map(([id, places]) => {
    let [part, shadcn, before, after] = id.split('|')
    return `| ${part} | ${places.length === order.length ? 'all' : places.join(', ')} | ${shadcn} | ${before} | ${after} |`
  })
}
const header = (first: string) => [
  `| ${first} | Size and theme | shadcn Nova | Before | After |`,
  '| --- | --- | --- | --- | --- |',
]
const plainRows = (record: Record<string, Partial<Record<Side, string>>>) =>
  Object.entries(sorted(record)).map(([name, row]) => `| ${name} | ${sides.map((side) => row[side]).join(' | ')} |`)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Bubble beside shadcn's Nova, before and after #1511",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${novaPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header('Part, state: property'),
    ...differences(true),
    '',
    '## Still different from Nova',
    '',
    ...header('Part, state: property'),
    ...differences(false),
    '',
    '## Presses',
    '',
    'Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.',
    '',
    '| Part, size and theme | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...plainRows(presses),
    '',
    '## Reaction rows on the component pages',
    '',
    "shadcn's docs pages draw Rhea, whose row has Nova's height.",
    '',
    '| Page, size and theme | shadcn docs | Before | After |',
    '| --- | --- | --- | --- |',
    ...plainRows(rowsOnPages),
    '',
    '## In forced colors',
    '',
    '| Part, size and theme | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...order.flatMap((at) =>
      Object.keys(forced[at]!.after!).map(
        (name) => `| ${name}, ${at} | ${sides.map((side) => forced[at]![side]![name]).join(' | ')} |`,
      ),
    ),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
