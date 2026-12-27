// Compares the fill of Questionnaire's choices on shadcn's page, in Nova, and
// on two RemixCN builds, the one before #1658, or before the change --issue
// names, and the one after it, in headless Chromium and in light and dark: after taps on a radio's and a
// checkbox's text and control at 390×844 with touch, and under the mouse at
// 1280×800. It also reads picked, invalid, disabled and focused choices.
// Motion stays on: Chromium then hovers a tapped choice again, as a phone does.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1658/taps.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--issue <number>]
// It writes taps.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { installHelpers, locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { showTheme } from '../../style-capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    /** The issue whose change lies between the two builds. */
    issue: { type: 'string', default: '1658' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row<Value> = Partial<Record<Side, Value>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const windows = { phone: { width: 390, height: 844 }, desktop: { width: 1280, height: 800 } }
type Window = keyof typeof windows
const named = (window: Window) => `${windows[window].width}×${windows[window].height}`

interface Look {
  fill: string
  border: string
  /** The focus ring, an outline on RemixCN and a shadow on shadcn. */
  ring: string
  opacity: string
  picked: boolean
}

interface Reading {
  /** The choice as the state leaves it. */
  look: Look
  /** The same choice once the pointer left it. */
  away: Look
  /** The cursors over the choice's text and its control, where a mouse is on it. */
  cursors?: string
}

const spec = specs.find(({ name }) => name === 'questionnaire')!
const readings: Record<string, Record<string, Partial<Record<Theme, Row<Reading>>>>> = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const hovers: Record<string, Row<boolean>> = {}

async function openPage(browser: Browser, side: Side, window: Window) {
  let context = await browser.newContext({
    viewport: windows[window],
    deviceScaleFactor: 2,
    colorScheme: 'light',
    hasTouch: window === 'phone',
    reducedMotion: 'no-preference',
  })
  context.setDefaultTimeout(90_000)
  let page = await context.newPage()
  await page.addInitScript(installHelpers)
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let visit = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 90_000 })
  // A slow or dropped network gets three more tries.
  let retry = () => page.waitForTimeout(4000).then(visit)
  let response = await visit().catch(retry).catch(retry).catch(retry)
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
  let locate = spec.examples.find((example) => example.id === id)?.[side === 'shadcn' ? 'shadcn' : 'remixcn']
  if (!locate) return undefined
  if ((await locatePreview(page, locate, `data-frame-${id}`, spec.root!)) !== 'found') return undefined
  return page.locator(`[data-frame-${id}]`)
}

const choices = (frame: Locator) => frame.locator('[data-slot="questionnaire-choice"]').filter({ visible: true })
const control = (choice: Locator) => choice.locator('input:is([type="radio"], [type="checkbox"])')
/** What a reader sees as the control: shadcn's drawn box, or RemixCN's own input. */
const drawn = (choice: Locator, side: Side) =>
  side === 'shadcn' ? choice.locator('[data-slot="questionnaire-choice-indicator"]') : control(choice)
const center = (choice: Locator) =>
  choice.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))

/** Long enough for a color's transition, and for Chromium to hover a tapped choice again. */
const rest = (page: Page) => page.waitForTimeout(700)

const look = (choice: Locator): Promise<Look> =>
  choice.evaluate((element) => {
    let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    let paint = (color: string) => {
      canvas.clearRect(0, 0, 1, 1)
      canvas.fillStyle = color
      canvas.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data
      if (!alpha) return 'none'
      return alpha === 255
        ? `rgb(${red}, ${green}, ${blue})`
        : `rgba(${red}, ${green}, ${blue}, ${(alpha / 255).toFixed(2)})`
    }
    let style = getComputedStyle(element)
    let shadow = style.boxShadow
      .match(/^(.*\)) 0px 0px 0px 3px/)?.[1]
      ?.replace(/^.*(?=(?:oklab|oklch|rgba?|color)\()/, '')
    return {
      fill: paint(style.backgroundColor),
      border: paint(style.borderTopColor),
      ring:
        style.outlineStyle !== 'none' && style.outlineWidth !== '0px'
          ? `${style.outlineWidth} ${paint(style.outlineColor)}`
          : shadow
            ? `3px ${paint(shadow)}`
            : 'none',
      opacity: style.opacity,
      picked: element.querySelector('input')!.checked,
    }
  })

