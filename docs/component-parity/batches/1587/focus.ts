// Compares where focus goes after a press outside an open list, menu or
// popover on shadcn's Nova pages with two RemixCN builds, the one before
// #1587 and the one after it, in headless Chromium: the press, Escape and the
// next Tab, the skip link with and without a script, and the page's and the
// control's measures, which the change leaves alone. It pictures each control
// open and after the press. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1587/focus.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes focus.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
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
type Reading = Record<string, string>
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

interface Component {
  name: string
  /** The example's heading on shadcn's page and its export on RemixCN's, without which it's the lead. */
  heading?: string
  example?: string
  control: string
  popup: string
}
const components: Component[] = [
  { name: 'select', control: '[data-slot="select-trigger"]', popup: '[data-slot="select-content"]' },
  {
    name: 'pagination',
    heading: 'icons-only',
    example: 'PaginationWithRows',
    control: '[data-slot="select-trigger"]',
    popup: '[data-slot="select-content"]',
  },
  { name: 'popover', control: 'button', popup: '[data-slot="popover-content"]' },
  { name: 'dropdown-menu', control: 'button', popup: '[data-slot="dropdown-menu-content"]' },
  { name: 'menubar', control: 'button', popup: '[data-slot="menubar-content"]' },
]

const spots = ['the article’s text', 'the preview around the control', 'the space beside the article'] as const
type Spot = (typeof spots)[number]

const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = {}
const shots: Record<string, Partial<Record<Side, [string, Buffer][]>>> = {}
const builds = new Set<string>()
const cache = createFileCache()
// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

function record(here: string, group: string, side: Side, reading: Reading) {
  let row = ((readings[here] ??= {})[group] ??= {})
  row[side] = { ...row[side], ...reading }
}

async function openPage(browser: Browser, side: Side, path: string, viewport: Viewport, theme: Theme, script = true) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
    javaScriptEnabled: script,
  })
  if (side !== 'shadcn')
    await context.addInitScript((file) => {
      let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
      document.fonts.add(face)
      void face.load()
    }, inter)
  let page = await context.newPage()
  page.setDefaultTimeout(10_000)
  if (side === 'shadcn') await page.route((url) => url.host === new URL(origins.shadcn).host, cache)
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (!script) return page
  if (side !== 'shadcn') await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
  // React marks each element it takes over, so shadcn's controls work from then on.
  else
    await page.waitForFunction(() =>
      [...document.querySelectorAll('.preview button')].every((control) =>
        Object.keys(control).some((key) => key.startsWith('__reactProps')),
      ),
    )
  await page.evaluate(() => document.fonts.ready)
  await settle(page)
  return page
}

const settle = (page: Page) => page.waitForTimeout(350)

/** What has focus: the control, the control a press landed on, a stop named by its place after the control, or the page. */
function focusOf(control: Locator) {
  return control.evaluate((control) => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    if (active === control) return 'the control'
    if (active.matches('main')) return 'main'
    if (active.id === 'main-content') return 'the skip target'
    let kind = active.tagName.toLowerCase()
    if (active.hasAttribute('data-pressed-here')) return `the pressed control, ${kind}`
    let stops = [
      ...document.querySelectorAll<HTMLElement>('a[href], button, input, select, summary, [tabindex]'),
    ].filter(
      (element) =>
        element.tabIndex >= 0 &&
        !element.matches(':disabled') &&
        element.checkVisibility() &&
        !element.closest('[inert]'),
    )
    let step = stops.indexOf(active as HTMLElement) - stops.indexOf(control as HTMLElement)
    if (step === 1) return 'the stop after the control'
    let name = (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 30)
    return `${kind} “${name}”`
  })
}

