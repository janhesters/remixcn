// Compares how Button answers a finger, a mouse and the keyboard on shadcn's
// Nova pages and two RemixCN builds, the one before #1633 and the one after
// it, on the pages the finding 1547-hover-after-tap lists. In light and dark
// it presses and taps the buttons of each shared example at 390×844 with
// touch, and hovers, presses and focuses them at 1280×800. Motion stays on:
// Chromium then hovers the tapped button again, as a phone does.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1633/buttons.ts [<component> …] --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--jobs 8]
// It writes buttons.json, summary.md and pairs/ into the folder --out names.
// Named components replace their readings in a buttons.json that's there already.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import type { Finding } from '../../outstanding.ts'
import { specs } from '../../specs.ts'
import type { ExampleSpec } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, settle } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    jobs: { type: 'string', default: '8' },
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
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]

const finding = '1547-hover-after-tap'
const findings: Finding[] = JSON.parse(
  readFileSync(new URL('../../outstanding.json', import.meta.url), 'utf8'),
).findings
const listed = findings.find((one) => one.measured === finding)!.components as string[]
const names = positionals.length ? positionals : listed

/**
 * Each site's buttons that work, whatever their slot, such as a dialog's
 * trigger, and the triggers shadcn renders as a Button and RemixCN draws like
 * one. A tap turns a toggle on, so it's left out.
 */
const works = ':not(:disabled, [aria-disabled="true"], [data-disabled])'
const buttonOn = {
  shadcn: `[class*="group/button "]${works}`,
  remixcn: `:is([data-variant][data-size], [data-slot="combobox-trigger"]):is(button, a):not([aria-pressed])${works}`,
}
const perExample = 6

type Look = Record<string, string>
interface Reading {
  example: string
  button: string
  /** The part RemixCN's markup names, since a link's own rule may look like Button's. */
  slot: string
  rest: Look
  /** What each state changes from rest. */
  states: Record<string, Look>
}
/** The buttons whose pictures show, by page and example. */
const pictured: Record<string, [component: string, example: string][]> = {
  variants: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'].map((id) => ['button', id]),
  examples: [
    ['alert', 'action'],
    ['breadcrumb', 'lead'],
    ['card', 'lead'],
    ['pagination', 'lead'],
    ['questionnaire', 'lead'],
    ['toast', 'lead'],
  ],
}

/** What the pictures call the press. */
const held = { phone: 'pressed, a held mouse button standing in for a finger', desktop: 'pressed with the mouse' }
const picturedStates: Record<View, string[]> = {
  phone: ['after a tap', held.phone],
  desktop: ['under the mouse', held.desktop, 'focused'],
}

const readings: Record<string, Record<string, Partial<Record<Side, Reading[]>>>> = {}
const shots: Record<string, Buffer> = {}
const skipped: string[] = []
const failures: string[] = []
const deployments = new Set<string>()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const browser = await chromium.launch()

