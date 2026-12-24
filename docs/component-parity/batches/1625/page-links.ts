// Compares the footer of Data Table's examples on shadcn's live page with two
// RemixCN builds, the one before #1625 and the one after it, in headless
// Chromium. It measures the row of Previous and Next in every example with
// pages, presses the links by mouse, touch and keyboard to both ends, reads
// large text in both directions, and follows the links of the test fixture's
// table in the URL without JavaScript. It reaches ui.shadcn.com, so no check
// lane runs it.
//
// Usage: node docs/component-parity/batches/1625/page-links.ts --before <origin> --after <origin> --before-table <origin> --after-table <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes page-links.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

import { settle } from '../../style-capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-table': { type: 'string' },
    'after-table': { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values['before-table'] || !values['after-table'] || !values.out)
  throw new Error('Name --before, --after, --before-table, --after-table and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Table = Record<string, Partial<Record<Side, string>>>
const builds = ['before', 'after'] as const
type Build = (typeof builds)[number]
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const pages: Record<Side, string> = {
  shadcn: new URL('/docs/components/base/data-table', values.shadcn).href,
  before: new URL('/docs/components/data-table/', values.before).href,
  after: new URL('/docs/components/data-table/', values.after).href,
}
const tables: Record<Build, string> = { before: values['before-table'], after: values['after-table'] }
const themes = ['light', 'dark'] as const
const viewports = [
  { name: '1280×800', file: 'desktop', width: 1280, height: 800, touch: false },
  { name: '390×844', file: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const examples = {
  DataTableDemo: 'Lead',
  DataTableControlled: 'Controlled',
  DataTableServer: 'Server',
  DataTableInTheUrl: 'In the URL',
  DataTableStates: 'States',
  DataTableRtl: 'Right to left',
} as const
type Example = keyof typeof examples
const names = Object.keys(examples) as Example[]
/** shadcn's page has two examples with a footer. */
const shared: readonly Example[] = ['DataTableDemo', 'DataTableRtl']

const sizes: Table = {}
const looks: Table = {}
const presses: Table = {}
const large: Table = {}
const withoutScript: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const deployments = new Set<string>()
const put = <Value>(
  table: Record<string, Partial<Record<Side, Value>>>,
  name: string,
  side: Side,
  value: NoInfer<Value>,
) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

async function loadInter(page: Page) {
  await page.evaluate(async (file) => {
    let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
    document.fonts.add(await face.load())
    await document.fonts.ready
  }, inter)
}

async function withPage(options: BrowserContextOptions, use: (page: Page) => Promise<void>) {
  let context = await browser.newContext({ deviceScaleFactor: 2, reducedMotion: 'reduce', ...options })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(15_000)
    await use(page)
  } finally {
    await context.close()
  }
}

/** Opens a page, up to four times, since the live site now and then leaves a request without an answer. */
async function visit(page: Page, url: string) {
  for (let attempt = 1; ; attempt++) {
    let response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 10_000 }).catch((error: unknown) => {
      if (attempt === 4) throw error
    })
    if (response?.ok()) return response
    if (response) throw new Error(`${url}: ${response.status()}`)
  }
}

/** Opens a side's Data Table page and marks the table of each example that has a footer. */
async function withDocs(side: Side, options: BrowserContextOptions, use: (page: Page) => Promise<void>) {
  await withPage(options, async (page) => {
    let response = await visit(page, pages[side])
    if (side === 'shadcn') {
      deployments.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
      await page.locator('.preview button', { hasText: 'السابق' }).waitFor()
      await page.waitForFunction(() => [...document.styleSheets].length > 0 && document.fonts.status === 'loaded')
      // shadcn's page hydrates its previews without a mark to wait for.
      await page.waitForTimeout(2000)
    } else {
      await loadInter(page)
      for (let name of names)
        await page.locator(`[data-docs-example="${name}"] [data-docs-preview]:not(:has([inert]))`).first().waitFor()
    }
    let found = await page.evaluate(
      ({ shared, names }) => {
        let marked = (element: Element | null | undefined, name: string) => {
          element?.setAttribute('data-measured', name)
          return element ? name : ''
        }
        if (!document.querySelector('[data-docs-example]')) {
          let previews = [...document.querySelectorAll('.preview')].filter((preview) =>
            [...preview.querySelectorAll('button')].some((button) =>
              /^(Previous|السابق)$/.test(button.textContent.trim()),
            ),
          )
          return previews.map((preview, index) => marked(preview.firstElementChild, shared[index] ?? 'unknown'))
        }
        return names.map((name) =>
          marked(
            document.querySelector(`[data-docs-example="${name}"] [data-slot="data-table"]:has([data-page-link])`),
            name,
          ),
        )
      },
      { shared, names },
    )
    let wanted = side === 'shadcn' ? shared : names
    if (found.join() !== wanted.join()) throw new Error(`${side} shows ${found.join() || 'no data table'}`)
    await settle(page)
    await use(page)
  })
}

