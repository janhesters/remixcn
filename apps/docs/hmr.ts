// Supervised Bun development runner for the RemixCN docs (`bun run docs:dev`).
// Runs apps/docs/server.ts under remix/bun-hmr with remix/component-hmr/bun-hmr
// for server component updates and restart fallback, proxies HTTP requests on
// PORT (default 4440) through createHmrReadyFetch, and hosts the loopback
// browser HMR event stream so EventSource connections survive child restarts.
// Run without Bun's built-in --hot or --watch flags.
import { createServer } from 'node:net'
import { fileURLToPath } from 'node:url'

import { createHmrReadyFetch, run } from 'remix/bun-hmr'
import { createFetchProxy } from 'remix/fetch-proxy'
import { serve } from 'remix/node-fetch-server'
import type { FetchServer } from 'remix/node-fetch-server'

import { basePath } from './app/site.ts'
import { localOrigin, loopbackHost } from './local-address.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))
const serverEntry = fileURLToPath(new URL('./server.ts', import.meta.url))
const jsxTransform = new URL('./hmr-jsx-transform.ts', import.meta.url).href

async function freeLoopbackPort(): Promise<number> {
  let probe = createServer()
  await new Promise<void>((resolve, reject) => {
    probe.once('error', reject)
    probe.listen(0, loopbackHost, () => resolve())
  })
  let address = probe.address()
  let port = typeof address === 'object' && address ? address.port : 0
  await new Promise<void>((resolve) => probe.close(() => resolve()))
  return port
}

export interface DocsHmrOptions {
  port?: number
  hmrPort?: number
  appPort?: number
  env?: NodeJS.ProcessEnv
}

export async function startDocsHmr(options: DocsHmrOptions = {}) {
  let env = options.env ?? process.env
  let publicPort = options.port ?? (env.PORT ? Number.parseInt(env.PORT, 10) : 4440)
  let hmrEventPort = options.hmrPort ?? (env.HMR_PORT ? Number.parseInt(env.HMR_PORT, 10) : 0)
  let appPort = options.appPort ?? (env.APP_PORT ? Number.parseInt(env.APP_PORT, 10) : await freeLoopbackPort())

  let hmrProxyServer: FetchServer | undefined
  let hmrEventServer: FetchServer | undefined
  let hmrRunner: ReturnType<typeof run> | undefined
  let hmrProxyFetch: ((request: Request) => Promise<Response>) | undefined
  let shutdownPromise: Promise<void> | undefined

  let close = (): Promise<void> => {
    if (shutdownPromise) return shutdownPromise
    shutdownPromise = (async () => {
      detach()
      let results = await Promise.allSettled([hmrProxyServer?.stop(true), hmrEventServer?.stop(true)])
      await hmrRunner?.close()
      let failed = results.find((result) => result.status === 'rejected')
      if (failed) throw failed.reason
    })()
    return shutdownPromise
  }

  let onSignal = () => {
    close().then(
      () => process.exit(0),
      (error) => {
        process.stderr.write(`Failed to stop docs HMR: ${String(error)}\n`)
        process.exit(1)
      },
    )
  }

  let detach = () => {
    process.off('SIGINT', onSignal)
    process.off('SIGTERM', onSignal)
  }

  process.on('SIGINT', onSignal)
  process.on('SIGTERM', onSignal)

  try {
    hmrProxyServer = await serve({
      port: publicPort,
      hostname: loopbackHost,
      fetch(request) {
        if (!hmrProxyFetch) return new Response(null, { status: 503 })
        return hmrProxyFetch(request)
      },
    })

    hmrEventServer = await serve({
      port: hmrEventPort,
      hostname: loopbackHost,
      fetch(request) {
        let response = hmrRunner?.fetch?.(request)
        if (!response) return new Response(null, { status: 404 })
        response.headers.set('Access-Control-Allow-Origin', '*')
        return response
      },
    })

    let hmrPublicUrl = `http://${loopbackHost}:${hmrEventServer.port}/hmr`
    hmrRunner = run(serverEntry, {
      cwd: root,
      env: {
        ...env,
        NODE_ENV: 'development',
        PORT: String(appPort),
        HMR_PROXY_PORT: String(hmrProxyServer.port),
      },
      transforms: [jsxTransform, 'remix/component-hmr/bun-hmr'],
      browserHmrChannel: {
        mode: 'fetch',
        pathname: '/hmr',
        publicUrl: hmrPublicUrl,
      },
    })

    hmrProxyFetch = createHmrReadyFetch(
      hmrRunner,
      createFetchProxy(`http://${loopbackHost}:${appPort}`, {
        xForwardedHeaders: true,
      }),
    )

    return {
      url: new URL(basePath, localOrigin(hmrProxyServer.port)),
      hmrUrl: hmrPublicUrl,
      proxyServer: hmrProxyServer,
      eventServer: hmrEventServer,
      runner: hmrRunner,
      close,
      detach,
    }
  } catch (error) {
    await close().catch((closeError) => {
      process.stderr.write(`Failed to close HMR runner after startup failure: ${String(closeError)}\n`)
    })
    throw error
  }
}

if (import.meta.main) {
  try {
    await startDocsHmr()
  } catch (error) {
    process.stderr.write(
      `Failed to start docs HMR: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}\n`,
    )
    process.exit(1)
  }
}
