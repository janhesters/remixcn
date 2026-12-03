// Runs the Button examples' setup with a request held open from a context of its own, as a
// browser's connection can be, and finishes. test/button.test.e2e.ts runs it through remix test
// and checks that every cleanup ends, so the file reports (#259).
import { once } from 'node:events'
import { connect } from 'node:net'

import { describe } from 'remix/test'

import { open } from '../../button.ts'
import { probe } from '../../phases.ts'

const it = probe('fixture')

describe('Button cleanup fixture', () => {
  it('holds a request open from a context of its own', async (t) => {
    let { server, newContext } = await open(t, { hydrate: false })
    let context = await newContext({ javaScriptEnabled: false })

    // The context owns the connection: it ends when the context closes, as the browser's own do.
    let url = new URL(server.baseUrl)
    let socket = connect(Number(url.port), url.hostname)
    context.on('close', () => socket.destroy())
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
})
