// Captures the AI Message, Checkpoint and Suggestion examples in headless
// Chromium for UI reviews: the desktop and narrow pages in both themes, and
// the important non-default states: a streaming reply, a copied and rated
// reply with a tooltip open from the keyboard, a retried reply whose Copy
// cleared a refused copy, a restored checkpoint, a picked suggestion, a
// scrolled row of suggestions, a focused one at 320px with text at 200%,
// forced colors, right-to-left text, and a narrow screen with text at 200%.
// Run `bun run capture:turn-examples`.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { createTurnExamples } from './server.tsx'
import { shots } from './shots.ts'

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
