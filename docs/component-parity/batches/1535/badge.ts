// Compares Badge's icons and spinners on shadcn's page, in Nova, with two
// RemixCN builds, the one before #1535 and the one after it: the padding, and
// where the text and the icon paint, a wrapped label, each variant's hover as
// a link, forced colors, what assistive technology gets, the icons' drawings,
// and pictures. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1535/badge.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes badge.json, summary.md and pairs/.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, openDemo, settle, showTheme, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ViewportName } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
const { before, after, out: target } = values
if (!before || !after || !target) throw new Error('Name --before, --after and --out')
const out = resolve(target)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }
const siteOf = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')

const badgeSpec = specs.find(({ name }) => name === 'badge')!
const styleSpec = styleSpecs.find(({ name }) => name === 'badge')!
const withIcons = badgeSpec.examples.filter(({ id }) => ['with-icon', 'with-spinner', 'link', 'rtl'].includes(id))
const variants = badgeSpec.examples.find(({ id }) => id === 'variants')!
const longText = 'Waiting for the customer to confirm the new billing address'

type Table = Record<string, Row>
const tables = {
  geometry: {} as Table,
  wrapped: {} as Table,
  hover: {} as Table,
  forced: {} as Table,
  semantics: {} as Table,
  drawings: {} as Table,
}
const shots: Record<string, Partial<Record<Side, Buffer[]>>> = {}
const builds = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const board = await browser.newPage()
const cache = createFileCache()

async function openPage(side: Side, viewport: ViewportName, media: { forced?: boolean; contrast?: boolean } = {}) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    deviceScaleFactor: 3,
    reducedMotion: 'reduce',
    forcedColors: media.forced ? 'active' : 'none',
    contrast: media.contrast ? 'more' : 'no-preference',
    hasTouch: viewport === 'mobile',
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  context.setDefaultTimeout(15_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let path = side === 'shadcn' ? styleSpec.shadcnPath : styleSpec.remixcnPath
  let { page, html } = await openDemo(context, siteOf(side), new URL(path, origins[side]).href, styleSpec)
  if (side === 'shadcn') builds.add(html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  return page
}

/** Marks an example's preview and gives a selector for its badges. */
async function findBadges(page: Page, side: Side, example: (typeof withIcons)[number]) {
  let mark = `data-example-${example.id}`
  let presence = await locatePreview(page, example[siteOf(side)]!, mark, '[data-slot="badge"]')
  if (presence !== 'found') throw new Error(`no example ${example.id}`)
  await page
    .locator(`[${mark}] [data-slot="badge"]`)
    .first()
    .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  return `[${mark}] [data-slot="badge"]`
}

/** Where a badge's text and icon paint inside it, with a turning spinner read at rest. */
function readBadges(page: Page, badges: string) {
  return page.locator(badges).evaluateAll((elements) =>
    elements
      .filter((element) => element.querySelector('svg'))
      .map((element) => {
        let svg = element.querySelector('svg')!
        for (let animation of svg.getAnimations()) animation.cancel()
        let round = (value: number) => `${Math.round(value * 100) / 100}px`
        let style = getComputedStyle(element)
        let box = element.getBoundingClientRect()
        let icon = svg.getBoundingClientRect()
        let range = document.createRange()
        range.selectNodeContents([...element.childNodes].find((node) => node.nodeType === 3 && node.nodeValue!.trim())!)
        let text = range.getBoundingClientRect()
        let iconFirst = icon.left < text.left
        let leads = iconFirst === (style.direction === 'ltr')
        let [first, last] = iconFirst ? [icon, text] : [text, icon]
        return {
          name: `${element.textContent!.trim()}, icon ${leads ? 'first' : 'last'}${style.direction === 'rtl' ? ', right to left' : ''}`,
          geometry: [
            `padding ${style.padding}`,
            `${round(box.height)} tall`,
            `left edge to ${iconFirst ? 'icon' : 'text'} ${round(first.left - box.left)}`,
            `gap ${round(last.left - first.right)}`,
            `${iconFirst ? 'text' : 'icon'} to right edge ${round(box.right - last.right)}`,
            `icon ${round(icon.width)} by ${round(icon.height)}, ${round(icon.top - box.top)} from the top`,
            `text's middle ${round(text.top + text.height / 2 - box.top)} from the top`,
          ].join('; '),
          semantics: [
            `role ${svg.getAttribute('role') ?? 'none'}`,
            `name ${svg.getAttribute('aria-label') ?? 'none'}`,
            svg.getAttribute('aria-hidden') === 'true' ? 'hidden' : 'exposed',
          ].join(', '),
          drawing: [...svg.children].map((shape) => shape.getAttribute('d')).join(' '),
        }
      }),
  )
}

/** Gives the first badge of With Icon a long label in 140px, as it is and with the reference's block padding. */
function readWrapped(page: Page, badges: string) {
  return page
    .locator(badges)
    .first()
    .evaluate((element, longText) => {
      let row = element.parentElement!
      let text = [...element.childNodes].find((node) => node.nodeType === 3)!
      let height = () => `${element.getBoundingClientRect().height}px`
      element.style.paddingBlock = '2px'
      let padded = height()
      element.style.paddingBlock = ''
      text.nodeValue = longText
      row.style.width = '140px'
      let box = element.getBoundingClientRect()
      let label = document.createRange()
      label.selectNodeContents(text)
      let words = label.getBoundingClientRect()
      let read = `${Math.round(box.width)}px wide, ${box.height}px tall; its text ${Math.round(words.width)}px by ${Math.round(words.height)}px`
      element.style.paddingBlock = '2px'
      let paddedWrapped = height()
      element.style.paddingBlock = ''
      element.style.whiteSpace = 'normal'
      let forced = `${height()} tall for text of ${label.getBoundingClientRect().height}px`
      element.style.whiteSpace = ''
      return { read, padded, paddedWrapped, forced }
    }, longText)
}

/** Paints a color over others, as the browser does, and gives the byte values. */
function paint(page: Page, colors: string[]) {
  return page.evaluate((colors) => {
    let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
    let context = canvas.getContext('2d')!
    for (let color of colors) {
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
    }
    return Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3))
  }, colors)
}

