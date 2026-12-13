import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, text } from '../../test/html.ts'
import { badge, badgeVariantNames } from './badge.tsx'

describe('badge()', () => {
  it('gives the span you render the default variant', async () => {
    let html = await renderToString(<span mix={badge()}>Paid</span>)
    let span = attributes(html, 'span')

    assert.equal(span.get('data-slot'), 'badge')
    assert.equal(span.get('data-variant'), 'default')
    assert.ok(span.get('class'))
    assert.equal(text(html), 'Paid')
  })

  it('renders each variant', async () => {
    for (let variant of badgeVariantNames) {
      let span = attributes(await renderToString(<span mix={badge({ variant })}>Draft</span>), 'span')

      assert.equal(span.get('data-variant'), variant)
    }
  })

  it('gives a native link the badge look, so it keeps its link role and navigation', async () => {
    let link = attributes(
      await renderToString(
        <a href="/invoices?status=overdue" mix={badge({ variant: 'destructive' })}>
          3 overdue
        </a>,
      ),
      'a',
    )

    assert.equal(link.get('href'), '/invoices?status=overdue')
    assert.equal(link.get('data-slot'), 'badge')
    assert.equal(link.get('data-variant'), 'destructive')
    assert.ok(link.get('class'))
  })

  it("keeps the caller's own attributes, data-slot and classes", async () => {
    let span = attributes(
      await renderToString(
        <span
          aria-invalid="true"
          title="Missing tax ID"
          data-slot="invoice-status"
          mix={[badge({ variant: 'outline' }), css({ color: 'red' })]}
        >
          Blocked
        </span>,
      ),
      'span',
    )

    assert.equal(span.get('aria-invalid'), 'true')
    assert.equal(span.get('title'), 'Missing tax ID')
    assert.equal(span.get('data-slot'), 'invoice-status')
    assert.equal(span.get('data-variant'), 'outline')
    assert.equal(span.get('class')?.split(' ').length, 2)
  })
})
