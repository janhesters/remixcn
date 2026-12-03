import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { ScrollAreaRightToLeft } from './scroll-area-example.tsx'

describe('Scroll Area examples', () => {
  // Regression: the right-to-left example rendered left to right on the site, where no page sets dir; https://github.com/janhesters/remixcn/issues/245
  it('render the right-to-left example in Arabic text that runs right to left by itself', async () => {
    let html = await renderToString(<ScrollAreaRightToLeft />)
    let root = tags(html).find((tag) => tag.attributes.has('dir'))

    assert.equal(root?.attributes.get('dir'), 'rtl')
    assert.equal(root?.attributes.get('lang'), 'ar')
    assert.equal(
      tags(html)
        .find((tag) => tag.attributes.get('data-slot') === 'scroll-area-viewport')
        ?.attributes.get('aria-label'),
      'العلامات',
    )
  })
})
