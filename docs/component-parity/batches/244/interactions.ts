// Batch #244's scripted steps that the capture can't run, on both sites alike:
// Card's spacing picker by pointer and by keyboard, with the Tab stops from
// the start of its preview, the edge-to-edge terms that scroll, the login link's
// hover, every Card footer's markup and look, and the Skeleton pulse and
// Spinner turn with and without reduced motion. It screenshots each changed state side by side. It reaches external
// sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/244/interactions.ts --evidence docs/component-parity/evidence
//   --phase baseline|fix [--remixcn <origin> --ref <commit>] [--only card,footers,skeleton,spinner]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const

interface Target {
  /** The reference's preview: the first match of the selector after the heading, or on the page. */
  shadcn: { selector: string; heading?: string }
  /** RemixCN's example, by export, for each phase. A missing one has no counterpart. */
  remixcn: { baseline?: string; fix?: string }
}

const preview = (heading?: string, selector = '.preview') => ({ selector, heading })

const pages = {
  card: { shadcn: '/docs/components/base/card', remixcn: '/docs/components/card/' },
  skeleton: { shadcn: '/docs/components/base/skeleton', remixcn: '/docs/components/skeleton/' },
  spinner: { shadcn: '/docs/components/base/spinner', remixcn: '/docs/components/spinner/' },
}

const targets = {
  spacing: { shadcn: preview('spacing'), remixcn: { fix: 'CardSpacing' } },
  demo: { shadcn: preview(), remixcn: { baseline: 'CardWithForm', fix: 'CardDemo' } },
  edge: {
    shadcn: preview('spacing', '.preview:has(.overflow-y-scroll)'),
    remixcn: { baseline: 'CardEdgeToEdge', fix: 'CardEdgeToEdge' },
  },
  skeleton: { shadcn: preview(), remixcn: { baseline: 'SkeletonAvatar', fix: 'SkeletonDemo' } },
  spinner: { shadcn: preview(), remixcn: { baseline: 'SpinnerSizes', fix: 'SpinnerDemo' } },
} satisfies Record<string, Target>

let { values } = parseArgs({
  options: {
    evidence: { type: 'string', default: 'docs/component-parity/evidence' },
    phase: { type: 'string', default: 'baseline' },
    remixcn: { type: 'string', default: 'https://remixcn.com' },
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    ref: { type: 'string' },
    only: { type: 'string' },
  },
})
const phase = values.phase === 'fix' ? 'fix' : 'baseline'
const evidence = resolve(values.evidence!)
const only = values.only?.split(',')

async function open(
  browser: Browser,
  side: Side,
  component: keyof typeof pages,
  viewport: (typeof viewports)[number],
  reducedMotion: 'reduce' | 'no-preference' = 'no-preference',
) {
  let context = await browser.newContext({ viewport, deviceScaleFactor: 1, colorScheme: 'light', reducedMotion })
  let page = await context.newPage()
  let origin = side === 'shadcn' ? values.shadcn! : values.remixcn!
  await page.goto(new URL(pages[component][side], origin).href, { waitUntil: 'networkidle' })
  return page
}

/** The preview of a target on a side, or null when that side has no counterpart in this phase. */
async function locate(page: Page, side: Side, target: Target): Promise<Locator | null> {
  if (side === 'remixcn') {
    let name = target.remixcn[phase]
    if (!name) return null
    let found = page.locator(`[data-docs-example="${name}"] [data-docs-preview]`)
    await found.waitFor()
    await page.waitForFunction((name) => !document.querySelector(`[data-docs-example="${name}"] [inert]`), name)
    return found
  }
  let { selector, heading } = target.shadcn
  let marked = await page.evaluate(
    ({ selector, heading }) => {
      let anchor = heading ? document.getElementById(heading) : null
      let found = [...document.querySelectorAll(selector)].find(
        (element) => !anchor || anchor.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
      )
      found?.setAttribute('data-parity-step', '')
      return Boolean(found)
    },
    { selector, heading },
  )
  return marked ? page.locator('[data-parity-step]').first() : null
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
      for (let [image, x] of [
        [left, 0],
        [right, width(left) + gap],
      ] as const) {
        if (image) context.drawImage(image, x, head)
        else context.fillText('No counterpart', x + 12, head + 64)
      }
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, images },
  )
  await page.close()
  return Buffer.from(data.split(',')[1], 'base64')
}

