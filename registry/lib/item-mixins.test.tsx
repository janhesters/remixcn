import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { item, itemSizes, itemVariantNames } from './item-mixins.ts'

describe('item()', () => {
  it('gives every part its data-slot, in order, on the elements the caller renders', async () => {
    let html = await renderToString(
      <div mix={item()}>
        <div mix={item.header()}>Header</div>
        <div mix={item.media({ variant: 'icon' })}>
          <svg aria-hidden="true" />
        </div>
        <div mix={item.content()}>
          <h3 mix={item.title()}>Acme Labs</h3>
          <p mix={item.description()}>3 open invoices</p>
        </div>
        <div mix={item.actions()}>
          <button type="button">Remind</button>
        </div>
        <div mix={item.footer()}>Footer</div>
      </div>,
    )

    assert.deepEqual(
      tags(html)
        .map((tag) => tag.attributes.get('data-slot'))
        .filter(Boolean),
      [
        'item',
        'item-header',
        'item-media',
        'item-content',
        'item-title',
        'item-description',
        'item-actions',
        'item-footer',
      ],
    )
    assert.equal(tags(html, 'h3')[0].attributes.get('data-slot'), 'item-title')
    assert.equal(tags(html, 'p')[0].attributes.get('data-slot'), 'item-description')
    assert.equal(text(html), 'HeaderAcme Labs3 open invoicesRemindFooter')
  })

  it('renders each variant and size, and adds no role of its own', async () => {
    for (let variant of itemVariantNames) {
      for (let size of itemSizes) {
        let row = attributes(await renderToString(<div mix={item({ variant, size })} />), 'div')

        assert.equal(row.get('data-variant'), variant)
        assert.equal(row.get('data-size'), size)
        assert.equal(row.has('role'), false)
      }
    }
  })

  it('keeps the list roles the caller writes, and hides the line between list items', async () => {
    let html = await renderToString(
      <div role="list" aria-label="Customers" mix={item.group()}>
        <div role="listitem" mix={item()}>
          Acme Labs
        </div>
        <div mix={item.separator()} />
        <div role="listitem" mix={item()}>
          Globex
        </div>
      </div>,
    )
    let [group, first, line, second] = tags(html, 'div')

    assert.equal(group.attributes.get('role'), 'list')
    assert.equal(group.attributes.get('data-slot'), 'item-group')
    assert.equal(first.attributes.get('role'), 'listitem')
    assert.equal(second.attributes.get('role'), 'listitem')
    // A list holds only list items, so the line between them stays out of the accessibility tree.
    assert.equal(line.attributes.get('aria-hidden'), 'true')
    assert.equal(line.attributes.has('role'), false)
    assert.equal(line.attributes.get('data-slot'), 'item-separator')
    assert.equal(line.attributes.get('data-orientation'), 'horizontal')
  })

  it('announces a separator outside a list when the caller asks for it', async () => {
    let line = attributes(await renderToString(<hr mix={item.separator({ decorative: false })} />), 'hr')

    assert.equal(line.has('aria-hidden'), false)
    assert.equal(line.get('data-slot'), 'item-separator')
  })

  it('gives a native link the item look, so the whole row is one link', async () => {
    let link = attributes(
      await renderToString(
        <a href="/customers/acme" mix={item({ variant: 'outline', size: 'sm' })}>
          Acme Labs
        </a>,
      ),
      'a',
    )

    assert.equal(link.get('href'), '/customers/acme')
    assert.equal(link.get('data-slot'), 'item')
    assert.equal(link.get('data-variant'), 'outline')
    assert.equal(link.get('data-size'), 'sm')
  })

  it('renders the media variants', async () => {
    for (let variant of ['default', 'icon', 'image'] as const) {
      let media = attributes(await renderToString(<div mix={item.media({ variant })} />), 'div')

      assert.equal(media.get('data-variant'), variant)
      assert.equal(media.get('data-slot'), 'item-media')
    }
  })
})
