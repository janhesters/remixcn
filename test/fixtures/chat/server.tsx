// Serves the Chat examples the way a Remix app would: the page through the
// render middleware, which resolves client entries, and the stylesheet and
// browser modules through Remix's asset server. The field of the chat the
// page renders outside any client entry posts to /echo, which lists the
// fields the server received. Run `bun run chat-examples`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { createRequestListener } from 'remix/node-fetch-server'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { ChatExamples, Echo } from './page.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))

const stylesheets = ['registry/lib/theme.css']
const entry = 'test/fixtures/chat/entry.ts'

function describe(value: FormDataEntryValue) {
  if (typeof value === 'string') return value
  return value.name ? `${value.name} (${value.size} bytes)` : '(no file)'
}

export async function createChatExamples() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/chat', npm: 'node_modules' },
    allowFiles: [...stylesheets, entry, 'registry/**'],
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })
  let hrefs = await Promise.all(stylesheets.map((file) => assets.getHref(file)))
  let script = await assets.getScriptEntry(entry)

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/', (context) => context.render(<ChatExamples stylesheets={hrefs} script={script} />))
  router.get(
    '/assets/*',
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  router.post('/echo', async (context) => {
    let fields = [...(await context.request.formData())].map(
      ([name, value]) => [name, describe(value)] as [string, string],
    )
    return context.render(<Echo stylesheets={hrefs} fields={fields} />)
  })

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close() }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4525)
  let examples = await createChatExamples()

  http.createServer(createRequestListener(examples.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN Chat examples: http://localhost:${port}/\n`)
  })
}
