import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, text } from '../../test/html.ts'
import { label } from './label.tsx'

describe('label()', () => {
  it('renders a native label that names the control its for attribute points at', async () => {
    let html = await renderToString(
      <label for="invoice-number" mix={label()}>
        Invoice number
      </label>,
    )
    let host = attributes(html, 'label')

    assert.equal(host.get('for'), 'invoice-number')
    assert.equal(host.get('data-slot'), 'label')
    assert.equal(text(html), 'Invoice number')
  })

  it('takes htmlFor, as shadcn does', async () => {
    let host = attributes(
      await renderToString(
        <label htmlFor="due-date" mix={label()}>
          Due date
        </label>,
      ),
      'label',
    )

    assert.equal(host.get('for'), 'due-date')
  })

  it('wraps its own control, which it then names without an id', async () => {
    let html = await renderToString(
      <label mix={label()}>
        <input type="checkbox" name="remind" />
        Remind the customer
      </label>,
    )

    assert.ok(html.includes('<input type="checkbox" name="remind"'), html)
    assert.equal(text(html), 'Remind the customer')
  })

  it('passes ids, data attributes and classes to the label', async () => {
    let host = attributes(
      await renderToString(
        <label id="terms-label" data-test="terms" class="terms" mix={label()}>
          Terms
        </label>,
      ),
      'label',
    )

    assert.equal(host.get('id'), 'terms-label')
    assert.equal(host.get('data-test'), 'terms')
    assert.ok(host.get('class')?.split(' ').includes('terms'))
  })
})
