import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { aspectRatio } from './aspect-ratio.tsx'

const width = css({ width: '320px' })

describe('aspectRatio() on a plain element', () => {
  it("hydrates the server's box at its ratio, before any content sizes it", async (t) => {
    let mounted = await mountMixins(t, <div mix={[aspectRatio(16 / 9), width]} />, { server: true })

    assert.equal(mounted.container.querySelectorAll('[data-slot="aspect-ratio"]').length, 1, 'one box after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'aspect-ratio')
    assert.equal(Math.round(mounted.element.getBoundingClientRect().height), 180)
  })

  it('follows a new ratio, and lets the content size the box when the ratio is invalid', async (t) => {
    let mounted = await mountMixins(t, <div mix={[aspectRatio(16 / 9), width]} />)
    await mounted.update({ element: <div mix={[aspectRatio(1), width]} /> })
    assert.equal(Math.round(mounted.element.getBoundingClientRect().height), 320)

    await mounted.update({ element: <div mix={[aspectRatio(0), width]} /> })
    assert.equal(mounted.element.getBoundingClientRect().height, 0)
    assert.equal(mounted.element.style.getPropertyValue('--ratio'), '')
  })

  it("keeps the caller's style beside the ratio", async (t) => {
    let { element } = await mountMixins(t, <div style={{ maxWidth: '160px' }} mix={aspectRatio(2)} />)

    assert.equal(element.style.maxWidth, '160px')
    assert.equal(Math.round(element.getBoundingClientRect().height), 80)
  })

  it('keeps an absolutely positioned image filling the box', async (t) => {
    let { element } = await mountMixins(
      t,
      <div mix={[aspectRatio(4 / 3), width]}>
        <img alt="" mix={css({ position: 'absolute', inset: 0, width: '100%', height: '100%' })} />
      </div>,
    )
    let image = element.querySelector('img')!.getBoundingClientRect()

    assert.equal(Math.round(image.height), 240)
    assert.equal(Math.round(image.width), 320)
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[aspectRatio(1), width, css({ position: 'static' })]} />)

    assert.equal(getComputedStyle(element).position, 'static')
  })

  it('takes the ratio off the element when the owner removes it', async (t) => {
    let mounted = await mountMixins(t, <div mix={[aspectRatio(1), width]} />)
    await mounted.update({ element: <div mix={width} /> })

    assert.equal(mounted.element.getBoundingClientRect().height, 0)
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
  })
})
