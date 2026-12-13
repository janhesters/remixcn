import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, text } from '../../test/html.ts'
import { textarea } from './textarea.tsx'

describe('textarea()', () => {
  it('renders a native textarea', async () => {
    let host = attributes(await renderToString(<textarea name="note" rows={4} mix={textarea()} />), 'textarea')

    assert.equal(host.get('data-slot'), 'textarea')
    assert.equal(host.get('name'), 'note')
    assert.equal(host.get('rows'), '4')
  })

  it('writes the starting text as escaped content, so a form reset returns to it', async () => {
    let html = await renderToString(
      <textarea name="note" defaultValue={'Pay by Friday.\n<script>alert(1)</script>'} mix={textarea()} />,
    )

    assert.ok(html.includes('&lt;script&gt;'), html)
    assert.equal(text(html), 'Pay by Friday.\n<script>alert(1)</script>')
  })

  it('keeps the native constraints, autofill hints and form owner', async () => {
    let host = attributes(
      await renderToString(
        <textarea
          name="address"
          form="invoice-form"
          required
          readOnly
          autocomplete="street-address"
          placeholder="Street and number"
          minLength={5}
          maxLength={200}
          mix={textarea()}
        />,
      ),
      'textarea',
    )

    assert.equal(host.get('form'), 'invoice-form')
    assert.ok(host.has('required'))
    assert.ok(host.has('readonly'))
    assert.equal(host.get('autocomplete'), 'street-address')
    assert.equal(host.get('placeholder'), 'Street and number')
    assert.equal(host.get('minlength'), '5')
    assert.equal(host.get('maxlength'), '200')
  })

  it('writes boolean ARIA states as "true" or "false"', async () => {
    let host = attributes(
      await renderToString(<textarea aria-invalid={true} aria-required={false} mix={textarea()} />),
      'textarea',
    )

    assert.equal(host.get('aria-invalid'), 'true')
    assert.equal(host.get('aria-required'), 'false')
  })

  it('passes ids, descriptions, data attributes and classes to the textarea', async () => {
    let host = attributes(
      await renderToString(
        <textarea id="note" aria-describedby="note-hint" data-test="note" class="tall" disabled mix={textarea()} />,
      ),
      'textarea',
    )

    assert.equal(host.get('id'), 'note')
    assert.equal(host.get('aria-describedby'), 'note-hint')
    assert.equal(host.get('data-test'), 'note')
    assert.ok(host.get('class')?.split(' ').includes('tall'))
    assert.ok(host.has('disabled'))
  })
})
