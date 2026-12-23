// Compares Pagination's rows-per-page row and its phone-sized links on
// shadcn's page, which draws Nova, with two RemixCN builds, the one before
// #1545 and the one after it, in headless Chromium. It measures the row at
// rest, pressed and focused, opens the control with a click, a tap and the
// keys, closes it again, chooses 50, follows the Tab order, and pictures each
// state. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1545/pagination.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes pagination.json, summary.md and pairs/ into the folder --out names.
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
type Reading = Record<string, string>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const places = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const at = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const spec = specs.find(({ name }) => name === 'pagination')!
const control = '[data-slot="select-trigger"]:visible, select:visible'
const list = '[data-slot="select-content"]'

const readings: Record<string, Record<string, Partial<Record<Side, Reading>>>> = {}
const shots: Record<string, Partial<Record<Side, [string, Buffer][]>>> = {}
const builds = new Set<string>()

function record(here: string, group: string, side: Side, reading: Reading) {
  let row = ((readings[here] ??= {})[group] ??= {})
  row[side] = { ...row[side], ...reading }
}

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, script = true) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
    javaScriptEnabled: script,
  })
  let page = await context.newPage()
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let response = await page.goto(new URL(path!, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (!script) return page
  await page
    .locator(side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))')
    .first()
    .waitFor({ state: 'attached' })
  if (side !== 'shadcn') await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
  await page.evaluate(() => document.fonts.ready)
  return page
}

async function find(page: Page, side: Side, id: string): Promise<Locator> {
  let example = spec.examples.find((candidate) => candidate.id === id)!
  let attribute = `data-pagination-${id}`
  let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
  if ((await locatePreview(page, locate, attribute, spec.root)) !== 'found') throw new Error(`${side}: no ${id}`)
  let preview = page.locator(`[${attribute}]`)
  await preview
    .locator(spec.root)
    .first()
    .evaluate((element) => element.scrollIntoView({ block: 'center' }))
  return preview
}

/** Runs in the page: an element's painted look, in whole colors and pixels. */
function readLook(element: Element): Record<string, string> {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b}${a === 255 ? '' : `, ${(a! / 255).toFixed(2)}`})`
  }
  let style = getComputedStyle(element)
  let { width, height } = element.getBoundingClientRect()
  return {
    size: `${Math.round(width * 100) / 100} × ${Math.round(height * 100) / 100}px`,
    padding: style.padding,
    corners: style.borderTopLeftRadius,
    border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`,
    fill: rgb(style.backgroundColor),
    text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}, ${rgb(style.color)}`,
    outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${rgb(style.outlineColor)}`,
    move: style.translate !== 'none' ? style.translate : style.transform,
  }
}

const named = (name: string, look: Reading, keys: string[]) =>
  Object.fromEntries(keys.map((key) => [`${name}, ${key}`, look[key]!]))
const settle = (page: Page) => page.waitForTimeout(400)

/** What the control and its list show, and where focus is, in words every side shares. */
function readState(page: Page, chosen: Locator) {
  return chosen.evaluate((element, list) => {
    const native = element instanceof HTMLSelectElement
    let popup = [...document.querySelectorAll(list)].find((candidate) => candidate.checkVisibility())
    let open = native ? element.matches(':open') : element.getAttribute('aria-expanded') === 'true'
    let value = native ? element.value : element.querySelector('[data-slot="select-value"]')!.textContent!.trim()
    let active = document.activeElement
    let pointed = element.getAttribute('aria-activedescendant')
    let option = pointed ? document.getElementById(pointed) : active?.closest('[role="option"]')
    let where = option
      ? `option ${option.textContent!.trim()} active`
      : active === element
        ? 'focus on the control'
        : popup?.contains(active)
          ? 'focus on the list'
          : 'focus on nothing'
    return `${open ? 'open' : 'closed'}, shows ${value}, ${where}`
  }, list)
}

async function picture(page: Page, preview: Locator, label: string): Promise<[string, Buffer]> {
  let box = (await preview.locator(spec.root).first().boundingBox())!
  let width = Math.min(page.viewportSize()!.width, 760)
  let frame = (await preview.boundingBox())!
  let x = Math.max(0, Math.min(frame.x + frame.width / 2 - width / 2, page.viewportSize()!.width - width))
  return [
    label,
    await page.screenshot({ clip: { x, y: Math.max(0, box.y + box.height / 2 - 95), width, height: 190 } }),
  ]
}

