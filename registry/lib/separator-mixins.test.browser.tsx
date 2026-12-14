import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { separator } from './separator-mixins.ts'

const tokens = { '--border': 'rgb(10, 20, 30)' }

describe('separator() on a plain element', () => {
  it("hydrates the server's line without changing it, and draws it with a border", async (t) => {
    let mounted = await mountMixins(
      t,
      <div style={{ ...tokens, width: '200px' }}>
        <hr mix={separator()} />
      </div>,
      { server: true },
    )
    let line = mounted.container.querySelector('hr')!

    assert.equal(mounted.container.querySelectorAll('hr').length, 1, 'one line after hydration')
    assert.equal(line.hasAttribute('role'), false)
    assert.equal(line.getAttribute('data-orientation'), 'horizontal')
    let style = getComputedStyle(line)
    assert.equal(style.borderTopWidth, '1px')
    assert.equal(style.borderTopColor, 'rgb(10, 20, 30)')
    assert.equal(style.marginTop, '0px')
    assert.equal(line.getBoundingClientRect().width, 200)
    assert.equal(line.getBoundingClientRect().height, 1)
  })

  it('draws a vertical line as tall as its row', async (t) => {
    let { container } = await mountMixins(
      t,
      <div style={{ ...tokens, display: 'flex', height: '40px' }}>
        <span>Inbox</span>
        <div mix={separator({ orientation: 'vertical' })} />
        <span>Archive</span>
      </div>,
    )
    let line = container.querySelector<HTMLElement>('[data-slot="separator"]')!

    assert.equal(line.getAttribute('role'), 'separator')
    assert.equal(line.getAttribute('aria-orientation'), 'vertical')
    assert.equal(line.getBoundingClientRect().height, 40)
    assert.equal(line.getBoundingClientRect().width, 1)
    assert.equal(getComputedStyle(line).borderInlineStartColor, 'rgb(10, 20, 30)')
  })

  it('follows its options when they change, and drops what it added', async (t) => {
    let mounted = await mountMixins(t, <div mix={separator()} />)

    await mounted.update({ element: <div mix={separator({ orientation: 'vertical' })} /> })
    assert.equal(mounted.element.getAttribute('aria-orientation'), 'vertical')
    assert.equal(mounted.element.getAttribute('data-orientation'), 'vertical')

    await mounted.update({ element: <div mix={separator({ orientation: 'vertical', decorative: true })} /> })
    assert.equal(mounted.element.getAttribute('aria-hidden'), 'true')
    assert.equal(mounted.element.hasAttribute('role'), false)
    assert.equal(mounted.element.hasAttribute('aria-orientation'), false)

    await mounted.update({ element: <div mix={separator()} /> })
    assert.equal(mounted.element.hasAttribute('aria-hidden'), false)
    assert.equal(mounted.element.getAttribute('role'), 'separator')
    assert.equal(mounted.element.getAttribute('aria-orientation'), 'horizontal')
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[separator(), css({ marginBlock: '12px' })]} />)

    assert.equal(getComputedStyle(element).marginTop, '12px')
  })
})