const pairsFolder = (component: string) =>
  join(evidence, component, phase === 'baseline' ? 'baseline' : '', 'interaction-pairs')

async function writePair(
  browser: Browser,
  component: string,
  name: string,
  caption: string,
  shots: Partial<Record<Side, Buffer>>,
) {
  mkdirSync(pairsFolder(component), { recursive: true })
  let file = join(pairsFolder(component), `${name}.webp`)
  writeFileSync(file, await pair(browser, caption, shots))
  return join(phase === 'baseline' ? 'baseline' : '', 'interaction-pairs', `${name}.webp`)
}

/** Picks each spacing on the picker and reads the card's padding, the header's inline padding and the pressed item. */
async function spacing(browser: Browser, viewport: (typeof viewports)[number]) {
  let options = ['16px', '20px', '24px', '32px']
  let result: Record<string, unknown> = {}
  let shots: Record<string, Partial<Record<Side, Buffer>>> = {}
  for (let side of sides) {
    let page = await open(browser, side, 'card', viewport)
    let found = await locate(page, side, targets.spacing)
    if (!found) {
      result[side] = { notApplicable: 'no spacing picker in this build: RemixCN showed a fixed custom spacing' }
      await page.context().close()
      continue
    }
    let steps = []
    for (let option of options) {
      await found.getByRole('button', { name: option, exact: true }).click()
      await page.waitForTimeout(150)
      let read = await found.evaluate((element) => {
        let card = element.querySelector('[data-slot="card"]')!
        let header = card.querySelector('[data-slot="card-header"]')!
        let pressed = [...element.querySelectorAll('[aria-pressed="true"], [data-pressed]')].map((item) =>
          item.textContent?.trim(),
        )
        return {
          cardPaddingTop: getComputedStyle(card).paddingTop,
          cardGap: getComputedStyle(card).rowGap,
          headerPaddingInline: getComputedStyle(header).paddingLeft,
          cardHeight: Math.round(card.getBoundingClientRect().height),
          pressed,
        }
      })
      steps.push({ option, ...read })
      if (option === '32px') (shots['32px'] ??= {})[side] = await found.screenshot()
    }
    result[side] = { ran: `clicked ${options.join(', ')} in order`, steps }
    await page.context().close()
  }
  let pairs = shots['32px']
    ? {
        '32px': await writePair(
          browser,
          'card',
          `spacing-${viewport.name}-32px`,
          `card · Spacing · 32px picked · ${viewport.width}×${viewport.height}`,
          shots['32px'],
        ),
      }
    : {}
  return { ...result, pairs }
}

/**
 * Starts focus on the whole preview itself, so the picker counts too, and
 * records each Tab stop inside it. Then it tabs to the picker again, moves
 * one item on with the arrow key, presses Space, and reads what's pressed
 * and the card's padding.
 */
async function spacingKeyboard(browser: Browser, viewport: (typeof viewports)[number]) {
  let result: Record<string, unknown> = {}
  let shots: Partial<Record<Side, Buffer>> = {}
  for (let side of sides) {
    let page = await open(browser, side, 'card', viewport)
    let found = await locate(page, side, targets.spacing)
    if (!found) {
      result[side] = { notApplicable: 'no spacing picker in this build: RemixCN showed a fixed custom spacing' }
      await page.context().close()
      continue
    }
    let begin = () =>
      found.evaluate((element) => {
        element.setAttribute('tabindex', '-1')
        ;(element as HTMLElement).focus()
      })
    let focused = () =>
      found.evaluate((element) => {
        let active = document.activeElement
        if (!active || active === element || !element.contains(active)) return null
        let name = active.getAttribute('aria-label') ?? active.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40)
        let role = active.getAttribute('role')
        return `${active.localName}${role ? `[${role}]` : ''} "${name}"`
      })
    await begin()
    let order = []
    for (let stop = 0; stop < 16; stop++) {
      await page.keyboard.press('Tab')
      let name = await focused()
      if (!name) break
      order.push(name)
    }
    await begin()
    await page.keyboard.press('Tab')
    let first = await focused()
    await page.keyboard.press('ArrowRight')
    let moved = await focused()
    await page.keyboard.press('Space')
    await page.waitForTimeout(150)
    let read = await found.evaluate((element) => {
      let card = element.querySelector('[data-slot="card"]')!
      return {
        pressed: [...element.querySelectorAll('[aria-pressed="true"], [data-pressed]')].map((item) =>
          item.textContent?.trim(),
        ),
        cardPaddingTop: getComputedStyle(card).paddingTop,
      }
    })
    await found.evaluate((element) => element.removeAttribute('tabindex'))
    shots[side] = await found.screenshot()
    result[side] = {
      ran: 'Tab through the preview, then Tab, ArrowRight and Space on the picker',
      order,
      first,
      moved,
      ...read,
    }
    await page.context().close()
  }
  let pairs = {
    keyboard: await writePair(
      browser,
      'card',
      `spacing-keyboard-${viewport.name}`,
      `card · Spacing · picked by keyboard · ${viewport.width}×${viewport.height}`,
      shots,
    ),
  }
  return { ...result, pairs }
}

