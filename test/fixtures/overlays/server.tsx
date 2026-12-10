// Serves the Popover, Hover Card and Tooltip examples the way a Remix app
// would: the page through the render middleware, which resolves client
// entries, and the stylesheets and browser modules through Remix's asset
// server. `/dropdown` holds two popovers with a native dropdown, and
// `/contained` popups inside transformed boxes that scroll, and `/overlapping`
// a tooltip that covers its trigger. Run `bun run overlays`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { ContainedExamples, DropdownExamples, OverlappingExamples, OverlayExamples } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

// theme.css comes first, so its @layer statement orders the layers.
const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/overlays/entry.ts'

export async function createOverlayExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/overlays', npm: 'node_modules' },
    allowFiles: [
      ...stylesheets,
      entry,
      'test/fixtures/overlays/open.tsx',
      'test/fixtures/overlays/dropdown.tsx',
      'test/fixtures/overlays/contained.tsx',
      'test/fixtures/overlays/overlapping.tsx',
      'registry/**',
    ],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => context.render(<OverlayExamples stylesheets={hrefs} script={script} />))
  router.get('/dropdown', (context) => context.render(<DropdownExamples stylesheets={hrefs} script={script} />))
  router.get('/contained', (context) => context.render(<ContainedExamples stylesheets={hrefs} script={script} />))
  router.get('/overlapping', (context) => context.render(<OverlappingExamples stylesheets={hrefs} script={script} />))
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4420)
  let examples = await createOverlayExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN Popover, Hover Card and Tooltip examples: http://localhost:${port}/\n`)
  })
}
