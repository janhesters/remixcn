// Compares open dialogs on shadcn's live docs page, which draws them in Nova,
// with two RemixCN builds, the one before #1543 and the one after it, in
// headless Chromium. It opens the real examples, reads and pictures the panel
// and its parts, reads the pixels its edge paints, splits the form's height
// into its fields and its edge, and closes it by mouse, touch and keyboard.
// It also reads forced colors, and the dialogs built on Dialog's look or
// beside it: Alert Dialog, Command and Sidebar 13. It reaches ui.shadcn.com,
// so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1543/dialog.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes dialog.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContextOptions, Locator, Page } from 'playwright'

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
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn docs (Nova)', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]

/** Dialog's examples, by their trigger's words, which both sites share. */
const examples = {
  form: 'Open Dialog',
  'custom close': 'Share',
  'no close button': 'No Close Button',
  'sticky footer': 'Sticky Footer',
  'scrollable content': 'Scrollable Content',
  'right to left': 'فتح الحوار',
} as const

/** The pages whose dialogs share Dialog's look or its surface. The preset b0 draws the block in Nova. */
const users = [
  {
    name: 'Alert Dialog, demo',
    shadcn: '/docs/components/base/alert-dialog',
    remixcn: '/docs/components/alert-dialog/',
    trigger: 'Show Dialog',
  },
  {
    name: 'Command, Basic',
    shadcn: '/docs/components/base/command',
    remixcn: '/docs/components/command/',
    trigger: 'Open Menu',
  },
  {
    name: 'Sidebar 13',
    shadcn: '/preview/base/sidebar-13?preset=b0',
    remixcn: '/blocks/view/sidebar-13/',
    trigger: 'Open Dialog',
  },
] as const

type Values = Record<string, string>
type Row = Partial<Record<Side, string>>
/** Each table's rows, by part and property, then size and theme. */
const tables: Record<'styles' | 'edge' | 'height' | 'behavior' | 'forced' | 'users', Record<string, Row>> = {
  styles: {},
  edge: {},
  height: {},
  behavior: {},
  forced: {},
  users: {},
}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

function note(table: keyof typeof tables, side: Side, viewport: Viewport, theme: Theme, read: Values) {
  for (let [property, value] of Object.entries(read))
    (tables[table][`${property} | ${viewport.name} ${theme}`] ??= {})[side] = value
}

const under = (prefix: string, read: Values) =>
  Object.fromEntries(Object.entries(read).map(([key, value]) => [`${prefix}, ${key}`, value]))

