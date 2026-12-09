import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { registryIndexPath, registryIndexUrl } from './catalog.ts'
import { createDocsSite } from './router.tsx'

describe('the docs served on demand', () => {
  it("leads the Components page's registry index link to the published index, which only the static build writes beside the pages", async () => {
    let site = await createDocsSite()
    try {
      let response = await site.fetch(new Request(new URL(registryIndexPath, 'http://localhost')))

      assert.equal(response.status, 307)
      assert.equal(response.headers.get('Location'), registryIndexUrl)
      assert.equal(site.files.includes(registryIndexPath), false)
      assert.equal(site.urls.includes(registryIndexPath), false)
    } finally {
      await site.close()
    }
  })
})
