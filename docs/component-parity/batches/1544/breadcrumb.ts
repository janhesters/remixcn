// Compares Breadcrumb's Collapsed example on shadcn's page, which draws Nova,
// with two RemixCN builds, the one before #1544 and the one after it, in
// headless Chromium. It measures the row, the dots and the room around them,
// also in a narrow list and with text at 200%, presses the dots in their
// middle, at their four edges and with the keyboard, follows the focus to the
// level they show, and pictures each state. It reads the lead's button and
// the Dropdown's row too, which #1490 and #1482 own. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1544/breadcrumb.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes breadcrumb.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
type Reading = Record<string, string>
type Group = Partial<Record<Side, Reading>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const at = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const spec = specs.find(({ name }) => name === 'breadcrumb')!
const inter = readFileSync(
  fileURLToPath(new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url)),
).toString('base64')
const pictured = ['at rest', 'pointer on the dots', 'keyboard focus', 'after a press'] as const

const readings: Record<string, Record<string, Group>> = {}
const shots: Record<string, Partial<Record<Side, Buffer[]>>> = {}
const builds = new Set<string>()

function record(here: string, group: string, side: Side, reading: Reading) {
  let groups = (readings[here] ??= {})
  let sidesOf = (groups[group] ??= {})
  sidesOf[side] = { ...sidesOf[side], ...reading }
}

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 3,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path!, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  // One font on every side, so only Breadcrumb's own style can move a level.
  await page.evaluate(async (file) => {
    let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
    document.fonts.add(await face.load())
    let sheet = document.createElement('style')
    sheet.textContent =
      '[data-slot="breadcrumb-list"], [data-slot="breadcrumb-list"] * { font-family: Inter, sans-serif !important }'
    document.head.append(sheet)
    await document.fonts.ready
  }, inter)
  return page
}

async function find(page: Page, side: Side, id: string): Promise<Locator> {
  let example = spec.examples.find((candidate) => candidate.id === id)!
  let attribute = `data-breadcrumb-${id}`
  let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
  if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found') throw new Error(`${side}: no ${id}`)
  let trail = page.locator(`[${attribute}]`).locator(spec.root).first()
  await center(trail)
  return trail
}

const center = (trail: Locator) => trail.evaluate((element) => element.scrollIntoView({ block: 'center' }))
const dotsOf = (trail: Locator) => trail.locator('[data-slot="breadcrumb-ellipsis"]').first()
const buttonOf = (trail: Locator) => trail.locator('button').first()

