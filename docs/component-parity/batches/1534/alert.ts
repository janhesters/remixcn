// Compares Alert's action in shadcn's Nova style with two RemixCN builds, the
// one before #1534 and the one after it, in headless Chromium. It measures and
// presses the Action example on each Alert page as it stands. Then it copies
// each page's own alerts into one panel of the same widths, words and font, so
// only their style can differ, in both directions, with an icon, long text, a
// wide action and a narrow alert, and reads where the action and the text sit.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1534/alert.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes alert.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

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
type Row<Value = string> = Partial<Record<Side, Value>>
type Reading = Record<string, string>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
// Each panel is as wide as shadcn's own Action alert is in that window.
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false, alert: 448 },
  { name: 'phone', width: 390, height: 844, touch: true, alert: 292 },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const order = places.map(({ viewport, theme }) => `${viewport.name} ${theme}`)
const spec = specs.find(({ name }) => name === 'alert')!
const used = ['basic', 'destructive', 'action', 'rtl'] as const
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')

/** Runs in the page: builds the panel from copies of the page's own alerts. */
function buildPanel(width: number) {
  let find = (example: string, part = '') =>
    document.querySelector<HTMLElement>(`[data-alert-${example}] [data-slot="alert"]${part}`)!
  let action = find('action', ' > [data-slot="alert-action"]')
  let panel = document.createElement('div')
  panel.id = 'alert-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width + 32}px;padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--background)`
  let font = document.createElement('style')
  font.textContent = '#alert-panel, #alert-panel * { font-family: Inter, sans-serif !important }'
  panel.append(font)
  let long =
    'We could not reach your bank for three days, so new payments wait here until you connect it again. Reference: PAYMENTRECONCILIATIONBATCH20261223'
  let cases: {
    name: string
    from: string
    title?: string
    text?: string
    label?: string
    icon?: boolean
    at?: number
  }[] = [
    { name: 'Action', from: 'action' },
    {
      name: 'Action, right to left',
      from: 'rtl',
      icon: false,
      title: 'الوضع الداكن متاح الآن',
      text: 'فعّله من إعدادات ملفك الشخصي للبدء.',
      label: 'تفعيل',
    },
    { name: 'Icon', from: 'basic' },
    { name: 'Icon, right to left', from: 'rtl', label: 'تفعيل' },
    { name: 'Destructive', from: 'destructive', label: 'Retry' },
    { name: 'Long text', from: 'action', title: 'Bank feed disconnected', text: long },
    { name: 'Wide action', from: 'action', label: 'Review settings' },
    { name: 'Title only', from: 'action', text: '' },
    { name: 'Narrow, 240px', from: 'action', at: 240 },
  ]
  for (let { name, from, title, text, label, icon, at } of cases) {
    let alert = find(from).cloneNode(true) as HTMLElement
    if (!alert.querySelector('[data-slot="alert-action"]')) alert.append(action.cloneNode(true))
    let part = (slot: string) => alert.querySelector<HTMLElement>(`[data-slot="alert-${slot}"]`)!
    if (title) part('title').textContent = title
    if (text === '') part('description').remove()
    else if (text) part('description').textContent = text
    if (label) part('action').querySelector('button')!.textContent = label
    if (icon === false) alert.querySelector(':scope > svg')!.remove()
    if (from === 'rtl') {
      alert.dir = 'rtl'
      // shadcn's right-to-left build writes the action's right-2 as end-2, as it does the alert's padding.
      part('action').classList.replace('right-2', 'end-2')
    }
    alert.dataset.case = name
    alert.style.width = `${at ?? width}px`
    alert.style.maxWidth = 'none'
    alert.style.flex = 'none'
    panel.append(alert)
  }
  document.body.append(panel)
}

