// Serves the pending mixin's page the way a Remix app would: the page through
// the render middleware, which resolves client entries, and the stylesheet
// and browser modules through Remix's asset server. Each post renders the
// page again with a notice of what the server got, so a test can hold the
// post's response to watch the navigation pending. An invoice's page, which a
// link inside the reminder form opens, says which invoice it shows.
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { NavigationPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/navigation/entry.ts'
const islands = 'test/fixtures/navigation/islands.tsx'

export async function createNavigationPage() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/navigation', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, islands, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => context.render(<NavigationPage stylesheets={hrefs} script={script} />))
  router.post('/invoices', async (context) => {
    let form = await context.request.formData()
    let notice = `${form.get('intent') === 'archive' ? 'Archived' : 'Saved'} the invoice for ${form.get('customer')}.`
    return context.render(<NavigationPage stylesheets={hrefs} script={script} notice={notice} />)
  })
  router.get('/invoices/:number', (context) =>
    context.render(<NavigationPage stylesheets={hrefs} script={script} notice={`Viewing ${context.params.number}.`} />),
  )
  router.post('/reminders', async (context) => {
    let form = await context.request.formData()
    let notice = `Sent a reminder for ${form.get('invoice')}${form.get('everyone') ? ' to every customer' : ''}.`
    return context.render(<NavigationPage stylesheets={hrefs} script={script} notice={notice} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}
