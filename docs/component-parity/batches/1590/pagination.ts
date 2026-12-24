// Compares Pagination's list on shadcn's page, which draws Nova, with two
// RemixCN builds, the one before #1590 and the one after it, in headless
// Chromium. It measures the list, its links and arrows, both sides of the
// 640px breakpoint, where each link takes a press, the names, the Tab order,
// other fonts, text sizes and tokens, and pictures the states. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1590/pagination.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes pagination.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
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
type Shot = [state: string, png: Buffer]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const desktop = { name: 'desktop', width: 1280, height: 800, touch: false }
const phone = { name: 'phone', width: 390, height: 844, touch: true }
type Viewport = typeof desktop
const places = [desktop, phone].flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const spec = specs.find(({ name }) => name === 'pagination')!
const examples = { lead: 'Lead', rtl: 'RTL', simple: 'Simple', 'icons-only': 'With rows' } as const
type Example = keyof typeof examples

// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const loadInter = async (file: string) => {
  let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
  document.fonts.add(await face.load())
}

/** By group, then place, then property. */
const readings: Record<string, Record<string, Record<string, Partial<Record<Side, string>>>>> = {}
const shots: Record<string, Partial<Record<Side, Shot[]>>> = {}
const builds = new Set<string>()

function record(group: string, place: string, side: Side, reading: Record<string, string>) {
  let rows = ((readings[group] ??= {})[place] ??= {})
  for (let [property, value] of Object.entries(reading)) (rows[property] ??= {})[side] = value
}

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, script = true) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    javaScriptEnabled: script,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path!, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // A page without a script takes the font from the test, which still runs its own code there.
  if (side !== 'shadcn') await page.evaluate(loadInter, inter)
  if (!script) return page
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  if (side !== 'shadcn') await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
  await page.evaluate(() => document.fonts.ready)
  return page
}

const settle = (page: Page) => page.waitForTimeout(400)

async function find(page: Page, side: Side, id: Example): Promise<Locator> {
  let example = spec.examples.find((candidate) => candidate.id === id)!
  let attribute = `data-pagination-${id}`
  let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
  if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found') throw new Error(`${side}: no ${id}`)
  let nav = page.locator(`[${attribute}]`).locator(spec.root).first()
  await nav.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  return nav
}

/** Runs in the page: the list's geometry and its links' painted look. */
function readList(nav: Element): Record<string, string> {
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
  let px = (value: number) => `${Math.round(value * 100) / 100}px`
  let list = nav.querySelector('[data-slot="pagination-content"]')!
  let items = [...list.children]
  let links = [...list.querySelectorAll('[data-slot="pagination-link"]')]
  let size = (element: Element) => {
    let { width, height } = element.getBoundingClientRect()
    return `${px(width)} × ${px(height)}`
  }
  let look = (link: Element) => {
    let style = getComputedStyle(link)
    let border = `${style.borderTopWidth} ${rgb(style.borderTopColor)}`
    return `padding ${style.padding}; corners ${style.borderTopLeftRadius}; border ${border}; fill ${rgb(style.backgroundColor)}; text ${rgb(style.color)}`
  }
  let arrow = (link: Element) => {
    let box = link.getBoundingClientRect()
    let svg = [...link.querySelectorAll('svg')].find((icon) => icon.checkVisibility())
    if (svg) {
      let icon = svg.getBoundingClientRect()
      let side = Math.min(icon.left - box.left, box.right - icon.right)
      return `${px(icon.width)}, ${px(side)} from its side, ${px(icon.top - box.top)} from the top`
    }
    let style = getComputedStyle(link, '::after')
    // The ::after is placed from the padding box, inside the 1px border.
    let side = Math.min(...[style.left, style.right].map(parseFloat)) + 1
    let top = (box.height - parseFloat(style.height)) / 2
    return `${style.width}, ${px(side)} from its side, ${px(top)} from the top`
  }
  let first = links[0]!
  let last = links.at(-1)!
  let text = getComputedStyle(list)
  let gaps = items.slice(1).map((item, index) => {
    let [a, b] = [items[index]!.getBoundingClientRect(), item.getBoundingClientRect()]
    return px(Math.max(a.left, b.left) - Math.min(a.right, b.right))
  })
  let current = list.querySelector('[aria-current="page"]')
  return {
    'list height': px(list.getBoundingClientRect().height),
    'list width': px(list.getBoundingClientRect().width),
    'text around the links': `${text.fontSize} / ${text.lineHeight}`,
    'space between items': [...new Set(gaps)].join(', '),
    'first and last link': `${size(first)}, ${size(last)}`,
    'first link': look(first),
    'last link': look(last),
    ...(first.textContent!.trim().match(/^[\d٠-٩]+$/)
      ? {}
      : { 'first arrow': arrow(first), 'last arrow': arrow(last) }),
    ...(current ? { 'current link': `${size(current)}; ${look(current)}` } : {}),
  }
}

