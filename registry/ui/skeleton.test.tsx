import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { skeleton } from './skeleton.tsx'

describe('skeleton()', () => {
  it('marks the element the caller renders as a skeleton and leaves aria-hidden to the caller', async () => {
    let shown = attributes(await renderToString(<div mix={skeleton()} />), 'div')
    let hidden = attributes(await renderToString(<span aria-hidden="true" mix={skeleton()} />), 'span')

    assert.equal(shown.get('data-slot'), 'skeleton')
    assert.equal(shown.has('aria-hidden'), false)
    assert.equal(hidden.get('data-slot'), 'skeleton')
    assert.equal(hidden.get('aria-hidden'), 'true')
  })

  it('keeps the size, slot and attributes the caller passes', async () => {
    let host = attributes(
      await renderToString(
        <div
          style={{ width: '12rem' }}
          class="line"
          data-test="line"
          data-slot="menu-skeleton-text"
          mix={skeleton()}
        />,
      ),
      'div',
    )

    assert.equal(host.get('style'), 'width: 12rem;')
    assert.equal(host.get('data-test'), 'line')
    assert.equal(host.get('data-slot'), 'menu-skeleton-text')
    assert.ok(host.get('class')?.split(' ').includes('line'))
  })
})
