// Serves the image status page the way a `remix new` app would: the page
// through the render middleware, which hydrates its client entry, and the
// registry source and theme.css through Remix's asset server. /images/ada.png
// and /images/grace.png are a small PNG, and /images/missing.png fails.
// Run `node --import remix/node-tsx test/fixtures/image-status/server.tsx`.
import * as http from 'node:http'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import type { ScriptEntry } from 'remix/assets'
import type { Handle } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import { render } from 'remix/middleware/render'
import { createRequestListener } from 'remix/node-fetch-server'
import { createRouter } from 'remix/router'

import { Photos } from './photos.tsx'

const root = fileURLToPath(new URL('../../..', import.meta.url))
const entry = 'test/fixtures/image-status/entry.ts'

// A one-pixel PNG.
const png = Uint8Array.from(
  atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='),
  (character) => character.charCodeAt(0),
)

function ImageStatusPage(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => {
    let { stylesheets, script } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Team</title>
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <ImportMap value={script.importMap} />
          {script.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          <script type="module" src={script.href}></script>
        </head>
        <body>
          <main>
            <h1>Team</h1>
            <Photos />
          </main>
        </body>
      </html>
    )
  }
}

export async function createImageStatusPage() {
  let assets = createAssetServer({
    rootDir: root,
    basePath: '/assets',
    mounts: { registry: 'registry', fixture: 'test/fixtures/image-status', npm: 'node_modules' },
    // The browser reaches the registry source, as it would once installed under app/**/public/.
    allowFiles: [entry, 'test/fixtures/image-status/photos.tsx', 'registry/**'],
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
  for (let path of ['/images/ada.png', '/images/grace.png']) {
    router.get(path, () => new Response(png, { headers: { 'content-type': 'image/png', 'cache-control': 'no-store' } }))
  }
  router.get('/', (context) => context.render(<ImageStatusPage stylesheets={stylesheets} script={script} />))

  return { fetch: (request: Request) => router.fetch(request), close: () => assets.close(), script }
}

if (import.meta.main) {
  let port = Number(process.env.PORT ?? 4437)
  let page = await createImageStatusPage()

  http.createServer(createRequestListener(page.fetch)).listen(port, 'localhost', () => {
    process.stdout.write(`RemixCN image status page: http://localhost:${port}/\n`)
  })
}
