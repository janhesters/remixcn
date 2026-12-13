import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { breadcrumb } from './breadcrumb.tsx'

function Trail() {
  return () => (
    <nav aria-label="Breadcrumb">
      <ol mix={breadcrumb()}>
        <li>
          <a href="/" mix={breadcrumb.link()}>
            Home
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <a href="/invoices" mix={breadcrumb.link()}>
            Invoices
          </a>
        </li>
        <li mix={breadcrumb.separator()} />
        <li>
          <span aria-current="page" mix={breadcrumb.page()}>
            INV-0042
          </span>
        </li>
      </ol>
    </nav>
  )
}

describe('breadcrumb() on the server', () => {
  it("renders the caller's named landmark and ordered list, with the list's slot", async () => {
    let html = await renderToString(<Trail />)

    assert.equal(attributes(html, 'nav').get('aria-label'), 'Breadcrumb')
    assert.equal(attributes(html, 'ol').get('data-slot'), 'breadcrumb-list')
    assert.deepEqual(
      tags(html, 'li').map((tag) => tag.attributes.get('data-slot')),
      [undefined, 'breadcrumb-separator', undefined, 'breadcrumb-separator', undefined],
    )
  })

  it('keeps native links with their href, and the current page the caller marks', async () => {
    let html = await renderToString(<Trail />)

    assert.deepEqual(
      tags(html, 'a').map((tag) => [tag.attributes.get('href'), tag.attributes.get('data-slot')]),
      [
        ['/', 'breadcrumb-link'],
        ['/invoices', 'breadcrumb-link'],
      ],
    )
    let page = attributes(html, 'slot:breadcrumb-page')
    assert.equal(page.get('aria-current'), 'page')
    assert.equal(page.get('role'), 'link')
    assert.equal(page.get('aria-disabled'), 'true')
    assert.equal(text(html), 'HomeInvoicesINV-0042')
  })

  it('hides separators from assistive technology, empty for the drawn chevron or with your own content', async () => {
    let html = await renderToString(
      <ol mix={breadcrumb()}>
        <li mix={breadcrumb.separator()} />
        <li mix={breadcrumb.separator()}>/</li>
      </ol>,
    )
    let [chevron, slash] = tags(html, 'li')

    for (let separator of [chevron, slash]) {
      assert.equal(separator.attributes.get('role'), 'presentation')
      assert.equal(separator.attributes.get('aria-hidden'), 'true')
    }
    assert.ok(html.includes('aria-hidden="true"></li>'), 'the chevron needs no child')
    assert.equal(tags(html, 'svg').length, 0)
    assert.equal(text(html), '/')
  })

  it('hides the ellipsis around your icon, which the control around it names', async () => {
    let html = await renderToString(
      <button type="button" aria-label="Show 2 hidden levels">
        <span mix={breadcrumb.ellipsis()}>…</span>
      </button>,
    )
    let ellipsis = attributes(html, 'span')

    assert.equal(ellipsis.get('data-slot'), 'breadcrumb-ellipsis')
    assert.equal(ellipsis.get('aria-hidden'), 'true')
    assert.equal(attributes(html, 'button').get('aria-label'), 'Show 2 hidden levels')
  })

  it("gives any element the link look, and keeps the caller's own slot and attributes", async () => {
    let html = await renderToString(
      <div>
        <button type="button" mix={breadcrumb.link()}>
          Projects
        </button>
        <span aria-current="location" data-slot="crumb" role="none" mix={breadcrumb.page()}>
          Here
        </span>
      </div>,
    )
    let button = attributes(html, 'button')
    let page = attributes(html, 'span')

    assert.equal(button.get('data-slot'), 'breadcrumb-link')
    assert.equal(button.get('type'), 'button')
    assert.ok(button.get('class'))
    assert.equal(page.get('data-slot'), 'crumb')
    assert.equal(page.get('role'), 'none')
    assert.equal(page.get('aria-current'), 'location')
  })
})
