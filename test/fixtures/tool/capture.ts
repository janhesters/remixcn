// Captures the Tool, Confirmation and Stack Trace examples in headless
// Chromium for UI reviews: desktop and narrow pages in both themes, then
// states that differ from the first render: the tool demo once it's done
// with its failed call open, a question answered from the keyboard in dark
// mode, the confirmation demo after an approval, a stack with its framework
// frames open and keyboard focus on a frame link, the tool states in forced
// colors, right-to-left text in dark mode, and the stacks on a narrow screen
// with text at 200%. Run `bun run capture:tool-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createToolExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // Running titles shimmer only without reduced motion.
  reducedMotion?: 'reduce' | 'no-preference'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state.
  clip?: string
  // Capture the viewport instead of the full page, such as for an open dialog.
  viewport?: boolean
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'tool-demo-finished-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Tool demo"]',
    async prepare(page) {
      let demo = example(page, 'Tool demo')
      await demo.getByRole('button', { name: 'Send message' }).click()
      // Replay shows from the first call on; the run is done once the reply shows and Replay works again.
      await demo.getByText('Node 24 and npm 11 are installed. pnpm is not.').waitFor({ timeout: 15_000 })
      await demo.locator('button:not([aria-disabled="true"]):not([disabled])', { hasText: 'Replay' }).waitFor()
      await demo.getByRole('button', { name: /^Failed to run pnpm --version/ }).click()
      await demo.getByText('command not found: pnpm').waitFor()
    },
  },
  {
    name: 'confirmation-answered-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Decision log"]',
    async prepare(page) {
      await example(page, 'Decision log').getByRole('button', { name: 'Approve' }).focus()
      await page.keyboard.press('Enter')
      await example(page, 'Decision log').getByRole('listitem').waitFor()
    },
  },
  {
    name: 'confirmation-demo-approved-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Confirmation demo"]',
    async prepare(page) {
      let demo = example(page, 'Confirmation demo')
      await demo.getByRole('button', { name: 'Send message' }).click()
      await demo.getByRole('button', { name: 'Approve' }).click()
      await demo.getByText('Removed the dist folder.').waitFor({ timeout: 15_000 })
    },
  },
  {
    name: 'stack-trace-frames-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Frames"]',
    async prepare(page) {
      let frames = example(page, 'Frames')
      await frames.getByRole('button', { name: '3 framework frames' }).click()
      await frames.getByRole('link', { name: /^formatInvoice/ }).focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
    },
  },
  {
    name: 'tool-states-forced-colors',
    width: desktop,
    colorScheme: 'dark',
    forcedColors: 'active',
    clip: '[data-example="Tool states"]',
  },
  {
    name: 'right-to-left-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[aria-labelledby="direction"]',
  },
  {
    name: 'narrow-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[aria-labelledby="stack-trace"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/tool/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createToolExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: shot.reducedMotion ?? 'reduce',
    })
    await page.goto(server.baseUrl)
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    await shot.prepare?.(page)
    // Off the page, so no row shows its hover color.
    await page.mouse.move(0, 0)

    let path = `${output}${shot.name}.png`
    if (shot.clip) {
      // A margin keeps the focus ring, which sits outside the part, in the picture.
      // A full-page clip counts from the top of the page, not of the scrolled viewport.
      let clip = await page
        .locator(shot.clip)
        .first()
        .evaluate((element) => {
          let box = element.getBoundingClientRect()
          let margin = 16
          return {
            x: Math.max(0, box.x + window.scrollX - margin),
            y: Math.max(0, box.y + window.scrollY - margin),
            width: box.width + 2 * margin,
            height: box.height + 2 * margin,
          }
        })
      await page.screenshot({ path, clip, fullPage: true })
    } else {
      await page.screenshot({ path, fullPage: !shot.viewport })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/tool/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
