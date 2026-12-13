import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, slotTag, tags } from '../../test/html.ts'

import { pagination } from './pagination.tsx'

const href = (page: number) => `/invoices?status=open&page=${page}#results`

describe('pagination() on the server', () => {
  it("renders the caller's named nav with a list of links", async () => {
    let html = await renderToString(
      <nav aria-label="Pagination" mix={pagination()}>
        <ul mix={pagination.content()}>
          <li>
            <a href={href(1)} mix={pagination.link()}>
              1
            </a>
          </li>
        </ul>
      </nav>,
    )

    assert.equal(slotTag(html, 'pagination'), 'nav')
    assert.equal(attributes(html, 'slot:pagination').get('aria-label'), 'Pagination')
    assert.equal(slotTag(html, 'pagination-content'), 'ul')
    assert.equal(slotTag(html, 'pagination-link'), 'a')
  })

  it("keeps the caller's URLs and Remix's link attributes exactly, and looks current where the caller says so", async () => {
    let html = await renderToString(
      <ul mix={pagination.content()}>
        <li>
          <a href={href(1)} data-rmx-prefetch="intent" data-rmx-target="results" mix={pagination.link()}>
            1
          </a>
        </li>
        <li>
          <a href={href(2)} aria-current="page" mix={pagination.link()}>
            2
          </a>
        </li>
      </ul>,
    )
    let [first, current] = slots(html, 'pagination-link')

    // The server escapes & in attributes. The browser reads the same URL back.
    assert.equal(first.get('href'), '/invoices?status=open&amp;page=1#results')
    assert.equal(first.get('data-rmx-prefetch'), 'intent')
    assert.equal(first.get('data-rmx-target'), 'results')
    assert.ok(!first.has('aria-current'))
    assert.ok(!first.has('data-active'))
    assert.equal(first.get('data-variant'), 'ghost')
    assert.equal(current.get('aria-current'), 'page')
    assert.ok(current.has('data-active'))
    assert.equal(current.get('data-variant'), 'outline')
    assert.equal(current.get('data-size'), 'icon')
  })

  it('keeps the names and text of the previous and next links, and draws their arrows without a child', async () => {
    let html = await renderToString(
      <div>
        <a href={href(1)} aria-label="Go to previous page" mix={pagination.previous()}>
          Previous
        </a>
        <a href={href(3)} mix={pagination.next()}>
          Weiter
        </a>
      </div>,
    )
    let [previous, next] = slots(html, 'pagination-link')

    assert.equal(previous.get('aria-label'), 'Go to previous page')
    assert.ok(!next.has('aria-label'))
    assert.equal(previous.get('data-size'), 'default')
    assert.equal(next.get('data-variant'), 'ghost')
    assert.ok(html.includes('>Previous<') && html.includes('>Weiter<'))
    assert.equal(tags(html, 'svg').length, 0)
  })

  it('leaves a boundary link turned off as the caller writes it: no href, role="link" and aria-disabled', async () => {
    let html = await renderToString(
      <a role="link" aria-disabled="true" aria-label="Go to previous page" mix={pagination.previous()}>
        Previous
      </a>,
    )
    let previous = attributes(html, 'slot:pagination-link')

    assert.ok(!previous.has('href'))
    assert.equal(previous.get('role'), 'link')
    assert.equal(previous.get('aria-disabled'), 'true')
  })

  it('keeps the text that tells assistive technology that pages are left out', async () => {
    let html = await renderToString(<span mix={pagination.ellipsis()}>More pages</span>)
    let ellipsis = attributes(html, 'slot:pagination-ellipsis')

    assert.ok(!ellipsis.has('aria-hidden'))
    assert.ok(html.includes('>More pages<'))
  })

  it("keeps the caller's own slot and attributes on each part", async () => {
    let html = await renderToString(
      <nav aria-label="Invoice pages" class="pages" data-slot="invoice-pages" mix={pagination()}>
        <ul class="list" mix={pagination.content()}>
          <li class="item">
            <a href={href(1)} class="link" rel="prev" mix={pagination.link()}>
              1
            </a>
          </li>
        </ul>
      </nav>,
    )
    let link = attributes(html, 'slot:pagination-link')

    assert.equal(attributes(html, 'nav').get('data-slot'), 'invoice-pages')
    assert.ok(attributes(html, 'nav').get('class')?.split(' ').includes('pages'))
    assert.ok(attributes(html, 'slot:pagination-content').get('class')?.split(' ').includes('list'))
    assert.ok(link.get('class')?.split(' ').includes('link'))
    assert.equal(link.get('rel'), 'prev')
  })
})
