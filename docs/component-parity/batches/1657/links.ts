// Compares Item on shadcn's Nova page and on two RemixCN builds, the one
// before #1657 and the one after it: every Item that is a link, the Items that
// aren't, and the Buttons inside them. In light and dark it taps each one at
// 390×844 with touch, and hovers, leaves, presses, clicks and focuses it and
// presses Enter at 1280×800. Motion stays on: Chromium then hovers a tapped
// link again, as a phone does. A click it reads doesn't follow the link, since
// shadcn's demo links jump to the top of the page, away from the pointer.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1657/links.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--jobs 6]
// It writes links.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, settle } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    jobs: { type: 'string', default: '6' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const site = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')
const views = {
  phone: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
} as const
type View = keyof typeof views
const clips = { phone: { width: 340, height: 112 }, desktop: { width: 480, height: 96 } }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]

const spec = specs.find(({ name }) => name === 'item')!
const style = styleSpecs.find(({ name }) => name === 'item')!

/** What each kind is on both sites. The Items of a closed menu are left out. */
const kinds = {
  link: 'a[data-slot="item"]',
  'not a link': '[data-slot="item"]:not(a)',
  button: ':is(button, a[data-variant][data-size]):not([data-slot="item"])',
} as const
type Kind = keyof typeof kinds
/** The examples whose link the pictures show. */
const pictured = [
  ['link', 0, 'Link, default'],
  ['link', 1, 'Link, outline'],
  ['lead', 0, 'Lead preview, outline, small'],
] as const

type Look = Record<string, string>
interface Reading {
  kind: Kind
  example: string
  index: number
  name: string
  variant: string
  rest: Look
  /** What each state changes from rest. */
  states: Record<string, Look>
  /** By touch: every other fill it showed in the second after the finger lifted. */
  fills?: string[]
  /** How many clicks each way to use it gave. */
  clicks: Record<string, number>
}

const states = {
  phone: [
    'at rest',
    'after a tap',
    'the pointer left on it after a tap',
    'pressed, a held mouse button standing in for a finger',
  ],
  desktop: ['at rest', 'under the mouse', 'pressed with the mouse', 'focused with the keyboard'],
} as const

const readings: Record<string, Partial<Record<Side, Reading[]>>> = {}
const shots: Record<string, Buffer> = {}
const failures: string[] = []
const deployments = new Set<string>()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const browser = await chromium.launch()

