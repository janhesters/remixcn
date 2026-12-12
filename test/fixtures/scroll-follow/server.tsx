// Serves the scroll-follow page the way a Remix app would: the page through
// the render middleware, which resolves its client entry, and the stylesheet
// and browser modules through Remix's asset server.
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { ScrollFollowPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/scroll-follow/entry.ts'
const islands = 'test/fixtures/scroll-follow/islands.tsx'

export async function createScrollFollowPage() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/scroll-follow', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, islands, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  // `?lines=0` opens an empty log, so a test can press keys before it can scroll.
  router.get('/', (context) => {
    let lines = Number(new URL(context.request.url).searchParams.get('lines') ?? 20)
    return context.render(<ScrollFollowPage stylesheets={hrefs} script={script} lines={lines} />)
  })
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}