const tableOf = (page: Page, name: Example) => page.locator(`[data-measured="${name}"]`)

/** Runs in the page: where Previous and Next sit in their row and in the footer, in CSS pixels, and how they look. */
function readFooter(table: Element) {
  let links = [...table.querySelectorAll<HTMLElement>('[data-page-link], button')].filter((link) =>
    /^(Previous|Next|السابق|التالي)$/.test(link.textContent.trim()),
  )
  if (links.length !== 2) throw new Error(`Found ${links.length} page links`)
  let row = links[0]!.closest<HTMLElement>('[data-slot="pagination-content"]') ?? links[0]!.parentElement!
  let footer = row.closest<HTMLElement>('[data-slot="data-table-footer"]') ?? row.parentElement!
  let round = (value: number) => Math.round(value * 100) / 100 || 0
  let [previous, next] = links.map((link) => link.getBoundingClientRect()) as [DOMRect, DOMRect]
  let [list, foot] = [row, footer].map((element) => element.getBoundingClientRect()) as [DOMRect, DOMRect]
  let clipped = links.some((link) => link.scrollWidth > link.clientWidth || link.scrollHeight > link.clientHeight)
  let place = (box: DOMRect) =>
    `${round(box.width)} × ${round(box.height)}, ${round(box.top - list.top)} below the row's top and ${round(list.bottom - box.bottom)} above its end`
  // The part of the footer beside the links: the page count where there is one, else the selected count.
  let words = footer.querySelector('[data-slot="data-table-page"]') ?? footer.firstElementChild!
  let text = words.getBoundingClientRect()
  let middle = (box: DOMRect) => box.top + box.height / 2
  let beside = text.bottom > previous.top && text.top < previous.bottom
  let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b})${a === 255 ? '' : ` at ${Math.round((a! / 255) * 100)}%`}`
  }
  let style = getComputedStyle(links[0]!)
  return {
    size: {
      row: `${round(list.width)} × ${round(list.height)}`,
      Previous: place(previous),
      Next: place(next),
      'between the links': `${round(Math.max(next.left - previous.right, previous.left - next.right))}`,
      footer: `${round(foot.width)} × ${round(foot.height)}`,
      'links below the middle of the words beside them': beside
        ? `${round(middle(previous) - middle(text))}`
        : 'no words beside them',
    },
    look: {
      border: `${style.borderTopWidth} ${rgb(style.borderTopColor)}`,
      corners: style.borderTopLeftRadius,
      fill: rgb(style.backgroundColor),
      text: `${style.fontSize}, ${rgb(style.color)}, opacity ${style.opacity}`,
      padding: `${style.paddingInlineStart} and ${style.paddingInlineEnd}`,
      cursor: style.cursor,
    },
    large: {
      row: `${round(list.height)} high${next.top >= previous.bottom ? ', a line each' : ''}`,
      links: `${round(previous.height)} and ${round(next.height)} high, words ${clipped ? 'cut off' : 'whole'}`,
      inside:
        Math.min(previous.left, next.left) >= foot.left - 0.5 &&
        Math.max(previous.right, next.right) <= foot.right + 0.5
          ? 'inside the footer'
          : 'past the footer',
    },
  }
}

/** Pictures an element, or its last pixels, with room around it. */
async function picture(page: Page, target: Locator, name: string, side: Side, last?: number) {
  // The middle of the window, so neither its edge nor a sticky header cuts the element.
  await target.evaluate(
    (element, end) => element.scrollIntoView({ block: end ? 'end' : 'center', behavior: 'instant' }),
    Boolean(last),
  )
  if (last) await page.evaluate(() => window.scrollBy({ top: 200, behavior: 'instant' }))
  await settle(page)
  let box = (await target.boundingBox())!
  let top = last ? box.y + box.height - last : box.y
  let clip = {
    x: Math.max(0, box.x - 12),
    y: Math.max(0, top - 12),
    width: box.width + 24,
    height: box.y + box.height - top + 24,
  }
  put(shots, name, side, await page.screenshot({ clip, animations: 'disabled' }))
}

/** Every example at rest, measured, with pictures of the ones both sites have. */
async function measure(side: Side, viewport: Viewport, theme: (typeof themes)[number]) {
  let { width, height, touch } = viewport
  await withDocs(side, { viewport: { width, height }, colorScheme: theme, hasTouch: touch }, async (page) => {
    for (let name of side === 'shadcn' ? shared : names) {
      let read = await tableOf(page, name).evaluate(readFooter)
      for (let [what, value] of Object.entries(read.size))
        put(sizes, `${examples[name]}, ${viewport.name} ${theme}: ${what}`, side, value)
      if (shared.includes(name))
        for (let [what, value] of Object.entries(read.look))
          put(looks, `${examples[name]}, ${viewport.name} ${theme}: ${what}`, side, value)
    }
    let at = `${viewport.file}-${theme}`
    await picture(page, tableOf(page, 'DataTableDemo'), `lead-${at}`, side)
    // The footer's 60px and the table's last row.
    for (let [name, file] of [
      ['DataTableDemo', 'lead-footer'],
      ['DataTableRtl', 'rtl-footer'],
    ] as const) {
      let table = tableOf(page, name)
      let footer =
        side === 'shadcn'
          ? table.locator('div:has(> div > button)').last()
          : table.locator('[data-slot="data-table-footer"]')
      await picture(page, footer, `${file}-${at}`, side, 100)
    }
    if (side === 'shadcn') return
    let paged = tableOf(page, 'DataTableControlled')
    await paged.locator('[data-page-link="next"]').focus()
    await page.keyboard.press('Shift')
    await picture(page, paged.locator('[data-slot="data-table-footer"]'), `focused-footer-${at}`, side)
  })
}

/** Where the paged example stands: its page, which links are off, and what holds focus. */
async function readPages(page: Page, scope: Locator) {
  let text = (await scope.locator('[data-slot="data-table-page"]').textContent())!.trim()
  let off = await scope
    .locator('[data-page-link][aria-disabled="true"]')
    .evaluateAll((links) => links.map((link) => link.textContent!.trim()).join(' and '))
  let focus = await page.evaluate(() => document.activeElement?.closest('[data-page-link]')?.textContent?.trim())
  return `${text}, ${off ? `${off} off` : 'both on'}, focus on ${focus ?? 'neither'}`
}

/** From the first page to the last and back, each press 1.5px inside the link's top or bottom edge. */
async function work(side: Build, how: 'mouse' | 'touch' | 'keyboard') {
  let { width, height } = viewports[how === 'touch' ? 1 : 0]
  await withDocs(side, { viewport: { width, height }, hasTouch: how === 'touch' }, async (page) => {
    let table = tableOf(page, 'DataTableControlled')
    let steps = [await readPages(page, table)]
    for (let [link, edge] of [
      ['next', 'top'],
      ['next', 'bottom'],
      ['next', 'top'],
      ['previous', 'top'],
      ['previous', 'bottom'],
      ['previous', 'top'],
    ] as const) {
      let target = table.locator(`[data-page-link="${link}"]`)
      let name = link === 'next' ? 'Next' : 'Previous'
      if (how === 'keyboard') {
        await target.focus()
        // A link that is off has no href, so it takes no focus and there's nothing to press.
        if (!(await target.evaluate((element) => element === document.activeElement))) {
          steps.push(`${name} takes no focus: ${await readPages(page, table)}`)
          continue
        }
        await page.keyboard.press('Enter')
      } else {
        await target.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
        let box = (await target.boundingBox())!
        let [x, y] = [box.x + box.width / 2, edge === 'top' ? box.y + 1.5 : box.y + box.height - 1.5]
        await (how === 'touch' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      }
      await settle(page)
      steps.push(`${name}: ${await readPages(page, table)}`)
    }
    steps.forEach((step, index) => put(presses, `${how}, ${index ? `press ${index}` : 'at first'}`, side, step))
    put(presses, `${how}, the page`, side, page.url() === pages[side] ? 'stays' : `went to ${page.url()}`)
  })
}

/** Text at 200% on a phone and on a 320px window. */
async function enlarge(side: Side, width: 320 | 390) {
  await withDocs(side, { viewport: { width, height: 844 }, hasTouch: true }, async (page) => {
    await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
    await settle(page)
    for (let name of side === 'shadcn' ? shared : names) {
      let read = await tableOf(page, name).evaluate(readFooter)
      put(large, `${examples[name]}, ${width}px`, side, Object.values(read.large).join('; '))
    }
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    put(large, `The page, ${width}px`, side, wide ? 'scrolls sideways' : 'fits')
  })
}

/** The fixture's table in the URL, without JavaScript: real links to the last page and back. */
async function follow(side: Build, viewport: Viewport) {
  let { width, height, touch } = viewport
  await withPage({ viewport: { width, height }, hasTouch: touch, javaScriptEnabled: false }, async (page) => {
    await page.goto(new URL('/payments?size=10', tables[side]).href)
    let table = page.locator('[data-slot="data-table"]')
    let note = async (step: string) => {
      let { row, Previous, Next } = (await table.evaluate(readFooter)).size
      let { pathname, search } = new URL(page.url())
      put(
        withoutScript,
        `${viewport.name}, ${step}`,
        side,
        `${pathname}${search}; ${(await readPages(page, table)).replace(/, focus.*/, '')}; row ${row}; Previous ${Previous}; Next ${Next}`,
      )
    }
    await note('1, first page')
    let last = Number((await table.locator('[data-slot="data-table-page"]').textContent())!.match(/of (\d+)/)![1])
    let press = async (link: string, to: number) => {
      let target = table.locator(`[data-page-link="${link}"]`)
      await (touch ? target.tap() : target.click())
      await page.waitForURL((url) => Number(url.searchParams.get('page') ?? 1) === to)
    }
    for (let to = 2; to <= last; to++) await press('next', to)
    await note('2, Next to the last page')
    await press('previous', last - 1)
    await note('3, Previous')
  })
}

/** Draws the sides' pictures beside each other at one scale. */
async function draw(name: string, caption: string) {
  let page = await browser.newPage()
  try {
    let pictures = sides.flatMap((side) => {
      let source = shots[name]![side]
      return source ? [{ title: titles[side], source: source.toString('base64') }] : []
    })
    let data = await page.evaluate(
      async ({ pictures, caption }) => {
        let loaded = await Promise.all(
          pictures.map(async ({ title, source }) => {
            let image = new Image()
            image.src = `data:image/png;base64,${source}`
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, head] = [24, 84]
        let canvas = document.createElement('canvas')
        // Wide pictures stand below each other, narrow ones side by side.
        let stacked = loaded[0]!.image.width > 1000
        let sum = (of: (image: HTMLImageElement) => number) => loaded.reduce((total, { image }) => total + of(image), 0)
        let most = (of: (image: HTMLImageElement) => number) => Math.max(...loaded.map(({ image }) => of(image)))
        canvas.width = stacked ? most((image) => image.width) + 2 * gap : sum((image) => image.width + gap) + gap
        canvas.height = stacked
          ? 40 + sum((image) => image.height + 52) + gap
          : head + most((image) => image.height) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let [left, top] = [gap, 40]
        for (let { title, image } of loaded) {
          context.fillText(title, left, top + 28)
          context.drawImage(image, left, top + 44)
          if (stacked) top += image.height + 52
          else left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      { pictures, caption },
    )
    writeFileSync(join(out, 'pairs', `${name}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const jobsOf = (side: Side) => [
  ...viewports.flatMap((viewport) => themes.map((theme) => () => measure(side, viewport, theme))),
  ...([320, 390] as const).map((width) => () => enlarge(side, width)),
]
const pressesOf = (side: Build) => [
  ...(['mouse', 'touch', 'keyboard'] as const).map((how) => () => work(side, how)),
  ...viewports.map((viewport) => () => follow(side, viewport)),
]
const inParallel = (work: Array<() => Promise<void>>, lanes: number) =>
  Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let job = work.shift(); job; job = work.shift()) await job()
    }),
  )
