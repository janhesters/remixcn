// Serves the AI Message, Checkpoint and Suggestion examples the way a Remix
// app would: the page through the render middleware, which resolves client
// entries, and the stylesheet and browser modules through Remix's asset
// server. Forms send to /echo, which lists the fields the server received.
// Run `bun run turn-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { Echo, TurnExamples } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/turn/entry.ts'
const islands = 'test/fixtures/turn/islands.tsx'

export async function createTurnExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/turn', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, islands, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => context.render(<TurnExamples stylesheets={hrefs} script={script} />))
  router.get('/echo', (context) => {
    let fields = [...new URL(context.request.url).searchParams]
    return context.render(<Echo stylesheets={hrefs} fields={fields} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4524)
  let examples = await createTurnExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN AI Message, Checkpoint and Suggestion examples: http://localhost:${port}/\n`)
  })
}
