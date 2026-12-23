// Compares shadcn's Command page with two RemixCN builds, the one before #1533
// and the one after it, in headless Chromium. It reads the search field, the
// headings, the items and their icons in the lead and the right-to-left
// example, presses the field around its input, types a space, moves the
// highlight and picks a command. Then it holds each Open Menu button down,
// opens its dialog and reads the command in it.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1533/command.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes command.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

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
type Row<Value = string> = Partial<Record<Side, Value>>
type Reading = Record<string, string>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const order = places.map(({ viewport, theme }) => `${viewport.name} ${theme}`)
const spec = specs.find(({ name }) => name === 'command')!
const inPage = ['lead', 'rtl'] as const
const inDialog = ['basic', 'shortcuts', 'groups', 'scrollable'] as const
const words = {
  lead: { more: 'emo', spaced: 'cal ' },
  rtl: { more: 'الشخصي', spaced: 'التقويم ' },
}

/** Runs in the page: the styles and places of a command's parts. */
function readCommand(root: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let px = (value: number) => `${Math.round(value * 10) / 10 || 0}px`
  let height = (element: Element) => px(element.getBoundingClientRect().height)
  let border = (style: CSSStyleDeclaration) =>
    style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`
  let find = (selector: string) => root.querySelector<HTMLElement>(selector)!

  let input = find('[data-slot="command-input"]')
  let field = find('[data-slot="input-group"], [data-slot="command-input-group"]')
  let icon = field.querySelector('svg')!
  let group = find('[data-slot="command-group"]')
  let item = find('[data-slot="command-item"]')
  let rtl = getComputedStyle(root).direction === 'rtl'
  let [fieldBox, inputBox, iconBox] = [field, input, icon].map((part) => part.getBoundingClientRect())
  let start = (box: DOMRect) => (rtl ? fieldBox!.right - box.right : box.left - fieldBox!.left)
  let end = (box: DOMRect) => (rtl ? box.left - fieldBox!.left : fieldBox!.right - box.right)
  let drawn = group.querySelector('[cmdk-group-heading]')
  let heading = drawn ? getComputedStyle(drawn) : getComputedStyle(group, '::before')
  let [text, box] = [getComputedStyle(input), getComputedStyle(field)]
  let row = getComputedStyle(item)
  let icons = [...root.querySelectorAll('[data-slot="command-item"] svg')]
  let shows = icons.filter((svg) => getComputedStyle(svg).display !== 'none' && getComputedStyle(svg).opacity !== '0')
  let separator = root.querySelector<HTMLElement>('[data-slot="command-separator"]')
  let shortcut = root.querySelector('[data-slot="command-shortcut"]')
  let line = separator && getComputedStyle(separator)
  return {
    'input height': height(input),
    'input padding': text.padding,
    'input text': `${text.fontSize} / ${text.lineHeight} ${rgb(text.color)}`,
    'input from the field’s top and end': `${px(inputBox!.top - fieldBox!.top)}, ${px(end(inputBox!))}`,
    'field height': height(field),
    'field border': border(box),
    'field fill': rgb(box.backgroundColor),
    'field corners': box.borderTopLeftRadius,
    'search icon': `${px(iconBox!.width)}, ${px(start(iconBox!))} from the start, opacity ${getComputedStyle(icon).opacity}`,
    'heading text': drawn?.textContent ?? group.dataset.heading ?? 'none',
    // The first item starts where the heading ends, below the group's own padding.
    'heading height': px(
      item.getBoundingClientRect().top -
        group.getBoundingClientRect().top -
        parseFloat(getComputedStyle(group).paddingTop),
    ),
    'heading style': `${heading.fontSize} / ${heading.lineHeight} ${heading.fontWeight}, padding ${heading.padding}, ${rgb(heading.color)}`,
    'item height': height(item),
    'item padding and gap': `${row.padding}, ${row.gap}`,
    'item corners': row.borderTopLeftRadius,
    'highlighted item': rgb(row.backgroundColor),
    'icons that show': String(shows.length),
    'icons that never show': String(icons.length - shows.length),
    ...(shortcut
      ? { shortcut: `${getComputedStyle(shortcut).fontSize} ${rgb(getComputedStyle(shortcut).color)}` }
      : {}),
    ...(line
      ? {
          separator: `${height(separator!)} ${rgb(line.borderTopWidth === '1px' ? line.borderTopColor : line.backgroundColor)}`,
        }
      : {}),
  }
}

/** Runs in the page: the shapes of each visible item icon, whatever their order and the order of their attributes. */
function readDrawings(root: Element): string[] {
  return [...root.querySelectorAll('[data-slot="command-item"]')].flatMap((item) => {
    let svg = item.querySelector('svg')
    if (!svg || getComputedStyle(svg).opacity === '0') return []
    let shapes = [...svg.children].map((shape) => {
      let attributes = [...shape.attributes]
        .filter(({ name }) => name !== 'ry')
        .map(({ name, value }) => `${name}=${value}`)
      return `${shape.tagName} ${attributes.sort().join(' ')}`
    })
    let { strokeWidth, width } = getComputedStyle(svg)
    return [`${shapes.sort().join('; ')}; stroke ${strokeWidth}, ${width}`]
  })
}

/** Runs in the page: the items that show, from top to bottom, with a star on the highlighted one. */
function readShown(root: Element) {
  let items = [...root.querySelectorAll<HTMLElement>('[data-slot="command-item"]')]
    .filter((item) => item.getClientRects().length > 0)
    .sort((left, right) => left.getBoundingClientRect().top - right.getBoundingClientRect().top)
    .map((item) => {
      let label = item.querySelector(':scope > span:not([data-slot])')?.textContent ?? item.textContent
      return `${label}${item.getAttribute('aria-selected') === 'true' ? '*' : ''}`
    })
  return items.join(', ') || root.querySelector('[data-slot="command-empty"]')?.textContent || 'nothing'
}

const styles: Record<string, Record<string, Row<Reading>>> = {}
const actions: Record<string, Record<string, Row<Reading>>> = {}
const media: Record<string, Record<string, Row<Reading>>> = {}
const drawings: Record<string, Record<string, Row<string[]>>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()

const put = <Value>(
  into: Record<string, Record<string, Row<Value>>>,
  at: string,
  name: string,
  side: Side,
  value: Value,
) => {
  ;((into[at] ??= {})[name] ??= {})[side] = value
}
const settle = (page: Page) => page.waitForTimeout(250)
const focusOf = (command: Locator) =>
  command.evaluate((root) => {
    let focused = document.activeElement
    if (focused === root.querySelector('[data-slot="command-input"]')) return 'the input'
    return focused?.getAttribute('data-slot') ?? 'nothing'
  })

/** Scrolls at once, whatever the page's own scrolling, and again if the page moved while it loaded. */
async function center(page: Page, target: Locator) {
  let go = () => target.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await go()
  await settle(page)
  await go()
}

async function shoot(page: Page, name: string, side: Side, target: Locator) {
  let box = (await target.boundingBox())!
  let clip = { x: box.x - 12, y: box.y - 12, width: box.width + 24, height: box.height + 24 }
  ;(shots[name] ??= {})[side] = await page.screenshot({ clip })
}

/** Presses the field, types a space, moves the highlight and picks a command. */
async function use(page: Page, command: Locator, id: 'lead' | 'rtl', touch: boolean, picture: () => Promise<void>) {
  let input = command.locator('[data-slot="command-input"]')
  let field = command.locator('[data-slot="input-group"], [data-slot="command-input-group"]')
  let press = (x: number, y: number) => (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  let reading: Reading = {}
  let box = (await field.boundingBox())!
  let near = (inset: number) => (id === 'rtl' ? box.x + box.width - inset : box.x + inset)
  let far = id === 'rtl' ? box.x + 3 : box.x + box.width - 3
  let middle = box.x + box.width / 2
  for (let [name, x, y] of [
    ['on the icon', near(16), box.y + 16],
    ['on the text', middle, box.y + 16],
    ['at the far end', far, box.y + 16],
    ['3px below the field’s top', middle, box.y + 3],
    ['3px above its bottom', middle, box.y + box.height - 3],
  ] as const) {
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await press(x, y)
    reading[`a press ${name} focuses`] = await focusOf(command)
  }
  let shown = async () => {
    await settle(page)
    return command.evaluate(readShown)
  }
  let empty = () => input.fill('')

  await input.focus()
  reading['at rest'] = await shown()
  await page.keyboard.press('Space')
  reading['Space shows'] = await shown()
  reading['Space leaves'] = `“${await input.inputValue()}” in the input, focus on ${await focusOf(command)}`
  await picture()
  await page.keyboard.type(words[id].more)
  reading['typing on shows'] = await shown()
  await empty()
  await page.keyboard.type(words[id].spaced)
  reading['a word and a space shows'] = await shown()
  await empty()
  await shown()
  for (let key of ['ArrowDown', 'ArrowDown']) await page.keyboard.press(key)
  reading['Arrow Down twice'] = await shown()
  await page.keyboard.press('Home')
  reading.Home = await shown()
  let pick = command.locator('[data-slot="command-item"]').nth(4)
  let target = (await pick.boundingBox())!
  await press(target.x + target.width / 2, target.y + target.height / 2)
  reading['a pick'] = `${await shown()}; focus on ${await focusOf(command)}`
  return reading
}

async function run(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let at = `${viewport.name} ${theme}`
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    reducedMotion: 'reduce',
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/dpl_[A-Za-z0-9]+/)?.[0] ?? 'unknown')
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  await page.evaluate(() => document.fonts.ready.then(() => {}))
  let locate = async (id: string) => {
    let example = spec.examples.find((item) => item.id === id)!
    let found = await locatePreview(
      page,
      side === 'shadcn' ? example.shadcn! : example.remixcn!,
      `data-example-${id}`,
      spec.root,
    )
    if (found !== 'found') throw new Error(`${side}: no ${id}`)
    return page.locator(`[data-example-${id}]`)
  }

  for (let id of inPage) {
    let command = (await locate(id)).locator('[data-slot="command"]')
    await center(page, command)
    await command.locator('[data-slot="command-item"][aria-selected="true"]').waitFor()
    await page.mouse.move(viewport.width - 1, 1)
    await center(page, command)
    await settle(page)
    put(styles, at, id, side, await command.evaluate(readCommand))
    put(drawings, at, id, side, await command.evaluate(readDrawings))
    await shoot(page, `${id} ${at}`, side, command)
    let picture = () => shoot(page, `${id} space ${at}`, side, command)
    put(actions, at, id, side, await use(page, command, id, viewport.touch, picture))
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  }

  for (let id of inDialog) {
    let button = (await locate(id)).locator('[data-slot="button"]').first()
    await center(page, button)
    let reading: Reading = { cursor: await button.evaluate((element) => getComputedStyle(element).cursor) }
    let box = (await button.boundingBox())!
    let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    if (viewport.touch) await page.touchscreen.tap(x, y)
    else {
      // The button's own movement, since a page that still loads may move it too.
      let place = () =>
        button.evaluate((element) => {
          let { transform, translate } = getComputedStyle(element)
          let own = translate === 'none' ? 0 : parseFloat(translate.split(' ')[1] ?? '0')
          return own + (transform === 'none' ? 0 : new DOMMatrix(transform).m42)
        })
      await page.mouse.move(x, y)
      await settle(page)
      let rest = await place()
      await page.mouse.down()
      await settle(page)
      reading['moves while pressed'] = `${(await place()) - rest}px down`
      if (id === 'basic') await shoot(page, `pressed ${at}`, side, button)
      await page.mouse.up()
    }
    let dialog = page.locator(side === 'shadcn' ? '[role="dialog"]' : 'dialog[open]')
    await dialog.waitFor()
    let command = dialog.locator('[data-slot="command"]')
    await command.locator('[data-slot="command-item"][aria-selected="true"]').waitFor()
    await page.mouse.move(viewport.width - 1, 1)
    await settle(page)
    reading['focus once open'] = await focusOf(command)
    put(styles, at, `${id} dialog`, side, await command.evaluate(readCommand))
    put(drawings, at, `${id} dialog`, side, await command.evaluate(readDrawings))
    await shoot(page, `${id} dialog ${at}`, side, dialog)
    await page.keyboard.press('Space')
    await settle(page)
    reading['Space shows'] = await command.evaluate(readShown)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    await settle(page)
    let back = await button.evaluate((element) => element === document.activeElement)
    reading['Escape closes it, focus'] = back ? 'on the button' : 'elsewhere'
    put(actions, at, `${id} button`, side, reading)
  }

  let lead = page.locator('[data-example-lead] [data-slot="command"]')
  await center(page, lead)
  await page.emulateMedia({ contrast: 'more' })
  put(media, `more contrast, ${at}`, 'lead', side, await lead.evaluate(readCommand))
  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' })
  put(media, `forced colors, ${at}`, 'lead', side, await lead.evaluate(readCommand))
  await context.close()
}

/** Draws the three pictures beside each other at one scale, each under its name. */
async function pair(page: Page, row: Row<Buffer>, caption: string) {
  let data = await page.evaluate(
    async ({ sources, caption }) => {
      let images = await Promise.all(
        sources.map(async ({ source }) => {
          let image = new Image()
          image.src = `data:image/png;base64,${source}`
          await image.decode()
          return image
        }),
      )
      let gap = 24
      let widths = images.map(({ width }) => Math.max(width, 220))
      let canvas = document.createElement('canvas')
      canvas.width = widths.reduce((total, width) => total + width + gap, gap)
      canvas.height = 84 + Math.max(...images.map(({ height }) => height)) + gap
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, gap, 32)
      context.font = '22px sans-serif'
      let left = gap
      for (let [index, image] of images.entries()) {
        context.fillText(sources[index]!.title, left, 68)
        context.drawImage(image, left, 84)
        left += widths[index]! + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    { sources: sides.map((side) => ({ title: titles[side], source: row[side]!.toString('base64') })), caption },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = places.flatMap(({ viewport, theme }) => sides.map((side) => () => run(browser, side, viewport, theme)))
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots))
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), await pair(board, row, `Command, ${name}`))
await browser.close()

// How many of an example's icons RemixCN draws with shadcn's shapes.
for (let [at, examples] of Object.entries(drawings))
  for (let [name, row] of Object.entries(examples))
    for (let side of sides) {
      let same = row[side]!.filter((drawing, index) => drawing === row.shadcn![index]).length
      styles[at]![name]![side]!['icons drawn as shadcn’s'] = `${same} of ${row.shadcn!.length}`
    }

const kinds = ['more contrast', 'forced colors']
const place = (key: string) =>
  kinds.findIndex((kind) => key.startsWith(kind)) * order.length + order.findIndex((at) => key.endsWith(at))
const inOrder = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(
    Object.keys(record)
      .sort((left, right) => place(left) - place(right))
      .map((key) => [key, record[key]!]),
  )
writeFileSync(
  join(out, 'command.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      styles: inOrder(styles),
      actions: inOrder(actions),
      media: inOrder(media),
    },
    null,
    1,
  )}\n`,
)

