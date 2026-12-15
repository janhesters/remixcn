// Captures the Context, Model Selector and Prompt Input examples in headless
// Chromium for UI reviews: the desktop page in both themes, the narrow page
// in both themes in two parts, and the interactive states: the open Context
// card near and past the limit, the open model menu, attached files with a
// typed message and the send button's focus, a message sent from the send
// button with focus back in the field, right-to-left text, and a narrow
// composer with text at 200%.
// Run `bun run capture:composer-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createComposerExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state, with room around it for a card or menu.
  clip?: string
  margin?: { inline?: number; blockEnd?: number }
  // Capture the page from the top of one element to the top of another, or to the end.
  part?: { from: string; to?: string }
  prepare?: (page: Page) => Promise<void>
}

const desktop = 1280
const narrow = 390
// The narrow page is too tall for one picture, so it comes in two parts.
const parts = [{ from: 'body', to: '#themes' }, { from: '#themes' }]

const example = (page: Page, id: string) => page.locator(`[data-example="${id}"]`).first()
const file = (name: string, text: string) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(text) })

const shots: Shot[] = [
  { name: 'desktop-light', width: desktop, colorScheme: 'light' },
  { name: 'desktop-dark', width: desktop, colorScheme: 'dark' },
  ...(['light', 'dark'] as const).flatMap((colorScheme) =>
    parts.map((part, index) => ({ name: `narrow-${colorScheme}-${index + 1}`, width: narrow, colorScheme, part })),
  ),
  {
    name: 'context-open-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="context-example"]',
    margin: { blockEnd: 260 },
    async prepare(page) {
      await example(page, 'context-example').getByRole('button').hover()
      // The card renders through a portal at the end of the body, beside its button.
      await page.locator('[data-slot="context-content"]:popover-open').waitFor()
    },
  },
  {
    name: 'context-over-limit-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="context-limits"]',
    margin: { blockEnd: 280 },
    async prepare(page) {
      let limits = example(page, 'context-limits')
      await limits.getByRole('button', { name: '106% context' }).focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
      await page.locator('[data-slot="context-content"]:popover-open', { hasText: '212k / 200k' }).waitFor()
      // The card of the button before it closes after its delay.
      await page.locator('[data-slot="context-content"]:popover-open').nth(1).waitFor({ state: 'detached' })
    },
  },
  {
    name: 'model-menu-open-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="model-selector-example"]',
    margin: { blockEnd: 260 },
    async prepare(page) {
      let selector = example(page, 'model-selector-example')
      await selector.getByRole('button', { name: /^Model:/ }).focus()
      await page.keyboard.press('ArrowDown')
      await page.locator('[role="menuitemradio"]:focus').waitFor()
      await page.keyboard.press('ArrowDown')
      await page.locator('[role="menuitemradio"][value="gpt-5-mini"]:focus').waitFor()
      // Its focus ring and highlight paint a frame later; one run caught the menu before.
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
    },
  },
  {
    name: 'files-attached-focus-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[data-example="prompt-input-example"]',
    async prepare(page) {
      let prompt = example(page, 'prompt-input-example')
      await prompt
        .getByLabel('Attach files')
        .setInputFiles([
          file('quarterly-report-with-a-long-name.pdf', 'Made-up report.'),
          file('notes.txt', 'Made-up notes.'),
        ])
      await prompt.getByRole('textbox', { name: 'Message' }).fill('Summarize both files.\nKeep it short.')
      await prompt.getByRole('button', { name: 'Send' }).focus()
      await page.keyboard.press('Shift+Tab')
      await page.keyboard.press('Tab')
    },
  },
  {
    name: 'message-sent-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="prompt-input-example"]',
    async prepare(page) {
      let prompt = example(page, 'prompt-input-example')
      await prompt.getByLabel('Attach files').setInputFiles([file('notes.txt', 'Made-up notes.')])
      await prompt.getByRole('textbox', { name: 'Message' }).fill('Fix the header spacing.')
      // Sent from the keyboard on Send, which hands focus to the cleared field.
      await prompt.getByRole('button', { name: 'Send' }).focus()
      await page.keyboard.press('Enter')
      await prompt.locator('li').waitFor()
    },
  },
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', clip: 'section[aria-labelledby="direction"]' },
  {
    name: 'narrow-text-200-light',
    width: 320,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="prompt-input-example"]',
    async prepare(page) {
      await example(page, 'prompt-input-example')
        .getByLabel('Attach files')
        .setInputFiles([file('quarterly-report-with-a-long-name.pdf', 'Made-up report.')])
    },
  },
]

const output = fileURLToPath(new URL('../../../docs/images/composer/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createComposerExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

/** The page coordinates of an element's box, with a margin that keeps a focus ring, a card or a menu in the picture. */
function bounds(page: Page, selector: string, margin: { inline?: number; blockEnd?: number } = {}) {
  return page
    .locator(selector)
    .first()
    .evaluate(
      (element, { inline, blockEnd }) => {
        let box = element.getBoundingClientRect()
        let x = Math.max(0, box.x + window.scrollX - inline)
        let y = Math.max(0, box.y + window.scrollY - 16)
        return {
          x,
          y,
          width: Math.min(box.width + 2 * inline, document.documentElement.scrollWidth - x),
          height: box.height + 16 + blockEnd,
        }
      },
      { inline: margin.inline ?? 16, blockEnd: margin.blockEnd ?? 16 },
    )
}

try {
  for (let shot of shots) {
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({ colorScheme: shot.colorScheme, reducedMotion: 'reduce' })
    await page.goto(server.baseUrl)
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.evaluate((size) => (document.documentElement.style.fontSize = size), shot.fontSize)
    // An open card or menu fits the room below its button, so the clipped example starts at the top of the window.
    if (shot.clip)
      await page
        .locator(shot.clip)
        .first()
        .evaluate((element) => element.scrollIntoView({ block: 'start' }))
    await shot.prepare?.(page)

    let path = `${output}${shot.name}.png`
    if (shot.clip) {
      // A full-page clip counts from the top of the page, not of the scrolled viewport.
      await page.screenshot({ path, clip: await bounds(page, shot.clip, shot.margin), fullPage: true })
    } else if (shot.part) {
      let top = shot.part.from === 'body' ? 0 : (await bounds(page, shot.part.from)).y + 16
      let bottom = shot.part.to
        ? (await bounds(page, shot.part.to)).y + 16
        : await page.evaluate(() => document.documentElement.scrollHeight)
      await page.screenshot({ path, clip: { x: 0, y: top, width: shot.width, height: bottom - top }, fullPage: true })
    } else {
      await page.screenshot({ path, fullPage: true })
    }

    await page.close()
    process.stdout.write(`✓ docs/images/composer/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
