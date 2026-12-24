// Compares the icons of Attachment's examples with shadcn's and Lucide's own
// paths in two RemixCN builds, the one before #1606 and the one after it, in
// headless Chromium. shadcn's docs page draws Attachment in Rhea, so the
// reference is shadcn's own example page with the default preset, which is
// Nova. The capture copies the same cards from each page into one column of the
// same width, font and words, reads each icon and its surroundings, and
// pictures them at rest, under the pointer, with keyboard focus and in forced
// colors. On RemixCN's docs page it also reads every example's icons and
// controls, and works the real examples by pointer, touch and keyboard. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1606/icons.ts --before <origin> --after <origin> --lucide <lucide-react 0.474.0 folder> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes icons.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    lucide: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.lucide || !values.out)
  throw new Error('Name --before, --after, --lucide and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row<Value = string> = Partial<Record<Side, Value>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/attachment-example?preset=b0'
const docsPath = '/docs/components/attachment/'
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))
const panelHeight = 1400

/** Every icon the examples draw, and Lucide's name for it. */
const lucideNames = [
  'check',
  'clock',
  'copy',
  'download',
  'file-code',
  'file-search',
  'file-text',
  'file-warning',
  'image',
  'loader-circle',
  'refresh-cw',
  'table',
  'upload',
  'x',
]
type Node = [tag: string, attributes: Record<string, string>]
/** One line per shape with its attributes in one order, so two drawings compare as text. */
const spell = (nodes: Node[]) =>
  nodes
    .map(([tag, attributes]) =>
      [
        tag,
        ...Object.entries(attributes)
          .map(([name, value]) => `${name}=${value}`)
          .sort(),
      ].join(' '),
    )
    .join('; ')
const release = JSON.parse(readFileSync(join(values.lucide, 'package.json'), 'utf8')) as { version: string }
if (release.version !== '0.474.0') throw new Error(`--lucide holds ${release.version}, not 0.474.0`)
const lucide = new Map<string, string>()
for (let name of lucideNames) {
  let source = readFileSync(join(values.lucide, 'dist/esm/icons', `${name}.js`), 'utf8')
  let nodes = [...source.matchAll(/\[\s*"(\w+)",\s*\{([^}]*)\}/g)].map(([, tag, attributes]): Node => [
    tag!,
    Object.fromEntries(
      [...attributes!.matchAll(/(\w+): "([^"]*)"/g)]
        .filter(([, at]) => at !== 'key')
        .map(([, at, value]) => [at!, value!]),
    ),
  ])
  lucide.set(spell(nodes), name)
}
const nameOf = (shape: string) => lucide.get(shape) ?? 'own drawing'

/** The cards both pages show, by their names on each, and the name both copies take. */
const cards = [
  { name: 'selected-file.pdf' },
  { name: 'design-system.zip' },
  { name: 'market-research.pdf' },
  { name: 'financial-model.xlsx' },
  { name: 'uploaded-report.pdf' },
  { name: 'Default attachment' },
  { name: 'Small attachment' },
  { name: 'Extra small attachment' },
  { name: 'customers.csv' },
  { name: 'renderer.tsx' },
  { name: 'research-summary.pdf' },
  { name: 'contract-review.pdf', remixcn: 'contract-review.txt', details: 'PDF · 820 KB' },
]
type Card = { name: string; remixcn?: string; details?: string }

interface IconReading {
  shape: string
  size: string
  place: string
  stroke: string
  fill: string
  holder: string
  card: string
}

/** Runs in the page: copies the cards into one column. */
function buildPanel({ cards, width, shadcn }: { cards: Card[]; width: number; shadcn: boolean }) {
  let panel = document.createElement('div')
  panel.id = 'icon-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--background);color:var(--foreground);font-size:16px;line-height:1.5`
  for (let { name, remixcn, details } of cards) {
    let wanted = shadcn ? name : (remixcn ?? name)
    let source = [
      ...document.querySelectorAll<HTMLElement>('[data-slot="attachment"][data-orientation="horizontal"]'),
    ].find((card) => card.querySelector('[data-slot="attachment-title"]')?.textContent === wanted)
    if (!source) throw new Error(`The page shows no ${wanted}`)
    let copy = source.cloneNode(true) as HTMLElement
    copy.setAttribute('data-card', name)
    copy.style.width = '100%'
    copy.querySelector('[data-slot="attachment-title"]')!.textContent = name
    if (details) copy.querySelector('[data-slot="attachment-description"]')!.textContent = details
    panel.append(copy)
  }
  let sheet = document.createElement('style')
  // One font on all three, so a width compares the style and not the font (row 9).
  sheet.textContent =
    '#icon-panel, #icon-panel *, [role=dialog], [role=dialog] *, dialog, dialog * { font-family: sans-serif !important }'
  // shadcn's spinner turns for reduced motion too, so the copies hold it still.
  sheet.textContent += ' #icon-panel svg { animation: none !important }'
  document.head.append(sheet)
  document.body.append(panel)
}

