import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { RadioGroup, RadioGroupItem } from './radio-group.tsx'

function inputTags(html: string) {
  return [...html.matchAll(/<input[^>]*>/g)].map(([tag]) => tag)
}

function isChecked(tag: string) {
  return /\schecked[\s/>]/.test(tag)
}

describe('Radio Group on the server', () => {
  it('renders a radiogroup of native radios that share its name', async () => {
    let html = await renderToString(
      <RadioGroup name="density" defaultValue="comfortable" aria-label="Density">
        <RadioGroupItem value="default" id="r1" />
        <RadioGroupItem value="comfortable" id="r2" />
      </RadioGroup>,
    )
    let [first, second] = inputTags(html)

    assert.match(html, /<div[^>]*role="radiogroup"[^>]*>/)
    assert.match(html, /data-slot="radio-group"/)
    assert.ok(html.includes('aria-label="Density"'), html)
    for (let tag of [first, second]) {
      assert.ok(tag.includes('type="radio"') && tag.includes('name="density"'), tag)
    }
    assert.ok(first.includes('value="default"') && first.includes('id="r1"'), first)
    assert.deepEqual([isChecked(first), isChecked(second)], [false, true])
  })

  it('names the radios of a group without a name after the group, so they still form one group', async () => {
    let html = await renderToString(
      <div>
        <RadioGroup aria-label="Plan">
          <RadioGroupItem value="free" />
          <RadioGroupItem value="pro" />
        </RadioGroup>
        <RadioGroup aria-label="Billing">
          <RadioGroupItem value="monthly" />
        </RadioGroup>
      </div>,
    )
    let names = inputTags(html).map((tag) => /name="([^"]+)"/.exec(tag)?.[1])

    assert.ok(names.every(Boolean), String(names))
    assert.equal(names[0], names[1])
    assert.notEqual(names[0], names[2])
  })

  it('checks the radio whose value matches a controlled value', async () => {
    let html = await renderToString(
      <RadioGroup value="pro" defaultValue="free" aria-label="Plan">
        <RadioGroupItem value="free" />
        <RadioGroupItem value="pro" />
      </RadioGroup>,
    )

    assert.deepEqual(inputTags(html).map(isChecked), [false, true])
  })

  it('passes disabled, required and form from the group to every radio', async () => {
    let html = await renderToString(
      <RadioGroup name="battery" form="settings" disabled required aria-label="Battery">
        <RadioGroupItem value="high" />
        <RadioGroupItem value="low" />
      </RadioGroup>,
    )

    assert.match(html, /role="radiogroup"[^>]*aria-required="true"/)
    for (let tag of inputTags(html)) {
      for (let attribute of [' disabled', ' required', 'form="settings"']) assert.ok(tag.includes(attribute), tag)
    }
  })

  it('disables a single radio and marks an invalid one', async () => {
    let [free, pro] = inputTags(
      await renderToString(
        <RadioGroup aria-label="Plan">
          <RadioGroupItem value="free" disabled />
          <RadioGroupItem value="pro" aria-invalid="true" />
        </RadioGroup>,
      ),
    )

    assert.ok(free.includes(' disabled'), free)
    assert.ok(!pro.includes(' disabled') && pro.includes('aria-invalid="true"'), pro)
  })

  it("puts the caller's mixins on the group and on each radio, and keeps the roles", async () => {
    let html = await renderToString(
      // @ts-expect-error The role isn't a prop: the group is always a radiogroup.
      <RadioGroup role="list" aria-label="Plan" mix={css({ gap: '2rem' })}>
        <RadioGroupItem value="free" mix={css({ accentColor: 'teal' })} />
      </RadioGroup>,
    )

    assert.match(html, /role="radiogroup"/)
    assert.ok(!html.includes('role="list"'), html)
    assert.ok(html.includes('gap: 2rem') && html.includes('accent-color: teal'), html)
    assert.match(html, /<span data-slot="radio-group-indicator"[^>]*aria-hidden="true"/)
  })

  it('serves a read-only group as focusable radio stand-ins, the selected one the tab stop, and its value in a hidden input', async () => {
    let html = await renderToString(
      <RadioGroup name="plan" value="pro" form="billing" readOnly aria-label="Plan">
        <RadioGroupItem value="free" id="plan-free" />
        <RadioGroupItem value="pro" id="plan-pro" />
      </RadioGroup>,
    )
    let [free, pro] = [...html.matchAll(/<button[^>]*>/g)].map(([tag]) => tag)

    assert.match(html, /<div[^>]*role="radiogroup"[^>]*aria-readonly="true"/)
    assert.match(html, /<div[^>]*role="radiogroup"[^>]*data-readonly/)
    for (let [radio, checked, tabIndex] of [
      [free, 'false', '-1'],
      [pro, 'true', '0'],
    ]) {
      for (let attribute of ['type="button"', 'role="radio"', `aria-checked="${checked}"`, `tabindex="${tabIndex}"`]) {
        assert.ok(radio.includes(attribute), `${attribute} in ${radio}`)
      }
      assert.ok(!radio.includes('aria-readonly') && !/\sdisabled[\s/>]/.test(radio), radio)
    }
    assert.ok(free.includes('id="plan-free"'), free)
    let [hidden] = inputTags(html)
    assert.equal(inputTags(html).length, 1, html)
    for (let attribute of ['type="hidden"', 'name="plan"', 'value="pro"', 'form="billing"']) {
      assert.ok(hidden.includes(attribute), `${attribute} in ${hidden}`)
    }
  })

  it('keeps every stand-in of a read-only group without a selection in the tab order', async () => {
    let html = await renderToString(
      <RadioGroup readOnly aria-label="Plan">
        <RadioGroupItem value="free" />
        <RadioGroupItem value="pro" />
      </RadioGroup>,
    )

    assert.equal([...html.matchAll(/<button[^>]*tabindex="0"/g)].length, 2, html)
  })

  it('keeps every enabled stand-in in the tab order while no enabled radio holds the selection', async () => {
    let tabStops = async (node: RemixNode) =>
      [...(await renderToString(node)).matchAll(/<button[^>]*>/g)].map(([tag]) => tag.match(/tabindex="(-?\d)"/)?.[1])

    let disabled = await tabStops(
      <RadioGroup defaultValue="legacy" readOnly aria-label="Plan">
        <div>
          <RadioGroupItem value="legacy" disabled />
        </div>
        <>
          <RadioGroupItem value="free" />
          {['pro'].map((plan) => (
            <RadioGroupItem value={plan} />
          ))}
        </>
      </RadioGroup>,
    )
    let missing = await tabStops(
      <RadioGroup value="retired" readOnly aria-label="Plan">
        <RadioGroupItem value="free" />
        <RadioGroupItem value="pro" />
      </RadioGroup>,
    )
    let nested = await tabStops(
      <RadioGroup defaultValue="pro" readOnly aria-label="Plan">
        <div>
          <RadioGroupItem value="free" />
        </div>
        {['pro'].map((plan) => (
          <div>
            <RadioGroupItem value={plan} />
          </div>
        ))}
      </RadioGroup>,
    )

    assert.deepEqual(disabled, ['0', '0'])
    assert.deepEqual(missing, ['0', '0'])
    assert.deepEqual(nested, ['-1', '0'])
  })

  it('submits nothing for a read-only group without a selection, and the default for an uncontrolled one', async () => {
    let empty = await renderToString(
      <RadioGroup name="plan" readOnly aria-label="Plan">
        <RadioGroupItem value="free" />
      </RadioGroup>,
    )
    let uncontrolled = await renderToString(
      <RadioGroup name="plan" defaultValue="free" readOnly aria-label="Plan">
        <RadioGroupItem value="free" />
        <RadioGroupItem value="pro" />
      </RadioGroup>,
    )

    assert.ok(!empty.includes('type="hidden"'), empty)
    assert.match(uncontrolled, /<input type="hidden"[^>]*value="free"/)
  })

  it('renders a group that is both disabled and read-only as disabled only', async () => {
    let html = await renderToString(
      <RadioGroup name="plan" defaultValue="free" readOnly disabled aria-label="Plan">
        <RadioGroupItem value="free" />
      </RadioGroup>,
    )

    assert.ok(/\sdisabled[\s/>]/.test(inputTags(html)[0]), html)
    assert.ok(!/<div[^>]*readonly/.test(html), html)
    assert.ok(!inputTags(html)[0].includes('readonly'), html)
    assert.ok(!html.includes('type="hidden"'), html)
  })
})
