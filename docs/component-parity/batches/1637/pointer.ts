// Compares the pointer over Questionnaire's choices on shadcn's page, in Nova,
// and on two RemixCN builds, the one before #1637 and the one after it, in
// headless Chromium: the cursor each pixel of a choice asks for, a disabled
// choice, an app's own cursor, forced colors, and what clicks, taps and keys
// pick. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1637/pointer.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes pointer.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { installHelpers, locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { settle, showTheme } from '../../style-capture.ts'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
const windows = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } }
type Window = keyof typeof windows
const named = (window: Window) => `${windows[window].width}×${windows[window].height}`

const spec = specs.find(({ name }) => name === 'questionnaire')!
const lead = 'lead'
const multiple = 'multiple-selection'
const examples = spec.examples
const locateOn = (side: Side, id: string) =>
  examples.find((example) => example.id === id)?.[side === 'shadcn' ? 'shadcn' : 'remixcn']

const tables: Record<string, Record<string, Row>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const note = (group: string, name: string, side: Side, value: string) =>
  (((tables[group] ??= {})[name] ??= {})[side] = value)

async function openPage(browser: Browser, side: Side, window: Window) {
  let context = await browser.newContext({
    viewport: windows[window],
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: window === 'phone',
    reducedMotion: 'reduce',
  })
  context.setDefaultTimeout(90_000)
  let page = await context.newPage()
  await page.addInitScript(installHelpers)
  // Counts change events before the page's own scripts can stop or move them.
  await page.addInitScript(() => {
    globalThis.addEventListener(
      'change',
      () => {
        let root = document.documentElement
        root.setAttribute('data-changes', String(Number(root.getAttribute('data-changes') ?? 0) + 1))
      },
      true,
    )
  })
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 90_000 })
  // A slow network gets two more tries.
  let response = await visit().catch(visit).catch(visit)
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  // A preview of RemixCN's is inert until its example runs in the browser, and so are the questions after the first.
  await page.waitForFunction(
    (preview) => {
      let previews = [...document.querySelectorAll(preview)]
      return (
        previews.length > 0 && !previews.some((item) => item.matches('[inert]') || item.querySelector('[inert] form'))
      )
    },
    side === 'shadcn' ? '.preview' : '[data-docs-preview]',
    { timeout: 90_000 },
  )
  await page.evaluate(() => document.fonts.ready)
  // shadcn's examples answer once React holds their controls.
  if (side === 'shadcn')
    await page.waitForFunction(
      () => {
        let inputs = [...document.querySelectorAll('[data-slot="questionnaire-choice"] input')]
        return (
          inputs.length > 0 && inputs.every((input) => Object.keys(input).some((key) => key.startsWith('__reactFiber')))
        )
      },
      undefined,
      { timeout: 90_000 },
    )
  return page
}

/** One example's frame, or nothing where the page lacks it. */
async function show(page: Page, side: Side, id: string): Promise<Locator | undefined> {
  let locate = locateOn(side, id)
  if (!locate) return undefined
  if ((await locatePreview(page, locate, `data-frame-${id}`, spec.root!)) !== 'found') return undefined
  return page.locator(`[data-frame-${id}]`)
}

const row = '[data-slot="questionnaire-choice"]'
const choices = (frame: Locator) => frame.locator(row).filter({ visible: true })
const control = (choice: Locator) => choice.locator('input:is([type="radio"], [type="checkbox"])')
/** What a reader sees as the control: shadcn's drawn box, or RemixCN's own input. */
const drawn = (choice: Locator, side: Side) =>
  side === 'shadcn' ? choice.locator('[data-slot="questionnaire-choice-indicator"]') : control(choice)
const center = (choice: Locator) =>
  choice.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))