async function middle(target: Locator) {
  let box = (await target.boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2] as const
}

/** Presses the middle of a choice's text or of its control, with a finger or the mouse. */
async function press(page: Page, window: Window, side: Side, choice: Locator, part: Part) {
  await center(choice)
  let [x, y] = await middle(part === 'text' ? choice : drawn(choice, side))
  await (window === 'phone' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
  await rest(page)
  // An error that goes with the answer moves the choices, so the mouse follows its own.
  if (window === 'desktop') await pointAt(page, side, choice, part)
}

async function pointAt(page: Page, side: Side, choice: Locator, part: Part) {
  await center(choice)
  await page.mouse.move(...(await middle(part === 'text' ? choice : drawn(choice, side))))
  await rest(page)
}

const cursorsOver = async (side: Side, choice: Locator) => {
  let at = (target: Locator) =>
    target.evaluate((element) => {
      let { left, top, width, height } = element.getBoundingClientRect()
      return getComputedStyle(document.elementFromPoint(left + width / 2, top + height / 2)!).cursor
    })
  return `${await at(choice)}, ${await at(drawn(choice, side))}`
}

type Part = 'text' | 'control'
const kinds = [
  ['radio', 'lead'],
  ['checkbox', 'multiple-selection'],
] as const

async function measure(page: Page, side: Side, window: Window, theme: Theme) {
  await showTheme(page, theme)
  ;(hovers[named(window)] ??= {})[side] = await page.evaluate(() => matchMedia('(hover: hover)').matches)
  let verb = window === 'phone' ? 'tap' : 'click'

  /** Reads a choice as it is, pictures it where a picture names the state, then reads it without the pointer. */
  let read = async (
    state: string,
    choice: Locator,
    { picture, cursors }: { picture?: string; cursors?: boolean } = {},
  ) => {
    let reading: Reading = { look: await look(choice), away: await look(choice) }
    if (cursors) reading.cursors = await cursorsOver(side, choice)
    if (picture) {
      let form = choice.locator('xpath=ancestor::form[1]')
      ;(shots[`${picture}-${window}-${theme}`] ??= {})[side] = await form.screenshot({ animations: 'allow' })
    }
    await page.mouse.move(0, 0)
    await rest(page)
    reading.away = await look(choice)
    ;(((readings[named(window)] ??= {})[state] ??= {})[theme] ??= {})[side] = reading
  }

  /** Next, or the example's own submit, refuses the missing answer. */
  let refuse = async (frame: Locator, kind: string, choice: Locator) => {
    await frame
      .locator('button')
      .filter({ visible: true, hasText: /Next|Share|Submit/ })
      .first()
      .press('Enter')
    await rest(page)
    await read(`${kind}, invalid`, choice, { picture: `${kind}-invalid` })
    await pointAt(page, side, choice, 'text')
    await read(`${kind}, invalid, the pointer on its text`, choice)
  }

  for (let [kind, id] of kinds) {
    let frame = (await show(page, side, id))!
    let [first, second, third] = [0, 1, 2].map((index) => choices(frame).nth(index)) as [Locator, Locator, Locator]
    await page.mouse.move(0, 0)
    await center(second)
    await rest(page)
    await read(`${kind}, unpicked, at rest`, second)
    for (let part of ['text', 'control'] as const) {
      await pointAt(page, side, second, part)
      await read(`${kind}, unpicked, the pointer on its ${part}`, second, {
        picture: part === 'text' ? `${kind}-pointer` : undefined,
        cursors: true,
      })
    }

    if (kind === 'radio') await refuse(frame, kind, second)

    await press(page, window, side, second, 'text')
    await read(`${kind}, picked by a ${verb} on its text`, second, { picture: `${kind}-picked` })
    if (kind === 'checkbox') {
      await press(page, window, side, second, 'text')
      await read(`${kind}, cleared by a second ${verb} on its text`, second, { picture: `${kind}-cleared` })
    }
    await press(page, window, side, third, 'control')
    await read(`${kind}, picked by a ${verb} on its control`, third)
    if (kind === 'checkbox') {
      await press(page, window, side, third, 'control')
      await read(`${kind}, cleared by a second ${verb} on its control`, third)
    } else await read(`${kind}, unpicked again by a ${verb} on another`, second)

    // The keyboard: up to the second radio, which picks it, or Tab to a checkbox and Space.
    if (kind === 'radio') await control(third).press('ArrowUp')
    else {
      await control(first).focus()
      await page.keyboard.press('Tab')
      await rest(page)
      await read(`${kind}, unpicked, focused by the keyboard`, second)
      await page.keyboard.press('Space')
    }
    await rest(page)
    await read(`${kind}, picked and focused by the keyboard`, second, { picture: `${kind}-focus` })
    if (kind === 'radio') continue
    // Emptied again, so the submit has something to refuse.
    await page.keyboard.press('Space')
    await refuse(frame, kind, second)
  }

  let disabled = await show(page, side, 'disabled')
  if (!disabled) return
  let last = choices(disabled).last()
  await center(last)
  await rest(page)
  await read('radio, disabled', last)
  await press(page, window, side, last, 'text')
  await read(`radio, disabled, after a ${verb}`, last)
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
      return canvas.toDataURL('image/webp', 0.9)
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
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await Promise.all(
  sides.flatMap((side) =>
    (['phone', 'desktop'] as const).flatMap((window) =>
      themes.map(async (theme) => {
        // Each theme starts on a page nobody answered yet.
        let page = await openPage(browser, side, window)
        await measure(page, side, window, theme)
        await page.context().close()
        console.log(`${Math.round((Date.now() - started) / 1000)}s ${side} ${window} ${theme}`)
      }),
    ),
  ),
)
const captions: Record<string, string> = {
  pointer: 'the pointer left on the second choice, unpicked',
  picked: 'the second choice after one press on its text',
  cleared: 'the second choice after two presses on its text',
  invalid: 'after a refused Next or submit',
  focus: 'the second choice picked from the keyboard',
}
const board = await browser.newPage()
for (let [name, row] of Object.entries(shots)) {
  let [kind, state, window, theme] = name.split('-') as [string, string, Window, Theme]
  writeFileSync(
    join(out, 'pairs', `${name}.webp`),
    await draw(
      board,
      sides.map((side) => ({ title: titles[side], source: row[side]! })),
      `${kind}, ${named(window)}, ${theme}: ${captions[state]}`,
    ),
  )
}
await browser.close()

/** What a pointer left on the choice changes: nothing, or the look it gives, beside the one without it. */
function tell(reading: Reading | undefined) {
  if (!reading) return '-'
  let { look, away, cursors } = reading
  let changed = (['fill', 'border', 'ring', 'opacity'] as const).filter((key) => look[key] !== away[key])
  let state = [
    away.picked ? 'picked' : 'unpicked',
    `fill ${away.fill}`,
    `border ${away.border}`,
    ...(away.ring === 'none' ? [] : [`ring ${away.ring}`]),
    ...(away.opacity === '1' ? [] : [`opacity ${away.opacity}`]),
  ].join(', ')
  let kept = changed.length ? `**keeps ${changed.map((key) => `${key} ${look[key]}`).join(', ')}**` : 'keeps nothing'
  return `${kept}; ${state}${cursors ? `; cursors ${cursors}` : ''}`
}

const reference = `${values.shadcn}${spec.shadcnPath}`
writeFileSync(
  join(out, 'taps.json'),
  `${JSON.stringify(
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      canHover: hovers,
      readings,
    },
    null,
    1,
  )}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    `# Questionnaire's choices after a tap beside shadcn's Nova, before and after #${values.issue}`,
    '',
    `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'Each cell says what the choice keeps of the pointer that is on it, or that a tap left on it, against the same choice once the pointer left. Its look without the pointer follows. `cursors` are the ones over the text and over the control. A `-` means the page has no such choice.',
    '',
    ...(['phone', 'desktop'] as const).flatMap((window) =>
      themes.flatMap((theme) => [
        `## ${named(window)}, ${window === 'phone' ? 'touch' : 'mouse and keyboard'}, ${theme}`,
        '',
        '| State | shadcn Nova | Before | After |',
        '| --- | --- | --- | --- |',
        ...Object.entries(readings[named(window)]!).map(
          ([state, row]) => `| ${state} | ${sides.map((side) => tell(row[theme]?.[side])).join(' | ')} |`,
        ),
        '',
      ]),
    ),
  ]
    .join('\n')
    .replace(/\n+$/, '\n'),
)
console.log(`Wrote ${out}`)
