// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #247: Checkbox, Radio Group, Switch, Label and Field. The shared
// capture opens and closes triggers, which these controls don't have, so this
// script toggles them: it hovers the first enabled control, clicks it, clicks
// its label, reaches it with Tab and presses Space, and in a radio group
// presses ArrowDown. It records the checked state, focus, the ring, the
// transitions that ran and whether the control or the page moved, and
// screenshots each changed state on both sites, side by side. In an example
// with selects, it opens each one with a click, closes it with Escape, and
// chooses the next option from the keyboard, reading how far its trigger and
// the page moved after each step; with a slider, it moves
// the first thumb with the arrow, page and Home and End keys; with a text
// field, it types into the first one. It reaches external sites, so no check
// lane runs it.
//
// Usage: node docs/component-parity/batches/247/interactions.ts [--only checkbox,switch]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// With --out, it writes interactions.json and pairs/ there. With --evidence,
// such as docs/component-parity/evidence, it writes each component's steps
// under the phase's key of <component>/interactions.json and its pairs to
// <component>/interaction-pairs/, or <component>/baseline/interaction-pairs/
// for the baseline.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { specs } from '../../specs.ts'
import type { ExampleSpec, Locate } from '../../specs.ts'

type Side = 'shadcn' | 'remixcn'
type Theme = 'light' | 'dark'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes: Theme[] = ['light', 'dark']
const components = ['checkbox', 'radio-group', 'switch', 'label', 'field']

// A control either site may draw: Base UI's span with a role, or RemixCN's native input.
const controlSelector =
  '[role="checkbox"]:not([aria-hidden="true"]), [role="switch"]:not([aria-hidden="true"]), [role="radio"]:not([aria-hidden="true"]), input[type="checkbox"]:not([aria-hidden="true"]), input[type="radio"]:not([aria-hidden="true"])'
const ringProperties = [
  'outline-style',
  'outline-width',
  'outline-color',
  'outline-offset',
  'box-shadow',
  'border-top-color',
]
const hoverProperties = ['background-color', 'border-top-color', 'box-shadow', 'cursor']
// A select either site may draw: a popup's trigger, or a native select that shows.
const selectSelector = '[role="combobox"]:not([aria-hidden="true"]), select:not([aria-hidden="true"])'
// A slider thumb: both sites move a native range input, which Base UI hides inside its thumb.
const sliderSelector = 'input[type="range"]'
const textSelector =
  'input:is([type="text"], [type="email"], [type="password"], [type="number"], [type="tel"], :not([type])):not([aria-hidden="true"]), textarea:not([aria-hidden="true"])'

/** Marks the nth enabled element of the preview that matches and shows, the first by default, or returns null. */
async function first(box: Locator, selector: string, mark: string, shown = true, nth = 0): Promise<Locator | null> {
  let found = await box.evaluate(
    (element, { selector, mark, shown, nth }) => {
      for (let old of document.querySelectorAll(`[${mark}]`)) old.removeAttribute(mark)
      let match = [...element.querySelectorAll<HTMLElement>(selector)].filter(
        (candidate) =>
          !(candidate as HTMLInputElement).disabled &&
          candidate.getAttribute('aria-disabled') !== 'true' &&
          !candidate.hasAttribute('data-disabled') &&
          (!shown || candidate.getClientRects().length > 0),
      )[nth]
      match?.setAttribute(mark, '')
      return Boolean(match)
    },
    { selector, mark, shown, nth },
  )
  return found ? box.locator(`[${mark}]`) : null
}

/**
 * Where a select stands: open or closed, its options, its shown value, whether it holds focus,
 * and where its trigger and the page sit, in CSS pixels from the top.
 */
async function selectState(trigger: Locator) {
  return trigger.evaluate((element) => {
    let round = (value: number) => Math.round(value * 10) / 10
    let visible = (candidate: Element) => candidate.getClientRects().length > 0
    let lists = [...document.querySelectorAll('[role="listbox"]')].filter(visible)
    let options = lists.flatMap((list) => [...list.querySelectorAll('[role="option"]')].filter(visible))
    let native = element instanceof HTMLSelectElement
    return {
      kind: native ? 'native select' : 'popup',
      open: native ? false : element.getAttribute('aria-expanded') === 'true' && lists.length > 0,
      options: native ? (element as HTMLSelectElement).options.length : options.length,
      value: (native
        ? ((element as HTMLSelectElement).selectedOptions[0]?.textContent ?? '')
        : (element.textContent ?? '')
      )
        .trim()
        .replace(/\s+/g, ' '),
      triggerFocused: document.activeElement === element,
      triggerTop: round(element.getBoundingClientRect().top),
      scroll: round(window.scrollY),
    }
  })
}

