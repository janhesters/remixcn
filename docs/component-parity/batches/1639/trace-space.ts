// Compares the space above and below Trace's lead, Thinking and Tool Calls on
// shadcn's live page with two RemixCN builds, the one before #1639 and the one
// after it, in headless Chromium. It reads each example before, while and
// after it plays, plays it by mouse, touch and keyboard, and checks what the
// change must leave as it was: the answer's gap, focus, rows that open, what's
// announced and Reset. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1639/trace-space.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes trace-space.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { settle } from '../../style-capture.ts'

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
type Table = Record<string, Partial<Record<Side, string>>>
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const pages: Record<Side, string> = {
  shadcn: new URL('/docs/components/base/trace', values.shadcn).href,
  before: new URL('/docs/components/trace/', values.before).href,
  after: new URL('/docs/components/trace/', values.after).href,
}
const themes = ['light', 'dark'] as const
const viewports = [
  { name: '1280×800', file: 'desktop', width: 1280, height: 800, touch: false },
  { name: '390×844', file: 'phone', width: 390, height: 844, touch: true },
] as const
const examples = [
  { name: 'Lead', file: 'lead', heading: undefined, remixcn: 'TraceDemo', start: 'Replay', end: 'Replay' },
  {
    name: 'Thinking',
    file: 'thinking',
    heading: 'reasoning',
    remixcn: 'TraceThinking',
    start: 'Send message',
    end: 'Reset',
  },
  {
    name: 'Tool Calls',
    file: 'tool-calls',
    heading: 'tool',
    remixcn: 'TraceToolCalls',
    start: 'Send message',
    end: 'Reset',
  },
] as const
type Example = (typeof examples)[number]
type Input = 'mouse' | 'touch' | 'keyboard'

const spaces: Table = {}
const sizes: Table = {}
const plays: Table = {}
const conditions: Table = {}
interface Shot {
  image: Buffer
  bars: Array<{ top: number; height: number }>
}
const shots: Record<string, { caption: string; sides: Partial<Record<Side, Shot>> }> = {}
const deployments = new Set<string>()
const put = (table: Table, name: string, side: Side, value: string) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

async function withExample(
  side: Side,
  example: Example,
  options: BrowserContextOptions,
  use: (page: Page) => Promise<void>,
) {
  let context = await browser.newContext({ deviceScaleFactor: 2, reducedMotion: 'reduce', ...options })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(20_000)
    let load = () => page.goto(pages[side], { waitUntil: 'load', timeout: 40_000 })
    // The live page sometimes doesn't finish loading, so a load gets four tries. No measurement does.
    let response = await load().catch(load).catch(load).catch(load)
    if (!response?.ok()) throw new Error(`${pages[side]}: ${response?.status()}`)
    if (side === 'shadcn') deployments.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    let scripts = options.javaScriptEnabled !== false
    let own = `[data-docs-example="${example.remixcn}"] [data-docs-preview]`
    if (side !== 'shadcn') {
      await page.evaluate(async (file) => {
        let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
        document.fonts.add(await face.load())
      }, inter)
      if (scripts) await page.locator(`${own}:not(:has([inert]))`).waitFor()
    }
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates its previews without a mark to wait for.
    if (scripts) await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
    let place = side === 'shadcn' ? { selector: '.preview', heading: example.heading } : { selector: own }
    if ((await locatePreview(page, place, 'data-parity-demo', 'button')) !== 'found')
      throw new Error(`${side} has no ${example.name}`)
    await demo(page).evaluate((root) => {
      let words = ['Replay', 'Send message', 'Reset']
      let button = [...root.querySelectorAll('button')].find((one) => words.includes(one.textContent!.trim()))!
      button.parentElement!.setAttribute('data-parity-turn', '')
    })
    await turn(page).scrollIntoViewIfNeeded()
    await use(page)
  } finally {
    await context.close()
  }
}

const demo = (page: Page) => page.locator('[data-parity-demo]')
const turn = (page: Page) => page.locator('[data-parity-turn]')
const control = (page: Page, name: string) => turn(page).getByRole('button', { name, exact: true })

/** Runs in the page: the space between the example's edges and its first and last parts, in CSS pixels. */
function readSpace(root: Element) {
  let round = (value: number) => Math.round(value * 100) / 100
  let edge = root.getBoundingClientRect()
  let { paddingTop, paddingBottom } = getComputedStyle(root)
  let parts = [...root.children].map((part) => part.getBoundingClientRect())
  let steps = root.querySelector('[data-slot="message-content"] > [data-slot="trace"]')
  let answer = steps?.parentElement!.querySelector(':scope > p')
  let last = [...(steps?.children ?? [])].filter((row) => getComputedStyle(row).position !== 'absolute').at(-1)
  let above = round(parts[0]!.top - edge.top)
  let below = round(edge.bottom - parts.at(-1)!.bottom)
  return {
    messages: root.querySelectorAll('[data-slot="message"]').length,
    padding: `${paddingTop} and ${paddingBottom}`,
    above,
    below,
    height: round(edge.height),
    inner: round(edge.height - parseFloat(paddingTop) - parseFloat(paddingBottom)),
    answer: answer && last ? round(answer.getBoundingClientRect().top - last.getBoundingClientRect().bottom) : null,
  }
}

