// Compares what a press in Command's list does before the search field has
// focus, on shadcn's live page, in Nova, and on two RemixCN builds, the one
// before #1634 and the one after it, in headless Chromium: where the focus
// goes, and what the arrow keys, Enter, Space, Escape and a letter do then. It
// uses a mouse at 1280×800 and touch at 390×844, in light and dark. It
// reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1634/press.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--jobs 8]
// It writes press.json, summary.md and pairs/ into the folder --out names.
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

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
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
type Theme = (typeof themeNames)[number]
type Row<Value = string> = Partial<Record<Side, Value>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const examples = specs.find(({ name }) => name === 'command')!.examples
const spec = styleSpecs.find(({ name }) => name === 'command')!
const slot = (name: string) => `[data-slot="${name}"]`

interface Kit {
  page: Page
  /** The selector of the example, or of its open dialog. */
  scope: string
  touch: boolean
  press(name: string): Promise<void>
  key(...keys: string[]): Promise<void>
  /** Where the focus is, and the highlighted command. */
  state(): Promise<string>
  shoot(name: string): Promise<void>
}

const focused = (page: Page) =>
  page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'nothing'
    let slot = active.getAttribute('data-slot')
    if (slot === 'command-input') return 'the search'
    if (slot === 'command-list') return 'the list'
    return slot === 'button' ? `the button ${active.textContent!.trim()}` : (slot ?? active.localName)
  })
const highlighted = async ({ page, scope }: Pick<Kit, 'page' | 'scope'>) =>
  page.evaluate((scope) => {
    let item = document.querySelector(`${scope} [role="option"][aria-selected="true"]`)
    return item?.querySelector('span:not([data-slot])')?.textContent ?? item?.textContent?.trim() ?? 'nothing'
  }, scope)
const blur = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())

