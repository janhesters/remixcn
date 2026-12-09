// Serves the blocks the way a Remix app would: each block as a page through
// the render middleware, which resolves its client entry, and the stylesheets
// and browser modules through Remix's asset server. `/<block>` shows one,
// such as `/sidebar-07`, `/<block>/pair` shows it twice in one document,
// light and dark, and `/echo` lists what a form posted to it: each
// field's name, with its value or, for a password, its length. Run `bun
// run blocks-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { BlockPage, blocks, Echo, echoAction, Index, loadPage, PairPage } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

// theme.css comes first, so its @layer statement orders the layers.
const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/blocks/entry.ts'

export async function createBlockExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/blocks', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)
  let pages = new Map(await Promise.all(blocks.map(async (block) => [block.name, await loadPage(block)] as const)))

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => context.render(<Index stylesheets={hrefs} />))
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.post(echoAction, async (context) => {
    let lines = [...(await context.request.formData())].map(([name, value]) =>
      name.endsWith('password') ? `${name}: ${String(value).length} characters` : `${name}: ${String(value)}`,
    )
    return context.render(<Echo stylesheets={hrefs} lines={lines} />)
  })
  router.get('/:block/pair', (context) => {
    let block = blocks.find(({ name }) => name === context.params.block)
    let Page = block && pages.get(block.name)
    if (!block || !Page) return new Response('Not found', { status: 404 })
    return context.render(<PairPage block={block} Page={Page} stylesheets={hrefs} script={script} />)
  })
  router.get('/:block', (context) => {
    let block = blocks.find(({ name }) => name === context.params.block)
    let Page = block && pages.get(block.name)
    if (!block || !Page) return new Response('Not found', { status: 404 })
    return context.render(
      <BlockPage block={block} Page={Page} search={context.url.searchParams} stylesheets={hrefs} script={script} />,
    )
  })

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4435)
  let examples = await createBlockExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN blocks: http://localhost:${port}/\n`)
  })
}
