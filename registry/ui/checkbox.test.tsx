import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { checkbox } from './checkbox.tsx'

function inputTag(html: string) {
  return /<input[^>]*>/.exec(html)?.[0] ?? ''
}

const flag = (name: string) => new RegExp(`\\s${name}[\\s/>]`)

describe('checkbox() on the server', () => {
  it("keeps the caller's native checkbox with its form attributes, and adds its slot and look", async () => {
    let input = inputTag(
      await renderToString(
        <input
          type="checkbox"
          id="terms"
          name="terms"
          value="accepted"
          form="signup"
          required
          aria-describedby="terms-help"
          mix={checkbox()}
        />,
      ),
    )

    for (let attribute of [
      'type="checkbox"',
      'id="terms"',
      'name="terms"',
      'value="accepted"',
      'form="signup"',
      'required',
      'aria-describedby="terms-help"',
      'data-slot="checkbox"',
    ]) {
      assert.ok(input.includes(attribute), `${attribute} in ${input}`)
    }
    assert.match(input, /class="[^"]+"/)
  })

  it('renders one input and nothing beside it: the check and minus are its own drawing', async () => {
    let html = await renderToString(
      <label>
        <input type="checkbox" mix={checkbox({ indeterminate: true })} /> All
      </label>,
    )

    assert.equal([...html.matchAll(/<input/g)].length, 1, html)
    assert.ok(!html.includes('<svg'), html)
    assert.ok(!html.includes('<span'), html)
  })

  it('renders checked and default checked boxes as checked HTML', async () => {
    let checkedOf = async (node: RemixNode) => flag('checked').test(inputTag(await renderToString(node)))

    assert.equal(await checkedOf(<input type="checkbox" defaultChecked mix={checkbox()} />), true)
    assert.equal(await checkedOf(<input type="checkbox" checked mix={checkbox()} />), true)
    assert.equal(await checkedOf(<input type="checkbox" mix={checkbox()} />), false)
  })

  it('renders the checked value for a mixed box, since HTML has no mixed attribute', async () => {
    let input = inputTag(
      await renderToString(<input type="checkbox" name="all" checked mix={checkbox({ indeterminate: true })} />),
    )

    assert.match(input, flag('checked'))
    assert.ok(!input.includes('indeterminate'), input)
    assert.ok(!input.includes('aria-checked'), input)
  })

  it("lets the caller's own slot and mixins stand", async () => {
    let html = await renderToString(
      <input type="checkbox" data-slot="select-all" mix={[checkbox(), css({ accentColor: 'rebeccapurple' })]} />,
    )
    let input = inputTag(html)

    assert.ok(input.includes('data-slot="select-all"'), input)
    assert.equal(/class="([^"]*)"/.exec(input)?.[1].split(' ').length, 2, input)
    assert.ok(html.includes('accent-color: rebeccapurple'), html)
  })

  it('renders a read-only box disabled, so nothing changes it before the browser runs it, and marks it read-only', async () => {
    let input = inputTag(
      await renderToString(<input type="checkbox" id="paid" defaultChecked mix={checkbox({ readOnly: true })} />),
    )

    for (let attribute of ['id="paid"', 'aria-readonly="true"', 'data-readonly=""']) {
      assert.ok(input.includes(attribute), `${attribute} in ${input}`)
    }
    assert.match(input, flag('disabled'))
    assert.match(input, flag('checked'))
  })

  it('renders a box that is both disabled and read-only as disabled only', async () => {
    let input = inputTag(await renderToString(<input type="checkbox" disabled mix={checkbox({ readOnly: true })} />))

    assert.match(input, flag('disabled'))
    assert.ok(!input.includes('readonly'), input)
  })

  it('renders no unchecked value into the HTML, since the state when the form submits decides', async () => {
    let html = await renderToString(
      <input type="checkbox" name="paid" mix={checkbox({ uncheckedValue: 'no', readOnly: true })} />,
    )

    assert.equal([...html.matchAll(/<input/g)].length, 1, html)
    assert.ok(!/unchecked|value="no"/i.test(html), html)
  })
})