function contrast(one: number[], other: number[]) {
  let light = (color: number[]) =>
    color
      .map((byte) => byte / 255)
      .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
      .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
  let [low, high] = [light(one), light(other)].sort((a, b) => a - b)
  return Math.round(((high + 0.05) / (low + 0.05)) * 100) / 100
}

/** Puts each variant's badge on a link, as a caller does, and reads it at rest and under the mouse. */
async function readHover(page: Page, side: Side, theme: string, badges: string) {
  let names = await page.locator(badges).evaluateAll((elements) =>
    elements.map((element) => {
      let link = document.createElement('a')
      for (let { name, value } of element.attributes) link.setAttribute(name, value)
      link.href = '#hovered'
      link.textContent = element.textContent
      element.replaceWith(link)
      return link.textContent!
    }),
  )
  for (let [index, name] of names.entries()) {
    let link = page.locator(badges).nth(index)
    let read = async () => {
      let { behind, fill, text } = await link.evaluate((element) => {
        let behind: string[] = []
        for (let parent = element.parentElement; parent; parent = parent.parentElement)
          behind.unshift(getComputedStyle(parent).backgroundColor)
        let { backgroundColor, color } = getComputedStyle(element)
        return { behind, fill: backgroundColor, text: color }
      })
      let painted = await paint(page, [...behind, fill])
      return { fill: painted, text: await paint(page, [...behind, fill, text]) }
    }
    await page.mouse.move(0, 0)
    await page.waitForTimeout(300)
    let rest = await read()
    await link.hover()
    await page.waitForTimeout(300)
    let over = await read()
    let show = (color: number[]) => `rgb(${color.join(', ')})`
    let change = (one: number[], other: number[]) =>
      one.join() === other.join() ? `${show(one)}, no change` : `${show(one)} to ${show(other)}`
    put(
      tables.hover,
      `${name}, ${theme}`,
      side,
      `fill ${change(rest.fill, over.fill)}; text ${change(rest.text, over.text)}; ${contrast(over.fill, over.text)}:1`,
    )
    if (name === 'Outline' && themeNames.some((one) => one === theme))
      ((shots[`hover ${theme}`] ??= {})[side] ??= []).push(await page.screenshot({ clip: await clipOf(page, badges) }))
  }
}