const look = (control: Locator): Promise<Look> =>
  control.evaluate((element) => {
    let style = getComputedStyle(element)
    let color = (value: string) => window.__parity.normalize(value)
    return {
      fill: color(style.backgroundColor),
      text: color(style.color),
      border: color(style.borderTopColor),
      underline: style.textDecorationLine,
      outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${color(style.outlineColor)}`,
      moves: style.transform === 'none' && style.translate === 'none' ? 'no' : `${style.transform} ${style.translate}`,
      opacity: style.opacity,
    }
  })

const changed = (rest: Look, now: Look) =>
  Object.fromEntries(Object.entries(now).filter(([property, value]) => value !== rest[property]))

/** Settles what a press started, once Chromium had the time to hover the control again. */
async function rested(page: Page) {
  await page.waitForTimeout(450)
  await settle(page)
}

async function middle(control: Locator) {
  let box = (await control.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function picture(page: Page, control: Locator, view: View) {
  let { x, y } = await middle(control)
  let { width, height } = views[view]
  let clip = clips[view]
  return page.screenshot({
    clip: {
      ...clip,
      x: Math.min(Math.max(x - clip.width / 2, 0), width - clip.width),
      y: Math.min(Math.max(y - clip.height / 2, 0), height - clip.height),
    },
  })
}

/** Counts a control's clicks and keeps the browser from following them. */
const countClicks = (control: Locator) =>
  control.evaluate((element) => {
    document.querySelector('[data-item-control]')?.removeAttribute('data-item-control')
    element.setAttribute('data-item-control', '')
    element.setAttribute('data-item-clicks', '0')
    element.scrollIntoView({ block: 'center', behavior: 'instant' })
    if (!(element instanceof HTMLAnchorElement)) return
    window.addEventListener(
      'click',
      (event) => {
        if (!event.composedPath().includes(element)) return
        element.setAttribute('data-item-clicks', String(Number(element.getAttribute('data-item-clicks')) + 1))
        event.preventDefault()
        event.stopImmediatePropagation()
      },
      { capture: true },
    )
  })

/** Follows a control's fill in every frame from the moment the finger lifts, for a second. */
const followFills = (control: Locator) =>
  control.evaluate((element) => {
    let fill = () => window.__parity.normalize(getComputedStyle(element).backgroundColor)
    let rest = fill()
    let run = async () => {
      let fills = new Set<string>()
      await new Promise((done) => addEventListener('touchend', done, { capture: true, once: true }))
      for (let start = performance.now(); performance.now() - start < 1000;) {
        await new Promise(requestAnimationFrame)
        if (fill() !== rest) fills.add(fill())
      }
      return [...fills]
    }
    ;(window as unknown as { __fills: Promise<string[]> }).__fills = run()
  })

/** Closes the menu a press opened, so its trigger's open look doesn't count. */
async function close(page: Page, control: Locator) {
  if ((await control.getAttribute('aria-expanded')) !== 'true') return
  await page.keyboard.press('Escape')
  await rested(page)
}

async function measure(side: Side, view: View, theme: Theme) {
  let context = await browser.newContext({
    viewport: views[view],
    colorScheme: theme,
    hasTouch: view === 'phone',
    deviceScaleFactor: 2,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(8_000)
  let list: Reading[] = []
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
    let { page, html } = await openDemo(context, site(side), new URL(path, origins[side]).href, style)
    if (side === 'shadcn') deployments.add(/data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown')
    let canHover = await page.evaluate(() => matchMedia('(hover: hover)').matches)
    if (canHover !== (view === 'desktop')) throw new Error(`the ${view} screen says hover: ${canHover}`)
    for (let example of spec.examples) {
      let place = example[site(side)]
      if (!place) continue
      let mark = `data-item-${example.id}`
      if ((await locatePreview(page, place, mark, spec.root)) === 'missing') throw new Error(`no ${example.id} example`)
      for (let kind of Object.keys(kinds) as Kind[]) {
        let found = page.locator(`[${mark}] ${kinds[kind]}`).filter({ visible: true })
        for (let index = 0; index < (await found.count()); index++) {
          await countClicks(found.nth(index))
          let control = page.locator('[data-item-control]')
          let clicks = async () => Number(await control.getAttribute('data-item-clicks'))
          let shoot = async (state: string) => {
            if (kind !== 'link' || !pictured.some(([id, at]) => id === example.id && at === index)) return
            shots[[example.id, index, state, view, theme, side].join()] = await picture(page, control, view)
          }
          await page.mouse.move(0, 0)
          await rested(page)
          let rest = await look(control)
          let [name, variant] = await control.evaluate((element) => [
            (element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40),
            element.getAttribute('data-variant') ?? '',
          ])
          let reading: Reading = {
            kind,
            example: example.id,
            index,
            name: name!,
            variant: variant!,
            rest,
            states: {},
            clicks: {},
          }
          let read = async (state: string) => (reading.states[state] = changed(rest, await look(control)))
          let { x, y } = await middle(control)
          await shoot(states[view][0])
          if (view === 'phone') {
            await followFills(control)
            // Away from the middle, where a button of the Item may be.
            let box = (await control.boundingBox())!
            await page.touchscreen.tap(kind === 'not a link' ? box.x + 4 : x, y)
            let fills = await page.evaluate(() => (window as unknown as { __fills: Promise<string[]> }).__fills)
            await rested(page)
            await close(page, control)
            // A menu's trigger takes its open look, which is no hover look.
            if ((await control.getAttribute('aria-expanded')) === null) reading.fills = fills
            reading.clicks.tap = await clicks()
            await read('tap')
            await shoot(states.phone[1])
            await page.mouse.move(x, y)
            await rested(page)
            await read('pointer left')
            await shoot(states.phone[2])
            if (kind === 'link') {
              await page.mouse.down()
              await settle(page)
              await read('press')
              await shoot(states.phone[3])
              await page.mouse.move(0, 0)
              await page.mouse.up()
            }
          } else {
            await page.mouse.move(kind === 'not a link' ? (await control.boundingBox())!.x + 4 : x, y)
            await rested(page)
            await read('hover')
            await shoot(states.desktop[1])
            await page.mouse.move(0, 0)
            await rested(page)
            await read('left')
            if (kind === 'link') {
              await page.mouse.move(x, y)
              await page.mouse.down()
              await settle(page)
              await read('press')
              await shoot(states.desktop[2])
              await page.mouse.up()
              reading.clicks.mouse = await clicks()
              await page.mouse.move(0, 0)
              // Back onto it from the control before it, as a reader's Tab.
              await page.keyboard.press('Shift+Tab')
              await page.keyboard.press('Tab')
              await rested(page)
              if (!(await control.evaluate((element) => element === document.activeElement)))
                throw new Error(`Tab didn't reach ${example.id} ${index + 1}`)
              await read('focus')
              await shoot(states.desktop[3])
              await page.keyboard.press('Enter')
              reading.clicks.Enter = (await clicks()) - reading.clicks.mouse
              await control.evaluate((element) => (element as HTMLElement).blur())
            }
          }
          list.push(reading)
        }
      }
    }
  } finally {
    await context.close()
  }
  ;(readings[`${view} ${theme}`] ??= {})[side] = list
}