type Trial = (kit: Kit) => Promise<Record<string, string>>
const trials: Record<string, { example: string; run: Trial }> = {
  press: {
    example: 'lead',
    async run({ press, key, state, shoot, page, scope }) {
      let read: Record<string, string> = {}
      await press('Profile')
      read['A press on Profile'] = await state()
      await shoot('pressed')
      await key('ArrowUp')
      read['Then Arrow Up'] = await state()
      await key('ArrowDown', 'ArrowDown')
      read['Then Arrow Down twice'] = await state()
      await shoot('arrow-keys')
      let top = await page.evaluate(() => scrollY)
      await key('Space')
      await page.waitForTimeout(400)
      let moved = (await page.evaluate(() => scrollY)) !== top
      read['Then Space'] = `${await state()}; the page ${moved ? 'scrolls' : 'stays'}`
      await key('Escape')
      read['Then Escape'] = await state()
      await page.keyboard.type('s')
      await settle(page)
      let typed = await page.locator(`${scope} input`).first().inputValue()
      read['Then a letter'] = `${await state()}; the search holds ${typed ? `"${typed}"` : 'nothing'}`
      await key('End')
      read['Then End'] = await state()
      await key('Home')
      read['Then Home'] = await state()
      return read
    },
  },
  disabled: {
    example: 'lead',
    async run({ page, scope, touch, key, state }) {
      let box = (await page.locator(`${scope} [role="option"]`, { hasText: 'Calculator' }).boundingBox())!
      let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
      await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      await settle(page)
      let pressed = await state()
      await key('ArrowDown', 'ArrowDown')
      return { 'A press on Calculator, which is disabled': pressed, 'Then Arrow Down twice': await state() }
    },
  },
  filtered: {
    example: 'lead',
    async run({ page, scope, press, key, state, shoot }) {
      await page.locator(`${scope} input`).first().fill('s')
      await settle(page)
      await blur(page)
      await press('Search Emoji')
      let pressed = await state()
      await key('ArrowDown')
      let shown = page.locator(`${scope} [role="option"]`).filter({ visible: true })
      let read = {
        'A search for "s", then a press on Search Emoji': pressed,
        'Then Arrow Down': `${await state()}, of ${await shown.count()} commands`,
      }
      await shoot('filtered')
      return read
    },
  },
  field: {
    example: 'lead',
    async run({ page, scope, touch, press, key, state }) {
      let input = page.locator(`${scope} input`).first()
      await (touch ? input.tap() : input.click())
      await press('Profile')
      let pressed = await state()
      await key('ArrowDown')
      return { 'A press on Profile from the search (row 72)': pressed, 'Then Arrow Down': await state() }
    },
  },
  edge: {
    example: 'lead',
    async run({ page, scope, touch, press, state }) {
      await press('Profile')
      let field = page.locator(`${scope} :is([data-slot="input-group"], [data-slot="command-input-group"])`).first()
      let box = (await field.boundingBox())!
      let [x, y] = [box.x + box.width / 2, box.y + box.height - 3]
      await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      await settle(page)
      return { "A press on Profile, then one 3px above the field's bottom": await state() }
    },
  },
  dialog: {
    example: 'basic',
    async run({ page, press, key, state }) {
      await blur(page)
      await press('Search Emoji')
      let pressed = await state()
      await key('ArrowUp')
      let up = await state()
      await key('Escape')
      let open = await page.locator('[role="dialog"], dialog[open]').filter({ visible: true }).count()
      return {
        "Basic's dialog without focus in its search, then a press on Search Emoji": pressed,
        'Then Arrow Up': up,
        'Then Escape': `${open ? 'The dialog stays' : 'The dialog closes'}, focus on ${await focused(page)}`,
      }
    },
  },
  look: {
    example: 'lead',
    async run({ page, scope, press }) {
      await press('Profile')
      let read = (forced: string) =>
        page.evaluate(
          ({ scope, forced }) => {
            let style = (element: Element) => {
              let { outlineStyle, outlineWidth, backgroundColor } = getComputedStyle(element)
              return { outline: outlineStyle === 'none' ? 'none' : `${outlineWidth} ${outlineStyle}`, backgroundColor }
            }
            let list = document.querySelector(`${scope} [data-slot="command-list"]`)!
            let item = list.querySelector('[role="option"][aria-selected="true"]')!
            let [lists, items] = [style(list), style(item)]
            let box = (element: Element) =>
              `${element.getBoundingClientRect().width}×${element.getBoundingClientRect().height}px`
            return {
              [`Outline of the pressed command${forced}`]: items.outline,
              [`Outline of the list${forced}`]: lists.outline,
              ...(forced ? {} : { 'Fill of the pressed command': items.backgroundColor }),
              ...(forced ? {} : { 'Size of the pressed command': box(item), 'Size of the list': box(list) }),
            }
          },
          { scope, forced },
        )
      let usual = await read('')
      await page.emulateMedia({ forcedColors: 'active' })
      return { ...usual, ...(await read(', forced colors')) }
    },
  },
}

const browser = await chromium.launch()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const builds = new Set<string>()
const readings: Record<string, Record<string, Record<string, Row>>> = {}
const shots: Record<string, Row<string>> = {}

async function measure(side: Side, viewport: ViewportName, theme: Theme, name: string) {
  let { example: id, run } = trials[name]!
  let site: 'shadcn' | 'remixcn' = side === 'shadcn' ? 'shadcn' : 'remixcn'
  let touch = viewport === 'mobile'
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    hasTouch: touch,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(10_000)
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let { page, html } = await openDemo(context, site, new URL(spec[`${site}Path`], origins[side]).href, spec)
    if (side === 'shadcn') builds.add(/data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown')
    await showTheme(page, theme)
    let locate = examples.find((example) => example.id === id)![site]!
    if ((await locatePreview(page, locate, 'data-press', '*')) === 'missing') throw new Error(`no ${id} example`)
    let preview = page.locator('[data-press]')
    await preview.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await settle(page)
    let scope = '[data-press]'
    if (id !== 'lead') {
      await preview.locator(slot('button')).first().click()
      await page.locator(`:is([role="dialog"], dialog[open]) ${slot('command-input')}`).waitFor()
      await settle(page)
      scope = ':is([role="dialog"], dialog[open])'
    }
    let kit: Kit = {
      page,
      scope,
      touch,
      async press(text) {
        let item = page.locator(`${scope} [role="option"]`, { hasText: text }).first()
        await (touch ? item.tap() : item.click())
        await settle(page)
      },
      async key(...keys) {
        for (let key of keys) {
          await page.keyboard.press(key)
          await settle(page)
        }
      },
      state: async () => `Focus on ${await focused(page)}, ${await highlighted({ page, scope })} highlighted`,
      async shoot(shot) {
        let picture = await page
          .locator(`${scope} ${slot('command')}`)
          .first()
          .screenshot()
        ;(shots[`${shot}-${viewport}-${theme}`] ??= {})[side] = picture.toString('base64')
      },
    }
    let read = await run(kit)
    for (let [title, value] of Object.entries(read))
      (((readings[name] ??= {})[title] ??= {})[`${viewport} ${theme}`] ??= {})[side] = value
  } catch (error) {
    throw new Error(`${side}, ${viewport} ${theme}, ${name}: ${(error as Error).message}`)
  } finally {
    await context.close()
  }
}

