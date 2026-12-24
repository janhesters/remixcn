// Compares the space between the steps and the answer in Trace's lead,
// Thinking and Tool Calls on shadcn's live page with two RemixCN builds, the
// one before #1626 and the one after it, in headless Chromium. It plays each
// turn by mouse, touch and keyboard, reads the space on every frame, also
// before the answer shows, opens a row while its step runs, and reads the
// lead at 320px with text at 200% and without JavaScript. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1626/trace-answer.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes trace-answer.json, summary.md and pairs/ into the folder --out names.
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
type Viewport = (typeof viewports)[number]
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

const gaps: Table = {}
const sizes: Table = {}
const looks: Table = {}
const plays: Table = {}
const conditions: Table = {}
const shots: Record<string, Partial<Record<Side, { image: Buffer; top: number; bottom: number }>>> = {}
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
    // The live page sometimes doesn't finish loading, so a load gets a second try. No measurement does.
    let response = await load().catch(load)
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
    await demo(page).scrollIntoViewIfNeeded()
    await use(page)
  } finally {
    await context.close()
  }
}

const demo = (page: Page) => page.locator('[data-parity-demo]')
const control = (page: Page, name: string) => demo(page).getByRole('button', { name, exact: true })

/** Runs in the page: where the steps end and the answer starts, in CSS pixels, and how both look. */
function readTurn(root: Element) {
  let round = (value: number) => Math.round(value * 100) / 100
  let steps = root.querySelector('[data-slot="message-content"] > [data-slot="trace"]')!
  let content = steps.parentElement!
  let answer = content.querySelector(':scope > p')!
  let question = root.querySelector('[data-slot="message"]')!.getBoundingClientRect()
  let last = [...steps.children].filter((row) => getComputedStyle(row).position !== 'absolute').at(-1)!
  let chat = root.querySelector('[data-slot="message"]')!.parentElement!
  let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'none' : `rgb(${r}, ${g}, ${b})`
  }
  let box = steps.getBoundingClientRect()
  let text = answer.getBoundingClientRect()
  let style = getComputedStyle(answer)
  let rows = [...steps.children].map((row) => row.getBoundingClientRect()).filter((row) => row.height > 1)
  let turn = chat.getBoundingClientRect()
  let { paddingTop, paddingBottom } = getComputedStyle(chat)
  let lines = Math.round(text.height / parseFloat(style.lineHeight))
  return {
    top: last.getBoundingClientRect().bottom,
    bottom: text.top,
    gap: {
      'last step to the answer': `${round(text.top - last.getBoundingClientRect().bottom)}px`,
      'question to the first step': `${round(box.top - question.bottom)}px`,
      'between the steps':
        [...new Set(rows.slice(1).map((row, index) => `${round(row.top - rows[index]!.bottom)}px`))].join(', ') ||
        'one step',
    },
    size: {
      'whole turn, without padding': `${round(turn.width)} × ${round(turn.height - parseFloat(paddingTop) - parseFloat(paddingBottom))}`,
      steps: `${round(box.width)} × ${round(box.height)}`,
      answer: `${round(text.width)} × ${round(text.height)}, ${lines} ${lines === 1 ? 'line' : 'lines'}`,
    },
    look: {
      'answer text': `${style.fontSize} on ${style.lineHeight}, ${rgb(style.color)}`,
      'border and fill of the steps, the answer and their message': [steps, answer, content]
        .map((part) => {
          let { borderTopWidth, backgroundColor } = getComputedStyle(part)
          return `${borderTopWidth} ${rgb(backgroundColor)}`
        })
        .join(', '),
    },
  }
}

