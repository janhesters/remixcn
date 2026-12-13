import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { breadcrumb } from './breadcrumb.tsx'

const mark = (element: Element) => getComputedStyle(element, '::after')

describe('breadcrumb() on plain elements', () => {
  it("hydrates the server's list and keeps its slot, wrapping row and the caller's css()", async (t) => {
    let mounted = await mountMixins<HTMLOListElement>(
      t,
      <ol mix={[breadcrumb(), css({ columnGap: '9px' })]}>
        <li>Home</li>
      </ol>,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('ol').length, 1, 'one list after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'breadcrumb-list')
    let style = getComputedStyle(mounted.element)
    assert.equal(style.display, 'flex')
    assert.equal(style.flexWrap, 'wrap')
    assert.equal(style.listStyleType, 'none')
    assert.equal(style.columnGap, '9px')
    assert.equal(getComputedStyle(mounted.element.querySelector('li')!).alignItems, 'center')
  })

  it('draws an empty separator as a chevron that points onward, mirrored in right-to-left text', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let { element } = await mountMixins(t, <li dir={dir} mix={breadcrumb.separator()} />, {
        within: (node) => <ol>{node}</ol>,
        server: true,
      })

      assert.equal(element.getAttribute('role'), 'presentation')
      assert.equal(element.getAttribute('aria-hidden'), 'true')
      assert.notEqual(mark(element).content, 'none', dir)
      assert.equal(mark(element).rotate, dir === 'ltr' ? '-90deg' : '90deg', dir)
      assert.equal(element.getBoundingClientRect().width, 14, dir)
    }
  })

  it('draws no chevron where the caller gives the separator its own content', async (t) => {
    let { element } = await mountMixins(t, <li mix={breadcrumb.separator()}>/</li>, {
      within: (node) => <ol>{node}</ol>,
    })

    assert.equal(mark(element).content, 'none')
    assert.equal(element.textContent, '/')
  })

  it('keeps a link native: focusable, followed by the browser, and named by its text', async (t) => {
    let { element } = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#invoices" mix={breadcrumb.link()}>
        Invoices
      </a>,
      { server: true },
    )

    let followed: boolean[] = []
    // Runs after every listener on the link, reads whether the browser would follow it, and stays on the page.
    let stay = (event: Event) => {
      followed.push(!event.defaultPrevented)
      event.preventDefault()
    }
    window.addEventListener('click', stay)
    t.after(() => window.removeEventListener('click', stay))

    element.focus()
    assert.equal(document.activeElement, element)
    assert.equal(element.getAttribute('data-slot'), 'breadcrumb-link')
    assert.equal(getComputedStyle(element).textDecorationLine, 'none')
    element.click()
    assert.deepEqual(followed, [true])
  })

  it('marks the current page as a disabled link, with the aria-current the caller writes', async (t) => {
    let mounted = await mountMixins(
      t,
      <span aria-current="page" mix={breadcrumb.page()}>
        INV-0042
      </span>,
      { server: true },
    )

    assert.equal(mounted.element.getAttribute('role'), 'link')
    assert.equal(mounted.element.getAttribute('aria-disabled'), 'true')
    assert.equal(mounted.element.getAttribute('aria-current'), 'page')
    assert.equal(mounted.element.tabIndex, -1)

    await mounted.update({ element: <span mix={breadcrumb.page()}>INV-0042</span> })
    assert.equal(mounted.element.hasAttribute('aria-current'), false)
  })

  it('sizes the icon inside the ellipsis and hides it from assistive technology', async (t) => {
    let { element } = await mountMixins(
      t,
      <span mix={breadcrumb.ellipsis()}>
        <svg viewBox="0 0 24 24" width="40" height="40" />
      </span>,
    )

    assert.equal(element.getAttribute('aria-hidden'), 'true')
    assert.equal(element.querySelector('svg')!.getBoundingClientRect().width, 16)
  })
})
