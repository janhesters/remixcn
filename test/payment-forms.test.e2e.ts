import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createFieldExamples } from './fixtures/field/server.tsx'
import { cardNumber, fillCard, holdsCardDetail, paymentForms } from './payment-forms.ts'

async function openFixture(t: TestContext, { javaScriptEnabled = true } = {}) {
  let examples = await createFieldExamples()
  t.after(() => void examples.close())
  let server = await createTestServer((request) => examples.fetch(request))
  let page = await t.serve(server)
  if (!javaScriptEnabled) {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  let sent: string[] = []
  page.on('request', (request) => sent.push(`${request.url()} ${request.postData() ?? ''}`))

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  if (javaScriptEnabled) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, errors, sent }
}

describe('payment forms', () => {
  for (let form of paymentForms) {
    it(`${form.id} keeps the card details on the page and never repeats them`, async (t) => {
      let { page, errors, sent } = await openFixture(t)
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
      let { page } = await openFixture(t, { javaScriptEnabled: false })
      let example = page.locator(`[data-example="${form.id}"]`)
      await fillCard(form, example)

      let [request] = await Promise.all([
        page.waitForRequest((candidate) => candidate.isNavigationRequest()),
        example.getByRole('button', { name: form.submit, exact: true }).click(),
      ])
      let submission = `${request.url()} ${request.postData() ?? ''}`
      assert.ok(!holdsCardDetail(submission), `the form sent a card detail: ${submission}`)
    })
  }
})