/** The box around an example's badges, with room for the edge. */
async function clipOf(page: Page, badges: string, least = 200) {
  let boxes = await page.locator(badges).evaluateAll((elements) =>
    elements.map((element) => {
      let { left, right, top, bottom } = element.getBoundingClientRect()
      return { left, right, top, bottom }
    }),
  )
  let left = Math.min(...boxes.map((box) => box.left))
  let right = Math.max(...boxes.map((box) => box.right))
  let top = Math.min(...boxes.map((box) => box.top))
  let bottom = Math.max(...boxes.map((box) => box.bottom))
  let width = Math.max(least, right - left + 16)
  return { x: Math.max(0, (left + right - width) / 2), y: top - 8, width, height: bottom - top + 16 }
}

async function readSide(side: Side, viewport: ViewportName) {
  let page = await openPage(side, viewport)
  for (let theme of themeNames) {
    await showTheme(page, theme)
    let pictures: Buffer[] = []
    for (let example of withIcons) {
      let badges = await findBadges(page, side, example)
      for (let badge of await readBadges(page, badges)) {
        put(tables.geometry, `${example.title}: ${badge.name} (${viewport} ${theme})`, side, badge.geometry)
        put(tables.semantics, `${example.title}: ${badge.name}`, side, badge.semantics)
        put(tables.drawings, `${example.title}: ${badge.name}`, side, badge.drawing)
      }
      pictures.push(await page.screenshot({ clip: await clipOf(page, badges), animations: 'disabled' }))
    }
    ;(shots[`${viewport} ${theme}`] ??= {})[side] = pictures
  }
  await showTheme(page, 'light')
  let badges = await findBadges(page, side, withIcons[0])
  let wrapped = await readWrapped(page, badges)
  put(tables.wrapped, `Long label in 140px (${viewport})`, side, wrapped.read)
  put(tables.wrapped, `The same, told to wrap (${viewport})`, side, wrapped.forced)
  put(tables.wrapped, `One line with 2px block padding (${viewport})`, side, wrapped.padded)
  put(tables.wrapped, `Long label with 2px block padding (${viewport})`, side, wrapped.paddedWrapped)
  await settle(page)
  ;(shots[`long label ${viewport} light`] ??= {})[side] = [
    await page.screenshot({ clip: await clipOf(page, `${badges} >> nth=0`, 200) }),
  ]
  await page.context().close()
}

async function readVariants(side: Side, more: boolean) {
  let page = await openPage(side, 'desktop', { contrast: more })
  for (let theme of themeNames) {
    await showTheme(page, theme)
    await readHover(page, side, more ? `${theme}, more contrast` : theme, await findBadges(page, side, variants))
  }
  await page.context().close()
}

async function readForced(side: Side) {
  let page = await openPage(side, 'desktop', { forced: true })
  for (let example of withIcons) {
    let found = await page.locator(await findBadges(page, side, example)).evaluateAll((elements) =>
      elements
        .filter((element) => element.querySelector('svg'))
        .map((element) => {
          let { borderTopWidth, borderTopStyle, borderTopColor } = getComputedStyle(element)
          return [
            element.textContent!.trim(),
            `${borderTopWidth} ${borderTopStyle} ${borderTopColor}, ${element.getBoundingClientRect().height}px tall`,
          ]
        }),
    )
    for (let [name, border] of found) put(tables.forced, `${example.title}: ${name}`, side, border)
  }
  await page.context().close()
}

