import * as assert from 'remix/assert'
import { css } from 'remix/component'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { field } from '../ui/field.tsx'
import { button } from '../ui/button.tsx'
import { separator } from '../ui/separator.tsx'

// Regression: Remix 3.5 puts every css() rule in one layer, where the specificity of a look's own state selector beat a
// caller's css(): an inset separator was 100% wide, and a field kept on one row wrapped; https://github.com/janhesters/remixcn/pull/1383
describe("a caller's css() after a look", () => {
  it("sets a separator's width and alignment in both orientations", async (t) => {
    let line = await mountMixins(t, <hr mix={[separator(), css({ width: '40px', borderBlockStart: 0 })]} />)
    assert.equal(getComputedStyle(line.element).width, '40px')
    assert.equal(getComputedStyle(line.element).borderTopWidth, '0px')

    let upright = await mountMixins(
      t,
      <div mix={[separator({ orientation: 'vertical' }), css({ height: '12px', alignSelf: 'center' })]} />,
    )
    assert.equal(getComputedStyle(upright.element).height, '12px')
    assert.equal(getComputedStyle(upright.element).alignSelf, 'center')
  })

  it('keeps a horizontal field on one row', async (t) => {
    let row = await mountMixins(
      t,
      <div mix={[field({ orientation: 'horizontal' }), css({ flexWrap: 'nowrap', alignItems: 'end' })]} />,
    )
    let styles = getComputedStyle(row.element)
    assert.deepEqual([styles.flexDirection, styles.flexWrap, styles.alignItems], ['row', 'nowrap', 'end'])
  })

  it("sets a disabled button's opacity and the padding beside its icon", async (t) => {
    let control = await mountMixins(
      t,
      <button disabled mix={[button(), css({ opacity: 1, padding: 0 })]}>
        More
        <svg data-icon="inline-end" />
      </button>,
    )
    let styles = getComputedStyle(control.element)
    assert.deepEqual([styles.opacity, styles.paddingInlineEnd], ['1', '0px'])
  })
})