const read = (page: Page) => turn(page).evaluate(readSpace)

async function press(page: Page, name: string, how: Input) {
  let button = control(page, name)
  if (how === 'mouse') await button.click()
  else if (how === 'touch') await button.tap()
  else {
    await button.focus()
    await page.keyboard.press('Enter')
  }
}

/** The turn is over once its answer shows and its button can be pressed again. */
async function finished(page: Page, example: Example) {
  await turn(page).locator('[data-slot="message-content"] > p').waitFor({ timeout: 30_000 })
  await turn(page)
    .locator('button:not([aria-disabled="true"]):enabled')
    .filter({ hasText: new RegExp(`^${example.end}$`) })
    .waitFor({ timeout: 30_000 })
}

/** Reads and pictures one example at rest, and again once its turn played. */
async function measure(
  side: Side,
  example: Example,
  viewport: (typeof viewports)[number],
  theme: (typeof themes)[number],
) {
  let options = {
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
  }
  await withExample(side, example, options, async (page) => {
    let record = async (state: string, file: string) => {
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      if (!viewport.touch) await page.mouse.move(1, 1)
      await turn(page).evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await settle(page)
      let now = await read(page)
      let where = `${example.name}, ${state}, ${viewport.name} ${theme}`
      // An empty example keeps its button at the bottom, so only its padding says what's above.
      let above = now.messages ? `${now.above}px` : now.padding.split(' ')[0]!
      put(spaces, `${where}: above and below`, side, `${above} and ${now.below}px`)
      if (now.answer !== null) put(spaces, `${where}: steps to the answer`, side, `${now.answer}px`)
      put(sizes, `${where}: height, and without its padding`, side, `${now.height} and ${now.inner}`)
      let box = (await turn(page).boundingBox())!
      let clip = { x: Math.max(0, box.x - 16), y: Math.max(0, box.y), width: box.width + 32, height: box.height }
      let image = await page.screenshot({ clip, animations: 'disabled' })
      let name = `${example.file}-${file}-${viewport.file}-${theme}`
      let shot = (shots[name] ??= { caption: `Trace, ${where}, at twice its size`, sides: {} })
      shot.sides[side] = {
        image,
        bars: [
          { top: 0, height: parseFloat(above) * 2 },
          { top: (now.height - now.below) * 2, height: now.below * 2 },
        ],
      }
    }
    let how: Input = viewport.touch ? 'touch' : 'mouse'
    await record(example.start === example.end ? 'as the page opens' : 'before sending', 'rest')
    await press(page, example.start, how)
    if (example.start === example.end)
      await turn(page).locator('[data-slot="message-content"] > p').waitFor({ state: 'detached' })
    await finished(page, example)
    await record(example.start === example.end ? 'after Replay' : 'after sending', 'played')
  })
}

