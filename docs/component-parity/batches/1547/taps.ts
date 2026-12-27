// Taps the enabled buttons of the examples that both sites show, at 390×844 in
// light, and compares each fill before the tap and once the page settled after
// it (#1547). A page ends at its first fill that stays, or after six taps. Such
// a fill is a hover the touch screen has no pointer for. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1547/taps.ts [<component> …] --out <dir> [--jobs 4]
// It writes taps.json. dist/site is the build.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, settle, viewportSizes } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'
import { serveLocal } from '../../styles.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, jobs: { type: 'string', default: '4' } },
})
if (!values.out) throw new Error('Name --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

interface Tap {
  example: string
  button: string
  before: string
  after: string
}

const sides = ['shadcn', 'remixcn'] as const
/** A Button on each site, whatever its slot, such as a dialog's trigger. */
const button: Record<Side, string> = {
  shadcn: '[class*="group/button "]',
  remixcn: '[data-variant][data-size]:is(button, a):not([aria-pressed])',
}
const browser = await chromium.launch()
const local = await serveLocal()
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', remixcn: local.origin }
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const failures: string[] = []
const taps: Record<string, Record<Side, Tap[]>> = {}

async function measure(name: string, side: Side) {
  let spec = specs.find((one) => one.name === name)!
  let style = styleSpecs.find((one) => one.name === name)!
  let context = await browser.newContext({
    viewport: viewportSizes.mobile,
    hasTouch: true,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  let list: Tap[] = []
  try {
    if (side === 'shadcn') await context.route('**/*', cache)
    let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
    let { page } = await openDemo(context, side, new URL(path, origins[side]).href, style)
    for (let example of spec.examples) {
      if (list.length >= 6 || list.some(({ before, after }) => before !== after)) break
      let locate = example[side]
      if (!example.shadcn || !example.remixcn || !locate) continue
      let mark = `data-tap-${example.id.replaceAll(/[^a-z0-9]/gi, '').toLowerCase()}`
      if ((await locatePreview(page, locate, mark, spec.root)) === 'missing') continue
      let buttons = page.locator(`[${mark}] ${button[side]}:not(:disabled, [aria-disabled="true"], [data-disabled])`)
      for (let one of (await buttons.filter({ visible: true }).all()).slice(0, 2)) {
        let fill = () => one.evaluate((element) => getComputedStyle(element).backgroundColor)
        try {
          await one.scrollIntoViewIfNeeded({ timeout: 3000 })
          let before = await fill()
          let label = await one.evaluate((element) => element.getAttribute('aria-label') ?? element.textContent)
          // Two quick taps would count as one double tap.
          await page.waitForTimeout(400)
          await one.tap({ timeout: 3000 })
          await settle(page)
          // Closes what the button opened, so its open look doesn't count.
          await page.keyboard.press('Escape')
          await settle(page)
          if ((await one.getAttribute('aria-expanded')) === 'true') continue
          let after = await fill()
          list.push({ example: example.id, button: label?.trim().slice(0, 40) ?? '', before, after })
        } catch {
          // The example covers or replaces the button, so its fill can't be read.
        }
      }
    }
  } finally {
    await context.close()
  }
  return list
}

await Promise.all(
  specs
    .map(({ name }) => name)
    .filter((name) => styleSpecs.some((one) => one.name === name))
    .filter((name) => !positionals.length || positionals.includes(name))
    .flatMap((name) =>
      sides.map((side) =>
        limit(async () => {
          try {
            ;(taps[name] ??= { shadcn: [], remixcn: [] })[side] = await measure(name, side)
          } catch (error) {
            failures.push(`${name} on ${side}: ${String(error).split('\n')[0]}`)
          }
        }),
      ),
    ),
)
await browser.close()
local.close()
writeFileSync(join(out, 'taps.json'), JSON.stringify({ failures: failures.sort(), taps }, null, 2))
for (let name of Object.keys(taps).sort()) {
  let kept = (side: Side) => taps[name][side].filter((tap) => tap.before !== tap.after)
  if (kept('remixcn').length || kept('shadcn').length)
    console.log(name, 'shadcn', kept('shadcn').length, 'remixcn', kept('remixcn').length)
}
for (let failure of failures) console.log('failed:', failure)