const listHeight = (nav: Locator) => nav.evaluate(readList).then((reading) => reading['list height']!)

async function picture(page: Page, nav: Locator, state: string): Promise<Shot> {
  let box = (await nav.locator('[data-slot="pagination-content"]').boundingBox())!
  let width = Math.min(page.viewportSize()!.width, 480)
  let x = Math.max(0, Math.min(box.x + box.width / 2 - width / 2, page.viewportSize()!.width - width))
  return [
    state,
    await page.screenshot({ clip: { x, y: Math.max(0, box.y + box.height / 2 - 50), width, height: 100 } }),
  ]
}

/** How much of the link's box takes a press for it, asked of the page at each half pixel through its middle. */
const readHitRegion = (link: Element) => {
  let box = link.getBoundingClientRect()
  let covered = (length: number, at: (step: number) => Element | null) => {
    let steps = Array.from({ length: Math.ceil(length * 2) - 1 }, (_, index) => (index + 1) / 2)
    return steps.filter((step) => step < length && link.contains(at(step))).length / steps.length
  }
  let across = covered(box.width, (step) => document.elementFromPoint(box.left + step, box.top + box.height / 2))
  let down = covered(box.height, (step) => document.elementFromPoint(box.left + box.width / 2, box.top + step))
  return across === 1 && down === 1
    ? 'its whole box'
    : `${Math.round(across * 100)}% across, ${Math.round(down * 100)}% down`
}

async function compareStates(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let place = `${viewport.name} ${theme}`
  let page = await openPage(browser, side, viewport, theme)
  let pictures: Shot[] = []
  for (let id of Object.keys(examples) as Example[]) {
    let nav = await find(page, side, id)
    let reading = await nav.evaluate(readList)
    record('At rest', place, side, prefixed(id, reading))
    if (id === 'simple') continue
    pictures.push(await picture(page, nav, `${examples[id]}, at rest`))
    let links = nav.locator('[data-slot="pagination-link"]')
    record('Presses and names', place, side, {
      [`${examples[id]}, first and last link take a press`]: [
        await links.first().evaluate(readHitRegion),
        await links.last().evaluate(readHitRegion),
      ].join(', '),
      [`${examples[id]}, names`]: (await nav.ariaSnapshot())
        .split('\n')
        .flatMap((line) => line.match(/- (?:link|button) "([^"]*)"/)?.[1] ?? [])
        .join(', '),
    })

    // A press on the Previous link's upper edge, where the row was taller than the link.
    let next = links.last()
    let pressed = await next.evaluate((link) => {
      link.addEventListener('click', (event) => {
        link.setAttribute('data-pressed', '')
        event.preventDefault()
        event.stopImmediatePropagation()
      })
      let { x, y, width, height } = link.getBoundingClientRect()
      return { x: x + width / 2, top: y + 1, bottom: y + height - 1 }
    })
    let taken: string[] = []
    for (let edge of ['top', 'bottom'] as const) {
      if (viewport.touch) await page.touchscreen.tap(pressed.x, pressed[edge])
      else await page.mouse.click(pressed.x, pressed[edge])
      taken.push(`${edge} ${(await next.getAttribute('data-pressed')) === null ? 'missed' : 'taken'}`)
      await next.evaluate((link) => link.removeAttribute('data-pressed'))
    }
    record('Presses and names', place, side, {
      [`${examples[id]}, ${viewport.touch ? 'tap' : 'click'} 1px inside the last link`]: taken.join(', '),
    })

    if (!viewport.touch) {
      await next.hover()
      await settle(page)
      record('Hover and focus', place, side, {
        [`${examples[id]}, last link hovered`]: (await nav.evaluate(readList))['last link']!,
      })
      if (id === 'lead') pictures.push(await picture(page, nav, 'Lead, Next hovered'))
      await page.mouse.move(0, 0)
    }

    // Tab from just before the list to its end.
    await nav.evaluate((element) => {
      element.tabIndex = -1
      ;(element as HTMLElement).focus()
    })
    let stops: string[] = []
    for (let step = 0; step < 8; step++) {
      await page.keyboard.press('Tab')
      let stop = await nav.evaluate((element) => {
        let active = document.activeElement!
        if (!element.contains(active)) return null
        return active.getAttribute('aria-label') ?? active.textContent!.trim()
      })
      if (!stop) break
      stops.push(stop)
      if (step > 0) continue
      await settle(page)
      let ring = await page.evaluate(() => {
        let style = getComputedStyle(document.activeElement!)
        return style.outlineStyle === 'none' ? 'no outline, a shadow ring' : `${style.outlineWidth} outline`
      })
      record('Hover and focus', place, side, {
        [`${examples[id]}, focused link`]: ring,
        [`${examples[id]}, list height while focused`]: await listHeight(nav),
      })
      pictures.push(await picture(page, nav, `${examples[id]}, first link focused`))
    }
    record('Hover and focus', place, side, { [`${examples[id]}, Tab order`]: stops.join(' → ') })
  }

  // The rows-per-page list, open beside the links.
  let rows = await find(page, side, 'icons-only')
  let control = page.locator('[data-pagination-icons-only] [data-slot="select-trigger"]').first()
  await (viewport.touch ? control.tap() : control.click())
  await settle(page)
  let box = (await control.boundingBox())!
  let width = Math.min(viewport.width, 480)
  shots[`${place} open`] ??= {}
  shots[`${place} open`]![side] = [
    [
      'With rows, open',
      await page.screenshot({
        clip: {
          x: Math.max(0, Math.min(box.x - 60, viewport.width - width)),
          y: Math.max(0, box.y - 150),
          width,
          height: 340,
        },
      }),
    ],
  ]
  record('Hover and focus', place, side, { 'With rows, list height while open': await listHeight(rows) })
  await page.context().close()
  ;(shots[place] ??= {})[side] = pictures
}

