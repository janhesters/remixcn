import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { empty } from './empty-mixins.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function emptyState() {
  return (
    <div style={{ width: '480px', '--spacing': '4px', fontSize: '16px' }}>
      <section mix={empty()}>
        <header mix={empty.header()}>
          <div mix={empty.media({ variant: 'icon' })}>
            <svg width="24" height="24" aria-hidden="true" />
          </div>
          <h3 mix={empty.title()}>No invoices yet</h3>
          <p mix={empty.description()}>Create your first invoice to get paid.</p>
        </header>
        <div mix={empty.content()}>
          <button type="button">New invoice</button>
        </div>
      </section>
    </div>
  )
}

describe('empty() in the browser', () => {
  it('centers its parts in a column', async (t) => {
    let { container } = mount(t, emptyState())
    let region = container.querySelector('section')!.getBoundingClientRect()
    let center = region.left + region.width / 2

    for (let selector of ['h3', 'p', 'button']) {
      let part = container.querySelector(selector)!.getBoundingClientRect()
      assert.ok(Math.abs(part.left + part.width / 2 - center) <= 1, `${selector} is centered`)
    }
    let title = container.querySelector('h3')!.getBoundingClientRect()
    let description = container.querySelector('p')!.getBoundingClientRect()
    assert.ok(title.bottom <= description.top)
  })

  it("gives a heading and a paragraph the empty state's text styles, without their own margins", async (t) => {
    let { container } = mount(t, emptyState())
    let title = getComputedStyle(container.querySelector('h3')!)
    let description = getComputedStyle(container.querySelector('p')!)

    assert.equal(title.marginBlockStart, '0px')
    assert.equal(title.marginBlockEnd, '0px')
    assert.equal(title.fontWeight, '500')
    assert.equal(description.marginBlockStart, '0px')
    assert.equal(description.marginBlockEnd, '0px')
  })

  it("hydrates the server's empty state in place", async (t) => {
    let mounted = await mountMixins(
      t,
      <section aria-labelledby="none-yet" style={{ '--spacing': '4px' }} mix={empty()}>
        <h3 id="none-yet" mix={empty.title()}>
          No invoices
        </h3>
      </section>,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('[data-slot="empty"]').length, 1, 'one region after hydration')
    assert.equal(mounted.element.getAttribute('aria-labelledby'), 'none-yet')
    assert.equal(getComputedStyle(mounted.element).display, 'flex')
    assert.equal(getComputedStyle(mounted.element.querySelector('h3')!).marginBlockStart, '0px')
  })

  it('puts an icon on a tile, and follows the media variant when the caller changes it', async (t) => {
    let media = (variant: 'default' | 'icon') => (
      <div style={{ '--spacing': '4px' }} mix={empty.media({ variant })}>
        <svg width="24" height="24" aria-hidden="true" />
      </div>
    )
    let mounted = await mountMixins(t, media('icon'))
    let icon = mounted.element.querySelector('svg')!

    assert.equal(mounted.element.getBoundingClientRect().width, 32)
    assert.equal(icon.getBoundingClientRect().width, 16)
    await mounted.update({ element: media('default') })
    assert.equal(mounted.element.getAttribute('data-variant'), 'default')
    assert.equal(icon.getBoundingClientRect().width, 24)
  })

  it("takes a press just above and below a description link's text, without making the line taller", async (t) => {
    let { container } = mount(
      t,
      <div style={{ '--spacing': '4px', '--text-sm': '14px', fontFamily: 'sans-serif' }}>
        <p mix={empty.description()}>Need help?</p>
        <p mix={empty.description()}>
          Need help? <a href="#support">Contact support</a>
        </p>
      </div>,
    )
    let link = container.querySelector('a')!
    link.scrollIntoView({ block: 'center' })
    let range = document.createRange()
    range.selectNodeContents(link)
    let text = range.getBoundingClientRect()
    let middle = text.left + text.width / 2

    for (let y of [text.top - 1, text.bottom + 1]) assert.equal(document.elementFromPoint(middle, y), link)
    let [plain, linked] = [...container.querySelectorAll('p')].map((line) => line.getBoundingClientRect().height)
    assert.equal(linked, plain)
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[empty(), css({ backgroundColor: 'rgb(1, 2, 3)' })]} />)

    assert.equal(getComputedStyle(element).backgroundColor, 'rgb(1, 2, 3)')
  })

  it('takes its slot and styles off the element when the caller removes the mixin, and leaves the element', async (t) => {
    let mounted = await mountMixins(t, <div id="results" mix={empty()} />)
    let host = mounted.element

    assert.equal(getComputedStyle(host).display, 'flex')
    await mounted.update({ element: <div id="results" /> })
    assert.equal(mounted.element, host)
    assert.equal(host.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(host).display, 'block')
  })
})
