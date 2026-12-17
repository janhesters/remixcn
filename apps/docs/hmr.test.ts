import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { describeError, freePort, spawnGroup } from '../../test/docs-dev.ts'
import { createDocsSite } from './app/router.tsx'
import { basePath } from './app/site.ts'
import { localOrigin, loopbackHost } from './local-address.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))

/** Occupies a port on both IPv4 and IPv6 loopback (when available) so localhost binds fail deterministically. */
async function occupyLocalhostPort(): Promise<{ port: number; close: () => Promise<void> }> {
  let v4 = createServer()
  await new Promise<void>((resolve, reject) => {
    v4.once('error', reject)
    v4.listen(0, '127.0.0.1', () => resolve())
  })
  let port = (v4.address() as { port: number }).port
  let v6: ReturnType<typeof createServer> | undefined
  try {
    let candidate = createServer()
    await new Promise<void>((resolve, reject) => {
      candidate.once('error', reject)
      candidate.listen(port, '::1', () => resolve())
    })
    v6 = candidate
  } catch {
    // IPv6 loopback may be unavailable in some environments; IPv4 block is sufficient there.
  }
  return {
    port,
    async close() {
      await Promise.all([
        new Promise<void>((resolve) => v4.close(() => resolve())),
        v6 ? new Promise<void>((resolve) => v6.close(() => resolve())) : Promise.resolve(),
      ])
    },
  }
}

async function waitForOutput(
  chunks: string[],
  predicate: (text: string) => boolean,
  timeoutMs = 60_000,
): Promise<string> {
  let deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    let joined = chunks.join('')
    if (predicate(joined)) return joined
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  throw new Error(`Timed out waiting for output. Collected:\n${chunks.join('')}`)
}