async function compareLooks(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let here = at(viewport, theme)
  let page = await openPage(browser, side, viewport, theme)
  let pictures: [string, Buffer][] = []

  for (let id of ['lead', 'rtl'] as const) {
    let preview = await find(page, side, id)
    record(here, 'Links', side, {
      [`${id === 'lead' ? 'Lead' : 'RTL'}, line of the first shown text (pagination-9c958)`]: await preview
        .locator('[data-slot="pagination-content"]')
        .evaluate((content) => {
          let words = document.createTreeWalker(content, NodeFilter.SHOW_TEXT)
          while (words.nextNode()) {
            let holder = words.currentNode.parentElement!
            if (
              words.currentNode.textContent!.trim() &&
              holder.getBoundingClientRect().width > 1 &&
              holder.checkVisibility()
            )
              return getComputedStyle(holder).lineHeight
          }
          return 'none'
        }),
      [`${id === 'lead' ? 'Lead' : 'RTL'}, Previous and Next`]: await preview
        .locator('[data-slot="pagination-link"]')
        .evaluateAll((links) =>
          [links[0]!, links.at(-1)!]
            .map((link) => link.getBoundingClientRect())
            .map(({ width, height }) => `${Math.round(width)} × ${Math.round(height)}px`)
            .join(', '),
        ),
    })
    pictures.push(await picture(page, preview, id === 'lead' ? 'Lead' : 'RTL'))
  }

  let preview = await find(page, side, 'icons-only')
  let rows = preview.locator(control).first()
  let looks = ['size', 'padding', 'corners', 'border', 'fill', 'text']
  record(here, 'At rest', side, named('control', await rows.evaluate(readLook), looks))
  record(here, 'At rest', side, {
    'label to control': await rows.evaluate((element) => {
      let label = [...element.closest('form, [data-slot="field"]')!.querySelectorAll('label')][0]!
      return `${Math.round((element.getBoundingClientRect().left - label.getBoundingClientRect().right) * 100) / 100}px`
    }),
    'tallest control in the row': await preview.evaluate((root) => {
      let heights = [...root.querySelectorAll('button, a, select')]
        .filter((element) => element.checkVisibility() && !element.closest('details, [data-running]'))
        .filter((element) => element.closest('form, [data-slot="field"], [data-slot="pagination"]'))
        .map((element) => Math.round(element.getBoundingClientRect().height))
      return `${Math.max(...heights)}px, shortest ${Math.min(...heights)}px`
    }),
  })
  pictures.push(await picture(page, preview, 'Rows per page at rest'))

  if (!viewport.touch) {
    let box = (await rows.boundingBox())!
    await rows.hover()
    await settle(page)
    let hovered = await rows.evaluate(readLook)
    // As the recorded comparison does: what the press alone changes, read while the button is down.
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    await settle(page)
    let pressed = await rows.evaluate(readLook)
    await page.mouse.up()
    let changed = ['border', 'fill', 'outline', 'move'].filter((key) => hovered[key] !== pressed[key])
    record(here, 'Pressed', side, {
      'hover fill': hovered.fill!,
      'a press changes (pagination-9a36f, 49954)':
        changed.map((key) => `${key} ${pressed[key]}`).join('; ') || 'nothing',
    })
    await page.keyboard.press('Escape')
    await page.mouse.move(0, 0)
  }

  await preview
    .locator('label')
    .first()
    .evaluate((label) => {
      label.setAttribute('tabindex', '-1')
      ;(label as HTMLElement).focus()
    })
  let stops: string[] = []
  for (let step = 0; step < 6; step++) {
    await page.keyboard.press('Tab')
    let name = await preview.evaluate((root) => {
      let active = document.activeElement!
      if (!root.contains(active) || active.closest('details, [data-slot="code"], pre')) return null
      if (!active.closest('form, [data-slot="field"], [data-slot="pagination"]')) return null
      return active.closest('[data-slot="pagination"]') || active.getAttribute('type') === 'submit'
        ? (active.getAttribute('aria-label') ?? active.textContent!.trim())
        : 'Rows per page'
    })
    if (!name) break
    stops.push(name)
    if (step === 0) {
      await settle(page)
      record(here, 'Keyboard focus', side, named('control', await rows.evaluate(readLook), ['border', 'outline']))
      pictures.push(await picture(page, preview, 'Keyboard focus'))
    }
  }
  record(here, 'Keyboard focus', side, { 'Tab order (pagination-7a959)': stops.join(' → ') })

  if (side !== 'shadcn') {
    let settings = {
      'more contrast': { contrast: 'more' },
      'forced colors': { forcedColors: 'active' },
      'reduced motion': { reducedMotion: 'reduce' },
    } as const
    for (let [name, media] of Object.entries(settings)) {
      await page.emulateMedia({ colorScheme: theme, contrast: null, forcedColors: null, reducedMotion: null, ...media })
      await rows.focus()
      await settle(page)
      let look = await rows.evaluate(readLook)
      let duration = await rows.evaluate((element) => getComputedStyle(element).transitionDuration.split(',')[0])
      record(here, 'Reader settings', side, {
        [name]: `border ${look.border}, outline ${look.outline}, color change ${duration}`,
      })
    }
  }
  await page.context().close()
  ;((shots[here] ??= {})[side] ??= []).push(...pictures)
}

