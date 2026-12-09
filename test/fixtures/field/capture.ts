// Captures the Field, Input, Label, Native Select and Textarea examples in
// headless Chromium for UI reviews: the desktop page in both themes, the
// narrow page in both themes in three parts, and the important non-default
// states: the browser's validation messages in the invoice form, an email
// message that follows what was typed after a submit, a save the
// server refused, recipient rows that changed, keyboard focus on an invalid
// field in forced colors, a theme panel with text at 200%, the Subscription
// Plan radio group its legend names, right-to-left text, and the invoice form
// typed into without JavaScript after theme.css failed to load, and on
// /pinned a controlled Native Select that shows its option's own selected
// once it hydrates and after its owner's update. Run
// `bun run capture:field-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createFieldExamples } from './server.tsx'

interface Shot {
  name: string
  // The page to open, / by default.
  path?: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state.
  clip?: string
  // Capture this element through its own screenshot, which scrolls it into view first. Without theme.css, a field
  // group outside the window renders only near it, so page coordinates shift as a full-page capture resizes the window.
  element?: string
  // Capture the page from the top of one element to the top of another, or to the end.
  part?: { from: string; to?: string }
  // Aborts theme.css and turns JavaScript off, as a failed stylesheet leaves a page without scripting.
  themeFailed?: boolean
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390
// The narrow page is too tall for one picture, so it comes in three parts.
const parts = [
  { from: 'body', to: '#validation' },
  { from: '#validation', to: '#native-select' },
  { from: '#native-select' },
]

async function submitInvoice(page: Page, values: Record<string, string>) {
  let form = page.locator('[data-example="field-invoice"]')
  for (let [label, value] of Object.entries(values)) await form.getByLabel(label).fill(value)
  await form.getByRole('button', { name: 'Create invoice' }).click()
}

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  ...(['light', 'dark'] as const).flatMap((colorScheme) =>
    parts.map((part, index) => ({ name: `narrow-${colorScheme}-${index + 1}`, width: narrow, colorScheme, part })),
  ),
  {
    name: 'invoice-browser-errors-light',
    width: desktop,
    colorScheme: 'light',
    clip: '#validation',
    async prepare(page) {
      await submitInvoice(page, { 'Billing email (required)': 'ap@' })
      await page.locator('#invoice-customer-error').waitFor()
    },
  },
  {
    name: 'invoice-error-follows-typing-light',
    width: desktop,
    colorScheme: 'light',
    clip: '#validation',
    async prepare(page) {
      await submitInvoice(page, {})
      await page.locator('#invoice-email-error').waitFor()
      await page.locator('[data-example="field-invoice"]').getByLabel('Billing email (required)').fill('ap@')
    },
  },
  {
    name: 'invoice-refused-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '#validation',
    async prepare(page) {
      await submitInvoice(page, {
        'Customer (required)': 'Closed Account Ltd',
        'Billing email (required)': 'ap@closed.example',
        'Amount (required)': '120',
        'Due date (required)': '2026-12-01',
      })
      await page.locator('#invoice-form-error').waitFor()
    },
  },
  {
    name: 'recipients-changing-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="field-recipients"]',
    async prepare(page) {
      let recipients = page.locator('[data-example="field-recipients"]')
      await recipients.getByRole('button', { name: 'Add recipient' }).click()
      await recipients.getByLabel('Recipient 2', { exact: true }).fill('accounts receivable')
      await recipients.getByLabel('Recipient 2', { exact: true }).press('Tab')
      await recipients.locator('#recipient-2-error').waitFor()
    },
  },
  {
    name: 'forced-colors',
    width: desktop,
    colorScheme: 'light',
    forcedColors: 'active',
    clip: '[data-theme="light"]',
    async prepare(page) {
      await page.locator('#light-email').focus()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Shift+Tab')
    },
  },
  {
    name: 'narrow-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-theme="light"]',
  },
  {
    name: 'subscription-plan-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="field-subscription-plan"]',
  },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', clip: '#right-to-left' },
  { name: 'native-select-own-selected-light', path: '/pinned', width: desktop, colorScheme: 'light', clip: 'main' },
  {
    name: 'native-select-own-selected-updated-dark',
    path: '/pinned',
    width: desktop,
    colorScheme: 'dark',
    clip: 'main',
    async prepare(page) {
      let pinned = page.locator('[data-pinned="currency"]')
      await pinned.getByRole('button', { name: "Set the owner's value to USD" }).click()
      await pinned.getByText("The owner's value is USD.").waitFor()
    },
  },
  {
    name: 'invoice-theme-failed-light',
    width: desktop,
    colorScheme: 'light',
    element: '[data-example="field-invoice"]',
    themeFailed: true,
    async prepare(page) {
      let form = page.locator('[data-example="field-invoice"]')
      await form.getByRole('heading', { name: 'Invoice', exact: true }).click()
      await page.keyboard.press('Tab')
      await page.keyboard.type('Globex AG')
    },
  },
]

const output = fileURLToPath(new URL('../../../docs/images/field/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createFieldExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

/** The page coordinates of an element's box, with a margin that keeps a focus ring in the picture. */
function bounds(page: Page, selector: string, margin: number) {
  return page
    .locator(selector)
    .first()
    .evaluate((element, margin) => {
      let box = element.getBoundingClientRect()
      return {
        x: Math.max(0, box.x + window.scrollX - margin),
        y: Math.max(0, box.y + window.scrollY - margin),
        width: box.width + 2 * margin,
        height: box.height + 2 * margin,
      }
    }, margin)
}

try {
  for (let shot of shots) {
    let context = await browser.newContext({
      viewport: { width: shot.width, height: 900 },
      javaScriptEnabled: !shot.themeFailed,
    })
    let page = await context.newPage()
    if (shot.themeFailed) await page.route('**/lib/theme.css*', (route) => route.abort())
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: 'reduce',
    })
    await page.goto(new URL(shot.path ?? '/', server.baseUrl).href)
    if (!shot.themeFailed) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    await shot.prepare?.(page)

    let path = `${output}${shot.name}.png`
    if (shot.element) {
      await page.locator(shot.element).screenshot({ path })
    } else if (shot.clip) {
      // A full-page clip counts from the top of the page, not of the scrolled viewport.
      await page.screenshot({ path, clip: await bounds(page, shot.clip, 16), fullPage: true })
    } else if (shot.part) {
      let top = shot.part.from === 'body' ? 0 : (await bounds(page, shot.part.from, 0)).y
      let bottom = shot.part.to
        ? (await bounds(page, shot.part.to, 0)).y
        : await page.evaluate(() => document.documentElement.scrollHeight)
      await page.screenshot({ path, clip: { x: 0, y: top, width: shot.width, height: bottom - top }, fullPage: true })
    } else {
      await page.screenshot({ path, fullPage: true })
    }

    await context.close()
    process.stdout.write(`✓ docs/images/field/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
