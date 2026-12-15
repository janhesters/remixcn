// Records the controls around each RTL example on shadcn's Base UI pages and
// RemixCN's for batch #252: Hover Card, Popover and Tooltip. The reference's
// docs frame its RTL previews with a language select and a note about the
// translation, outside the preview, where the shared capture and
// interactions.ts don't look. For each RTL example this script lists the
// frame's controls outside the preview, the select's options and its choice,
// the note the Toggle button opens, the frame's Tab order, and the preview's
// direction, language and trigger labels before and after choosing English.
// It reaches external sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/252/rtl-controls.ts [--remixcn <origin> --ref <build>]
//   [--evidence <dir>]
// With --evidence, such as docs/component-parity/evidence, it writes
// <component>/rtl-controls.json there; otherwise it prints the result.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

type Side = 'shadcn' | 'remixcn'

const plan = [
  {
    component: 'hover-card',
    paths: { shadcn: '/docs/components/base/hover-card', remixcn: '/docs/components/hover-card/' },
    remixcn: 'HoverCardRtl',
    trigger: '[data-slot="hover-card-trigger"], [data-slot="button"]',
  },
  {
    component: 'popover',
    paths: { shadcn: '/docs/components/base/popover', remixcn: '/docs/components/popover/' },
    remixcn: 'PopoverRtl',
    trigger: '[data-slot="popover-trigger"], [data-slot="button"]',
  },
  {
    component: 'tooltip',
    paths: { shadcn: '/docs/components/base/tooltip', remixcn: '/docs/components/tooltip/' },
    remixcn: 'TooltipRtl',
    trigger: '[data-slot="tooltip-trigger"], [data-slot="button"]',
  },
] as const

const focusable = 'button, a[href], input:not([type="hidden"]), select, textarea, summary, [tabindex]'

/** Marks the RTL example's frame and preview, and returns the frame. */
async function frame(page: Page, side: Side, name: string): Promise<{ frame: Locator; preview: Locator } | null> {
  let found = await page.evaluate(
    ({ side, name }) => {
      for (let old of document.querySelectorAll('[data-parity-frame], [data-parity-preview]')) {
        old.removeAttribute('data-parity-frame')
        old.removeAttribute('data-parity-preview')
      }
      let frame: Element | null
      let preview: Element | null
      if (side === 'shadcn') {
        let anchor = document.getElementById('rtl')
        preview = anchor
          ? ([...document.querySelectorAll('.preview')].find(
              (element) => anchor!.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
            ) ?? null)
          : null
        frame = preview?.closest('[data-slot="component-preview"]') ?? null
      } else {
        frame = document.querySelector(`[data-docs-example="${name}"]`)
        preview = frame?.querySelector('[data-docs-preview]') ?? null
      }
      if (!frame || !preview) return false
      frame.setAttribute('data-parity-frame', '')
      preview.setAttribute('data-parity-preview', '')
      return true
    },
    { side, name },
  )
  return found ? { frame: page.locator('[data-parity-frame]'), preview: page.locator('[data-parity-preview]') } : null
}

/** The preview's direction, language and trigger labels. */
async function previewState(preview: Locator, trigger: string) {
  return preview.evaluate((preview, trigger) => {
    let directed = preview.querySelector('[dir]')
    let languaged = preview.querySelector('[lang]')
    return {
      dir: directed?.getAttribute('dir') ?? null,
      computedDirection: getComputedStyle(preview.querySelector(trigger) ?? preview).direction,
      lang: languaged?.getAttribute('lang') ?? null,
      triggers: [...preview.querySelectorAll(trigger)].map((node) => (node.textContent ?? '').trim()),
    }
  }, trigger)
}

/** Each focusable control of the frame outside its preview, in document order. */
async function controls(frame: Locator) {
  return frame.evaluate((frame, focusable) => {
    let preview = frame.querySelector('[data-parity-preview]')!
    return [...frame.querySelectorAll(focusable)]
      .filter((node) => !preview.contains(node) && (node as HTMLElement).checkVisibility())
      .map((node) => ({
        tag: node.tagName.toLowerCase(),
        role: node.getAttribute('role'),
        slot: node.getAttribute('data-slot'),
        name: (node.getAttribute('aria-label') ?? node.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60),
      }))
  }, focusable)
}

