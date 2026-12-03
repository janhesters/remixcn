// Batch #248's scripted steps for what the shared capture can't drive: tabs
// selected by pointer and keys, tab and pagination hovers and focus, the
// pagination links' navigation, and the turn of a collapsible's chevron.
// It runs the same steps on the shadcn Base UI reference and on RemixCN, in
// headless Chromium, in the light theme at 1280×800 and 390×844, records
// what each site reads after each step and pairs the screenshots of the
// changed states. It reaches external sites, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/248/interactions.ts --out <dir>
//   [--only tabs|pagination|collapsible] [--remixcn <origin> --ref <commit>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { installHelpers, locatePreview, writePair } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { ComponentSpec } from '../../specs.ts'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const

interface Shot {
  state: string
  png: Buffer
}

interface Record_ {
  steps: Record<string, unknown>[]
  shots: Shot[]
}

const tabStyles = ['color', 'background-color', 'border-top', 'box-shadow', 'outline', 'outline-offset']

/** What a tab reads now: its label, whether it's selected and focused, and the panel it shows. */
async function tabState(preview: Locator, root: string) {
  await preview.page().waitForTimeout(300)
  return preview.evaluate(
    (element, { root, properties }) => {
      let tabs = element.querySelector(root)!
      let label = (node: Element | null) => (node?.textContent ?? '').trim().replace(/\s+/g, ' ')
      let selected = tabs.querySelector('[role="tab"][aria-selected="true"]')
      let focused = tabs.contains(document.activeElement) ? document.activeElement : null
      let panel = [...tabs.querySelectorAll('[role="tabpanel"]')].find(
        (candidate) => candidate.checkVisibility() && !candidate.hasAttribute('hidden'),
      )
      return {
        selected: label(selected),
        focused: focused
          ? `${focused.getAttribute('role') ?? focused.tagName.toLowerCase()} "${label(focused).slice(0, 40)}"`
          : 'outside',
        focusVisible: focused?.matches(':focus-visible') ?? false,
        focusedStyles: focused ? window.__parity.styles(focused, properties) : null,
        panel: panel ? label(panel).slice(0, 60) : 'none',
        url: location.hash,
      }
    },
    { root, properties: tabStyles },
  )
}

/** Moves focus to just before the component, so the next Tab enters it. */
async function focusBefore(preview: Locator, root: string) {
  await preview.evaluate((element, root) => {
    for (let old of document.querySelectorAll('[data-parity-sentinel]')) old.remove()
    let sentinel = document.createElement('button')
    sentinel.dataset.paritySentinel = ''
    sentinel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'
    element.querySelector(root)!.before(sentinel)
    sentinel.focus({ preventScroll: true })
  }, root)
}