/** Reads, on every frame until it stops, the space below the steps and what the live region says. */
async function watch(page: Page) {
  await demo(page).evaluate((root) => {
    let state = { empty: 0, frames: 0, spaces: [] as number[], said: [] as string[], stop: false }
    Object.assign(window, { parityWatch: state })
    let last = ''
    let frame = () => {
      let steps = root.querySelector('[data-slot="message-content"] > [data-slot="trace"]')
      let content = steps?.parentElement
      if (steps && content) {
        let answer = content.querySelector(':scope > p')
        let end = steps.getBoundingClientRect().bottom
        if (answer) {
          let space = Math.round((answer.getBoundingClientRect().top - end) * 100) / 100
          if (!state.spaces.includes(space)) state.spaces.push(space)
        } else {
          state.frames++
          state.empty = Math.max(state.empty, Math.round((content.getBoundingClientRect().bottom - end) * 100) / 100)
        }
      }
      let words = root.querySelector('[data-slot="trace-announcer"]')?.textContent?.trim() ?? ''
      if (words && words !== last) state.said.push(words)
      last = words
      if (!state.stop) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
  return () =>
    page.evaluate(() => {
      let state = (
        window as unknown as {
          parityWatch: { empty: number; frames: number; spaces: number[]; said: string[]; stop: boolean }
        }
      ).parityWatch
      state.stop = true
      return state
    })
}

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
  await demo(page).locator('[data-slot="message-content"] > p').waitFor({ timeout: 30_000 })
  await demo(page)
    .locator('button:not([aria-disabled="true"]):enabled')
    .filter({ hasText: new RegExp(`^${example.end}$`) })
    .waitFor({ timeout: 30_000 })
}

/** Each finished turn, measured and pictured. The lead is finished as the page opens. */
async function measure(side: Side, example: Example, viewport: Viewport, theme: (typeof themes)[number]) {
  let options = {
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
  }
  await withExample(side, example, options, async (page) => {
    if (example.start !== example.end) {
      await press(page, example.start, viewport.touch ? 'touch' : 'mouse')
      await finished(page, example)
    }
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    if (!viewport.touch) await page.mouse.move(1, 1)
    let chat = demo(page).locator('[data-slot="message"]').first().locator('..')
    await chat.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await settle(page)
    let read = await demo(page).evaluate(readTurn)
    let where = `${example.name}, ${viewport.name} ${theme}`
    for (let [name, value] of Object.entries(read.gap)) put(gaps, `${where}: ${name}`, side, value)
    for (let [name, value] of Object.entries(read.size)) put(sizes, `${where}: ${name}`, side, value)
    for (let [name, value] of Object.entries(read.look)) put(looks, `${where}: ${name}`, side, value)
    let box = (await chat.boundingBox())!
    let clip = {
      x: Math.max(0, box.x - 16),
      y: Math.max(0, box.y - 12),
      width: box.width + 32,
      height: box.height + 24,
    }
    let image = await page.screenshot({ clip, animations: 'disabled' })
    ;(shots[`${example.file}-${viewport.file}-${theme}`] ??= {})[side] = {
      image,
      top: (read.top - clip.y) * 2,
      bottom: (read.bottom - clip.y) * 2,
    }
  })
}

/** Plays a turn twice, with Reset between where the example has one, and reads what each frame showed. */
async function play(side: Side, example: Example, how: Input, reducedMotion: 'reduce' | 'no-preference') {
  let { width, height } = viewports[how === 'touch' ? 1 : 0]
  await withExample(
    side,
    example,
    { viewport: { width, height }, hasTouch: how === 'touch', reducedMotion },
    async (page) => {
      let where = `${example.name}, ${how}, ${reducedMotion === 'reduce' ? 'reduced motion' : 'motion'}`
      for (let turn of ['first', 'second']) {
        let stop = await watch(page)
        // The lead's finished turn shows until Replay, so only what follows the press counts.
        await press(page, example.start, how)
        let focus = await page.evaluate(() => {
          let focused = document.activeElement
          return !focused || focused === document.body ? 'the page' : `${focused.textContent?.trim()}`
        })
        await demo(page).locator('[data-slot="message-content"] > p').waitFor({ state: 'detached' })
        await finished(page, example)
        let seen = await stop()
        put(
          plays,
          `${where}: ${turn} turn, space below the steps before the answer`,
          side,
          seen.frames ? `at most ${seen.empty}px` : 'never without one',
        )
        put(
          plays,
          `${where}: ${turn} turn, steps to the answer on every frame`,
          side,
          seen.spaces.map((space) => `${space}px`).join(', '),
        )
        if (turn === 'first') {
          put(plays, `${where}: focus after the press`, side, focus)
          put(plays, `${where}: announced`, side, seen.said.join(' · ') || 'nothing')
        }
        if (example.end !== example.start) {
          await press(page, example.end, how)
          await control(page, example.start).waitFor()
          put(
            plays,
            `${where}: after Reset`,
            side,
            `${await demo(page).locator('[data-slot="message"]').count()} messages`,
          )
        }
      }
    },
  )
}

/** Opens the first command that runs, or closes the reasoning while it streams, and reads both once the turn is over. */
async function interrupt(side: Side, example: Example) {
  await withExample(side, example, { viewport: { width: 1280, height: 800 } }, async (page) => {
    await press(page, example.start, 'mouse')
    let commands = example.name === 'Tool Calls'
    let row = demo(page)
      .locator('button[aria-expanded]')
      .filter({ hasText: commands ? /^Running/ : /^Thinking/ })
      .first()
    let title = `${example.name}: ${commands ? 'a command opened while it runs' : 'the reasoning closed while it streams'}`
    let found = await row.waitFor({ timeout: 6000 }).then(
      () => true,
      () => false,
    )
    if (found) {
      await row.focus()
      await page.keyboard.press('Enter')
    }
    await finished(page, example)
    await settle(page)
    let first = demo(page).locator('[data-slot="trace"] button[aria-expanded]').first()
    let state = (await first.getAttribute('aria-expanded')) === 'true' ? 'open' : 'closed'
    let read = await demo(page).evaluate(readTurn)
    put(
      conditions,
      title,
      side,
      found ? `stays ${state}, answer ${read.gap['last step to the answer']} below` : 'no row to press while it runs',
    )
  })
}

/** The lead with its sources open, at 320px with text at 200%, and as the server's page without JavaScript. */
async function strain(side: Side) {
  let [lead] = examples
  let gap = async (page: Page) => (await demo(page).evaluate(readTurn)).gap['last step to the answer']
  await withExample(side, lead, { viewport: { width: 1280, height: 800 } }, async (page) => {
    await demo(page)
      .getByRole('button', { name: /^Used 2 sources/ })
      .click()
    await settle(page)
    let links = await demo(page)
      .locator('a[href]')
      .evaluateAll((nodes) => nodes.map((node) => (node as HTMLAnchorElement).href))
    put(conditions, 'Lead: sources opened', side, `answer ${await gap(page)} below, links ${links.join(' and ')}`)
  })
  await withExample(side, lead, { viewport: { width: 320, height: 640 }, hasTouch: true }, async (page) => {
    await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
    await settle(page)
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    put(
      conditions,
      'Lead: 320px, text at 200%',
      side,
      `answer ${await gap(page)} below, page ${wide ? 'scrolls sideways' : 'fits'}`,
    )
  })
  await withExample(side, lead, { viewport: { width: 1280, height: 800 }, javaScriptEnabled: false }, async (page) => {
    let shown = await demo(page).locator('[data-slot="message-content"] > p').count()
    put(conditions, 'Lead: without JavaScript', side, shown ? `answer ${await gap(page)} below` : 'no answer')
  })
}

/** Draws the three pictures beside each other at one scale, and marks the space above each answer. */
async function draw(name: string, caption: string) {
  let page = await browser.newPage()
  try {
    let pictures = sides.map((side) => {
      let { image, top, bottom } = shots[name]![side]!
      return { title: titles[side], source: image.toString('base64'), top, bottom }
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
        for (let { title, image, top, bottom } of loaded) {
          context.fillStyle = '#111111'
          context.fillText(`${title}: ${Math.round((bottom - top) / 2)}px above the answer`, left, 68)
          context.drawImage(image, left, head)
          context.fillStyle = '#e11d48'
          context.fillRect(left + 8, head + top, 10, bottom - top)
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

const jobs = sides.flatMap((side) => [
  ...examples.flatMap((example) => [
    ...viewports.flatMap((viewport) => themes.map((theme) => () => measure(side, example, viewport, theme))),
    ...(['mouse', 'touch', 'keyboard'] as const).map((how) => () => play(side, example, how, 'reduce')),
    () => play(side, example, 'mouse', 'no-preference'),
  ]),
  () => interrupt(side, examples[1]),
  () => interrupt(side, examples[2]),
  () => strain(side),
])
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let example of examples)
  for (let viewport of viewports)
    for (let theme of themes)
      await draw(
        `${example.file}-${viewport.file}-${theme}`,
        `Trace, ${example.name}, ${viewport.name} ${theme}, at twice its size. The red bar is the space above the answer`,
      )
await browser.close()

const sorted = (table: Table): Table =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1)))
const tables = { gaps, sizes, looks, plays, conditions }
writeFileSync(
  join(out, 'trace-answer.json'),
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
    "# The space above Trace's answer beside shadcn's, before and after #1626",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${[...deployments].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('Spacing', 'In CSS pixels, once each turn is over.', gaps),
    ...section('Sizes', 'In CSS pixels. Text height and wrapping, apart from the spacing.', sizes),
    ...section('Looks', 'Colors as the browser paints them.', looks),
    ...section('Playing a turn', 'Read on every frame while a turn plays.', plays),
    ...section(
      'Other conditions',
      "The lead's spacing under strain, and rows pressed while their step runs.",
      conditions,
    ),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
