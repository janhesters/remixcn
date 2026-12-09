// Batch #235's Alert Dialog steps: on both sites, the same keys and clicks
// open and close each matched alert dialog, in light and dark at 1280×800 and
// 390×844. Each step records the open dialog's computed styles, roles and
// names, the hover state of its trigger, footer buttons and description links, its opening and
// closing frames, where focus lands, the Tab order inside, whether a press
// outside closes it, and where focus goes once Escape, Cancel or the action
// closes it.
// The window with the dialog open is kept as a side-by-side pair. It reaches
// external sites, so no check lane runs it.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/235/dialogs.ts <before|after> --out <dir> [--remixcn <origin> --ref <commit>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { specs } from '../../specs.ts'
import type { ExampleSpec, Locate } from '../../specs.ts'
import { beforeSpec } from './run.ts'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes = ['light', 'dark'] as const
const closings = ['escape', 'cancel', 'action', 'outside'] as const

const popup = '[data-slot="alert-dialog-content"]'
const parts: Record<string, string> = {
  popup: ':scope',
  header: '[data-slot="alert-dialog-header"]',
  media: '[data-slot="alert-dialog-media"]',
  icon: '[data-slot="alert-dialog-media"] svg',
  title: '[data-slot="alert-dialog-title"]',
  description: '[data-slot="alert-dialog-description"]',
  footer: '[data-slot="alert-dialog-footer"]',
  cancel: '[data-slot="alert-dialog-cancel"]',
  action: '[data-slot="alert-dialog-action"]',
}
const properties = [
  'width',
  'height',
  'border-radius',
  'padding',
  'gap',
  'font-size',
  'font-weight',
  'line-height',
  'text-align',
  'color',
  'background-color',
  'border-top',
  'box-shadow',
  'direction',
]

