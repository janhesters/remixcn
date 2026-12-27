// Compares Select's trigger after a press outside its open list on shadcn's
// page, in Nova, and on two RemixCN builds, the one before #1659 and the one
// after it, in headless Chromium. A key has highlighted an option each time.
// It reads the border, the ring, the outline and what has focus, then goes on
// with the keyboard, another control and another press. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1659/dismissal.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes dismissal.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

const { values } = parseArgs({
  options: {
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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const windows = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 },
] as const
type Window = (typeof windows)[number]
const plain = { colorScheme: 'light', contrast: 'no-preference', forcedColors: 'none' } as const
const modes = {
  light: plain,
  dark: { ...plain, colorScheme: 'dark' },
  'light, more contrast': { ...plain, contrast: 'more' },
  'dark, more contrast': { ...plain, colorScheme: 'dark', contrast: 'more' },
  'forced colors': { ...plain, forcedColors: 'active' },
} as const
type Mode = keyof typeof modes
const spec = specs.find(({ name }) => name === 'select')!
const examples = { lead: 'Valid (the lead example)', invalid: 'Invalid' } as const
type Example = keyof typeof examples
const picturedSteps = ['At rest', 'A key highlighted an option', 'Closed with a press outside', 'Closed with Escape']

const readings: Record<string, Record<string, Row>> = {}
const shots: Record<string, Record<string, Row<Buffer>>> = {}
const errors: Row<string>[] = []
const builds = new Set<string>()

/** Runs in the page: the trigger's border, the ring around it and its outline, as sRGB, and whether it has focus. */
function read(trigger: Element) {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    let over = (surface: string) => {
      context.clearRect(0, 0, 1, 1)
      for (let layer of [surface, color]) {
        context.fillStyle = layer
        context.fillRect(0, 0, 1, 1)
      }
      return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
    }
    let [black, white] = [over('#000'), over('#fff')]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'none'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return `rgb(${own})${alpha > 0.995 ? '' : ` at ${Math.round(alpha * 100)}%`}`
  }
  let style = getComputedStyle(trigger)
  let shadow = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => /^\s*(\w+\([^)]*\)) (.*)$/.exec(layer))
    .filter((layer) => layer && !layer[2]!.startsWith('0px 0px 0px 0px') && rgb(layer[1]!) !== 'none')
    .map((layer) => `${layer![2]!.replace('0px 0px 0px ', '')} ${rgb(layer![1]!)}`)
  let outline = style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${rgb(style.outlineColor)}`
  let active = document.activeElement
  let focus = active === trigger ? 'trigger' : active?.closest('[role="listbox"]') ? 'list' : 'elsewhere'
  if (!active || active === document.body) focus = 'page'
  return `border ${rgb(style.borderTopColor)}; ring ${shadow.join(', ') || 'none'}; outline ${outline}; focus ${focus}`
}

// shadcn's static files keep their name for good, so its pages share one download of each, tried again on a slow line.
const files = new Map<string, Promise<{ status: number; headers: Record<string, string>; body: Buffer }>>()
async function download(
  url: string,
  attempt = 1,
): Promise<{ status: number; headers: Record<string, string>; body: Buffer }> {
  try {
    let response = await fetch(url, { signal: AbortSignal.timeout(12_000) })
    let headers = Object.fromEntries(response.headers)
    // fetch() already unpacked the body.
    delete headers['content-encoding']
    delete headers['content-length']
    return { status: response.status, headers, body: Buffer.from(await response.arrayBuffer()) }
  } catch (error) {
    if (attempt === 4) throw error
    return download(url, attempt + 1)
  }
}

/** One window's context, whose pages share what they load. */
async function openContext(browser: Browser, window: Window) {
  let context = await browser.newContext({
    viewport: { width: window.width, height: window.height },
    deviceScaleFactor: 2,
    hasTouch: window.name === 'phone',
    reducedMotion: 'reduce',
  })
  await context.route(`${origins.shadcn}/_next/static/**`, async (route) => {
    let url = route.request().url()
    if (!files.has(url)) files.set(url, download(url))
    await route.fulfill(await files.get(url)!)
  })
  return context
}

async function openPage(context: BrowserContext, side: Side) {
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 60_000 })
  if (!response?.ok()) throw new Error(`${side}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // An example takes a press once it runs in the browser.
  await page.waitForFunction(
    (shadcn) => {
      if (!shadcn) return !document.querySelector('[data-docs-preview] [inert]')
      let button = document.querySelector('.preview button')
      return !!button && Object.keys(button).some((key) => key.startsWith('__reactProps'))
    },
    side === 'shadcn',
    { timeout: 60_000 },
  )
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1000)
  for (let id of Object.keys(examples)) {
    let example = spec.examples.find((candidate) => candidate.id === id)!
    let found = await locatePreview(page, example[side === 'shadcn' ? 'shadcn' : 'remixcn']!, `data-m-${id}`, spec.root)
    if (found !== 'found') throw new Error(`${side} ${id}: ${found}`)
  }
  return page
}

/** Waits until every finite transition ended, so nothing reads mid-way. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let finite = document
      .getAnimations()
      .filter((animation) => Number.isFinite(Number(animation.effect?.getComputedTiming().endTime)))
    await Promise.race([
      Promise.allSettled(finite.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

async function reaches(page: Page, trigger: Locator, open: boolean) {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (((await trigger.getAttribute('aria-expanded')) === 'true') === open) {
      await settle(page)
      // Base UI ignores the release of the press that opened the list for its first 200ms or so.
      return page.waitForTimeout(250)
    }
    await page.waitForTimeout(50)
  }
  throw new Error(`A list doesn't ${open ? 'open' : 'close'}`)
}

/** Closes the list each way in one example, and notes the trigger's look and the focus after each step. */
async function walk(page: Page, side: Side, window: Window, mode: Mode, id: Example) {
  let touch = window.name === 'phone'
  let trigger = page.locator(`[data-m-${id}]`).locator(spec.root).first()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  let at = `${window.name}, ${mode}, ${examples[id]}`
  let note = async (step: string) => {
    await settle(page)
    ;((readings[at] ??= {})[step] ??= {})[side] = await trigger.evaluate(read)
    if (!picturedSteps.includes(step) || !(mode === 'light' || mode === 'dark')) return
    let box = (await trigger.boundingBox())!
    // The error message is under the trigger, and the open list too.
    let clip = { x: Math.max(0, box.x - 24), y: box.y - 40, width: box.width + 48, height: 130 }
    let steps = (shots[`${window.name}-${mode}`] ??= {})
    ;(steps[`${examples[id]}: ${step}`] ??= {})[side] = await page.screenshot({ clip })
  }
  let press = async (open: boolean) => {
    let box = (await trigger.boundingBox())!
    // Without a list to open, the press goes to the page's empty margin.
    let [x, y] = open ? [box.x + box.width / 2, box.y + box.height / 2] : [4, touch ? 700 : 500]
    await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await reaches(page, trigger, open)
  }
  let highlight = async () => {
    await press(true)
    await page.keyboard.press('ArrowDown')
    await settle(page)
  }

  await note('At rest')
  // Only the page's first example has seen no key yet.
  if (mode === 'light' && id === 'lead') {
    await press(true)
    await press(false)
    await note('Closed with a press outside, before any key')
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  }
  await highlight()
  await note('A key highlighted an option')
  await press(false)
  await note('Closed with a press outside')
  await page.keyboard.press('Enter')
  await reaches(page, trigger, true)
  await page.keyboard.press('ArrowDown')
  await note('Opened again with a key')
  await page.keyboard.press('Escape')
  await reaches(page, trigger, false)
  await note('Closed with Escape')

  await highlight()
  await press(false)
  await page.keyboard.press('Tab')
  await note('Closed with a press outside, then Tab to the next control')
  await page.keyboard.press('Shift+Tab')
  await note('Shift+Tab back to the trigger')

  await highlight()
  await press(false)
  await press(true)
  await note('Closed with a press outside, then pressed open again')
  await press(false)
  await note('Closed with a press outside, without a key')
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  if (touch && mode === 'light' && id === 'invalid')
    errors.push({ [side]: await page.locator(`[data-m-${id}]`).innerText() })
}

