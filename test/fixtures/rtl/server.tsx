// Serves the pages that follow the right-to-left guide the way a `remix new`
// app would: the pages through the render middleware, which hydrates their
// client entries, and the registry source, the examples and theme.css through
// Remix's asset server. / is right to left as a whole, /en left to right.
// Run `node --import remix/node-tsx test/fixtures/rtl/server.tsx`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { render } from 'remix/middleware/render'
import { createRequestListener } from 'remix/node-fetch-server'
import { createRouter } from 'remix/router'

import { ArabicPage, EnglishPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))
const entry = 'test/fixtures/rtl/entry.ts'

export async function createRtlPages() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/rtl', npm: 'node_modules' },
    // The browser reaches the registry source and examples, as it would once installed under app/**/public/.
    allowFiles: [entry, 'registry/**'],
    denyFiles: ['**/*.test.*'],
    allowPackages: ['remix'],
    watch: false,
  })
  let stylesheets = [await assets.getHref('registry/lib/theme.css')]
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get(
    '/assets/*path',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.get('/', (context) => context.render(<ArabicPage stylesheets={stylesheets} script={script} />))
  router.get('/en', (context) => context.render(<EnglishPage stylesheets={stylesheets} script={script} />))

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4435)
  let pages = await createRtlPages()

  http.createServer(createRequestListener(pages.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN right-to-left pages: http://localhost:${port}/\n`)
  })
}
