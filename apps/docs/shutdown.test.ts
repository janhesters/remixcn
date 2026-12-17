import { spawn } from 'node:child_process'
import { EventEmitter } from 'node:events'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { get } from 'node:http'
import type { IncomingMessage } from 'node:http'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { serve } from 'remix/node-fetch-server'
import { describe, it } from 'remix/test'

import { docsHtmlCacheControl } from './app/public/docs-nav.ts'
import { localOrigin, loopbackHost } from './local-address.ts'
import { createStaticSite } from './preview.ts'
import { attachGracefulShutdown } from './shutdown.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))

async function freePort(): Promise<number> {
  let server = createServer()
  await new Promise<void>((resolve) => server.listen(0, loopbackHost, resolve))
  let address = server.address()
  let port = typeof address === 'object' && address ? address.port : 0
  await new Promise<void>((resolve) => server.close(() => resolve()))
  return port
}

async function waitForLine(stream: NodeJS.ReadableStream, pattern: RegExp, timeoutMs = 30_000): Promise<string> {
  return new Promise((resolve, reject) => {
    let buffer = ''
    let timer = setTimeout(() => {
      cleanup()
      reject(new Error(`Timed out waiting for ${pattern}; got:\n${buffer}`))
    }, timeoutMs)
    let onData = (chunk: Buffer | string) => {
      buffer += chunk.toString()
      if (pattern.test(buffer)) {
        cleanup()
        resolve(buffer)
      }
    }
    let onEnd = () => {
      cleanup()
      reject(new Error(`Stream ended before matching ${pattern}; got:\n${buffer}`))
    }
    let cleanup = () => {
      clearTimeout(timer)
      stream.off('data', onData)
      stream.off('end', onEnd)
    }
    stream.on('data', onData)
    stream.on('end', onEnd)
  })
}

function startCommand(script: string, port: number, ...args: string[]) {
  let child = spawn(process.execPath, ['--import', 'remix/node-tsx', script, ...args], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let exited = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve) => {
    child.once('exit', (code, signal) => resolve({ code, signal }))
  })
  return { child, exited }
}

/** Asks for a URL on a connection of its own, and reads nothing of the response until `read()`. */
function openRequest(url: string) {
  let response = new Promise<IncomingMessage>((resolve, reject) => {
    get(url, { agent: false }, resolve).once('error', reject)
  })
  response.catch(() => {})
  return {
    response,
    async read(): Promise<Buffer> {
      let chunks: Buffer[] = []
      for await (let chunk of await response) chunks.push(chunk as Buffer)
      return Buffer.concat(chunks)
    },
  }
}

/** Waits until nothing accepts a connection at the URL any more. */
async function untilRefused(url: string, timeoutMs = 10_000): Promise<void> {
  let deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      await (await fetch(url, { headers: { Connection: 'close' } })).body?.cancel()
    } catch (error) {
      let cause = (error as Error).cause as (NodeJS.ErrnoException & { errors?: NodeJS.ErrnoException[] }) | undefined
      let codes = [cause?.code, ...(cause?.errors ?? []).map((each) => each.code)]
      if (codes.includes('ECONNREFUSED')) return
    }
    await new Promise((resolve) => setTimeout(resolve, 20))
  }
  throw new Error(`${url} still accepts connections`)
}

async function makeStaticFixture(): Promise<string> {
  let dir = await mkdtemp(join(tmpdir(), 'remixcn-preview-'))
  await mkdir(join(dir, 'docs/components/button'), { recursive: true })
  await mkdir(join(dir, 'create'), { recursive: true })
  await mkdir(join(dir, 'blocks/view/login-01'), { recursive: true })
  await writeFile(join(dir, 'index.html'), '<!doctype html><html><body>Home</body></html>')
  await writeFile(join(dir, 'docs/components/button/index.html'), '<!doctype html><html><body>Button</body></html>')
  await writeFile(join(dir, 'create/index.html'), '<!doctype html><html><body>Create</body></html>')
  await writeFile(join(dir, 'blocks/view/login-01/index.html'), '<!doctype html><html><body>Preview</body></html>')
  await writeFile(join(dir, '404.html'), '<!doctype html><html><body>Missing</body></html>')
  await writeFile(join(dir, 'llms.txt'), 'RemixCN index\n')
  return dir
}