async function compareSteps(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let here = at(viewport, theme)
  let page = await openPage(browser, side, viewport, theme)
  let preview = await find(page, side, 'icons-only')
  let rows = preview.locator(control).first()
  let native = await rows.evaluate((element) => element instanceof HTMLSelectElement)
  let box = async () => (await rows.boundingBox())!
  let point = async (edge: boolean) => {
    let { x, y, width, height } = await box()
    return edge ? ([x + 2, y + height / 2] as const) : ([x + width / 2, y + height / 2] as const)
  }
  let go = async (left: number, top: number) => {
    await (viewport.touch ? page.touchscreen.tap(left, top) : page.mouse.click(left, top))
  }
  let close = async () => {
    if ((await readState(page, rows)).startsWith('open')) await page.keyboard.press('Escape')
    await settle(page)
  }
  let note = async (group: string, name: string) => {
    await settle(page)
    record(here, group, side, { [name]: await readState(page, rows) })
  }
  let press = viewport.touch ? 'tap' : 'click'
  let ids = viewport.touch ? ['97d0c', 'e3301'] : ['274eb', 'af486']

  for (let [index, edge] of [false, true].entries()) {
    await go(...(await point(edge)))
    await note('Pointer and touch', `${edge ? 'edge ' : ''}${press} (pagination-${ids[index]})`)
    if (!edge) {
      ;((shots[`${here} open`] ??= {})[side] ??= []).push(await picture(page, preview, `Open after a ${press}`))
      // The article may take focus of its own from a press, which the page around it doesn't.
      let { x, y } = await box()
      let outside: [string, number, number][] = [
        [`a ${press} on the article`, x + (viewport.touch ? 20 : 300), y - 120],
      ]
      if (!viewport.touch) outside.unshift(['a click beside the article (pagination-b5369)', x - 250, y + 16])
      for (let [place, left, top] of outside) {
        if (!(await readState(page, rows)).startsWith('open')) await go(...(await point(false)))
        await settle(page)
        await go(left, top)
        await note('Pointer and touch', `then ${place}`)
      }
    }
    await close()
  }

  let keys = { Space: ['ff1ad', '66ca2'], Enter: ['427f7', 'f2cc1'], ArrowDown: ['5ab2e', '95230'] }
  for (let [key, [opens, closes]] of Object.entries(keys)) {
    await rows.focus()
    await page.keyboard.press(key)
    await note('Keys', `${key} (pagination-${opens})`)
    await page.keyboard.press('Escape')
    await note('Keys', `Escape after ${key} (pagination-${closes})`)
    if (native) await rows.selectOption('25')
  }
  await rows.focus()
  await page.keyboard.press('ArrowRight')
  await note('Keys', 'ArrowRight (pagination-815f1)')
  if (native) await rows.selectOption('25')

  let choices: string[] = []
  for (let value of ['10', '50', '100', '25']) {
    if (native) await rows.selectOption(value)
    else {
      await go(...(await point(false)))
      await settle(page)
      let option = page.locator(`${list} [role="option"]`, { hasText: new RegExp(`^${value}$`) })
      await (viewport.touch ? option.tap() : option.click())
      await settle(page)
    }
    choices.push((await readState(page, rows)).match(/shows (\d+)/)?.[1] ?? 'none')
  }
  record(here, 'Pointer and touch', side, { 'choosing 10, 50, 100 and 25 shows': choices.join(', ') })
  await page.context().close()
}

