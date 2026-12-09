// The screenshots `capture.ts` takes of the AI Message, Checkpoint and
// Suggestion examples, each with the state it prepares and the part it
// crops, so a test can check what each crop holds.
import type { Page } from 'playwright'

export interface Shot {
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

export const shots: Shot[] = [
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
    name: 'ai-message-retried-after-refused-copy-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="AI Message demo"]',
    async prepare(page) {
      await page.evaluate(() => {
        navigator.clipboard.writeText = () => Promise.reject(new DOMException('Refused.', 'NotAllowedError'))
      })
      let reply = example(page, 'AI Message demo').locator('[data-from="assistant"]')
      await reply.getByRole('button', { name: 'Copy', exact: true }).click()
      await reply.getByRole('button', { name: "Couldn't copy" }).waitFor()
      await page.clock.pauseAt(Date.now() + 1000)
      await reply.getByRole('button', { name: 'Retry' }).click()
      await page.clock.runFor(500)
      await reply.getByRole('button', { name: 'Copy', exact: true }).waitFor()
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
  { name: 'right-to-left-dark', width: desktop, colorScheme: 'dark', clip: 'section[aria-labelledby="direction"]' },
  {
    name: 'narrow-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[data-example="AI Message demo"]',
  },
]