/** Runs in the page: an alert's own style, and where its parts sit from its start, end and top edge. */
function readAlert(alert: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let px = (value: number) => `${Math.round(value * 10) / 10 || 0}px`
  let style = getComputedStyle(alert)
  let outer = alert.getBoundingClientRect()
  let rtl = style.direction === 'rtl'
  let reading: Record<string, string> = {
    size: `${px(outer.width)} × ${px(outer.height)}`,
    padding: style.padding,
    gap: style.gap,
    border: `${style.borderTopWidth} ${style.borderTopStyle} ${rgb(style.borderTopColor)}`,
    corners: style.borderTopLeftRadius,
    fill: rgb(style.backgroundColor),
    color: rgb(style.color),
  }
  let place = (element: Element) => {
    let box = element.getBoundingClientRect()
    let [left, right] = [box.left - outer.left, outer.right - box.right]
    let [start, end] = rtl ? [right, left] : [left, right]
    return `${px(start)} from the start, ${px(end)} from the end, ${px(box.top - outer.top)} down`
  }
  let words: DOMRect[] = []
  for (let slot of ['title', 'description']) {
    let part = alert.querySelector(`[data-slot="alert-${slot}"]`)
    if (!part) continue
    let range = document.createRange()
    range.selectNodeContents(part)
    words.push(...range.getClientRects())
    let lines: string[] = []
    let top = Number.NaN
    let text = part.firstChild as Text
    for (let index = 0; index < text.length; index++) {
      range.setStart(text, index)
      range.setEnd(text, index + 1)
      let next = range.getClientRects()[0]?.top
      if (next !== undefined && next !== top) lines.push('')
      if (next !== undefined) top = next
      lines[lines.length - 1] += text.data[index]
    }
    reading[`${slot} place`] = place(part)
    reading[`${slot} lines`] = lines.map((line) => line.trim()).join(' / ')
    reading[`${slot} color`] = rgb(getComputedStyle(part).color)
  }
  let icon = alert.querySelector(':scope > svg')
  if (icon) reading['icon place'] = place(icon)
  let button = alert.querySelector('[data-slot="alert-action"] button')!
  let box = button.getBoundingClientRect()
  reading['button place'] = place(button)
  reading['button size'] = `${px(box.width)} × ${px(box.height)}`
  let covered = words.some(
    (line) =>
      Math.min(line.right, box.right) - Math.max(line.left, box.left) > 0.5 &&
      Math.min(line.bottom, box.bottom) - Math.max(line.top, box.top) > 0.5,
  )
  reading['text under the button'] = covered ? 'yes' : 'no'
  let inside = [...words, box].every((part) => part.left >= outer.left && part.right <= outer.right)
  reading['runs out of the alert'] = inside ? 'no' : 'yes'
  return reading
}

const room = ['text under the button', 'runs out of the alert']
const paint = ['border', 'fill', 'color', 'description color']

const live: Record<string, Row<Reading>> = {}
const panels: Record<string, Record<string, Row<Reading>>> = {}
const media: Record<string, Record<string, Row<Reading>>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

async function press(page: Page, touch: boolean): Promise<Reading> {
  let button = page.locator('[data-alert-action] [data-slot="alert-action"] button')
  let box = (await button.boundingBox())!
  await button.evaluate((element) => {
    let state = window as unknown as { __presses: number }
    state.__presses = 0
    element.addEventListener('click', () => state.__presses++)
  })
  let [middleX, middleY] = [box.x + box.width / 2, box.y + box.height / 2]
  let points = [
    [middleX, middleY],
    [box.x + 2, middleY],
    [box.x + box.width - 2, middleY],
    [middleX, box.y + 2],
    [middleX, box.y + box.height - 2],
  ] as const
  for (let [x, y] of points) await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let count = () => page.evaluate(() => (window as unknown as { __presses: number }).__presses)
  let pointer = await count()
  let focused = await button.evaluate((element) => element === document.activeElement)
  for (let key of ['Space', 'Enter']) await page.keyboard.press(key)
  let keys = (await count()) - pointer
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  let tabbed = await button.evaluate((element) => element === document.activeElement)
  let role = await page.locator('[data-alert-action] [data-slot="alert"]').getAttribute('role')
  return {
    [touch ? 'taps, middle and four edges' : 'clicks, middle and four edges']: `${pointer} of 5`,
    'Space and Enter': `${keys} of 2`,
    'focus after a press': focused ? 'on the button' : 'elsewhere',
    'Tab reaches it': tabbed ? 'yes' : 'no',
    role: role ?? 'none',
  }
}

async function run(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let at = `${viewport.name} ${theme}`
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: 'reduce',
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  await page.evaluate(async (file) => {
    let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
    document.fonts.add(await face.load())
    await document.fonts.ready
  }, inter)
  for (let id of used) {
    let example = spec.examples.find((item) => item.id === id)!
    let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
    if ((await locatePreview(page, locate, `data-alert-${id}`, spec.root)) !== 'found')
      throw new Error(`${side}: no ${id}`)
  }

  let alert = page.locator('[data-alert-action] [data-slot="alert"]')
  await alert.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  let reading = await alert.evaluate(readAlert)
  let box = (await alert.boundingBox())!
  ;(shots[`page ${at}`] ??= {})[side] = await page.screenshot({
    clip: { x: box.x - 12, y: box.y - 12, width: box.width + 24, height: box.height + 24 },
  })
  ;(live[at] ??= {})[side] = { ...reading, ...(await press(page, viewport.touch)) }

  await page.evaluate(buildPanel, viewport.alert)
  let panel = page.locator('#alert-panel')
  let readPanel = async (into: Record<string, Row<Reading>>, kept?: string[]) => {
    for (let copy of await panel.locator('[data-case]').all()) {
      let read = await copy.evaluate(readAlert)
      let some = kept && Object.fromEntries(kept.map((property) => [property, read[property] ?? 'not there']))
      ;(into[(await copy.getAttribute('data-case'))!] ??= {})[side] = some ?? read
    }
  }
  await readPanel((panels[at] ??= {}))
  ;(shots[`panel ${at}`] ??= {})[side] = await panel.screenshot()
  // The panel's own font size stays, so only what the alert sets in rem grows, as with a reader's larger text.
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'))
  await readPanel((media[`text at 200%, ${at}`] ??= {}), [...room, 'size', 'button place'])
  await page.evaluate(() => (document.documentElement.style.fontSize = ''))
  await page.emulateMedia({ contrast: 'more' })
  await readPanel((media[`more contrast, ${at}`] ??= {}), [...room, ...paint])
  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  await readPanel((media[`forced colors, ${at}`] ??= {}), [...room, ...paint])
  if (theme === 'light') (shots[`forced ${at}`] ??= {})[side] = await panel.screenshot()
  await context.close()
}

