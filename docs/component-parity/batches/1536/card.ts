// Compares Card on shadcn's page, in Nova, with two RemixCN builds, the one
// before #1536 and the one after it: every difference the comparison recorded
// for the issue, what still differs, the card's edge as painted, also in
// forced colors, and pictures of every example. The values come from the
// folders parity:styles leaves in --out. The pictures and edges are read in
// headless Chromium. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1536/card.ts --before <origin> --after <origin> --measured-before <dir> --measured-after <dir> --out <dir> [--before-ref <build>] [--after-ref <build>]
// The first folder also holds shadcn's measurements. It writes card.json, summary.md and pairs/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { Locate } from '../../specs.ts'
import { createFileCache, openDemo, settle, showTheme, viewportSizes } from '../../style-capture.ts'
import { flatten, readRecord, reasonOf, refreshRecord, themeNames, viewportNames } from '../../style-records.ts'
import type { Combo, SideStyles, StyleRecord } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'
import { recommendationOf, rowId } from '../../style-table.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'measured-before': { type: 'string' },
    'measured-after': { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
const { before, after, out: target } = values
const [measuredBefore, measuredAfter] = [values['measured-before'], values['measured-after']]
if (!before || !after || !measuredBefore || !measuredAfter || !target)
  throw new Error('Name --before, --after, --measured-before, --measured-after and --out')
const out = resolve(target)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before, after }
const siteOf = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')

// The recorded differences the issue names, Card's and the two of Skeleton's Card.
const issued = {
  card: 'ee206 b0177 8303e b5617 89867 07082 11388 f7b09 47c52 0c128 5212a e6a7b'.split(' '),
  skeleton: 'd3e4d 04c80'.split(' '),
}
// The frames' own differences on Card's page, which #1482 repaired.
const framed = '92fe0 188bd 00d66 c7f01 a7272 ce723 6ed6d e34f8 3b0a2'.split(' ')

// Why the differences stay whose records don't say it yet, or still wait for this issue.
const border =
  "Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height"
const picture = "Keep: the border makes the picture 2px narrower, so it's 1.1px shorter at 16:9"
const outline = 'Keep, row 5: the 2px focus outline, which forced colors keep'
const settled: Record<string, string> = {
  'card-ee206': border,
  'card-92fe0': border,
  'card-07082': border,
  'card-0c128': border,
  'card-11388': border,
  'card-5212a': border,
  'card-f7b09': picture,
  'card-e6a7b': picture,
  'skeleton-d3e4d': picture,
  'skeleton-04c80': picture,
  'card-2af49': 'Keep, from #1491: the height is a minimum, so the text gets the room',
  'card-e0cd0': "Keep, row 14: the small button's height is a minimum, so a long label can wrap",
  'card-ae604': outline,
  'card-15f1a': outline,
  'card-8e582': outline,
  'card-53a7d': outline,
}

function measured(component: string, side: Side): SideStyles {
  let folder = side === 'after' ? measuredAfter! : measuredBefore!
  return JSON.parse(readFileSync(join(folder, `${component}.${siteOf(side)}.json`), 'utf8')).styles
}

/** What each side measures at the places of a recorded difference. */
function readPlaces(component: string, id: string) {
  let difference = readRecord(component).differences.find((one) => rowId(component, one) === `${component}-${id}`)
  if (!difference) throw new Error(`${component} has no recorded difference ${id}`)
  let { property, viewports, themes, at } = difference
  let combos = viewports.flatMap((viewport) => themes.map((theme): Combo => `${viewport}-${theme}`))
  let places = at.map((place) => place.split(' · ') as [string, string])
  let covers = (state: string, part: string) =>
    places.some(([wantedState, wantedPart]) => {
      let except = wantedState.startsWith('* except ') ? wantedState.slice(9).split(', ') : []
      let states = wantedState.startsWith('*') ? !except.includes(state) : wantedState === state
      return states && (wantedPart === part || wantedPart === part.split(': ')[0])
    })
  let read = (side: Side) => {
    let found = [...flatten(measured(component, side)).values()].filter(
      (cell) => cell.property === property && combos.includes(cell.combo) && covers(cell.state, cell.part),
    )
    return [...new Set(found.map(({ value }) => value))].join(', ') || 'not there'
  }
  let row: Row = { shadcn: read('shadcn'), before: read('before'), after: read('after') }
  let where = at.join('; ').replaceAll('* · ', 'every example · ')
  return { id: `${component}-${id}`, where, at: viewports.join(' and '), property, recorded: difference.remixcn, row }
}

/** A reason's name and what it recommends, or that nobody gave one. */
function recordedReason(record: StyleRecord, name: string) {
  let reason = reasonOf(record, name)
  return reason ? `${recommendationOf(reason) === 'keep' ? 'Keep' : 'Fix'}: \`${name}\`` : 'Unreviewed'
}

