// Compares the language picker and the translation note above the docs'
// right-to-left examples on shadcn's site, which draws Nova, with two RemixCN
// builds, the one before #1517 and the one after it, in headless Chromium. It
// measures both controls and what they open on Hover Card's page, finds where
// a pointer reaches them, pictures them side by side, and switches every
// translated example through its languages. It reaches ui.shadcn.com, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/1517/languages.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// `--part controls` or `--part examples` runs only that half.
// `--retry` keeps what an earlier run wrote into --out and reads only the examples whose pages didn't load then.
// It writes languages.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { translatedExamples } from '../../../../apps/docs/app/example-languages.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    part: { type: 'string', multiple: true, default: ['controls', 'examples'] },
    retry: { type: 'boolean', default: false },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
type Viewport = (typeof viewports)[number]
const languages = [
  { code: 'ar', label: 'Arabic', direction: 'rtl' },
  { code: 'he', label: 'Hebrew', direction: 'rtl' },
  { code: 'en', label: 'English', direction: 'ltr' },
] as const
// RemixCN names Inter first and loads no font. With shadcn's font on both sides, the pictures and widths compare the controls.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const interFace = `@font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}); font-weight: 100 900 }`

const browser = await chromium.launch()
const builds = new Set<string>()
const problems: string[] = []

async function open(side: Side, name: string, viewport: Viewport, theme: Theme, scale = 1) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    reducedMotion: 'reduce',
    hasTouch: viewport.name === 'mobile',
  })
  let page = await context.newPage()
  page.setDefaultTimeout(8_000)
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 25_000 })
  // The live site sometimes never finishes a load, so a visit gets one more try.
  let response = await visit().catch(visit)
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') {
    builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    // Next.js keeps no mark of a finished hydration.
    await page.waitForTimeout(1500)
  } else {
    await page.addStyleTag({ content: interFace })
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  }
  await page.evaluate(() => document.fonts.ready)
  return { context, page }
}

/** A side's right-to-left example: the box that holds its controls and its preview. */
function translated(page: Page, side: Side, name: string) {
  let frame =
    side === 'shadcn'
      ? page.locator('[data-slot="component-preview"]').filter({ has: page.locator('[data-name="language-selector"]') })
      : page.locator(`[data-docs-example="${translatedExamples[name]}"] [data-docs-frame]`)
  let box = frame.first()
  return {
    box,
    picker: box.locator(side === 'shadcn' ? '[data-name="language-selector"]' : '[data-docs-language]'),
    note: box.locator(side === 'shadcn' ? '[data-name="language-selector"] ~ button' : '[data-docs-translation-note]'),
    preview: box.locator(side === 'shadcn' ? '.preview' : '[data-docs-canvas]').first(),
  }
}

/** An element's size and paint, with its colors as the pixels a browser gives them. */
function read(locator: Locator) {
  return locator.first().evaluate((element) => {
    let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      canvas.clearRect(0, 0, 1, 1)
      canvas.fillStyle = color
      canvas.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
      return alpha === 0
        ? 'none'
        : `rgb(${red}, ${green}, ${blue})${alpha === 255 ? '' : ` ${Math.round(alpha! / 2.55)}%`}`
    }
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    let sides = ['Top', 'Right', 'Bottom', 'Left'] as const
    let round = (value: number | string) => Math.round(parseFloat(String(value)) * 10) / 10
    let borders = sides.map((side) => round(style[`border${side}Width`]))
    let edge = sides.find((side) => parseFloat(style[`border${side}Width`]) > 0)
    return {
      size: `${round(box.width)}×${round(box.height)}`,
      padding: sides.map((side) => round(style[`padding${side}`])).join(' '),
      border: edge ? `${borders.join(' ')} ${paint(style[`border${edge}Color`])}` : 'none',
      radius: style.borderTopLeftRadius,
      fill: paint(style.backgroundColor),
      color: paint(style.color),
      text: `${style.fontSize}/${style.lineHeight} ${style.fontWeight}`,
    }
  })
}

