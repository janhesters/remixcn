// Serves the field wiring page the way a Remix app would: the page through
// the render middleware, which resolves client entries, and theme.css and the
// browser modules through Remix's asset server. /echo lists what a form sent.
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { Echo, FieldWiringPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))
const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/field-wiring/entry.ts'

export async function createFieldWiringPage() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/field-wiring', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'test/fixtures/field-wiring/islands.tsx', 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => {
    let initialError = context.url.searchParams.has('error')
      ? 'Enter an email address like name@example.com.'
      : undefined
    return context.render(<FieldWiringPage stylesheets={hrefs} script={script} initialError={initialError} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.post('/echo', async (context) => {
    let fields = [...(await context.request.formData())].map(
      ([name, value]) => [name, String(value)] as [string, string],
    )
    return context.render(<Echo fields={fields} />)
  })

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}
