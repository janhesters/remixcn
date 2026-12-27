// Measures the controls of Dashboard 01 on shadcn's live page and in dist/site,
// at 1280×800 and 390×844 in light (#1547): row 124 of the earlier decisions
// asks whether each control's area is as large as shadcn's. It reaches
// ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1547/dashboard-controls.ts --out <dir>
// It writes dashboard-controls.json. dist/site is the build.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { serveLocal } from '../../styles.ts'

const { values } = parseArgs({ options: { out: { type: 'string' } } })
if (!values.out) throw new Error('Name --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
const local = await serveLocal()
const urls = {
  shadcn: 'https://ui.shadcn.com/view/new-york-v4/dashboard-01',
  remixcn: `${local.origin}/blocks/view/dashboard-01/`,
}
const windows = { 1280: { width: 1280, height: 800 }, 390: { width: 390, height: 844 } }

async function measure(url: string, viewport: { width: number; height: number }) {
  let context = await browser.newContext({
    viewport,
    hasTouch: viewport.width < 500,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  try {
    let page = await context.newPage()
    await page.goto(url)
    await page.getByRole('button', { name: 'Go to next page' }).waitFor()
    await page.waitForLoadState('networkidle')
    return await page.evaluate(() =>
      [...document.querySelectorAll('a[href], button, input')]
        .map((element) => ({ element, box: element.getBoundingClientRect() }))
        // The native inputs behind a control are 1px or 2px, or not shown.
        .filter(({ box }) => box.width > 2 && box.height > 2)
        .map(({ element, box }) => {
          let name = element.getAttribute('aria-label') ?? element.textContent ?? ''
          let size = [box.width, box.height].map((value) => Math.round(value * 10) / 10)
          return { name: name.trim().replaceAll(/\s+/g, ' ').slice(0, 40), size: size.join('×') }
        }),
    )
  } finally {
    await context.close()
  }
}

const measured = Object.fromEntries(
  await Promise.all(
    Object.entries(windows).flatMap(([width, viewport]) =>
      Object.entries(urls).map(async ([side, url]) => [`${side} ${width}`, await measure(url, viewport)] as const),
    ),
  ),
)
await browser.close()
local.close()
writeFileSync(join(out, 'dashboard-controls.json'), JSON.stringify(measured, null, 2) + '\n')
for (let [where, list] of Object.entries(measured)) console.log(where, list.length)