describe('attachGracefulShutdown', () => {
  it('drains an active HTTP request on SIGINT/SIGTERM, refuses new connections, and runs cleanup once', async (t) => {
    let releaseRequest!: () => void
    let requestStarted = new Promise<void>((resolve) => {
      releaseRequest = resolve
    })
    let releaseResponse!: () => void
    let responseGate = new Promise<void>((resolve) => {
      releaseResponse = resolve
    })
    let cleanupOrder: string[] = []
    let signals = new EventEmitter()

    let server = await serve({
      hostname: '127.0.0.1',
      port: 0,
      async fetch() {
        releaseRequest()
        await responseGate
        cleanupOrder.push('response-sent')
        return new Response('drained-ok')
      },
    })
    let lifecycle = attachGracefulShutdown(server, {
      signals,
      graceMs: 5_000,
      onAfterStop: () => {
        cleanupOrder.push('after-stop')
      },
    })
    t.after(async () => {
      lifecycle.detach()
      await server.stop(true).catch(() => {})
    })

    let inFlight = fetch(server.url)
    await requestStarted

    // Send both SIGINT and SIGTERM: shutdown must stay idempotent and drain the active request.
    signals.emit('SIGINT')
    signals.emit('SIGTERM')

    // Wait a tick for stop() to close the listening socket, then verify new connections fail.
    await new Promise((resolve) => setTimeout(resolve, 30))
    await assert.rejects(() => fetch(server.url))
    assert.deepEqual(cleanupOrder, [], 'onAfterStop waits until in-flight requests drain')

    releaseResponse()
    let response = await inFlight
    assert.equal(response.status, 200)
    assert.equal(await response.text(), 'drained-ok')

    await lifecycle.shutdown()
    assert.deepEqual(cleanupOrder, ['response-sent', 'after-stop'])
  })

  it('escalates with stop(true) when the grace period expires and reports shutdown failures', async (t) => {
    let started!: () => void
    let requestStarted = new Promise<void>((resolve) => (started = resolve))
    let stuck = new Promise<void>(() => {})
    let signals = new EventEmitter()
    let stderrText = ''
    let failureCode: number | undefined

    let server = await serve({
      hostname: '127.0.0.1',
      port: 0,
      async fetch() {
        started()
        await stuck
        return new Response('never')
      },
    })
    let lifecycle = attachGracefulShutdown(server, {
      signals,
      graceMs: 60,
      stderr: { write: (chunk: string) => ((stderrText += chunk), true) },
      onAfterStop: () => {
        throw new Error('cleanup boom')
      },
      onFailure: (code) => {
        failureCode = code
      },
    })
    t.after(async () => {
      lifecycle.detach()
      await server.stop(true).catch(() => {})
    })

    let inFlight = fetch(server.url).catch((error) => error)
    await requestStarted
    signals.emit('SIGTERM')

    let result = await inFlight
    assert.ok(result instanceof Error, 'lingering request closes once grace period expires')
    await lifecycle.shutdown()
    assert.match(stderrText, /Closing remaining server connections after 60ms/)
    assert.match(stderrText, /Failed to close server resources:.*cleanup boom/)
    assert.equal(failureCode, 1)
  })
})

describe('createStaticSite (FastResponse and cache policy)', () => {
  it('preserves Response contract, GET/HEAD, headers, base path, errors, and docs HTML cache policy', async (t) => {
    let dir = await makeStaticFixture()
    t.after(() => rm(dir, { recursive: true, force: true }))

    let handler = createStaticSite(dir, '/remixcn/')
    let home = await handler(new Request('http://localhost/remixcn/'))
    assert.ok(home instanceof Response)
    assert.equal(home.status, 200)
    assert.equal(home.headers.get('Content-Type'), 'text/html; charset=utf-8')
    assert.equal(home.headers.get('Cache-Control'), docsHtmlCacheControl)
    assert.equal(home.headers.get('Vary'), null)
    assert.equal(await home.text(), '<!doctype html><html><body>Home</body></html>')

    let head = await handler(new Request('http://localhost/remixcn/docs/components/button/', { method: 'HEAD' }))
    assert.ok(head instanceof Response)
    assert.equal(head.status, 200)
    assert.equal(head.headers.get('Content-Type'), 'text/html; charset=utf-8')
    assert.equal(head.headers.get('Cache-Control'), docsHtmlCacheControl)
    assert.equal(await head.text(), '')

    // Excluded HTML routes and non-HTML files do not inherit the docs HTML cache policy.
    for (let path of ['/remixcn/create/', '/remixcn/blocks/view/login-01/', '/remixcn/404.html', '/remixcn/llms.txt']) {
      let response = await handler(new Request(`http://localhost${path}`))
      assert.equal(response.status, 200, path)
      assert.equal(response.headers.get('Cache-Control'), null, path)
    }

    // Redirects, 404, and 405 keep existing behavior and no Cache-Control.
    let slashRedirect = await handler(new Request('http://localhost/remixcn/docs/components/button'))
    assert.equal(slashRedirect.status, 301)
    assert.equal(slashRedirect.headers.get('Location'), 'http://localhost/remixcn/docs/components/button/')
    assert.equal(slashRedirect.headers.get('Cache-Control'), null)

    let missing = await handler(new Request('http://localhost/remixcn/missing/'))
    assert.equal(missing.status, 404)
    assert.equal(missing.headers.get('Cache-Control'), null)
    assert.equal(await missing.text(), '<!doctype html><html><body>Missing</body></html>')

    let notAllowed = await handler(new Request('http://localhost/remixcn/', { method: 'POST' }))
    assert.equal(notAllowed.status, 405)
    assert.equal(notAllowed.headers.get('Cache-Control'), null)
  })
})