/** Draws the pictures of one window and theme: a row for each step, shadcn, before and after beside each other at one scale. */
async function draw(page: Page, steps: Record<string, Row<Buffer>>, dark: boolean) {
  let order = Object.values(examples).flatMap((title) => picturedSteps.map((step) => `${title}: ${step}`))
  let rows = order.map((step) => ({
    step,
    pictures: sides.map((side) => ({
      title: titles[side],
      source: `data:image/png;base64,${steps[step]![side]!.toString('base64')}`,
    })),
  }))
  let data = await page.evaluate(
    async ({ rows, dark }) => {
      let drawn = await Promise.all(
        rows.map(async ({ step, pictures }) => ({
          step,
          pictures: await Promise.all(
            pictures.map(async ({ title, source }) => {
              let image = new Image()
              image.src = source
              await image.decode()
              return { title, image }
            }),
          ),
        })),
      )
      let gap = 24
      let column = Math.max(...drawn.flatMap(({ pictures }) => pictures.map(({ image }) => image.width)))
      let canvas = document.createElement('canvas')
      canvas.width = gap + 3 * (column + gap)
      canvas.height = gap + drawn.reduce((total, { pictures }) => total + 72 + pictures[0]!.image.height + gap, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = dark ? '#404040' : '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = dark ? '#fafafa' : '#111111'
      let top = gap
      for (let { step, pictures } of drawn) {
        context.font = '600 24px sans-serif'
        context.fillText(step, gap, top + 20)
        context.font = '22px sans-serif'
        for (let [index, { title, image }] of pictures.entries()) {
          let left = gap + index * (column + gap)
          context.fillText(title, left, top + 56)
          context.drawImage(image, left, top + 72)
        }
        top += 72 + pictures[0]!.image.height + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    { rows, dark },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
// Two pages for each window and side, side by side, each with some of the modes.
const shares: Mode[][] = [
  ['light', 'dark'],
  ['light, more contrast', 'dark, more contrast', 'forced colors'],
]
await Promise.all(
  sides.flatMap((side) =>
    windows.map(async (window) => {
      let context = await openContext(browser, window)
      await Promise.all(
        shares.map(async (share) => {
          let page = await openPage(context, side)
          for (let mode of share) {
            await page.emulateMedia({ ...modes[mode], reducedMotion: 'reduce' })
            for (let id of Object.keys(examples) as Example[]) await walk(page, side, window, mode, id)
          }
        }),
      )
      await context.close()
    }),
  ),
)
const board = await browser.newPage()
for (let [name, steps] of Object.entries(shots))
  writeFileSync(join(out, 'pairs', `${name}.webp`), await draw(board, steps, name.endsWith('dark')))
await browser.close()

// The pages finish in any order, so the record follows the windows, modes and examples.
const sorted = Object.fromEntries(
  windows
    .flatMap(({ name }) =>
      Object.values(examples).flatMap((title) => Object.keys(modes).map((mode) => `${name}, ${mode}, ${title}`)),
    )
    .map((key) => [
      key,
      Object.fromEntries(
        Object.entries(readings[key]!).map(([step, row]) => [
          step,
          Object.fromEntries(sides.map((side) => [side, row[side]!])),
        ]),
      ),
    ]),
)
const message = Object.assign({}, ...errors) as Row
const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'dismissal.json'),
  `${JSON.stringify({ captured, builds: refs, invalidExampleText: message, readings: sorted }, null, 1)}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Select's trigger after a press outside the open list, beside shadcn's Nova, before and after #1659",
    '',
    `Captured ${captured}, by [\`dismissal.ts\`](../../../batches/1659/dismissal.ts). Reference: ${origins.shadcn}${spec.shadcnPath}, deployment \`${refs.shadcn}\`. Before: \`${refs.before}\`. After: \`${refs.after}\`.`,
    '',
    "`ring` is the trigger's shadow, `outline` RemixCN's focus outline, and `focus` what has focus: the trigger, the list, another control (`elsewhere`) or nothing (`page`). The phone window uses touch, the desktop a mouse.",
    '',
    ...Object.entries(sorted).flatMap(([name, steps]) => [
      `## ${name[0]!.toUpperCase()}${name.slice(1)}`,
      '',
      '| Step | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- |',
      ...Object.entries(steps).map(([step, row]) => `| ${step} | ${sides.map((side) => row[side]).join(' | ')} |`),
      '',
    ]),
  ]
    .join('\n')
    .replace(/\n+$/, '\n'),
)
console.log(`Wrote ${out}`)
