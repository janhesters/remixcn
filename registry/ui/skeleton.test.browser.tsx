import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { skeleton } from './skeleton.tsx'

const tokens = (element: RemixNode) => (
  <div style={{ '--muted': 'rgb(10, 20, 30)', '--radius-md': '6px' }}>{element}</div>
)

const round = css({ borderRadius: '9999px' })

describe('skeleton() on a plain element', () => {
  it('loses to a shared css() another element rendered first, and keeps the style attribute', async (t) => {
    let mounted = await mountMixins(t, <div aria-hidden="true" mix={[skeleton(), round]} />, {
      within: (element) =>
        tokens(
          <>
            <span mix={round}>Earlier badge</span>
            {element}
            <div aria-hidden="true" data-test="styled" style={{ borderRadius: '9999px' }} mix={skeleton()} />
          </>,
        ),
      server: true,
    })
    let styled = mounted.container.querySelector<HTMLElement>('[data-test="styled"]')!

    assert.equal(getComputedStyle(mounted.element).borderTopLeftRadius, '6px')
    assert.equal(getComputedStyle(styled).borderTopLeftRadius, '9999px')
  })

  it("hydrates the server's hidden shape with its look and pulse", async (t) => {
    let mounted = await mountMixins(
      t,
      <div aria-hidden="true" mix={[skeleton(), css({ width: '8rem', height: '1rem' })]} />,
      { within: tokens, server: true },
    )
    let style = getComputedStyle(mounted.element)

    assert.equal(mounted.container.querySelectorAll('[data-slot="skeleton"]').length, 1, 'one shape after hydration')
    assert.equal(mounted.element.getAttribute('aria-hidden'), 'true')
    assert.equal(style.backgroundColor, 'rgb(10, 20, 30)')
    assert.equal(style.borderTopLeftRadius, '6px')
    assert.equal(style.animationName, 'remixcn-skeleton-pulse')
    assert.equal(style.animationIterationCount, 'infinite')
  })

  it('lets a css() mixed in after it change its look, and a changed host keep the slot', async (t) => {
    let mounted = await mountMixins(t, <div mix={[skeleton(), css({ borderRadius: '9999px' })]} />, {
      within: tokens,
    })

    assert.equal(getComputedStyle(mounted.element).borderTopLeftRadius, '9999px')

    await mounted.update({ element: <span aria-hidden="true" mix={skeleton()} /> })

    assert.equal(mounted.element.tagName, 'SPAN')
    assert.equal(mounted.element.getAttribute('data-slot'), 'skeleton')
    assert.equal(mounted.element.getAttribute('aria-hidden'), 'true')
    assert.equal(getComputedStyle(mounted.element).borderTopLeftRadius, '6px')

    await mounted.unmount()

    assert.equal(mounted.container.querySelector('[data-slot="skeleton"]'), null)
  })
})
