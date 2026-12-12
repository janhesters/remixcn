import * as assert from 'remix/assert'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { createAnnouncer, liveRegion } from '#remixcn/lib/announce.tsx'

describe('liveRegion on the server', () => {
  it('renders an empty live region, so it is in the page before any words arrive', async () => {
    let announcer = createAnnouncer()
    assert.equal(
      await renderToString(<span mix={liveRegion(announcer)} />),
      '<span role="status" aria-live="polite" aria-atomic="true"></span>',
    )
    assert.equal(
      await renderToString(<span mix={liveRegion(announcer, { politeness: 'assertive' })} />),
      '<span role="alert" aria-live="assertive" aria-atomic="true"></span>',
    )
  })
})