/** Puts the example's control and the article's text before it in the window, clear of the header. */
async function frame(page: Page, preview: Locator) {
  await preview.evaluate((preview) => {
    let texts = [...document.querySelectorAll('main p')].filter(
      (text) =>
        text.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING &&
        !text.closest('.preview, [data-docs-preview]') &&
        text.getBoundingClientRect().width > 100,
    )
    let text = texts.at(-1)!
    text.setAttribute('data-press-text', '')
    window.scrollTo(0, text.getBoundingClientRect().top + window.scrollY - 110)
  })
  await settle(page)
}

function pointOf(preview: Locator, spot: Spot) {
  return preview.evaluate((preview, spot) => {
    let box = preview.getBoundingClientRect()
    let text = document.querySelector('[data-press-text]')!.getBoundingClientRect()
    let point =
      spot === 'the article’s text'
        ? { x: text.left + 12, y: text.top + 12 }
        : spot === 'the preview around the control'
          ? { x: box.left + 12, y: box.top + 12 }
          : { x: window.innerWidth < 600 ? box.left / 2 : box.right + 14, y: box.top + 12 }
    let hit = document.elementFromPoint(point.x, point.y)
    if (!hit?.closest('main') || hit.closest('a, button, summary, input, [tabindex="0"]'))
      throw new Error(`${spot} is ${hit?.outerHTML.slice(0, 80)}`)
    return point
  }, spot)
}

/** A real control of the page outside the example that the open popup doesn't cover, marked, and its middle. */
function controlOutside(preview: Locator, popup: string) {
  return preview.evaluate((preview, popup) => {
    let covers = [...document.querySelectorAll(popup)]
      .filter((element) => element.checkVisibility())
      .map((element) => element.getBoundingClientRect())
    for (let element of document.querySelectorAll(
      'main summary, main pre[tabindex="0"], main button, main [tabindex="0"]',
    )) {
      let box = element.getBoundingClientRect()
      let bottom = Math.min(box.bottom, window.innerHeight)
      let point = { x: box.left + Math.min(box.width / 2, 40), y: (box.top + bottom) / 2 }
      if (preview.contains(element) || !element.checkVisibility() || box.top < 70 || bottom - box.top < 12) continue
      if (
        covers.some(
          (cover) =>
            point.x > cover.left - 4 &&
            point.x < cover.right + 4 &&
            point.y > cover.top - 4 &&
            point.y < cover.bottom + 4,
        )
      )
        continue
      element.setAttribute('data-pressed-here', '')
      return point
    }
    return null
  }, popup)
}

/** Runs in the page: an element's painted look, in computed values and pixels. */
function readLook(element: Element): Record<string, string> {
  let style = getComputedStyle(element)
  let { width, height } = element.getBoundingClientRect()
  let px = (value: number) => Math.round(value * 100) / 100
  return {
    size: `${px(width)} × ${px(height)}px`,
    padding: style.padding,
    corners: style.borderTopLeftRadius,
    border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${style.borderTopColor}`,
    colors: `${style.color} on ${style.backgroundColor}`,
    outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${style.outlineColor}`,
  }
}