const prefixed = (id: Example, reading: Record<string, string>) =>
  Object.fromEntries(Object.entries(reading).map(([key, value]) => [`${examples[id]}, ${key}`, value]))

/** The list's height at the breakpoint's sides, and with the same font, text sizes and tokens on every page. */
async function compareSettings(browser: Browser, side: Side) {
  let page = await openPage(browser, side, phone, 'light')
  let measure = async (group: string, place: string) => {
    for (let id of ['lead', 'rtl', 'icons-only'] as const) {
      let nav = await find(page, side, id)
      let reading = await nav.evaluate(readList)
      record(group, place, side, {
        [`${examples[id]}, list height`]: reading['list height']!,
        [`${examples[id]}, first and last link`]: reading['first and last link']!,
        [`${examples[id]}, words shown`]: await nav.evaluate((element) => {
          let links = [...element.querySelectorAll('[data-slot="pagination-link"]')]
          let shown = [links[0]!, links.at(-1)!].filter((link) => {
            let words = document.createTreeWalker(link, NodeFilter.SHOW_TEXT)
            while (words.nextNode()) {
              let range = document.createRange()
              range.selectNodeContents(words.currentNode)
              if (words.currentNode.textContent!.trim() && range.getBoundingClientRect().width > 1) return true
            }
            return false
          })
          return `${shown.length} of 2`
        }),
      })
    }
  }
  for (let width of [320, 639, 640]) {
    await page.setViewportSize({ width, height: 844 })
    await settle(page)
    await measure('Breakpoint', `${width}px wide`)
  }
  await page.setViewportSize({ width: phone.width, height: phone.height })
  let list = '[data-slot="pagination-content"]'
  if (side === 'shadcn') await page.evaluate(loadInter, inter)
  let settings = {
    'Inter on every page': `${list}, ${list} * { font-family: Inter !important }`,
    'Inter, 16px / 24px around the links': `${list}, ${list} * { font-family: Inter !important } ${list} { font-size: 16px !important; line-height: 24px !important }`,
    'Inter, --spacing 5px': `${list}, ${list} * { font-family: Inter !important; --spacing: 5px !important }`,
    'Inter, --text-sm 20px': `${list}, ${list} * { font-family: Inter !important; --text-sm: 20px !important }`,
    'Inter, text at 200%': `html { font-size: 200% !important } ${list}, ${list} * { font-family: Inter !important }`,
  }
  for (let [name, css] of Object.entries(settings)) {
    let style = await page.addStyleTag({ content: css })
    await settle(page)
    await measure('Other settings on a phone', name)
    await style.evaluate((element) => (element as Element).remove())
  }
  for (let [name, media] of Object.entries({
    'forced colors': { forcedColors: 'active' },
    'more contrast': { contrast: 'more' },
    'reduced motion': { reducedMotion: 'reduce' },
  } as const)) {
    await page.emulateMedia({ colorScheme: 'light', forcedColors: null, contrast: null, reducedMotion: null, ...media })
    await settle(page)
    await measure('Other settings on a phone', name)
  }
  await page.context().close()

  if (side === 'shadcn') return
  page = await openPage(browser, side, phone, 'light', false)
  await measure('Other settings on a phone', 'without a script')
  await page.context().close()
}

