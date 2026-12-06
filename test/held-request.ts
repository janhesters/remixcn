// Holds a request open on a test server from a browser context, as a browser's own connection can
// be, for the cleanup fixtures that test/cleanup-fixture.ts runs (#259, #495, #655).
import { once } from 'node:events'
import { connect } from 'node:net'

import type { BrowserContext } from 'playwright'

/**
 * Opens a connection to the server at `baseUrl` that `context` owns, so it ends when the context
 * closes, and starts a POST to `path` whose body never comes. The server answers 100 Continue once
 * it has the headers, so the request is in progress, which holds the server's close on every Node
 * version. Resolves once the server answered.
 */
export async function holdRequest(baseUrl: string, context: BrowserContext, path = '/echo') {
  let url = new URL(baseUrl)
  let socket = connect(Number(url.port), url.hostname)
  context.on('close', () => socket.destroy())
  await once(socket, 'connect')
  socket.write(
    `POST ${path} HTTP/1.1\r\nHost: ${url.host}\r\nContent-Type: application/x-www-form-urlencoded\r\n` +
      'Content-Length: 64\r\nExpect: 100-continue\r\n\r\n',
  )
  let [answer] = (await once(socket, 'data')) as [Buffer]
  if (!answer.toString('latin1').startsWith('HTTP/1.1 100 Continue')) {
    throw new Error(`The server answered ${JSON.stringify(answer.toString('latin1'))}`)
  }
}

/** Whether a server still listens at `baseUrl`: a connection it refuses says it doesn't. */
export async function listens(baseUrl: string) {
  let url = new URL(baseUrl)
  let socket = connect(Number(url.port), url.hostname)
  try {
    await once(socket, 'connect')
    return true
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ECONNREFUSED') return false
    throw error
  } finally {
    socket.destroy()
  }
}
