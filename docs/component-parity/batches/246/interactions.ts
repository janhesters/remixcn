// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #246: Chart, Progress and Slider. The shared capture opens and closes
// triggers, which these components don't have, so this script drives their own
// input: a slider's keys and pointer, a progress bar that a timer or a slider
// moves, and a chart's hover, series buttons and keyboard. It reaches external
// sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/246/interactions.ts [--only chart|progress|slider]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// Runs in light at 1280×800 and 390×844, and screenshots each changed state on
// both sites, side by side as the capture's pairs are. With --out, it writes
// interactions.json and pairs/ there. With --evidence, such as
// docs/component-parity/evidence, it writes each component's steps under the
// phase's key of <component>/interactions.json and its pairs to
// <component>/interaction-pairs/, or <component>/baseline/interaction-pairs/
// for the baseline.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { chartStep } from '../../specs.ts'
import type { Locate } from '../../specs.ts'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const

/**
 * Where each example's preview sits: shadcn's in its heading's section, as the
 * capture finds it, and RemixCN's by export name.
 */
interface Target {
  shadcn: Locate
  remixcn: string
}

const shadcnPreview = (heading?: string): Locate => ({ selector: '.preview', heading })

function locateOn(side: Side, target: Target): Locate {
  return side === 'shadcn' ? target.shadcn : { selector: `[data-docs-example="${target.remixcn}"] [data-docs-preview]` }
}

/** Marks the example's preview, or says it's missing: a heading without a preview in its section never takes another one. */
async function findPreview(page: Page, side: Side, target: Target): Promise<boolean> {
  await page.evaluate(() => {
    for (let old of document.querySelectorAll('[data-parity-preview]')) old.removeAttribute('data-parity-preview')
  })
  return (await locatePreview(page, locateOn(side, target), 'data-parity-preview', '*')) !== 'missing'
}

async function preview(page: Page, side: Side, target: Target): Promise<Locator> {
  if (!(await findPreview(page, side, target))) throw new Error(missingPreview(side, target))
  return page.locator('[data-parity-preview]')
}

function missingPreview(side: Side, target: Target) {
  if (side === 'remixcn') return `${target.remixcn} isn't on the page`
  return target.shadcn.heading
    ? `no preview in the reference's #${target.shadcn.heading} section`
    : 'no preview on the page'
}

const round = (value: number) => Math.round(value * 10) / 10

/** Screenshots the preview in a changed state, with what it reads then. */
type Shoot = (state: string, preview: Locator, reading: string, settle?: number) => Promise<void>

/** The thumb's value and the range's box after each step. */
async function sliderState(root: Locator) {
  return root.evaluate((element) => {
    let inputs = [...element.querySelectorAll('input[type="range"]')] as HTMLInputElement[]
    let range = element.querySelector('[data-slot="slider-range"], [data-slot="slider-indicator"]')
    let box = range?.getBoundingClientRect()
    return {
      values: inputs.map((input) => input.value),
      focused: inputs.indexOf(document.activeElement as HTMLInputElement),
      range: box ? [Math.round(box.left), Math.round(box.width)] : null,
    }
  })
}