/** Runs in the page: asks every second pixel of an example's choices which cursor it shows, inside their rounded corners. */
function readCursors(frame: Element, row: string) {
  let seen: Record<'enabled' | 'disabled', Record<string, number>> = { enabled: {}, disabled: {} }
  let choices = [...frame.querySelectorAll(row)].filter((choice) => choice.checkVisibility())
  for (let choice of choices) {
    choice.scrollIntoView({ block: 'center', behavior: 'instant' })
    let counts = seen[choice.querySelector('input')!.matches(':disabled') ? 'disabled' : 'enabled']
    let cursors = new Map<Element, string>()
    let { left, top, right, bottom } = choice.getBoundingClientRect()
    for (let y = top + 1; y < bottom; y += 2)
      for (let x = left + 1; x < right; x += 2) {
        let hit = document.elementFromPoint(x, y)
        if (!hit || !choice.contains(hit)) continue
        let cursor = cursors.get(hit) ?? getComputedStyle(hit).cursor
        cursors.set(hit, cursor)
        counts[cursor] = (counts[cursor] ?? 0) + 1
      }
  }
  return { ...seen, choices: choices.length }
}

function tell(seen: Record<string, number>) {
  let total = Object.values(seen).reduce((sum, count) => sum + count, 0)
  return Object.entries(seen)
    .sort(([, one], [, other]) => other - one)
    .map(([cursor, count]) =>
      count === total ? `${cursor} everywhere` : `${cursor} ${((count / total) * 100).toFixed(1)}%`,
    )
    .join(', ')
}

/** The cursor over the middle of the drawn control, and over the middle of the choice. */
async function readPoints(choice: Locator, side: Side) {
  await center(choice)
  let at = async (target: Locator) =>
    target.evaluate((element) => {
      let { left, top, width, height } = element.getBoundingClientRect()
      return getComputedStyle(document.elementFromPoint(left + width / 2, top + height / 2)!).cursor
    })
  return `${await at(drawn(choice, side))}, ${await at(choice)}`
}

async function readWindow(page: Page, side: Side, window: Window) {
  for (let theme of themes) {
    await showTheme(page, theme)
    for (let { id, title } of examples) {
      let frame = await show(page, side, id)
      if (!frame) continue
      let { enabled, disabled, choices } = await frame.evaluate(readCursors, row)
      if (!choices) continue
      note(`Enabled choices, every second pixel, ${named(window)}, ${theme}`, title, side, tell(enabled))
      if (Object.keys(disabled).length) note('Disabled choice', `${named(window)}, ${theme}`, side, tell(disabled))
    }
  }
  for (let [state, media] of Object.entries({
    'Forced colors': { colorScheme: 'light', forcedColors: 'active' },
    'Without reduced motion': { colorScheme: 'light', forcedColors: 'none', reducedMotion: 'no-preference' },
  } as const)) {
    await page.emulateMedia(media)
    for (let [id, name] of [
      [lead, 'radio'],
      [multiple, 'checkbox'],
    ] as const)
      note(
        'Over the control, then the middle of the choice',
        `${state}, ${name}, ${named(window)}`,
        side,
        await readPoints(choices((await show(page, side, id))!).first(), side),
      )
  }
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' })
}

/** Gives the choices another cursor, as an app would, and reads whether their controls take it. */
async function readOverride(page: Page, side: Side, window: Window) {
  await page.addStyleTag({ content: `[data-slot="questionnaire-choice"] { cursor: help }` })
  for (let [id, name] of [
    [lead, 'radio'],
    [multiple, 'checkbox'],
  ] as const)
    note(
      'Over the control, then the middle of the choice',
      `An app's cursor: help on the choice, ${name}, ${named(window)}`,
      side,
      await readPoints(choices((await show(page, side, id))!).first(), side),
    )
}

