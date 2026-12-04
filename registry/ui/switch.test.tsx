import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { Switch } from './switch.tsx'

function inputTag(html: string) {
  return /<input[^>]*>/.exec(html)?.[0] ?? ''
}

describe('Switch on the server', () => {
  it('renders a native checkbox with the switch role and the form attributes it gets', async () => {
    let input = inputTag(
      await renderToString(<Switch id="airplane" name="airplane" value="on" required defaultChecked />),
    )

    for (let attribute of [
      'type="checkbox"',
      'role="switch"',
      'id="airplane"',
      'name="airplane"',
      'value="on"',
      'required',
    ]) {
      assert.ok(input.includes(attribute), `${attribute} in ${input}`)
    }
    assert.ok(/\schecked[\s/>]/.test(input), input)
    assert.ok(!input.includes('aria-checked'), input)
  })

  it('names its size on the root and the input, and defaults to the default size', async () => {
    let small = await renderToString(<Switch size="sm" />)
    let regular = await renderToString(<Switch />)

    assert.ok(small.includes('data-slot="switch-root" data-size="sm"'), small)
    assert.ok(inputTag(small).includes('data-size="sm"'), small)
    assert.ok(regular.includes('data-size="default"'), regular)
  })

  it('draws the thumb as a decorative element', async () => {
    let html = await renderToString(<Switch />)

    assert.match(html, /<span data-slot="switch-thumb"[^>]*aria-hidden="true"/)
  })

  it("puts the caller's mixins on the input and keeps the role", async () => {
    // @ts-expect-error The role isn't a prop: the control is always a switch.
    let input = inputTag(await renderToString(<Switch role="checkbox" mix={css({ accentColor: 'teal' })} />))

    assert.ok(input.includes('role="switch"'), input)
    assert.equal(/class="([^"]*)"/.exec(input)?.[1].split(' ').length, 2, input)
  })

  it('serves a read-only switch as a focusable stand-in with its id and state, and its value in a hidden input', async () => {
    let html = await renderToString(
      <Switch id="autopay" name="autopay" defaultValue="scheduled" form="billing" readOnly defaultChecked />,
    )
    let standIn = /<button[^>]*>/.exec(html)?.[0] ?? ''

    for (let attribute of [
      'type="button"',
      'role="switch"',
      'id="autopay"',
      'aria-checked="true"',
      'aria-readonly="true"',
    ]) {
      assert.ok(standIn.includes(attribute), `${attribute} in ${standIn}`)
    }
    assert.ok(!/\sdisabled[\s/>]/.test(standIn), standIn)
    let hidden = inputTag(html)
    for (let attribute of ['type="hidden"', 'name="autopay"', 'value="scheduled"', 'form="billing"']) {
      assert.ok(hidden.includes(attribute), `${attribute} in ${hidden}`)
    }
    let off = await renderToString(<Switch name="autopay" readOnly />)
    assert.match(off, /<button[^>]*aria-checked="false"/)
    assert.ok(!off.includes('type="hidden"'), off)
  })

  it('renders a switch that is both disabled and read-only as disabled only', async () => {
    let html = await renderToString(<Switch name="autopay" readOnly disabled defaultChecked />)

    assert.ok(/\sdisabled[\s/>]/.test(inputTag(html)), html)
    assert.ok(!inputTag(html).includes('readonly'), html)
    assert.ok(!html.includes('type="hidden"'), html)
  })

  it('serves an unchecked read-only switch with its unchecked value in the hidden input, an empty one too', async () => {
    let hiddenOf = async (node: RemixNode) => /<input type="hidden"[^>]*>/.exec(await renderToString(node))?.[0]

    let off = await hiddenOf(<Switch name="paid" value="yes" form="invoice" uncheckedValue="no" readOnly />)
    for (let attribute of ['name="paid"', 'value="no"', 'form="invoice"']) {
      assert.ok(off?.includes(attribute), `${attribute} in ${off}`)
    }
    assert.ok((await hiddenOf(<Switch name="paid" uncheckedValue="" readOnly checked={false} />))?.includes('value=""'))
    assert.ok(
      (await hiddenOf(<Switch name="paid" value="yes" uncheckedValue="no" readOnly defaultChecked />))?.includes(
        'value="yes"',
      ),
    )
    assert.equal(await hiddenOf(<Switch uncheckedValue="no" readOnly />), undefined)
    assert.equal(await hiddenOf(<Switch name="paid" uncheckedValue="no" readOnly disabled />), undefined)
  })

  it('renders no unchecked value into the HTML of a switch that can change, since its state decides once it runs', async () => {
    let html = await renderToString(<Switch name="paid" uncheckedValue="no" />)

    assert.ok(!html.includes('type="hidden"'), html)
    assert.ok(!/unchecked/i.test(inputTag(html)), html)
  })

  it('keeps a required, unchecked read-only switch with an unchecked value from submitting, through an unnamed required field that takes no text', async () => {
    let html = await renderToString(
      <Switch name="terms" value="accepted" uncheckedValue="declined" form="signup" required readOnly />,
    )
    let required = /<input type="text"[^>]*>/.exec(html)?.[0] ?? ''

    for (let attribute of ['required', 'maxlength="0"', 'tabindex="-1"', 'aria-hidden="true"', 'form="signup"']) {
      assert.ok(required.includes(attribute), `${attribute} in ${required}`)
    }
    assert.ok(!required.includes('name='), required)
    for (let node of [
      <Switch name="terms" uncheckedValue="declined" required readOnly defaultChecked />,
      <Switch name="terms" required readOnly />,
      <Switch name="terms" uncheckedValue="declined" readOnly />,
    ]) {
      let other = await renderToString(node)
      assert.ok(!other.includes('type="text"'), other)
    }
  })
})
