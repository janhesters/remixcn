// The Arabic invoice table of #256: shadcn's Arabic words run wide, so on a narrow
// window the table scrolls inside its region, and the keyboard must reach it.
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createTableExamples } from './fixtures/table/server.tsx'

describe('the Arabic invoice table', () => {
  it('scrolls in a region its caption names, which Tab reaches and the arrow keys scroll to the clipped Amount column', async (t) => {
    let examples = await createTableExamples()
    t.after(() => void examples.close())
    let page = await t.serve(await createTestServer(examples.fetch))
    await page.setViewportSize({ width: 320, height: 720 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })

    let example = page.locator('[data-example="الفواتير"]')
    let region = example.getByRole('region', { name: 'قائمة بفواتيرك الأخيرة.' })
    let amount = region.getByRole('columnheader', { name: 'المبلغ' })
    // The browser scrolls by whole pixels, so the last column may stay under a pixel short.
    let amountShows = () =>
      amount.evaluate((header) => {
        let column = header.getBoundingClientRect()
        let room = header.closest('[role="region"]')!.getBoundingClientRect()
        return column.left >= room.left - 1 && column.right <= room.right + 1
      })

    assert.ok(await region.evaluate((element) => element.scrollWidth > element.clientWidth), 'the table fits')
    assert.equal(await amountShows(), false, 'Amount shows before any scroll')

    // Tab from the start of the example: the region is its first stop.
    await example.evaluate((element) => {
      element.tabIndex = -1
      element.focus()
    })
    await page.keyboard.press('Tab')
    assert.ok(await region.evaluate((element) => element === document.activeElement), 'Tab skips the region')

    // In right-to-left text the end of the row is on the left, so ArrowLeft scrolls toward Amount.
    // WebKit animates each press's scroll over the frames after it, and a busy run delays those
    // frames, so each press waits, up to five seconds, for its scroll to end before the next read.
    for (let press = 0; press < 10 && !(await amountShows()); press++) {
      let scroll = await region.evaluateHandle((element) => {
        let state = { ended: false }
        element.addEventListener('scrollend', () => (state.ended = true), { once: true })
        return state
      })
      await page.keyboard.press('ArrowLeft')
      await page.waitForFunction((state) => state.ended, scroll, { timeout: 5000 })
    }
    assert.ok(await amountShows(), 'the arrow keys never brought Amount into view')
    assert.ok((await region.evaluate((element) => element.scrollLeft)) < 0)

    let violations = await findAccessibilityViolations(page)
    assert.deepEqual(
      violations.filter((violation) => violation.includes('lang="ar"')),
      [],
    )
  })
})