/** Marks the preview of an example, as capture.ts finds it: the first match after its heading, before the next one. */
async function locate(page: Page, where: Locate) {
  return page.evaluate(({ selector, heading }) => {
    let anchor = heading ? document.getElementById(heading) : null
    if (heading && !anchor) return false
    let level = (element: Element) => Number(/^H([1-6])$/.exec(element.tagName)?.[1] ?? 7)
    let end = anchor
      ? [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].find(
          (candidate) =>
            anchor.compareDocumentPosition(candidate) & Node.DOCUMENT_POSITION_FOLLOWING &&
            level(candidate) <= level(anchor),
        )
      : undefined
    let found = [...document.querySelectorAll(selector)].find(
      (element) =>
        (!anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        (!end || end.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING),
    )
    for (let old of document.querySelectorAll('[data-parity-preview]')) old.removeAttribute('data-parity-preview')
    found?.setAttribute('data-parity-preview', '')
    return Boolean(found)
  }, where)
}

const label = (page: Page) =>
  page.evaluate(() => {
    let element = document.activeElement
    if (!element || element === document.body) return 'body'
    let slot = element.getAttribute('data-slot')
    let text = (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)
    let inside = Boolean(element.closest('[data-slot="alert-dialog-content"], dialog[open]'))
    return `${element.tagName.toLowerCase()}${slot ? `[${slot}]` : ''} "${text}"${inside ? ' in dialog' : ''}`
  })

const isOpen = (page: Page) =>
  page.evaluate((popup) => [...document.querySelectorAll(popup)].some((element) => element.checkVisibility()), popup)

async function waitOpen(page: Page, open: boolean) {
  await page.waitForFunction(
    ({ popup, open }) => [...document.querySelectorAll(popup)].some((element) => element.checkVisibility()) === open,
    { popup, open },
    { timeout: 5000 },
  )
  await page.waitForTimeout(400)
}

const overlay = '[data-slot="alert-dialog-overlay"], [data-slot="alert-dialog-backdrop"]'
const hoverProperties = ['color', 'background-color', 'border-top', 'box-shadow', 'text-decoration-line', 'cursor']

/**
 * Waits until no transition or animation runs on the element or inside it,
 * such as a button's background going back once the mouse left it, so the
 * next step's trace starts from a still page.
 */
async function settle(element: Locator) {
  await element.evaluate(
    (element) =>
      new Promise<void>((done, fail) => {
        let started = performance.now()
        let check = () => {
          if (!element.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running')) done()
          else if (performance.now() - started > 5000) fail(new Error('Its animations still run after 5s'))
          else requestAnimationFrame(check)
        }
        check()
      }),
  )
}

/** A control's styles at rest and while the mouse is over it, with the ones the hover changed, once they settled. */
async function hover(page: Page, control: Locator) {
  let read = () =>
    control.evaluate((element, properties) => {
      let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
      let rgb = (color: string) => {
        canvas.clearRect(0, 0, 1, 1)
        canvas.fillStyle = '#00000000'
        canvas.fillStyle = color
        canvas.fillRect(0, 0, 1, 1)
        let [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
        return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
      }
      let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color|light-dark)\((?:[^()]|\([^()]*\))*\)/g
      let computed = getComputedStyle(element)
      return Object.fromEntries(
        properties.map((property) => [
          property,
          computed.getPropertyValue(property).replace(colors, (color) => rgb(color)),
        ]),
      )
    }, hoverProperties)
  await page.mouse.move(1, 1)
  await page.waitForTimeout(300)
  let rest = await read()
  await control.hover()
  await page.waitForTimeout(300)
  let hovered = await read()
  await page.mouse.move(1, 1)
  await settle(control)
  return {
    control: (await control.innerText()).trim(),
    rest,
    changed: Object.fromEntries(Object.entries(hovered).filter(([property, value]) => rest[property] !== value)),
  }
}

/**
 * Starts recording, frame by frame for 700ms, the opacity, transform and scale of the
 * dialog, its overlay and its ::backdrop, and every animation or transition
 * that runs on them, with its timing. Collect it with `finishTrace`.
 */
async function startTrace(page: Page) {
  await page.evaluate(
    ({ popup, overlay }) => {
      let started = performance.now()
      let frames: { at: number; parts: Record<string, string> }[] = []
      let seen = new Map<string, Record<string, unknown>>()
      let read = () => {
        let dialog = [...document.querySelectorAll(popup)].find((element) => element.isConnected) as Element | undefined
        let shown = [...document.querySelectorAll(popup)].find((element) => element.checkVisibility()) ?? dialog
        let cover = [...document.querySelectorAll(overlay)].find((element) => element.checkVisibility())
        let host = shown?.closest('dialog') ?? null
        let parts: Record<string, string> = {}
        let style = (name: string, element: Element | null | undefined, pseudo?: string) => {
          if (!element) return
          let computed = getComputedStyle(element, pseudo)
          parts[name] =
            `opacity ${computed.opacity}; transform ${computed.transform}; scale ${computed.scale}; visible ${element.checkVisibility()}`
        }
        style('popup', shown)
        style('overlay', cover)
        if (host) style('backdrop', host, '::backdrop')
        frames.push({ at: Math.round(performance.now() - started), parts })
        for (let animation of document.getAnimations()) {
          let effect = animation.effect as KeyframeEffect | null
          let target = effect?.target
          if (!target || !(shown?.contains(target) || target.contains(shown ?? null) || cover === target)) continue
          let name =
            (animation as CSSAnimation).animationName ??
            (animation as CSSTransition).transitionProperty ??
            'script animation'
          let timing = effect!.getTiming()
          let where =
            target === shown
              ? 'popup'
              : target === cover
                ? 'overlay'
                : ((target as Element).getAttribute('data-slot') ?? target.tagName.toLowerCase())
          let key = `${where} ${effect!.pseudoElement ?? ''} ${name}`
          if (!seen.has(key))
            seen.set(key, {
              on: `${where}${effect!.pseudoElement ?? ''}`,
              kind: animation.constructor.name,
              name,
              duration: timing.duration,
              delay: timing.delay,
              easing: timing.easing,
              firstSeenAt: Math.round(performance.now() - started),
            })
        }
      }
      ;(window as unknown as { parityTrace: Promise<unknown> }).parityTrace = new Promise((done) => {
        let tick = () => {
          read()
          if (performance.now() - started < 700) requestAnimationFrame(tick)
          else {
            let changes = frames.filter(
              (frame, index) => index === 0 || JSON.stringify(frame.parts) !== JSON.stringify(frames[index - 1]!.parts),
            )
            done({ frames: frames.length, changes, animations: [...seen.values()] })
          }
        }
        tick()
      })
    },
    { popup, overlay },
  )
}

const finishTrace = (page: Page) =>
  page.evaluate(() => (window as unknown as { parityTrace: Promise<unknown> }).parityTrace)

/** The open dialog's measured parts, roles, names and how they point at each other. */
async function measureOpen(page: Page) {
  return page.evaluate(
    ({ popup, parts, properties }) => {
      let dialog = [...document.querySelectorAll(popup)].find((element) => element.checkVisibility())!
      let canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
      let rgb = (color: string) => {
        canvas.clearRect(0, 0, 1, 1)
        canvas.fillStyle = '#00000000'
        canvas.fillStyle = color
        canvas.fillRect(0, 0, 1, 1)
        let [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
        return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
      }
      let colors = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color|light-dark)\((?:[^()]|\([^()]*\))*\)/g
      let styles = Object.fromEntries(
        Object.entries(parts).map(([name, selector]) => {
          let part = selector === ':scope' ? dialog : dialog.querySelector(selector)
          if (!part) return [name, null]
          let computed = getComputedStyle(part)
          return [
            name,
            Object.fromEntries(
              properties.map((property) => [
                property,
                computed.getPropertyValue(property).replace(colors, (color) => rgb(color)),
              ]),
            ),
          ]
        }),
      )
      let text = (id: string | null) =>
        (id ?? '')
          .split(/\s+/)
          .map((part) => document.getElementById(part)?.textContent?.trim() ?? '')
          .join(' ')
          .trim()
      let named = dialog.closest('[role="alertdialog"]') ?? dialog
      let box = dialog.getBoundingClientRect()
      return {
        styles,
        tag: named.tagName.toLowerCase(),
        role: named.getAttribute('role'),
        modal: named.getAttribute('aria-modal') ?? (named.matches('dialog:modal') ? 'modal dialog' : null),
        name: text(named.getAttribute('aria-labelledby')),
        description: text(named.getAttribute('aria-describedby')),
        box: {
          x: Math.round(box.x),
          y: Math.round(box.y),
          width: Math.round(box.width),
          height: Math.round(box.height),
        },
        footerOrder: [...dialog.querySelectorAll('[data-slot="alert-dialog-footer"] button')].map((button) => ({
          text: button.textContent?.trim(),
          x: Math.round(button.getBoundingClientRect().x),
          y: Math.round(button.getBoundingClientRect().y),
        })),
      }
    },
    { popup, parts, properties },
  )
}

async function step(page: Page, trigger: Locator, closing: (typeof closings)[number]) {
  await trigger.focus()
  await page.keyboard.press('Enter')
  await waitOpen(page, true)
  let focusOnOpen = await label(page)
  let tabs: string[] = []
  if (closing === 'escape') {
    for (let press = 0; press < 3; press++) {
      await page.keyboard.press('Tab')
      tabs.push(await label(page))
    }
  }
  let dialog = page.locator(popup).filter({ visible: true })
  if (closing === 'escape') await page.keyboard.press('Escape')
  if (closing === 'cancel') await dialog.locator('[data-slot="alert-dialog-cancel"]').click()
  if (closing === 'action') await dialog.locator('[data-slot="alert-dialog-action"]').click()
  if (closing === 'outside') await page.mouse.click(4, 4)
  await page.waitForTimeout(500)
  let open = await isOpen(page)
  if (open) {
    await page.keyboard.press('Escape')
    await waitOpen(page, false)
  }
  return {
    closing,
    focusOnOpen,
    tabs,
    stayedOpen: open,
    focusAfter: await label(page),
    focusBackOnTrigger: await trigger.evaluate((element) => element === document.activeElement),
  }
}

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
      if (left) context.drawImage(left, 0, head)
      else context.fillText('No counterpart', 12, head + 64)
      if (right) context.drawImage(right, width(left) + gap, head)
      else context.fillText('No counterpart', width(left) + gap + 12, head + 64)
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1]!, 'base64')
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string' },
      remixcn: { type: 'string' },
      ref: { type: 'string' },
    },
  })
  let when = positionals[0]
  if (when !== 'before' && when !== 'after') throw new Error('Name before or after')
  if (!values.out) throw new Error('Name the output folder with --out')
  if (when === 'after' && (!values.remixcn || !values.ref))
    throw new Error('An after capture needs the preview origin, --remixcn, and the commit it built, --ref')
  let origin = when === 'after' ? values.remixcn! : 'https://remixcn.com'
  let base = specs.find((spec) => spec.name === 'alert-dialog')!
  let spec = when === 'before' ? beforeSpec(base) : base
  let out = resolve(values.out!)
  mkdirSync(join(out, 'pairs'), { recursive: true })
  let urls: Record<Side, string> = {
    shadcn: new URL(spec.shadcnPath, 'https://ui.shadcn.com').href,
    remixcn: new URL(spec.remixcnPath, origin).href,
  }
  let browser = await chromium.launch()
  let examples: (ExampleSpec & { combos: Record<string, unknown> })[] = spec.examples
    .filter((example) => example.shadcn)
    .map((example) => ({ ...example, combos: {} }))
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    urls,
    remixcnBuild: when === 'after' ? values.ref : 'the deployed site',
    reducedMotion: 'no-preference',
    transitions:
      "From the click that opens a dialog and the Escape that closes it, 700ms of frames: the opacity, transform and scale of the dialog, its overlay and its ::backdrop whenever one changes, and each animation or transition running on them, with its duration, delay and easing. The Escape trace starts once no transition runs in the dialog, so the footer buttons' hover-out stays out of it; runningBeforeEscape counts what still ran, 0 when it settled.",
    hovers:
      "The trigger before it opens, and the cancel and action buttons and each link in the description of the open dialog, such as Destructive's Settings link, each read at rest with the mouse in the window corner, then 300ms after the mouse moved over it: color, background, top border, box shadow, underline and cursor. After each hover, the mouse goes back to the corner and the capture waits until no transition runs on the control.",
    steps:
      'Each trigger is focused and opened with Enter, once per closing: Escape after three Tabs, a click on Cancel, a click on the action, and a click at the window corner, outside the dialog.',
  }
  try {
    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        let shots = new Map<string, Partial<Record<Side, Buffer>>>()
        let owners = new Map<string, (typeof examples)[number]>()
        for (let side of sides) {
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          let page = await context.newPage()
          await page.goto(urls[side], { waitUntil: 'networkidle' })
          await page.evaluate(() => document.fonts.ready)
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          for (let example of examples) {
            let where = example[side]
            let result: Record<string, unknown> = { found: false }
            ;(example.combos[combo] ??= {}) as Record<string, unknown>
            ;(example.combos[combo] as Record<string, unknown>)[side] = result
            if (!where || !(await locate(page, where))) continue
            let triggers = page.locator('[data-parity-preview] button[aria-haspopup="dialog"]')
            let count = await triggers.count()
            let opened = []
            for (let index = 0; index < count; index++) {
              let trigger = page.locator('[data-parity-preview] button[aria-haspopup="dialog"]').nth(index)
              await trigger.scrollIntoViewIfNeeded()
              let triggerLabel = (await trigger.innerText()).trim()
              let triggerHover = await hover(page, trigger)
              await startTrace(page)
              await trigger.click()
              let opening = await finishTrace(page)
              await waitOpen(page, true)
              let measured = await measureOpen(page)
              let png = await page.screenshot({ animations: 'disabled' })
              let key = index === 0 ? example.id : `${example.id}-${index + 1}`
              owners.set(key, example)
              shots.set(key, { ...shots.get(key), [side]: png })
              let shown = page.locator(popup).filter({ visible: true })
              let controlHovers = []
              for (let slot of ['alert-dialog-cancel', 'alert-dialog-action'])
                controlHovers.push(await hover(page, shown.locator(`[data-slot="${slot}"]`).first()))
              let links = shown.locator('[data-slot="alert-dialog-description"] a')
              let linkHovers = []
              for (let link = 0; link < (await links.count()); link++)
                linkHovers.push(await hover(page, links.nth(link)))
              // The footer's hover-out has settled in hover(); this holds for the whole dialog.
              await settle(shown)
              let runningBeforeEscape = await shown.evaluate(
                (element) =>
                  element.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running')
                    .length,
              )
              await startTrace(page)
              await page.keyboard.press('Escape')
              let closing = await finishTrace(page)
              await waitOpen(page, false)
              let steps = []
              for (let closing of closings) steps.push(await step(page, trigger, closing))
              opened.push({
                trigger: triggerLabel,
                ...measured,
                hovers: { trigger: triggerHover, controls: controlHovers, links: linkHovers },
                transitions: { opening, closing: { runningBeforeEscape, ...(closing as object) } },
                steps,
              })
              if (!(await locate(page, where))) break
            }
            Object.assign(result, { found: true, opened })
          }
          await context.close()
        }
        for (let [id, images] of shots) {
          let example = owners.get(id)!
          let file = `pairs/${id}-${combo}-open.webp`
          writeFileSync(
            join(out, file),
            await pair(
              browser,
              `alert-dialog · ${example.title} · open · ${theme} · ${viewport.width}×${viewport.height}`,
              images,
            ),
          )
          let combos = example.combos[combo] as Record<string, unknown>
          combos.pairs = [...((combos.pairs as string[] | undefined) ?? []), file]
        }
        process.stdout.write(`${combo} done\n`)
      }
    }
  } finally {
    await browser.close()
  }
  writeFileSync(
    join(out, 'dialogs.json'),
    `${JSON.stringify({ component: 'alert-dialog', inputs, examples }, null, 1)}\n`,
  )
  process.stdout.write(`Wrote ${out}\n`)
}

await run()