type Wanted = (shadcn: string, before: string, after: string) => boolean
/** Each value, with the sizes, themes and examples that read alike on one line. */
function rows(records: Record<string, Record<string, Row<Reading>>>, wanted: Wanted) {
  let joined = new Map<string, Map<string, string[]>>()
  for (let [at, cases] of Object.entries(inOrder(records)))
    for (let [name, row] of Object.entries(cases))
      for (let property of Object.keys(row.shadcn!)) {
        let read = sides.map((side) => row[side]?.[property] ?? 'not there')
        if (!wanted(read[0]!, read[1]!, read[2]!)) continue
        let id = `${property} | ${read.join(' | ')}`
        let examples = joined.get(id) ?? new Map<string, string[]>()
        joined.set(id, examples.set(name, [...(examples.get(name) ?? []), at]))
      }
  let all = Object.keys(records).length
  return [...joined].flatMap(([id, examples]) => {
    let byPlace = new Map<string, string[]>()
    for (let [name, ats] of examples) {
      let where = ats.length === all ? 'all' : ats.join(', ')
      byPlace.set(where, [...(byPlace.get(where) ?? []), name])
    }
    return [...byPlace].map(([where, names]) => `| ${where} | ${names.join(', ')} | ${id} |`)
  })
}
const table = (records: Record<string, Record<string, Row<Reading>>>, wanted: Wanted) => {
  let found = rows(records, wanted)
  if (found.length === 0) return ['None.', '']
  return [
    '| Size and theme | Example | Property | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...found,
    '',
  ]
}
const section = (title: string, text: string, records: Record<string, Record<string, Row<Reading>>>) => [
  `## ${title}`,
  '',
  text,
  '',
  '### Changed, and the same as Nova now',
  '',
  ...table(records, (shadcn, before, after) => shadcn === after && before !== after),
  '### The same before and after',
  '',
  ...table(records, (shadcn, before, after) => shadcn === after && before === after),
  '### Still different from Nova',
  '',
  ...table(records, (shadcn, _before, after) => shadcn !== after),
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Command beside shadcn's Nova, before and after #1533",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('Styles', "Each page's own width and font.", styles),
    ...section(
      'Presses and keys',
      'A mouse on the desktop and taps on the phone. A star marks the highlighted item.',
      actions,
    ),
    ...section('More contrast and forced colors', 'The lead again, under each setting.', media),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