/** How far the trigger and the page moved since the select's first reading. */
function withMovement<State extends { triggerTop: number; scroll: number }>(state: State, start: State) {
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    ...state,
    triggerShift: round(state.triggerTop - start.triggerTop),
    scrollShift: round(state.scroll - start.scroll),
  }
}

/** Runs the select steps on every select of the preview, in order, such as a form's Month and Year. */
async function selectSteps(page: Page, box: Locator, shoot: Shoot) {
  let results = []
  for (let nth = 0; nth < 4; nth++) {
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    let result = await oneSelect(page, box, shoot, nth)
    if (!result) break
    results.push(result)
  }
  return results.length ? results : 'no select'
}

/**
 * Opens the nth select with a click, closes it with Escape, then chooses the next option from the
 * keyboard, reading after each step how far its trigger and the page moved. Null when there's no nth select.
 */
async function oneSelect(page: Page, box: Locator, shoot: Shoot, nth: number) {
  let trigger = await first(box, selectSelector, 'data-parity-select', true, nth)
  if (!trigger) return null
  let name = await trigger.evaluate((element) =>
    (
      (element as HTMLButtonElement).labels?.[0]?.textContent ??
      element.getAttribute('aria-label') ??
      `select ${element.id}`
    )
      .trim()
      .replace(/\s+/g, ' '),
  )
  let start = await selectState(trigger)
  let read = async () => withMovement(await selectState(trigger), start)
  let shot = (state: string) => shoot(`select-${nth + 1}-${state}`)
  let result
  if (start.kind === 'native select') {
    await trigger.focus()
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(200)
    result = { name, start, arrowDown: await read() }
  } else {
    await trigger.click()
    await page.waitForTimeout(400)
    let clicked = await read()
    await shot('open')
    await page.keyboard.press('Escape')
    await page.waitForTimeout(400)
    let escaped = await read()
    await trigger.focus()
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(400)
    let opened = await read()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    let chosen = await read()
    await shot('chosen')
    result = { name, start, click: clicked, escape: escaped, arrowDownOpens: opened, arrowDownEnter: chosen }
  }
  await page.evaluate(() => document.querySelector('[data-parity-select]')?.removeAttribute('data-parity-select'))
  return result
}

/** Moves the first thumb from the keyboard, reading its value after each key. */
async function sliderSteps(page: Page, box: Locator, shoot: Shoot) {
  let thumb = await first(box, sliderSelector, 'data-parity-thumb', false)
  if (!thumb) return 'no slider'
  let read = () =>
    thumb.evaluate((element) => ({
      value: (element as HTMLInputElement).value,
      valueText: element.getAttribute('aria-valuetext'),
      focused: document.activeElement === element,
    }))
  await thumb.focus()
  let start = await read()
  await shoot('slider-focus')
  let keys: Record<string, unknown> = {}
  for (let key of ['ArrowRight', 'ArrowLeft', 'PageUp', 'Home', 'End']) {
    await page.keyboard.press(key)
    await page.waitForTimeout(150)
    keys[key] = await read()
  }
  await page.evaluate(() => document.querySelector('[data-parity-thumb]')?.removeAttribute('data-parity-thumb'))
  return { start, keys }
}

/** Types into the first text field. */
async function textSteps(page: Page, box: Locator) {
  let field = await first(box, textSelector, 'data-parity-text')
  if (!field) return 'no text field'
  await field.click()
  await page.keyboard.type('Ada')
  let state = await field.evaluate((element) => ({
    value: (element as HTMLInputElement).value,
    focused: document.activeElement === element,
    focusVisible: element.matches(':focus-visible'),
  }))
  await page.evaluate(() => document.querySelector('[data-parity-text]')?.removeAttribute('data-parity-text'))
  return state
}

