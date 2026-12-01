// Captures the AI Message, Checkpoint and Suggestion examples in headless
// Chromium for UI reviews: the desktop and narrow pages in both themes, and
// the important non-default states: a streaming reply, a copied and rated
// reply with a tooltip open from the keyboard, a restored checkpoint, a
// picked suggestion, a scrolled row of suggestions, a focused one at 320px
// with text at 200%, forced colors, right-to-left text, and a narrow screen
// with text at 200%.
// Run `bun run capture:turn-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createTurnExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state.
  clip?: string
  // Capture the clipped element as the window shows it. A full-page capture
  // resizes the window, which scrolls a focused row of suggestions away.
  inView?: boolean
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390

const example = (page: Page, id: string) => page.locator(`[data-example="${id}"]`).first()

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'ai-message-streaming-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="AI Message demo"]',
    async prepare(page) {
      // Paused, the stream moves only as far as runFor takes it.
      await page.clock.pauseAt(Date.now() + 1000)
      await example(page, 'AI Message demo').getByRole('button', { name: 'Retry' }).click()
      await page.clock.runFor(500)
    },
  },
  {
    name: 'ai-message-actions-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="AI Message demo"]',
    async prepare(page) {
      let demo = example(page, 'AI Message demo')
      let reply = demo.locator('[data-from="assistant"]')
      await reply.getByRole('button', { name: 'Copy', exact: true }).click()
      await reply.getByRole('button', { name: 'Copied' }).waitFor()
      await reply.getByRole('button', { name: 'Good response' }).click()
      await reply.getByRole('button', { name: 'Good response' }).focus()
      await page.keyboard.press('Tab')
      await page.locator('[data-slot="tooltip-content"]:popover-open').waitFor()
    },
  },
  {
    name: 'checkpoint-restored-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Checkpoint demo"]',
    async prepare(page) {
      let demo = example(page, 'Checkpoint demo')
      await demo.getByRole('button', { name: 'Restore to Button renamed' }).focus()
      await page.keyboard.press('Enter')
      await demo.getByRole('status').filter({ hasText: 'Restored to Button renamed' }).waitFor({ state: 'attached' })
    },
  },
  {
    name: 'suggestion-picked-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Suggestion demo"]',
    async prepare(page) {
      await example(page, 'Suggestion demo').getByRole('button', { name: 'Fix the failing build' }).click()
    },
  },
  {
    name: 'suggestion-scrolled-focus-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Suggestion log"]',
    async prepare(page) {
      let log = example(page, 'Suggestion log')
      await log.getByRole('button', { name: 'Write tests for the form' }).focus()
      await page.keyboard.press('Tab')
      await page.keyboard.press('Shift+Tab')
      await log.locator('[data-scrollable="start end"]').waitFor()
    },
  },
  {
    name: 'states-forced-colors',
    width: desktop,
    colorScheme: 'light',
    forcedColors: 'active',
    clip: '[data-example="Custom content"]',
    async prepare(page) {
      let reply = example(page, 'Custom content').locator('[data-from="assistant"]')
      await reply.getByRole('button', { name: 'Bad response' }).focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
    },
  },
  {
    name: 'suggestion-focus-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="Suggestion log"]',
    inView: true,
    async prepare(page) {
      let log = example(page, 'Suggestion log')
      await log.getByRole('button', { name: 'Fix the failing build' }).focus()
      for (let index = 0; index < 3; index++) await page.keyboard.press('Tab')
      await log.locator('[data-scrollable^="start"]').waitFor()
    },
  },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', clip: '#direction' },
  {
    name: 'narrow-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="AI Message demo"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/turn/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createTurnExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

/** The page coordinates of an element's box, with a margin that keeps a focus ring and tooltip in the picture. */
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
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: 'reduce',
    })
    // The screenshots never touch the real clipboard.
    await page.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.resolve()
    })
    // A paused clock keeps streams and statuses where a shot leaves them.
    await page.clock.install()
    await page.goto(server.baseUrl)
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    await shot.prepare?.(page)

    let path = `${output}${shot.name}.png`
    if (shot.clip && shot.inView) {
      await page.locator(shot.clip).first().screenshot({ path })
    } else if (shot.clip) {
      // A full-page clip counts from the top of the page, not of the scrolled viewport.
      await page.screenshot({ path, clip: await bounds(page, shot.clip, 24), fullPage: true })
    } else {
      await page.screenshot({ path, fullPage: true })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/turn/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
