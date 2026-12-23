// Compares Code Block in shadcn's Nova style with two RemixCN builds, the one
// before #1537 and the one after it, in headless Chromium. shadcn's docs page
// draws most of its previews in Rhea, so the measures come from shadcn's own
// example page with the default preset, which draws the same parts in Nova. The
// capture copies each page's rendered parts into one column of the same width,
// font and words, so only their style can differ. It then opens the docs
// pages' Wrap, Diff and RTL examples, lists their controls, walks them with
// Tab, scrolls each block with the keyboard and presses each copy button. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1537/code-block.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes code-block.json, summary.md and pairs/ into the folder --out names.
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
const novaPath = '/preview/base/code-block-example?preset=b0'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))

const properties = [
  'size',
  'place',
  'padding',
  'margin',
  'gap',
  'border',
  'radius',
  'text',
  'color',
  'fill',
  'ring',
  'outline',
  'opacity',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: builds the column from copies of the page's own parts. */
function buildPanel(width: number) {
  let find = (selector: string) => {
    let element = document.querySelector<HTMLElement>(selector)
    if (!element) throw new Error(`The page shows no ${selector}`)
    return element
  }
  let slot = (name: string) => `[data-slot="code-block${name}"]`
  let shell = (element: Element) => {
    let copy = document.createElement(element.tagName)
    for (let { name, value } of element.attributes)
      if (/^(class|dir|tabindex|data-(slot|variant|size))$/.test(name)) copy.setAttribute(name, value)
    return copy
  }
  let mark = (element: HTMLElement, name: string) => {
    element.setAttribute('data-part', name)
    return element
  }

  let copyButton = () => {
    let copy = find(`${slot('-header')} ${slot('-copy-button')}`).cloneNode(true) as HTMLElement
    copy.removeAttribute('disabled')
    return copy
  }
  let header = (name: string) => {
    let row = mark(shell(find(slot('-header'))), `${name} header`)
    let title = mark(shell(find(slot('-title'))), `${name} title`)
    let icon = find(`${slot('-title')} svg`).cloneNode(true) as HTMLElement
    title.append(mark(icon, `${name} title icon`), 'Terminal')
    let actions = mark(shell(find(`${slot('-header')} ${slot('-actions')}`)), `${name} actions`)
    actions.append(copyButton())
    row.append(title, actions)
    return row
  }
  let content = (name: string, marked: boolean, flags: { numbered?: boolean; wrap?: boolean } = {}) => {
    let pre = mark(shell(find(slot('-content'))), `${name} code`)
    for (let [flag, on] of Object.entries(flags)) if (on) pre.setAttribute(`data-${flag}`, '')
    let code = shell(find(slot('-code')))
    let text = 'let total = sum(invoices)'
    if (marked)
      for (let variant of ['default', 'removed', 'added', 'highlighted']) {
        let line = mark(shell(find(`${slot('-line')}[data-variant="${variant}"]`)), `${name} ${variant} line`)
        let words = shell(find(slot('-line-content')))
        words.textContent = text
        line.append(words)
        code.append(line)
      }
    else code.textContent = flags.wrap ? `${text} `.repeat(6).trim() : text
    pre.append(code)
    return pre
  }
  let block = (name: string, size: string, variant: string, ...parts: HTMLElement[]) => {
    let root = mark(shell(find(`${slot('')}[data-variant="${variant}"]`)), `${name} block`)
    root.setAttribute('data-size', size)
    root.append(...parts)
    return root
  }
  let floating = (name: string) => {
    let actions = mark(shell(find(`${slot('')} > ${slot('-actions')}`)), `${name} actions`)
    actions.append(copyButton())
    return actions
  }
  let footer = (name: string) => {
    let row = mark(shell(find(slot('-footer'))), `${name} footer`)
    let words = document.createElement('span')
    words.textContent = 'Show more'
    row.append(words)
    return row
  }

  let panel = document.createElement('div')
  panel.id = 'code-block-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:20px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let size of ['default', 'sm'])
    panel.append(
      block(`${size} plain`, size, 'default', content(`${size} plain`, false)),
      block(`${size} wrapped`, size, 'default', content(`${size} wrapped`, false, { wrap: true })),
      block(`${size} diff`, size, 'default', header(`${size} diff`), content(`${size} diff`, true)),
      block(`${size} numbered`, size, 'default', content(`${size} numbered`, true, { numbered: true })),
      block(`${size} error`, size, 'destructive', header(`${size} error`), content(`${size} error`, false)),
      block(`${size} footer`, size, 'default', content(`${size} footer`, false), footer(`${size} footer`)),
      block(`${size} floating`, size, 'default', floating(`${size} floating`), content(`${size} floating`, false)),
    )
  let sheet = document.createElement('style')
  // One font on all three, so a size compares the style and not the font (row 9).
  sheet.textContent =
    '#code-block-panel, #code-block-panel * { font-family: sans-serif !important } #code-block-panel pre, #code-block-panel pre * { font-family: monospace !important }'
  document.head.append(sheet)
  document.body.append(panel)
}

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function readPart(name: string): Reading {
  let element = document.querySelector<HTMLElement>(`#code-block-panel [data-part="${name}"]`)!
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
  let owner = element.closest('[data-slot="code-block"]')!.getBoundingClientRect()
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  let ring = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
    .join(' and ')
  return {
    size: `${round(box.width)} × ${round(box.height)}`,
    place: `${round(box.x - owner.x)}, ${round(box.y - owner.y)}`,
    padding: style.padding,
    margin: style.margin,
    gap: style.columnGap,
    border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    radius: style.borderRadius,
    text: `${style.fontSize} / ${style.lineHeight}`,
    color: rgb(style.color),
    fill: rgb(style.backgroundColor),
    ring: ring || 'none',
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    opacity: style.opacity,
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

const examples = [
  { name: 'Wrap', shadcn: 'wrap', remixcn: 'CodeBlockWrap' },
  { name: 'Diff', shadcn: 'diff', remixcn: 'CodeBlockDiff' },
  { name: 'RTL', shadcn: 'rtl', remixcn: 'CodeBlockRtl' },
] as const

/** What an example offers and does, by purpose, so another name or text doesn't count as a difference. */
interface Behavior {
  shows: string
  order: string
  scrolls: string
  copies: string
}

type Row = Partial<Record<Side, Reading>>
const readings: Record<string, Record<string, Row>> = {}
const behaviors: Record<string, Partial<Record<Side, Behavior>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

function newContext(browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
}

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/dpl_\w+/)?.[0] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Reads and pictures the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side, side === 'shadcn' ? novaPath : '/docs/components/code-block/')
    if (side === 'shadcn') await page.locator('body.style-nova [data-slot="code-block-footer"]').first().waitFor()
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    // The column is taller than the window, so the window grows for it. Its width, which layouts read, stays.
    await page.setViewportSize({ width: viewport.width, height: 2600 })
    await page.evaluate(buildPanel, Math.min(448, viewport.width))
    await settle(page)
    let at = key(viewport, theme)
    let rows = (readings[at] ??= {})
    let note = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, name)
    }
    let panel = page.locator('#code-block-panel')
    let picture = async (state: string) => {
      ;(shots[`${state} ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })
    }
    let names = await panel
      .locator('[data-part]')
      .evaluateAll((parts) => parts.map((part) => part.getAttribute('data-part')!))
    for (let name of names) await note(name, 'rest')
    await picture('rest')

    for (let size of ['default', 'sm']) {
      if (!viewport.touch) {
        await panel.locator(`[data-part="${size} floating block"]`).hover()
        await settle(page)
        await note(`${size} floating actions`, 'hover')
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await panel.locator(`[data-part="${size} floating code"]`).focus()
      await settle(page)
      await note(`${size} floating block`, 'focus')
      await note(`${size} floating actions`, 'focus')
      if (size === 'default') await picture('focus')
    }
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
    await settle(page)
    await picture('forced')
  } finally {
    await context.close()
  }
}

/** Lists, walks, scrolls and copies the docs page's Wrap, Diff and RTL. */
async function driveExamples(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    await context.addInitScript(() => {
      let writes: string[] = []
      Object.assign(window, { writes })
      navigator.clipboard.writeText = async (text: string) => void writes.push(text)
    })
    let path = side === 'shadcn' ? '/docs/components/base/code-block' : '/docs/components/code-block/'
    let page = await openPage(context, side, path)
    await page
      .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
      .first()
      .waitFor()
    // shadcn's page hydrates its previews without a mark to wait for.
    await page.waitForTimeout(side === 'shadcn' ? 2500 : 500)
    for (let example of examples) {
      let locate =
        side === 'shadcn'
          ? { selector: '.preview', heading: example.shadcn }
          : { selector: `[data-docs-example="${example.remixcn}"] [data-docs-preview]` }
      let found = await locatePreview(page, locate, 'data-opened', '[data-slot="code-block"]')
      if (found !== 'found') throw new Error(`${side} shows no ${example.name}`)
      let preview = page.locator('[data-opened]')
      await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      await settle(page)
      ;(shots[`${example.name} ${key(viewport, theme)}`] ??= {})[side] = await preview.screenshot({
        animations: 'disabled',
      })

      let shows = await preview.evaluate((element) =>
        [...element.querySelectorAll('[data-slot="code-block"]')]
          .map((block) => {
            let pre = block.querySelector('pre')!
            let parts = [
              getComputedStyle(pre).whiteSpace === 'pre' ? 'unwrapped code' : 'wrapped code',
              block.querySelector('[data-slot="code-block-title"] svg') && 'a title icon',
              block.querySelector('[data-slot="code-block-copy-button"]') && 'copy',
            ]
            return parts.filter(Boolean).join(', ')
          })
          .join('; then '),
      )

      let stops: string[] = []
      let stop = () =>
        page.evaluate(() => {
          let active = document.activeElement
          if (!active?.closest('[data-opened] [data-slot="code-block"]')) return null
          return active.matches('[data-slot="code-block-copy-button"]') ? 'copy' : 'code'
        })
      await preview.locator('[data-slot="code-block"]').first().locator('button, pre').first().focus()
      for (let at = await stop(); at && stops.length < 12; at = await stop()) {
        stops.push(at)
        await page.keyboard.press('Tab')
      }

      let scrolls: string[] = []
      for (let pre of await preview.locator('pre').all()) {
        await pre.focus()
        let room = await pre.evaluate((element) => element.scrollWidth - element.clientWidth)
        for (let press = 0; press < 4; press++) await page.keyboard.press('ArrowRight')
        await page.waitForTimeout(400)
        let moved = await pre.evaluate((element) => element.scrollLeft)
        scrolls.push(room <= 0 ? 'fits' : moved > 0 ? 'the arrow keys scroll it' : 'the arrow keys move nothing')
        await pre.evaluate((element) => element.scrollTo({ left: 0, behavior: 'instant' }))
      }

      let copies: string[] = []
      for (let button of await preview.locator('[data-slot="code-block-copy-button"]').all()) {
        await button.focus()
        await page.keyboard.press('Enter')
        await page.waitForTimeout(200)
        let [text, kept, copied] = await button.evaluate((element) => [
          (window as unknown as { writes: string[] }).writes.splice(0).join('\n'),
          document.activeElement === element,
          element.hasAttribute('data-copied'),
        ])
        let markers = /^-/m.test(String(text)) && /^\+/m.test(String(text)) ? ' with + and - markers' : ''
        copies.push(
          `${text ? 'copies its code' : 'copies nothing'}${markers}, ${copied ? 'says it copied' : 'says nothing'}, ${kept ? 'keeps focus' : 'loses focus'}`,
        )
      }
      ;(behaviors[`${example.name}, ${key(viewport, theme)}`] ??= {})[side] = {
        shows,
        order: stops.join(', '),
        scrolls: scrolls.join('; '),
        copies: copies.join('; ') || 'no copy button',
      }
      await preview.evaluate((element) => {
        ;(document.activeElement as HTMLElement).blur()
        element.removeAttribute('data-opened')
      })
    }
  } finally {
    await context.close()
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let isDocs = examples.some((example) => name.startsWith(`${example.name} `) && example.name !== 'RTL')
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
        caption: `Code Block, ${name}`,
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
    let file = `${name.replaceAll(' ', '-').toLowerCase()}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) => [readPanel, driveExamples].map((job) => () => job(browser, side, viewport, theme))),
  ),
)
// Four pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
writeFileSync(
  join(out, 'code-block.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${novaPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
      examples: sorted(behaviors),
    },
    null,
    1,
  )}\n`,
)

/** Each value that isn't the same on all three, with the parts, sizes and themes that read alike on one line. */
function differences(matches: boolean) {
  let joined = new Map<string, Map<string, string[]>>()
  for (let at of order)
    for (let [part, row] of Object.entries(readings[at]!))
      for (let property of properties) {
        let [shadcn, before, after] = sides.map((side) => row[side]![property])
        if ((shadcn === after) !== matches || (matches && before === after)) continue
        let id = `${property}|${shadcn}|${before}|${after}`
        let parts = joined.get(id) ?? new Map<string, string[]>()
        joined.set(id, parts.set(part, [...(parts.get(part) ?? []), at]))
      }
  return [...joined].flatMap(([id, parts]) => {
    let [property, shadcn, before, after] = id.split('|')
    let places = Map.groupBy(parts, ([, at]) => (at.length === order.length ? 'all' : at.join(', ')))
    return [...places].map(
      ([at, entries]) =>
        `| ${property} | ${entries.map(([part]) => part).join('<br>')} | ${at} | ${shadcn} | ${before} | ${after} |`,
    )
  })
}
const header = [
  '| Property | Part, state | Size and theme | shadcn Nova | Before | After |',
  '| --- | --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Code Block beside shadcn's Nova, before and after #1537",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${novaPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Wrap, Diff and RTL on the docs pages',
    '',
    'Each block is read by what it shows and does, so its text and names may differ. `copy` is a copy button and `code` the code that takes focus to scroll.',
    '',
    '| Example, size and theme | What | shadcn docs | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(sorted(behaviors)).flatMap(([name, row]) =>
      (['shows', 'order', 'scrolls', 'copies'] as const).map(
        (what) => `| ${name} | ${what} | ${sides.map((side) => row[side]![what]).join(' | ')} |`,
      ),
    ),
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...differences(true),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...differences(false),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