async function sliderSteps(page: Page, side: Side, target: Target, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let root = box.locator('[data-slot="slider"]').first()
  let thumb = box.locator('[data-slot="slider-thumb"]').first()
  let steps: Record<string, unknown> = { start: await sliderState(root) }

  let thumbBox = (await thumb.boundingBox())!
  // shadcn's thumb is the visible circle; RemixCN's is the native input across the track, whose thumb sits at its value.
  let visible = await root.evaluate((element) => {
    let input = element.querySelector('input[type="range"]') as HTMLInputElement
    // RemixCN's root takes the presses itself since #1216; upstream and earlier baselines have a control inside it.
    let control = (
      element.querySelector('[data-slot="slider-control"], [data-base-ui-slider-control]') ?? element
    ).getBoundingClientRect()
    let fraction = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))
    let shown = element.querySelector('[data-slot="slider-thumb"]')!.getBoundingClientRect()
    let size = Math.min(shown.width, shown.height)
    return {
      x: shown.width > 40 ? control.left + size / 2 + fraction * (control.width - size) : shown.left + shown.width / 2,
      y: shown.top + shown.height / 2,
    }
  })
  await page.mouse.move(visible.x, visible.y)
  await page.waitForTimeout(300)
  steps.hoverThumb = await root.evaluate((element) => {
    let thumb = element.querySelector('[data-slot="slider-thumb"]')!
    let input = element.querySelector('input[type="range"]')!
    let look = getComputedStyle(thumb, thumb.tagName === 'INPUT' ? '::-webkit-slider-thumb' : null)
    return {
      boxShadow: look.boxShadow,
      size: `${look.width}×${look.height}`,
      border: look.borderTopColor,
      input: input.tagName,
    }
  })
  steps.thumbBox = { width: round(thumbBox.width), height: round(thumbBox.height) }

  let inner = root.locator('[data-slot="slider-control"], [data-base-ui-slider-control]').first()
  let control = ((await inner.count()) ? await inner.boundingBox() : await root.boundingBox())!
  await page.mouse.click(control.x + control.width * 0.25, control.y + control.height / 2)
  steps.pressAtQuarter = await sliderState(root)
  await page.mouse.move(0, 0)
  await shoot('pressed', box, `after a press at a quarter: ${(await sliderState(root)).values.join(', ')}`)

  await page.mouse.move(control.x + control.width * 0.25, control.y + control.height / 2)
  await page.mouse.down()
  await page.mouse.move(control.x + control.width * 0.8, control.y + control.height / 2, { steps: 8 })
  await page.mouse.up()
  steps.dragToEightyPercent = await sliderState(root)
  await page.mouse.move(0, 0)
  await shoot('dragged', box, `after a drag to 80%: ${(await sliderState(root)).values.join(', ')}`)

  let input = box.locator('input[type="range"]').first()
  await input.focus()
  for (let key of [
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'PageUp',
    'PageDown',
    'Shift+ArrowRight',
    'Home',
    'End',
  ]) {
    await page.keyboard.press(key)
    steps[key] = (await sliderState(root)).values
  }
  await shoot('focused', box, `keyboard focus after End: ${(await sliderState(root)).values.join(', ')}`)
  steps.focusVisible = await input.evaluate((element) => {
    let thumb = element.closest('[data-slot="slider-thumb"]') ?? element
    let look = getComputedStyle(thumb, thumb === element ? '::-webkit-slider-thumb' : null)
    return {
      matches: element.matches(':focus-visible'),
      outline: `${getComputedStyle(element).outlineStyle} ${getComputedStyle(element).outlineWidth}`,
      boxShadow: look.boxShadow,
    }
  })
  return steps
}

/** Where thumb `index` is drawn: shadcn's thumb is the circle, RemixCN's the native input across the track, whose thumb sits at its value. */
async function thumbCenter(root: Locator, index: number) {
  return root.evaluate((element, index) => {
    let input = element.querySelectorAll('input[type="range"]')[index] as HTMLInputElement
    // RemixCN's root takes the presses itself since #1216; upstream and earlier baselines have a control inside it.
    let control = (
      element.querySelector('[data-slot="slider-control"], [data-base-ui-slider-control]') ?? element
    ).getBoundingClientRect()
    let shown = element.querySelectorAll('[data-slot="slider-thumb"]')[index]!.getBoundingClientRect()
    let fraction = (Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))
    let size = Math.min(shown.width, shown.height)
    return {
      x: Math.round(
        shown.width > 40 ? control.left + size / 2 + fraction * (control.width - size) : shown.left + shown.width / 2,
      ),
      y: Math.round(shown.top + shown.height / 2),
    }
  }, index)
}

async function thumbValues(root: Locator) {
  return root.evaluate((element) =>
    [...element.querySelectorAll('input[type="range"]')].map((input) => Number((input as HTMLInputElement).value)),
  )
}

/**
 * Drags from where the pointer is, a whole pixel at a time, until thumb
 * `index` reads `target`, so both sites stop at the same value whatever their
 * track's geometry. The button stays down.
 */
async function dragUntil(page: Page, root: Locator, index: number, target: number, from: { x: number; y: number }) {
  let start = (await thumbValues(root))[index]!
  let direction = Math.sign(target - start)
  let x = from.x
  for (let moved = 0; moved < 600; moved++) {
    x += direction
    await page.mouse.move(x, from.y)
    let value = (await thumbValues(root))[index]!
    if (direction > 0 ? value >= target : value <= target) break
  }
  return { x, y: from.y }
}

