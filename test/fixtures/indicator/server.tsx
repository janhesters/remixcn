// Serves the indicator page the way a Remix app would: the page through the
// component server renderer and theme.css through Remix's asset server, with
// no script. An /echo route lists what the form sent.
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { renderToString } from 'remix/component/server'
import { createHtmlResponse } from 'remix/response/html'
import { createRouter } from 'remix/router'

import { IndicatorPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))
const stylesheets = ['registry/lib/theme.css']

export async function createIndicatorPage() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry' },
    allowFiles: stylesheets,
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))

  let router = createRouter()
  router.get('/', async () => createHtmlResponse(await renderToString(<IndicatorPage stylesheets={hrefs} />)))
  router.post('/echo', async ({ request }) => {
    let sent = [...(await request.formData()).entries()].map(([name, value]) => `${name}=${String(value)}`)
    return new Response(sent.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } })
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}
