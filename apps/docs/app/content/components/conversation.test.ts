import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createDocsSite } from '../../router.tsx'
import { href } from '../../site.ts'

const components = ['attachment', 'bubble', 'marker', 'message', 'message-scroller', 'trace']

describe('the conversation and Trace component pages', () => {
  it('link each example to a part of its own page that exists', async () => {
    let site = await createDocsSite()
    try {
      for (let name of components) {
        let response = await site.fetch(new Request(new URL(href(`docs/components/${name}/`), 'http://localhost')))
        assert.equal(response.status, 200, name)
        let html = await response.text()
        let ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id))
        let missing = [...html.matchAll(/\shref="#([^"]*)"/g)]
          .map(([, fragment]) => decodeURIComponent(fragment!))
          .filter((fragment) => !ids.has(fragment))
        assert.deepEqual(missing, [], `fragments without a target on the ${name} page`)
      }
    } finally {
      await site.close()
    }
  })
})
