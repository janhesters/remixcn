import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createDocsFrameHandlers } from './frame-cache.ts'
import type { FetchLike } from './frame-cache.ts'

function htmlResponse(body: string, url: string) {
  let response = new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })
  Object.defineProperty(response, 'url', { value: url })
  return response
}

describe('createDocsFrameHandlers', () => {
  it('uses force-cache only for Back/Forward traversals to visited eligible top-level docs pages', async () => {
    let origin = window.location.origin
    let seen: Array<{ url: string; cache: RequestCache | undefined }> = []
    let fakeFetch: FetchLike = (url, init) => {
      seen.push({ url, cache: init?.cache })
      return Promise.resolve(htmlResponse('<html><body>ok</body></html>', url))
    }

    let controller = new AbortController()
    let location = { href: `${origin}/docs/` }
    let handlers = createDocsFrameHandlers({ signal: controller.signal, fetch: fakeFetch, location })

    // Ordinary push navigation uses default cache and remembers destination.
    await handlers.resolveFrame(`${origin}/docs/components/button/`, { navigationType: 'push' })
    assert.equal(seen.at(-1)?.cache, undefined)
    assert.ok(handlers.visited.has(`${origin}/docs/components/button/`))

    // Back/Forward traverse to visited eligible top-level page uses force-cache.
    await handlers.resolveFrame(`${origin}/docs/`, { navigationType: 'traverse' })
    assert.equal(seen.at(-1)?.cache, 'force-cache')

    await handlers.resolveFrame(`${origin}/docs/components/button/#usage`, { navigationType: 'traverse' })
    assert.equal(seen.at(-1)?.cache, 'force-cache')

    // Unvisited page on traverse stays on default policy.
    await handlers.resolveFrame(`${origin}/docs/components/card/`, { navigationType: 'traverse' })
    assert.equal(seen.at(-1)?.cache, undefined)

    // Ordinary reload stays on default policy even for visited page.
    await handlers.resolveFrame(`${origin}/docs/components/button/`, { navigationType: 'reload' })
    assert.equal(seen.at(-1)?.cache, undefined)

    // Named frame traverse stays on default policy.
    await handlers.resolveFrame(`${origin}/docs/components/button/`, {
      navigationType: 'traverse',
      target: 'panel',
    })
    assert.equal(seen.at(-1)?.cache, undefined)

    // Excluded editor route (/create/) stays on default policy even on traverse.
    await handlers.resolveFrame(`${origin}/create/`, { navigationType: 'push' })
    await handlers.resolveFrame(`${origin}/create/`, { navigationType: 'traverse' })
    assert.equal(seen.at(-1)?.cache, undefined)
  })
})
