import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { createSelectExamples } from './fixtures/select/server.tsx'
import { probe } from './phases.ts'

// Batch #249's own checks of what a list highlights when a pointer opens it,
// as Base UI's Select and Combobox do, on the Select and Combobox fixtures.

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('parity-249')

async function open(
  t: TestContext,
  create: () => Promise<{ fetch: Parameters<typeof createTestServer>[0]; close(): unknown }>,
) {
  let examples = await create()
  t.after(() => void examples.close())
  let page = await t.serve(await createTestServer(examples.fetch))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  return page
}

type Page = Awaited<ReturnType<typeof open>>

/** The text of the highlighted option of the one list that shows, once the list shows. */
async function highlighted(page: Page) {
  let list = page.locator('[role="listbox"]:visible')
  await list.waitFor()
  await page.waitForTimeout(100)
  return list.evaluate(
    (element) => element.querySelector('[role="option"][data-highlighted]')?.textContent?.trim() ?? null,
  )
}

describe('Batch #249 opening highlights', () => {
  it('highlight the first item when a press opens the list over the trigger with nothing chosen', async (t) => {
    let page = await open(t, createSelectExamples)
    await page.locator('[data-example="Groups"] [data-slot="select-trigger"]').click()
    assert.equal(await highlighted(page), 'Apple')
  })

  it('highlight no item when a press opens the list beside the trigger with nothing chosen', async (t) => {
    let page = await open(t, createSelectExamples)
    await page.locator('[data-example="Sides"] [data-slot="select-trigger"]').first().click()
    assert.equal(await highlighted(page), null)
  })

  it("highlight a multiple combobox's last chosen item when a press opens it", async (t) => {
    let page = await open(t, createComboboxExamples)
    let input = page.locator('[data-example="Multiple"] [data-slot="combobox-chip-input"]')
    await input.click()
    assert.equal(await highlighted(page), 'Next.js')
    await page.getByRole('option', { name: 'Remix' }).click()
    await page.keyboard.press('Escape')
    await page.locator('[role="listbox"]:visible').waitFor({ state: 'hidden' })
    await input.click()
    assert.equal(await highlighted(page), 'Remix')
  })

  it("keep the Popup's Select country item chosen once the script runs, as its value and not a placeholder", async (t) => {
    let page = await open(t, createComboboxExamples)
    let trigger = page.locator('[data-example="In a popup"] [data-slot="combobox-trigger"]')
    assert.equal((await trigger.textContent())?.trim(), 'Select country')
    assert.equal(await trigger.getAttribute('data-placeholder'), null)
  })

  it("highlight the Popup's chosen Select country item when a press opens it", async (t) => {
    let page = await open(t, createComboboxExamples)
    await page.locator('[data-example="In a popup"] [data-slot="combobox-trigger"]').click()
    assert.equal(await highlighted(page), 'Select country')
  })

  it("open the Popup's list 1.75rem wider than its trigger, as shadcn's popup is", async (t) => {
    let page = await open(t, createComboboxExamples)
    let trigger = page.locator('[data-example="In a popup"] [data-slot="combobox-trigger"]')
    await trigger.click()
    // The popup renders in the body once the combobox runs (#827), so the trigger names it.
    let list = page.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`)
    await list.waitFor()
    let [triggerBox, listBox] = await Promise.all([trigger.boundingBox(), list.boundingBox()])
    assert.ok(triggerBox && listBox)
    assert.equal(Math.round(listBox.width - triggerBox.width), 28)
  })
})