// Few copies of the live page at once, so it answers in time.
await Promise.all([
  inParallel(jobsOf('shadcn'), 2),
  inParallel(
    builds.flatMap((side) => [...jobsOf(side), ...pressesOf(side)]),
    5,
  ),
])
await inParallel(
  Object.keys(shots).map((name) => () => draw(name, `Data Table, ${name.replaceAll('-', ' ')}, at twice its size`)),
  6,
)
await browser.close()

const sorted = (table: Table): Table =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1)))
const readings = { sizes, looks, presses, large, withoutScript }
writeFileSync(
  join(out, 'page-links.json'),
  `${JSON.stringify(
    {
      captured,
      reference: pages.shadcn,
      builds: { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] },
      ...Object.fromEntries(Object.entries(readings).map(([name, table]) => [name, sorted(table)])),
    },
    null,
    1,
  )}\n`,
)

const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let rows = Object.entries(sorted(table)).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  let header = ['Where', ...sides.map((side) => titles[side])]
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Data Table's page links beside shadcn's, before and after #1625",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${[...deployments].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('Sizes and spacing', 'In CSS pixels. shadcn shows only the lead and the right-to-left example.', sizes),
    ...section(
      'Looks',
      'Previous on its only page, where both sites turn it off. Colors as the browser paints them on their own.',
      looks,
    ),
    ...section(
      'Presses',
      "The controlled example's three pages. shadcn's page has no example with a second page.",
      presses,
    ),
    ...section('Text at 200%', 'In CSS pixels.', large),
    ...section('Without JavaScript', "The test fixture's table with its state in the URL.", withoutScript),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