/** Hovers the login form's link and reads its underline before and after. */
async function linkHover(browser: Browser, viewport: (typeof viewports)[number]) {
  let result: Record<string, unknown> = {}
  let shots: Partial<Record<Side, Buffer>> = {}
  for (let side of sides) {
    let page = await open(browser, side, 'card', viewport)
    let found = (await locate(page, side, targets.demo))!
    let link = found.locator('[data-slot="card-content"] a').first()
    if (!(await link.count())) {
      result[side] = { notApplicable: 'the lead card has no link' }
      shots[side] = await found.screenshot()
      await page.context().close()
      continue
    }
    let read = () => link.evaluate((element) => getComputedStyle(element).textDecorationLine)
    let before = await read()
    await link.hover()
    await page.waitForTimeout(200)
    let after = await read()
    shots[side] = await found.screenshot()
    result[side] = { ran: 'hovered "Forgot your password?"', before, after }
    await page.context().close()
  }
  let pairs = {
    hover: await writePair(
      browser,
      'card',
      `link-hover-${viewport.name}`,
      `card · Lead preview · link hovered · ${viewport.width}×${viewport.height}`,
      shots,
    ),
  }
  return { ...result, pairs }
}

/** Focuses the edge-to-edge content that scrolls, scrolls it by the wheel, and reads where it and the card sit. */
async function edgeScroll(browser: Browser, viewport: (typeof viewports)[number]) {
  let result: Record<string, unknown> = {}
  let shots: Partial<Record<Side, Buffer>> = {}
  for (let side of sides) {
    let page = await open(browser, side, 'card', viewport)
    let found = (await locate(page, side, targets.edge))!
    await found.scrollIntoViewIfNeeded()
    let box = found.locator('[data-slot="card-content"] > *').first()
    let scrolls = await box.evaluate((element) => element.scrollHeight > element.clientHeight)
    if (!scrolls) {
      result[side] = { notApplicable: "the edge-to-edge content doesn't scroll" }
      shots[side] = await found.screenshot()
      await page.context().close()
      continue
    }
    let read = () =>
      box.evaluate((element) => ({
        scrollTop: Math.round(element.scrollTop),
        cardTop: Math.round(element.closest('[data-slot="card"]')!.getBoundingClientRect().top),
        pageScroll: Math.round(window.scrollY),
      }))
    let focusable = await box.evaluate((element) => (element as HTMLElement).tabIndex >= 0)
    let before = await read()
    let { x, y, width, height } = (await box.boundingBox())!
    await page.mouse.move(x + width / 2, y + height / 2)
    await page.mouse.wheel(0, 200)
    await page.waitForTimeout(400)
    let after = await read()
    shots[side] = await found.screenshot()
    result[side] = { ran: 'wheel 200px down over the terms', focusable, before, after }
    await page.context().close()
  }
  let pairs = {
    scrolled: await writePair(
      browser,
      'card',
      `edge-scroll-${viewport.name}`,
      `card · Edge to edge · scrolled 200px · ${viewport.width}×${viewport.height}`,
      shots,
    ),
  }
  return { ...result, pairs }
}

/**
 * Lists every Card footer in the page's previews, in page order, with its
 * attributes, apart from class and style, and the computed styles that draw
 * it, so a markup difference can be checked against the footer's look.
 */