describe('docs server and preview CLI commands', () => {
  for (let signal of ['SIGINT', 'SIGTERM'] as const) {
    it(`preview.ts finishes a response in progress on ${signal}, refuses new connections, and exits`, async (t) => {
      let dir = await makeStaticFixture()
      t.after(() => rm(dir, { recursive: true, force: true }))
      // More than the sockets buffer, so the response stays open until the test reads it.
      let large = Buffer.alloc(32 * 1024 * 1024, 'remixcn ')
      await writeFile(join(dir, 'large.txt'), large)

      let port = await freePort()
      let origin = localOrigin(port)
      let { child, exited } = startCommand('apps/docs/preview.ts', port, dir)
      t.after(() => void child.kill('SIGKILL'))
      let startup = await waitForLine(child.stdout, /RemixCN site build:/)
      assert.ok(startup.includes(`${origin}/`), startup)

      let page = await fetch(`${origin}/docs/components/button/`)
      assert.equal(page.headers.get('Cache-Control'), docsHtmlCacheControl)
      assert.equal(await page.text(), '<!doctype html><html><body>Button</body></html>')
      let head = await fetch(`${origin}/docs/components/button/`, { method: 'HEAD' })
      assert.equal(head.status, 200)
      assert.equal(await head.text(), '')

      let active = openRequest(`${origin}/large.txt`)
      assert.equal((await active.response).statusCode, 200)
      child.kill(signal)
      await untilRefused(origin)
      assert.equal(child.exitCode, null, 'the command waits for the open response')

      assert.ok((await active.read()).equals(large), 'the open response arrives whole')
      assert.deepEqual(await exited, { code: 0, signal: null })
    })

    it(`server.ts finishes a request in progress on ${signal}, refuses new connections, and exits`, async (t) => {
      let port = await freePort()
      let origin = localOrigin(port)
      let { child, exited } = startCommand('apps/docs/server.ts', port)
      t.after(() => void child.kill('SIGKILL'))
      let startup = await waitForLine(child.stdout, /RemixCN docs:/, 60_000)
      assert.ok(startup.includes(`${origin}/`), startup)

      let page = await fetch(`${origin}/docs/`)
      assert.equal(page.status, 200)
      assert.equal(page.headers.get('Cache-Control'), docsHtmlCacheControl)
      assert.ok((await page.text()).includes('data-rmx-preserve-attrs="data-theme data-ready"'))

      // About 4 MB, so the response stays open until the test reads it.
      let full = Buffer.from(await (await fetch(`${origin}/llms-full.txt`)).arrayBuffer())
      let active = openRequest(`${origin}/llms-full.txt`)
      assert.equal((await active.response).statusCode, 200)
      child.kill(signal)
      await untilRefused(origin)
      assert.equal(child.exitCode, null, 'the command waits for the open response')

      assert.ok((await active.read()).equals(full), 'the open response arrives whole')
      assert.deepEqual(await exited, { code: 0, signal: null })
    })
  }

  it('both commands exit with an error on an occupied port', async (t) => {
    let dir = await makeStaticFixture()
    t.after(() => rm(dir, { recursive: true, force: true }))
    let blocker = createServer()
    await new Promise<void>((resolve) => blocker.listen(0, loopbackHost, resolve))
    t.after(() => new Promise<void>((resolve) => blocker.close(() => resolve())))
    let { port } = blocker.address() as { port: number }

    for (let [script, ...args] of [['apps/docs/preview.ts', dir], ['apps/docs/server.ts']] as const) {
      let { child, exited } = startCommand(script, port, ...args)
      t.after(() => void child.kill('SIGKILL'))
      let { code } = await exited
      assert.ok(code !== null && code > 0, `${script} exited with ${code}`)
    }
  })
})
