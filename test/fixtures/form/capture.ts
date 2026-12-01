// Captures the Form recipe in headless Chromium for UI reviews: the page in
// both themes on a desktop and a narrow window, and its states: a field the
// server rejected, the browser's messages, a refused save, a saved invoice,
// and a rejected field on a narrow window with text at 200%. Run
// `bun run capture:form-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createFormExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390

const valid = {
  'Customer (required)': 'Globex AG',
  'Billing email (required)': 'ap@globex.example',
  'Amount (required)': '120',
  'Due date (required)': '2026-12-01',
}

async function submit(page: Page, values: Record<string, string>, waitFor: string) {
  let form = page.locator('#invoice-form')
  for (let [label, value] of Object.entries(values)) await form.getByLabel(label, { exact: true }).fill(value)
  await form.getByRole('button', { name: 'Create invoice' }).click()
  await page.locator(waitFor).waitFor()
}

const rejected = (page: Page) => submit(page, { ...valid, 'Amount (required)': '25000' }, '#invoice-form-amount-error')

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  { name: 'server-error-light', width: desktop, colorScheme: 'light', prepare: rejected },
  { name: 'server-error-dark', width: desktop, colorScheme: 'dark', prepare: rejected },
  {
    name: 'browser-errors-light',
    width: desktop,
    colorScheme: 'light',
    prepare: (page) => submit(page, { 'Billing email (required)': 'ap@' }, '#invoice-form-customer-error'),
  },
  {
    name: 'refused-save-dark',
    width: desktop,
    colorScheme: 'dark',
    prepare: (page) => submit(page, { ...valid, 'Customer (required)': 'Closed Account Ltd' }, '#invoice-form-error'),
  },
  {
    name: 'saved-light',
    width: desktop,
    colorScheme: 'light',
    prepare: (page) => submit(page, valid, '#invoice-form-notice'),
  },
  {
    name: 'narrow-server-error-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    prepare: rejected,
  },
]

const output = fileURLToPath(new URL('../../../docs/images/form/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createFormExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({ colorScheme: shot.colorScheme, reducedMotion: 'reduce' })
    await page.goto(server.baseUrl)
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await shot.prepare?.(page)
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    // Focus rings belong in the pictures of a refused form, but not the caret's blink.
    await page.evaluate(() => (document.documentElement.style.caretColor = 'transparent'))

    await page.screenshot({ path: `${output}${shot.name}.png`, fullPage: true })
    await page.close()
    process.stdout.write(`✓ docs/images/form/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