/** Runs in the page: the row, the dots, what takes a press there, and the room around it. */
function readRow(nav: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100 || 0}px`
  let size = ({ width, height }: DOMRect) => `${px(width)} × ${px(height)}`
  let list = nav.querySelector('[data-slot="breadcrumb-list"]')!
  let dots = nav.querySelector('[data-slot="breadcrumb-ellipsis"]')!
  let item = dots.closest('li')!
  let button = dots.closest('button')
  let icon = dots.querySelector('svg')!
  let [row, box] = [list.getBoundingClientRect(), dots.getBoundingClientRect()]
  let target = (button ?? dots).getBoundingClientRect()
  let style = getComputedStyle(button ?? dots)
  let shown = [...list.querySelectorAll('[data-slot="breadcrumb-link"], [data-slot="breadcrumb-page"]')]
  let from = (element: Element) => px(element.getBoundingClientRect().left - row.left)
  let [before, after] = [item.previousElementSibling!, item.nextElementSibling!].map((e) => e.getBoundingClientRect())
  let links = [...list.querySelectorAll('a')].map((link) => link.getBoundingClientRect())
  let nearest = links.map((link) =>
    Math.max(link.left - target.right, target.left - link.right, link.top - target.bottom, target.top - link.bottom),
  )
  // The whole pixels around its middle where a press lands on the button.
  let reach = (dx: number, dy: number) => {
    let [x, y] = [target.left + target.width / 2, target.top + target.height / 2].map((n) => Math.floor(n) + 0.5)
    let lands = (step: number) => button!.contains(document.elementFromPoint(x! + dx * step, y! + dy * step))
    let [first, last] = [0, 0]
    while (lands(first - 1)) first--
    while (lands(last + 1)) last++
    return last - first + 1
  }
  return {
    'row height': px(row.height),
    'item with the dots': size(item.getBoundingClientRect()),
    dots: size(box),
    'dots icon': `${size(icon.getBoundingClientRect())}, ${rgb(getComputedStyle(icon).color)}`,
    'gap between items': getComputedStyle(list).columnGap,
    'dots from the chevrons beside them': `${px(box.left - before!.right)}, ${px(after!.left - box.right)}`,
    'levels start at': shown.map((level) => `${level.textContent!.trim()} ${from(level)}`).join(', '),
    border: `${style.borderTopWidth} ${style.borderTopWidth === '0px' ? 'none' : rgb(style.borderTopColor)}`,
    fill: rgb(style.backgroundColor),
    cursor: style.cursor,
    'takes a press': button ? `${reach(1, 0)} × ${reach(0, 1)}px button "${button.getAttribute('aria-label')}"` : 'no',
    'button to the nearest link': button ? px(Math.min(...nearest)) : '-',
  }
}

/** Runs in the page: whether anything touches or runs out, once the list has the given width or text size. */
function readFit(nav: Element, { width, text }: { width?: number; text?: string }): string {
  let list = nav.querySelector<HTMLElement>('[data-slot="breadcrumb-list"]')!
  if (width) list.style.width = `${width}px`
  if (text) document.documentElement.style.fontSize = text
  let targets = [...list.querySelectorAll('a, button')].map((element) => element.getBoundingClientRect())
  let touching = targets.some((one, index) =>
    targets
      .slice(index + 1)
      .some(
        (other) => one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom,
      ),
  )
  let lines = new Set([...list.children].map((item) => Math.round(item.getBoundingClientRect().bottom))).size
  let height = Math.round(list.getBoundingClientRect().height * 100) / 100
  let button = list.querySelector('button')?.getBoundingClientRect()
  let nav_ = nav.parentElement!.closest('[data-docs-preview], .preview')!.getBoundingClientRect()
  let inside = targets.every((target) => target.left >= nav_.left && target.right <= nav_.right)
  let result = `${height}px tall, ${lines === 1 ? 'one line' : 'wrapped'}, targets ${touching ? 'overlap' : 'apart'}, ${inside ? 'inside the preview' : 'past the preview'}${button ? `, button ${Math.round(button.width)} × ${Math.round(button.height)}px` : ''}`
  list.style.width = ''
  document.documentElement.style.fontSize = ''
  return result
}

const levels = (trail: Locator) =>
  trail.evaluate((nav) => {
    let shown = [...nav.querySelectorAll('[data-slot="breadcrumb-link"], [data-slot="breadcrumb-page"]')]
    let focused = document.activeElement
    return `${shown.map((level) => level.textContent!.trim()).join(' › ')}, focus ${focused && nav.contains(focused) ? `on ${focused.getAttribute('aria-label') ?? focused.textContent!.trim()}` : 'elsewhere'}, ${Math.round(nav.querySelector('ol')!.getBoundingClientRect().height * 100) / 100}px tall`
  })

const rested = (page: Page) => page.waitForTimeout(400)

async function picture(page: Page, trail: Locator, touch: boolean) {
  let box = (await trail.locator('[data-slot="breadcrumb-list"]').boundingBox())!
  let [width, height] = [touch ? 330 : 360, 52]
  // From the list's start, so the same level stands in the same place on every side.
  return page.screenshot({
    clip: {
      x: Math.max(0, Math.round(box.x) - 16),
      y: Math.round(box.y + box.height / 2 - height / 2),
      width,
      height,
    },
  })
}

/**
 * Presses the dots just inside each edge and counts what reaches them without
 * letting it through, then presses their middle for real, and pictures it.
 */
async function press(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, viewport, theme)
  let trail = await find(page, side, 'collapsed')
  let dots = side === 'shadcn' ? dotsOf(trail) : buttonOf(trail)
  let box = (await dots.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  let go = async (left: number, top: number) => {
    await (viewport.touch ? page.touchscreen.tap(left, top) : page.mouse.click(left, top))
  }
  await dots.evaluate((element) => {
    let button = element.closest('button')
    let stop = (event: Event) => {
      if (!button?.contains(event.target as Node)) return
      event.stopImmediatePropagation()
      event.preventDefault()
      button.dataset.presses = String(Number(button.dataset.presses ?? 0) + 1)
    }
    window.addEventListener('click', stop, true)
    window.addEventListener('stop-counting', () => window.removeEventListener('click', stop, true), { once: true })
  })
  let edges: [number, number][] = [
    [x, box.y + 1],
    [x, box.y + box.height - 1],
    [box.x + 1, y],
    [box.x + box.width - 1, y],
  ]
  for (let edge of edges) await go(...edge)
  let reached = await dots.evaluate((element) => {
    window.dispatchEvent(new Event('stop-counting'))
    return element.closest('button')?.dataset.presses ?? '0'
  })
  await go(x, y)
  await page.mouse.move(0, 0)
  await rested(page)
  record(at(viewport, theme), 'Presses', side, {
    [`${viewport.touch ? 'taps' : 'clicks'} 1px inside each edge`]: `${reached} of 4 reach a button`,
    [`${viewport.touch ? 'tap' : 'click'} in the middle`]: await levels(trail),
  })
  let shot = await picture(page, trail, viewport.touch)
  await page.context().close()
  return shot
}

/** Presses the dots with Space, on a page of its own since Enter showed the level on the first one. */
async function pressSpace(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, viewport, theme)
  let trail = await find(page, side, 'collapsed')
  await buttonOf(trail).focus()
  await page.keyboard.press('Space')
  await rested(page)
  record(at(viewport, theme), 'Keyboard', side, { 'or Space': await levels(trail) })
  await page.context().close()
}

async function compare(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let here = at(viewport, theme)
  let page = await openPage(browser, side, viewport, theme)

  let lead = await find(page, side, 'lead')
  record(here, "Other issues' rows", side, {
    'lead button cursor (breadcrumb-80857)': await buttonOf(lead).evaluate((e) => getComputedStyle(e).cursor),
  })
  let dropdown = await find(page, side, 'dropdown')
  record(here, "Other issues' rows", side, {
    'Dropdown row height (breadcrumb-cf9bf)': await dropdown
      .locator('[data-slot="breadcrumb-list"]')
      .evaluate((e) => `${e.getBoundingClientRect().height}px`),
  })

  let trail = await find(page, side, 'collapsed')
  record(here, 'At rest', side, await trail.evaluate(readRow))
  let pictures = [await picture(page, trail, viewport.touch)]
  record(here, 'Room', side, {
    'in a 110px list': await trail.evaluate(readFit, { width: 110 }),
    'text at 200%': await trail.evaluate(readFit, { text: '200%' }),
  })
  await center(trail)

  if (!viewport.touch) await (side === 'shadcn' ? dotsOf(trail) : buttonOf(trail)).hover()
  await rested(page)
  pictures.push(await picture(page, trail, viewport.touch))
  await page.mouse.move(0, 0)

  // Tab from Home, the level before the dots.
  let tabToDots = async () => {
    await trail.locator('a').first().focus()
    await page.keyboard.press('Tab')
    await rested(page)
  }
  await tabToDots()
  record(here, 'Keyboard', side, {
    'Tab from Home': await trail.evaluate(() => {
      let focused = document.activeElement!
      let style = getComputedStyle(focused)
      let name = focused.getAttribute('aria-label') ?? focused.textContent!.trim()
      return focused.matches('button')
        ? `${name}, outline ${style.outlineWidth} ${style.outlineStyle}, ${style.outlineOffset} away`
        : name
    }),
  })
  pictures.push(await picture(page, trail, viewport.touch))
  if (side !== 'shadcn') {
    let settings = {
      'more contrast': { contrast: 'more' },
      'forced colors': { forcedColors: 'active' },
      'reduced motion': { reducedMotion: 'reduce' },
    } as const
    for (let [name, media] of Object.entries(settings)) {
      await page.emulateMedia({ colorScheme: theme, contrast: null, forcedColors: null, reducedMotion: null, ...media })
      await tabToDots()
      record(here, 'Reader settings', side, {
        [name]: await buttonOf(trail).evaluate((button) => {
          let style = getComputedStyle(button)
          let row = button.closest('ol')!.getBoundingClientRect().height
          return `row ${row}px, focus outline ${style.outlineWidth} ${style.outlineStyle}, color change ${style.transitionDuration.split(',')[0]}`
        }),
      })
    }
    await page.emulateMedia({ colorScheme: theme, contrast: null, forcedColors: null, reducedMotion: null })
    await page.keyboard.press('Enter')
    await rested(page)
    record(here, 'Keyboard', side, {
      'then Enter': await levels(trail),
      'the level it shows': await page.evaluate(
        () =>
          `${document.activeElement!.textContent!.trim()}, a link to ${document.activeElement!.getAttribute('href')}`,
      ),
    })
  }
  await page.context().close()
  pictures.push(await press(browser, side, viewport, theme))
  ;(shots[here] ??= {})[side] = pictures
}

async function readWithoutScript(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    javaScriptEnabled: false,
  })
  let page = await context.newPage()
  await page.goto(new URL(spec.remixcnPath!, origins[side]).href)
  let button = page.locator('button[aria-label="Show 1 hidden level"]').first()
  let list = page
    .locator('ol[data-slot="breadcrumb-list"]', { has: page.locator('button[aria-label="Show 1 hidden level"]') })
    .first()
  let [row, box] = [(await list.boundingBox())!, (await button.boundingBox())!]
  record(at(viewport, theme), 'Reader settings', side, {
    'without a script': `row ${row.height}px, button ${box.width} × ${box.height}px, ${await list.locator('a[href]').count()} links`,
  })
  await context.close()
}

/** Draws the states below each other and the sides beside each other, with their names. */
async function board(page: Page, here: string, columns: Partial<Record<Side, Buffer[]>>) {
  let data = await page.evaluate(
    async ({ caption, states, columns }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(columns.map(({ sources }) => Promise.all(sources.map(load))))
      let [gap, label, head] = [24, 44, 108]
      let [width, height] = [images[0]![0]!.width, images[0]![0]!.height]
      let canvas = document.createElement('canvas')
      canvas.width = gap + columns.length * (width + gap)
      canvas.height = head + states.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 34px sans-serif'
      context.fillText(caption, gap, 44)
      for (let [column, { title }] of columns.entries()) {
        let left = gap + column * (width + gap)
        context.font = '600 30px sans-serif'
        context.fillText(title, left, 92)
        context.font = '26px sans-serif'
        for (let [row, state] of states.entries()) {
          let top = head + row * (label + height + gap)
          context.fillText(state, left, top + 32)
          context.drawImage(images[column]![row]!, left, top + label)
        }
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption: `Breadcrumb, Collapsed, ${here}`,
      states: [...pictured],
      columns: sides.map((side) => ({
        title: titles[side],
        sources: columns[side]!.map((shot) => `data:image/png;base64,${shot.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const ours = ['before', 'after'] as const
const jobs = places.flatMap(({ viewport, theme }) => [
  ...sides.map((side) => () => compare(browser, side, viewport, theme)),
  ...ours.flatMap((side) => [
    () => pressSpace(browser, side, viewport, theme),
    () => readWithoutScript(browser, side, viewport, theme),
  ]),
])
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const sheet = await browser.newPage()
for (let { viewport, theme } of places) {
  let here = at(viewport, theme)
  writeFileSync(join(out, 'pairs', `collapsed-${viewport.name}-${theme}.webp`), await board(sheet, here, shots[here]!))
}
await browser.close()

const groups = ['At rest', 'Room', 'Presses', 'Keyboard', 'Reader settings', "Other issues' rows"]
const order = places.map(({ viewport, theme }) => at(viewport, theme))
const ordered = Object.fromEntries(
  order.map((here) => [
    here,
    Object.fromEntries(
      groups
        .filter((group) => readings[here]![group])
        .map((group) => [group, Object.fromEntries(sides.map((side) => [side, readings[here]![group]![side]]))]),
    ),
  ]),
)
writeFileSync(
  join(out, 'breadcrumb.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: ordered,
    },
    null,
    1,
  )}\n`,
)

/** Each value of a group, with the sizes and themes that read alike on one line. */
function rows(group: string) {
  let joined = new Map<string, string[]>()
  for (let here of order) {
    let row = readings[here]![group]
    if (!row) continue
    for (let property of new Set(sides.flatMap((side) => Object.keys(row[side] ?? {})))) {
      let id = [property, ...sides.map((side) => row[side]?.[property] ?? '-')].join(' | ')
      joined.set(id, [...(joined.get(id) ?? []), here])
    }
  }
  return [...joined].map(([id, ats]) => `| ${ats.length === order.length ? 'all' : ats.join(', ')} | ${id} |`)
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Breadcrumb's Collapsed example beside shadcn's Nova, before and after #1544",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Every trail is set in Inter.`,
    ...groups.flatMap((group) => [
      '',
      `## ${group}`,
      '',
      '| Size and theme | Property | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...rows(group),
    ]),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
