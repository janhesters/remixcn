import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slotTag, tags, text } from '../../test/html.ts'
import { empty } from './empty-mixins.ts'

describe('empty()', () => {
  it("renders every role with shadcn's data-slot, on the elements the caller picks, in order", async () => {
    let html = await renderToString(
      <section aria-labelledby="invoices-empty" mix={empty()}>
        <header mix={empty.header()}>
          <div mix={empty.media({ variant: 'icon' })}>
            <svg aria-hidden="true" />
          </div>
          <h3 id="invoices-empty" mix={empty.title()}>
            No invoices yet
          </h3>
          <p mix={empty.description()}>Create your first invoice to get paid.</p>
        </header>
        <div mix={empty.content()}>
          <a href="#new">New invoice</a>
        </div>
      </section>,
    )

    assert.deepEqual(
      tags(html)
        .map((tag) => tag.attributes.get('data-slot'))
        .filter(Boolean),
      ['empty', 'empty-header', 'empty-icon', 'empty-title', 'empty-description', 'empty-content'],
    )
    assert.equal(slotTag(html, 'empty'), 'section')
    assert.equal(slotTag(html, 'empty-title'), 'h3')
    assert.equal(slotTag(html, 'empty-description'), 'p')
    assert.equal(attributes(html, 'section').get('aria-labelledby'), 'invoices-empty')
    assert.equal(attributes(html, 'slot:empty-icon').get('data-variant'), 'icon')
    assert.equal(text(html), 'No invoices yetCreate your first invoice to get paid.New invoice')
  })

  it('renders the default media variant', async () => {
    let media = attributes(await renderToString(<div mix={empty.media()} />), 'div')

    assert.equal(media.get('data-slot'), 'empty-icon')
    assert.equal(media.get('data-variant'), 'default')
  })

  it('keeps the attributes the caller writes on each part', async () => {
    let html = await renderToString(
      <div id="results" aria-live="polite" mix={empty()}>
        <h2 id="results-title" mix={empty.title()}>
          No results
        </h2>
      </div>,
    )

    assert.equal(attributes(html, 'slot:empty').get('aria-live'), 'polite')
    assert.equal(attributes(html, 'slot:empty-title').get('id'), 'results-title')
  })
})