/** What still differs once every page is measured again, with the reasons the records already give. */
function readRemaining(component: string, side: Side) {
  let record = readRecord(component)
  let next = refreshRecord(record, record, measured(component, 'shadcn'), measured(component, side))
  return next.differences
    .filter(({ at }) => component === 'card' || at.some((place) => place.startsWith('Card · ')))
    .map((difference) => ({
      id: rowId(component, difference),
      reason: settled[rowId(component, difference)] ?? recordedReason(record, difference.reason),
      where: difference.at.join('; ').replaceAll('* · ', 'every example · '),
      at: `${difference.viewports.join(' and ')}, ${difference.themes.join(' and ')}`,
      property: difference.property,
      shadcn: difference.shadcn,
      remixcn: difference.remixcn,
    }))
}

const card = specs.find(({ name }) => name === 'card')!
const shared = card.examples.filter(({ shadcn, remixcn }) => shadcn && remixcn)
const own = card.examples.filter(({ shadcn }) => !shadcn)
const loading = specs.find(({ name }) => name === 'skeleton')!.examples.find(({ id }) => id === 'card')!

const edges: Record<string, Row> = {}
const inputs: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer[]>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const board = await browser.newPage()
const cache = createFileCache()

async function openPage(side: Side, component: string, viewport: (typeof viewportNames)[number], forced = false) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    forcedColors: forced ? 'active' : 'none',
    hasTouch: viewport === 'mobile',
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  context.setDefaultTimeout(15_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let spec = styleSpecs.find(({ name }) => name === component)!
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let { page, html } = await openDemo(context, siteOf(side), new URL(path, origins[side]).href, spec)
  if (side === 'shadcn') builds.add(html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  return page
}

/** Marks an example's preview and gives its card. */
async function findCard(page: Page, id: string, locate: Locate) {
  let mark = `data-example-${id}`
  if ((await locatePreview(page, locate, mark, '[data-slot="card"]')) !== 'found') throw new Error(`no example ${id}`)
  let found = page.locator(`[${mark}] [data-slot="card"]`).first()
  await found.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  return found
}

async function clipOf(found: Locator, width: number) {
  let box = (await found.boundingBox())!
  let left = Math.max(0, box.x + box.width / 2 - width / 2)
  return { x: left, y: Math.max(0, box.y - 12), width, height: box.height + 24 }
}

/** The colors on a line from 4px outside the card's side to 4px inside it, two pixels for each CSS pixel. */
async function readEdge(page: Page, found: Locator) {
  let box = (await found.boundingBox())!
  let source = await page.screenshot({ clip: { x: box.x - 4, y: box.y + box.height / 2, width: 8, height: 1 } })
  let colors = await board.evaluate(
    async (data) => {
      let image = new Image()
      image.src = data
      await image.decode()
      let canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      return Array.from({ length: image.width }, (_, x) => context.getImageData(x, 0, 1, 1).data.slice(0, 3).join())
    },
    `data:image/png;base64,${source.toString('base64')}`,
  )
  // The run between the page behind the card and the card itself.
  let [outside, inside] = [colors[0], colors.at(-1)]
  let first = colors.findIndex((color) => color !== outside)
  if (first < 0) return 'no edge'
  let last = colors.findLastIndex((color) => color !== inside)
  if (last < first) return 'no edge'
  let line = [...new Set(colors.slice(first, last + 1))].map((color) => `rgb(${color.replaceAll(',', ', ')})`)
  return `${(last - first + 1) / 2}px ${line.join(' and ')}, ${first < 8 ? 'outside' : 'inside'} the box`
}

async function readCards(side: Side, viewport: (typeof viewportNames)[number]) {
  let page = await openPage(side, 'card', viewport)
  let width = viewport === 'desktop' ? 420 : 300
  for (let theme of themeNames) {
    let at = `${viewport} ${theme}`
    await showTheme(page, theme)
    let pictures: Buffer[] = []
    for (let example of shared) {
      let found = await findCard(page, example.id, example[siteOf(side)]!)
      if (example.id === 'lead') (edges[`${at}`] ??= {})[side] = await readEdge(page, found)
      pictures.push(await page.screenshot({ clip: await clipOf(found, width) }))
    }
    ;(shots[at] ??= {})[side] = pictures
    if (side === 'shadcn') continue
    let ownPictures: Buffer[] = []
    for (let example of own) {
      let found = await findCard(page, example.id, example.remixcn!)
      ownPictures.push(await page.screenshot({ clip: await clipOf(found, viewport === 'desktop' ? 600 : 300) }))
      if (example.id !== 'with-form') continue
      let look = await found.locator('input').evaluate((input) => {
        let style = getComputedStyle(input)
        let gap = input.getBoundingClientRect().top - input.previousElementSibling!.getBoundingClientRect().bottom
        return `${input.getBoundingClientRect().height}px tall, ${style.borderTopLeftRadius} corners, ${gap}px under its label`
      })
      ;(inputs[at] ??= {})[side] = look
    }
    ;(shots[`own ${at}`] ??= {})[side] = ownPictures
  }
  await page.context().close()
}

async function readForced(side: Side) {
  let page = await openPage(side, 'card', 'desktop', true)
  let lead = shared[0]
  ;(edges['desktop, forced colors'] ??= {})[side] = await readEdge(
    page,
    await findCard(page, lead.id, lead[siteOf(side)]!),
  )
  await page.context().close()
}

async function readLoading(side: Side, viewport: (typeof viewportNames)[number]) {
  let page = await openPage(side, 'skeleton', viewport)
  for (let theme of themeNames) {
    await showTheme(page, theme)
    let found = await findCard(page, loading.id, loading[siteOf(side)]!)
    // The boxes pulse, so each picture takes them at the same moment.
    let clip = await clipOf(found, viewport === 'desktop' ? 420 : 300)
    ;(shots[`skeleton ${viewport} ${theme}`] ??= {})[side] = [await page.screenshot({ clip, animations: 'disabled' })]
  }
  await page.context().close()
}

const jobs = [
  ...sides.flatMap((side) => viewportNames.map((viewport) => () => readCards(side, viewport))),
  ...sides.flatMap((side) => viewportNames.map((viewport) => () => readLoading(side, viewport))),
  ...sides.map((side) => () => readForced(side)),
]
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)

