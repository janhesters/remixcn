import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { Checkbox } from './checkbox.tsx'

function inputTag(html: string) {
  return /<input[^>]*>/.exec(html)?.[0] ?? ''
}

describe('Checkbox on the server', () => {
  it('renders a native checkbox with the form attributes it gets', async () => {
    let html = await renderToString(
      <Checkbox id="terms" name="terms" value="accepted" form="signup" required aria-describedby="terms-help" />,
    )
    let input = inputTag(html)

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
  })

  it('keeps the type a checkbox', async () => {
    // @ts-expect-error The type isn't a prop: the control is always a checkbox.
    let html = await renderToString(<Checkbox type="radio" />)

    assert.ok(inputTag(html).includes('type="checkbox"'), html)
  })

  it('renders checked and default checked boxes as checked HTML', async () => {
    assert.ok(/\schecked[\s/>]/.test(inputTag(await renderToString(<Checkbox defaultChecked />))))
    assert.ok(/\schecked[\s/>]/.test(inputTag(await renderToString(<Checkbox checked />))))
    assert.ok(!/\schecked[\s/>]/.test(inputTag(await renderToString(<Checkbox />))))
  })

  it('renders the checked value for a mixed box, since HTML has no mixed attribute', async () => {
    let html = await renderToString(<Checkbox indeterminate checked name="all" />)
    let input = inputTag(html)

    assert.ok(/\schecked[\s/>]/.test(input), input)
    assert.ok(!input.includes('indeterminate'), input)
    assert.ok(!input.includes('aria-checked'), input)
  })

  it('draws its indicators as decorative icons beside the input', async () => {
    let html = await renderToString(<Checkbox />)

    assert.ok(html.includes('data-slot="checkbox-indicator"'), html)
    assert.ok(html.includes('data-slot="checkbox-mixed-indicator"'), html)
    assert.equal([...html.matchAll(/<svg[^>]*aria-hidden="true"/g)].length, 2, html)
  })

  it("puts the caller's mixins on the input", async () => {
    let html = await renderToString(<Checkbox mix={css({ accentColor: 'rebeccapurple' })} />)
    let classes = /class="([^"]*)"/.exec(inputTag(html))?.[1].split(' ') ?? []

    assert.equal(classes.length, 2, inputTag(html))
    assert.ok(html.includes('accent-color: rebeccapurple'), html)
  })

  it('renders disabled boxes disabled', async () => {
    assert.ok(/\sdisabled[\s/>]/.test(inputTag(await renderToString(<Checkbox disabled />))))
  })

  it('serves a read-only box as a focusable stand-in with its id and state, and its value in a hidden input', async () => {
    let html = await renderToString(
      <Checkbox
        id="paid"
        name="paid"
        value="yes"
        form="invoice"
        aria-describedby="paid-help"
        readOnly
        defaultChecked
      />,
    )
    let standIn = /<button[^>]*>/.exec(html)?.[0] ?? ''

    for (let attribute of [
      'type="button"',
      'role="checkbox"',
      'id="paid"',
      'aria-describedby="paid-help"',
      'aria-checked="true"',
      'aria-readonly="true"',
      'data-readonly',
    ]) {
      assert.ok(standIn.includes(attribute), `${attribute} in ${standIn}`)
    }
    assert.ok(!/\s(disabled|tabindex|name)=?/.test(standIn), standIn)
    assert.ok(!html.includes('type="checkbox"'), html)
    let hidden = inputTag(html)
    for (let attribute of ['type="hidden"', 'name="paid"', 'value="yes"', 'form="invoice"']) {
      assert.ok(hidden.includes(attribute), `${attribute} in ${hidden}`)
    }
  })

  it('submits the value a native box would, from value, then defaultValue, then on', async () => {
    let valueOf = async (node: RemixNode) =>
      /<input type="hidden"[^>]*value="([^"]*)"/.exec(await renderToString(node))?.[1]

    assert.equal(await valueOf(<Checkbox name="paid" value="yes" defaultValue="no" readOnly checked />), 'yes')
    assert.equal(await valueOf(<Checkbox name="paid" defaultValue="confirmed" readOnly checked />), 'confirmed')
    assert.equal(await valueOf(<Checkbox name="paid" readOnly checked />), 'on')
  })

  it('marks a mixed stand-in as mixed, which a native box can only show once the browser runs', async () => {
    let html = await renderToString(<Checkbox readOnly indeterminate />)

    assert.match(html, /<button[^>]*aria-checked="mixed"/)
  })

  it('submits nothing for an unchecked or unnamed read-only box, as for any unchecked box', async () => {
    for (let html of [
      await renderToString(<Checkbox name="paid" readOnly />),
      await renderToString(<Checkbox name="paid" readOnly checked={false} defaultChecked />),
      await renderToString(<Checkbox readOnly defaultChecked />),
    ]) {
      assert.ok(!html.includes('type="hidden"'), html)
    }
    assert.ok((await renderToString(<Checkbox name="paid" readOnly checked />)).includes('value="on"'))
  })

  it('renders a box that is both disabled and read-only as disabled only', async () => {
    let html = await renderToString(<Checkbox name="paid" readOnly disabled defaultChecked />)

    assert.ok(/\sdisabled[\s/>]/.test(inputTag(html)), html)
    assert.ok(!inputTag(html).includes('readonly'), html)
    assert.ok(!html.includes('type="hidden"'), html)
  })

  it('serves an unchecked read-only box with its unchecked value in the hidden input, an empty one too', async () => {
    let hiddenOf = async (node: RemixNode) => /<input type="hidden"[^>]*>/.exec(await renderToString(node))?.[0]

    let off = await hiddenOf(<Checkbox name="paid" value="yes" form="invoice" uncheckedValue="no" readOnly />)
    for (let attribute of ['name="paid"', 'value="no"', 'form="invoice"']) {
      assert.ok(off?.includes(attribute), `${attribute} in ${off}`)
    }
    assert.ok(
      (await hiddenOf(<Checkbox name="paid" uncheckedValue="" readOnly checked={false} />))?.includes('value=""'),
    )
    assert.ok(
      (await hiddenOf(<Checkbox name="paid" value="yes" uncheckedValue="no" readOnly defaultChecked />))?.includes(
        'value="yes"',
      ),
    )
    assert.equal(await hiddenOf(<Checkbox uncheckedValue="no" readOnly />), undefined)
    assert.equal(await hiddenOf(<Checkbox name="paid" uncheckedValue="no" readOnly disabled />), undefined)
  })

  it('renders no unchecked value into the HTML of a box that can change, since its state decides once it runs', async () => {
    let html = await renderToString(<Checkbox name="paid" uncheckedValue="no" />)

    assert.ok(!html.includes('type="hidden"'), html)
    assert.ok(!/unchecked/i.test(inputTag(html)), html)
  })

  it('keeps a required, unchecked read-only box with an unchecked value from submitting, through an unnamed required field that takes no text', async () => {
    let html = await renderToString(
      <Checkbox name="terms" value="accepted" uncheckedValue="declined" form="signup" required readOnly />,
    )
    let required = /<input type="text"[^>]*>/.exec(html)?.[0] ?? ''

    for (let attribute of ['required', 'maxlength="0"', 'tabindex="-1"', 'aria-hidden="true"', 'form="signup"']) {
      assert.ok(required.includes(attribute), `${attribute} in ${required}`)
    }
    assert.ok(!required.includes('name='), required)
    for (let node of [
      <Checkbox name="terms" uncheckedValue="declined" required readOnly defaultChecked />,
      <Checkbox name="terms" required readOnly />,
      <Checkbox name="terms" uncheckedValue="declined" readOnly />,
    ]) {
      let other = await renderToString(node)
      assert.ok(!other.includes('type="text"'), other)
    }
  })
})
