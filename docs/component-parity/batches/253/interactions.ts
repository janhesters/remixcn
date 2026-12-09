// Scripts the same interactions on shadcn's Base UI pages and RemixCN's for
// batch #253: Input, Input Group, Input OTP and Textarea. The shared capture
// opens and closes triggers, which text controls don't have, so this script
// types into them: it hovers the first enabled text control, reaches it with
// Tab, reads the focus ring on its box (the control, its input group or the
// active OTP slot), types, and records the value, the box's size, whether the
// preview or the page moved and the transitions that ran. In an input group
// with an addon, it presses the first addon's text and records where focus
// went. Where the example has a popover or a menu, it opens it with the
// pointer, closes it with Escape and records where focus returned, for each
// trigger in turn.
// Where it has a form or a submit button, it counts the submits typing
// caused, fills the form with valid made-up values, submits it, records the
// fields each submit sent and the preview's status line, and resets it with its
// reset or Cancel button, with a screenshot after each.
// It records only animations on the example and its popups. It screenshots each changed
// state on both sites, side by side. It reaches external sites, so no check
// lane runs it.
//
// Usage: node docs/component-parity/batches/253/interactions.ts [--only input,textarea]
//   [--remixcn <origin> --ref <build>] [--out <dir> | --evidence <dir> --phase baseline|fix]
// With --out, it writes interactions.json and pairs/ there. With --evidence,
// such as docs/component-parity/evidence, it writes each component's steps
// under the phase's key of <component>/interactions.json and its pairs to
// <component>/interaction-pairs/, or <component>/baseline/interaction-pairs/
// for the baseline. Set PARITY_PHASE=baseline for the baseline's mapping.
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
const components = ['input', 'input-group', 'input-otp', 'textarea']

// A text control either site draws: an input that takes text, or a textarea.
const controlSelector =
  'input:not([type="file"]):not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([aria-hidden="true"]), textarea'
const ringProperties = ['outline-style', 'outline-width', 'outline-color', 'box-shadow', 'border-top-color']
const hoverProperties = ['background-color', 'border-top-color', 'box-shadow', 'cursor']
const sizeProperties = ['width', 'height']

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

/**
 * Marks the first enabled text control of the preview and the box that draws
 * its border and ring: its input group, the OTP slot that shows the caret, or
 * the control itself. Returns what it found.
 */
async function markControl(box: Locator) {
  return box.evaluate((element, selector) => {
    for (let old of document.querySelectorAll('[data-parity-control], [data-parity-box]')) {
      old.removeAttribute('data-parity-control')
      old.removeAttribute('data-parity-box')
    }
    let control = [...element.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(selector)].find(
      (candidate) => !candidate.disabled && !candidate.readOnly && candidate.getClientRects().length > 0,
    )
    if (!control) return null
    control.setAttribute('data-parity-control', '')
    let otp =
      control.closest('[data-input-otp-container]') ??
      control.closest('div[data-slot="input-otp"]') ??
      control.parentElement
    let slot = otp?.querySelector('[data-slot="input-otp-slot"]') ? otp : null
    let group = control.closest('[data-slot="input-group"]')
    let target = slot ? null : (group ?? control)
    target?.setAttribute('data-parity-box', '')
    let label =
      control.getAttribute('aria-label') ??
      (control as HTMLInputElement).labels?.[0]?.textContent ??
      control.getAttribute('placeholder') ??
      ''
    return {
      label: label.trim().replace(/\s+/g, ' ').slice(0, 60),
      tag: control.tagName.toLowerCase(),
      type: control.getAttribute('type') ?? (control.tagName === 'TEXTAREA' ? 'textarea' : 'text'),
      otp: Boolean(slot),
      group: Boolean(group),
      maxLength: (control as HTMLInputElement).maxLength,
    }
  }, controlSelector)
}

