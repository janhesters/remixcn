import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { registryIndexPath, registryIndexUrl } from './catalog.ts'
import { docsHtmlCacheControl } from './public/docs-nav.ts'
import { createDocsSite } from './router.tsx'

describe('the docs served on demand', () => {
  it("leads the Components page's registry index link to the published index, which only the static build writes beside the pages", async () => {
    let site = await createDocsSite()
    try {
      let response = await site.fetch(new Request(new URL(registryIndexPath, 'http://localhost')))

      assert.equal(response.status, 307)
      assert.equal(response.headers.get('Location'), registryIndexUrl)
      assert.equal(response.headers.get('Cache-Control'), null)
      assert.equal(site.files.includes(registryIndexPath), false)
      assert.equal(site.urls.includes(registryIndexPath), false)
    } finally {
      await site.close()
    }
  })

  it('sets a short explicit Cache-Control on eligible docs HTML only, with no spurious Vary header', async () => {
    let site = await createDocsSite()
    try {
      for (let path of ['/', '/docs/', '/docs/components/button/']) {
        let response = await site.fetch(new Request(`http://localhost${path}`))
        assert.equal(response.status, 200, path)
        assert.equal(response.headers.get('Cache-Control'), docsHtmlCacheControl, path)
        assert.equal(response.headers.get('Vary'), null, path)
      }

      // Excluded editor, previews, redirects, and errors do not inherit the docs HTML cache policy.
      for (let [path, expectedStatus] of [
        ['/create/', 200],
        ['/create/preview/button/', 200],
        ['/blocks/view/login-01/', 200],
        ['/blocks/view/sidebar-13/embedded/', 200],
        ['/docs/components/button', 301],
        ['/not-a-page/', 404],
      ] as const) {
        let response = await site.fetch(new Request(`http://localhost${path}`))
        assert.equal(response.status, expectedStatus, path)
        assert.equal(response.headers.get('Cache-Control'), null, path)
      }
    } finally {
      await site.close()
    }
  })
})
