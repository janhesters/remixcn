// Captures the Sources, Inline Citation and File Tree examples in headless
// Chromium for UI reviews: desktop and 390px pages in both themes, then
// states that differ from the first render: a citation's card opened with
// the keyboard, a file tree after the keyboard closed a folder and selected
// a file, a controlled tree whose owner cleared the selection after removing
// the selected file, the sources demo while it plays, the selected file in
// forced colors, right-to-left text, and a 390px screen with text at 200%.
// Each narrow shot's name says its width, 390px, a phone's. The 320px reflow,
// also with text at 200%, is checked in test/references.test.e2e.ts, not
// captured. Run `bun run capture:references-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createReferencesExamples } from './server.tsx'

interface Shot {
  name: string
  width: number
  colorScheme: 'light' | 'dark'
  forcedColors?: 'active'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  // Capture only this element, after preparing its state.
  clip?: string
  // Capture the viewport instead of the full page, such as for an open card.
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
  { name: 'narrow-390-light', width: narrow, colorScheme: 'light' },
  { name: 'narrow-390-dark', width: narrow, colorScheme: 'dark' },
  {
    name: 'citation-keyboard-dark',
    width: desktop,
    colorScheme: 'dark',
    viewport: true,
    async prepare(page) {
      let citation = example(page, 'Inline citation')
      await citation.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      // Before any pointer input, so the focus counts as keyboard focus.
      await citation.locator('[data-slot="inline-citation-card-trigger"]').nth(2).focus()
      await citation
        .locator('[data-slot="inline-citation-card-body"]')
        .nth(2)
        .and(page.locator(':popover-open'))
        .waitFor()
      await page.keyboard.press('Tab')
    },
  },
  {
    name: 'file-tree-keyboard-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="File tree"]',
    async prepare(page) {
      let tree = example(page, 'File tree')
      await tree.getByRole('treeitem', { name: 'page.tsx' }).focus()
      await page.keyboard.press('Enter')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowLeft')
      await tree.getByRole('treeitem', { name: 'login-form.tsx' }).waitFor({ state: 'hidden' })
    },
  },
  {
    name: 'file-tree-controlled-cleared-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Controlled"]',
    async prepare(page) {
      let controlled = example(page, 'Controlled')
      await controlled
        .getByRole('treeitem', { name: 'README.md', exact: true })
        .locator(':scope > [data-slot="file-tree-row"]')
        .click()
      await controlled.getByText('selected: README.md').waitFor()
      await controlled.getByRole('button', { name: 'Remove README.md' }).click()
      await controlled.getByText('selected: none').waitFor()
    },
  },
  {
    name: 'sources-demo-playing-light',
    width: desktop,
    colorScheme: 'light',
    clip: '[data-example="Sources demo"]',
    async prepare(page) {
      let demo = example(page, 'Sources demo')
      await demo.getByRole('button', { name: 'Replay' }).click()
      await demo.getByRole('button', { name: 'Used 2 sources' }).waitFor()
      await demo.getByRole('button', { name: 'Used 2 sources' }).click()
    },
  },
  {
    name: 'file-tree-forced-colors',
    width: desktop,
    colorScheme: 'dark',
    forcedColors: 'active',
    clip: '[aria-labelledby="file-tree"]',
  },
  {
    name: 'right-to-left-dark',
    width: desktop,
    colorScheme: 'dark',
    clip: '[aria-labelledby="direction"]',
  },
  {
    name: 'narrow-390-text-200-light',
    width: narrow,
    colorScheme: 'light',
    fontSize: '32px',
    clip: '[aria-labelledby="file-tree"]',
  },
]

const output = fileURLToPath(new URL('../../../docs/images/references/', import.meta.url))
mkdirSync(output, { recursive: true })

let examples = await createReferencesExamples()
let server = await createTestServer(examples.fetch)
let browser = await chromium.launch()

try {
  for (let shot of shots) {
    let page = await browser.newPage({ viewport: { width: shot.width, height: 900 } })
    await page.emulateMedia({
      colorScheme: shot.colorScheme,
      forcedColors: shot.forcedColors ?? 'none',
      reducedMotion: 'reduce',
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
    process.stdout.write(`✓ docs/images/references/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
  await examples.close()
}
