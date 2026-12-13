import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { pagination } from './pagination.tsx'

const mark = (element: Element) => getComputedStyle(element, '::after')

// The browser tests run without theme.css, so the list sets the spacing the arrows are placed by.
const withSpacing = (node: RemixNode) => <ul style={{ '--spacing': '4px' }}>{node}</ul>

/** Reads whether a click on the element would be followed, and keeps the page where it is. */
function followClicks(t: TestContext) {
  let followed: boolean[] = []
  let stay = (event: Event) => {
    followed.push(!event.defaultPrevented)
    event.preventDefault()
  }
  window.addEventListener('click', stay)
  t.after(() => window.removeEventListener('click', stay))
  return followed
}

describe('pagination() on plain elements', () => {
  it("hydrates the server's nav and list with their slots and layout", async (t) => {
    let mounted = await mountMixins(
      t,
      <nav aria-label="Pagination" mix={pagination()}>
        <ul mix={pagination.content()}>
          <li>1</li>
        </ul>
      </nav>,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('nav').length, 1, 'one nav after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'pagination')
    assert.equal(getComputedStyle(mounted.element).justifyContent, 'center')
    let list = mounted.element.querySelector('ul')!
    assert.equal(list.getAttribute('data-slot'), 'pagination-content')
    assert.equal(getComputedStyle(list).listStyleType, 'none')
  })

  it('follows the look of the aria-current the caller writes, as it changes', async (t) => {
    let mounted = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="?page=2" mix={pagination.link()}>
        2
      </a>,
      { server: true },
    )

    assert.equal(mounted.element.getAttribute('data-variant'), 'ghost')
    assert.equal(mounted.element.hasAttribute('data-active'), false)

    await mounted.update({
      element: (
        <a href="?page=2" aria-current="page" mix={pagination.link()}>
          2
        </a>
      ),
    })
    assert.equal(mounted.element.getAttribute('data-variant'), 'outline')
    assert.equal(mounted.element.hasAttribute('data-active'), true)
    assert.equal(mounted.element.getAttribute('data-slot'), 'pagination-link')

    await mounted.update({
      element: (
        <a href="?page=2" aria-current="false" mix={pagination.link()}>
          2
        </a>
      ),
    })
    assert.equal(mounted.element.getAttribute('data-variant'), 'ghost')
    assert.equal(mounted.element.hasAttribute('data-active'), false)
  })

  it("keeps a page link native and followed by the browser, with the caller's css() winning", async (t) => {
    let followed = followClicks(t)
    let { element } = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="?page=3" data-rmx-prefetch="intent" mix={[pagination.link(), css({ letterSpacing: '3px' })]}>
        3
      </a>,
    )

    element.focus()
    assert.equal(document.activeElement, element)
    element.click()
    assert.deepEqual(followed, [true])
    assert.equal(element.getAttribute('data-rmx-prefetch'), 'intent')
    assert.equal(getComputedStyle(element).letterSpacing, '3px')
  })

  it("draws the previous and next arrows at each link's own side, pointing the way the pages go", async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let previous = await mountMixins(
        t,
        <a href="?page=1" dir={dir} mix={pagination.previous()}>
          Previous
        </a>,
        { within: withSpacing, server: true },
      )
      let next = await mountMixins(
        t,
        <a href="?page=3" dir={dir} mix={pagination.next()}>
          Next
        </a>,
        { within: withSpacing, server: true },
      )
      let start: 'left' | 'right' = dir === 'ltr' ? 'left' : 'right'
      let end: 'left' | 'right' = dir === 'ltr' ? 'right' : 'left'

      assert.equal(previous.element.childElementCount, 0, `no icon child (${dir})`)
      assert.equal(mark(previous.element)[start], '6px', dir)
      assert.equal(mark(next.element)[end], '6px', dir)
      assert.equal(mark(previous.element).rotate, dir === 'ltr' ? '90deg' : '-90deg', dir)
      assert.equal(mark(next.element).rotate, dir === 'ltr' ? '-90deg' : '90deg', dir)
      // The text starts after the arrow and the gap: 6px, 16px and 6px.
      let padding: 'paddingLeft' | 'paddingRight' = dir === 'ltr' ? 'paddingLeft' : 'paddingRight'
      assert.equal(getComputedStyle(previous.element)[padding], '28px', dir)
    }
  })

  it('keeps a turned-off boundary link out of the tab order, with no href to follow', async (t) => {
    let { element } = await mountMixins<HTMLAnchorElement>(
      t,
      <a role="link" aria-disabled="true" aria-label="Go to previous page" mix={pagination.previous()}>
        Previous
      </a>,
      { server: true },
    )

    element.focus()
    assert.notEqual(document.activeElement, element)
    assert.equal(element.hasAttribute('href'), false)
    assert.equal(element.getAttribute('aria-disabled'), 'true')
  })

  it('keeps the ellipsis text for screen readers while only the icon shows', async (t) => {
    let { element } = await mountMixins(
      t,
      <span mix={pagination.ellipsis()}>
        <svg viewBox="0 0 24 24" width="40" height="40" />
        More pages
      </span>,
    )

    assert.equal(element.hasAttribute('aria-hidden'), false)
    assert.equal(element.textContent?.trim(), 'More pages')
    assert.equal(getComputedStyle(element).fontSize, '0px')
    assert.equal(element.querySelector('svg')!.getBoundingClientRect().width, 16)
  })
})
