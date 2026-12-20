// Captures the Task, Queue and Subagent examples in headless Chromium for
// UI reviews: desktop and narrow pages in both themes, then states that
// differ from the first render: each demo while it runs and after Stop,
// keyboard focus on an opened task in dark mode, the states in forced
// colors, right-to-left text in dark mode, the files the Task links open
// on desktop and narrow screens, and the examples on a narrow screen with
// text at 200%. Run `bun run capture:agent-work-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createAgentWorkExamples } from './server.tsx'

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
    name: 'task-demo-running-light',
    width: desktop,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    clip: '[data-example="Task demo"]',
    async prepare(page) {
      let demo = example(page, 'Task demo')
      await demo.getByRole('button', { name: 'Run again' }).click()
      await demo.getByRole('button', { name: /^Updating the page metadata/ }).waitFor({ timeout: 10_000 })
    },
  },
  {
    name: 'task-demo-stopped-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Task demo"]',
    async prepare(page) {
      let demo = example(page, 'Task demo')
      await demo.getByRole('button', { name: 'Run again' }).click()
      await demo.getByText('Reading app/layout.tsx').waitFor({ timeout: 10_000 })
      await demo.getByRole('button', { name: 'Stop' }).click()
      await demo.getByRole('button', { name: /^Finding the project files/ }).click()
    },
  },
  {
    name: 'queue-demo-running-light',
    width: desktop,
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    clip: '[data-example="Queue demo"]',
    async prepare(page) {
      let demo = example(page, 'Queue demo')
      await demo.getByRole('button', { name: 'Run again' }).click()
      await demo.getByRole('button', { name: '2 completed' }).waitFor({ timeout: 10_000 })
    },
  },
  {
    name: 'subagent-demo-running-dark',
    width: desktop,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
    clip: '[data-example="Subagent demo"]',
    async prepare(page) {
      let demo = example(page, 'Subagent demo')
      await demo.getByRole('button', { name: 'Run again' }).click()
      await demo.getByRole('button', { name: /^Ran sed/ }).waitFor({ timeout: 10_000 })
      await demo.getByRole('button', { name: /^Ran grep/ }).click()
      // The panel's opening ends. The shimmer, the spinner and the scroll fade never do.
      await demo.evaluate((element) =>
        Promise.all(
          element
            .getAnimations({ subtree: true })
            .filter(
              (animation) =>
                animation.timeline === document.timeline && animation.effect?.getComputedTiming().endTime !== Infinity,
            )
            .map((animation) => animation.finished),
        ).then(() => undefined),
      )
    },
  },
  {
    name: 'task-focus-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Task states"]',
    async prepare(page) {
      await example(page, 'Task states')
        .getByRole('button', { name: /^Failed to update/ })
        .focus()
      await page.keyboard.press('Enter')
    },
  },
  {
    name: 'states-forced-colors',
    width: desktop,
    colorScheme: 'dark',
    forcedColors: 'active',
    clip: '[aria-labelledby="subagent"]',
  },
  {
    name: 'server-only-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Server only"]',
  },
  {
    name: 'right-to-left-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[aria-labelledby="direction"]',
  },
  {
    name: 'files-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[aria-labelledby="files"]',
  },
  {
    name: 'files-narrow-dark',
    width: narrow,
    colorScheme: 'dark',
    clip: '[aria-labelledby="files"]',
  },
  {
    name: 'narrow-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="Subagent states"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/agent-work/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createAgentWorkExamples()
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
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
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
      await page.screenshot({ path, fullPage: true })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/agent-work/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
