// Checks the Form companion page, which has no shadcn counterpart, on a site
// build: each example's preview in light and dark at 1280×800 and 390×844,
// the install command, Usage, View Code, a direct link to an example and the
// page's console errors. It waits for each preview to hydrate, which lifts the
// inert flag from the preview and its canvas, and records any that stays. In
// each example with a form, it fills the fields with valid made-up values,
// submits, records each submit and the fields it sent, then resets and records
// the values that remain.
// Usage: node docs/component-parity/batches/253/form-companion.ts --remixcn <origin> --ref <build> --out <dir>
// It writes form-companion.json and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator } from 'playwright'

const { values } = parseArgs({
  options: {
    remixcn: { type: 'string', default: 'https://remixcn.com' },
    ref: { type: 'string', default: 'the deployed site' },
    out: { type: 'string' },
  },
})
if (!values.out) throw new Error('Name the folder with --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const url = new URL('/docs/components/form/', values.remixcn).href
const combos = [
  { name: 'desktop-light', width: 1280, height: 800, colorScheme: 'light' as const },
  { name: 'desktop-dark', width: 1280, height: 800, colorScheme: 'dark' as const },
  { name: 'mobile-light', width: 390, height: 844, colorScheme: 'light' as const },
  { name: 'mobile-dark', width: 390, height: 844, colorScheme: 'dark' as const },
]

type Values = () => Promise<string[]>

/** Fills a preview's form with valid made-up values, submits and resets it, and records what happened. */
async function formOutcome(preview: Locator, submits: () => Promise<unknown[]>) {
  let form = preview.locator('form').first()
  if ((await form.count()) === 0) return 'not applicable: no form'
  let values: Values = () =>
    form.evaluate((node) =>
      [...(node as HTMLFormElement).elements]
        .filter(
          (element): element is HTMLInputElement => 'value' in element && Boolean((element as HTMLInputElement).name),
        )
        .map((element) => `${element.name}=${element.value}`),
    )
  let samples: Record<string, string> = {
    email: 'billing@example.com',
    number: '120',
    date: '2026-12-15',
    url: 'https://example.com',
    tel: '5550100',
  }
  let fields = form.locator('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea')
  for (let index = 0; index < (await fields.count()); index++) {
    let field = fields.nth(index)
    if ((await field.isDisabled()) || (await field.inputValue()) !== '') continue
    let type = (await field.getAttribute('type')) ?? 'text'
    await field.fill(samples[type] ?? 'Acme AG')
  }
  let before = (await submits()).length
  let filled = await values()
  let submit = form.locator('button[type="submit"], button:not([type]), input[type="submit"]').first()
  await submit.click()
  await preview.page().waitForTimeout(400)
  let sent = (await submits()).slice(before)
  let valid = await form.evaluate((node) => (node as HTMLFormElement).checkValidity())
  let reset = form.locator('button[type="reset"], input[type="reset"]').first()
  let afterReset: string[] | 'no reset button' = 'no reset button'
  if (await reset.count()) {
    await reset.click()
    await preview.page().waitForTimeout(300)
    afterReset = await values()
  }
  return { filled, submitButton: (await submit.textContent())?.trim(), submits: sent, valid, afterReset }
}

const browser = await chromium.launch()
const result: Record<string, unknown> = {
  inputs: {
    capturedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless`,
    url,
    build: values.ref,
  },
  combos: {},
}

try {
  for (let combo of combos) {
    let context = await browser.newContext({
      viewport: { width: combo.width, height: combo.height },
      colorScheme: combo.colorScheme,
    })
    let page = await context.newPage()
    let errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto(url, { waitUntil: 'networkidle' })
    await page
      .waitForFunction(() => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'), null, {
        timeout: 10000,
      })
      .catch(() => {})
    await page.evaluate(() => {
      let log: { submitter: string; fields: string[]; preventedByPage: boolean }[] = []
      Object.assign(window, { paritySubmits: log })
      window.addEventListener('submit', (event) => {
        let form = event.target as HTMLFormElement
        let submitter = (event as SubmitEvent).submitter
        log.push({
          submitter: submitter?.textContent?.trim() ?? 'none',
          fields: [...new FormData(form, submitter).keys()],
          preventedByPage: event.defaultPrevented,
        })
        event.preventDefault()
      })
    })
    let submits = () => page.evaluate(() => (window as unknown as { paritySubmits: unknown[] }).paritySubmits.slice())

    let examples = page.locator('[data-docs-example]')
    let names = await examples.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-docs-example')))
    let previews: Record<string, Record<string, unknown>> = {}
    for (let name of names) {
      let preview = page.locator(`[data-docs-example="${name}"] [data-docs-preview]`).first()
      await preview.scrollIntoViewIfNeeded()
      let file = `pairs/${name}-${combo.name}.png`
      await preview.screenshot({ path: join(out, file) })
      previews[name!] = {
        inert: await preview.evaluate(
          (node) => node.closest('[inert]') !== null || node.querySelector('[inert]') !== null,
        ),
        controls: await preview.locator('input, textarea, select, button').count(),
        file,
        form: await formOutcome(preview, submits),
      }
    }

    let install = (await page.locator('#installation-command-tabs').first().textContent()) ?? ''
    let usage = await page.locator('#usage').count()
    let firstCode = page.locator('[data-docs-example] details').first()
    let viewCode = false
    if (await firstCode.count()) {
      await firstCode.locator('summary').click()
      viewCode = (await firstCode.evaluate((node) => (node as HTMLDetailsElement).open)) === true
    }

    let id = await page.locator(`[data-docs-example="${names[0]}"]`).evaluate((node) => node.closest('[id]')?.id ?? '')
    await page.goto(`${url}#${id}`, { waitUntil: 'networkidle' })
    let fragmentInView = id
      ? await page.locator(`[id="${id}"]`).evaluate((node) => {
          let box = node.getBoundingClientRect()
          return box.top >= 0 && box.top < window.innerHeight
        })
      : false

    ;(result.combos as Record<string, unknown>)[combo.name] = {
      examples: names,
      previews,
      install: install.includes('remixcn') && install.includes('add form'),
      usage: usage === 1,
      viewCode,
      fragment: { id, inView: fragmentInView },
      errors,
    }
    await context.close()
  }
} finally {
  await browser.close()
}

writeFileSync(join(out, 'form-companion.json'), `${JSON.stringify(result, null, 2)}\n`)
console.log(`Wrote ${out}`)