/** Runs in the page: the panel's and its parts' measures, from the panel's own corner, with colors as sRGB. */
function readDialog(panel: Element): Values {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let paint = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let rgb = (color: string) => {
    let [black, white] = [paint('#000', color), paint('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100}px`
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let shadow = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let border = (style: CSSStyleDeclaration) =>
    (['Top', 'Right', 'Bottom', 'Left'] as const)
      .filter((edge) => style[`border${edge}Style`] !== 'none' && style[`border${edge}Width`] !== '0px')
      .map((edge) => `${edge.toLowerCase()} ${style[`border${edge}Width`]} ${rgb(style[`border${edge}Color`])}`)
      .join(', ') || 'none'

  let origin = panel.getBoundingClientRect()
  let own = getComputedStyle(panel)
  let read: Values = {
    'panel: size': `${px(origin.width)} × ${px(origin.height)}`,
    'panel: place in the window': `${px(origin.x)}, ${px(origin.y)}`,
    'panel: padding': own.padding,
    'panel: gap': own.rowGap,
    'panel: radius': own.borderRadius,
    'panel: border': border(own),
    'panel: ring': shadow(own.boxShadow),
    'panel: outline': own.outlineStyle === 'none' ? 'none' : `${own.outlineWidth} ${rgb(own.outlineColor)}`,
    'panel: fill': rgb(own.backgroundColor),
    'panel: color': rgb(own.color),
  }
  let part = (name: string, element: Element | null | undefined) => {
    if (!element) return
    let box = element.getBoundingClientRect()
    let style = getComputedStyle(element)
    read[`${name}: size`] = `${px(box.width)} × ${px(box.height)}`
    read[`${name}: place`] = `${px(box.x - origin.x)}, ${px(box.y - origin.y)}`
    if (name === 'footer') {
      read['footer: border'] = border(style)
      read['footer: radius'] = style.borderRadius
      read['footer: fill'] = rgb(style.backgroundColor)
    }
  }
  let slot = (name: string) => panel.querySelector(`[data-slot$="dialog-${name}"]`)
  for (let name of ['header', 'title', 'description', 'footer']) part(name, slot(name))
  part('first input', panel.querySelector('input'))
  part('first field', panel.querySelector('[data-slot="field"]'))
  part('field group', panel.querySelector('[data-slot="field-group"]'))
  part('close', panel.querySelector(':scope > button:last-child'))
  return read
}

/** Runs in the page: what makes up the form's height. */
function readHeight(panel: Element): Record<'panel' | 'edge' | 'inputs' | 'gaps', number> {
  let sum = (elements: Iterable<Element>) =>
    [...elements].reduce((total, element) => total + element.getBoundingClientRect().height, 0)
  let own = getComputedStyle(panel)
  let group = panel.querySelector('[data-slot="field-group"]')!
  let inputs = sum(group.querySelectorAll('input'))
  return {
    panel: panel.getBoundingClientRect().height,
    edge: Number.parseFloat(own.borderTopWidth) + Number.parseFloat(own.borderBottomWidth),
    inputs,
    gaps: sum([group]) - inputs - sum(group.querySelectorAll('label')),
  }
}

/** Runs in the page: what the focused element is. */
function readFocus(panel: Element) {
  let active = document.activeElement
  if (active === panel) return 'the panel'
  if (!active || !panel.contains(active)) return 'outside'
  if (active === panel.querySelector('input')) return 'the first field'
  if (active === panel.querySelector(':scope > button:last-child')) return 'the close button'
  return active.textContent?.trim() || active.localName
}

const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

const panelOf = (page: Page, side: Side) =>
  page.locator(side === 'shadcn' ? '[data-slot="dialog-content"], [data-slot="alert-dialog-content"]' : 'dialog[open]')

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function withPage(
  browser: Browser,
  side: Side,
  viewport: Viewport,
  theme: Theme,
  path: string,
  job: (page: Page) => Promise<void>,
  options: BrowserContextOptions = {},
) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    // Two device pixels each, so a 1px edge falls on whole ones also at a half pixel.
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    ...options,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(10_000)
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page and the blocks hydrate without a mark to wait for.
    if (side === 'shadcn' || path.startsWith('/blocks/')) await page.waitForTimeout(2000)
    else await page.locator('[data-docs-preview]:not(:has([inert]))').first().waitFor({ state: 'attached' })
    await job(page)
  } catch (error) {
    throw new Error(`${side} ${path}, ${viewport.name} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Opens a dialog as a reader does: Enter on the desktop, a tap on the phone. */
async function openDialog(page: Page, side: Side, viewport: Viewport, name: string) {
  let trigger = page.getByRole('button', { name, exact: true }).first()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  if (viewport.touch) await trigger.tap()
  else {
    await trigger.focus()
    await page.keyboard.press('Enter')
  }
  let panel = panelOf(page, side)
  await panel.waitFor()
  await settle(page)
  return { panel, trigger }
}

async function closeDialog(page: Page, side: Side) {
  await page.keyboard.press('Escape')
  await panelOf(page, side).waitFor({ state: 'hidden' })
}

/** Pictures the panel and 24px around it, so every side shows it at one scale. */
async function picture(page: Page, side: Side, panel: Locator, name: string, viewport: Viewport, theme: Theme) {
  let box = (await panel.boundingBox())!
  let left = Math.max(0, Math.floor(box.x) - 24)
  let top = Math.max(0, Math.floor(box.y) - 24)
  let clip = {
    x: left,
    y: top,
    width: Math.min(viewport.width, Math.ceil(box.x + box.width) + 24) - left,
    height: Math.min(viewport.height, Math.ceil(box.y + box.height) + 24) - top,
  }
  ;(shots[`${name}, ${viewport.name} ${theme}`] ??= {})[side] = await page.screenshot({ clip })
}

/** The colors painted in the middle of the panel's left edge: 1px outside it, and the first two inside. */
async function readEdge(page: Page, panel: Locator): Promise<Values> {
  let box = (await panel.boundingBox())!
  // Level with the panel's padding, where no part of it reaches its edge.
  let clip = { x: Math.round(box.x) - 2, y: Math.round(box.y + 40), width: 5, height: 1 }
  let source = `data:image/png;base64,${(await page.screenshot({ clip })).toString('base64')}`
  let pixels = await page.evaluate(async (url) => {
    let image = new Image()
    image.src = url
    await image.decode()
    let canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    let context = canvas.getContext('2d')!
    context.drawImage(image, 0, 0)
    return Array.from({ length: 5 }, (_, pixel) =>
      [...context.getImageData(pixel * 2, 0, 1, 1).data].slice(0, 3).join(', '),
    )
  }, source)
  return {
    'the page, 2px outside': `rgb(${pixels[0]})`,
    '1px outside the panel': `rgb(${pixels[1]})`,
    'first pixel of the panel': `rgb(${pixels[2]})`,
    'second pixel of the panel': `rgb(${pixels[3]})`,
  }
}

/** Reads and pictures each example open, then the form's focused parts and forced colors. */
async function readLooks(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let path = side === 'shadcn' ? '/docs/components/base/dialog' : '/docs/components/dialog/'
  await withPage(browser, side, viewport, theme, path, async (page) => {
    for (let [state, name] of Object.entries(examples)) {
      let { panel } = await openDialog(page, side, viewport, name)
      note('styles', side, viewport, theme, under(state, await panel.evaluate(readDialog)))
      await picture(page, side, panel, state, viewport, theme)
      if (state === 'form') await readForm(page, side, panel, viewport, theme)
      await closeDialog(page, side)
    }
  })
}

async function readForm(page: Page, side: Side, panel: Locator, viewport: Viewport, theme: Theme) {
  note('edge', side, viewport, theme, await readEdge(page, panel))
  let height = await panel.evaluate(readHeight)
  note(
    'height',
    side,
    viewport,
    theme,
    Object.fromEntries(Object.entries(height).map(([part, value]) => [part, `${Math.round(value * 100) / 100}px`])),
  )
  await panel.evaluate((element: HTMLElement) => {
    element.tabIndex = -1
    element.focus()
  })
  // A key press, so the browser shows the focus it would show a keyboard's reader.
  await page.keyboard.press('Shift')
  await settle(page)
  note('styles', side, viewport, theme, {
    'form, panel focused, panel: outline': (await panel.evaluate(readDialog))['panel: outline']!,
  })
  await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
  await settle(page)
  let forced = await panel.evaluate(readDialog)
  let edges = (read: Values) =>
    Object.fromEntries(['border', 'ring', 'outline', 'size'].map((key) => [key, read[`panel: ${key}`]!]))
  note('forced', side, viewport, theme, under('the panel focused', edges(forced)))
  await panel.locator('input').first().focus()
  await settle(page)
  note('forced', side, viewport, theme, under('a field focused', edges(await panel.evaluate(readDialog))))
  await picture(page, side, panel, 'forced colors', viewport, theme)
  await page.emulateMedia({ colorScheme: theme, forcedColors: 'none' })
  await settle(page)
  await picture(page, side, panel, 'field focused', viewport, theme)
  let covered = await panel.evaluate((element) => {
    let title = element.querySelector('h2')!
    title.textContent = 'Edit the profile of every member of the Zurich team'
    let words = document.createRange()
    words.selectNodeContents(title)
    let button = element.querySelector(':scope > button:last-child')!.getBoundingClientRect()
    return [...words.getClientRects()].some((line) => line.right > button.left && line.top < button.bottom)
  })
  note('behavior', side, viewport, theme, {
    'a long title': covered ? 'runs under the close button' : 'wraps before the close button',
  })
  await settle(page)
  await picture(page, side, panel, 'long title', viewport, theme)
}

/** Closes the form each way and reads the focus before and after. */
async function readUse(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let path = side === 'shadcn' ? '/docs/components/base/dialog' : '/docs/components/dialog/'
  await withPage(
    browser,
    side,
    viewport,
    theme,
    path,
    async (page) => {
      let press = async (x: number, y: number) => (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      let middle = async (target: Locator) => {
        let box = (await target.boundingBox())!
        await press(box.x + box.width / 2, box.y + box.height / 2)
      }
      let ways: Record<string, (panel: Locator) => Promise<void>> = {
        [viewport.touch ? 'a tap on Close' : 'a click on Close']: (panel) =>
          middle(panel.locator(':scope > button:last-child')),
        [viewport.touch ? 'a tap on Cancel' : 'a click on Cancel']: (panel) =>
          middle(panel.getByRole('button', { name: 'Cancel' })),
        Escape: () => page.keyboard.press('Escape'),
        'a press outside': () => press(8, 100),
        "a press on the panel's first pixel": async (panel) => {
          let box = (await panel.boundingBox())!
          await press(box.x + 0.5, box.y + 40)
        },
      }
      for (let [way, act] of Object.entries(ways)) {
        let { panel, trigger } = await openDialog(page, side, viewport, examples.form)
        if (way === 'Escape')
          note('behavior', side, viewport, theme, { 'first focus': await panel.evaluate(readFocus) })
        await act(panel)
        let closed = await panelOf(page, side)
          .waitFor({ state: 'hidden', timeout: 1000 })
          .then(
            () => true,
            () => false,
          )
        await settle(page)
        let back = closed && (await trigger.evaluate((element) => document.activeElement === element))
        note('behavior', side, viewport, theme, {
          [way]: closed ? `closes it, focus ${back ? 'on' : 'not on'} the trigger` : 'leaves it open',
        })
        if (!closed) await closeDialog(page, side)
      }
      let { panel } = await openDialog(page, side, viewport, examples.form)
      await panel.getByRole('button', { name: 'Save changes' }).focus()
      let stops: string[] = []
      for (let step = 0; step < 2; step++) {
        await page.keyboard.press('Tab')
        await page.waitForTimeout(100)
        stops.push(await panel.evaluate(readFocus))
      }
      note('behavior', side, viewport, theme, {
        'Tab twice from Save changes': stops.join(', then '),
        'Save changes belongs to a form': String(
          await panel
            .getByRole('button', { name: 'Save changes' })
            .evaluate((button: HTMLButtonElement) => button.form !== null),
        ),
      })
    },
    { reducedMotion: 'reduce' },
  )
}

/** The form on a window too short for it. */
async function readShort(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let path = side === 'shadcn' ? '/docs/components/base/dialog' : '/docs/components/dialog/'
  await withPage(browser, side, viewport, theme, path, async (page) => {
    await page.setViewportSize({ width: viewport.width, height: 260 })
    let { panel } = await openDialog(page, side, viewport, examples.form)
    let read = await panel.evaluate((element) => {
      let box = element.getBoundingClientRect()
      return {
        shown: box.top >= 0 && box.bottom <= innerHeight,
        scrolls: element.scrollHeight > element.clientHeight && getComputedStyle(element).overflowY === 'auto',
        sideways: element.scrollWidth > element.clientWidth,
      }
    })
    note('behavior', side, viewport, theme, {
      'on a window 260px tall': [
        read.shown ? 'inside the window' : 'cut off by the window',
        read.scrolls ? 'scrolls' : "doesn't scroll",
        read.sideways ? 'also sideways' : 'not sideways',
      ].join(', '),
    })
  })
}

async function readUsers(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  for (let user of users) {
    let path = side === 'shadcn' ? user.shadcn : user.remixcn
    await withPage(browser, side, viewport, theme, path, async (page) => {
      // Sidebar 13 may start with its dialog open.
      let panel = panelOf(page, side)
      if (!(await panel.isVisible())) ({ panel } = await openDialog(page, side, viewport, user.trigger))
      await settle(page)
      let read = await panel.evaluate(readDialog)
      note(
        'users',
        side,
        viewport,
        theme,
        under(
          user.name,
          Object.fromEntries(['size', 'border', 'ring', 'outline'].map((key) => [key, read[`panel: ${key}`]!])),
        ),
      )
      await picture(page, side, panel, user.name, viewport, theme)
    })
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let loaded = await Promise.all(
          columns.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let gap = 24
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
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
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: `Dialog, ${name}`,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(',', '').replaceAll(' ', '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) =>
      [readLooks, readUse, readShort, readUsers].map((job) => () => job(browser, side, viewport, theme)),
    ),
  ),
)
const failures: string[] = []
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)
if (failures.length) {
  await browser.close()
  throw new Error(`${failures.length} readings failed:\n${failures.join('\n')}`)
}
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const places = viewports.flatMap((viewport) => themes.map((theme) => `${viewport.name} ${theme}`))
const sortedTables = Object.fromEntries(
  Object.entries(tables).map(([table, rows]) => [
    table,
    Object.fromEntries(Object.entries(rows).sort(([left], [right]) => left.localeCompare(right, 'en'))),
  ]),
)
writeFileSync(
  join(out, 'dialog.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}/docs/components/base/dialog`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...sortedTables,
    },
    null,
    1,
  )}\n`,
)

type Verdict = 'fixed' | 'different' | 'any'
/** A table's rows, with the sizes and themes that read alike on one line. */
function lines(table: keyof typeof tables, verdict: Verdict) {
  let joined = new Map<string, string[]>()
  for (let [id, row] of Object.entries(sortedTables[table]!)) {
    let [property, place] = id.split(' | ') as [string, string]
    let { shadcn = 'none', before = 'none', after = 'none' } = row
    if (verdict === 'fixed' && (shadcn !== after || before === after)) continue
    if (verdict === 'different' && shadcn === after) continue
    let key = [property, shadcn, before, after].join('|')
    joined.set(key, [...(joined.get(key) ?? []), place])
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = key.split('|')
    let where = places.filter((place) => at.includes(place))
    return `| ${property} | ${where.length === places.length ? 'all' : where.join(', ')} | ${cells.join(' | ')} |`
  })
}
const header = ['| What | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
const section = (title: string, text: string[], rows: string[]) => [`## ${title}`, '', ...text, ...header, ...rows, '']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Dialog beside shadcn's Nova, before and after #1543",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}/docs/components/base/dialog, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    "Places are from the corner of the panel. Every value of Dialog's examples not listed under the first two headings is the same at shadcn and after; `dialog.json` holds them all.",
    '',
    ...section('Changed, and the same as Nova now', [], lines('styles', 'fixed')),
    ...section('Still different from Nova', [], lines('styles', 'different')),
    ...section(
      "What makes up the form's height",
      ["`edge` is the panel's border, `inputs` both inputs, and `gaps` the space Field leaves between its parts.", ''],
      lines('height', 'any'),
    ),
    ...section("The pixels at the panel's left edge", [], lines('edge', 'any')),
    ...section('Closing, focus and short windows', [], lines('behavior', 'any')),
    ...section('In forced colors', [], lines('forced', 'any')),
    ...section('Dialogs beside Dialog', [], lines('users', 'any')),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