/** One picture of several states, a column per side, all at one scale. */
async function board(sheet: Page, caption: string, rows: { label: string; shots: Buffer[] }[]) {
  let data = await sheet.evaluate(
    async ({ caption, titles, rows }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(rows.map(({ shots }) => Promise.all(shots.map(load))))
      let [gap, head, label] = [12, 64, 26]
      let { width, height } = images[0]![0]!
      let canvas = document.createElement('canvas')
      canvas.width = gap + titles.length * (width + gap)
      canvas.height = head + rows.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 20px sans-serif'
      context.fillText(caption, gap, 26)
      for (let [column, title] of titles.entries()) context.fillText(title, gap + column * (width + gap), 54)
      context.font = '17px sans-serif'
      for (let [row, { label: text }] of rows.entries()) {
        let top = head + row * (label + height + gap)
        context.fillText(text, gap, top + 18)
        for (let [column, image] of images[row]!.entries())
          context.drawImage(image, gap + column * (width + gap), top + label)
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      caption,
      titles: sides.map((side) => titles[side]),
      rows: rows.map(({ label, shots }) => ({
        label,
        shots: shots.map((shot) => `data:image/png;base64,${shot.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const started = Date.now()
await Promise.all(
  (Object.keys(views) as View[]).flatMap((view) =>
    themes.flatMap((theme) =>
      sides.map((side) =>
        limit(async () => {
          let run = () => measure(side, view, theme)
          // A page that loads too slowly on a busy machine gets a second try.
          await run()
            .catch(run)
            .catch((error) => failures.push(`${view} ${theme}, ${side}: ${String(error).split('\n')[0]}`))
        }),
      ),
    ),
  ),
)
const sheet = await browser.newPage()
for (let view of Object.keys(views) as View[]) {
  for (let theme of themes) {
    let rows = pictured.flatMap(([example, index, label]) =>
      states[view].map((state) => ({
        label: `${label}: ${state}`,
        shots: sides.map((side) => shots[[example, index, state, view, theme, side].join()]!),
      })),
    )
    if (rows.some(({ shots }) => shots.some((shot) => !shot))) {
      failures.push(`${view} ${theme}: a picture is missing`)
      continue
    }
    let { width, height } = views[view]
    writeFileSync(
      join(out, 'pairs', `links-${view}-${theme}.webp`),
      await board(sheet, `${width}×${height}, ${theme}, ${view === 'phone' ? 'touch' : 'mouse and keyboard'}`, rows),
    )
  }
}
const version = browser.version()
await browser.close()

const captured = `${new Date().toISOString()} in headless Chromium ${version}`
const builds = { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] }
const places = (Object.keys(views) as View[]).flatMap((view) => themes.map((theme) => `${view} ${theme}`))
// A line per control keeps the file short and its changes readable.
writeFileSync(
  join(out, 'links.json'),
  `${JSON.stringify({ captured, builds, failures }, null, 1).slice(0, -2)},
 "readings": {\n${places
   .map(
     (place) =>
       `  ${JSON.stringify(place)}: {\n${sides
         .map(
           (side) =>
             `   "${side}": [\n${(readings[place]?.[side] ?? []).map((one) => `    ${JSON.stringify(one)}`).join(',\n')}\n   ]`,
         )
         .join(',\n')}\n  }`,
   )
   .join(',\n')}\n }\n}\n`,
)

const hoverLook = ['fill', 'text', 'underline', 'opacity']
const lingers = ({ states, fills }: Reading) =>
  Boolean(fills?.length) || [states.tap, states['pointer left']].some((state) => hoverLook.some((one) => one in state!))
const read = (kind: Kind, view: View, side: Side) =>
  themes.flatMap((theme) => (readings[`${view} ${theme}`]?.[side] ?? []).filter((one) => one.kind === kind))
const count = (list: Reading[], test: (reading: Reading) => boolean) => `${list.filter(test).length} of ${list.length}`
const fills = (kind: Kind, side: Side, state: string) =>
  themes
    .map((theme) => {
      let list = (readings[`desktop ${theme}`]?.[side] ?? []).filter((one) => one.kind === kind)
      return [...new Set(list.map((one) => one.states[state]?.fill ?? 'none'))].join(' or ')
    })
    .join('; dark: ')
const row = (cells: string[]) => `| ${cells.join(' | ')} |`
const table = (kindsShown: Kind[], label: string, cell: (kind: Kind, side: Side) => string) => [
  row([label, ...sides.map((side) => titles[side])]),
  row(['---', '---', '---', '---']),
  ...kindsShown.map((kind) => row([kind, ...sides.map((side) => cell(kind, side))])),
]
const every = Object.keys(kinds) as Kind[]
const same = places
  .filter((place) => place.startsWith('desktop'))
  .every((place) => JSON.stringify(readings[place]?.before) === JSON.stringify(readings[place]?.after))
writeFileSync(
  join(out, 'summary.md'),
  [
    '# Item’s links, beside shadcn’s Nova, before and after #1657',
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}, build ${builds.shadcn.join(', ')}. Before: ${builds.before}. After: ${builds.after}. Each cell counts light and dark together.`,
    '',
    '## By touch, at 390×844',
    '',
    'The ones that keep a hover look: another fill in any frame of the second after the finger lifted, or another fill, text color, underline or opacity after the tap or with the pointer left on them.',
    '',
    ...table(every, 'Kind', (kind, side) => count(read(kind, 'phone', side), lingers)),
    '',
    'Links that a tap clicks once:',
    '',
    ...table(['link'], 'Kind', (kind, side) => count(read(kind, 'phone', side), (one) => one.clicks.tap === 1)),
    '',
    '## With the mouse and the keyboard, at 1280×800',
    '',
    'The fill under the mouse:',
    '',
    ...table(every, 'Kind', (kind, side) => fills(kind, side, 'hover')),
    '',
    'The ones back at rest once the mouse left:',
    '',
    ...table(every, 'Kind', (kind, side) =>
      count(read(kind, 'desktop', side), (one) => Object.keys(one.states.left!).length === 0),
    ),
    '',
    'Links that Tab focuses with a visible mark, and that a mouse click and Enter each click once:',
    '',
    ...table(['link'], 'Kind', (kind, side) =>
      count(
        read(kind, 'desktop', side),
        ({ states, clicks }) => 'border' in states.focus! && clicks.mouse === 1 && clicks.Enter === 1,
      ),
    ),
    '',
    `Every reading at 1280×800 is ${same ? 'the same' : '**not the same**'} before and after.`,
    '',
  ].join('\n'),
)
console.log(`Wrote ${out} in ${Math.round((Date.now() - started) / 1000)}s`)
for (let failure of failures) console.log(`failed: ${failure}`)
if (failures.length) process.exitCode = 1