/** Presses thumb `index` where it's drawn and drags it to `target`, then optionally on to `then`, and lets go. */
async function dragThumb(page: Page, root: Locator, index: number, target: number, then?: number) {
  let from = await thumbCenter(root, index)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  let at = await dragUntil(page, root, index, target, from)
  if (then !== undefined) await dragUntil(page, root, index, then, at)
  await page.mouse.up()
  await page.mouse.move(0, 0)
  return thumbValues(root)
}

async function freshPreview(page: Page, side: Side, target: Target) {
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForFunction(() => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'))
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  return { box, root: box.locator('[data-slot="slider"]').first() }
}

/**
 * The collisions C-3624 names on Range, from [25, 50]: the lower thumb dragged
 * to 80, the keys on both thumbs after that push, a drag to 80 that turns back
 * to 30, and the upper thumb dragged down to 10.
 */
async function sliderCollisions(page: Page, side: Side, target: Target, shoot: Shoot) {
  let steps: Record<string, unknown> = {}
  let { box, root } = await freshPreview(page, side, target)
  steps.start = await thumbValues(root)
  steps.lowerTo80 = await dragThumb(page, root, 0, 80)
  await shoot('pushed', box, `lower thumb dragged to 80: ${String(steps.lowerTo80)}`)

  let keys: Record<string, number[]> = {}
  let inputs = box.locator('input[type="range"]')
  for (let [index, sequence] of [
    [0, ['ArrowRight', 'End', 'ArrowLeft', 'PageDown', 'PageUp', 'Home']],
    [1, ['Home', 'ArrowLeft', 'ArrowRight', 'PageDown', 'End']],
  ] as const) {
    await inputs.nth(index).focus()
    for (let key of sequence) {
      await page.keyboard.press(key)
      keys[`thumb ${index} ${key}`] = await thumbValues(root)
    }
  }
  steps.keysAfterPush = keys
  await shoot('keys-after-push', box, `after the keys on both thumbs: ${String(await thumbValues(root))}`)

  ;({ box, root } = await freshPreview(page, side, target))
  steps.lowerTo80Then30 = await dragThumb(page, root, 0, 80, 30)
  await shoot('reversed', box, `lower thumb dragged to 80, then back to 30: ${String(steps.lowerTo80Then30)}`)

  ;({ box, root } = await freshPreview(page, side, target))
  steps.upperTo10 = await dragThumb(page, root, 1, 10)
  await shoot('pushed-down', box, `upper thumb dragged to 10: ${String(steps.upperTo10)}`)
  return steps
}

/** Multiple Thumbs, from [10, 20, 70]: the first thumb dragged to 90, and on a fresh page the last dragged to 0. */
async function sliderPushMultiple(page: Page, side: Side, target: Target, shoot: Shoot) {
  let { box, root } = await freshPreview(page, side, target)
  let steps: Record<string, unknown> = { start: await thumbValues(root) }
  steps.firstTo90 = await dragThumb(page, root, 0, 90)
  await shoot('pushed', box, `first thumb dragged to 90: ${String(steps.firstTo90)}`)
  ;({ box, root } = await freshPreview(page, side, target))
  steps.lastTo0 = await dragThumb(page, root, 2, 0)
  await shoot('pushed-down', box, `last thumb dragged to 0: ${String(steps.lastTo0)}`)
  return steps
}

// Both demos move from 13 to 66 on a 500ms timer. The page's clock stays paused
// until the first screenshot is taken, so it shows 13 at rest, not a frame of
// the fill, and then runs on.
async function progressDemo(page: Page, side: Side, target: Target, shoot: Shoot) {
  let start = Date.now()
  await page.clock.install({ time: start })
  await page.clock.pauseAt(start + 1000)
  await page.reload({ waitUntil: 'domcontentloaded' })
  let box = await preview(page, side, target)
  let bar = box.locator('[role="progressbar"]').first()
  let read = () =>
    bar.evaluate((element) => {
      let indicator = element.querySelector('[data-slot="progress-indicator"]') as HTMLElement
      let track = element.querySelector('[data-slot="progress-track"]')!.getBoundingClientRect()
      return {
        valuenow: element.getAttribute('aria-valuenow'),
        fill: Math.round((indicator.getBoundingClientRect().width / track.width) * 100),
        transition: `${getComputedStyle(indicator).transitionProperty} ${getComputedStyle(indicator).transitionDuration}`,
      }
    })
  await box.scrollIntoViewIfNeeded()
  let early = await read()
  await shoot('start', box, `at first: ${early.valuenow}`)
  let afterScreenshot = (await read()).valuenow
  await page.clock.runFor(600)
  await page.clock.resume()
  await page.waitForTimeout(1500)
  let later = await read()
  await shoot('filled', box, `after 1.5 seconds: ${later.valuenow}`)
  return { early: { ...early, afterScreenshot }, after1500ms: later }
}

// RemixCN's baseline showed a labeled bar over a plain range input, without
// RemixCN's Slider, so the press falls back to the input's box there.
async function progressControlled(page: Page, side: Side, target: Target, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let bar = box.locator('[role="progressbar"]').first()
  let input = box.locator('input[type="range"]').first()
  let hasBar = (await bar.count()) > 0
  let read = async () => ({
    bar: hasBar ? await bar.getAttribute('aria-valuenow') : null,
    slider: await input.inputValue(),
  })
  let steps: Record<string, unknown> = { start: await read() }
  await input.focus()
  for (let press = 0; press < 5; press++) await page.keyboard.press('ArrowRight')
  steps.fiveArrowRight = await read()
  await page.keyboard.press('End')
  steps.End = await read()
  await shoot('end', box, `after five Arrow Right presses and End: ${JSON.stringify(steps.End)}`)
  // The press lands on the slider's control, on RemixCN's slider root, which takes the presses since #1216, or on
  // the plain input where there is neither.
  let control = box.locator('[data-slot="slider-control"], [data-base-ui-slider-control]').first()
  let root = box.locator('[data-slot="slider"]').first()
  let area = (await control.count())
    ? await control.boundingBox()
    : (await root.count())
      ? await root.boundingBox()
      : await input.boundingBox()
  if (area) {
    await page.mouse.click(area.x + area.width * 0.25, area.y + area.height / 2)
    steps.pressAtQuarter = await read()
    await page.mouse.move(0, 0)
    await shoot('pressed', box, `after a press at a quarter of the track: ${JSON.stringify(steps.pressAtQuarter)}`)
  } else {
    steps.pressAtQuarter = { missing: 'no box to press' }
  }
  steps.names = {
    bar: hasBar
      ? await bar.evaluate((element) => element.getAttribute('aria-label') ?? element.getAttribute('aria-labelledby'))
      : null,
    slider: await input.evaluate(
      (element) => element.getAttribute('aria-label') ?? (element as HTMLInputElement).labels?.[0]?.textContent ?? null,
    ),
  }
  return steps
}

/** Hovers the middle of the plot and reads the tooltip the chart shows. */
async function chartHover(page: Page, side: Side, target: Target, shoot: Shoot, state = 'hover') {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let svg = box.locator('svg.recharts-surface, [data-slot="chart-surface"] svg, [data-slot="chart"] svg').first()
  let plot = (await svg.boundingBox())!
  await page.mouse.move(plot.x + plot.width * 0.3, plot.y + plot.height * 0.5)
  await page.waitForTimeout(400)
  let tooltip = await box.evaluate((element) => {
    let shown = [...element.querySelectorAll('[data-slot="chart-tooltip"][data-open], .recharts-tooltip-wrapper')].find(
      (node) => (node as HTMLElement).checkVisibility() && node.getBoundingClientRect().height > 0,
    )
    return shown ? (shown.textContent ?? '').replace(/\s+/g, ' ').trim() : null
  })
  await shoot(state, box, `hovering the middle: ${tooltip ?? 'no tooltip'}`)
  await page.mouse.move(0, 0)
  return { tooltip }
}

async function chartLead(page: Page, side: Side, target: Target, shoot: Shoot) {
  let box = await preview(page, side, target)
  await box.scrollIntoViewIfNeeded()
  let bar = box.locator('.recharts-bar-rectangle, [data-slot="chart-bar"] path')
  let bars = async () => {
    await bar
      .first()
      .waitFor({ timeout: 5000 })
      .catch(() => {})
    return bar.count()
  }
  let steps: Record<string, unknown> = { bars: await bars(), ...(await chartHover(page, side, target, shoot)) }
  let buttons = box.locator('button')
  steps.buttons = await buttons.evaluateAll((nodes) =>
    nodes.map((node) => ({
      name: (node.textContent ?? '').replace(/\s+/g, ' ').trim(),
      active: node.getAttribute('data-active') ?? node.getAttribute('aria-pressed'),
    })),
  )
  await buttons.nth(1).click()
  await page.waitForTimeout(300)
  steps.afterMobile = await buttons.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('data-active') ?? node.getAttribute('aria-pressed')),
  )
  steps.afterMobileBars = await bars()
  steps.afterMobileHover = (await chartHover(page, side, target, shoot, 'mobile-hover')).tooltip
  // Tab from the first button: where focus goes next, and whether the chart takes keys.
  await buttons.nth(0).focus()
  let order: string[] = []
  for (let press = 0; press < 3; press++) {
    await page.keyboard.press('Tab')
    order.push(
      await page.evaluate(() => {
        let active = document.activeElement!
        return `${active.tagName.toLowerCase()}${active.getAttribute('role') ? `[role=${active.getAttribute('role')}]` : ''} ${(active.getAttribute('aria-label') ?? active.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 40)}`
      }),
    )
  }
  steps.tabOrderAfterFirstButton = order
  await box.locator('[role="application"]').first().focus()
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(300)
  steps.arrowRightTooltip = await box.evaluate((element) => {
    let shown = [...element.querySelectorAll('[data-slot="chart-tooltip"][data-open], .recharts-tooltip-wrapper')].find(
      (node) => (node as HTMLElement).checkVisibility() && node.getBoundingClientRect().height > 0,
    )
    return shown ? (shown.textContent ?? '').replace(/\s+/g, ' ').trim() : null
  })
  await shoot('arrow-right', box, `Arrow Right in the chart: ${steps.arrowRightTooltip ?? 'no tooltip'}`)
  return steps
}