/** The box, within 12px around a control, where a pointer reaches it. */
function readHitRegion(locator: Locator) {
  return locator.evaluate((element) => {
    let box = element.getBoundingClientRect()
    let hits = (x: number, y: number) => element.contains(document.elementFromPoint(x, y))
    let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity]
    for (let y = Math.floor(box.top) - 12; y <= box.bottom + 12; y++) {
      for (let x = Math.floor(box.left) - 12; x <= box.right + 12; x++) {
        if (!hits(x + 0.5, y + 0.5)) continue
        left = Math.min(left, x)
        top = Math.min(top, y)
        right = Math.max(right, x + 1)
        bottom = Math.max(bottom, y + 1)
      }
    }
    return `${right - left}×${bottom - top}`
  })
}

type Reading = Record<string, string>
const looks: Record<string, Partial<Record<Side, Record<string, Reading>>>> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}

/** Presses a real mouse button, or a finger on the phone, at a place inside a control. */
async function press(page: Page, locator: Locator, viewport: Viewport, place: 'middle' | 'corner' = 'middle') {
  let box = (await locator.boundingBox())!
  // The corners are rounded, so the corner is 3px in from both edges.
  let [x, y] = place === 'middle' ? [box.x + box.width / 2, box.y + box.height / 2] : [box.x + 3, box.y + 3]
  if (viewport.name === 'mobile') await page.touchscreen.tap(x, y)
  else await page.mouse.click(x, y)
}

async function shows(locator: Locator) {
  await locator.first().waitFor()
  return 'yes'
}

