// Serves the site on demand, rendering each page as it's asked for, at
// http://localhost:4440/. Run `bun run docs` for the plain Node server, or
// `bun run docs:dev` for supervised Bun HMR development. `bun run build:site`
// writes the static files GitHub Pages serves, and `bun run preview:site`
// serves those.
import { serve } from 'remix/node-fetch-server'

import { isBunHmr } from './app/bun-hmr.ts'
import { createDocsSite } from './app/router.tsx'
import { basePath } from './app/site.ts'
import { localOrigin, loopbackHost } from './local-address.ts'
import { attachGracefulShutdown } from './shutdown.ts'

export async function startDocsServer(port = Number(process.env.PORT ?? 4440)) {
  let site = await createDocsSite({ dev: isBunHmr })
  try {
    let server = await serve({
      fetch: site.fetch,
      hostname: loopbackHost,
      port,
      trustProxy: isBunHmr,
    })
    let lifecycle = attachGracefulShutdown(server, { onAfterStop: () => site.close() })
    if (isBunHmr) {
      let bunHmr = await import('remix/bun-hmr/runtime')
      bunHmr.emitServerReady()
    }
    return { server, site, ...lifecycle }
  } catch (error) {
    await site.close().catch((closeError) => {
      process.stderr.write(`Failed to close docs site after startup failure: ${String(closeError)}\n`)
    })
    throw error
  }
}

if (import.meta.main) {
  let { server } = await startDocsServer()
  let proxyPort = process.env.HMR_PROXY_PORT ? Number.parseInt(process.env.HMR_PROXY_PORT, 10) : undefined
  process.stdout.write(`RemixCN docs: ${new URL(basePath, localOrigin(proxyPort ?? server.port))}\n`)
}