/** Runs in the page: each icon under a root, with its box, its place and the parts around it. */
function readIcons(
  root: string,
): Record<string, Omit<IconReading, 'shape'> & { nodes: [string, Record<string, string>][] }> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
    if (!alpha) return 'transparent'
    return `rgb(${red}, ${green}, ${blue})${alpha === 255 ? '' : ` at ${Math.round(alpha / 2.55)}%`}`
  }
  let round = (value: number) => Math.round(value * 100) / 100
  let edge = (style: CSSStyleDeclaration) =>
    style.borderTopStyle === 'none' || style.borderTopWidth === '0px'
      ? 'no border'
      : `border ${style.borderTopWidth} ${style.borderTopStyle} ${rgb(style.borderTopColor)}`
  let read: ReturnType<typeof readIcons> = {}
  for (let card of document.querySelectorAll<HTMLElement>(`${root} [data-slot="attachment"]`)) {
    let title = card.querySelector('[data-slot="attachment-title"]')!.textContent
    for (let [index, icon] of [...card.querySelectorAll('svg')].entries()) {
      let holder = icon.closest<HTMLElement>('[data-slot="attachment-media"], button, a')!
      let [own, around, outer] = [icon, holder, card].map((element) => element.getBoundingClientRect())
      let style = getComputedStyle(icon)
      let held = getComputedStyle(holder)
      let framed = getComputedStyle(card)
      read[`${title}: ${index + 1}`] = {
        nodes: [...icon.children].map((node) => [
          node.localName,
          Object.fromEntries([...node.attributes].map(({ name, value }) => [name, value])),
        ]),
        // offsetWidth has no meaning on an SVG, and a turning spinner's box grows, so the size is the style's.
        size: `${round(parseFloat(style.width))} × ${round(parseFloat(style.height))}`,
        place: `${round(own!.x + own!.width / 2 - outer!.x)}, ${round(own!.y + own!.height / 2 - outer!.y)}`,
        stroke: `${rgb(style.stroke === 'currentcolor' ? style.color : style.stroke)}, ${style.strokeWidth}, ${style.strokeLinecap}, ${style.strokeLinejoin}`,
        fill: style.fill,
        holder: `${round(around!.width)} × ${round(around!.height)}, padding ${held.paddingInline}, ${edge(held)}, corners ${held.borderRadius}, fill ${rgb(held.backgroundColor)}`,
        card: `${round(outer!.width)} × ${round(outer!.height)}, padding ${framed.padding}, gap ${framed.gap}, ${edge(framed)}, corners ${framed.borderRadius}`,
      }
    }
  }
  return read
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let ending = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(ending.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

const readings: Record<string, Record<string, Row<IconReading>>> = {}
const forced: Record<string, Record<string, Row>> = {}
const states: Record<string, Row> = {}
const steps: Record<string, Row> = {}
const examples: Record<string, Row<string[]>> = {}
const controls: Record<string, Row<string[]>> = {}
const shots: Record<string, Row<Buffer>> = {}
const pixels: Record<string, Row> = {}
const shapes = new Map<string, Node[]>()
/** Each example's drawings on both builds, in the page's order. */
const drawings: Row<Node[][]> = {}
const builds = new Set<string>()
const wide = (viewport: Viewport) => Math.min(416, viewport.width)

const newContext = (
  browser: Browser,
  viewport: Viewport,
  theme: Theme,
  motion: 'reduce' | 'no-preference' = 'reduce',
) =>
  browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    // Holds the spinner and the shimmer still, so two pictures of them compare.
    reducedMotion: motion,
    hasTouch: viewport.touch,
  })

