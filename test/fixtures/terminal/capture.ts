// Captures the Terminal and Test Results examples in headless Chromium for
// UI reviews: desktop and narrow pages in both themes, then states that
// differ from the first render: the Terminal demo while it streams, the
// output scrolled back while new lines arrive, the tests while they run,
// keyboard focus on a suite in dark mode, rows a listener kept as they were
// after Enter, the failed rows in forced colors, right-to-left text in dark
// mode, and the rows on a narrow screen with text at 200%. Run
// `bun run capture:terminal-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createTerminalExamples } from './server.tsx'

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

/** Cancels every Collapsible change on the page, then presses Enter on each row, so the last one keeps focus. */
async function pressCancelled(page: Page, rows: Array<[example: string, name: string]>) {
  await page.evaluate(() =>
    document.addEventListener('remixcn:collapsible-change', (event) => event.preventDefault(), { capture: true }),
  )
  for (let [title, name] of rows) {
    await example(page, title).getByRole('button', { name }).focus()
    await page.keyboard.press('Enter')
  }
}

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'terminal-streaming-light',
    width: desktop,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    clip: '[data-example="Terminal demo"]',
    async prepare(page) {
      let demo = example(page, 'Terminal demo')
      await demo.getByRole('button', { name: 'Replay' }).click()
      await demo.getByText(' ✓ app/payments/matching.test.ts (9 tests) 35ms').waitFor()
    },
  },
  {
    name: 'terminal-scrolled-back-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Terminal demo"]',
    async prepare(page) {
      let demo = example(page, 'Terminal demo')
      await demo.getByRole('button', { name: 'Replay' }).click()
      await demo.getByText(' ✓ app/reports/export.test.ts (3 tests) 61ms').waitFor()
      let output = demo.locator('[data-slot="code-block-content"]').last()
      await output.evaluate((node) => (node.scrollTop = 0))
      await demo.getByText('Tests  57 passed (57)').waitFor()
      await output.focus()
    },
  },
  {
    name: 'test-results-running-light',
    width: desktop,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    clip: '[data-example="Test results demo"]',
    async prepare(page) {
      let demo = example(page, 'Test results demo')
      await demo.getByRole('button', { name: 'Replay' }).click()
      await demo.getByRole('button', { name: /^Running pnpm test checkout/ }).click()
    },
  },
  {
    name: 'suites-focus-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Suites"]',
    async prepare(page) {
      let suites = example(page, 'Suites')
      await suites.getByRole('button', { name: /^auth\.test\.ts/ }).focus()
      await page.keyboard.press('Enter')
    },
  },
  {
    name: 'terminal-cancelled-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[aria-labelledby="terminal"]',
    prepare: (page) =>
      pressCancelled(page, [
        ['Exit code', 'Ran pnpm install'],
        ['Exit code', 'pnpm lint exited with code 1'],
      ]),
  },
  {
    name: 'test-results-cancelled-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[aria-labelledby="test-results"]',
    prepare: (page) =>
      pressCancelled(page, [
        ['Test results states', 'Ran 3 tests'],
        ['Suites', 'Ran 8 tests'],
      ]),
  },
  {
    name: 'failures-forced-colors',
    width: desktop,
    colorScheme: 'dark',
    forcedColors: 'active',
    clip: '[aria-labelledby="themes"]',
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
    clip: '[aria-labelledby="test-results"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/terminal/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createTerminalExamples()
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
    process.stdout.write(`✓ docs/images/terminal/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
