// Reads the differences that no issue owned when the shared records were
// combined (#1547), on shadcn's live pages and on dist/site, at 1280×800 in
// light. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1547/open-findings.ts [<component> …] --out <dir>
// It writes open-findings.json.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { openDemo, settle, viewportSizes } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'
import { serveLocal } from '../../styles.ts'

const { values, positionals } = parseArgs({ allowPositionals: true, options: { out: { type: 'string' } } })
if (!values.out) throw new Error('Name --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

type Show = (id: string) => Promise<string>
type Trial = (page: Page, show: Show, side: Side) => Promise<string>

const style = (page: Page, selector: string, property: string) =>
  page
    .locator(selector)
    .filter({ visible: true })
    .first()
    .evaluate((element, property) => getComputedStyle(element).getPropertyValue(property), property)

const day: Trial = async (page, show) => {
  let scope = await show('lead')
  let trigger = page.locator(`${scope} button`).first()
  if (!(await page.locator('[role="grid"]').filter({ visible: true }).count())) await trigger.click()
  await settle(page)
  let one = page.locator('[role="grid"] button:not(:disabled)').filter({ visible: true }).nth(9)
  let place = async () => (await one.boundingBox())!.y
  let rest = await place()
  await one.hover()
  await page.mouse.down()
  await settle(page)
  let pressed = await place()
  await page.mouse.up()
  return `${Math.round((pressed - rest) * 100) / 100}px lower while pressed`
}

const trials: Record<string, Trial> = {
  calendar: day,
  'date-picker': day,
  async select(page, show) {
    let scope = await show('invalid')
    let trigger = page.locator(`${scope} [data-slot="select-trigger"]`).first()
    let border = () => trigger.evaluate((element) => getComputedStyle(element).borderTopColor)
    let rest = await border()
    await trigger.hover()
    await page.mouse.down()
    await settle(page)
    let pressed = await border()
    await page.mouse.up()
    await settle(page)
    await page.keyboard.press('ArrowDown')
    await settle(page)
    return `border ${rest}; pressed ${pressed}; an option highlighted by a key ${await border()}`
  },
  async questionnaire(page, show) {
    let read = async (id: string, kind: string) => {
      let scope = await show(id)
      let choice = page.locator(`${scope} label:has(:is([role="${kind}"], input[type="${kind}"]))`).first()
      let control = choice.locator(`:is([role="${kind}"], input[type="${kind}"])`).first()
      let cursor = (element: Element) => getComputedStyle(element).cursor
      return `over the ${kind} ${await control.evaluate(cursor)}, over its choice ${await choice.evaluate(cursor)}`
    }
    return `cursor ${await read('lead', 'radio')}; ${await read('multiple-selection', 'checkbox')}`
  },
  async spinner(page, show) {
    return `corners of the demo's item ${await style(page, `${await show('lead')} [data-slot="item"]`, 'border-top-left-radius')}`
  },
  async drawer(page, show) {
    // The lead opens from a side. This one opens from the bottom.
    await page
      .locator(`${await show('snap-points')} button`)
      .first()
      .click()
    await settle(page)
    return `title aligned ${await style(page, '[data-slot="drawer-title"]', 'text-align')}`
  },
  async trace(page, show) {
    let scope = await show('lead')
    return page.locator(scope).evaluate((preview) => {
      let question = preview.querySelector('[data-slot="message"], [data-slot="bubble"]')
      if (!question) return 'no question'
      let padded = []
      for (let element = question.parentElement; element && element !== preview; element = element.parentElement) {
        let { paddingTop, paddingBottom } = getComputedStyle(element)
        if (paddingTop !== '0px' || paddingBottom !== '0px') padded.push(`${paddingTop} and ${paddingBottom}`)
      }
      return `padding above and below, from the question outward: ${padded.join('; ') || 'none'}`
    })
  },
}

const browser = await chromium.launch()
const local = await serveLocal()
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', remixcn: local.origin }
const readings: Record<string, Partial<Record<Side, string>>> = {}
await Promise.all(
  Object.entries(trials)
    .filter(([name]) => !positionals.length || positionals.includes(name))
    .flatMap(([name, trial]) =>
      (['shadcn', 'remixcn'] as const).map(async (side) => {
        let spec = specs.find((one) => one.name === name)!
        let demo = styleSpecs.find((one) => one.name === name)!
        let context = await browser.newContext({
          viewport: viewportSizes.desktop,
          reducedMotion: 'reduce',
          locale: 'en-US',
          timezoneId: 'UTC',
        })
        context.setDefaultTimeout(10_000)
        let result: string
        try {
          let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
          let { page } = await openDemo(context, side, new URL(path, origins[side]).href, demo)
          result = await trial(
            page,
            async (id) => {
              let locate = id === 'lead' ? demo.preview[side] : spec.examples.find((one) => one.id === id)?.[side]
              if (!locate || (await locatePreview(page, locate, `data-open-${id}`, '*')) === 'missing')
                throw new Error(`no ${id} example`)
              await page
                .locator(`[data-open-${id}]`)
                .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
              await settle(page)
              return `[data-open-${id}]`
            },
            side,
          )
        } catch (error) {
          result = `failed: ${String(error).split('\n')[0]}`
          process.exitCode = 1
        }
        await context.close()
        ;(readings[name] ??= {})[side] = result
      }),
    ),
)
await browser.close()
local.close()
writeFileSync(join(out, 'open-findings.json'), `${JSON.stringify(readings, null, 1)}\n`)
console.log(JSON.stringify(readings, null, 1))