const plan = [
  {
    component: 'slider',
    paths: { shadcn: '/docs/components/base/slider', remixcn: '/docs/components/slider/' },
    runs: [
      { example: 'lead', target: { shadcn: shadcnPreview(), remixcn: 'SliderBasic' }, run: sliderSteps },
      { example: 'range', target: { shadcn: shadcnPreview('range'), remixcn: 'SliderRange' }, run: sliderSteps },
      {
        example: 'range-collisions',
        target: { shadcn: shadcnPreview('range'), remixcn: 'SliderRange' },
        run: sliderCollisions,
      },
      {
        example: 'multiple',
        target: { shadcn: shadcnPreview('multiple-thumbs'), remixcn: 'SliderMultiple' },
        run: sliderPushMultiple,
      },
    ],
  },
  {
    component: 'progress',
    paths: { shadcn: '/docs/components/base/progress', remixcn: '/docs/components/progress/' },
    runs: [
      { example: 'lead', target: { shadcn: shadcnPreview(), remixcn: 'ProgressDemo' }, run: progressDemo },
      {
        example: 'controlled',
        target: { shadcn: shadcnPreview('controlled'), remixcn: 'ProgressControlled' },
        run: progressControlled,
      },
    ],
  },
  {
    component: 'chart',
    paths: { shadcn: '/docs/components/base/chart', remixcn: '/docs/components/chart/' },
    runs: [
      { example: 'lead', target: { shadcn: shadcnPreview(), remixcn: 'ChartBarInteractiveExample' }, run: chartLead },
      {
        example: 'add-tooltip',
        target: { shadcn: chartStep('add-tooltip'), remixcn: 'ChartStepTooltip' },
        run: chartHover,
      },
      { example: 'rtl', target: { shadcn: shadcnPreview('rtl'), remixcn: 'ChartRtlExample' }, run: chartHover },
    ],
  },
]

