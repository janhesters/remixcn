// Serves the site on demand, rendering each page as it's asked for, at
// http://localhost:4440/. Run `bun run docs`. `bun run build:site`
// writes the static files GitHub Pages serves, and `bun run preview:site`
// serves those.
import { serve } from 'remix/node-fetch-server'

import { createDocsSite } from './app/router.tsx'
import { basePath } from './app/site.ts'
import { attachGracefulShutdown } from './shutdown.ts'

export async function startDocsServer(port = Number(process.env.PORT ?? 4440)) {
  let site = await createDocsSite()
  try {
    let server = await serve({ fetch: site.fetch, hostname: 'localhost', port })
    let lifecycle = attachGracefulShutdown(server, { onAfterStop: () => site.close() })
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
  process.stdout.write(`RemixCN docs: ${new URL(basePath, server.url)}\n`)
}
