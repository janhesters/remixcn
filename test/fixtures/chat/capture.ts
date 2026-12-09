// Captures the Chat examples in headless Chromium for UI reviews: the
// desktop and narrow pages in both themes, and the states in between: an
// empty conversation, a question waiting for its reply, a reply streaming,
// a stopped reply with Stop gone, a reply stopped before its first chunk
// with Retry alone, a draft typed while Send waits, a reader scrolled back
// with the jump to the latest message, attached files, forced colors,
// right-to-left text, and a narrow screen with text at 200%.
// Run `bun run capture:chat-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createChatExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state.
  clip?: string
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390
const first = 'Add a dark mode toggle to the settings page.'

const demo = (page: Page, id = 'Chat demo') => page.locator(`[data-example="${id}"]`).first()

/** Sends the first suggestion and lets the paused clock run the reply this far. */
async function sendAndRun(page: Page, id: string, ms: number) {
  await demo(page, id).getByRole('button', { name: first }).click()
  await page.clock.runFor(ms)
}

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  { name: 'narrow-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-dark', width: narrow, colorScheme: 'dark' },
  { name: 'empty-light', width: desktop, colorScheme: 'light', clip: '[data-example="Chat demo"]' },
  {
    name: 'pending-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Chat demo"]',
    prepare: (page) => sendAndRun(page, 'Chat demo', 300),
  },
  {
    name: 'streaming-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Chat demo"]',
    prepare: (page) => sendAndRun(page, 'Chat demo', 1400),
  },
  {
    name: 'stopped-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Chat demo"]',
    async prepare(page) {
      await sendAndRun(page, 'Chat demo', 1200)
      await demo(page).getByRole('button', { name: 'Stop' }).click()
      await page.clock.runFor(100)
    },
  },
  {
    name: 'stopped-early-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Chat demo"]',
    async prepare(page) {
      // Stopped before its first chunk: the reply has no text, so it offers Retry alone.
      await sendAndRun(page, 'Chat demo', 300)
      await demo(page).getByRole('button', { name: 'Stop' }).click()
      await page.clock.runFor(100)
    },
  },
  {
    name: 'busy-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="Chat demo"]',
    async prepare(page) {
      // A draft typed while the reply streams: Send is off, with Stop beside it.
      await sendAndRun(page, 'Chat demo', 1200)
      await demo(page).getByRole('textbox', { name: 'Message' }).fill('Also add a keyboard shortcut.')
    },
  },
  {
    name: 'scrolled-back-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Saved thread"]',
    async prepare(page) {
      await sendAndRun(page, 'Saved thread', 1400)
      let viewport = demo(page, 'Saved thread').locator('[data-slot="message-scroller-viewport"]')
      await viewport.focus()
      await page.keyboard.press('PageUp')
      await page.clock.runFor(300)
      await demo(page, 'Saved thread')
        .locator('[data-slot="message-scroller-button"][data-active="true"]')
        .waitFor({ state: 'attached' })
    },
  },
  {
    name: 'files-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Chat demo"]',
    async prepare(page) {
      let chat = demo(page)
      await chat.locator('input[type="file"]').setInputFiles([
        { name: 'build-log.txt', mimeType: 'text/plain', buffer: Buffer.from('✓ Compiled') },
        { name: 'settings-screenshot.png', mimeType: 'image/png', buffer: Buffer.from('png') },
      ])
      await chat.getByRole('textbox', { name: 'Message' }).fill('Why did the build fail?')
      await chat.getByRole('button', { name: 'Send' }).click()
      await page.clock.runFor(4000)
      // The question and its files, at the start of the thread.
      await chat.locator('[data-slot="message-scroller-viewport"]').focus()
      await page.keyboard.press('Home')
    },
  },
  {
    name: 'states-forced-colors',
    width: desktop,
    colorScheme: 'light',
    forcedColors: 'active',
    clip: '[data-example="Chat demo"]',
    async prepare(page) {
      await sendAndRun(page, 'Chat demo', 1200)
      await demo(page).getByRole('button', { name: 'Stop' }).focus()
    },
  },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', clip: '#direction ~ div' },
  {
    name: 'narrow-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="Saved thread"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/chat/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createChatExamples()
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
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: 'reduce',
    })
    await page.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.resolve()
    })
    await page.clock.install()
    await page.goto(server.baseUrl)
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    // The transcripts' opening scroll runs on animation frames, before the clock stops.
    await page.clock.runFor(500)
    await page.clock.pauseAt(Date.now() + 60_000)
    // Mouse in the corner, so nothing shows a hover.
    await page.mouse.move(shot.width - 1, 1)
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    await shot.prepare?.(page)
    // Lets the scroller settle its frames after the last step.
    await page.clock.runFor(100)

    let path = `${output}${shot.name}.png`
    if (shot.clip) {
      // A full-page clip counts from the top of the page, not of the scrolled viewport.
      await page.screenshot({ path, clip: await bounds(page, shot.clip, 16), fullPage: true })
    } else {
      await page.screenshot({ path, fullPage: true })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/chat/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
