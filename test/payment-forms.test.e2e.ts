import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { assertCleanupsEnd, cleanupTimeout } from './cleanup-fixture.ts'
import { cardNumber, fillCard, holdsCardDetail, openPaymentForms, paymentForms } from './payment-forms.ts'

describe('payment forms', () => {
  for (let form of paymentForms) {
    it(`${form.id} keeps the card details on the page and never repeats them`, async (t) => {
      let { page, errors, sent } = await openPaymentForms(t)
      let example = page.locator(`[data-example="${form.id}"]`)
      let status = example.getByRole('status')
      assert.equal(await status.textContent(), '')

      await fillCard(form, example)
      let url = page.url()
      let requestsBefore = sent.length
      await example.getByRole('button', { name: form.submit, exact: true }).click()

      await status.filter({ hasText: form.kept }).waitFor()
      assert.equal(page.url(), url)
      assert.deepEqual(sent.slice(requestsBefore), [])
      assert.ok(!holdsCardDetail(await page.locator('body').innerText()), 'the page repeats a card detail')
      assert.equal(await example.getByLabel(form.number, { exact: true }).inputValue(), cardNumber)
      assert.deepEqual(errors, [])
    })

    it(`${form.id} sends no card detail in a native submit, without JavaScript`, async (t) => {
      let { page } = await openPaymentForms(t, { javaScriptEnabled: false })
      let example = page.locator(`[data-example="${form.id}"]`)
      await fillCard(form, example)

      let [request] = await Promise.all([
        page.waitForRequest((candidate) => candidate.isNavigationRequest()),
        example.getByRole('button', { name: form.submit, exact: true }).click(),
      ])
      // Regression: the CVV 739 matched the test server's port 39739 in the whole URL; https://github.com/janhesters/remixcn/actions/runs/47258490367/job/144792028739
      let { pathname, search } = new URL(request.url())
      let submission = `${pathname}${search} ${request.postData() ?? ''}`
      assert.ok(!holdsCardDetail(submission), `the form sent a card detail: ${submission}`)
    })
  }
})

describe('payment forms test cleanup', () => {
  it(
    "closes the context without JavaScript before its server, so a request it holds can't keep the file from reporting",
    cleanupTimeout,
    (t) => assertCleanupsEnd(t, 'test/fixtures/payment-forms-cleanup', 'held-request.test.e2e.ts'),
  )
})