async function comparePresses(browser: Browser, side: Side, component: Component, viewport: Viewport, theme: Theme) {
  let here = at(viewport, theme)
  let { name, popup } = component
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let page = await openPage(browser, side, path, viewport, theme)
  let locate =
    side === 'shadcn'
      ? { selector: '.preview', heading: component.heading }
      : {
          selector: `${component.example ? `[data-docs-example="${component.example}"]` : '[data-docs-lead]'} [data-docs-preview]`,
        }
  if ((await locatePreview(page, locate, 'data-press-preview', component.control)) !== 'found')
    throw new Error(`${side}: no ${name}`)
  let preview = page.locator('[data-press-preview]')
  let control = preview.locator(component.control).filter({ visible: true }).first()
  let isOpen = () =>
    page.evaluate((popup) => [...document.querySelectorAll(popup)].some((element) => element.checkVisibility()), popup)
  let press = async ({ x, y }: { x: number; y: number }) => {
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await settle(page)
  }
  let openIt = async () => {
    await (viewport.touch ? control.tap() : control.click())
    await settle(page)
    if (!(await isOpen())) throw new Error(`${side} ${name}, ${here}: it didn't open`)
  }
  let read = async (step: string) => {
    let open = (await isOpen()) ? 'open' : 'closed'
    let focus = await focusOf(control)
    await page.keyboard.press('Tab')
    record(here, name, side, { [step]: `${open}, focus on ${focus}. Tab: ${await focusOf(control)}` })
  }
  let pictures: [string, Buffer][] = []

  await frame(page, preview)
  let points = new Map<Spot, { x: number; y: number }>()
  for (let spot of spots) points.set(spot, await pointOf(preview, spot))
  record(here, `${name}, look`, side, await control.evaluate(readLook))
  for (let spot of spots) {
    await openIt()
    if (spot === spots[0]) pictures.push(['Open', await page.screenshot()])
    await press(points.get(spot)!)
    if (spot === spots[0]) pictures.push(['After a press on the text', await page.screenshot()])
    await read(`a press on ${spot}`)
    if (spot === spots[0]) pictures.push(['Then Tab', await page.screenshot()])
    await frame(page, preview)
  }

  await control.focus()
  await page.keyboard.press('Enter')
  await settle(page)
  if (!(await isOpen())) throw new Error(`${side} ${name}, ${here}: Enter didn't open it`)
  await page.keyboard.press('Escape')
  await settle(page)
  record(here, `${name}, look`, side, { 'outline after Escape': (await control.evaluate(readLook)).outline! })
  await read('Enter, then Escape')

  await frame(page, preview)
  await openIt()
  let other = await controlOutside(preview, popup)
  if (other) {
    await press(other)
    let open = (await isOpen()) ? 'open' : 'closed'
    record(here, name, side, { 'a press on another control': `${open}, focus on ${await focusOf(control)}` })
    // An open menu or list takes the first press to close, so the second is the control's own.
    await press(other)
    await read('a second press on that control')
  } else record(here, name, side, { 'a press on another control': 'none in view beside the popup' })
  await page.context().close()
  ;(shots[`${here} ${name}`] ??= {})[side] = pictures
}

/** The skip link, from the top of the page and from halfway down, and where main and the article sit. */
async function compareSkip(browser: Browser, side: Side, script: boolean, viewport: Viewport, theme: Theme) {
  let here = at(viewport, theme)
  let page = await openPage(browser, side, '/docs/components/select/', viewport, theme, script)
  let group = script ? 'Skip link' : 'Skip link without JavaScript'
  let boxes = () =>
    page.evaluate(() => {
      let box = (selector: string) => {
        let { x, y, width, height } = document.querySelector(selector)!.getBoundingClientRect()
        return [x, y, width, height].map((value) => Math.round(value * 100) / 100).join(', ')
      }
      return { main: box('main'), heading: box('main h1'), article: box('[data-docs-content]') }
    })
  if (script) record(here, 'The page’s boxes: x, y, width, height', side, await boxes())
  let active = () =>
    page.evaluate(() => {
      let element = document.activeElement
      if (!element || element === document.body) return 'the page'
      return element.id || `${element.tagName.toLowerCase()} “${element.textContent!.trim().slice(0, 30)}”`
    })
  for (let from of ['the top', 'halfway down']) {
    if (from === 'halfway down') {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
      await page.getByRole('link', { name: 'Skip to content' }).focus()
    } else await page.keyboard.press('Tab')
    let link = await active()
    await page.keyboard.press('Enter')
    await settle(page)
    let landed = await active()
    let clear = await page.evaluate(() => {
      let heading = document.querySelector('main h1')!.getBoundingClientRect()
      let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect()
      return `scrolled to ${Math.round(window.scrollY)}px, the title ${heading.top >= header.bottom && heading.bottom <= window.innerHeight ? 'in view' : 'out of view'}`
    })
    await page.keyboard.press('Tab')
    record(here, group, side, { [`from ${from}`]: `${link} → ${landed}, ${clear}. Tab: ${await active()}` })
    await page.keyboard.press('Shift+Tab')
  }
  await page.context().close()
}

