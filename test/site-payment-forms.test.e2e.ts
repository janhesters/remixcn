import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { fillCard, holdsCardDetail, paymentForms } from './payment-forms.ts'
import { example as docsExample, exampleStatus, open as openSite, useSiteBuild } from './site.ts'

describe('payment forms on the docs pages, with their example module blocked', () => {
  useSiteBuild()

  for (let form of paymentForms) {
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
})