/** Marks the example's preview and returns it, or null when the page lacks it. */
async function preview(page: Page, locate: Locate, mark: string): Promise<Locator | null> {
  let found = await page.evaluate(
    ({ selector, heading, mark }) => {
      for (let old of document.querySelectorAll(`[${mark}]`)) old.removeAttribute(mark)
      let anchor = heading ? document.getElementById(heading) : null
      if (heading && !anchor) return false
      let match = [...document.querySelectorAll(selector)].find(
        (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
      match?.setAttribute(mark, '')
      return Boolean(match)
    },
    { ...locate, mark },
  )
  return found ? page.locator(`[${mark}]`) : null
}

interface ControlState {
  label: string
  role: string
  checked: string
  focused: boolean
  focusVisible: boolean
  top: number
}

/** Each control of the preview, in order, with its state. */
async function controls(box: Locator): Promise<(ControlState & { enabled: boolean })[]> {
  return box.evaluate((element, selector) => {
    let name = (control: Element) => {
      let labelled = control.getAttribute('aria-labelledby')
      let text =
        control.getAttribute('aria-label') ??
        (labelled ? document.getElementById(labelled)?.textContent : null) ??
        (control as HTMLInputElement).labels?.[0]?.textContent ??
        (control.id ? document.querySelector(`label[for="${CSS.escape(control.id)}"]`)?.textContent : null) ??
        control.closest('label')?.textContent ??
        ''
      return text.trim().replace(/\s+/g, ' ').slice(0, 60)
    }
    return [...element.querySelectorAll(selector)].map((control) => {
      let input = control as HTMLInputElement
      let native = control instanceof HTMLInputElement
      let checked = native
        ? input.indeterminate
          ? 'mixed'
          : String(input.checked)
        : (control.getAttribute('aria-checked') ?? 'false')
      return {
        label: name(control),
        role: control.getAttribute('role') ?? (native ? input.type : control.tagName.toLowerCase()),
        checked,
        enabled: native
          ? !input.disabled
          : control.getAttribute('aria-disabled') !== 'true' && !control.hasAttribute('data-disabled'),
        focused: document.activeElement === control,
        focusVisible: control.matches(':focus-visible'),
        top: Math.round(control.getBoundingClientRect().top * 10) / 10,
      }
    })
  }, controlSelector)
}

function control(box: Locator, index: number) {
  return box.locator(controlSelector).nth(index)
}

async function styles(target: Locator, properties: string[]) {
  return target.evaluate(
    (element, properties) =>
      Object.fromEntries(
        properties.map((property) => [property, getComputedStyle(element).getPropertyValue(property)]),
      ),
    properties,
  )
}

/** Runs an action and follows the preview each frame until it stays still, naming the transitions and animations that ran. */
async function act(page: Page, box: Locator, run: () => Promise<void>) {
  let before = await box.evaluate((element) => ({ top: element.getBoundingClientRect().top, scroll: window.scrollY }))
  await run()
  let after = await box.evaluate(async (element) => {
    let animations = new Set<string>()
    let started = performance.now()
    let still = 0
    let last = ''
    while (performance.now() - started < 2000) {
      await new Promise((done) => requestAnimationFrame(done))
      for (let animation of element.getAnimations({ subtree: true })) {
        let kind = animation as Animation & { transitionProperty?: string; animationName?: string }
        animations.add(
          `${kind.transitionProperty ?? kind.animationName ?? 'animation'} ${animation.effect?.getTiming().duration}ms`,
        )
      }
      let now = `${element.getBoundingClientRect().top}|${window.scrollY}|${element.getAnimations({ subtree: true }).length}`
      still = now === last ? still + 1 : 0
      last = now
      if (still >= 6 && performance.now() - started > 300) break
    }
    return { top: element.getBoundingClientRect().top, scroll: window.scrollY, animations: [...animations] }
  })
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    previewShift: round(after.top - before.top),
    scrollShift: round(after.scroll - before.scroll),
    animations: after.animations,
  }
}

type Shoot = (state: string) => Promise<void>

/** The scripted steps on one example of one site. */
async function interact(page: Page, box: Locator, shoot: Shoot) {
  await box.scrollIntoViewIfNeeded()
  let start = await controls(box)
  let index = start.findIndex((candidate) => candidate.enabled)
  let steps: Record<string, unknown> = {}
  if (index >= 0) await toggleSteps(page, box, shoot, start, index, steps)
  else if (start.length) {
    // A disabled control ignores the pointer on both sites.
    await control(box, 0).click({ force: true })
    steps.disabledClick = { before: start[0], after: (await controls(box))[0] }
  }
  // Each later group starts from a fresh focus, so an earlier group's state doesn't carry over.
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  steps.select = await selectSteps(page, box, shoot)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  steps.slider = await sliderSteps(page, box, shoot)
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  steps.text = await textSteps(page, box)
  if (index < 0) return { start, notApplicable: start.length ? 'every control is disabled' : 'no control', steps }
  return { start, index, steps }
}

/** The toggle's steps: hover, click, its label, Tab and Space, ArrowDown in a radio group, and a disabled click. */
async function toggleSteps(
  page: Page,
  box: Locator,
  shoot: Shoot,
  start: Awaited<ReturnType<typeof controls>>,
  index: number,
  steps: Record<string, unknown>,
) {
  let target = control(box, index)

  // Hover changes the control's look on some sites.
  let rest = await styles(target, hoverProperties)
  await target.hover()
  await page.waitForTimeout(300)
  let hovered = await styles(target, hoverProperties)
  steps.hover = Object.fromEntries(
    Object.keys(rest)
      .filter((property) => rest[property] !== hovered[property])
      .map((property) => [property, `${rest[property]} → ${hovered[property]}`]),
  )
  await shoot('hover')

  steps.pointer = { ...(await act(page, box, () => target.click())), after: (await controls(box))[index] }
  await page.mouse.move(0, 0)
  await shoot('toggled')

  // A click on the label toggles the control on both sites, when it has a separate label.
  let labelled = await target.evaluate((element) => {
    let sibling = element.nextElementSibling as HTMLInputElement | null
    let id = element.id || sibling?.id
    let named = element.getAttribute('aria-labelledby')?.split(/\s+/)[0]
    let label =
      (element as HTMLInputElement).labels?.[0] ??
      (id ? document.querySelector(`label[for="${CSS.escape(id)}"]`) : null) ??
      (sibling?.id ? document.querySelector(`label[for="${CSS.escape(sibling.id)}"]`) : null) ??
      (named ? document.getElementById(named)?.closest('label') : null) ??
      element.closest('label')
    if (!label || label.contains(element)) return false
    label.setAttribute('data-parity-label', '')
    return true
  })
  if (labelled) {
    steps.label = {
      ...(await act(page, box, () => page.locator('[data-parity-label]').first().click())),
      after: (await controls(box))[index],
    }
    await page.evaluate(() => document.querySelector('[data-parity-label]')?.removeAttribute('data-parity-label'))
  } else
    steps.label =
      'not applicable: the control has no label of its own outside it, or sits inside a card label, where a click on the label is a click on the card'

  // Tab from just before the example reaches its first enabled control.
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await box.evaluate((element) => {
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    element.prepend(sentinel)
    sentinel.focus({ preventScroll: true })
  })
  await page.keyboard.press('Tab')
  await page.waitForTimeout(400)
  let focused = await controls(box)
  let at = focused.findIndex((candidate) => candidate.focused)
  steps.tab = { reached: at >= 0 ? focused[at] : 'not a control', index: at }
  if (at >= 0) {
    let ring = await styles(control(box, at), ringProperties)
    steps.ring = ring
    await shoot('focus')
    steps.space = { ...(await act(page, box, () => page.keyboard.press('Space'))), after: (await controls(box))[at] }
    if (focused[at].role === 'radio') {
      await page.keyboard.press('ArrowDown')
      await page.waitForTimeout(200)
      let moved = await controls(box)
      steps.arrowDown = {
        focused: moved.find((candidate) => candidate.focused)?.label ?? 'left the group',
        checked: moved.filter((candidate) => candidate.checked === 'true').map((candidate) => candidate.label),
      }
    }
  }
  await page.evaluate(() => document.querySelector('[data-parity-sentinel]')?.remove())

  // A disabled control ignores the pointer on both sites.
  let disabled = start.findIndex((candidate) => !candidate.enabled)
  if (disabled >= 0) {
    await control(box, disabled).click({ force: true })
    steps.disabledClick = { before: start[disabled], after: (await controls(box))[disabled] }
  }
}

/** Puts two screenshots side by side under a caption, as WebP. */
async function pair(browser: Browser, caption: string, shots: Partial<Record<Side, Buffer>>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let images = Object.fromEntries(
    sides.map((side) => [side, shots[side] ? `data:image/png;base64,${shots[side]!.toString('base64')}` : null]),
  )
  let data = await page.evaluate(
    async ({ caption, images }) => {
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
      let head = 52
      let width = (image: HTMLImageElement | null) => image?.width ?? 320
      let canvas = document.createElement('canvas')
      canvas.width = width(left) + gap + width(right)
      canvas.height = head + Math.max(left?.height ?? 120, right?.height ?? 120)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 18)
      context.font = '13px sans-serif'
      context.fillText('shadcn Base UI', 4, 42)
      context.fillText('RemixCN', width(left) + gap + 4, 42)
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
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

async function run() {
  let { values } = parseArgs({
    options: {
      only: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      out: { type: 'string' },
      evidence: { type: 'string' },
      phase: { type: 'string', default: 'fix' },
    },
  })
  let only = values.only?.split(',') ?? components
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    viewports,
    themes,
    reducedMotion: 'no-preference',
    origins: { shadcn: values.shadcn, remixcn: values.remixcn },
    remixcnBuild: values.ref ?? 'the deployed site',
  }

  for (let name of only) {
    let spec = specs.find((candidate) => candidate.name === name)
    if (!spec) throw new Error(`No spec for ${name}`)
    let out = values.evidence
      ? resolve(values.evidence, name)
      : resolve(values.out ?? join(tmpdir(), 'parity-247'), name)
    let pairsFolder = values.evidence
      ? join(out, values.phase === 'baseline' ? 'baseline/interaction-pairs' : 'interaction-pairs')
      : join(out, 'pairs')
    mkdirSync(pairsFolder, { recursive: true })
    let results: Record<string, Record<string, Partial<Record<Side, unknown>>>> = {}
    let pairs: Record<string, string[]> = {}

    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        let shots = new Map<string, Partial<Record<Side, Buffer>>>()
        for (let side of sides) {
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          let page = await context.newPage()
          let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
          await page.goto(new URL(path, side === 'shadcn' ? values.shadcn : values.remixcn).href, {
            waitUntil: 'networkidle',
          })
          await page.evaluate(() => document.fonts.ready)
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          for (let example of spec.examples as ExampleSpec[]) {
            let locate = example[side]
            results[example.id] ??= {}
            results[example.id][combo] ??= {}
            if (!locate) {
              results[example.id][combo][side] = 'no counterpart'
              continue
            }
            // Each example starts from a fresh page, so an earlier one's changes don't carry over.
            await page.reload({ waitUntil: 'networkidle' })
            await page.waitForFunction(
              () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
            )
            let box = await preview(page, locate, 'data-parity-preview')
            if (!box) {
              results[example.id][combo][side] = 'its preview is missing on the page'
              continue
            }
            let shoot: Shoot = async (state) => {
              let key = `${example.id}|${state}`
              let entry = shots.get(key) ?? {}
              entry[side] = await box.screenshot({ animations: 'disabled' })
              shots.set(key, entry)
            }
            results[example.id][combo][side] = await interact(page, box, shoot).catch((error: Error) => ({
              error: error.message.split('\n')[0],
            }))
          }
          await context.close()
        }
        for (let [key, images] of shots) {
          let [id, state] = key.split('|')
          let file = `${id}-${combo}-${state}.webp`
          let title = spec.examples.find((example) => example.id === id)?.title ?? id
          writeFileSync(
            join(pairsFolder, file),
            await pair(
              browser,
              `${name} · ${title} · ${state} · ${theme} · ${viewport.width}×${viewport.height}`,
              images,
            ),
          )
          ;(pairs[id] ??= []).push(file)
        }
        process.stdout.write(`${name} ${combo} done\n`)
      }
    }

    let record = { inputs, examples: results, pairs }
    if (values.evidence) {
      let file = join(out, 'interactions.json')
      let existing = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
      existing[values.phase ?? 'fix'] = record
      writeFileSync(file, `${JSON.stringify(existing, null, 1)}\n`)
    } else writeFileSync(join(out, 'interactions.json'), `${JSON.stringify(record, null, 1)}\n`)
    process.stdout.write(`Wrote ${out}\n`)
  }
  await browser.close()
}

await run()