/** Plays a turn, reading every frame, and what the press, the announcements and Reset did. */
async function play(side: Side, example: Example, how: Input, reducedMotion: 'reduce' | 'no-preference') {
  let { width, height } = viewports[how === 'touch' ? 1 : 0]
  let options = { viewport: { width, height }, hasTouch: how === 'touch', reducedMotion }
  await withExample(side, example, options, async (page) => {
    let where = `${example.name}, ${how}, ${reducedMotion === 'reduce' ? 'reduced motion' : 'motion'}`
    await turn(page).evaluate((root) => {
      let state = { spaces: [] as string[], said: [] as string[], stop: false }
      Object.assign(window, { parityWatch: state })
      let round = (value: number) => Math.round(value * 100) / 100
      let last = ''
      let frame = () => {
        let first = root.querySelector(':scope > [data-slot="message"]')
        if (first) {
          let above = round(first.getBoundingClientRect().top - root.getBoundingClientRect().top)
          let space = `${above}px and ${getComputedStyle(root).paddingBottom}`
          if (!state.spaces.includes(space)) state.spaces.push(space)
        }
        let words = root.querySelector('[data-slot="trace-announcer"]')?.textContent?.trim() ?? ''
        if (words && words !== last) state.said.push(words)
        last = words
        if (!state.stop) requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    })
    await press(page, example.start, how)
    let focus = await page.evaluate(() => {
      let focused = document.activeElement
      return !focused || focused === document.body ? 'the page' : `${focused.textContent?.trim()}`
    })
    await turn(page).locator('[data-slot="message-content"] > p').waitFor({ state: 'detached' })
    await finished(page, example)
    let seen = await page.evaluate(() => {
      let state = (window as unknown as { parityWatch: { spaces: string[]; said: string[]; stop: boolean } })
        .parityWatch
      state.stop = true
      return state
    })
    put(plays, `${where}: above and below on every frame with a message`, side, seen.spaces.join(', '))
    put(plays, `${where}: focus after the press`, side, focus)
    put(plays, `${where}: announced`, side, seen.said.join(' · ') || 'nothing')
    if (example.end !== example.start) {
      await press(page, example.end, how)
      await control(page, example.start).waitFor()
      let now = await read(page)
      put(
        plays,
        `${where}: after Reset`,
        side,
        `${now.messages} messages, ${now.height}px tall, padding ${now.padding}`,
      )
    }
  })
}

/** Opens and closes the last row that opens, by keyboard, once the turn is over. */
async function disclose(side: Side, example: Example) {
  await withExample(side, example, { viewport: { width: 1280, height: 800 } }, async (page) => {
    if (example.start !== example.end) {
      await press(page, example.start, 'mouse')
      await finished(page, example)
    }
    await settle(page)
    let row = turn(page).locator('[data-slot="trace"] button[aria-expanded]').last()
    let states: string[] = []
    for (let step = 0; step < 2; step++) {
      await row.focus()
      await page.keyboard.press('Enter')
      await settle(page)
      let now = await read(page)
      let state = (await row.getAttribute('aria-expanded')) === 'true' ? 'open' : 'closed'
      states.push(`${state}: ${now.above}px and ${now.below}px, answer ${now.answer}px below`)
    }
    put(conditions, `${example.name}: a row opened and closed with Enter`, side, states.join('; '))
  })
}

/** Each example at 320px with text at 200%, in forced colors, with an app's own spacing, and without JavaScript. */
async function strain(side: Side, example: Example) {
  let says = async (page: Page) => {
    let now = await read(page)
    return `padding ${now.padding}, ${now.below}px below the button`
  }
  let desktop = { width: 1280, height: 800 }
  await withExample(side, example, { viewport: { width: 320, height: 640 }, hasTouch: true }, async (page) => {
    await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
    await settle(page)
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    let fits = wide ? 'page scrolls sideways' : 'page fits'
    put(conditions, `${example.name}: 320px, text at 200%`, side, `${await says(page)}, ${fits}`)
  })
  await withExample(side, example, { viewport: desktop, forcedColors: 'active' }, async (page) => {
    put(conditions, `${example.name}: forced colors`, side, await says(page))
  })
  await withExample(side, example, { viewport: desktop }, async (page) => {
    await page.addStyleTag({ content: ':root { --spacing: 0.375rem !important }' })
    await settle(page)
    put(conditions, `${example.name}: an app's --spacing of 6px`, side, await says(page))
  })
  await withExample(side, example, { viewport: desktop, javaScriptEnabled: false }, async (page) => {
    put(conditions, `${example.name}: without JavaScript`, side, await says(page))
  })
}

/** Draws the three pictures beside each other at one scale, and marks the space above and below each. */
async function draw(name: string) {
  let { caption, sides: taken } = shots[name]!
  let page = await browser.newPage()
  try {
    let pictures = sides.map((side) => {
      let { image, bars } = taken[side]!
      return { title: titles[side], source: image.toString('base64'), bars }
    })
    let data = await page.evaluate(
      async ({ pictures, caption }) => {
        let loaded = await Promise.all(
          pictures.map(async ({ source, ...rest }) => {
            let image = new Image()
            image.src = `data:image/png;base64,${source}`
            await image.decode()
            return { ...rest, image }
          }),
        )
        let [gap, head] = [24, 84]
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = head + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image, bars } of loaded) {
          let [above, below] = bars.map(({ height }) => Math.round(height / 2))
          context.fillStyle = '#111111'
          context.fillText(`${title}: ${above}px above, ${below}px below`, left, 68)
          context.drawImage(image, left, head)
          context.fillStyle = '#e11d48'
          for (let { top, height } of bars) context.fillRect(left + 8, head + top, 10, height)
          left += image.width + gap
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

const jobs = sides.flatMap((side) =>
  examples.flatMap((example) => [
    ...viewports.flatMap((viewport) => themes.map((theme) => () => measure(side, example, viewport, theme))),
    ...(['mouse', 'touch', 'keyboard'] as const).map((how) => () => play(side, example, how, 'reduce')),
    () => play(side, example, 'mouse', 'no-preference'),
    () => disclose(side, example),
    () => strain(side, example),
  ]),
)
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let name of Object.keys(shots)) await draw(name)
await browser.close()

const sorted = (table: Table): Table =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1)))
const tables = { spaces, sizes, plays, conditions }
writeFileSync(
  join(out, 'trace-space.json'),
  `${JSON.stringify(
    {
      captured,
      reference: pages.shadcn,
      builds: { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] },
      ...Object.fromEntries(Object.entries(tables).map(([name, table]) => [name, sorted(table)])),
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
    "# The space above and below Trace's examples beside shadcn's, before and after #1639",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${[...deployments].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('Spacing', "From the example's edges to its first part and its button, in CSS pixels.", spaces),
    ...section('Heights', 'In CSS pixels.', sizes),
    ...section('Playing a turn', 'Read on every frame while a turn plays.', plays),
    ...section('Other conditions', 'Rows that open, and the examples under strain.', conditions),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