async function openPage(context: BrowserContext, side: Side) {
  let page = await context.newPage()
  let path = side === 'shadcn' ? novaPath : docsPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') {
    builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.locator('body.style-nova [data-slot="attachment-trigger"]').first().waitFor()
    // shadcn's page hydrates without a mark to wait for.
    await page.waitForTimeout(2000)
  } else {
    await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await page.waitForFunction(() => !document.querySelector('[data-docs-example] [data-docs-preview] [inert]'))
  }
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Reads and pictures the column of one side at one size and theme. */
async function readPanel(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side)
    await page.setViewportSize({ width: viewport.width, height: panelHeight })
    await page.evaluate(buildPanel, { cards, width: wide(viewport), shadcn: side === 'shadcn' })
    await page.mouse.move(viewport.width - 1, panelHeight - 1)
    await settle(page)
    let at = key(viewport, theme)
    let take = async () => {
      let found = await page.evaluate(readIcons, '#icon-panel')
      return Object.entries(found).map(([name, { nodes, ...reading }]) => {
        let shape = spell(nodes)
        let icon = nameOf(shape)
        if (icon !== 'own drawing') shapes.set(icon, nodes)
        return { name, nodes, reading: { shape: icon, ...reading } }
      })
    }
    let rows = (readings[at] ??= {})
    for (let { name, reading } of await take()) {
      ;(rows[name] ??= {})[side] = reading
    }
    let panel = page.locator('#icon-panel')
    ;(shots[`rest ${at}`] ??= {})[side] = await panel.screenshot()

    let pictures: Buffer[] = []
    let card = (name: string) => panel.locator(`[data-card="${name}"]`)
    let action = (name: string, index: number) => card(name).locator('[data-slot="attachment-actions"] > *').nth(index)
    for (let [label, name, index] of [
      ['Retry', 'financial-model.xlsx', 0],
      ['Remove', 'financial-model.xlsx', 1],
      ['Copy', 'research-summary.pdf', 0],
      ['Download', 'contract-review.pdf', 0],
    ] as const) {
      let control = action(name, index)
      let box = (await card(name).boundingBox())!
      let clip = { x: 0, y: box.y - 6, width: wide(viewport), height: Math.ceil(box.height) + 12 }
      let read = () =>
        control.evaluate((element) => {
          let style = getComputedStyle(element)
          let svg = getComputedStyle(element.querySelector('svg')!)
          return `icon ${svg.width}, ${svg.stroke}; fill ${style.backgroundColor}; outline ${style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${style.outlineColor}`}`
        })
      // A phone has no pointer to rest on a control, so only the desktop reads the hover.
      if (!viewport.touch) {
        await control.hover()
        await settle(page)
        ;(states[`${label}, hover, ${at}`] ??= {})[side] = await read()
        pictures.push(await page.screenshot({ clip }))
        await page.mouse.move(viewport.width - 1, panelHeight - 1)
      }
      await page.keyboard.press('Shift')
      await control.focus()
      await settle(page)
      ;(states[`${label}, focus, ${at}`] ??= {})[side] = await read()
      pictures.push(await page.screenshot({ clip }))
      await control.blur()
    }
    ;(shots[`states ${at}`] ??= {})[side] = await draw(browser, { sources: [pictures], type: 'image/png' })

    await page.emulateMedia({ forcedColors: 'active' })
    await settle(page)
    ;(shots[`forced ${at}`] ??= {})[side] = await panel.screenshot()
    for (let { name, reading } of await take())
      ((forced[at] ??= {})[name] ??= {})[side] = `${reading.shape}, ${reading.stroke}`
    await page.emulateMedia({ forcedColors: 'none' })
    await page.evaluate(() => document.querySelector('#icon-panel')!.remove())
    await page.setViewportSize({ width: viewport.width, height: viewport.height })

    // The dialog behind the real trigger, whose Close is an X too.
    let trigger = page.getByRole('button', { name: 'Preview research-summary.pdf' }).first()
    await trigger.scrollIntoViewIfNeeded()
    await trigger.focus()
    await page.keyboard.press('Enter')
    let dialog = page.getByRole('dialog').filter({ hasText: 'research-summary.pdf' })
    await dialog.waitFor()
    await settle(page)
    await page.waitForTimeout(300)
    let close = dialog.locator('button').last()
    let mark = await close.evaluate((button) => {
      let svg = button.querySelector('svg')!
      let style = getComputedStyle(svg)
      return {
        nodes: [...svg.children].map((node): [string, Record<string, string>] => [
          node.localName,
          Object.fromEntries([...node.attributes].map(({ name, value }) => [name, value])),
        ]),
        look: `${style.width} × ${style.height}, ${style.strokeWidth}`,
      }
    })
    ;(steps[`Close in the dialog, ${at}`] ??= {})[side] =
      `${nameOf(spell(mark.nodes))}, ${mark.look}, named ${(await close.evaluate((button) => (button.querySelector('svg')?.getAttribute('aria-label') ?? button.textContent ?? '').trim())) || 'nothing'}`
    ;(shots[`dialog ${at}`] ??= {})[side] = await dialog.screenshot()
  } finally {
    await context.close()
  }
}

/** Works RemixCN's real examples, and reads every icon and control they show. */
async function useExamples(browser: Browser, side: Exclude<Side, 'shadcn'>, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openPage(context, side)
    let at = key(viewport, theme)
    let note = (step: string, outcome: string) => {
      ;(steps[`${step}, ${at}`] ??= {})[side] = outcome
    }
    let example = (name: string) => page.locator(`[data-docs-example="${name}"] [data-docs-preview]`)
    let press = async (control: ReturnType<typeof example>) => {
      await control.evaluate((element) => element.scrollIntoView({ block: 'center', inline: 'nearest' }))
      if (viewport.touch) await control.tap()
      else await control.click()
      await settle(page)
    }
    let focused = () =>
      page.evaluate(() => {
        let element = document.activeElement
        return element?.getAttribute('aria-label') ?? element?.textContent?.trim() ?? 'nothing'
      })

    let shown = await page.evaluate(() =>
      [...document.querySelectorAll('[data-docs-example]')].flatMap((holder) =>
        [...holder.querySelectorAll('[data-docs-preview] svg')]
          .filter((icon) => icon.closest('[data-slot="attachment"], dialog'))
          .map((icon) => ({
            example: holder.getAttribute('data-docs-example')!,
            hidden: icon.getAttribute('aria-hidden') === 'true',
            label: icon.getAttribute('aria-label'),
            nodes: [...icon.children].map((node): [string, Record<string, string>] => [
              node.localName,
              Object.fromEntries([...node.attributes].map(({ name, value }) => [name, value])),
            ]),
          })),
      ),
    )
    if (at === order[0]) drawings[side] = shown.map(({ nodes }) => nodes)
    for (let { example, nodes } of shown) {
      let icon = nameOf(spell(nodes))
      if (icon !== 'own drawing') shapes.set(icon, nodes)
      ;((examples[example] ??= {})[side] ??= []).push(...(at === order[0] ? [icon] : []))
    }
    note(
      'Icons a screen reader hears',
      `${shown.filter(({ hidden, label }) => !hidden && !label).length} unnamed, ${shown.filter(({ label }) => label).length} named ${[...new Set(shown.flatMap(({ label }) => label ?? []))].join(', ')}, ${shown.filter(({ hidden }) => hidden).length} hidden`,
    )
    ;(controls[at] ??= {})[side] = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>('[data-docs-example] [data-docs-preview] [data-slot="attachment"]'),
      ].flatMap((card) =>
        [...card.querySelectorAll<HTMLElement>('button, a')].map((control) => {
          let box = control.getBoundingClientRect()
          return `${control.closest('[data-docs-example]')!.getAttribute('data-docs-example')}: ${control.localName} ${control.getAttribute('aria-label')}, ${Math.round(box.width * 100) / 100} × ${Math.round(box.height * 100) / 100}`
        }),
      ),
    )

    let group = example('AttachmentScrollableGroup')
    let row = group.getByRole('group', { name: 'Attached files' })
    await row.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await row.focus()
    for (let turn = 0; turn < 4; turn++) await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(500)
    note('Arrow keys in the group', (await row.evaluate((element) => element.scrollLeft)) > 0 ? 'scroll it' : 'nothing')
    await press(group.getByRole('button', { name: 'Remove workspace.png' }))
    note(
      'Press Remove workspace.png',
      `${await row.locator('[data-slot="attachment"]').count()} left, focus on ${await focused()}`,
    )
    await page.keyboard.press('Enter')
    await settle(page)
    note('Then Enter', `${await row.locator('[data-slot="attachment"]').count()} left, focus on ${await focused()}`)

    let images = example('AttachmentImages')
    let open = images.getByRole('button', { name: 'Open workspace.png' })
    let dialog = page.locator('dialog[open]')
    await press(open)
    let opened = await dialog.locator('h2').textContent()
    await press(dialog.getByRole('button', { name: 'Close' }))
    await dialog.waitFor({ state: 'hidden' })
    note('Press an image, then Close', `opens ${opened}, focus back on ${await focused()}`)

    let triggers = example('AttachmentTriggers')
    await press(triggers.getByRole('button', { name: 'Copy link' }))
    note('Press Copy link', (await dialog.count()) ? 'opens the dialog' : 'the dialog stays closed')
    await press(triggers.getByRole('button', { name: 'Remove contract-review.txt' }))
    let handed = await focused()
    await page.keyboard.press('Enter')
    await settle(page)
    note('Press Remove contract-review.txt, then Enter', `focus on ${handed}, then on ${await focused()}`)

    let upload = example('AttachmentUpload')
    await press(upload.getByRole('button', { name: /^Upload / }))
    let busy = await focused()
    await page.keyboard.press('Enter')
    await settle(page)
    note('Press Upload, then Enter', `focus on ${busy}, then on ${await focused()}`)
    ;(shots[`upload canceled ${at}`] ??= {})[side] = await upload.locator('[data-slot="attachment"]').screenshot()
  } finally {
    await context.close()
  }
  for (let motion of ['no-preference', 'reduce'] as const) {
    let moving = await newContext(browser, viewport, theme, motion)
    try {
      let page = await openPage(moving, side)
      let turns = await page
        .locator('[data-docs-example="AttachmentStates"] [data-slot="attachment"][data-state="uploading"] svg')
        .first()
        .evaluate(
          (icon) => icon.getAnimations({ subtree: true }).length > 0 || icon.parentElement!.getAnimations().length > 0,
        )
      ;(steps[`Spinner, motion ${motion}, ${key(viewport, theme)}`] ??= {})[side] = turns ? 'turns' : 'stands still'
    } finally {
      await moving.close()
    }
  }
}

interface Drawing {
  /** Each column's pictures, from the top down. */
  sources: Buffer[][]
  titles?: string[]
  caption?: string
  type: 'image/png' | 'image/webp'
}

/** Sets columns of pictures beside each other at one scale, under their titles if they have any. */
async function draw(browser: Browser, { sources, titles = [], caption = '', type }: Drawing) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ columns, titles, caption, type }) => {
        let loaded = await Promise.all(
          columns.map((sources) =>
            Promise.all(
              sources.map(async (source) => {
                let image = new Image()
                image.src = source
                await image.decode()
                return image
              }),
            ),
          ),
        )
        let gap = titles.length ? 24 : 0
        let head = titles.length ? 84 : 0
        let sum = (list: number[]) => list.reduce((total, value) => total + value, 0)
        let canvas = document.createElement('canvas')
        canvas.width = gap + sum(loaded.map((images) => images[0]!.width + gap))
        canvas.height = head + Math.max(...loaded.map((images) => sum(images.map(({ height }) => height)))) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let [index, images] of loaded.entries()) {
          if (titles.length) context.fillText(titles[index]!, left, 68)
          let top = head
          for (let image of images) {
            context.drawImage(image, left, top)
            top += image.height
          }
          left += images[0]!.width + gap
        }
        return canvas.toDataURL(type, 0.9)
      },
      {
        columns: sources.map((list) => list.map((picture) => `data:image/png;base64,${picture.toString('base64')}`)),
        titles,
        caption,
        type,
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

/** How many pixels of two pictures differ, of how many. */
async function compare(browser: Browser, one: Buffer, other: Buffer) {
  let page = await browser.newPage()
  try {
    return await page.evaluate(
      async (sources) => {
        let [first, second] = await Promise.all(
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
        if (first!.width !== second!.width || first!.height !== second!.height)
          return `${first!.width} × ${first!.height} against ${second!.width} × ${second!.height}`
        let differ = 0
        for (let at = 0; at < first!.data.length; at += 4)
          if ([0, 1, 2].some((channel) => first!.data[at + channel] !== second!.data[at + channel])) differ++
        return `${differ} of ${first!.data.length / 4}`
      },
      [one, other].map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
    )
  } finally {
    await page.close()
  }
}

/** Every icon at 96px on its 24 by 24 grid: Lucide's release, before and after. */
async function drawSheet(browser: Browser, theme: Theme, rows: [string, Node[] | undefined, Node[]][]) {
  let page = await browser.newPage({ viewport: { width: 620, height: 900 }, deviceScaleFactor: 2 })
  try {
    let svg = (nodes: Node[] | undefined) =>
      nodes
        ? `<svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${nodes
            .map(
              ([tag, attributes]) =>
                `<${tag} ${Object.entries(attributes)
                  .map(([name, value]) => `${name}="${value}"`)
                  .join(' ')}/>`,
            )
            .join('')}</svg>`
        : 'The same'
    let released = new Map([...lucide].map(([shape, name]) => [name, shape]))
    let parse = (shape: string): Node[] =>
      shape.split('; ').map((line) => {
        let [, tag, rest] = line.match(/^(\w+) (.*)$/)!
        return [
          tag!,
          Object.fromEntries([...rest!.matchAll(/(\w+)=(.*?)(?= \w+=|$)/g)].map(([, name, value]) => [name!, value!])),
        ]
      })
    await page.setContent(
      `<body style="margin:0;padding:16px;width:588px;font:16px sans-serif;background:${theme === 'light' ? '#fff;color:#0a0a0a' : '#0a0a0a;color:#fafafa'}"><table style="width:100%;text-align:left"><tr><th>Lucide 0.474.0<th>Name<th>Before<th>After</tr>${rows
        .map(
          ([name, before, after]) =>
            `<tr><td>${svg(parse(released.get(name)!))}<td>${name}<td>${svg(before)}<td>${svg(after)}</tr>`,
        )
        .join('')}</table>`,
    )
    let picture = await page.locator('body').screenshot()
    return draw(browser, {
      sources: [[picture]],
      titles: [''],
      caption: `Attachment's icons, ${theme}`,
      type: 'image/webp',
    })
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) => [
    ...sides.map((side) => () => readPanel(browser, side, viewport, theme)),
    ...(['before', 'after'] as const).map((side) => () => useExamples(browser, side, viewport, theme)),
  ]),
)
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let at of order)
  for (let state of ['rest', 'forced'])
    for (let side of ['before', 'after'] as const)
      (pixels[`${state} ${at}`] ??= {})[side] = await compare(
        browser,
        shots[`${state} ${at}`]!.shadcn!,
        shots[`${state} ${at}`]![side]!,
      )
