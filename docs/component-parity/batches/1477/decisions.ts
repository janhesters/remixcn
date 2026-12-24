// Tries the family's kept behavior (#1477) on shadcn's live pages and on a
// local build, with a mouse at 1280×800 and touch at 390×844, in light and
// dark: the decisions that asked for another look, a press on the article
// while a list is open, the names and languages of the demos, and Spinner's
// motion. It also pictures every main demo beside shadcn's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1477/decisions.ts [<component> …] --out <dir> [--jobs 4]
// It writes decisions.json, and pairs/ when it runs whole. dist/site is the build.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, settle, showTheme, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ViewportName } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'
import { serveLocal } from '../../styles.ts'
import { family } from './reasons.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, jobs: { type: 'string', default: '4' } },
})
if (!values.out) throw new Error('Name --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'remixcn'] as const
const chosen = family.filter((name) => !positionals.length || positionals.includes(name))
const browser = await chromium.launch()
const local = await serveLocal()
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', remixcn: local.origin }
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const failures: string[] = []
const builds = new Set<string>()

interface Kit {
  page: Page
  side: Side
  viewport: ViewportName
  /** An example's preview, scrolled into view. */
  show(id: string): Promise<string>
  /** Clicks, or taps on the phone. */
  press(selector: string): Promise<void>
  /** What has focus, by its role and name. */
  focused(): Promise<string>
}
type Trial = (kit: Kit) => Promise<string>

const slot = (name: string) => `[data-slot="${name}"]`
/** Puts keyboard focus on the first match, so the keys that follow start there. */
const focus = async ({ page }: Kit, selector: string) => {
  await page.keyboard.press('Shift')
  await page.locator(selector).filter({ visible: true }).first().focus()
}

/** Opens a list or a calendar, presses the article's own text, and reads the focus and the next Tab stop. */
const pressArticle =
  (trigger: string, popup: string): Trial =>
  async (kit) => {
    let { page, press } = kit
    let scope = await kit.show('lead')
    await press(`${scope} ${trigger}`)
    await settle(page)
    let shown = page.locator(popup).filter({ visible: true })
    if (!(await shown.count())) return 'nothing opened'
    let point = await page.evaluate((popup) => {
      let covered = [...document.querySelectorAll(popup)].map((element) => element.getBoundingClientRect())
      let texts = [...document.querySelectorAll('h1, h1 ~ p, h2, main p')]
      for (let element of texts) {
        let range = document.createRange()
        range.selectNodeContents(element)
        let box = range.getClientRects()[0]
        if (!box || box.top < 80 || box.bottom > innerHeight - 10) continue
        let [x, y] = [box.left + 6, box.top + box.height / 2]
        if (covered.some((one) => x > one.left && x < one.right && y > one.top && y < one.bottom)) continue
        return { x, y }
      }
      return null
    }, popup)
    if (!point) return 'no text of the article in view'
    if (kit.viewport === 'mobile') await page.touchscreen.tap(point.x, point.y)
    else await page.mouse.click(point.x, point.y)
    await settle(page)
    let closed = (await shown.count()) ? 'open' : 'closed'
    let after = await kit.focused()
    await page.keyboard.press('Tab')
    return `${closed}, focus on ${after}; Tab goes to ${await kit.focused()}`
  }

/** Presses a command, then Arrow Down and a letter, and says where the focus, the highlight and the letter went. */
async function chooseCommand(kit: Kit, fromField: boolean) {
  let scope = await kit.show('lead')
  if (fromField) await kit.press(`${scope} input`)
  await kit.press(`${scope} :is(${slot('command-item')}, [role="option"]):has-text("Calendar")`)
  await settle(kit.page)
  let after = await kit.focused()
  await kit.page.keyboard.press('ArrowDown')
  await settle(kit.page)
  let current = await kit.page.locator(`${scope} [role="option"][aria-selected="true"]`).first().textContent()
  await kit.page.keyboard.type('s')
  let typed = await kit.page.locator(`${scope} input`).first().inputValue()
  return `focus on ${after}; Arrow Down leads to ${current?.trim()}; the letter ${typed === 's' ? 'filters the list' : 'goes nowhere'}`
}

const trials: Record<string, Record<string, Trial>> = {
  slider: {
    'A press on the controlled demo (62)': async (kit) => {
      let scope = await kit.show('controlled')
      let track = kit.page.locator(`${scope} ${slot('slider')}`).first()
      let read = () =>
        kit.page
          .locator(`${scope} input[type="range"]`)
          .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value).join(', '))
      let before = await read()
      let box = (await track.boundingBox())!
      let [x, y] = [box.x + box.width * 0.9, box.y + box.height / 2]
      if (kit.viewport === 'mobile') await kit.page.touchscreen.tap(x, y)
      else await kit.page.mouse.click(x, y)
      await settle(kit.page)
      return `${before} → ${await read()}`
    },
  },
  command: {
    'A press on a command from the search field, then Arrow Down and a letter (72)': (kit) => chooseCommand(kit, true),
    'A press on a command before the field has focus, then Arrow Down and a letter (72)': (kit) =>
      chooseCommand(kit, false),
  },
  'toggle-group': {
    'Down, then Up, in the vertical group (83)': async (kit) => {
      let scope = await kit.show('vertical')
      await focus(kit, `${scope} ${slot('toggle-group')} :is(button, input)`)
      let steps = [await kit.focused()]
      for (let key of ['ArrowDown', 'ArrowUp']) {
        await kit.page.keyboard.press(key)
        steps.push(await kit.focused())
      }
      return steps.join(' → ')
    },
    'A press on Custom’s chosen weight (83)': async (kit) => {
      let scope = await kit.show('custom')
      let on = `${scope} :is([aria-pressed="true"], [aria-checked="true"], [data-pressed])`
      let read = async () => (await kit.page.locator(on).allInnerTexts()).join(', ').replace(/\s+/g, ' ') || 'none'
      let before = await read()
      await kit.press(on)
      await settle(kit.page)
      return `${before} → ${await read()}`
    },
  },
  calendar: {
    'The right arrow key on the picked day (102)': async (kit) => {
      let scope = await kit.show('lead')
      await focus(
        kit,
        `${scope} :is([aria-selected="true"] button, button[aria-selected="true"], button[data-selected-single="true"], button[aria-pressed="true"])`,
      )
      let before = await kit.focused()
      await kit.page.keyboard.press('ArrowRight')
      await settle(kit.page)
      return `${before} → ${await kit.focused()}`
    },
  },
  'date-picker': {
    'Focus as the calendar opens, then the right arrow key (104)': async (kit) => {
      let scope = await kit.show('lead')
      await focus(kit, `${scope} button`)
      await kit.page.keyboard.press('Enter')
      await settle(kit.page)
      let first = await kit.focused()
      await kit.page.keyboard.press('ArrowRight')
      await settle(kit.page)
      return `${first} → ${await kit.focused()}`
    },
    'A press on the article’s text while it’s open': pressArticle('button', slot('calendar')),
  },
  select: {
    'A press on the article’s text while the list is open': pressArticle(
      slot('select-trigger'),
      slot('select-content'),
    ),
  },
  combobox: {
    'A press on the article’s text while the list is open': pressArticle('input', slot('combobox-content')),
  },
  checkbox: {
    'Names of the table’s boxes (90)': async (kit) => controls(kit, await kit.show('table'), 'checkbox'),
  },
  'radio-group': {
    'Names of the choice cards (90)': async (kit) => controls(kit, await kit.show('choice-card'), 'radio'),
  },
  switch: {
    'Names of the choice cards (90)': async (kit) => controls(kit, await kit.show('choice-card'), 'switch'),
  },
  spinner: {
    'Turning, and with reduced motion (59)': async ({ page, show }) => {
      let scope = await show('lead')
      let read = () =>
        page
          .locator(`${scope} svg`)
          .first()
          .evaluate((icon) => {
            let { animationName, animationDuration } = getComputedStyle(icon)
            return animationName === 'none' ? 'still' : `turns in ${animationDuration}`
          })
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      let usual = await read()
      await page.emulateMedia({ reducedMotion: 'reduce' })
      return `${usual}; ${await read()}`
    },
  },
}