const jobs = [
  ...sides.flatMap((side) => viewportNames.map((viewport) => () => readSide(side, viewport))),
  ...sides.flatMap((side) => [false, true].map((more) => () => readVariants(side, more))),
  ...sides.map((side) => () => readForced(side)),
]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)

/** Draws each side's pictures below each other, one column a side, the same example at the same height. */
async function draw(caption: string, columns: { title: string; pictures: Buffer[] }[]) {
  let data = await board.evaluate(
    async ({ caption, columns }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let loaded = await Promise.all(columns.map(({ pictures }) => Promise.all(pictures.map(load))))
      let tops = [84]
      for (let index of loaded[0].keys())
        tops.push(tops[index] + Math.max(...loaded.map((images) => images[index].height)) + 24)
      let width = Math.max(...loaded.flat().map((image) => image.width))
      let canvas = Object.assign(document.createElement('canvas'), {
        width: 24 + loaded.length * (width + 24),
        height: tops.at(-1)!,
      })
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, 24, 32)
      context.font = '22px sans-serif'
      for (let [column, images] of loaded.entries()) {
        let left = 24 + column * (width + 24)
        context.fillText(columns[column].title, left, 68)
        for (let [index, image] of images.entries()) context.drawImage(image, left, tops[index])
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption,
      columns: columns.map(({ title, pictures }) => ({
        title,
        pictures: pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1], 'base64')
}

for (let [name, row] of Object.entries(shots)) {
  let picture = await draw(
    `Badge, ${name}, at three times its size`,
    sides.map((side) => ({ title: titles[side], pictures: row[side]! })),
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
}
await browser.close()

const sorted = Object.fromEntries(
  Object.entries(tables).map(([name, table]) => [
    name,
    Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1))),
  ]),
) as typeof tables
const reference = `${origins.shadcn}${styleSpec.shadcnPath}`
writeFileSync(
  join(out, 'badge.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...sorted,
    },
    null,
    1,
  )}\n`,
)

const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let rows = Object.entries(table).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  let header = ['Where', ...sides.map((side) => titles[side])]
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
// A badge that reads the same in every window and theme gets one row.
const folded: Table = {}
for (let name of new Set(Object.keys(sorted.geometry).map((name) => name.replace(/ \([^)]+\)$/, '')))) {
  let rows = Object.entries(sorted.geometry).filter(([one]) => one.startsWith(`${name} (`))
  if (new Set(rows.map(([, row]) => sides.map((side) => row[side]).join('|'))).size === 1) folded[name] = rows[0][1]
  else Object.assign(folded, Object.fromEntries(rows))
}
const same = Object.fromEntries(
  Object.entries(sorted.drawings).map(([name, row]) => [
    name,
    {
      shadcn: "Lucide's",
      before: row.before === row.shadcn ? "Lucide's" : 'Another drawing',
      after: row.after === row.shadcn ? "Lucide's" : 'Another drawing',
    },
  ]),
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Badge's icons beside shadcn's Nova, before and after #1535",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section(
      'Padding, and where the text and the icon paint',
      'Distances are from the outside of the border. The left edge is the physical one, also in right-to-left text. A row names a window and theme only where they differ.',
      folded,
    ),
    ...section(
      'A long label',
      "With Icon's first badge, with other text in a row 140px wide. The last two show what the reference's block padding would do, set on the badge as an inline style.",
      sorted.wrapped,
    ),
    ...section(
      'Each variant as a link under the mouse',
      "Each badge of Variants, put on a link. Fills and text are as painted over the preview. The last number is the text's contrast while hovered.",
      sorted.hover,
    ),
    ...section('Forced colors', 'The border and height of each badge with an icon.', sorted.forced),
    ...section('What assistive technology gets', "Each icon's or spinner's own role and name.", sorted.semantics),
    ...section("The icons' drawings", "Whether each icon's paths equal the ones shadcn's page draws.", same),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