async function footers(browser: Browser, viewport: (typeof viewports)[number]) {
  let result: Record<string, unknown> = {}
  for (let side of sides) {
    let page = await open(browser, side, 'card', viewport)
    let previews = side === 'shadcn' ? '.preview' : '[data-docs-preview]'
    if (side === 'remixcn') await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
    result[side] = await page.evaluate((previews) => {
      let all = [...document.querySelectorAll(previews)]
      return all.flatMap((preview, index) =>
        [...preview.querySelectorAll('[data-slot="card-footer"]')].map((footer) => {
          let style = getComputedStyle(footer)
          return {
            preview: index,
            example: preview.closest('[data-docs-example]')?.getAttribute('data-docs-example') ?? null,
            attributes: footer
              .getAttributeNames()
              .filter((name) => name !== 'class' && name !== 'style')
              .sort()
              .map((name) => `${name}="${footer.getAttribute(name)}"`),
            styles: {
              padding: style.padding,
              borderTop: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
              backgroundColor: style.backgroundColor,
              display: style.display,
              gap: style.gap,
            },
          }
        }),
      )
    }, previews)
    await page.context().close()
  }
  return result
}

/** Reads a part's animation with and without reduced motion. */
async function animation(browser: Browser, component: 'skeleton' | 'spinner', target: Target, part: string) {
  let result: Record<string, unknown> = {}
  for (let side of sides) {
    let reads: Record<string, unknown> = {}
    for (let motion of ['no-preference', 'reduce'] as const) {
      let page = await open(browser, side, component, viewports[0], motion)
      let found = await locate(page, side, target)
      reads[motion] = found
        ? await found.evaluate((element, part) => {
            let shown = element.querySelector(part)!
            let style = getComputedStyle(shown)
            return {
              name: style.animationName,
              duration: style.animationDuration,
              timing: style.animationTimingFunction,
              iterations: style.animationIterationCount,
              running: shown.getAnimations().some((running) => running.playState === 'running'),
            }
          }, part)
        : null
      await page.context().close()
    }
    result[side] = reads
  }
  return result
}

async function run() {
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless`,
    phase,
    urls: { shadcn: values.shadcn, remixcn: values.remixcn },
    remixcnBuild: values.ref ?? 'the deployed site',
    theme: 'light, prefers-color-scheme',
    viewports,
  }
  let write = (component: string, steps: Record<string, unknown>) => {
    let file = join(evidence, component, 'interactions.json')
    let all: Record<string, unknown> = {}
    try {
      all = JSON.parse(readFileSync(file, 'utf8'))
    } catch {}
    all[phase] = { inputs, steps }
    mkdirSync(join(evidence, component), { recursive: true })
    writeFileSync(file, `${JSON.stringify(all, null, 2)}\n`)
    console.log(`Wrote ${file} (${phase})`)
  }
  if (!only || only.includes('card')) {
    let steps: Record<string, unknown> = {}
    for (let viewport of viewports) {
      steps[viewport.name] = {
        spacing: await spacing(browser, viewport),
        spacingKeyboard: await spacingKeyboard(browser, viewport),
        linkHover: await linkHover(browser, viewport),
        edgeScroll: await edgeScroll(browser, viewport),
      }
    }
    write('card', steps)
  }
  if (!only || only.includes('card') || only.includes('footers')) {
    let read: Record<string, unknown> = {}
    for (let viewport of viewports) read[viewport.name] = await footers(browser, viewport)
    let file = join(evidence, 'card', 'footers.json')
    let all: Record<string, unknown> = {}
    try {
      all = JSON.parse(readFileSync(file, 'utf8'))
    } catch {}
    all[phase] = { inputs, footers: read }
    writeFileSync(file, `${JSON.stringify(all, null, 2)}\n`)
    console.log(`Wrote ${file} (${phase})`)
  }
  if (!only || only.includes('skeleton')) {
    write('skeleton', { pulse: await animation(browser, 'skeleton', targets.skeleton, '[data-slot="skeleton"]') })
  }
  if (!only || only.includes('spinner')) {
    write('spinner', {
      turn: await animation(browser, 'spinner', targets.spinner, '[data-slot="spinner"], svg[role="status"]'),
    })
  }
  await browser.close()
}

await run()