/** Puts two screenshots side by side under a caption, as WebP, as the capture's pairs are. */
async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, { png: Buffer; reading: string }>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.png.toString('base64')}` : null]),
  )
  let readings = Object.fromEntries(sides.map((side) => [side, shots[side]?.reading ?? 'no counterpart']))
  let data = await page.evaluate(
    async ({ caption, images, readings }) => {
      let load = (source: string | null) =>
        source
          ? new Promise<HTMLImageElement>((done) => {
              let image = new Image()
              image.onload = () => done(image)
              image.src = source
            })
          : null
      let [left, right] = await Promise.all([load(images.shadcn), load(images.remixcn)])
      let gap = 16
      let head = 70
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let height = Math.max(left?.height ?? 120, right?.height ?? 120)
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + height
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42, width(left) - 8)
      context.fillText('RemixCN', width(left) + gap + 4, 42, width(right) - 8)
      context.fillStyle = '#444444'
      context.font = '12px sans-serif'
      context.fillText(readings.shadcn, 4, 60, width(left) - 8)
      context.fillText(readings.remixcn, width(left) + gap + 4, 60, width(right) - 8)
      let draw = (image: HTMLImageElement | null, x: number) => {
        if (image) return context.drawImage(image, x, head)
        context.strokeStyle = '#999999'
        context.strokeRect(x + 0.5, head + 0.5, 319, 119)
        context.fillText('No counterpart', x + 12, head + 64)
      }
      draw(left, 0)
      draw(right, width(left) + gap)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images, readings },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

async function main() {
  let { values } = parseArgs({
    options: {
      out: { type: 'string' },
      evidence: { type: 'string' },
      phase: { type: 'string', default: 'fix' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      only: { type: 'string' },
    },
  })
  if (values.phase !== 'baseline' && values.phase !== 'fix') throw new Error('--phase is baseline or fix')
  let evidence = values.evidence ? resolve(values.evidence) : null
  let out = resolve(values.out ?? join(tmpdir(), 'parity', '246'))
  let origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless`,
    theme: 'light',
    reducedMotion: 'no-preference',
    origins,
    remixcnBuild: values.ref ?? 'the deployed site',
  }
  let results: Record<string, unknown> = { inputs }
  let chosen = values.only ? plan.filter(({ component }) => component === values.only) : plan
  for (let { component, paths, runs } of chosen) {
    let byComponent: Record<string, unknown> = {}
    let shots: Record<string, Partial<Record<Side, { png: Buffer; reading: string }>>> = {}
    for (let viewport of viewports) {
      for (let side of sides) {
        let context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          colorScheme: 'light',
          deviceScaleFactor: 1,
        })
        let page = await context.newPage()
        let url = new URL(paths[side], origins[side]).href
        for (let { example, target, run } of runs) {
          await page.goto(url, { waitUntil: 'networkidle' })
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          let key = `${example} · ${viewport.name}`
          let entry = (byComponent[key] ??= {}) as Record<string, unknown>
          let shoot: Shoot = async (state, box, reading, settle = 300) => {
            // Both sites move their fills with a transition of at most 0.15s: let it end.
            await page.waitForTimeout(settle)
            let png = await box.screenshot()
            ;(shots[`${example}-${viewport.name}-${state}`] ??= {})[side] = { png, reading }
          }
          let found = await findPreview(page, side, target)
          try {
            entry[side] = found ? await run(page, side, target, shoot) : { missing: missingPreview(side, target) }
          } catch (error) {
            entry[side] = { error: String(error).split('\n')[0] }
          }
        }
        await context.close()
      }
    }
    let folder = evidence
      ? join(evidence, component, values.phase === 'baseline' ? 'baseline' : '', 'interaction-pairs')
      : join(out, 'pairs', component)
    rmSync(folder, { recursive: true, force: true })
    mkdirSync(folder, { recursive: true })
    let files: string[] = []
    for (let [name, sides] of Object.entries(shots)) {
      let file = join(folder, `${name}.webp`)
      writeFileSync(file, await pair(browser, `${component} · ${name}`, sides))
      files.push(relative(evidence ? join(evidence, component) : out, file))
    }
    results[component] = byComponent
    if (evidence) {
      let path = join(evidence, component, 'interactions.json')
      let record = existsSync(path)
        ? JSON.parse(readFileSync(path, 'utf8'))
        : { component, script: 'docs/component-parity/batches/246/interactions.ts' }
      record[values.phase] = { inputs, steps: byComponent, pairs: files }
      writeFileSync(path, `${JSON.stringify(record, null, 1)}\n`)
      process.stdout.write(`Wrote ${path} and ${files.length} pairs\n`)
    }
    process.stdout.write(`${component} done\n`)
  }
  await browser.close()
  if (!evidence) {
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'interactions.json'), `${JSON.stringify(results, null, 1)}\n`)
    process.stdout.write(`Wrote ${join(out, 'interactions.json')}\n`)
  }
}

await main()
