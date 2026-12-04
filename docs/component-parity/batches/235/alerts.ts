// Batch #235's Alert steps: on both sites, every alert of each matched
// example, not only the first, in light and dark at 1280×800 and 390×844.
// Each alert records its parts' computed styles, its structure and its
// accessibility snapshot, and each button inside it the styles a hover
// changes. It reaches external sites, so no check lane runs it.
//
// Usage: node --import remix/node-tsx docs/component-parity/batches/235/alerts.ts <before|after> --out <dir> [--remixcn <origin> --ref <commit>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { installHelpers, locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { beforeSpec } from './run.ts'

type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
const themes = ['light', 'dark'] as const
const properties = [
  'width',
  'height',
  'border-radius',
  'padding',
  'gap',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'text-align',
  'color',
  'background-color',
  'border-top',
  'direction',
]
const hoverProperties = ['color', 'background-color', 'border-top', 'text-decoration-line', 'cursor']
const mark = 'data-parity-alerts'

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { out: { type: 'string' }, remixcn: { type: 'string' }, ref: { type: 'string' } },
  })
  let when = positionals[0]
  if (when !== 'before' && when !== 'after') throw new Error('Name before or after')
  if (!values.out) throw new Error('Name the output folder with --out')
  if (when === 'after' && (!values.remixcn || !values.ref))
    throw new Error('An after capture needs the preview origin, --remixcn, and the commit it built, --ref')
  let base = specs.find((spec) => spec.name === 'alert')!
  let spec = when === 'before' ? beforeSpec(base) : base
  let out = resolve(values.out)
  mkdirSync(out, { recursive: true })
  let urls: Record<Side, string> = {
    shadcn: new URL(spec.shadcnPath, 'https://ui.shadcn.com').href,
    remixcn: new URL(spec.remixcnPath, when === 'after' ? values.remixcn! : 'https://remixcn.com').href,
  }
  let browser = await chromium.launch()
  let examples = spec.examples
    .filter((example) => example.shadcn)
    .map((example) => ({ id: example.id, title: example.title, combos: {} as Record<string, unknown> }))
  let inputs = {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, Playwright 1.64.1`,
    urls,
    remixcnBuild: when === 'after' ? values.ref : 'the deployed site',
    reducedMotion: 'no-preference',
    steps:
      'Every [data-slot="alert"] of each preview, in document order. Each button inside one is measured, then hovered with the mouse, measured again after 300ms, and left.',
  }
  try {
    for (let viewport of viewports) {
      for (let theme of themes) {
        let combo = `${viewport.name}-${theme}`
        for (let side of sides) {
          let context = await browser.newContext({
            viewport: { width: viewport.width, height: viewport.height },
            colorScheme: theme,
            reducedMotion: 'no-preference',
            deviceScaleFactor: 1,
          })
          await context.addInitScript(installHelpers)
          let page = await context.newPage()
          await page.goto(urls[side], { waitUntil: 'networkidle' })
          await page.evaluate(() => document.fonts.ready)
          await page.waitForFunction(
            () => !document.querySelector('[data-docs-canvas][inert], [data-docs-preview][inert]'),
          )
          for (let example of examples) {
            let where = spec.examples.find((candidate) => candidate.id === example.id)![side]
            let result: Record<string, unknown> = { found: false }
            ;((example.combos[combo] ??= {}) as Record<string, unknown>)[side] = result
            await page.evaluate((mark) => {
              for (let old of document.querySelectorAll(`[${mark}]`)) old.removeAttribute(mark)
            }, mark)
            if (!where || (await locatePreview(page, where, mark, spec.root)) !== 'found') continue
            let alerts = page.locator(`[${mark}] ${spec.root}`)
            let measured = []
            for (let index = 0; index < (await alerts.count()); index++) {
              let alert = alerts.nth(index)
              let parts = await alert.evaluate(
                (root, { parts, properties }) => ({
                  role: root.getAttribute('role'),
                  live: root.getAttribute('aria-live'),
                  styles: Object.fromEntries(
                    Object.entries(parts).map(([name, selector]) => {
                      let part = selector === ':scope' ? root : root.querySelector(selector)
                      return [name, part ? window.__parity.styles(part, properties) : null]
                    }),
                  ),
                  structure: window.__parity.outline(root),
                }),
                { parts: spec.parts, properties },
              )
              let hovers = []
              let buttons = alert.locator('button, a[href]')
              for (let button = 0; button < (await buttons.count()); button++) {
                let control = buttons.nth(button)
                await control.scrollIntoViewIfNeeded()
                let read = () =>
                  control.evaluate((element, list) => window.__parity.styles(element, list), hoverProperties)
                let rest = await read()
                await control.hover()
                await page.waitForTimeout(300)
                let hovered = await read()
                await page.mouse.move(1, 1)
                hovers.push({
                  control: (await control.innerText()).trim(),
                  rest,
                  changed: Object.fromEntries(
                    Object.entries(hovered).filter(([property, value]) => rest[property] !== value),
                  ),
                })
              }
              measured.push({ index, ...parts, accessibility: await alert.ariaSnapshot(), hovers })
            }
            Object.assign(result, { found: true, alerts: measured })
          }
          await context.close()
        }
        process.stdout.write(`${combo} done\n`)
      }
    }
  } finally {
    await browser.close()
  }
  writeFileSync(join(out, 'alerts.json'), `${JSON.stringify({ component: 'alert', inputs, examples }, null, 1)}\n`)
  process.stdout.write(`Wrote ${out}\n`)
}

await run()