function look(button: Locator): Promise<Look> {
  return button.evaluate((element) => {
    let style = getComputedStyle(element)
    let color = (value: string) => window.__parity.normalize(value)
    return {
      fill: color(style.backgroundColor),
      text: color(style.color),
      border: color(style.borderTopColor),
      underline: style.textDecorationLine,
      moves: style.transform === 'none' && style.translate === 'none' ? 'no' : `${style.transform} ${style.translate}`,
      ring: `${style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${color(style.outlineColor)}`}, ${color(
        style.boxShadow,
      )
        .replaceAll(/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?/g, '')
        .replace(/, $/, '')}`,
      open: element.getAttribute('aria-expanded') ?? 'no',
      opacity: style.opacity,
    }
  })
}

const changed = (rest: Look, now: Look) =>
  Object.fromEntries(Object.entries(now).filter(([property, value]) => value !== rest[property]))

/** Settles what a press started, once Chromium had the time to hover the button again. */
async function rested(page: Page) {
  await page.waitForTimeout(450)
  await settle(page)
}

async function middle(button: Locator) {
  let box = (await button.boundingBox())!
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
}

async function picture(page: Page, button: Locator) {
  let { x, y } = await middle(button)
  let { width, height } = page.viewportSize()!
  let clip = { width: 340, height: 72 }
  return page.screenshot({
    clip: {
      ...clip,
      x: Math.min(Math.max(x - clip.width / 2, 0), width - clip.width),
      y: Math.min(Math.max(y - clip.height / 2, 0), height - clip.height),
    },
  })
}

/** Whether a menu, dialog or other popup shows, which the page around the examples opens none of by itself. */
const popup = (page: Page) =>
  page.evaluate(() =>
    [
      ...document.querySelectorAll(
        'dialog[open], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]',
      ),
    ].some((element) => element.checkVisibility({ visibilityProperty: true })),
  )

/** Closes what a press opened, so a button's open look doesn't count. Nothing opened means no key, whose focus ring would show. */
async function close(page: Page, button: Locator, rest: Look, again: () => Promise<void>) {
  if ((await look(button)).open !== rest.open || (await popup(page))) {
    await page.keyboard.press('Escape')
    await rested(page)
  }
  if ((await look(button)).open === rest.open) return
  await again()
  await rested(page)
}

/**
 * A tap, the pointer Chromium may leave on the button afterwards, and a press
 * held down. Headless Chromium shows nothing while a finger rests, so the
 * mouse's button holds that press, on a page whose screen still can't hover.
 */
async function touch(page: Page, button: Locator, rest: Look, shoot: (state: string) => Promise<void>) {
  let states: Record<string, Look> = {}
  let tap = () => button.tap({ timeout: 3000 })
  await tap()
  await rested(page)
  await close(page, button, rest, tap)
  states.tap = changed(rest, await look(button))
  let { x, y } = await middle(button)
  await page.mouse.move(x, y)
  await rested(page)
  states.hovered = changed(rest, await look(button))
  await shoot('after a tap')
  await page.mouse.down()
  await settle(page)
  states.press = changed(rest, await look(button))
  await shoot(held.phone)
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await rested(page)
  await close(page, button, rest, tap)
  return states
}

async function mouse(page: Page, button: Locator, rest: Look, shoot: (state: string) => Promise<void>) {
  let states: Record<string, Look> = {}
  let { x, y } = await middle(button)
  await page.mouse.move(x, y)
  await rested(page)
  states.hover = changed(rest, await look(button))
  await shoot('under the mouse')
  await page.mouse.down()
  await settle(page)
  states.press = changed(rest, await look(button))
  await shoot(held.desktop)
  // Let go elsewhere, so nothing is clicked.
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await rested(page)
  await close(page, button, rest, () => button.click({ timeout: 3000 }))
  states.left = changed(rest, await look(button))
  await page.keyboard.press('Tab')
  await button.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
  await settle(page)
  states.focus = changed(rest, await look(button))
  await shoot('focused')
  await button.evaluate((element: HTMLElement) => element.blur())
  return states
}

async function measure(name: string, side: Side, view: View, theme: Theme) {
  let spec = specs.find((one) => one.name === name)!
  let style = styleSpecs.find((one) => one.name === name)!
  let context = await browser.newContext({
    viewport: views[view],
    colorScheme: theme,
    hasTouch: view === 'phone',
    deviceScaleFactor: 2,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
    // A refused copy would turn a copy button red.
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  context.setDefaultTimeout(8_000)
  let list: Reading[] = []
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let path = site(side) === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
    let page: Page | undefined
    let open = async (example: ExampleSpec) => {
      if (!page) {
        let opened = await openDemo(context, site(side), new URL(path, origins[side]).href, style)
        page = opened.page
        if (side === 'shadcn') deployments.add(/data-dpl-id="([^"]+)"/.exec(opened.html)?.[1] ?? 'unknown')
      }
      let mark = `data-tap-${example.id.replaceAll(/[^a-z0-9]/gi, '').toLowerCase()}`
      if ((await locatePreview(page, example[site(side)]!, mark, spec.root)) === 'missing') return
      return page.locator(`[${mark}] ${buttonOn[site(side)]}`).filter({ visible: true })
    }
    for (let example of spec.examples) {
      if (!example.shadcn || !example.remixcn) continue
      let count = (await (await open(example))?.count()) ?? 0
      for (let index = 0; index < Math.min(count, perExample); index++) {
        let here = `${name} ${example.id} ${index + 1}, ${view} ${theme}, ${side}`
        for (let attempt = 1; attempt <= 2; attempt++) {
          try {
            let found = (await open(example))!.nth(index)
            let handle = await found.elementHandle({ timeout: 3000 })
            await handle!.evaluate((element) => {
              document.querySelector('[data-button]')?.removeAttribute('data-button')
              element.setAttribute('data-button', '')
              element.scrollIntoView({ block: 'center', behavior: 'instant' })
            })
            let button = page!.locator('[data-button]')
            await rested(page!)
            let rest = await look(button)
            let [label, slot] = await button.evaluate((element) => [
              (element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40),
              element.getAttribute('data-slot') ?? '',
            ])
            let shown =
              index === 0 &&
              Object.values(pictured).some((list) => list.some(([a, b]) => a === name && b === example.id))
            let shoot = async (state: string) => {
              if (shown) shots[[name, example.id, state, view, theme, side].join()] = await picture(page!, button)
            }
            let states = await (view === 'phone' ? touch : mouse)(page!, button, rest, shoot)
            list.push({ example: example.id, button: label!, slot: slot!, rest, states })
            break
          } catch (error) {
            // The example covered, replaced or disabled the button, so the page opens anew for another try.
            await page?.close()
            page = undefined
            if (attempt === 2) skipped.push(`${here}: ${String(error).split('\n')[0]}`)
          }
        }
      }
    }
  } finally {
    await context.close()
  }
  ;((readings[name] ??= {})[`${view} ${theme}`] ??= {})[side] = list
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
  names.flatMap((name) =>
    (Object.keys(views) as View[]).flatMap((view) =>
      themes.flatMap((theme) =>
        sides.map((side) =>
          limit(async () => {
            let run = () => measure(name, side, view, theme)
            // A page that loads too slowly on a busy machine gets a second try.
            await run()
              .catch(run)
              .catch((error) => failures.push(`${name}, ${view} ${theme}, ${side}: ${String(error).split('\n')[0]}`))
          }),
        ),
      ),
    ),
  ),
)
const sheet = await browser.newPage()
for (let [group, buttons] of Object.entries(pictured)) {
  for (let view of Object.keys(views) as View[]) {
    for (let theme of themes) {
      let rows = buttons.flatMap(([name, example]) =>
        picturedStates[view].map((state) => ({
          label: `${name}, ${example}: ${state}`,
          shots: sides.map((side) => shots[[name, example, state, view, theme, side].join()]!),
        })),
      )
      if (rows.some(({ shots }) => shots.some((shot) => !shot))) continue
      let { width, height } = views[view]
      writeFileSync(
        join(out, 'pairs', `${group}-${view}-${theme}.webp`),
        await board(sheet, `${width}×${height}, ${theme}, ${view === 'phone' ? 'touch' : 'mouse and keyboard'}`, rows),
      )
    }
  }
}
const version = browser.version()
await browser.close()

interface Evidence {
  captured: string[]
  builds: { shadcn: string[]; before: string; after: string }
  failures: string[]
  skipped: string[]
  readings: typeof readings
}
const builds = { shadcn: [...deployments], before: values['before-ref']!, after: values['after-ref']! }
const file = join(out, 'buttons.json')
const earlier: Evidence | undefined = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined
if (earlier && JSON.stringify(earlier.builds) !== JSON.stringify(builds))
  throw new Error(`${file} holds readings of other builds: name another folder`)
/** What an earlier run found on the pages this one left alone. */
const others = (lines: string[] = []) => lines.filter((line) => !names.includes(line.split(/[ ,]/)[0]!))
const all = { ...earlier?.readings, ...readings }
const pages = Object.keys(all).sort()
const record: Evidence = {
  captured: [...(earlier?.captured ?? []), `${new Date().toISOString()} in headless Chromium ${version}`],
  builds,
  failures: [...others(earlier?.failures), ...failures].sort(),
  skipped: [...others(earlier?.skipped), ...skipped].sort(),
  readings: Object.fromEntries(pages.map((name) => [name, all[name]])) as typeof readings,
}
// A line per button keeps the file short and its changes readable.
writeFileSync(
  file,
  `${JSON.stringify(record, (key, value) => (key === 'readings' ? undefined : value), 1).slice(0, -2)},
 "readings": {\n${pages
   .map(
     (name) =>
       `  ${JSON.stringify(name)}: {\n${Object.entries(all[name]!)
         .toSorted(([a], [b]) => a.localeCompare(b))
         .map(
           ([place, read]) =>
             `   ${JSON.stringify(place)}: {\n${sides
               .map(
                 (side) =>
                   `    "${side}": [\n${(read[side] ?? []).map((one) => `     ${JSON.stringify(one)}`).join(',\n')}\n    ]`,
               )
               .join(',\n')}\n   }`,
         )
         .join(',\n')}\n  }`,
   )
   .join(',\n')}\n }\n}\n`,
)

const looks = ['fill', 'text', 'underline'] as const
/** Whether a state left the look a hovering pointer gives, on a button that still works and is as open as before. */
const leaves = (state: Look | undefined) => Boolean(state) && looks.some((property) => property in state!)
const list = (name: string, view: View, side: Side) =>
  themes.flatMap((theme) => all[name]?.[`${view} ${theme}`]?.[side] ?? [])
const count = (name: string, side: Side, state: string) => {
  let buttons = list(name, 'phone', side)
  return `${buttons.filter(({ states }) => leaves(states[state])).length} of ${buttons.length}`
}
const same = (name: string) =>
  themes.every((theme) => {
    let { before, after } = all[name]?.[`desktop ${theme}`] ?? {}
    return JSON.stringify(before) === JSON.stringify(after)
  })
const summary = [
  '# Buttons after a tap, beside shadcn’s Nova, before and after #1633',
  '',
  `Captured ${record.captured.join(' and ')}. Reference: ${origins.shadcn}, build ${builds.shadcn.join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Each cell counts the buttons whose fill, text color or underline isn’t back to rest, in light and dark together, at 390×844: after a tap, and with the pointer the browser may leave on the button. The last column says whether the mouse’s hover and press and the keyboard’s focus read the same before and after at 1280×800.`,
  '',
  '| Page | shadcn, tap | Before, tap | After, tap | shadcn, pointer left | Before, pointer left | After, pointer left | Desktop |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...pages.map(
    (name) =>
      `| ${[name, ...['tap', 'hovered'].flatMap((state) => sides.map((side) => count(name, side, state))), same(name) ? 'the same' : '**differs**'].join(' | ')} |`,
  ),
  '',
]
/** The controls of the new build that still keep a look, whose own rules give it. */
const kept = new Map<string, { slots: Set<string>; places: Set<string> }>()
for (let name of pages)
  for (let { example, button, slot, rest, states } of list(name, 'phone', 'after')) {
    if (!leaves(states.hovered)) continue
    let place = `${name}, ${example}: ${button}`
    let row = kept.get(place) ?? { slots: new Set(), places: new Set() }
    row.slots.add(slot)
    let changes = looks
      .filter((property) => property in states.hovered!)
      .map((property) => `${property} ${rest[property]} to ${states.hovered![property]}`)
    row.places.add(changes.join(', '))
    kept.set(place, row)
  }
if (kept.size)
  summary.push(
    '## What still keeps a look after a tap',
    '',
    '| Where | Part | What stays, in light and dark |',
    '| --- | --- | --- |',
    ...[...kept].map(
      ([place, { slots, places }]) => `| ${place} | ${[...slots].join(', ')} | ${[...places].join('; ')} |`,
    ),
    '',
  )
writeFileSync(join(out, 'summary.md'), summary.join('\n'))
console.log(`Wrote ${out} in ${Math.round((Date.now() - started) / 1000)}s, ${skipped.length} skipped`)
for (let failure of failures) console.log(`failed: ${failure}`)
if (failures.length) process.exitCode = 1