/** Draws the three sides beside each other under a caption. */
async function writePicture(page: Page, name: string, row: Row<string>) {
  let data = await page.evaluate(
    async ({ caption, columns }) => {
      let images = await Promise.all(
        columns.map(async ({ source }) => {
          let image = new Image()
          image.src = `data:image/png;base64,${source}`
          await image.decode()
          return image
        }),
      )
      let gap = 16
      let canvas = document.createElement('canvas')
      canvas.width = images.reduce((sum, { width }) => sum + width + gap, gap)
      canvas.height = 56 + Math.max(...images.map(({ height }) => height)) + gap
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, gap, 22)
      context.font = '13px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(columns[index]!.title, left, 46)
        context.drawImage(image, left, 56)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.9)
    },
    {
      caption: `Command, ${name.replaceAll('-', ' ')}`,
      columns: sides.map((side) => ({ title: titles[side], source: row[side]! })),
    },
  )
  writeFileSync(join(out, 'pairs', `${name}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
}

const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
try {
  await Promise.all(
    sides.flatMap((side) =>
      viewportNames.flatMap((viewport) =>
        themeNames.flatMap((theme) =>
          Object.keys(trials).map((name) => limit(() => measure(side, viewport, theme, name))),
        ),
      ),
    ),
  )
  let board = await browser.newPage()
  for (let [name, row] of Object.entries(shots)) await writePicture(board, name, row)
} finally {
  await browser.close()
}

const places = viewportNames.flatMap((viewport) => themeNames.map((theme) => `${viewport} ${theme}`))
const ordered = Object.fromEntries(
  Object.keys(trials).map((name) => [
    name,
    Object.fromEntries(
      Object.entries(readings[name]!).map(([title, byPlace]) => [
        title,
        Object.fromEntries(
          places.map((place) => [place, Object.fromEntries(sides.map((side) => [side, byPlace[place]![side]]))]),
        ),
      ]),
    ),
  ]),
)
const inputs = { captured, reference: [...builds], before: values['before-ref'], after: values['after-ref'] }
writeFileSync(join(out, 'press.json'), `${JSON.stringify({ ...inputs, trials: ordered }, null, 1)}\n`)

/** One row for each set of windows and themes that read the same. */
function rowsOf(title: string, byPlace: Record<string, Row>) {
  let groups = new Map<string, string[]>()
  for (let place of places) {
    let cells = sides.map((side) => byPlace[place]![side]).join(' | ')
    groups.set(cells, [...(groups.get(cells) ?? []), place])
  }
  return [...groups].map(
    ([cells, where]) => `| ${title} | ${where.length === places.length ? 'All four' : where.join(', ')} | ${cells} |`,
  )
}
const summary = [
  '# A press in Command’s list',
  '',
  `Captured ${captured}. Reference: ${[...builds].join(', ')}. Before: \`${inputs.before}\`. After: \`${inputs.after}\`.`,
  '',
  'Desktop is 1280×800 with a mouse, mobile 390×844 with touch.',
  ...Object.entries(ordered).flatMap(([name, rows]) => [
    '',
    `## ${name[0]!.toUpperCase()}${name.slice(1)}`,
    '',
    '| Step | Where | shadcn | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(rows).flatMap(([title, byPlace]) => rowsOf(title, byPlace as Record<string, Row>)),
  ]),
]
writeFileSync(join(out, 'summary.md'), `${summary.join('\n')}\n`)
