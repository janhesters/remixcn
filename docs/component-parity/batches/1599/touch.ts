// Compares what a press outside the open Popover does on shadcn's Nova page
// and two RemixCN builds, the one before #1599 and the one after it: a mouse
// on a desktop window in headless Chromium, and a tap on a phone-sized one in
// Chromium, WebKit and Firefox. It reads how often the popover closed, what
// has focus once the tap's mouse events ran, the next Tab, Escape, a press on
// another control, a touch that scrolls, and the trigger's and popover's
// measures. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1599/touch.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--engines chromium,webkit,firefox]
// It writes touch.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium, firefox, webkit } from 'playwright'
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
    engines: { type: 'string', default: 'chromium,webkit,firefox' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Point = { x: number; y: number }
type Reading = Record<string, string>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const engines = { chromium, webkit, firefox }
type Engine = keyof typeof engines
const themes = ['light', 'dark'] as const
const desktop = { name: 'desktop', width: 1280, height: 800, touch: false }
const phone = { name: 'phone', width: 390, height: 844, touch: true }
const places = [
  { engine: 'chromium' as Engine, viewport: desktop },
  ...(['chromium', 'webkit', 'firefox'] as Engine[]).map((engine) => ({ engine, viewport: phone })),
]
  .filter(({ engine }) => values.engines!.split(',').includes(engine))
  .flatMap((place) =>
    themes.map((theme) => ({ ...place, theme, here: `${place.viewport.name} ${theme}, ${place.engine}` })),
  )
type Place = (typeof places)[number]

const spots = ['the article’s text', 'the preview around the control', 'the space beside the article'] as const
type Spot = (typeof spots)[number]
const popup = '[data-slot="popover-content"]'

const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = {}
const shots: Record<string, Partial<Record<Side, [string, Buffer][]>>> = {}
const deployments = new Set<string>()
const cache = createFileCache()
// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

function record(here: string, group: string, side: Side, reading: Reading) {
  let row = ((readings[here] ??= {})[group] ??= {})
  row[side] = { ...row[side], ...reading }
}

const settle = (page: Page) => page.waitForTimeout(350)

async function openPage(browser: Browser, side: Side, { viewport, theme }: Place) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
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
  let path = side === 'shadcn' ? '/docs/components/base/popover' : '/docs/components/popover/'
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side}: ${response?.status()}`)
  if (side === 'shadcn') deployments.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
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

/** What has focus: the control, the pressed control, a stop named by its place after the control, or the page. */
function focusOf(control: Locator) {
  return control.evaluate((control, popup) => {
    let active = document.activeElement
    if (!active || active === document.body) return 'nothing'
    if (active === control) return 'the control'
    if (active.closest(popup)) return 'the popover'
    if (active.hasAttribute('data-pressed-here')) return 'the pressed control'
    let stops = [
      ...document.querySelectorAll<HTMLElement>('a[href], button, input, select, summary, [tabindex]'),
    ].filter(
      (element) =>
        element.tabIndex >= 0 &&
        !element.matches(':disabled') &&
        element.checkVisibility() &&
        !element.closest('[inert]'),
    )
    if (stops.indexOf(active as HTMLElement) - stops.indexOf(control as HTMLElement) === 1)
      return 'the stop after the control'
    let name = (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 30)
    return `${active.tagName.toLowerCase()} “${name}”`
  }, popup)
}

/** Puts the control and the article's text before it in the window, clear of the header. */
async function frame(page: Page, preview: Locator) {
  await preview.evaluate((preview) => {
    let text = [...document.querySelectorAll('main p')].findLast(
      (text) =>
        text.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING &&
        !text.closest('.preview, [data-docs-preview]') &&
        text.getBoundingClientRect().width > 100,
    )!
    text.setAttribute('data-press-text', '')
    window.scrollTo(0, text.getBoundingClientRect().top + window.scrollY - 110)
  })
  await settle(page)
}

function pointOf(preview: Locator, spot: Spot): Promise<Point> {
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

/** The middle of the last visible button in the site's header, the theme's, marked as the pressed control. */
function controlOutside(page: Page): Promise<Point> {
  return page.evaluate(() => {
    let header = document.querySelector('[data-docs-header]') ?? document.querySelector('header')!
    let element = [...header.querySelectorAll('button')].findLast((button) => button.checkVisibility())!
    element.setAttribute('data-pressed-here', '')
    let { x, y, width, height } = element.getBoundingClientRect()
    return { x: x + width / 2, y: y + height / 2 }
  })
}

/** Runs in the page: an element's painted look, in computed values and pixels. */
function readLook(element: Element): Record<string, string> {
  let style = getComputedStyle(element)
  let { width, height } = element.getBoundingClientRect()
  let px = (value: number) => Math.round(value * 100) / 100
  return {
    size: `${px(width)} × ${px(height)}px`,
    padding: style.padding,
    gap: style.gap,
    corners: style.borderTopLeftRadius,
    border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${style.borderTopColor}`,
    shadow: style.boxShadow.replace(/(rgba?\(0, 0, 0, 0\)|oklab\(0 0 0 \/ 0\)) 0px 0px 0px 0px,? ?/g, '') || 'none',
    colors: `${style.color} on ${style.backgroundColor}`,
    text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`,
  }
}

const outlineOf = (control: Locator) =>
  control.evaluate((element) => {
    let { outlineStyle, outlineWidth, outlineColor, boxShadow } = getComputedStyle(element)
    let ring = boxShadow.match(/[^,(]+\([^)]*\) 0px 0px 0px 3px/)?.[0]
    return outlineStyle !== 'none' && outlineWidth !== '0px'
      ? `${outlineWidth} ${outlineColor}`
      : (ring?.trim() ?? 'none')
  })

async function compare(browser: Browser, side: Side, place: Place) {
  let { here, viewport, engine } = place
  let page = await openPage(browser, side, place)
  let selector = side === 'shadcn' ? '.preview' : '[data-docs-lead] [data-docs-preview]'
  if ((await locatePreview(page, { selector }, 'data-press-preview', 'button')) !== 'found')
    throw new Error(`${side}: no popover`)
  let preview = page.locator('[data-press-preview]')
  let control = preview.locator('button').filter({ visible: true }).first()
  let content = page.locator(popup).filter({ visible: true }).first()
  await control.evaluate((control) => {
    let seen = ((window as any).closes = { count: 0 })
    new MutationObserver((records) => {
      for (let { oldValue } of records)
        if (oldValue === 'true' && control.getAttribute('aria-expanded') !== 'true') seen.count++
    }).observe(control, { attributes: true, attributeFilter: ['aria-expanded'], attributeOldValue: true })
  })
  let press = async ({ x, y }: Point) => {
    await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await settle(page)
  }
  let openIt = async () => {
    await (viewport.touch ? control.tap() : control.click())
    await settle(page)
    if (!(await content.isVisible())) throw new Error(`${side}, ${here}: it didn't open`)
    await page.evaluate(() => ((window as any).closes.count = 0))
  }
  let state = async () => {
    let count = await page.evaluate(() => (window as any).closes.count as number)
    let closed = (await content.isVisible()) ? 'open' : `closed ${count === 1 ? 'once' : `${count} times`}`
    return `${closed}, focus on ${await focusOf(control)}`
  }
  let withTab = async () => {
    let reading = await state()
    await page.keyboard.press('Tab')
    return `${reading}. Tab: ${await focusOf(control)}`
  }
  let pictures: [string, Buffer][] = []

  await frame(page, preview)
  let points = new Map<Spot, Point>()
  for (let spot of spots) points.set(spot, await pointOf(preview, spot))
  record(here, 'The trigger', side, await control.evaluate(readLook))
  for (let spot of spots) {
    await openIt()
    if (spot === spots[0]) {
      let gap = (await content.boundingBox())!.y - (await control.boundingBox())!.y
      let height = (await control.boundingBox())!.height
      record(here, 'The popover', side, {
        ...(await content.evaluate(readLook)),
        'space under the trigger': `${Math.round((gap - height) * 10) / 10}px`,
      })
      pictures.push(['Open', await page.screenshot()])
    }
    await press(points.get(spot)!)
    if (spot === spots[0]) {
      pictures.push(['After a press on the text', await page.screenshot()])
      record(here, 'The trigger', side, { 'focus ring after the press': await outlineOf(control) })
    }
    record(here, 'Presses', side, { [`a press on ${spot}`]: await withTab() })
    if (spot === spots[0]) pictures.push(['Then Tab', await page.screenshot()])
    await frame(page, preview)
  }

  await control.focus()
  await page.keyboard.press('Enter')
  await settle(page)
  await page.evaluate(() => ((window as any).closes.count = 0))
  await page.keyboard.press('Escape')
  await settle(page)
  record(here, 'The trigger', side, { 'focus ring after Escape': await outlineOf(control) })
  record(here, 'Presses', side, { 'Enter, then Escape': await withTab() })

  // Only Chromium takes a moving touch through Playwright.
  if (viewport.touch && engine === 'chromium') {
    await frame(page, preview)
    await openIt()
    let cdp = await page.context().newCDPSession(page)
    let { x, y } = points.get('the space beside the article')!
    let touch = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', by = 0) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y: y + by }],
      })
    let from = await page.evaluate(() => scrollY)
    await touch('touchStart')
    for (let by = 10; by <= 60; by += 10) await touch('touchMove', by)
    await touch('touchEnd')
    await settle(page)
    let scrolled = (await page.evaluate(() => scrollY)) !== from ? 'scrolled' : 'not scrolled'
    record(here, 'Presses', side, { 'a touch that scrolls': `${scrolled}, ${await state()}` })
    await touch('touchStart')
    await touch('touchCancel')
    await settle(page)
    record(here, 'Presses', side, { 'a canceled touch': await state() })
    await page.keyboard.press('Escape')
    await settle(page)
  }

  await frame(page, preview)
  await openIt()
  await press(await controlOutside(page))
  record(here, 'Presses', side, { 'a press on the header’s theme button': await state() })
  await page.context().close()
  shots[here] = { ...shots[here], [side]: pictures }
}