/** The box whose border and ring show focus: for an OTP, the slot that's active now, or the first slot. */
async function ringBox(page: Page, otp: boolean): Promise<Locator> {
  if (!otp) return page.locator('[data-parity-box]')
  await page.evaluate(() => {
    for (let old of document.querySelectorAll('[data-parity-box]')) old.removeAttribute('data-parity-box')
    let control = document.querySelector('[data-parity-control]')!
    let root =
      control.closest('[data-input-otp-container]') ??
      control.closest('div[data-slot="input-otp"]') ??
      control.parentElement!
    let slots = [...root.querySelectorAll('[data-slot="input-otp-slot"]')]
    let active = slots.find((slot) => slot.getAttribute('data-active') === 'true') ?? slots[0]
    active?.setAttribute('data-parity-box', '')
  })
  return page.locator('[data-parity-box]')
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

function changed(before: Record<string, string>, after: Record<string, string>) {
  return Object.fromEntries(
    Object.keys(before)
      .filter((property) => before[property] !== after[property])
      .map((property) => [property, `${before[property]} → ${after[property]}`]),
  )
}

// A popup the example opened, wherever the site renders it.
const popupSelector =
  '[popover]:popover-open, [role="menu"], [role="dialog"], [role="listbox"], [data-slot="popover-content"]'

/**
 * Runs an action and follows the preview each frame until it stays still,
 * naming the transitions and animations that ran on the example or on a popup
 * it opened. Animations elsewhere on the page, such as another example's
 * spinner, don't count.
 */
async function act(page: Page, box: Locator, run: () => Promise<void>) {
  let before = await box.evaluate((element) => ({ top: element.getBoundingClientRect().top, scroll: window.scrollY }))
  await run()
  let after = await box.evaluate(async (element, popupSelector) => {
    let animations = new Set<string>()
    let started = performance.now()
    let still = 0
    let last = ''
    let ours = (target: Element | null | undefined) =>
      Boolean(
        target &&
        (element.contains(target) ||
          [...document.querySelectorAll(popupSelector)].some(
            (popup) => popup.getClientRects().length > 0 && popup.contains(target),
          )),
      )
    while (performance.now() - started < 2000) {
      await new Promise((done) => requestAnimationFrame(done))
      for (let animation of document.getAnimations()) {
        let effect = animation.effect as KeyframeEffect | null
        if (!ours(effect?.target)) continue
        let kind = animation as Animation & { transitionProperty?: string; animationName?: string }
        animations.add(
          `${kind.transitionProperty ?? kind.animationName ?? 'animation'} ${effect?.getTiming().duration}ms`,
        )
      }
      let now = `${element.getBoundingClientRect().top}|${window.scrollY}`
      still = now === last ? still + 1 : 0
      last = now
      if (still >= 6 && performance.now() - started > 300) break
    }
    return { top: element.getBoundingClientRect().top, scroll: window.scrollY, animations: [...animations] }
  }, popupSelector)
  let round = (value: number) => Math.round(value * 10) / 10
  return {
    previewShift: round(after.top - before.top),
    scrollShift: round(after.scroll - before.scroll),
    animations: after.animations,
  }
}

type Shoot = (state: string) => Promise<void>

async function focusedLabel(page: Page) {
  return page.evaluate(() => {
    let element = document.activeElement
    if (!element || element === document.body) return 'body'
    let name =
      element.getAttribute('aria-label') ??
      (element as HTMLInputElement).labels?.[0]?.textContent ??
      element.getAttribute('placeholder') ??
      element.textContent ??
      ''
    return `${element.tagName.toLowerCase()} ${name.trim().replace(/\s+/g, ' ').slice(0, 40)}`
  })
}

/**
 * Opens each of the example's popover and menu triggers in turn with the
 * pointer, reads what it shows, closes it with Escape and reads where focus
 * went. The first trigger's screenshot is popup-open, the next popup-open-2.
 */
async function popup(page: Page, box: Locator, shoot: Shoot) {
  let triggers = box.locator('[aria-haspopup]:not([aria-haspopup="false"]), [aria-expanded]:not([role="combobox"])')
  let count = await triggers.count()
  if (count === 0) return 'not applicable: no popover or menu trigger'
  let records = []
  for (let index = 0; index < count; index++) {
    let trigger = triggers.nth(index)
    let name = (await trigger.getAttribute('aria-label')) ?? (await trigger.textContent())?.trim() ?? ''
    if (await trigger.isDisabled()) {
      records.push({ trigger: name, disabled: true })
      continue
    }
    let opened = await act(page, box, () => trigger.click())
    let expanded = await trigger.getAttribute('aria-expanded')
    let shown = await page.evaluate((popupSelector) => {
      let open = [...document.querySelectorAll(popupSelector)].find(
        (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden',
      )
      return open
        ? {
            role: open.getAttribute('role'),
            items: [...open.querySelectorAll('[role^="menuitem"], [role="option"]')].map((item) =>
              item.textContent?.trim(),
            ),
            text: open.textContent?.trim().replace(/\s+/g, ' ').slice(0, 80),
          }
        : null
    }, popupSelector)
    let focusWhileOpen = await focusedLabel(page)
    await shoot(index === 0 ? 'popup-open' : `popup-open-${index + 1}`)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(400)
    records.push({
      trigger: name,
      opened,
      expanded,
      shown,
      focusWhileOpen,
      afterEscape: { expanded: await trigger.getAttribute('aria-expanded'), focus: await focusedLabel(page) },
    })
  }
  return records
}

/** Counts every submit on the page from now on, notes whether the page's own code canceled it, and keeps the page where it is. */
async function watchSubmits(page: Page) {
  await page.evaluate(() => {
    let log: { form: string; submitter: string; fields: string[]; preventedByPage: boolean }[] = []
    Object.assign(window, { paritySubmits: log })
    window.addEventListener('submit', (event) => {
      let form = event.target as HTMLFormElement
      let submitter = (event as SubmitEvent).submitter
      log.push({
        form: form.id || form.getAttribute('action') || 'form',
        submitter: submitter ? `${submitter.tagName.toLowerCase()} ${submitter.textContent?.trim() ?? ''}` : 'none',
        fields: [...new FormData(form, submitter).keys()],
        preventedByPage: event.defaultPrevented,
      })
      event.preventDefault()
    })
  })
}

async function submits(page: Page) {
  return page.evaluate(() => (window as unknown as { paritySubmits: unknown[] }).paritySubmits.slice())
}

/** The values of the example's enabled text controls, by name. */
async function values(box: Locator) {
  return box.evaluate(
    (element, selector) =>
      [...element.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(selector)]
        .filter((control) => !control.disabled)
        .map(
          (control) => `${control.name || control.id || control.getAttribute('aria-label') || '?'}=${control.value}`,
        ),
    controlSelector,
  )
}

/**
 * Where the example has a form or a submit button: fills its text controls
 * with valid made-up values, presses its submit button and records each submit
 * and its fields, then presses its reset or Cancel button and records the
 * values it leaves.
 */
async function formStep(page: Page, box: Locator, shoot: Shoot) {
  let submit = box.locator('button[type="submit"], input[type="submit"], form button:not([type])').first()
  let reset = box
    .locator('button[type="reset"], input[type="reset"]')
    .or(box.getByRole('button', { name: /^(cancel|reset)$/i }))
    .first()
  let hasForm = (await box.locator('form').count()) > 0
  if (!hasForm && (await submit.count()) === 0) return 'not applicable: no form or submit button'

  await box.evaluate((element, selector) => {
    let sample = (control: HTMLInputElement | HTMLTextAreaElement) => {
      let type = control.getAttribute('type') ?? 'text'
      if (type === 'email') return 'ada@example.com'
      if (type === 'url') return 'https://example.com'
      if (type === 'number') return '1'
      if (type === 'tel') return '5550100'
      if (type === 'password') return 'correct-horse-9'
      if (control.maxLength > 0 && control.maxLength <= 8) return '1234567'.slice(0, control.maxLength)
      return 'Ada Lovelace'
    }
    for (let control of element.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(selector)) {
      if (control.disabled || control.readOnly || control.value !== '') continue
      let setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(control), 'value')!.set!
      setter.call(control, sample(control))
      control.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText' }))
    }
  }, controlSelector)
  await page.waitForTimeout(200)
  let filled = await values(box)
  let before = (await submits(page)).length
  let record: Record<string, unknown> = { filled }
  if ((await submit.count()) > 0 && !(await submit.isDisabled())) {
    record.submitButton = (await submit.textContent())?.trim()
    await submit.click()
    await page.waitForTimeout(400)
    record.submits = (await submits(page)).slice(before)
    record.valid = await box.evaluate((element) =>
      [...element.querySelectorAll('form')].map((form) => form.checkValidity()),
    )
    record.afterSubmit = await values(box)
    record.status = await box.evaluate(
      (element) => element.querySelector('[data-docs-example-status]')?.textContent?.trim() || null,
    )
    await shoot('submitted')
  } else record.submitButton = 'none'
  if ((await reset.count()) > 0) {
    record.resetButton = (await reset.textContent())?.trim() || (await reset.getAttribute('value'))
    await reset.click()
    await page.waitForTimeout(300)
    record.afterReset = await values(box)
    await shoot('reset')
  } else record.resetButton = 'none'
  record.url = new URL(page.url()).pathname
  return record
}

/** The scripted steps on one example of one site. */
async function interact(page: Page, box: Locator, shoot: Shoot, relocate: () => Promise<Locator>) {
  await box.scrollIntoViewIfNeeded()
  await watchSubmits(page)
  let control = await markControl(box)
  let steps: Record<string, unknown> = {}
  if (!control) {
    steps.popup = await popup(page, box, shoot)
    steps.form = await formStep(page, box, shoot)
    return { control: 'not applicable: no enabled text control', steps }
  }
  let input = page.locator('[data-parity-control]')
  let ring = await ringBox(page, control.otp)

  // Hover changes the box's look on some sites.
  let rest = await styles(ring, hoverProperties)
  await input.hover({ force: true })
  await page.waitForTimeout(300)
  steps.hover = changed(rest, await styles(ring, hoverProperties))
  await page.mouse.move(0, 0)

  // Tab from just before the example reaches the first enabled control or a button before it.
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await box.evaluate((element) => {
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    element.prepend(sentinel)
    sentinel.focus({ preventScroll: true })
  })
  let unfocused = await styles(ring, ringProperties)
  await page.keyboard.press('Tab')
  await page.waitForTimeout(400)
  steps.tab = await focusedLabel(page)
  await page.evaluate(() => document.querySelector('[data-parity-sentinel]')?.remove())
  await input.focus()
  await page.waitForTimeout(300)
  ring = await ringBox(page, control.otp)
  steps.ring = changed(unfocused, await styles(ring, ringProperties))
  await shoot('focus')

  // Typing: the value, the box's size and whether anything moved.
  let size = await styles(ring, sizeProperties)
  let text = control.otp ? '123456'.slice(0, control.maxLength > 0 ? control.maxLength : 6) : 'Hello 123'
  await input.evaluate((element: HTMLInputElement | HTMLTextAreaElement) => element.select())
  let typed = await act(page, box, () => page.keyboard.type(text, { delay: 20 }))
  if (control.tag === 'textarea') {
    let grown = await act(page, box, async () => {
      for (let line = 0; line < 4; line++) {
        await page.keyboard.press('Enter')
        await page.keyboard.type(`Line ${line + 2}`, { delay: 10 })
      }
    })
    steps.lines = { ...grown, size: changed(size, await styles(ring, sizeProperties)) }
  }
  steps.type = {
    text,
    value: await input.inputValue(),
    submitsWhileTyping: await submits(page),
    ...typed,
    size: changed(size, await styles(ring, sizeProperties)),
    ring: changed(unfocused, await styles(await ringBox(page, control.otp), ringProperties)),
  }
  await shoot('typed')
  if (control.otp) {
    await page.keyboard.press('Backspace')
    await page.waitForTimeout(200)
    steps.backspace = { value: await input.inputValue() }
  }

  // A press on an addon's text focuses the group's control. A group without
  // an addon, such as RemixCN's Custom control, has nothing to press.
  let addon = box.locator('[data-slot="input-group-addon"]').first()
  if (control.group && (await addon.count()) > 0) {
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    let point = await addon.evaluate((element) => {
      let interactive = element.querySelector('button, a, input, select, textarea, [tabindex]')
      let rect = element.getBoundingClientRect()
      let block = interactive?.getBoundingClientRect()
      // A spot in the addon away from any button in it.
      let x = block && block.left - rect.left < 6 ? rect.right - 3 : rect.left + 3
      return { x, y: rect.top + rect.height / 2 }
    })
    await page.mouse.click(point.x, point.y)
    await page.waitForTimeout(200)
    steps.addonPress = { focus: await focusedLabel(page) }
  }

  steps.popup = await popup(page, box, shoot)
  // The form step starts from the example's own values, not the typed ones.
  await page.reload({ waitUntil: 'networkidle' })
  await ready(page)
  await watchSubmits(page)
  steps.form = await formStep(page, await relocate(), shoot)
  return { control, steps }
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

async function ready(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'))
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
      : resolve(values.out ?? join(tmpdir(), 'parity-253'), name)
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
          await ready(page)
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
            await ready(page)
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
            let relocate = async () => (await preview(page, locate, 'data-parity-preview'))!
            results[example.id][combo][side] = await interact(page, box, shoot, relocate).catch((error: Error) => ({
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