/** The lines of an example's accessibility tree with one role, or with a control's role. */
async function controls({ page }: Kit, scope: string, role = '') {
  let tree = await page.locator(scope).first().ariaSnapshot()
  let roles = role || 'button|textbox|checkbox|radio|switch|combobox|slider|spinbutton|listbox|option|group|radiogroup'
  let lines = tree.split('\n').flatMap((line) => new RegExp(`^\\s*- '?(?:${roles})\\b.*`).exec(line)?.[0] ?? [])
  return lines.map((line) => line.replace(/^\s*- /, '').replace(/:$/, '')).join('; ') || 'none'
}

type Readings = Record<string, Record<string, Partial<Record<Side, string>>>>
const readings: Record<string, Readings> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}

async function measure(name: string, side: Side, viewport: ViewportName) {
  let spec = styleSpecs.find((candidate) => candidate.name === name)!
  let examples = specs.find((candidate) => candidate.name === name)!.examples
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    hasTouch: viewport === 'mobile',
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(10_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let open = async () => {
    let { page, html } = await openDemo(context, side, new URL(spec[`${side}Path`], origins[side]).href, spec)
    if (side === 'shadcn') builds.add(/data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown')
    return page
  }
  let kitOf = (page: Page): Kit => ({
    page,
    side,
    viewport,
    async show(id) {
      let mark = `data-family-${id}`
      let locate = id === 'lead' ? spec.preview[side] : examples.find((example) => example.id === id)?.[side]
      if (!locate || (await locatePreview(page, locate, mark, '*')) === 'missing') throw new Error(`no ${id} example`)
      let scope = `[${mark}]`
      await page.locator(scope).evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await settle(page)
      return scope
    },
    async press(selector) {
      let control = page.locator(selector).filter({ visible: true }).first()
      await (viewport === 'mobile' ? control.tap() : control.click())
    },
    focused: () =>
      page.evaluate(() => {
        let active = document.activeElement!
        if (active === document.body) return 'nothing'
        let pointed = active.getAttribute('aria-activedescendant')
        let shown = (pointed && document.getElementById(pointed)) || active
        let label = shown.getAttribute('aria-label') ?? (shown as HTMLInputElement).labels?.[0]?.textContent
        let words = (label || shown.textContent || shown.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim()
        let named = shown.matches('main, body, html, article') || words.length > 60 ? '' : ` ${words}`
        return `${shown === active ? '' : 'the control, on '}${shown.getAttribute('role') ?? shown.localName}${named}`
      }),
  })
  let note = (theme: string, title: string, value: string) => {
    let row = (((readings[name] ??= {})[title] ??= {})[`${viewport} ${theme}`] ??= {})
    row[side] = value
  }
  try {
    for (let theme of themeNames) {
      let page = await open()
      await showTheme(page, theme)
      let kit = kitOf(page)
      let scope = await kit.show('lead')
      note(theme, 'Names of the main demo’s controls (19)', await controls(kit, scope))
      ;(shots[`${name} ${viewport} ${theme}`] ??= {})[side] = await page.locator(scope).screenshot()
      if (examples.find(({ id }) => id === 'rtl')?.[side]) {
        let example = await kit.show('rtl')
        let lang = await page.locator(example).evaluate((element) => {
          let right = element.closest('[dir="rtl"]') ?? element.querySelector('[dir="rtl"]')
          return `${right?.closest('[lang]')?.getAttribute('lang') ?? 'none'}, ${right ? 'right to left' : 'no direction'}`
        })
        note(theme, 'Language of the right-to-left example (20)', lang)
      }
      await page.close()
      for (let [title, trial] of Object.entries(trials[name] ?? {})) {
        // Each trial starts from a page nothing has touched.
        let fresh = await open()
        await showTheme(fresh, theme)
        try {
          note(theme, title, await trial(kitOf(fresh)))
        } catch (error) {
          failures.push(
            `${side} · ${name} · ${viewport} ${theme} · ${title}: ${(error as Error).message.split('\n')[0]}`,
          )
        }
        await fresh.close()
      }
    }
  } catch (error) {
    failures.push(`${side} · ${name} · ${viewport}: ${(error as Error).message.split('\n')[0]}`)
  } finally {
    await context.close().catch(() => {})
  }
}

/** Draws several demos of one configuration as rows, shadcn's on the left. */
async function writeSheet(file: string, caption: string, names: string[], place: string) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let rows = names.map((name) => ({
    name,
    ...Object.fromEntries(sides.map((side) => [side, shots[`${name} ${place}`]?.[side]?.toString('base64') ?? ''])),
  })) as { name: string; shadcn: string; remixcn: string }[]
  let data = await page.evaluate(
    async ({ caption, rows }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = `data:image/png;base64,${source}`
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, shadcn, remixcn }) => ({
          name,
          images: await Promise.all([load(shadcn), load(remixcn)]),
        })),
      )
      let column = Math.max(...loaded.flatMap(({ images }) => images.map(({ width }) => width)))
      let heights = loaded.map(({ images }) => 26 + Math.max(...images.map(({ height }) => height)))
      let canvas = document.createElement('canvas')
      canvas.width = column * 2 + 16
      canvas.height = 30 + heights.reduce((sum, height) => sum + height, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 20)
      context.font = '13px sans-serif'
      let top = 30
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(`${name}, shadcn`, 4, top + 17)
        context.fillText(`${name}, RemixCN`, column + 20, top + 17)
        images.forEach((image, side) => context.drawImage(image, side * (column + 16), top + 24))
        top += heights[index]
      }
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, rows },
  )
  writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1], 'base64'))
  await page.close()
}

try {
  await Promise.all(
    chosen.flatMap((name) =>
      viewportNames.flatMap((viewport) => sides.map((side) => limit(() => measure(name, side, viewport)))),
    ),
  )
  let sheets = [0, 1, 2].map((part) => family.filter((_, index) => Math.floor(index / 8) === part))
  for (let viewport of viewportNames)
    for (let theme of themeNames)
      for (let [index, names] of sheets.entries())
        if (names.every((name) => sides.every((side) => shots[`${name} ${viewport} ${theme}`]?.[side])))
          await writeSheet(
            `demos-${index + 1}-${viewport}-${theme}.webp`,
            `Main demos · ${viewportSizes[viewport].width}px · ${theme}`,
            names,
            `${viewport} ${theme}`,
          )
} finally {
  await browser.close()
  local.close()
}
let ordered = Object.fromEntries(chosen.map((name) => [name, readings[name] ?? {}]))
writeFileSync(
  join(out, 'decisions.json'),
  `${JSON.stringify({ reference: [...builds], components: ordered }, null, 1)}\n`,
)
console.log(`Couldn't be tried: ${failures.length}`)
for (let failure of failures) console.log(`  ${failure}`)
process.exitCode = failures.length ? 1 : 0
