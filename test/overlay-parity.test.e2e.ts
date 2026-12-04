// Batch #252's checks of the Popover, Hover Card and Tooltip examples that
// follow shadcn's: what the comparison with the reference fixed.
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createOverlayExamples } from './fixtures/overlays/server.tsx'

async function open(t: TestContext) {
  let examples = await createOverlayExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return page
}

describe('Popover, Hover Card and Tooltip examples after the reference', () => {
  it('keep every closed popup hidden, also one whose content is laid out as a stack', async (t) => {
    let page = await open(t)
    let shown = await page
      .locator('[data-slot="popover-content"], [data-slot="hover-card-content"], [data-slot="tooltip-content"]')
      .evaluateAll((popups) =>
        popups
          .filter((popup) => !popup.matches(':popover-open'))
          .filter((popup) => popup.getBoundingClientRect().height > 0 || getComputedStyle(popup).display !== 'none')
          .map((popup) => `${popup.closest('[data-example]')?.getAttribute('data-example')}: ${popup.textContent}`),
      )

    assert.deepEqual(shown, [])
  })

  it('put each label of the form popover beside its field, which takes most of the row, as the reference does', async (t) => {
    let page = await open(t)
    let form = page.locator('[data-example="popover-form"]')
    await form.getByRole('button', { name: 'Open Popover' }).click()
    let dialog = form.getByRole('dialog', { name: 'Dimensions' })
    await dialog.waitFor()

    for (let name of ['Width', 'Height']) {
      let [label, field] = await Promise.all([
        dialog.locator('label', { hasText: name }).boundingBox(),
        dialog.getByLabel(name).boundingBox(),
      ])
      assert.ok(label && field)
      assert.ok(field.x >= label.x + label.width, `${name}'s field starts after its label`)
      assert.ok(Math.abs(field.y + field.height / 2 - (label.y + label.height / 2)) <= 1, `${name} is on one row`)
      // The reference's label asks for half the row and its input for all of it, and both shrink.
      assert.ok(field.width > label.width * 1.5, `${name}'s field takes most of the row`)
    }
  })
})
