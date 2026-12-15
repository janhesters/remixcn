import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { radio, radioGroup } from './radio-group.tsx'

/** Reads the attributes of each tag with this name, in order. */
function tags(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>`, 'g'))].map(
    ([, source = '']) =>
      new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])),
  )
}

describe('radioGroup() and radio() on the server', () => {
  it('renders the radiogroup and native radios the caller writes, with their slots and looks', async () => {
    let html = await renderToString(
      <div aria-label="Plan" mix={radioGroup()}>
        <label>
          <input type="radio" name="plan" value="free" defaultChecked mix={radio()} /> Free
        </label>
        <label>
          <input type="radio" name="plan" value="pro" mix={radio()} /> Pro
        </label>
      </div>,
    )
    let [group] = tags(html, 'div')
    let radios = tags(html, 'input')

    assert.equal(group!.get('role'), 'radiogroup')
    assert.equal(group!.get('aria-label'), 'Plan')
    assert.equal(group!.get('data-slot'), 'radio-group')
    assert.equal(group!.has('aria-readonly'), false)
    assert.ok(group!.get('class'))
    assert.deepEqual(
      radios.map((input) => [input.get('type'), input.get('name'), input.get('value'), input.has('checked')]),
      [
        ['radio', 'plan', 'free', true],
        ['radio', 'plan', 'pro', false],
      ],
    )
    for (let input of radios) {
      assert.equal(input.get('data-slot'), 'radio-group-item')
      assert.ok(input.get('class'))
    }
    assert.equal(html.includes('radio-group-indicator'), false)
  })

  it("keeps the caller's own role, slot and attributes, such as a fieldset's", async () => {
    let html = await renderToString(
      <fieldset role="group" data-slot="plan-choices" disabled mix={radioGroup()}>
        <legend>Plan</legend>
        <input
          type="radio"
          name="plan"
          value="pro"
          id="plan-pro"
          data-slot="plan-radio"
          required
          aria-invalid="true"
          mix={radio()}
        />
      </fieldset>,
    )
    let [group] = tags(html, 'fieldset')
    let [input] = tags(html, 'input')

    assert.equal(group!.get('role'), 'group')
    assert.equal(group!.get('data-slot'), 'plan-choices')
    assert.equal(group!.has('disabled'), true)
    assert.equal(input!.get('data-slot'), 'plan-radio')
    assert.equal(input!.get('id'), 'plan-pro')
    assert.equal(input!.has('required'), true)
    assert.equal(input!.get('aria-invalid'), 'true')
  })

  it('says a read-only group is read-only from the server on, and locks the radios that are not checked', async () => {
    let html = await renderToString(
      <div role="radiogroup" aria-label="Period" mix={radioGroup({ readOnly: true })}>
        <input type="radio" name="period" value="monthly" mix={radio({ readOnly: true })} />
        <input type="radio" name="period" value="yearly" defaultChecked mix={radio({ readOnly: true })} />
        <input type="radio" name="period" value="weekly" disabled mix={radio({ readOnly: true })} />
        <input type="radio" name="period" value="daily" mix={radio()} />
      </div>,
    )
    let [group] = tags(html, 'div')

    assert.equal(group!.get('aria-readonly'), 'true')
    assert.equal(group!.has('data-readonly'), true)
    // Only the checked radio can take focus and the selection before the
    // script runs; a radio its caller disabled stays as the caller wrote it.
    assert.deepEqual(
      tags(html, 'input').map((input) => [
        input.get('value'),
        input.has('checked'),
        input.has('disabled'),
        input.has('data-locked'),
      ]),
      [
        ['monthly', false, true, true],
        ['yearly', true, false, false],
        ['weekly', false, true, false],
        ['daily', false, false, false],
      ],
    )
    assert.equal(html.includes('<button'), false)
    assert.equal(html.includes('type="hidden"'), false)
  })

  it("gives a caller's button with the radio role the radio's look, and keeps it a button that takes focus", async () => {
    let html = await renderToString(
      <div role="radiogroup" aria-label="Plan" mix={radioGroup({ readOnly: true })}>
        <input
          type="radio"
          name="plan"
          id="legacy"
          value="legacy"
          defaultChecked
          disabled
          mix={radio({ readOnly: true })}
        />
        <button type="button" role="radio" aria-checked="false" id="basic" mix={radio<HTMLButtonElement>()} />
      </div>,
    )
    let [input] = tags(html, 'input')
    let [button] = tags(html, 'button')

    assert.equal(input!.get('class'), button!.get('class'))
    assert.equal(button!.get('type'), 'button')
    assert.equal(button!.get('role'), 'radio')
    assert.equal(button!.get('data-slot'), 'radio-group-item')
    assert.equal(button!.has('disabled'), false)
    assert.equal(button!.has('data-locked'), false)
  })

  it('locks the radios of a controlled read-only group by the value the caller checks', async () => {
    let value = 'monthly'
    let html = await renderToString(
      <div aria-label="Period" mix={radioGroup({ value, readOnly: true })}>
        <input
          type="radio"
          name="period"
          value="monthly"
          checked={value === 'monthly'}
          mix={radio({ readOnly: true })}
        />
        <input type="radio" name="period" value="yearly" checked={value === 'yearly'} mix={radio({ readOnly: true })} />
      </div>,
    )

    assert.deepEqual(
      tags(html, 'input').map((input) => input.has('disabled')),
      [false, true],
    )
  })

  it('renders the checked radio of a controlled group as the caller writes it', async () => {
    let value = 'yearly'
    let html = await renderToString(
      <div aria-label="Period" mix={radioGroup({ value })}>
        <input type="radio" name="period" value="monthly" checked={value === 'monthly'} mix={radio()} />
        <input type="radio" name="period" value="yearly" checked={value === 'yearly'} mix={radio()} />
      </div>,
    )

    assert.deepEqual(
      tags(html, 'input').map((input) => input.has('checked')),
      [false, true],
    )
  })

  it("puts the caller's css() after each look's rule", async () => {
    let wide = css({ width: '20rem' })
    let html = await renderToString(
      <div aria-label="Plan" mix={[radioGroup(), wide]}>
        <input type="radio" name="plan" value="pro" mix={[radio(), css({ margin: '2px' })]} />
      </div>,
    )
    let [group] = tags(html, 'div')
    let [input] = tags(html, 'input')

    assert.equal(group!.get('class')!.split(/\s+/).length, 2)
    assert.equal(input!.get('class')!.split(/\s+/).length, 2)
  })
})
