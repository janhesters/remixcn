// Compares the border of Select's Invalid example on shadcn's page, in Nova,
// and on two RemixCN builds, the one before #1635 and the one after it, in
// headless Chromium: at rest, pressed, open, with an option a key highlighted,
// closed again each way, and with a choice. It reads the lead example, a valid
// select, the same way. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1635/invalid.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes invalid.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
const origins: Record<Side, string> = {
  shadcn: 'https://ui.shadcn.com',
  before: values.before,
  after: values.after,
}
const windows = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'phone', width: 390, height: 844 },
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
const pictured: Mode[] = ['light', 'dark']
const spec = specs.find(({ name }) => name === 'select')!
const examples = { invalid: 'Invalid', lead: 'Lead, a valid select' } as const
type Example = keyof typeof examples

const readings: Record<string, Record<string, Row>> = {}
const shots: Record<string, Record<string, Row<Buffer>>> = {}
const builds = new Set<string>()

/** Runs in the page: the trigger's border, the ring around it and its focus outline, as sRGB. */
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
  return `border ${rgb(style.borderTopColor)}; ring ${shadow.join(', ') || 'none'}; outline ${outline}`
}

async function openPage(browser: Browser, side: Side, window: Window) {
  let context = await browser.newContext({
    viewport: { width: window.width, height: window.height },
    deviceScaleFactor: 2,
    hasTouch: window.name === 'phone',
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 90_000 })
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

/** Presses, opens, highlights, closes and chooses in one example, and notes the trigger's look after each step. */
async function walk(page: Page, side: Side, window: Window, mode: Mode, id: Example) {
  let touch = window.name === 'phone'
  let root = page.locator(`[data-m-${id}]`)
  let trigger = root.locator(spec.root).first()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  let at = `${window.name}, ${mode}, ${examples[id]}`
  let note = async (step: string, picture = true) => {
    await settle(page)
    ;((readings[at] ??= {})[step] ??= {})[side] = await trigger.evaluate(read)
    if (!picture || id !== 'invalid' || !pictured.includes(mode)) return
    let box = (await trigger.boundingBox())!
    let clip = { x: Math.max(0, box.x - 24), y: box.y - 40, width: box.width + 48, height: 230 }
    let shoot = async (name: string) =>
      (((shots[`${window.name}-${mode}`] ??= {})[name] ??= {})[side] = await page.screenshot({ clip }))
    await shoot(step)
    // With a mouse, the list opens over the trigger. A second picture leaves it out.
    if (touch || (await trigger.getAttribute('aria-expanded')) !== 'true') return
    let hidden = await page.addStyleTag({ content: '[data-slot="select-content"] { opacity: 0 !important }' })
    await settle(page)
    await shoot(`${step}, without the list that covers it`)
    await hidden.evaluate((element) => (element as HTMLStyleElement).remove())
  }
  let box = (await trigger.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  let outside = async () => {
    // The page's empty margin.
    await (touch ? page.touchscreen.tap(4, 700) : page.mouse.click(4, 500))
    await reaches(page, trigger, false)
  }

  await note('At rest')
  if (touch) {
    await page.touchscreen.tap(x, y)
    await reaches(page, trigger, true)
    await note('Tapped open')
  } else {
    await page.mouse.move(x, y)
    await page.mouse.down()
    await reaches(page, trigger, true)
    await note('Pressed')
    await page.mouse.up()
    await note('Released, list open', false)
  }
  await page.keyboard.press('ArrowDown')
  await note('A key highlighted an option')
  await outside()
  await note('Closed with a press outside')
  await trigger.focus()
  await page.keyboard.press('Enter')
  await reaches(page, trigger, true)
  await page.keyboard.press('ArrowDown')
  await note('Opened and highlighted with keys', false)
  await page.keyboard.press('Escape')
  await reaches(page, trigger, false)
  await note('Closed with Escape')
  await page.keyboard.press('Enter')
  await reaches(page, trigger, true)
  let banana = (await page.locator('[role="option"]:visible', { hasText: 'Banana' }).boundingBox())!
  let point = [banana.x + banana.width / 2, banana.y + banana.height / 2] as const
  await (touch ? page.touchscreen.tap(...point) : page.mouse.click(...point))
  await reaches(page, trigger, false)
  if (!(await trigger.innerText()).includes('Banana')) throw new Error(`${side} ${at}: no choice`)
  await note('Banana chosen')
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.mouse.move(2, 2)
  await note('Banana chosen, focus gone', false)
}

/** Draws the pictures of one window and theme: a row for each step, shadcn, before and after beside each other at one scale. */
async function draw(page: Page, steps: Record<string, Row<Buffer>>, dark: boolean) {
  let rows = Object.entries(steps).map(([step, row]) => ({
    step,
    pictures: sides.map((side) => ({
      title: titles[side],
      source: `data:image/png;base64,${row[side]!.toString('base64')}`,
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
await Promise.all(
  sides.flatMap((side) =>
    windows.map(async (window) => {
      for (let mode of Object.keys(modes) as Mode[]) {
        // A fresh page for each mode starts without a choice.
        let page = await openPage(browser, side, window)
        await page.emulateMedia({ ...modes[mode], reducedMotion: 'reduce' })
        for (let id of Object.keys(examples) as Example[]) await walk(page, side, window, mode, id)
        await page.context().close()
      }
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
const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(join(out, 'invalid.json'), `${JSON.stringify({ captured, builds: refs, readings: sorted }, null, 1)}\n`)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# An invalid Select's border beside shadcn's Nova, before and after #1635",
    '',
    `Captured ${captured}, by [\`invalid.ts\`](../../../batches/1635/invalid.ts). Reference: ${origins.shadcn}${spec.shadcnPath}, deployment \`${refs.shadcn}\`. Before: \`${refs.before}\`. After: \`${refs.after}\`.`,
    '',
    "`ring` is the trigger's shadow, and `outline` RemixCN's focus outline. The desktop window uses a mouse, the phone touch.",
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
