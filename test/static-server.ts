import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { join } from 'node:path'

/**
 * Serves the JSON files of `directory` under `basePath` on a free local port,
 * and the preset font files and notices under presets/fonts/, as a static host
 * such as GitHub Pages serves the built registry: GET only, no listings,
 * nothing outside the directory. `requests` lists the path and query of each
 * request as it arrived, since routing reads only the path.
 */
export async function serveRegistry(directory: string, basePath: string) {
  let requests: string[] = []
  let server = createServer(async (request, response) => {
    requests.push(request.url ?? '')
    let { pathname } = new URL(request.url ?? '/', 'http://localhost')
    let name = pathname.startsWith(basePath) ? pathname.slice(basePath.length) : ''

    let json = /^[a-z0-9-]+\.json$/.test(name)
    let preset = /^presets\/fonts\/[a-z0-9-]+\/(?:[a-z0-9-]+\.woff2|LICENSE)$/.test(name)
    if (request.method !== 'GET' || (!json && !preset)) {
      response.writeHead(404).end()
      return
    }

    try {
      let body = await readFile(join(directory, name))
      let type = json ? 'application/json; charset=utf-8' : name.endsWith('.woff2') ? 'font/woff2' : 'text/plain'
      response.writeHead(200, { 'content-type': type }).end(body)
    } catch {
      response.writeHead(404).end()
    }
  })

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  let { port } = server.address() as AddressInfo

  return {
    url: `http://127.0.0.1:${port}${basePath}`,
    requests,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  }
}