/** Counts the change events each press makes, and reads what is picked after it. */
async function readPresses(page: Page, side: Side, window: Window) {
  let verb = window === 'phone' ? 'tap' : 'click'
  for (let [id, name] of [
    [lead, 'radio'],
    [multiple, 'checkbox'],
  ] as const) {
    let frame = (await show(page, side, id))!
    let state = async (act: () => Promise<unknown>) => {
      await page.evaluate(() => document.documentElement.setAttribute('data-changes', '0'))
      await act()
      await page.waitForTimeout(150)
      return frame.evaluate((element, row) => {
        let picked = [...element.querySelectorAll(row)]
          .filter((choice) => choice.getClientRects().length)
          .flatMap((choice, index) => (choice.querySelector('input')!.checked ? [index + 1] : []))
        let changes = Number(document.documentElement.getAttribute('data-changes'))
        return `${changes} ${changes === 1 ? 'change' : 'changes'}, picked ${picked.join(' and ') || 'none'}`
      }, row)
    }
    let press = async (target: Locator) => {
      await center(target)
      let box = (await target.boundingBox())!
      let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
      await (verb === 'tap' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    }
    let second = choices(frame).nth(1)
    let write = (action: string, value: string) =>
      note(`Presses and keys, ${named(window)}`, `${name}: ${action}`, side, value)
    let fill = () => second.evaluate((element) => getComputedStyle(element).backgroundColor)
    await page.mouse.move(0, 0)
    await settle(page)
    let rest = await fill()
    write(`a ${verb} on the second control`, await state(() => press(drawn(second, side))))
    write(`the same ${verb} again`, await state(() => press(drawn(second, side))))
    if (name === 'checkbox') {
      await settle(page)
      let left = await fill()
      write(`fill of the unpicked choice after both`, left === rest ? 'as at rest' : `${left}, at rest ${rest}`)
    }
    write(`a ${verb} on the third choice's text`, await state(() => press(choices(frame).nth(2))))
    write(`the same ${verb} again on the text`, await state(() => press(choices(frame).nth(2))))
    if (name === 'radio') {
      write('Up from the third', await state(() => page.keyboard.press('ArrowUp')))
      write('Down from the second', await state(() => page.keyboard.press('ArrowDown')))
    } else {
      write('Space on the first', await state(() => control(choices(frame).first()).press('Space')))
      write('Space again', await state(() => control(choices(frame).first()).press('Space')))
    }
  }
  let disabled = await show(page, side, 'disabled')
  if (disabled) {
    let last = choices(disabled).last()
    await center(last)
    let box = (await control(last).boundingBox())!
    let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    await (verb === 'tap' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    note(
      `Presses and keys, ${named(window)}`,
      `disabled radio: a ${verb} on it`,
      side,
      (await control(last).isChecked()) ? 'picked' : 'nothing',
    )
  }
}

/**
 * Moves the real mouse to a place and draws the cursor the page asks for
 * there, since a headless screenshot holds none. The drawing takes no pointer.
 */
async function pointAt(page: Page, target: Locator) {
  let box = (await target.boundingBox())!
  let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.waitForTimeout(250)
  return page.evaluate(
    ([x, y]) => {
      document.querySelector('[data-drawn-cursor]')?.remove()
      let { cursor } = getComputedStyle(document.elementFromPoint(x!, y!)!)
      // Each drawing's tip sits on the pointer's own place.
      let drawings: Record<string, { tip: [number, number]; path: string }> = {
        default: { tip: [2, 1], path: 'M2 1v18l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z' },
        pointer: {
          tip: [8, 1],
          path: 'M6.2 2.6a1.8 1.8 0 0 1 3.6 0v6.6l.4-.1a1.7 1.7 0 0 1 2.6.9 1.7 1.7 0 0 1 2.7.8 1.7 1.7 0 0 1 2.7 1.4v4.3c0 3.4-2.3 5.7-5.6 5.7h-1.5c-2 0-3.5-.8-4.6-2.5L2.6 14.4a1.6 1.6 0 0 1 2.5-2l1.1 1.2z',
        },
      }
      let drawing = drawings[cursor]
      if (!drawing) throw new Error(`No drawing of ${cursor}`)
      let svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('data-drawn-cursor', cursor)
      svg.setAttribute('viewBox', '0 0 24 24')
      svg.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;width:24px;height:24px;left:${x! - drawing.tip[0]}px;top:${y! - drawing.tip[1]}px;overflow:visible`
      let path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', drawing.path)
      path.setAttribute('style', 'fill:#fff;stroke:#111;stroke-width:1.5;stroke-linejoin:round')
      svg.append(path)
      document.body.append(svg)
    },
    [x, y],
  )
}

async function shoot(page: Page, side: Side, window: Window) {
  for (let theme of themes) {
    await showTheme(page, theme)
    for (let [id, name] of [
      [lead, 'radio'],
      [multiple, 'checkbox'],
    ] as const) {
      let frame = (await show(page, side, id))!
      let form = frame.locator(spec.root!).first()
      let choice = choices(frame).nth(1)
      for (let [state, target] of [
        [name, drawn(choice, side)],
        [`${name}-text`, choice],
      ] as const) {
        await center(choice)
        await pointAt(page, target)
        ;(shots[`${state}-${window}-${theme}`] ??= {})[side] = await form.screenshot()
      }
    }
    await page.evaluate(() => document.querySelector('[data-drawn-cursor]')?.remove())
  }
}

/** Draws pictures beside each other at one scale, each under its title. */
async function draw(page: Page, columns: { title: string; source: Buffer }[], caption: string) {
  let data = await page.evaluate(
    async ({ columns, caption }) => {
      let images = await Promise.all(
        columns.map(async ({ source }) => {
          let image = new Image()
          image.src = source
          await image.decode()
          return image
        }),
      )
      let gap = 24
      let canvas = document.createElement('canvas')
      canvas.width = gap + images.reduce((total, { width }) => total + width + gap, 0)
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
        context.fillText(columns[index]!.title, left, 68)
        context.drawImage(image, left, 84)
        left += image.width + gap
      }
      return canvas.toDataURL('image/webp', 0.85)
    },
    {
      columns: columns.map(({ title, source }) => ({
        title,
        source: `data:image/png;base64,${source.toString('base64')}`,
      })),
      caption,
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}

const browser = await chromium.launch()
const started = Date.now()
const progress = (text: string) => console.log(`${Math.round((Date.now() - started) / 1000)}s ${text}`)
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await Promise.all(
  sides.map(async (side) => {
    for (let window of ['desktop', 'phone'] as const) {
      let page = await openPage(browser, side, window)
      progress(`${side} ${window}: open`)
      await shoot(page, side, window)
      progress(`${side} ${window}: pictures`)
      await readWindow(page, side, window)
      progress(`${side} ${window}: cursors`)
      await readPresses(page, side, window)
      await readOverride(page, side, window)
      await page.context().close()
    }
  }),
)
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots))
  writeFileSync(
    join(out, 'pairs', `${name}.webp`),
    await draw(
      board,
      sides.map((side) => ({ title: titles[side], source: row[side]! })),
      `The cursor over a choice's ${name.replace('-text', "'s text").replaceAll('-', ', ')}`,
    ),
  )
await browser.close()

const groups = Object.fromEntries(
  Object.entries(tables).sort(([one], [other]) => one.localeCompare(other, 'en', { numeric: true })),
)
const reference = `${values.shadcn}${spec.shadcnPath}`
writeFileSync(
  join(out, 'pointer.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      readings: groups,
    },
    null,
    1,
  )}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# The pointer over Questionnaire's choices beside shadcn's Nova, before and after #1637",
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    "`pointer` is the hand and `default` the arrow. A `-` means the page doesn't have the example.",
    '',
    ...Object.entries(groups).flatMap(([title, record]) => [
      `## ${title}`,
      '',
      '| What | shadcn Nova | Before | After |',
      '| --- | --- | --- | --- |',
      ...Object.entries(record).map(
        ([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? '-').join(' | ')} |`,
      ),
      '',
    ]),
  ]
    .join('\n')
    .replace(/\n+$/, '\n'),
)
console.log(`Wrote ${out}`)