/** Draws the three pictures beside each other at one scale, each under its name. */
async function pair(page: Page, row: Row<Buffer>, caption: string) {
  let data = await page.evaluate(
    async ({ sources, caption }) => {
      let images = await Promise.all(
        sources.map(async ({ source }) => {
          let image = new Image()
          image.src = `data:image/png;base64,${source}`
          await image.decode()
          return image
        }),
      )
      let gap = 24
      let canvas = document.createElement('canvas')
      canvas.width = Math.max(
        images.reduce((total, { width }) => total + width + gap, gap),
        1000,
      )
      canvas.height = 84 + Math.max(...images.map(({ height }) => height)) + gap
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(sources[index]!.title, left, 68)
        context.drawImage(image, left, 84)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      sources: sides.map((side) => ({ title: titles[side], source: row[side]!.toString('base64') })),
      caption,
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = places.flatMap(({ viewport, theme }) => sides.map((side) => () => run(browser, side, viewport, theme)))
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots))
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), await pair(board, row, `Alert, ${name}`))
await browser.close()

const inOrder = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(
    Object.keys(record)
      .sort((left, right) => place(left) - place(right))
      .map((key) => [key, record[key]!]),
  )
const kinds = ['text at 200%', 'more contrast', 'forced colors']
const place = (key: string) =>
  kinds.findIndex((kind) => key.startsWith(kind)) * order.length + order.findIndex((at) => key.endsWith(at))
writeFileSync(
  join(out, 'alert.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      page: inOrder(live),
      panel: inOrder(panels),
      media: inOrder(media),
    },
    null,
    1,
  )}\n`,
)

type Wanted = (shadcn: string, before: string, after: string) => boolean
/** Each value, with the sizes and themes that read alike on one line. */
function rows(records: Record<string, Record<string, Row<Reading>>>, wanted: Wanted) {
  let joined = new Map<string, string[]>()
  for (let [at, cases] of Object.entries(inOrder(records)))
    for (let [name, row] of Object.entries(cases))
      for (let property of Object.keys(row.shadcn!)) {
        let read = sides.map((side) => row[side]?.[property] ?? 'not there')
        if (!wanted(read[0]!, read[1]!, read[2]!)) continue
        let id = `${name} | ${property} | ${read.join(' | ')}`
        joined.set(id, [...(joined.get(id) ?? []), at])
      }
  let all = Object.keys(records).length
  return [...joined].map(([id, ats]) => `| ${ats.length === all ? 'all' : ats.join(', ')} | ${id} |`)
}
const matched: Wanted = (shadcn, before, after) => shadcn === after && before !== after
const same: Wanted = (shadcn, before, after) => shadcn === after && before === after
const different: Wanted = (shadcn, _before, after) => shadcn !== after
const table = (records: Record<string, Record<string, Row<Reading>>>, wanted: Wanted) => {
  let found = rows(records, wanted)
  if (found.length === 0) return ['None.', '']
  return [
    '| Size and theme | Alert | Property | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...found,
    '',
  ]
}
const section = (title: string, text: string, records: Record<string, Record<string, Row<Reading>>>) => [
  `## ${title}`,
  '',
  text,
  '',
  '### Changed, and the same as Nova now',
  '',
  ...table(records, matched),
  '### The same before and after',
  '',
  ...table(records, same),
  '### Still different from Nova',
  '',
  ...table(records, different),
]
const pages = Object.fromEntries(Object.entries(live).map(([at, row]) => [at, { 'Action example': row }]))
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Alert's action beside shadcn's Nova, before and after #1534",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('The Action example on its page', "Each site's own width and font.", pages),
    ...section(
      'Copies in one panel',
      `The same words in Inter, ${viewports.map(({ name, alert }) => `${alert}px wide for the ${name}`).join(' and ')}.`,
      panels,
    ),
    '## Text at 200%, more contrast and forced colors',
    '',
    `[alert.json](alert.json) holds every value. The table shows where the text runs under the button or out of the alert.`,
    '',
    '| Setting | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- |',
    ...Object.entries(inOrder(media)).map(([at, cases]) => {
      let bad = (side: Side) =>
        Object.entries(cases)
          .filter(
            ([, row]) => row[side]!['text under the button'] === 'yes' || row[side]!['runs out of the alert'] === 'yes',
          )
          .map(([name]) => name)
          .join('; ') || 'none'
      return `| ${at} | ${sides.map(bad).join(' | ')} |`
    }),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