for (let [name, row] of Object.entries(shots)) {
  let shown = sides.filter((side) => row[side])
  writeFileSync(
    join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`),
    await draw(browser, {
      sources: shown.map((side) => [row[side]!]),
      titles: shown.map((side) => ({ shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' })[side]),
      caption: `Attachment, ${name}`,
      type: 'image/webp',
    }),
  )
}

/** RemixCN's own drawing that each Lucide icon replaced, from the same place on both builds. */
const beforeNodes = new Map<string, Node[]>()
if (drawings.before!.length !== drawings.after!.length) throw new Error('The builds show different numbers of icons')
for (let [index, nodes] of drawings.after!.entries()) {
  let before = drawings.before![index]!
  if (spell(before) !== spell(nodes)) beforeNodes.set(nameOf(spell(nodes)), before)
}
for (let theme of themes)
  writeFileSync(
    join(out, 'pairs', `icons-${theme}.webp`),
    await drawSheet(
      browser,
      theme,
      [...shapes]
        .sort(([left], [right]) => left.localeCompare(right, 'en'))
        .map(([name, nodes]) => [name, beforeNodes.get(name), nodes]),
    ),
  )
await browser.close()

const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
const inputs = {
  captured,
  reference: `${values.shadcn}${novaPath}`,
  lucide: `lucide-react ${release.version}`,
  builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
}
writeFileSync(
  join(out, 'icons.json'),
  `${JSON.stringify({ inputs, readings, states: sorted(states), forced, pixels, examples: sorted(examples), controls, steps: sorted(steps) }, null, 1)}\n`,
)

const cell = (value: unknown) => String(value ?? 'none').replaceAll('|', '\\|')
const table = (head: string[], rows: unknown[][]) => [
  `| ${head.join(' | ')} |`,
  `| ${head.map(() => '---').join(' | ')} |`,
  ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
]
/** Rows that read the same at several sizes and themes share a line. */
const merged = (rows: { name: string; at: string; read: string[] }[]) => {
  let places = new Map<string, string[]>()
  for (let { name, at, read } of rows) {
    let id = JSON.stringify([name, ...read])
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, found]) => {
    let [name, ...read] = JSON.parse(id) as string[]
    return [name, found.length === order.length ? 'all' : found.join(', '), ...read]
  })
}
const split = (record: Record<string, Row>) =>
  Object.entries(sorted(record)).map(([name, row]) => {
    let at = order.find((at) => name.endsWith(at))!
    return { name: name.slice(0, -at.length - 2), at, read: sides.map((side) => row[side] ?? 'not used') }
  })
const properties = ['shape', 'size', 'place', 'stroke', 'fill', 'holder', 'card'] as const
const iconRows = (matches: boolean) =>
  merged(
    order.flatMap((at) =>
      Object.entries(readings[at]!).flatMap(([name, row]) =>
        properties
          .filter((property) => (row.shadcn?.[property] === row.after?.[property]) === matches)
          .filter((property) => !matches || row.before?.[property] !== row.after?.[property])
          .map((property) => ({
            name: `${name}, ${property}`,
            at,
            read: sides.map((side) => row[side]?.[property] ?? 'none'),
          })),
      ),
    ),
  )
const head = ['shadcn Nova', 'Before', 'After']
const sameControls = order.every((at) => JSON.stringify(controls[at]!.before) === JSON.stringify(controls[at]!.after))
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Attachment's example icons beside shadcn's Nova, before and after #1606",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${novaPath}, build ${[...builds].join(', ')}, and lucide-react ${release.version}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'An icon is named after the Lucide icon with exactly its shapes and attributes. A number after a card names its icons in order. A place is the middle of the icon, from the card’s corner.',
    '',
    '## Changed, and the same as Nova now',
    '',
    ...table(['Icon and property', 'Size and theme', ...head], iconRows(true)),
    '',
    '## Still different from Nova',
    '',
    ...(iconRows(false).length
      ? table(['Icon and property', 'Size and theme', ...head], iconRows(false))
      : [
          'Nothing: every icon’s shape, size, place, stroke and color, its button or media, and its card read the same.',
        ]),
    '',
    '## Pixels that differ from Nova',
    '',
    ...table(
      ['Column', 'Before', 'After'],
      Object.entries(pixels).map(([name, row]) => [name, row.before, row.after]),
    ),
    '',
    '## Every icon the docs page’s examples show',
    '',
    ...table(
      ['Example', 'Before', 'After'],
      Object.entries(sorted(examples)).map(([name, row]) => [name, row.before?.join(', '), row.after?.join(', ')]),
    ),
    '',
    '## Under the pointer and with keyboard focus',
    '',
    ...table(['Action', 'Size and theme', ...head], merged(split(states))),
    '',
    '## Using the real examples',
    '',
    `The ${controls[order[0]!]!.after!.length} buttons and links on the examples’ cards ${sameControls ? 'have the same names, order and sizes before and after, at both sizes in both themes' : 'differ between the builds: see icons.json'}.`,
    '',
    ...table(['Step', 'Size and theme', ...head], merged(split(steps))),
    '',
    '## In forced colors, what differs from Nova after the change',
    '',
    'Every other icon has the same shape, color and stroke as on shadcn’s page.',
    '',
    ...table(
      ['Icon', 'Size and theme', ...head],
      merged(
        order.flatMap((at) =>
          Object.entries(forced[at]!)
            .filter(([, row]) => row.shadcn !== row.after)
            .map(([name, row]) => ({ name, at, read: sides.map((side) => row[side] ?? 'none') })),
        ),
      ),
    ),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