/** Tabs from the frame's first focusable control until focus leaves the frame. */
async function tabOrder(page: Page, frame: Locator) {
  await frame.evaluate((frame, focusable) => {
    let first = [...frame.querySelectorAll<HTMLElement>(focusable)].find((node) => node.checkVisibility())
    first?.focus()
  }, focusable)
  let order: string[] = []
  for (let step = 0; step < 24; step++) {
    let stop = await page.evaluate(() => {
      let node = document.activeElement
      let frame = document.querySelector('[data-parity-frame]')
      if (!node || !frame?.contains(node)) return null
      let inPreview = Boolean(document.querySelector('[data-parity-preview]')?.contains(node))
      let name = (node.getAttribute('aria-label') ?? node.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)
      return `${inPreview ? 'preview' : 'frame'}: ${node.tagName.toLowerCase()}[data-slot=${node.getAttribute('data-slot')}] ${name}`
    })
    if (!stop) break
    order.push(stop)
    await page.keyboard.press('Tab')
    await page.waitForTimeout(80)
  }
  await page.keyboard.press('Escape')
  return order
}

/** Opens the language select, lists its options, and chooses English when it's there. */
async function language(page: Page, frame: Locator, preview: Locator, trigger: string) {
  let select = frame.locator('[data-slot="select-trigger"]:not([data-parity-preview] *)').first()
  if (!(await select.count())) return null
  let chosen = (await select.textContent())?.trim() ?? null
  await select.click()
  await page.waitForTimeout(300)
  let options = await page
    .locator('[role="option"]')
    .filter({ visible: true })
    .evaluateAll((nodes) => nodes.map((node) => (node.textContent ?? '').trim()))
  let english = page.locator('[role="option"]').filter({ visible: true, hasText: /^English$/ })
  if (!(await english.count())) {
    await page.keyboard.press('Escape')
    return { chosen, options, english: null }
  }
  await english.first().click()
  await page.waitForTimeout(500)
  return { chosen, options, english: await previewState(preview, trigger) }
}

/** Presses the frame's Toggle button and reads the note it opens. */
async function note(page: Page, frame: Locator) {
  let toggle = frame
    .locator('[data-slot="popover-trigger"], [aria-haspopup="dialog"]')
    .and(frame.locator(':not([data-parity-preview] *)'))
    .first()
  if (!(await toggle.count())) return null
  let name = (await toggle.getAttribute('aria-label')) ?? (await toggle.textContent())?.trim() ?? null
  await toggle.click()
  await page.waitForTimeout(400)
  let text = await page
    .locator('[data-slot="popover-content"], [role="dialog"]')
    .filter({ visible: true })
    .evaluateAll((nodes) => nodes.map((node) => (node.textContent ?? '').trim().replace(/\s+/g, ' ')))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  return { name, text }
}

async function main() {
  let { values } = parseArgs({
    options: {
      evidence: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    },
  })
  let origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn! }
  let browser = await chromium.launch()
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    viewport: '1280×800, light, device scale 1, in a fresh context per site',
    origins,
    remixcnBuild: values.ref ?? 'the deployed site',
  }
  for (let { component, paths, remixcn, trigger } of plan) {
    let result: Record<string, unknown> = { inputs }
    for (let side of ['shadcn', 'remixcn'] as Side[]) {
      let context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
      let page = await context.newPage()
      await page.goto(new URL(paths[side], origins[side]).href, { waitUntil: 'networkidle' })
      await page.waitForFunction(
        () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
      )
      let found = await frame(page, side, remixcn)
      if (!found) {
        result[side] = { missing: 'no RTL example' }
        await context.close()
        continue
      }
      await found.frame.scrollIntoViewIfNeeded()
      result[side] = {
        preview: await previewState(found.preview, trigger),
        controlsOutsidePreview: await controls(found.frame),
        tabOrder: await tabOrder(page, found.frame),
        note: await note(page, found.frame),
        language: await language(page, found.frame, found.preview, trigger),
      }
      await context.close()
    }
    let json = `${JSON.stringify(result, null, 2)}\n`
    if (values.evidence) {
      let folder = join(resolve(values.evidence), component)
      mkdirSync(folder, { recursive: true })
      writeFileSync(join(folder, 'rtl-controls.json'), json)
    } else process.stdout.write(json)
    process.stdout.write(`${component} done\n`)
  }
  await browser.close()
}

await main()
