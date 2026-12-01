// Captures the Chain of Thought, Reasoning and Plan examples in headless
// Chromium for UI reviews: desktop and narrow pages in both themes, then
// states that differ from the first render: each demo while it streams and
// once it's done, keyboard focus on a step in dark mode, right-to-left text
// in dark mode, and the patterns on a narrow screen with text at 200%. Run
// `bun run capture:thinking-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createThinkingExamples } from './server.tsx'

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
    name: 'reasoning-streaming-light',
    width: desktop,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    clip: '[data-example="Reasoning: demo"]',
    async prepare(page) {
      let demo = example(page, 'Reasoning: demo')
      await demo.getByRole('button', { name: 'Run', exact: true }).click()
      await demo.getByText('I should check', { exact: false }).waitFor({ timeout: 10_000 })
    },
  },
  {
    name: 'chain-of-thought-running-dark',
    width: desktop,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
    clip: '[data-example="Chain of thought: demo"]',
    async prepare(page) {
      let demo = example(page, 'Chain of thought: demo')
      await demo.getByRole('button', { name: 'Run', exact: true }).click()
      await demo.getByText('Searching the web', { exact: false }).waitFor({ timeout: 10_000 })
    },
  },
  {
    name: 'chain-of-thought-done-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Chain of thought: demo"]',
    async prepare(page) {
      let demo = example(page, 'Chain of thought: demo')
      await demo.getByRole('button', { name: 'Run', exact: true }).click()
      let done = demo.getByRole('button', { name: 'Researched in 3 steps', exact: true })
      await done.waitFor({ timeout: 15_000 })
      await done.click()
      await demo.getByRole('button', { name: 'Searched the web for image cache key', exact: true }).click()
    },
  },
  {
    name: 'plan-streaming-dark',
    width: desktop,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
    clip: '[data-example="Plan: demo"]',
    async prepare(page) {
      let demo = example(page, 'Plan: demo')
      await demo.getByRole('button', { name: 'Run', exact: true }).click()
      await demo.getByRole('button', { name: /2 of 4 done/ }).waitFor({ timeout: 10_000 })
    },
  },
  {
    name: 'step-focus-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Chain of thought: finished"]',
    async prepare(page) {
      let finished = example(page, 'Chain of thought: finished')
      await finished.getByRole('button', { name: 'Searched the web for image cache key', exact: true }).focus()
      await page.keyboard.press('Enter')
      await page.keyboard.press('Tab')
      await page.keyboard.press('Shift+Tab')
    },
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
    clip: '[aria-labelledby="plan"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/thinking/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createThinkingExamples()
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
    process.stdout.write(`✓ docs/images/thinking/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