/** One picture of the states, a column per side, each window at 60% of its size. */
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
const used = [...new Set(places.map(({ engine }) => engine))]
const browsers = Object.fromEntries(
  await Promise.all(used.map(async (engine) => [engine, await engines[engine].launch()] as const)),
) as Record<Engine, Browser>
const versions = used.map((engine) => `${engine} ${browsers[engine].version()}`).join(', ')
const captured = `${new Date().toISOString()} in headless ${versions}`
const failures: string[] = []
const jobs = places.flatMap((place) => sides.map((side) => () => compare(browsers[place.engine], side, place)))
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      // A page that loads too slowly on a busy machine gets a second try, whose readings replace the first's.
      await job()
        .catch(job)
        .catch((error: Error) => failures.push(error.message.split('\n').slice(0, 3).join(' ')))
  }),
)
if (failures.length === 0 && browsers.chromium) {
  let sheet = await browsers.chromium.newPage()
  for (let { engine, viewport, theme, here } of places) {
    if (engine === 'firefox' || (engine === 'webkit' && theme === 'dark')) continue
    let file = join(out, 'pairs', `${viewport.name}-${theme}${engine === 'chromium' ? '' : `-${engine}`}.webp`)
    writeFileSync(file, await board(sheet, `popover, ${here}`, shots[here]!))
  }
}
await Promise.all(Object.values(browsers).map((browser) => browser.close()))

