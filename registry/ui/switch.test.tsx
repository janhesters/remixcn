import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { switchControl } from './switch.tsx'

function inputTag(html: string) {
  return /<input[^>]*>/.exec(html)?.[0] ?? ''
}

const flag = (name: string) => new RegExp(`\\s${name}[\\s/>]`)

describe('switchControl() on the server', () => {
  it("keeps the caller's native checkbox with its form attributes, and gives it the switch role", async () => {
    let input = inputTag(
      await renderToString(
        <input
          type="checkbox"
          id="airplane"
          name="airplane"
          value="on"
          required
          defaultChecked
          mix={switchControl()}
        />,
      ),
    )

    for (let attribute of [
      'type="checkbox"',
      'role="switch"',
      'id="airplane"',
      'name="airplane"',
      'value="on"',
      'required',
      'data-slot="switch"',
    ]) {
      assert.ok(input.includes(attribute), `${attribute} in ${input}`)
    }
    assert.match(input, flag('checked'))
    assert.ok(!input.includes('aria-checked'), input)
  })

  it('renders one input and nothing beside it: the thumb is its own drawing', async () => {
    let html = await renderToString(
      <label>
        <input type="checkbox" role="switch" mix={switchControl()} /> Reminders
      </label>,
    )

    assert.equal([...html.matchAll(/<input/g)].length, 1, html)
    assert.ok(!html.includes('<span'), html)
  })

  it('names its size, and defaults to the default size', async () => {
    let small = inputTag(await renderToString(<input type="checkbox" mix={switchControl({ size: 'sm' })} />))
    let regular = inputTag(await renderToString(<input type="checkbox" mix={switchControl()} />))

    assert.ok(small.includes('data-size="sm"'), small)
    assert.ok(regular.includes('data-size="default"'), regular)
    assert.notEqual(/class="([^"]*)"/.exec(small)?.[1], /class="([^"]*)"/.exec(regular)?.[1])
  })

  it("lets the caller's mixins stand beside its look", async () => {
    let input = inputTag(
      await renderToString(
        <input type="checkbox" role="switch" mix={[switchControl(), css({ accentColor: 'teal' })]} />,
      ),
    )

    assert.ok(input.includes('role="switch"'), input)
    assert.equal(/class="([^"]*)"/.exec(input)?.[1].split(' ').length, 2, input)
  })

  it('renders a read-only switch disabled, so nothing changes it before the browser runs it, and marks it read-only', async () => {
    let input = inputTag(
      await renderToString(
        <input type="checkbox" role="switch" id="autopay" defaultChecked mix={switchControl({ readOnly: true })} />,
      ),
    )

    for (let attribute of ['id="autopay"', 'aria-readonly="true"', 'data-readonly=""']) {
      assert.ok(input.includes(attribute), `${attribute} in ${input}`)
    }
    assert.match(input, flag('disabled'))
    assert.match(input, flag('checked'))
  })

  it('renders a switch that is both disabled and read-only as disabled only', async () => {
    let input = inputTag(
      await renderToString(<input type="checkbox" role="switch" disabled mix={switchControl({ readOnly: true })} />),
    )

    assert.match(input, flag('disabled'))
    assert.ok(!input.includes('readonly'), input)
  })

  it('renders no unchecked value into the HTML, since the state when the form submits decides', async () => {
    let html = await renderToString(
      <input type="checkbox" role="switch" name="paid" mix={switchControl({ uncheckedValue: 'no' })} />,
    )

    assert.equal([...html.matchAll(/<input/g)].length, 1, html)
    assert.ok(!/unchecked|value="no"/i.test(html), html)
  })
})
