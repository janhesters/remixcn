// Runs the payment forms' setup without JavaScript, with a request held open from the context of its
// own, as a browser's connection can be, and once with an exit before that context exists.
// test/payment-forms.test.e2e.ts runs it through remix test and checks that every cleanup ends, so
// the file reports (#495). It fills in no card detail, so its records hold no form value.
import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { openPaymentForms } from '../../payment-forms.ts'
import { holdRequest, listens } from '../../held-request.ts'
import { probe } from '../../phases.ts'

const it = probe('fixture')

describe('Payment forms cleanup fixture', () => {
  it('holds a request open from the context without JavaScript', async (t) => {
    let { server, context } = await openPaymentForms(t, { javaScriptEnabled: false })

    await holdRequest(server.baseUrl, context!)
  })

  it('ends before it opens the context without JavaScript', async (t) => {
    // t.serve() fails as it does once the browser closed, so the setup ends before the context exists.
    let closed = new Error('browser.newPage: Target page, context or browser has been closed')
    let baseUrl: string | undefined
    let failingServe = new Proxy(t, {
      get: (target, key) =>
        key === 'serve'
          ? (server: { baseUrl: string }) => {
              baseUrl = server.baseUrl
              return Promise.reject(closed)
            }
          : Reflect.get(target, key, target),
    }) as TestContext
    await assert.rejects(
      openPaymentForms(failingServe, { javaScriptEnabled: false }),
      (error: unknown) => error === closed,
    )
    // The setup closes the server t.serve() never took before it rethrows (#518).
    assert.ok(baseUrl, 't.serve() got the server')
    assert.equal(await listens(baseUrl), false, 'the server stopped listening')
  })
})