async function waitForHttp200(url: string, output: () => string, timeoutMs = 60_000): Promise<Response> {
  let deadline = Date.now() + timeoutMs
  let lastError: unknown
  while (Date.now() < deadline) {
    try {
      let response = await fetch(url)
      if (response.status === 200) return response
      await response.body?.cancel()
      lastError = new Error(`HTTP ${response.status}`)
    } catch (error) {
      lastError = error
    }
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  throw new Error(`Timed out waiting for 200 from ${url}: ${describeError(lastError)}\n${output()}`)
}

describe('docs:dev Bun HMR supervisor lifecycle and isolation', () => {
  for (let signal of ['SIGINT', 'SIGTERM'] as const) {
    it(
      `starts on an alternate PORT, serves dev HMR assets and EventSource, and exits cleanly on ${signal}`,
      { timeout: 180_000 },
      async (t) => {
        let port = await freePort(loopbackHost)
        let hmrPort = await freePort(loopbackHost)
        let command = spawnGroup('bun', ['run', 'docs:dev'], {
          cwd: root,
          env: { ...process.env, PORT: String(port), HMR_PORT: String(hmrPort) },
        })
        t.after(() => command.stop())

        let expectedAddress = `${localOrigin(port)}${basePath}`
        await waitForOutput(command.stdout, (text) => text.includes(`RemixCN docs: ${expectedAddress}`))

        let response = await waitForHttp200(expectedAddress, command.output)
        assert.equal(response.headers.get('cache-control'), 'no-store')
        let html = await response.text()
        assert.ok(html.includes('/assets/docs/dev/entry.ts'), 'expected dev HMR browser entry in HTML')
        assert.ok(!html.includes('/assets/docs/public/entry.ts'), 'did not expect production entry in dev HMR HTML')

        // Loopback browser HMR event stream responds with SSE + CORS header.
        let streamController = new AbortController()
        let hmrResponse = await fetch(`http://${loopbackHost}:${hmrPort}/hmr`, {
          headers: { Accept: 'text/event-stream' },
          signal: streamController.signal,
        })
        assert.equal(hmrResponse.status, 200)
        assert.ok((hmrResponse.headers.get('content-type') ?? '').includes('text/event-stream'))
        assert.equal(hmrResponse.headers.get('access-control-allow-origin'), '*')
        streamController.abort()
        await hmrResponse.body?.cancel().catch(() => {})

        command.child.kill(signal)
        let result = await command.exited
        assert.equal(result.code, 0, `Expected clean exit on ${signal}, ${command.output()}`)

        // Both proxy port and loopback HMR port must be released after shutdown.
        let reboundProxy = createServer()
        await new Promise<void>((resolve, reject) => {
          reboundProxy.once('error', reject)
          reboundProxy.listen(port, loopbackHost, () => resolve())
        })
        await new Promise<void>((resolve) => reboundProxy.close(() => resolve()))

        let reboundHmr = createServer()
        await new Promise<void>((resolve, reject) => {
          reboundHmr.once('error', reject)
          reboundHmr.listen(hmrPort, loopbackHost, () => resolve())
        })
        await new Promise<void>((resolve) => reboundHmr.close(() => resolve()))
      },
    )
  }

  it('cleans up and exits non-zero when PORT or HMR_PORT is already occupied', async (t) => {
    // 1. Occupied public PORT
    let blocker = await occupyLocalhostPort()
    t.after(() => blocker.close())
    let freeHmrPort = await freePort(loopbackHost)

    let command1 = spawnGroup('bun', ['run', 'docs:dev'], {
      cwd: root,
      env: { ...process.env, PORT: String(blocker.port), HMR_PORT: String(freeHmrPort) },
    })
    t.after(() => command1.stop())
    let exit1 = await command1.exited
    assert.notEqual(exit1.code, 0)
    assert.ok(command1.stderr.join('').includes('Failed to start docs HMR'), command1.output())

    // 2. Occupied HMR_PORT must clean up the already-bound public PORT
    let hmrBlocker = createServer()
    await new Promise<void>((resolve, reject) => {
      hmrBlocker.once('error', reject)
      hmrBlocker.listen(0, loopbackHost, () => resolve())
    })
    t.after(() => new Promise<void>((resolve) => hmrBlocker.close(() => resolve())))
    let occupiedHmrPort = (hmrBlocker.address() as { port: number }).port
    let publicPort = await freePort(loopbackHost)

    let command2 = spawnGroup('bun', ['run', 'docs:dev'], {
      cwd: root,
      env: { ...process.env, PORT: String(publicPort), HMR_PORT: String(occupiedHmrPort) },
    })
    t.after(() => command2.stop())
    let exit2 = await command2.exited
    assert.notEqual(exit2.code, 0)
    assert.ok(command2.stderr.join('').includes('Failed to start docs HMR'), command2.output())

    // Public port must be released immediately after startup failure.
    let probe = createServer()
    await new Promise<void>((resolve, reject) => {
      probe.once('error', reject)
      probe.listen(publicPort, loopbackHost, () => resolve())
    })
    await new Promise<void>((resolve) => probe.close(() => resolve()))
  })

  it('keeps normal createDocsSite free of dev HMR code, streams, and dev-only asset URLs', async (t) => {
    let site = await createDocsSite()
    t.after(() => site.close())

    let pageResponse = await site.fetch(new Request(`http://localhost${basePath}`))
    assert.equal(pageResponse.status, 200)
    assert.equal(pageResponse.headers.get('cache-control'), 'public, max-age=60')
    let html = await pageResponse.text()
    assert.ok(html.includes('/assets/docs/public/entry.ts'))
    assert.ok(!html.includes('/assets/docs/dev/entry.ts'))
    assert.ok(!html.includes('multiple-import-maps-polyfill'))
    assert.ok(!html.includes('createBrowserHmrChannel'))

    let entryMatch = html.match(/src="([^"]*\/assets\/docs\/public\/entry\.ts[^"]*)"/)
    assert.ok(entryMatch?.[1], 'Expected public entry script src in non-dev docs HTML')
    let entryResponse = await site.fetch(new Request(`http://localhost${entryMatch[1]}`))
    assert.equal(entryResponse.status, 200)
    let entryJs = await entryResponse.text()
    assert.ok(!entryJs.includes('EventSource'))
    assert.ok(!entryJs.includes('server:update'))
    assert.ok(!entryJs.includes('multiple-import-maps-polyfill'))
  })
})
