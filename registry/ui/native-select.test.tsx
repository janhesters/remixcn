import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { nativeSelect } from './native-select.tsx'

function selected(html: string) {
  return tags(html, 'option')
    .filter((option) => option.attributes.has('selected'))
    .map((option) => option.attributes.get('value'))
}

describe('nativeSelect()', () => {
  it('renders the native select alone, with its slot and the default size', async () => {
    let html = await renderToString(
      <select name="currency" mix={nativeSelect()}>
        <option value="chf">CHF</option>
      </select>,
    )
    let host = attributes(html, 'select')

    assert.deepEqual(
      tags(html).map((tag) => tag.name),
      ['select', 'option'],
      'no wrapper and no icon element',
    )
    assert.equal(host.get('data-slot'), 'native-select')
    assert.equal(host.get('data-size'), 'default')
    assert.equal(host.get('name'), 'currency')
    assert.equal(host.has('size'), false)
    assert.equal(text(html), 'CHF')
  })

  it('marks the small size, and keeps the native size attribute and a data-slot of your own', async () => {
    let small = attributes(await renderToString(<select mix={nativeSelect({ size: 'sm' })} />), 'select')
    let list = attributes(
      await renderToString(<select size={4} data-slot="report-filter" mix={nativeSelect()} />),
      'select',
    )

    assert.equal(small.get('data-size'), 'sm')
    assert.equal(list.get('size'), '4')
    assert.equal(list.get('data-slot'), 'report-filter')
  })

  it('selects the starting options nativeSelect.option() marks, a value and a multiple start in the server HTML, inside groups too', async () => {
    let starting = await renderToString(
      <select name="country" mix={nativeSelect()}>
        <option value="" mix={nativeSelect.option()}>
          Select a country
        </option>
        <option value="ch" mix={nativeSelect.option({ selected: false })}>
          Switzerland
        </option>
        <option value="de" mix={nativeSelect.option({ selected: true })}>
          Germany
        </option>
      </select>,
    )
    let controlled = await renderToString(
      <select name="region" value="fr" mix={nativeSelect()}>
        <optgroup label="North America">
          <option value="us">United States</option>
        </optgroup>
        <optgroup label="Europe">
          <option value="fr">France</option>
        </optgroup>
      </select>,
    )
    let multiple = await renderToString(
      <select name="tags" multiple mix={nativeSelect()}>
        <option mix={nativeSelect.option({ selected: true })}>Urgent</option>
        <option mix={nativeSelect.option({ selected: false })}>Draft</option>
        <option mix={nativeSelect.option({ selected: true })}>Paid</option>
      </select>,
    )

    assert.deepEqual(selected(starting), ['de'])
    assert.deepEqual(selected(controlled), ['fr'])
    assert.deepEqual(
      tags(multiple, 'option').map((option) => option.attributes.has('selected')),
      [true, false, true],
    )
  })

  it('keeps the native attributes and writes boolean ARIA states as strings', async () => {
    let host = attributes(
      await renderToString(
        <select
          id="currency"
          name="currency"
          form="invoice-form"
          required
          disabled
          autocomplete="transaction-currency"
          aria-invalid={true}
          aria-required={false}
          aria-describedby="currency-hint"
          class="wide"
          mix={nativeSelect()}
        />,
      ),
      'select',
    )

    assert.equal(host.get('id'), 'currency')
    assert.equal(host.get('form'), 'invoice-form')
    assert.ok(host.has('required'))
    assert.ok(host.has('disabled'))
    assert.equal(host.get('autocomplete'), 'transaction-currency')
    assert.equal(host.get('aria-invalid'), 'true')
    assert.equal(host.get('aria-required'), 'false')
    assert.equal(host.get('aria-describedby'), 'currency-hint')
    assert.ok(host.get('class')?.split(' ').includes('wide'))
  })
})
