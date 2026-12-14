import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { separator } from './separator-mixins.ts'

describe('separator()', () => {
  it('makes a div a horizontal separator that assistive technology announces', async () => {
    let line = attributes(await renderToString(<div mix={separator()} />), 'div')

    assert.equal(line.get('role'), 'separator')
    assert.equal(line.get('aria-orientation'), 'horizontal')
    assert.equal(line.get('data-slot'), 'separator')
    assert.equal(line.get('data-orientation'), 'horizontal')
    assert.equal(line.has('aria-hidden'), false)
  })

  it('makes a vertical separator', async () => {
    let line = attributes(await renderToString(<div mix={separator({ orientation: 'vertical' })} />), 'div')

    assert.equal(line.get('role'), 'separator')
    assert.equal(line.get('aria-orientation'), 'vertical')
    assert.equal(line.get('data-orientation'), 'vertical')
  })

  it("leaves an <hr> its own separator role, and says only an orientation it doesn't have", async () => {
    let across = attributes(await renderToString(<hr mix={separator()} />), 'hr')
    let down = attributes(await renderToString(<hr mix={separator({ orientation: 'vertical' })} />), 'hr')

    assert.equal(across.has('role'), false)
    assert.equal(across.has('aria-orientation'), false)
    assert.equal(across.get('data-orientation'), 'horizontal')
    assert.equal(down.has('role'), false)
    assert.equal(down.get('aria-orientation'), 'vertical')
  })

  it("takes a caller's role, as Base UI does, and drops the orientation once it isn't a separator", async () => {
    for (let orientation of ['horizontal', 'vertical'] as const) {
      let line = attributes(await renderToString(<div role="none" mix={separator({ orientation })} />), 'div')

      assert.equal(line.get('role'), 'none')
      assert.equal(line.has('aria-orientation'), false)
      assert.equal(line.get('data-orientation'), orientation)
    }
  })

  it('hides a decorative line with aria-hidden and no role, on a div or an <hr>', async () => {
    for (let orientation of ['horizontal', 'vertical'] as const) {
      let line = attributes(await renderToString(<div mix={separator({ orientation, decorative: true })} />), 'div')

      assert.equal(line.get('aria-hidden'), 'true')
      assert.equal(line.has('role'), false)
      assert.equal(line.has('aria-orientation'), false)
      assert.equal(line.get('data-orientation'), orientation)
    }
    let rule = attributes(await renderToString(<hr mix={separator({ decorative: true })} />), 'hr')
    assert.equal(rule.get('aria-hidden'), 'true')
    assert.equal(rule.has('role'), false)
  })

  it("keeps the caller's ids, ARIA, data attributes, class and its own data-slot", async () => {
    let line = attributes(
      await renderToString(
        <div
          id="totals"
          aria-label="Totals"
          data-test="totals"
          data-slot="totals-line"
          class="rule"
          mix={separator()}
        />,
      ),
      'div',
    )

    assert.equal(line.get('id'), 'totals')
    assert.equal(line.get('aria-label'), 'Totals')
    assert.equal(line.get('data-test'), 'totals')
    assert.equal(line.get('data-slot'), 'totals-line')
    assert.ok(line.get('class')?.split(' ').includes('rule'))
  })
})