/** Draws each side's pictures below each other, one column a side, the same example at the same height. */
async function draw(caption: string, columns: { title: string; pictures: Buffer[] }[]) {
  let data = await board.evaluate(
    async ({ caption, columns }) => {
      let loaded = await Promise.all(
        columns.map(({ pictures }) =>
          Promise.all(
            pictures.map(async (source) => {
              let image = new Image()
              image.src = source
              await image.decode()
              return image
            }),
          ),
        ),
      )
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
      return canvas.toDataURL('image/webp', 0.85)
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

const same: string[] = []
for (let [name, row] of Object.entries(shots)) {
  let shown = sides.filter((side) => row[side])
  let picture = await draw(
    `Card, ${name}`,
    shown.map((side) => ({ title: titles[side], pictures: row[side]! })),
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
  let names = name.startsWith('skeleton') ? [loading] : name.startsWith('own') ? own : shared
  let changed = names.filter((_, index) => !row.before![index].equals(row.after![index])).map(({ title }) => title)
  same.push(`| ${name} | ${changed.join(', ') || 'none'} |`)
}
await browser.close()

const rows = [
  ...issued.card.map((id) => readPlaces('card', id)),
  ...framed.map((id) => readPlaces('card', id)),
  ...issued.skeleton.map((id) => readPlaces('skeleton', id)),
]
const remaining = [...readRemaining('card', 'after'), ...readRemaining('skeleton', 'after')]
const inOrder = (table: Record<string, Row>) =>
  Object.fromEntries(
    Object.keys(table)
      .sort()
      .map((name) => [name, table[name]]),
  )
writeFileSync(
  join(out, 'card.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${origins.shadcn}${card.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      recorded: rows,
      edges: inOrder(edges),
      inputs: inOrder(inputs),
      remaining,
    },
    null,
    1,
  )}\n`,
)

const cell = (text = '-') => text.replaceAll('|', '\\|')
const line = (...cells: (string | undefined)[]) => `| ${cells.map(cell).join(' | ')} |`
const table = (header: string[], lines: string[]) => [line(...header), line(...header.map(() => '---')), ...lines, '']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Card beside shadcn's Nova, before and after #1536",
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}${card.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Light and dark read the same unless a row names one.`,
    '',
    '## The recorded differences',
    '',
    'Recorded is what RemixCN had when the comparison was made.',
    '',
    ...table(
      ['ID', 'Where', 'Window', 'Property', 'shadcn Nova', 'Recorded', 'Before', 'After'],
      rows.map(({ id, where, at, property, recorded, row }) =>
        line(id, where, at, property, row.shadcn, recorded, row.before, row.after),
      ),
    ),
    "## The card's edge, as painted",
    '',
    "Read from the pixels across the side of the login card, at two for each CSS pixel. shadcn's ring lies outside the card's box, RemixCN's border inside it.",
    '',
    ...table(
      ['Window', 'shadcn Nova', 'Before', 'After'],
      Object.entries(inOrder(edges)).map(([name, row]) => line(name, row.shadcn, row.before, row.after)),
    ),
    '## The input of With form, an example only RemixCN has',
    '',
    ...table(
      ['Window', 'Before', 'After'],
      Object.entries(inOrder(inputs)).map(([name, row]) => line(name, row.before, row.after)),
    ),
    '## Examples whose picture changed between before and after',
    '',
    ...table(['Pictures', 'Examples'], same.sort()),
    '## What still differs',
    '',
    "Every difference of Card's page and of Skeleton's Card example after the change, with why it stays. A name in code is a reason of [`style-reasons.json`](../../../style-reasons.json) or of Card's [record](../../../styles/card.json).",
    '',
    ...table(
      ['ID', 'Where', 'Window and theme', 'Property', 'shadcn Nova', 'RemixCN', 'Reason'],
      remaining.map((one) => line(one.id, one.where, one.at, one.property, one.shadcn, one.remixcn, one.reason)),
    ),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