async function readControls(side: Side, viewport: Viewport, theme: Theme) {
  let { context, page } = await open(side, 'hover-card', viewport, theme, 2)
  let key = `${viewport.name}-${theme}`
  let { box, picker, note } = translated(page, side, 'hover-card')
  let picture = async (state: string, only = false) => {
    // The pointer rests away from the controls, so no picture shows a hover.
    if (!only) await page.mouse.move(1, 1)
    let place = (await box.boundingBox())!
    ;(shots[`${key}-${state}`] ??= {})[side] = await page.screenshot({
      clip: { x: place.x - 4, y: place.y - 4, width: place.width + 8, height: Math.min(place.height + 8, 330) },
      animations: 'disabled',
    })
  }
  try {
    await box.evaluate((element) =>
      window.scrollTo({ top: element.getBoundingClientRect().top + scrollY - 160, behavior: 'instant' }),
    )
    await page.waitForTimeout(300)
    if (side === 'before') {
      for (let state of ['rest', 'picker-focus', 'note-focus', 'list', 'note', 'english', 'hebrew'])
        await picture(state)
      return
    }
    let parts: Record<string, Reading> = {}
    ;(looks[key] ??= {})[side] = parts
    // The bar shows no text of its own, so its color and type draw nothing.
    let {
      color: _color,
      text: _text,
      ...bar
    } = await read(picker.locator(side === 'shadcn' ? 'xpath=..' : 'xpath=../..'))
    parts.bar = bar
    parts.picker = { ...(await read(picker)), 'hit region': await readHitRegion(picker) }
    parts['note button'] = { ...(await read(note)), 'hit region': await readHitRegion(note) }
    parts['note icon'] = await read(note.locator('svg'))
    await picture('rest')
    if (viewport.name === 'desktop') {
      let place = (await note.boundingBox())!
      await page.mouse.move(place.x + 14, place.y + 14)
      await page.waitForTimeout(250)
      parts['note button, hovered'] = await read(note)
    }

    let popup = page.locator(side === 'shadcn' ? '[data-slot="popover-content"]' : '[data-docs-note]')
    await press(page, note, viewport, 'corner')
    let opened: Reading = { 'opens on a press 3px from its corner': await shows(popup) }
    await page.waitForTimeout(250)
    let [trigger, content] = [(await note.boundingBox())!, (await popup.boundingBox())!]
    parts.note = {
      ...(await read(popup)),
      'below its button': `${Math.round((content.y - trigger.y - trigger.height) * 10) / 10}px`,
      'past its end edge': `${Math.round((content.x + content.width - trigger.x - trigger.width) * 10) / 10}px`,
    }
    await picture('note')
    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden' })
    opened['focus after Escape'] = await note.evaluate((element) => String(element === document.activeElement))
    Object.assign(parts['note button'], opened)

    let list = page.locator('[data-slot="select-content"]:visible')
    await press(page, picker, viewport, 'corner')
    parts.picker['opens on a press 3px from its corner'] = await shows(list)
    await page.waitForTimeout(250)
    parts.list = await read(list)
    let items = list.getByRole('option')
    parts['list item'] = await read(items.first())
    let middles = await Promise.all([picker, items.filter({ hasText: 'Arabic' })].map((one) => one.boundingBox()))
    let middle = middles.map((place) => place!.y + place!.height / 2)
    parts.list['chosen item from its picker'] = `${Math.round((middle[1]! - middle[0]!) * 10) / 10}px`
    parts.list.items = (await items.allTextContents()).join(', ')
    await picture('list')
    await page.keyboard.press('Escape')
    await list.waitFor({ state: 'hidden' })

    // By keyboard: open, go to the first language, take it, then on to the note and into the example.
    await picker.focus()
    await page.keyboard.press('Enter')
    await list.waitFor()
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await list.waitFor({ state: 'hidden' })
    let stops: string[] = []
    for (let step = 0; step < 3; step++) {
      if (step < 2) await picture(step === 0 ? 'picker-focus' : 'note-focus')
      stops.push(
        await picker.evaluate((element) =>
          document.activeElement === element
            ? 'picker'
            : document.activeElement?.matches('[data-name="language-selector"] ~ button, [data-docs-translation-note]')
              ? 'note'
              : (document.activeElement?.textContent?.trim() ?? 'nothing'),
        ),
      )
      await page.keyboard.press('Tab')
    }
    parts.picker['Tab order after English by keyboard'] = stops.join(', ')
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await page.waitForTimeout(250)
    await picture('english')
    await press(page, picker, viewport)
    await list.waitFor()
    await press(page, items.filter({ hasText: 'Hebrew' }), viewport)
    await list.waitFor({ state: 'hidden' })
    await page.evaluate(() => (document.activeElement as HTMLElement).blur())
    await page.waitForTimeout(250)
    await picture('hebrew')
  } catch (error) {
    problems.push(`${side} ${key}: ${String(error).split('\n')[0]}`)
  } finally {
    await context.close()
  }
}

interface Reached {
  direction: string
  language: string
  scripts: string
  overflow: number
}
const reached: Record<string, Record<string, Reached | string>> = {}

/** Switches one example through its languages, and back to Arabic, in each theme in turn. */
async function readExample(side: Side, name: string, viewport: Viewport, themes: readonly Theme[]) {
  let key = `${side} ${viewport.name} ${themes[0]}`
  let results = (reached[name] ??= {})
  let { context, page } = await open(side, name, viewport, themes[0]!)
  page.on('pageerror', (error) => side === 'after' && problems.push(`${name} ${key}: ${error.message}`))
  try {
    let { picker, preview } = translated(page, side, name)
    if ((await picker.count()) === 0) {
      results[key] = 'no picker on the page'
      return
    }
    await picker.scrollIntoViewIfNeeded()
    let look = () =>
      preview.evaluate((element) => {
        let root = element.matches('[dir]') ? element : (element.querySelector('[dir]') ?? element)
        let named = element.querySelector('[lang]') ?? element.closest('[lang], [data-lang]')
        let words = [...element.querySelectorAll('*')].flatMap((one) =>
          ['aria-label', 'placeholder', 'alt'].map((attribute) => one.getAttribute(attribute) ?? ''),
        )
        let text = `${(element as HTMLElement).innerText} ${words.join(' ')}`
        let scripts = [
          /[\u0600-\u06ff]/.test(text) ? 'Arabic' : '',
          /[\u0590-\u05ff]/.test(text) ? 'Hebrew' : '',
        ].filter(Boolean)
        return {
          direction: getComputedStyle(root).direction,
          language: named?.getAttribute('data-lang') ?? named?.getAttribute('lang')?.slice(0, 2) ?? '',
          scripts: scripts.join(' and ') || 'neither',
          overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        }
      })
    for (let theme of themes) {
      key = `${side} ${viewport.name} ${theme}`
      await page.emulateMedia({ colorScheme: theme })
      results[`${key} start`] = await look()
      for (let { code, label } of [languages[1], languages[2], languages[0]]) {
        await press(page, picker, viewport)
        let option = page.getByRole('option', { name: label })
        await option.waitFor()
        await press(page, option, viewport)
        await option.waitFor({ state: 'hidden' })
        await page.waitForTimeout(120)
        results[`${key} ${code}`] = await look()
      }
    }
  } catch (error) {
    results[`${key} error`] = String(error).split('\n')[0]!
  } finally {
    await context.close()
  }
}

