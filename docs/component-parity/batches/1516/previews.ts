// Compares the Questionnaire and Chart previews on shadcn's docs, which show
// Nova, with two RemixCN builds, the one before #1516 and the one after it, in
// headless Chromium. It reads where each example sits in its frame, the parts'
// sizes, borders and colors, and Chart's numbered steps, presses each button
// just inside its edges, answers by keyboard and by pointer or touch, submits
// and resets, inspects the chart, and pictures the same states side by side.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1516/previews.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes previews.json, summary.md and pairs/ into questionnaire/1516/ and
// chart/1516/ in the folder --out names, such as docs/component-parity/evidence.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'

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
const components = ['questionnaire', 'chart'] as const
type Component = (typeof components)[number]
const out = (component: Component) => join(resolve(values.out!), component, '1516')
for (let component of components) mkdirSync(join(out(component), 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))

const questionnaires = [
  ['Demo', undefined, 'QuestionnaireDemo'],
  ['Multiple', 'multiple-selection', 'QuestionnaireMultiple'],
  ['Freeform', 'freeform-answer', 'QuestionnaireFreeform'],
  ['Skip', 'explicit-skip', 'QuestionnaireSkipExample'],
  ['Shortcuts', 'shortcuts', 'QuestionnaireShortcuts'],
  ['Validation', 'custom-validation', 'QuestionnaireValidation'],
  ['Controlled', 'controlled', 'QuestionnaireControlled'],
  ['Resume', 'resume', 'QuestionnaireResume'],
  ['Conditional', 'conditional-items', 'QuestionnaireConditional'],
  ['Navigation state', 'navigation-state', 'QuestionnaireNavigationState'],
  ['Custom progress', 'custom-progress', 'QuestionnaireCustomProgress'],
  ['Animated', 'animated-items', 'QuestionnaireAnimated'],
  ['Card', 'card', 'QuestionnaireCard'],
  ['Dialog', 'dialog', 'QuestionnaireDialog'],
] as const
const chartSteps = [
  ['First chart', 'your-first-chart', 'ChartStepBars'],
  ['Add a grid', 'add-a-grid', 'ChartStepGrid'],
  ['Add an axis', 'add-an-axis', 'ChartStepAxis'],
  ['Add tooltip', 'add-tooltip', 'ChartStepTooltip'],
  ['Add legend', 'add-legend', 'ChartStepLegend'],
] as const

type Kind = 'placement' | 'looks' | 'actions'
const records: Record<Component, Record<Kind, Record<string, Row>>> = {
  questionnaire: { placement: {}, looks: {}, actions: {} },
  chart: { placement: {}, looks: {}, actions: {} },
}
const shots: Record<string, Partial<Record<Side, Buffer>> & { component: Component }> = {}
const builds = new Set<string>()