/** Draws the states below each other and the sides beside each other, with their names. */
async function board(page: Page, caption: string, columns: Partial<Record<Side, Shot[]>>) {
  let data = await page.evaluate(
    async ({ caption, columns }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(columns.map(({ shots }) => Promise.all(shots.map(([, source]) => load(source)))))
      let [gap, label, head] = [24, 44, 108]
      let [width, height] = [images[0]![0]!.width, images[0]![0]!.height]
      let canvas = document.createElement('canvas')
      canvas.width = gap + columns.length * (width + gap)
      canvas.height = head + images[0]!.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 34px sans-serif'
      context.fillText(caption, gap, 44)
      for (let [column, { title, shots }] of columns.entries()) {
        let left = gap + column * (width + gap)
        context.font = '600 30px sans-serif'
        context.fillText(title, left, 92)
        context.font = '26px sans-serif'
        for (let [row, [state]] of shots.entries()) {
          let top = head + row * (label + height + gap)
          context.fillText(state, left, top + 32)
          context.drawImage(images[column]![row]!, left, top + label)
        }
      }
      return canvas.toDataURL('image/webp', 0.88)
    },
    {
      caption,
      columns: sides.map((side) => ({
        title: titles[side],
        shots: columns[side]!.map(([state, shot]): [string, string] => [
          state,
          `data:image/png;base64,${shot.toString('base64')}`,
        ]),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = sides.flatMap((side) => [
  () => compareSettings(browser, side),
  ...places.map(
    ({ viewport, theme }) =>
      () =>
        compareStates(browser, side, viewport, theme),
  ),
])
// Four pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const sheet = await browser.newPage()
for (let { viewport, theme } of places) {
  let place = `${viewport.name} ${theme}`
  for (let [name, key] of [
    ['states', place],
    ['open', `${place} open`],
  ] as const)
    writeFileSync(
      join(out, 'pairs', `${name}-${viewport.name}-${theme}.webp`),
      await board(sheet, `Pagination, ${place}, ${viewport.width}×${viewport.height}`, shots[key]!),
    )
}
await browser.close()

const placeNames = places.map(({ viewport, theme }) => `${viewport.name} ${theme}`)
const groups = ['At rest', 'Breakpoint', 'Other settings on a phone', 'Hover and focus', 'Presses and names'] as const
const sorted = (group: string) => {
  let found = Object.keys(readings[group]!)
  if (group === 'Breakpoint') return found.sort((a, b) => parseInt(a) - parseInt(b))
  if (group === 'Other settings on a phone') return found.sort()
  return placeNames.filter((place) => found.includes(place))
}
writeFileSync(
  join(out, 'pagination.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: Object.fromEntries(
        groups.map((group) => [
          group,
          Object.fromEntries(sorted(group).map((place) => [place, readings[group]![place]])),
        ]),
      ),
    },
    null,
    1,
  )}\n`,
)

/** Each value of a group, with the places that read alike on one line. */
function rows(group: string) {
  let order = sorted(group)
  let joined = new Map<string, string[]>()
  for (let place of order)
    for (let [property, row] of Object.entries(readings[group]![place]!)) {
      let id = [property, ...sides.map((side) => row[side] ?? '-')].join(' | ')
      joined.set(id, [...(joined.get(id) ?? []), place])
    }
  return [...joined].map(([id, at]) => `| ${at.length === order.length ? 'all' : at.join(', ')} | ${id} |`)
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Pagination's list beside shadcn's Nova, before and after #1590",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. A dash means that page wasn't measured there.`,
    ...groups.flatMap((group) => [
      '',
      `## ${group}`,
      '',
      '| Where | Property | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...rows(group),
    ]),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
