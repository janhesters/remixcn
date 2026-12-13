import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { input } from './input.tsx'

describe('input()', () => {
  it('renders a native input, a text box when it has no type', async () => {
    let host = attributes(await renderToString(<input name="customer" mix={input()} />), 'input')

    assert.equal(host.get('data-slot'), 'input')
    assert.equal(host.get('name'), 'customer')
    assert.equal(host.has('type'), false)
  })

  it("keeps the caller's own data-slot, as a part built on input() names itself", async () => {
    let host = attributes(await renderToString(<input data-slot="search-field" mix={input()} />), 'input')

    assert.equal(host.get('data-slot'), 'search-field')
  })

  it('writes the starting value, so a form reset returns to it', async () => {
    let host = attributes(
      await renderToString(<input name="amount" type="number" defaultValue={120} mix={input()} />),
      'input',
    )

    assert.equal(host.get('value'), '120')
  })

  it('keeps the native constraints, autofill hints, suggestions and form owner', async () => {
    let host = attributes(
      await renderToString(
        <input
          type="email"
          name="email"
          form="invoice-form"
          required
          readOnly
          autocomplete="email"
          inputMode="email"
          placeholder="name@example.com"
          pattern=".+@.+"
          minLength={3}
          maxLength={80}
          list="email-suggestions"
          mix={input()}
        />,
      ),
      'input',
    )

    assert.equal(host.get('form'), 'invoice-form')
    assert.ok(host.has('required'))
    assert.ok(host.has('readonly'))
    assert.equal(host.get('autocomplete'), 'email')
    assert.equal(host.get('inputmode'), 'email')
    assert.equal(host.get('placeholder'), 'name@example.com')
    assert.equal(host.get('pattern'), '.+@.+')
    assert.equal(host.get('minlength'), '3')
    assert.equal(host.get('maxlength'), '80')
    assert.equal(host.get('list'), 'email-suggestions')
  })

  it('writes boolean ARIA states as "true" or "false", so an invalid input reads as invalid before any script runs', async () => {
    let invalid = attributes(
      await renderToString(<input aria-invalid={true} aria-required={false} mix={input()} />),
      'input',
    )
    let valid = attributes(await renderToString(<input aria-invalid="false" mix={input()} />), 'input')

    assert.equal(invalid.get('aria-invalid'), 'true')
    assert.equal(invalid.get('aria-required'), 'false')
    assert.equal(valid.get('aria-invalid'), 'false')
  })

  it('passes ids, descriptions, data attributes and classes to the input', async () => {
    let host = attributes(
      await renderToString(
        <input
          id="email"
          aria-describedby="email-hint email-error"
          data-test="email"
          class="wide"
          disabled
          mix={input()}
        />,
      ),
      'input',
    )

    assert.equal(host.get('id'), 'email')
    assert.equal(host.get('aria-describedby'), 'email-hint email-error')
    assert.equal(host.get('data-test'), 'email')
    assert.ok(host.get('class')?.split(' ').includes('wide'))
    assert.ok(host.has('disabled'))
  })
})
