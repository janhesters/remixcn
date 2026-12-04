// Runs the payment forms' setup without JavaScript, with a request held open from the context of its
// own, as a browser's connection can be, and once with an exit before that context exists.
// test/payment-forms.test.e2e.ts runs it through remix test and checks that every cleanup ends, so
// the file reports (#495). It fills in no card detail, so its records hold no form value.
import { once } from 'node:events'
import { connect } from 'node:net'

import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { openPaymentForms } from '../../payment-forms.ts'
import { probe } from '../../phases.ts'

const it = probe('fixture')

describe('Payment forms cleanup fixture', () => {
  it('holds a request open from the context without JavaScript', async (t) => {
    let { server, context } = await openPaymentForms(t, { javaScriptEnabled: false })

    // The context owns the connection: it ends when the context closes, as the browser's own do.
    let url = new URL(server.baseUrl)
    let socket = connect(Number(url.port), url.hostname)
    context!.on('close', () => socket.destroy())
    await once(socket, 'connect')
    // The server answers 100 Continue once it has the headers, so the request is in progress, and
    // its body never comes. A request in progress holds the server's close on every Node version.
    socket.write(
      `POST /echo HTTP/1.1\r\nHost: ${url.host}\r\nContent-Type: application/x-www-form-urlencoded\r\n` +
        'Content-Length: 64\r\nExpect: 100-continue\r\n\r\n',
    )
    let [answer] = (await once(socket, 'data')) as [Buffer]
    if (!answer.toString('latin1').startsWith('HTTP/1.1 100 Continue')) {
      throw new Error(`The server answered ${JSON.stringify(answer.toString('latin1'))}`)
    }
  })

  it('ends before it opens the context without JavaScript', async (t) => {
    // t.serve() fails as it does once the browser closed, so the setup ends before the context exists.
    let closed = new Error('browser.newPage: Target page, context or browser has been closed')
    let failingServe = new Proxy(t, {
      get: (target, key) => (key === 'serve' ? () => Promise.reject(closed) : Reflect.get(target, key, target)),
    }) as TestContext
    await assert.rejects(
      openPaymentForms(failingServe, { javaScriptEnabled: false }),
      (error: unknown) => error === closed,
    )
  })
})