/** Runs in the page: the named parts' layout sizes, borders, colors as sRGB and text. */
function readLooks({ parts, scope }: { parts: Record<string, string>; scope: string }) {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  // Reading over black and white gives a translucent color's own bytes, which the canvas rounds away.
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let shadow = (value: string) =>
    value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => colors.test(layer) && layer.replace(colors, '').trim() !== '0px 0px 0px 0px')
      .map((layer) => `${rgb(layer.match(colors)![0])} ${layer.replace(colors, '').trim()}`)
      .join(' and ') || 'none'
  let root = document.querySelector(scope)!
  return Object.fromEntries(
    Object.entries(parts).map(([name, selector]) => {
      let all = selector === ':scope' ? [root as HTMLElement] : root.querySelectorAll<HTMLElement>(selector)
      let found = [...all].find((each) => each.getClientRects().length > 0)
      if (!found) return [name, null]
      let box = found.getBoundingClientRect()
      let style = getComputedStyle(found)
      let round = (value: number) => Math.round(value * 10) / 10
      let edge = (['Top', 'Right', 'Bottom', 'Left'] as const).map((side) =>
        style[`border${side}Width`] === '0px'
          ? 'none'
          : `${style[`border${side}Width`]} ${rgb(style[`border${side}Color`])}`,
      )
      return [
        name,
        {
          size: `${round(box.width)} × ${round(box.height)}`,
          height: `${round(box.height)}px`,
          padding: style.padding,
          margin: `${style.marginTop} above`,
          gap: style.gap,
          border: new Set(edge).size === 1 ? edge[0]! : edge.join(' | '),
          radius: style.borderTopLeftRadius,
          fill: rgb(style.backgroundColor),
          color: rgb(style.color),
          text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`,
          shadow: shadow(style.boxShadow),
          cursor: style.cursor,
        },
      ]
    }),
  )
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

// shadcn's scripts are large and never change under one URL, so all pages, and later runs, share one download of each.
const assetFolder = join(tmpdir(), 'remixcn-parity-assets')
mkdirSync(assetFolder, { recursive: true })
const assets = new Map<string, Promise<{ body: Buffer; contentType: string }>>()
async function download(url: string) {
  let file = join(assetFolder, createHash('sha256').update(url).digest('hex'))
  if (existsSync(`${file}.type`)) return { body: readFileSync(file), contentType: readFileSync(`${file}.type`, 'utf8') }
  for (let attempt = 1; ; attempt++) {
    try {
      let response = await fetch(url, { signal: AbortSignal.timeout(40_000) })
      if (!response.ok) throw new Error(`${response.status} ${url}`)
      let body = Buffer.from(await response.arrayBuffer())
      let contentType = response.headers.get('content-type') ?? 'application/octet-stream'
      writeFileSync(file, body)
      writeFileSync(`${file}.type`, contentType)
      return { body, contentType }
    } catch (error) {
      if (attempt === 3) throw error
    }
  }
}
async function shareAssets(context: BrowserContext) {
  await context.route('**/_next/static/**', async (route) => {
    let url = route.request().url()
    if (!assets.has(url)) assets.set(url, download(url))
    // A page that closed no longer waits for its files.
    await assets.get(url)!.then(
      ({ body, contentType }) =>
        route.fulfill({ body, contentType, headers: { 'access-control-allow-origin': '*' } }).catch(() => {}),
      (error: Error) => {
        console.warn(`Missing: ${error.message}`)
        return route.abort().catch(() => {})
      },
    )
  })
}

async function openPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, name: Component) {
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  if (side === 'shadcn') await shareAssets(context)
  let page = await context.newPage()
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'domcontentloaded', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  // React marks an element it hydrated with a property of its own.
  if (side === 'shadcn') {
    await page.waitForFunction(
      () => {
        let controls = [...document.querySelectorAll('.preview button')]
        return (
          controls.length > 0 &&
          controls.every((each) => Object.keys(each).some((name) => name.startsWith('__reactProps')))
        )
      },
      undefined,
      { timeout: 100_000 },
    )
    await page.waitForTimeout(2000)
  } else await page.waitForFunction(() => !document.querySelector('[data-docs-preview] > [data-docs-canvas][inert]'))

  let at = key(viewport, theme)
  let note = (record: Kind, what: string, value: string) => {
    ;(records[name][record][`${what}, ${at}`] ??= {})[side] = value
  }
  let show = async (heading: string | undefined, remixcn: string) => {
    await page.evaluate(() =>
      document.querySelectorAll('[data-measured]').forEach((each) => each.removeAttribute('data-measured')),
    )
    let locate =
      side === 'shadcn'
        ? { selector: '.preview', heading, namedSections: true }
        : { selector: `[data-docs-example="${remixcn}"] [data-docs-preview]` }
    let found = await locatePreview(page, locate, 'data-measured', '*')
    if (found !== 'found') throw new Error(`${side} shows no ${remixcn}`)
    let preview = page.locator('[data-measured]')
    await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
    return preview
  }
  let looks = async (
    example: string,
    parts: Record<string, string>,
    properties: string[],
    scope = '[data-measured]',
  ) => {
    for (let [part, look] of Object.entries(await page.evaluate(readLooks, { parts, scope })))
      for (let property of properties)
        note(
          'looks',
          `${example}, ${part}: ${property}`,
          (look as Record<string, string> | null)?.[property] ?? 'missing',
        )
  }
  let keep = (what: string, picture: Buffer) => {
    ;(shots[`${what} ${at}`] ??= { component: name })[side] = picture
  }
  let shoot = async (what: string, target: Locator) => {
    await settle(page)
    keep(what, await target.screenshot({ animations: 'disabled' }))
  }
  let press = (point: { x: number; y: number }) =>
    viewport.touch ? page.touchscreen.tap(point.x, point.y) : page.mouse.click(point.x, point.y)
  return { context, page, note, show, looks, keep, shoot, press }
}

/** Runs in the page: the focused part, by its role, name or value, as a reader would call it. */
const focused = () => {
  let element = document.activeElement as HTMLElement | null
  if (!element || element === document.body) return 'the page'
  if (element.matches('fieldset')) return 'the question'
  if (element.matches('button')) return `the ${element.textContent!.trim()} button`
  if (element.matches('input:not([type="radio"], [type="checkbox"])')) return 'the text answer'
  if (element.matches('input')) return `the ${(element as HTMLInputElement).value} answer`
  return element.tagName.toLowerCase()
}

/** The box a button takes presses in, from the points around it that hit it, a quarter pixel apart. */
const hitBox = (button: Locator) =>
  button.evaluate((element) => {
    let box = element.getBoundingClientRect()
    let hits = (length: number, at: (offset: number) => Element | null) => {
      let count = 0
      for (let offset = -8; offset < length + 8; offset += 0.25) if (element.contains(at(offset))) count++
      return Math.floor(count / 4)
    }
    return {
      columns: hits(box.width, (offset) => document.elementFromPoint(box.left + offset, box.top + box.height / 2)),
      rows: hits(box.height, (offset) => document.elementFromPoint(box.left + box.width / 2, box.top + offset)),
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
    }
  })

async function readQuestionnaire(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let { context, page, note, show, looks, shoot, press } = await openPage(
    browser,
    side,
    viewport,
    theme,
    'questionnaire',
  )
  try {
    for (let [name, heading, remixcn] of questionnaires) {
      let preview = await show(heading, remixcn)
      let place = await preview.evaluate((element) => {
        let inner = element.querySelector('[data-docs-canvas]') ?? element
        let root = inner.firstElementChild!.getBoundingClientRect()
        let frame = element.getBoundingClientRect()
        // A closed dialog keeps its questions in RemixCN's page.
        let row = element.querySelector('[data-slot="questionnaire-actions"]')
        let actions = row?.getClientRects().length ? row.getBoundingClientRect() : undefined
        let round = (value: number) => `${Math.round(value * 10) / 10}px`
        return {
          frame: `${round(frame.width)} × ${round(frame.height)}`,
          'example, width': round(root.width),
          'example, height': round(root.height),
          'room above': round(root.top - frame.top),
          'room below': round(frame.bottom - root.bottom),
          ...(actions ? { 'row of buttons, from the top': round(actions.top - frame.top) } : {}),
        }
      })
      for (let [what, value] of Object.entries(place)) note('placement', `${name}: ${what}`, value)
    }

    let slot = (name: string) => `[data-slot="questionnaire-${name}"]`
    let choice = `${slot('choice')}:not(input)`
    let next = side === 'shadcn' ? slot('next') : '[data-kind="next"]'
    let preview = await show(undefined, 'QuestionnaireDemo')
    await looks('Demo', { choice, title: slot('title') }, ['height', 'padding', 'border', 'radius', 'fill', 'text'])
    let answer = side === 'shadcn' ? `${slot('input')}, input[placeholder]` : 'input[placeholder]'
    await looks('Demo', { 'text answer': answer }, ['height', 'border', 'radius', 'text', 'color'])
    await looks('Demo', { 'row of buttons': slot('actions') }, ['height', 'gap'])
    await looks('Demo', { 'Next button': next }, ['height', 'radius', 'fill', 'color', 'cursor'])
    await shoot('Demo', preview)

    let button = preview.locator(next)
    let hit = await hitBox(button)
    note('actions', 'Demo: height that takes a press on Next', `${hit.rows}px`)
    // Without an answer, the question says why it stays.
    await press({ x: hit.x + hit.width / 2, y: hit.y + 1 })
    await preview
      .locator(`${slot('error')}:visible`)
      .first()
      .waitFor()
    await settle(page)
    await looks('Demo', { error: slot('error') }, ['height', 'margin', 'color', 'text'])
    note(
      'actions',
      'Demo: a press 1px inside Next’s top edge without an answer, focus on',
      await page.evaluate(focused),
    )
    await shoot('Demo error', preview)
    await page.keyboard.press('Space')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(100)
    note(
      'actions',
      'Demo: Space, then Enter on the answer, goes to',
      (
        await preview
          .locator(`${slot('title')}:visible`)
          .first()
          .innerText()
      ).trim(),
    )

    let toast = async (title: string) => {
      let region = page.locator('[data-sonner-toast], [data-slot="toast"]').filter({ hasText: title }).first()
      let shown = await region.waitFor({ timeout: 6000 }).then(
        () => true,
        () => false,
      )
      if (!shown) return 'no toast'
      return (await region.innerText()).replace(/\s*\n\s*/g, ': ').trim()
    }
    let tapText = async (within: Locator, text: string) => {
      let target = within.getByText(text, { exact: true }).first()
      await target.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      let box = (await target.boundingBox())!
      await press({ x: box.x + box.width / 2, y: box.y + box.height / 2 })
    }
    preview = await show('shortcuts', 'QuestionnaireShortcuts')
    await shoot('Shortcuts', preview)
    await looks('Shortcuts', { select: 'select' }, ['height'])
    note(
      'looks',
      'Shortcuts, key: from the row’s top',
      await preview.evaluate((element) => {
        let row = [...element.querySelectorAll<HTMLElement>('[data-slot="questionnaire-choice"]:not(input)')].find(
          (each) => each.getClientRects().length > 0,
        )!
        let own = row.querySelector('[data-slot="questionnaire-choice-shortcut"], kbd')
        let round = (value: number) => `${Math.round(value * 10) / 10}px`
        if (own) return round(own.getBoundingClientRect().top - row.getBoundingClientRect().top)
        // RemixCN's key is the row's ::after, which starts at the padding's edge.
        let [style, key] = [getComputedStyle(row), getComputedStyle(row, '::after')]
        let moved = Number.parseFloat(key.translate.split(' ')[1] ?? '0')
        return round(
          Number.parseFloat(style.borderTopWidth) +
            Number.parseFloat(style.paddingTop) +
            Number.parseFloat(key.marginTop) +
            moved,
        )
      }),
    )
    await tapText(preview, 'Run the relevant tests')
    await tapText(preview, 'Confirm action')
    note('actions', 'Shortcuts: an answer and Confirm action', await toast('Next action selected'))

    preview = await show('resume', 'QuestionnaireResume')
    await tapText(preview, 'Run the typecheck')
    await tapText(preview, 'Reset changes')
    note('actions', 'Resume: Reset changes', await toast('Saved answers restored'))
    note('actions', 'Resume: Reset changes, focus on', await page.evaluate(focused))

    preview = await show('card', 'QuestionnaireCard')
    await looks('Card', { title: slot('title'), description: slot('description') }, ['text', 'color'])
    await shoot('Card', preview)

    preview = await show('dialog', 'QuestionnaireDialog')
    await shoot('Dialog', preview)
    await tapText(preview, 'Open clarification')
    let dialog = page.locator('[role="dialog"], dialog[open]').filter({ has: page.locator(slot('title')) })
    await dialog.waitFor()
    await dialog.evaluate((element) => element.setAttribute('data-opened', ''))
    await settle(page)
    note(
      'actions',
      'Dialog: its name and first question',
      await dialog.evaluate((element) => {
        let titles = [...element.querySelectorAll<HTMLElement>('[data-slot="questionnaire-title"]')]
        let labels = (element.getAttribute('aria-labelledby') ?? '')
          .split(' ')
          .map((id) => document.getElementById(id)?.textContent?.trim())
        let name = element.getAttribute('aria-label') ?? labels.filter(Boolean).join(' ')
        return `${name || 'no name'}: ${titles.find((each) => each.getClientRects().length > 0)!.textContent!.trim()}`
      }),
    )
    await looks('Dialog', { 'opened dialog': ':scope' }, ['size'], '[data-opened]')
    await looks('Dialog', { 'row of buttons': slot('actions'), 'Next button': next }, ['height'], '[data-opened]')
    await shoot('Dialog open', dialog)
  } finally {
    await context.close()
  }
}

async function readChart(browser: Browser, side: Side, viewport: Viewport, theme: Theme) {
  let { context, page, note, show, looks, keep, shoot, press } = await openPage(browser, side, viewport, theme, 'chart')
  try {
    let preview = await show(undefined, 'ChartBarInteractiveExample')
    let surface = side === 'shadcn' ? '.recharts-wrapper' : '[data-slot="chart-surface"]'
    await page.evaluate(() => {
      let measured = document.querySelector('[data-measured]')!
      let title = measured.querySelector('[data-slot="card-title"]')!
      title.parentElement!.setAttribute('data-part', 'title-box')
      let frame = measured.closest('[data-slot="component-preview"], [data-docs-frame]')!
      frame.setAttribute('data-part', 'frame')
    })
    await looks('Lead', { frame: '[data-part="frame"]' }, ['border', 'radius'], 'body')
    await looks('Lead', { preview: '[data-measured]' }, ['size', 'padding'], 'body')
    let sized = ['size', 'padding', 'gap']
    await looks('Lead', { card: '[data-slot="card"]' }, [...sized, 'border', 'shadow'])
    await looks('Lead', { header: '[data-slot="card-header"]', 'title box': '[data-part="title-box"]' }, [
      ...sized,
      'border',
    ])
    await looks('Lead', { title: '[data-slot="card-title"]', description: '[data-slot="card-description"]' }, [
      'height',
      'text',
      'color',
    ])
    await looks('Lead', { 'Desktop button': 'button' }, [...sized, 'fill', 'cursor'])
    await looks('Lead', { content: '[data-slot="card-content"]', chart: surface }, ['size', 'padding'])
    let axis =
      side === 'shadcn'
        ? '.recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-label'
        : '[data-slot="chart-x-axis"] text'
    note('looks', 'Lead, dates', (await preview.locator(axis).allTextContents()).join(', '))
    let bars = side === 'shadcn' ? '.recharts-bar-rectangle path' : '[data-slot="chart-bar"] path'
    let grid = side === 'shadcn' ? '.recharts-cartesian-grid-horizontal line' : '[data-slot="chart-grid"] line'
    let heights = (selector: string) =>
      preview.locator(selector).evaluateAll((all) => all.map((each) => each.getBoundingClientRect()))
    let [drawn, lines] = [await heights(bars), await heights(grid)]
    let tops = lines.map((line) => line.top)
    let share = Math.max(...drawn.map((bar) => bar.height)) / (Math.max(...tops) - Math.min(...tops))
    note('looks', 'Lead, tallest bar', `${Math.round(share * 100)}% of the plot, ${lines.length} grid lines`)
    await shoot('Chart lead', preview)

    let mobile = preview.locator('button').nth(1)
    let hit = await hitBox(mobile)
    note('actions', 'Lead: area that takes a press on Mobile', `${hit.columns} × ${hit.rows}px`)
    await press({ x: hit.x + hit.width - 2, y: hit.y + hit.height - 2 })
    await settle(page)
    note(
      'actions',
      'Lead: a press 2px inside Mobile’s corner',
      await mobile.evaluate((element) =>
        getComputedStyle(element).backgroundColor === getComputedStyle(element.previousElementSibling!).backgroundColor
          ? 'changes nothing'
          : 'shows Mobile',
      ),
    )
    let tooltip = side === 'shadcn' ? '.recharts-tooltip-wrapper > div' : '[data-slot="chart-tooltip-content"]'
    // Recharts takes no pointer while it draws the pressed series, so the pointer comes back until the tooltip shows.
    for (let attempt = 0; attempt < 8; attempt++) {
      let box = (await preview.locator(surface).first().boundingBox())!
      // The middle of one day's bar, so rounding never picks its neighbor.
      let middle = { x: box.x + (box.width * 14.5) / 30, y: box.y + box.height / 2 }
      if (viewport.touch) await page.touchscreen.tap(middle.x, middle.y)
      else {
        // Straight down onto its day: a pointer on its way to RemixCN's tooltip keeps the day it left.
        await page.mouse.move(middle.x, box.y - 4)
        await page.mouse.move(middle.x, middle.y, { steps: 4 })
      }
      await page.waitForTimeout(700)
      if (await preview.locator(tooltip).first().isVisible()) break
    }
    await preview.locator(tooltip).first().waitFor({ timeout: 3000 })
    await settle(page)
    await looks('Lead', { tooltip }, ['size', 'padding', 'border', 'radius', 'shadow', 'text'])
    note(
      'actions',
      `Lead: ${viewport.touch ? 'a tap on' : 'the pointer over'} the middle of the plot`,
      (await preview.locator(tooltip).first().innerText()).replace(/\s*\n\s*/g, ': '),
    )
    await shoot('Chart tooltip', preview)

    for (let [name, heading, remixcn] of chartSteps) {
      await show(heading, remixcn)
      let read = await page.evaluate(() => {
        let preview = document.querySelector('[data-measured]')!
        let list = preview.closest<HTMLElement>('.steps, [data-docs-steps]')
        let round = (value: number) => `${Math.round(value * 10) / 10}px`
        let box = preview.getBoundingClientRect()
        let result: Record<string, string> = { preview: `${round(box.width)} × ${round(box.height)}` }
        let chart = preview.querySelector('[data-slot="chart"]')!
        let plot = chart.getBoundingClientRect()
        result.chart = `${round(plot.width)} × ${round(plot.height)}`
        if (!list) return { ...result, steps: 'none' }
        let headings = [...list.querySelectorAll<HTMLElement>('h3, h4')]
        let style = getComputedStyle(list)
        let number = getComputedStyle(headings[0]!, '::before')
        let edge = list.getBoundingClientRect()
        list.setAttribute('data-list', '')
        return {
          ...result,
          steps: headings.map((each, index) => `${index + 1} ${each.textContent!.trim()}`).join(', '),
          'list, start edge': style.borderInlineStartWidth === '0px' ? 'none' : `${style.borderInlineStartWidth} solid`,
          'list, from the page’s start to the text': round(
            headings[0]!.getBoundingClientRect().left - list.parentElement!.getBoundingClientRect().left,
          ),
          'list, margin and padding': `${style.marginInlineStart} and ${style.paddingInlineStart}`,
          number: `${number.width} × ${number.height}, ${number.borderTopWidth} edge, ${number.fontSize} / ${number.lineHeight}, ${number.fontWeight}, ${number.position}`,
          'number, margins': `${number.marginTop} above, ${number.marginInlineStart} before, ${number.marginInlineEnd} after`,
          width: round(edge.width),
        }
      })
      for (let [what, value] of Object.entries(read)) note('looks', `${name}, ${what}`, value)
    }
    await show(chartSteps[1][1], chartSteps[1][2])
    let list = page.locator('[data-list]').filter({ has: page.locator('[data-measured]') })
    let target = (await list.count())
      ? list
      : page.locator('[data-docs-example]').filter({ has: page.locator('[data-measured]') })
    // The numbers sit outside the list's own box, so the picture takes the page around it, without the sticky header.
    await page.addStyleTag({ content: 'header { visibility: hidden !important }' })
    await page.setViewportSize({ width: viewport.width, height: 1400 })
    await target.evaluate((element) => element.scrollIntoView({ block: 'start' }))
    await settle(page)
    let area = (await target.boundingBox())!
    let start = Math.max(0, area.x - (viewport.touch ? 8 : 40))
    keep(
      'Chart steps',
      await page.screenshot({
        animations: 'disabled',
        clip: {
          x: start,
          y: Math.max(0, area.y),
          width: Math.min(viewport.width - start, area.width + 56),
          height: Math.min(area.height, 1000),
        },
      }),
    )
  } finally {
    await context.close()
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
        return canvas.toDataURL('image/webp', 0.8)
      },
      {
        caption: name,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    writeFileSync(
      join(out(shots[name]!.component), 'pairs', `${name.toLowerCase().replaceAll(' ', '-')}.webp`),
      Buffer.from(data.split(',')[1]!, 'base64'),
    )
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobsOf = (all: readonly Side[]) =>
  viewports.flatMap((viewport) =>
    themes.flatMap((theme) =>
      all.flatMap((side) =>
        [readQuestionnaire, readChart].map((read) => async () => {
          let name = `${read.name}, ${side}, ${key(viewport, theme)}`
          try {
            await read(browser, side, viewport, theme)
          } catch (error) {
            // A page that loaded too slowly gets one more try, which reads all of it again.
            console.warn(`Again: ${name}: ${(error as Error).message.split('\n')[0]}`)
            await read(browser, side, viewport, theme).catch((cause) => {
              throw new Error(name, { cause })
            })
          }
        }),
      ),
    ),
  )
const run = async (jobs: (() => Promise<void>)[], lanes: number) => {
  await Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) await job()
    }),
  )
}
// A few pages at a time keep the machine, and shadcn's site, free enough for each to settle.
await Promise.all([run(jobsOf(['shadcn']), 4), run(jobsOf(['before', 'after']), 4)])
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

/** Joins the sizes and themes that read alike, so each row of values shows once. */
function rows(record: Record<string, Row>, wanted: (row: Row) => boolean) {
  let places = new Map<string, string[]>()
  for (let [name, row] of Object.entries(record)) {
    if (!wanted(row)) continue
    let at = order.find((each) => name.endsWith(`, ${each}`))!
    let id = JSON.stringify([name.slice(0, -at.length - 2), ...sides.map((side) => row[side] ?? 'none')])
    places.set(id, [...(places.get(id) ?? []), at])
  }
  return [...places].map(([id, all]) => {
    let cells = (JSON.parse(id) as string[]).map((cell) => cell.replaceAll('|', '\\|'))
    let where = all.length === order.length ? 'all' : order.filter((at) => all.includes(at)).join(', ')
    return `| ${[cells[0], where, ...cells.slice(1)].join(' | ')} |`
  })
}
const header = ['| Part | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
const section = (title: string, record: Record<string, Row>) => [
  `## ${title}: changed, and the same as Nova now`,
  '',
  ...header,
  ...rows(record, (row) => row.shadcn === row.after && row.before !== row.after),
  '',
  `## ${title}: still different from Nova`,
  '',
  ...header,
  ...rows(record, (row) => row.shadcn !== row.after),
  '',
]
for (let component of components) {
  let { placement, looks, actions } = records[component]
  let builtFrom = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
  writeFileSync(
    join(out(component), 'previews.json'),
    `${JSON.stringify({ captured, builds: builtFrom, placement, looks, actions }, null, 1)}\n`,
  )
  let title = component === 'chart' ? 'Chart' : 'Questionnaire'
  writeFileSync(
    join(out(component), 'summary.md'),
    [
      `# The ${title} previews beside shadcn's Nova, before and after #1516`,
      '',
      `Captured ${captured}. Reference: ${values.shadcn}/docs/components/base/${component}, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
      '',
      ...(component === 'questionnaire' ? section('Placement', placement) : []),
      ...section('Looks', looks),
      '## Presses, keys and touch',
      '',
      ...header,
      ...rows(actions, () => true),
      '',
    ].join('\n'),
  )
  console.log(`Wrote ${out(component)}`)
}
