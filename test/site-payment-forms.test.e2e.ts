import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { translatedExamples } from '../apps/docs/app/example-languages.ts'
import { href } from '../apps/docs/app/site.ts'
import { cardNumber, fillCard, holdsCardDetail, paymentForms } from './payment-forms.ts'
import { example as docsExample, exampleStatus, open as openSite, useSiteBuild } from './site.ts'

describe('payment forms on the docs pages, with their example module blocked', () => {
  useSiteBuild()

  let translated = Object.values(translatedExamples)
  for (let form of paymentForms.filter(({ docs }) => !translated.includes(docs.example))) {
    it(`${form.docs.example}'s fallback status names no card detail`, async (t) => {
      let { page, departures } = await openSite(t, href(form.docs.path), {
        block: `**/${form.docs.module}.tsx.js`,
      })
      let example = docsExample(page, form.docs.example)
      // The guard lifts the server's inert once it listens, which needs no example module.
      await example.locator('[inert]').waitFor({ state: 'detached', timeout: 15_000 })
      await fillCard(form, example)
      await example.getByRole('button', { name: form.submit, exact: true }).click()

      let status = exampleStatus(page, form.docs.example)
      await status.filter({ hasText: 'stayed on this page' }).waitFor()
      let said = (await status.textContent()) ?? ''
      assert.ok(!holdsCardDetail(said), `the status repeats a card detail: ${said}`)
      assert.deepEqual(departures, [])
    })
  }

  // Its language picker needs the module, so the form stays inert until the module runs.
  for (let form of paymentForms.filter(({ docs }) => translated.includes(docs.example))) {
    it(`${form.docs.example} takes no card detail and no press`, async (t) => {
      let { page, departures } = await openSite(t, href(form.docs.path), {
        block: `**/${form.docs.module}.tsx.js`,
      })
      let example = docsExample(page, form.docs.example)
      // Another preview's guard runs without the module, so the page is past its hydration.
      await docsExample(page, 'FieldDemo').locator('[inert]').waitFor({ state: 'detached', timeout: 15_000 })
      let field = example.getByLabel(form.number, { exact: true })
      await field.scrollIntoViewIfNeeded()
      for (let target of [field, example.locator('button[type="submit"]')]) {
        let box = (await target.boundingBox())!
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
        await page.keyboard.type(cardNumber)
      }

      assert.equal(await field.inputValue(), '')
      assert.equal(await exampleStatus(page, form.docs.example).textContent(), '')
      assert.deepEqual(departures, [])
    })
  }
})