const groups = ['Presses', 'The trigger', 'The popover']
const inputs = {
  captured,
  reference: `${values.shadcn}/docs/components/base/popover`,
  builds: { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] },
}
const ordered = Object.fromEntries(
  places.map(({ here }) => [here, Object.fromEntries(groups.map((group) => [group, readings[here]?.[group]]))]),
)
writeFileSync(join(out, 'touch.json'), `${JSON.stringify({ ...inputs, failures, readings: ordered }, null, 1)}\n`)

/** Each value of a group, with the places that read alike on one line. */
function rows(group: string) {
  let joined = new Map<string, string[]>()
  for (let { here } of places) {
    let row = readings[here]?.[group] ?? {}
    for (let property of new Set(sides.flatMap((side) => Object.keys(row[side] ?? {})))) {
      let id = [property, ...sides.map((side) => row[side]?.[property] ?? '-')].join(' | ')
      joined.set(id, [...(joined.get(id) ?? []), here])
    }
  }
  return [...joined].map(([id, ats]) => `| ${ats.length === places.length ? 'all' : ats.join('; ')} | ${id} |`)
}
writeFileSync(
  join(out, 'summary.md'),
  [
    '# Popover after a press outside, beside shadcn’s Nova, before and after #1599',
    '',
    `Captured ${captured}. Reference: ${inputs.reference}, build ${[...deployments].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. The desktop (1280×800) presses with a mouse and the phone (390×844) with a tap. Each press row says how often the popover closed, what has focus 350 ms later, and what the next Tab reaches.`,
    ...groups.flatMap((group) => [
      '',
      `## ${group}`,
      '',
      '| Where | Step | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...rows(group),
    ]),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out} in ${Math.round((Date.now() - started) / 1000)}s, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