/** Draws pictures side by side at one scale, under their titles. */
async function draw(items: { title: string; picture: Buffer }[], caption: string) {
  let context = await browser.newContext()
  try {
    let page = await context.newPage()
    let data = await page.evaluate(
      async ({ items, caption }) => {
        let loaded = await Promise.all(
          items.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, top] = [24, 84]
        let canvas = document.createElement('canvas')
        canvas.width = loaded.reduce((total, { image }) => total + image.width + gap, gap)
        canvas.height = top + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, top)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.82)
      },
      {
        caption,
        items: items.map(({ title, picture }) => ({
          title,
          source: `data:image/png;base64,${picture.toString('base64')}`,
        })),
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await context.close()
  }
}

const now = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const earlier = values.retry ? JSON.parse(readFileSync(join(out, 'languages.json'), 'utf8')) : undefined
if (earlier) {
  if (earlier.before !== values['before-ref'] || earlier.after !== values['after-ref'])
    throw new Error('The earlier run read other builds')
  Object.assign(looks, earlier.looks)
  Object.assign(reached, earlier.examples)
  for (let build of earlier.shadcn) builds.add(build)
}
const each = <Result>(run: (viewport: Viewport, theme: Theme) => Result) =>
  viewports.flatMap((viewport) => themes.map((theme) => run(viewport, theme)))
const names = values.part!.includes('examples') ? Object.keys(translatedExamples) : []
const unread = new Set<string>()
/** One page's read, or none when the earlier run has it. A page that never loads is named, not counted as wrong. */
function exampleJob(side: Side, name: string, viewport: Viewport, themes: readonly Theme[]) {
  let key = `${side} ${viewport.name}`
  if (earlier && Object.keys(reached[name] ?? {}).some((result) => result.startsWith(key))) return []
  if (earlier) unread.add(`${side} ${name}`)
  return [
    () =>
      readExample(side, name, viewport, themes).catch((error) => {
        for (let theme of themes) (reached[name] ??= {})[`${key} ${theme} error`] = 'page not loaded'
        problems.push(`${side} ${name}, ${viewport.name}: ${String(error).split('\n')[0]!}`)
      }),
  ]
}
const local = [
  ...(values.part!.includes('controls') && !earlier
    ? each((viewport, theme) => sides.map((side) => () => readControls(side, viewport, theme))).flat()
    : []),
  ...names.flatMap((name) => viewports.flatMap((viewport) => exampleJob('after', name, viewport, themes))),
]
const live = names.flatMap((name) => exampleJob('shadcn', name, viewports[0], ['light']))
// The live pages mostly wait for the network, so they don't hold up the local ones.
// Eight of each at a time keep the machine free enough for a page to settle.
await Promise.all(
  [local, live].flatMap((jobs) =>
    Array.from({ length: 8 }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        await job().catch((error) => void problems.push(String(error).split('\n')[0]!))
      }
    }),
  ),
)
for (let [file, row] of Object.entries(shots)) {
  let items = sides.flatMap((side) => (row[side] ? [{ title: titles[side], picture: row[side] }] : []))
  writeFileSync(
    join(out, 'pairs', `${file}.webp`),
    await draw(items, `Hover Card, ${file.replaceAll('-', ', ')}, at 2×`),
  )
}
await browser.close()
const captured = earlier ? `${earlier.captured}. Read again ${now}: ${[...unread].join(', ')}` : now

