import * as assert from 'remix/assert'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { createScrollFollow, followScroll } from '#remixcn/lib/scroll-follow.ts'

describe('followScroll on the server', () => {
  it('leaves a followed scroll surface as the caller rendered it', async () => {
    let follower = createScrollFollow()
    assert.equal(
      await renderToString(
        <div tabIndex={0} mix={followScroll(follower)}>
          <p>Row</p>
        </div>,
      ),
      '<div tabindex="0"><p>Row</p></div>',
    )
    assert.equal(follower.scrollToEnd(), false)
  })
})
