// Serves the Accordion, Collapsible, Tabs and Pagination examples the way a
// Remix app would: the page through the render middleware, which resolves
// client entries, and the stylesheet and browser modules through Remix's
// asset server. ?page=N picks the current page of the Pagination examples, 2
// by default and 1 for the ones with rows, ?rows=N their rows per page, and
// ?tab= the panel of the link tabs.
// Run `bun run disclosure-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { DisclosureExamples } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/disclosure/entry.ts'

export async function createDisclosureExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/disclosure', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'test/fixtures/disclosure/islands.tsx', 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => {
    let query = new URL(context.request.url).searchParams
    let page = Number(query.get('page') ?? 2)
    let rowsPage = Number(query.get('page') ?? 1)
    let rows = Number(query.get('rows') ?? 25)
    return context.render(
      <DisclosureExamples
        stylesheets={hrefs}
        script={script}
        page={Number.isInteger(page) ? page : 2}
        rowsPage={Number.isInteger(rowsPage) ? rowsPage : 1}
        rows={[10, 25, 50, 100].includes(rows) ? rows : 25}
        tab={query.get('tab') ?? 'open'}
      />,
    )
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4405)
  let examples = await createDisclosureExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN Accordion, Collapsible, Tabs and Pagination examples: http://localhost:${port}/\n`)
  })
}