// What both sites give, row by row, and the examples that missed a language.
const lines = [
  '# The language picker and the translation note beside Nova',
  '',
  `Captured ${captured}. shadcn: deployment ${[...builds].map((build) => `\`${build}\``).join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Written by [\`languages.ts\`](../../../batches/1517/languages.ts).`,
  '',
]
if (values.part!.includes('controls')) {
  lines.push(
    '## The controls',
    '',
    'On Hover Card\'s page. "Same" means both sites give the same value. The build before has neither control.',
    '',
  )
  for (let [key, row] of Object.entries(looks).sort()) {
    lines.push(
      `### ${key.replace('-', ', ')}`,
      '',
      '| Part | Measure | shadcn Nova | After |',
      '| --- | --- | --- | --- |',
    )
    for (let part of Object.keys(row.after ?? {})) {
      for (let measure of Object.keys(row.after![part]!)) {
        let [reference, ours] = [row.shadcn?.[part]?.[measure] ?? 'not read', row.after![part]![measure]!]
        lines.push(`| ${part} | ${measure} | ${reference} | ${reference === ours ? 'Same' : ours} |`)
      }
    }
    lines.push('')
  }
}
const expected = {
  start: ['rtl', 'ar', 'Arabic'],
  ar: ['rtl', 'ar', 'Arabic'],
  he: ['rtl', 'he', 'Hebrew'],
  en: ['ltr', 'en', 'neither'],
}
if (values.part!.includes('examples')) {
  lines.push(
    '## Every example',
    '',
    'Each cell counts the four languages an example starts in and is switched to, Arabic, Hebrew, English and back to Arabic, that read in the right direction, name their `lang`, leave no text in another script, and keep the page from scrolling sideways. After runs in both windows and themes, shadcn in the light desktop window. An example without words, such as Kbd, has neither script.',
    '',
    '| Component | shadcn, direction | After, desktop light | desktop dark | mobile light | mobile dark |',
    '| --- | --- | --- | --- | --- | --- |',
  )
  for (let name of Object.keys(translatedExamples)) {
    let results = reached[name] ?? {}
    let count = (key: string, whole: boolean) => {
      let note = results[key] ?? results[`${key} error`]
      if (typeof note === 'string') return note
      let good = Object.entries(expected).filter(([step, [direction, language, scripts]]) => {
        let one = results[`${key} ${step}`]
        if (typeof one !== 'object' || one.direction !== direction) return false
        return (
          !whole ||
          (one.language === language && one.overflow === 0 && (one.scripts === scripts || one.scripts === 'neither'))
        )
      })
      return `${good.length} of 4`
    }
    let ours = each((viewport, theme) => count(`after ${viewport.name} ${theme}`, true))
    lines.push(`| ${name} | ${count('shadcn desktop light', false)} | ${ours.join(' | ')} |`)
  }
  lines.push('')
}
lines.push('## Problems', '', ...(problems.length ? problems.map((problem) => `- ${problem}`) : ['None.']), '')
writeFileSync(join(out, 'summary.md'), lines.join('\n'))
writeFileSync(
  join(out, 'languages.json'),
  `${JSON.stringify({ captured, shadcn: [...builds], before: values['before-ref'], after: values['after-ref'], looks, examples: reached, problems }, null, 1)}\n`,
)
console.log(`${Object.keys(shots).length} pictures, ${problems.length} problems, into ${out}`)
if (problems.length > 0) process.exitCode = 1