/** One picture of a component's states, a column per side, each window at 60% of its size. */
async function board(sheet: Page, caption: string, columns: Partial<Record<Side, [string, Buffer][]>>) {
  let data = await sheet.evaluate(
    async ({ caption, columns }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(columns.map(({ shots }) => Promise.all(shots.map(([, shot]) => load(shot)))))
      let [gap, head, label, scale] = [12, 60, 24, 0.6]
      let [width, height] = [images[0]![0]!.width * scale, images[0]![0]!.height * scale]
      let canvas = document.createElement('canvas')
      canvas.width = gap + columns.length * (width + gap)
      canvas.height = head + images[0]!.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 18px sans-serif'
      context.fillText(caption, gap, 24)
      for (let [column, { title, shots }] of columns.entries()) {
        let left = gap + column * (width + gap)
        context.font = '600 16px sans-serif'
        context.fillText(title, left, 50)
        context.font = '14px sans-serif'
        for (let [row, [state]] of shots.entries()) {
          let top = head + row * (label + height + gap)
          context.fillText(state, left, top + 17)
          context.drawImage(images[column]![row]!, left, top + label, width, height)
        }
      }
      return canvas.toDataURL('image/webp', 0.85)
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

const started = Date.now()
const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const failures: string[] = []
const jobs = places.flatMap(({ viewport, theme }) => [
  ...components.flatMap((component) =>
    sides.map((side) => () => comparePresses(browser, side, component, viewport, theme)),
  ),
  ...(['before', 'after'] as const).flatMap((side) =>
    [true, false].map((script) => () => compareSkip(browser, side, script, viewport, theme)),
  ),
])
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      // A page that loads too slowly on a busy machine gets a second try, whose readings replace the first's.
      await job()
        .catch(job)
        .catch((error: Error) => failures.push(error.message.split('\n').slice(0, 3).join(' ')))
  }),
)
if (failures.length === 0) {
  let sheet = await browser.newPage()
  for (let { viewport, theme } of places)
    for (let { name } of components) {
      let here = at(viewport, theme)
      let file = join(out, 'pairs', `${name}-${viewport.name}-${theme}.webp`)
      writeFileSync(file, await board(sheet, `${name}, ${here}`, shots[`${here} ${name}`]!))
    }
}
await browser.close()

const order = places.map(({ viewport, theme }) => at(viewport, theme))
const groups = [
  ...components.map(({ name }) => name),
  'Skip link',
  'Skip link without JavaScript',
  'The page’s boxes: x, y, width, height',
  ...components.map(({ name }) => `${name}, look`),
]
const inputs = {
  captured,
  reference: `${values.shadcn}/docs/components/base/`,
  builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
}
const ordered = Object.fromEntries(
  order.map((here) => [here, Object.fromEntries(groups.map((group) => [group, readings[here]?.[group]]))]),
)
writeFileSync(join(out, 'focus.json'), `${JSON.stringify({ ...inputs, failures, readings: ordered }, null, 1)}\n`)

/** Each value of a group, with the sizes and themes that read alike on one line. */
function rows(group: string) {
  let joined = new Map<string, string[]>()
  for (let here of order) {
    let row = readings[here]?.[group] ?? {}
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
    '# Focus after a press outside, beside shadcn’s Nova, before and after #1587',
    '',
    `Captured ${captured}. Reference: ${inputs.reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Each press row says whether the popup is open after the press, what has focus, and what the next Tab reaches. The desktop presses with a mouse and the phone with a tap.`,
    ...groups.flatMap((group) => [
      '',
      `## ${group}`,
      '',
      '| Size and theme | Step | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...rows(group),
    ]),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out} in ${Math.round((Date.now() - started) / 1000)}s, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