async function tabs(page: Page, preview: Locator, spec: ComponentSpec, record: Record_) {
  let shot = async (state: string) => {
    await page.waitForTimeout(300)
    record.shots.push({ state, png: await preview.screenshot({ animations: 'disabled' }) })
  }
  let root = spec.root
  let vertical = await preview.evaluate(
    (element, root) => element.querySelector(root)!.getAttribute('data-orientation') === 'vertical',
    root,
  )
  let rtl = await preview.evaluate(
    (element, root) => getComputedStyle(element.querySelector(root)!).direction === 'rtl',
    root,
  )
  let next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
  let steps = record.steps
  steps.push({ step: 'at rest', ...(await tabState(preview, root)) })

  let other = preview
    .locator(`${root} [role="tab"][aria-selected="false"]:not([disabled]):not([aria-disabled="true"])`)
    .first()
  if (!(await other.count())) steps.push({ step: 'hover an unselected tab', skipped: 'no unselected tab is enabled' })
  else {
    let before = await other.evaluate((element) => getComputedStyle(element).color)
    await other.hover()
    await page.waitForTimeout(300)
    let after = await other.evaluate((element) => getComputedStyle(element).color)
    steps.push({ step: 'hover an unselected tab', colorBefore: before, colorAfter: after })
    await shot('hover')
  }

  await page.mouse.move(0, 0)
  await focusBefore(preview, root)
  await page.keyboard.press('Tab')
  steps.push({ step: 'Tab into the list', ...(await tabState(preview, root)) })
  await shot('focus')
  await page.keyboard.press(next)
  steps.push({ step: next, ...(await tabState(preview, root)) })
  await page.keyboard.press('Enter')
  steps.push({ step: 'Enter', ...(await tabState(preview, root)) })
  await shot('keyboard-selected')
  await page.keyboard.press('End')
  steps.push({ step: 'End', ...(await tabState(preview, root)) })
  await page.keyboard.press(' ')
  steps.push({ step: 'Space', ...(await tabState(preview, root)) })
  await page.keyboard.press('Home')
  steps.push({ step: 'Home', ...(await tabState(preview, root)) })
  if (vertical) {
    await page.keyboard.press('ArrowRight')
    steps.push({ step: 'ArrowRight in a vertical list', ...(await tabState(preview, root)) })
  }
  await page.keyboard.press('Tab')
  steps.push({ step: 'Tab out of the list', ...(await tabState(preview, root)) })
  await page.keyboard.press('Shift+Tab')
  steps.push({ step: 'Shift+Tab back to the list', ...(await tabState(preview, root)) })

  let enabled = preview.locator(`${root} [role="tab"]:not([disabled]):not([aria-disabled="true"])`)
  let last = enabled.nth((await enabled.count()) - 1)
  await last.click()
  await page.mouse.move(0, 0)
  steps.push({ step: 'click the last enabled tab', ...(await tabState(preview, root)) })
  await shot('pointer-selected')

  let disabled = preview.locator(`${root} [role="tab"]:is([disabled], [aria-disabled="true"])`)
  if (await disabled.count()) {
    let target = disabled.first()
    let box = (await target.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    steps.push({
      step: 'click the disabled tab',
      cursor: await target.evaluate((element) => getComputedStyle(element).cursor),
      focusable: await target.evaluate((element) => (element as HTMLElement).tabIndex),
      ...(await tabState(preview, root)),
    })
  }
}

async function pagination(page: Page, preview: Locator, spec: ComponentSpec, record: Record_) {
  let shot = async (state: string) => {
    await page.waitForTimeout(300)
    record.shots.push({ state, png: await preview.screenshot({ animations: 'disabled' }) })
  }
  let links = preview.locator(`${spec.root} a`)
  let rows: Record<string, unknown>[] = []
  for (let index = 0; index < (await links.count()); index++) {
    rows.push(
      await links.nth(index).evaluate((element) => ({
        name: element.getAttribute('aria-label') ?? element.textContent?.trim(),
        href: element.getAttribute('href'),
        current: element.getAttribute('aria-current'),
        disabled: element.getAttribute('aria-disabled'),
        text: element.querySelector('[data-slot$="-text"], [class*="-text"]')
          ? getComputedStyle(element.querySelector('[data-slot$="-text"], [class*="-text"]')!).display
          : null,
      })),
    )
  }
  record.steps.push({ step: 'links', links: rows })

  let link = preview.locator(`${spec.root} a[href]:not([aria-current])`).first()
  let style = () =>
    link.evaluate((element) => ({
      background: window.__parity.styles(element, ['background-color'])['background-color'],
      color: window.__parity.styles(element, ['color']).color,
    }))
  let rest = await style()
  await link.hover()
  await page.waitForTimeout(300)
  record.steps.push({ step: 'hover a page link', rest, hover: await style() })
  await shot('hover')
  await page.mouse.move(0, 0)

  await focusBefore(preview, spec.root)
  await page.keyboard.press('Tab')
  await page.waitForTimeout(300)
  let focused = await page.evaluate(() => ({
    label: window.__parity.label(document.activeElement),
    focusVisible: document.activeElement?.matches(':focus-visible'),
    ring: window.__parity.styles(document.activeElement!, ['outline', 'outline-offset', 'box-shadow']),
  }))
  record.steps.push({ step: 'Tab into the pagination', ...focused })
  await shot('focus')

  let url = page.url()
  let current = preview.locator(`${spec.root} a[aria-current="page"]`).first()
  if (!(await current.count())) {
    record.steps.push({ step: 'Enter on the current page link', skipped: 'no link marks the current page' })
    return
  }
  await current.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(500)
  let notice = await preview.evaluate((element) =>
    (element.closest('[data-docs-example]')?.querySelector('[role="status"]')?.textContent ?? '').trim(),
  )
  record.steps.push({
    step: 'Enter on the current page link',
    urlBefore: url,
    urlAfter: page.url(),
    sameDocument: page.url().split('#')[0] === url.split('#')[0],
    notice: notice.slice(0, 120),
  })
}

async function collapsible(page: Page, preview: Locator, spec: ComponentSpec, record: Record_) {
  let trigger = preview.locator(`${spec.root} ${spec.trigger}`).first()
  let icon = () =>
    trigger.evaluate((element) => {
      let svg = [...element.querySelectorAll('svg')].find((candidate) => candidate.checkVisibility())
      return {
        expanded: element.getAttribute('aria-expanded'),
        icon: svg ? `${getComputedStyle(svg).transform}, rotate ${getComputedStyle(svg).rotate}` : 'none',
        iconClass: svg ? ([...svg.classList].find((name) => name.startsWith('lucide-')) ?? 'drawn') : 'none',
        background: window.__parity.styles(element.closest('[data-slot="collapsible"]')!, ['background-color'])[
          'background-color'
        ],
      }
    })
  let rest = await icon()
  if (rest.expanded === 'true') {
    await trigger.click()
    await page.waitForTimeout(400)
  }
  let closed = await icon()
  let before = await trigger.evaluate((element) => getComputedStyle(element).backgroundColor)
  await trigger.hover()
  await page.waitForTimeout(300)
  let hover = await trigger.evaluate((element) => getComputedStyle(element).backgroundColor)
  await trigger.click()
  await page.mouse.move(0, 0)
  await page.waitForTimeout(500)
  let open = await icon()
  record.steps.push({ step: 'chevron and background', rest, closed, hoverBackground: [before, hover], open })
  record.shots.push({ state: 'opened', png: await preview.screenshot({ animations: 'disabled' }) })
  await trigger.click()
  await page.waitForTimeout(500)
}

async function run() {
  let { values } = parseArgs({
    options: {
      out: { type: 'string' },
      only: { type: 'string' },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      ref: { type: 'string' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    },
  })
  if (!values.out) throw new Error('Name the output folder with --out')
  let out = resolve(values.out)
  let names = values.only ? [values.only] : ['collapsible', 'tabs', 'pagination']
  let browser: Browser = await chromium.launch()
  let result: Record<string, unknown> = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    theme: 'light',
    reducedMotion: 'no-preference',
    remixcnBuild: values.ref ?? 'the deployed site',
    components: {},
  }
  for (let name of names) {
    let spec = specs.find((candidate) => candidate.name === name)!
    let folder = join(out, name, 'interaction-pairs')
    mkdirSync(folder, { recursive: true })
    let urls: Record<Side, string> = {
      shadcn: new URL(spec.shadcnPath, values.shadcn).href,
      remixcn: new URL(spec.remixcnPath, values.remixcn).href,
    }
    let component: Record<string, unknown> = { urls }
    for (let viewport of viewports) {
      let records = new Map<string, Partial<Record<Side, Record_ | { missing: string }>>>()
      for (let side of sides) {
        for (let example of spec.examples) {
          let locate = example[side]
          let entry = records.get(example.id) ?? {}
          records.set(example.id, entry)
          if (!locate) {
            entry[side] = { missing: 'no counterpart' }
            continue
          }
          // A fresh page per example, so each starts as the page ships it.
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: 'light',
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          await context.addInitScript(installHelpers)
          let page = await context.newPage()
          await page.goto(urls[side], { waitUntil: 'networkidle' })
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'),
          )
          let found = await locatePreview(page, locate, 'data-parity-example', spec.root)
          let preview = page.locator('[data-parity-example]')
          if (found !== 'found') {
            entry[side] = { missing: 'its preview is missing on the page' }
            await context.close()
            continue
          }
          await preview.scrollIntoViewIfNeeded()
          let record: Record_ = { steps: [], shots: [] }
          try {
            if (name === 'tabs') await tabs(page, preview, spec, record)
            else if (name === 'pagination') await pagination(page, preview, spec, record)
            else await collapsible(page, preview, spec, record)
          } catch (error) {
            record.steps.push({ step: 'failed', error: String(error).split('\n')[0] })
          }
          entry[side] = record
          await context.close()
        }
      }
      let combos: Record<string, unknown> = {}
      for (let [id, entry] of records) {
        let example = spec.examples.find((candidate) => candidate.id === id)!
        let pairs: Record<string, string> = {}
        let states = new Set(
          sides.flatMap((side) => {
            let value = entry[side]
            return value && 'shots' in value ? value.shots.map((shot) => shot.state) : []
          }),
        )
        for (let state of states) {
          let images = Object.fromEntries(
            sides.flatMap((side) => {
              let value = entry[side]
              let png = value && 'shots' in value ? value.shots.find((shot) => shot.state === state)?.png : undefined
              return png ? [[side, png]] : []
            }),
          )
          let file = `${id}-${viewport.name}-${state}.webp`
          let caption = `${name} · ${example.title} · ${state} · light · ${viewport.width}×${viewport.height}`
          let blanks = Object.fromEntries(sides.map((side) => [side, ['No counterpart']]))
          await writePair(browser, folder, file, caption, images, blanks)
          pairs[state] = `interaction-pairs/${file}`
        }
        combos[id] = {
          pairs,
          ...Object.fromEntries(
            sides.map((side) => {
              let value = entry[side]
              return [side, value && 'steps' in value ? value.steps : value]
            }),
          ),
        }
      }
      component[viewport.name] = combos
      process.stdout.write(`${name} ${viewport.name} done\n`)
    }
    ;(result.components as Record<string, unknown>)[name] = component
    writeFileSync(join(out, name, 'interactions.json'), `${JSON.stringify(component, null, 1)}\n`)
  }
  await browser.close()
  writeFileSync(join(out, 'interactions-inputs.json'), `${JSON.stringify({ ...result, components: names }, null, 1)}\n`)
}

await run()