async function readWithoutScript(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let page = await openPage(browser, side, viewport, theme, false)
  let form = page.locator('form', { has: page.locator('select[name="rows"]') }).first()
  let look = await form.locator('select:visible').evaluate((element) => {
    let { width, height } = element.getBoundingClientRect()
    let choices = [...(element as HTMLSelectElement).options].filter((option) => !option.hidden).map(({ text }) => text)
    return `native select ${width} × ${height}px, ${choices.join(', ')}`
  })
  record(at(viewport, theme), 'Reader settings', side, {
    'without a script': `${look}; ${await form.getAttribute('method')} form; ${await form.locator('button:visible').count()} button`,
  })
  await page.context().close()
}

/** Draws the states below each other and the sides beside each other, with their names. */
async function board(page: Page, caption: string, columns: Partial<Record<Side, [string, Buffer][]>>) {
  let data = await page.evaluate(
    async ({ caption, columns }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(columns.map(({ shots }) => Promise.all(shots.map(([, source]) => load(source)))))
      let [gap, label, head] = [24, 44, 108]
      let [width, height] = [images[0]![0]!.width, images[0]![0]!.height]
      let canvas = document.createElement('canvas')
      canvas.width = gap + columns.length * (width + gap)
      canvas.height = head + images[0]!.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 34px sans-serif'
      context.fillText(caption, gap, 44)
      for (let [column, { title, shots }] of columns.entries()) {
        let left = gap + column * (width + gap)
        context.font = '600 30px sans-serif'
        context.fillText(title, left, 92)
        context.font = '26px sans-serif'
        for (let [row, [state]] of shots.entries()) {
          let top = head + row * (label + height + gap)
          context.fillText(state, left, top + 32)
          context.drawImage(images[column]![row]!, left, top + label)
        }
      }
      return canvas.toDataURL('image/webp', 0.88)
    },
    {
      caption,
      columns: sides.map((side) => ({
        title: titles[side],
        shots: columns[side]!.map(([state, shot]): [string, string] => [
          state,
          `data:image/png;base64,${shot.toString('base64')}`,
        ]),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = places.flatMap(({ viewport, theme }) => [
  ...sides.flatMap((side) => [
    () => compareLooks(browser, side, viewport, theme),
    () => compareSteps(browser, side, viewport, theme),
  ]),
  ...(['before', 'after'] as const).map((side) => () => readWithoutScript(browser, side, viewport, theme)),
])
// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
const sheet = await browser.newPage()
for (let { viewport, theme } of places) {
  let here = at(viewport, theme)
  for (let [name, group] of [
    ['rest', here],
    ['open', `${here} open`],
  ] as const) {
    let file = join(out, 'pairs', `${name}-${viewport.name}-${theme}.webp`)
    writeFileSync(file, await board(sheet, `Pagination, ${here}`, shots[group]!))
  }
}
await browser.close()

const groups = ['At rest', 'Links', 'Pressed', 'Keyboard focus', 'Pointer and touch', 'Keys', 'Reader settings']
const order = places.map(({ viewport, theme }) => at(viewport, theme))
const ordered = Object.fromEntries(
  order.map((here) => [
    here,
    Object.fromEntries(
      groups
        .filter((group) => readings[here]![group])
        .map((group) => [group, Object.fromEntries(sides.map((side) => [side, readings[here]![group]![side]]))]),
    ),
  ]),
)
writeFileSync(
  join(out, 'pagination.json'),
  `${JSON.stringify(
    {
      captured,
      reference: `${values.shadcn}${spec.shadcnPath}`,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: ordered,
    },
    null,
    1,
  )}\n`,
)

/** Each value of a group, with the sizes and themes that read alike on one line. */
function rows(group: string) {
  let joined = new Map<string, string[]>()
  for (let here of order) {
    let row = readings[here]![group]
    if (!row) continue
    for (let property of new Set(sides.flatMap((side) => Object.keys(row[side] ?? {})))) {
      let id = [property, ...sides.map((side) => row[side]?.[property] ?? '-')].join(' | ')
      joined.set(id, [...(joined.get(id) ?? []), here])
    }
  }
  return [...joined].map(([id, ats]) => `| ${ats.length === order.length ? 'all' : ats.join(', ')} | ${id} |`)
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Pagination's rows per page and phone links beside shadcn's Nova, before and after #1545",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${spec.shadcnPath}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}. Each row says what shows once a step is done: whether the list is open, the value the control shows, and what has focus or, in the open list, the active option.`,
    ...groups.flatMap((group) => [
      '',
      `## ${group}`,
      '',
      '| Size and theme | Property | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- | --- |',
      ...rows(group),
    ]),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
