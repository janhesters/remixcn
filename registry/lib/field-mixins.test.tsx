import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { field } from './field-mixins.ts'

describe('field.set() and field.legend()', () => {
  it('style a native fieldset whose legend names the group, in the legend or label look', async () => {
    let html = await renderToString(
      <fieldset disabled form="checkout" mix={field.set()}>
        <legend mix={field.legend()}>Billing address</legend>
        <legend mix={field.legend({ variant: 'label' })}>Plan</legend>
      </fieldset>,
    )
    let fieldset = attributes(html, 'fieldset')
    let [legend, label] = tags(html, 'legend')

    assert.equal(fieldset.get('data-slot'), 'field-set')
    assert.ok(fieldset.has('disabled'))
    assert.equal(fieldset.get('form'), 'checkout')
    assert.equal(legend.attributes.get('data-slot'), 'field-legend')
    assert.equal(legend.attributes.get('data-variant'), 'legend')
    assert.equal(label.attributes.get('data-variant'), 'label')
  })
})

describe('field.group()', () => {
  it('stacks fields, and keeps a slot the caller gives it', async () => {
    assert.equal(attributes(await renderToString(<div mix={field.group()} />), 'div').get('data-slot'), 'field-group')
    assert.equal(
      attributes(await renderToString(<div data-slot="checkbox-group" mix={field.group()} />), 'div').get('data-slot'),
      'checkbox-group',
    )
  })
})

describe('field()', () => {
  it('makes a vertical group by default, without a form, an id or a state of its own', async () => {
    let html = await renderToString(
      <div mix={field()}>
        <label for="email" mix={field.label()}>
          Email
        </label>
        <input id="email" name="email" />
      </div>,
    )
    let root = attributes(html, 'div')

    assert.equal(root.get('role'), 'group')
    assert.equal(root.get('data-slot'), 'field')
    assert.equal(root.get('data-orientation'), 'vertical')
    assert.equal(root.has('id'), false)
    assert.equal(root.has('data-invalid'), false)
    assert.equal(root.has('data-disabled'), false)
    assert.deepEqual(tags(html, 'form'), [])
    assert.deepEqual(
      tags(html).flatMap((tag) => (tag.attributes.has('id') ? [tag.attributes.get('id')] : [])),
      ['email'],
    )
    assert.equal(attributes(html, 'label').get('for'), 'email')
  })

  it('writes each orientation', async () => {
    for (let orientation of ['vertical', 'horizontal', 'responsive'] as const) {
      let root = attributes(await renderToString(<div mix={field({ orientation })} />), 'div')
      assert.equal(root.get('data-orientation'), orientation)
    }
  })

  it('marks the invalid and disabled states with literal strings, and leaves false states out', async () => {
    let marked = attributes(await renderToString(<div mix={field({ invalid: true, disabled: true })} />), 'div')
    let cleared = attributes(await renderToString(<div mix={field({ invalid: false, disabled: false })} />), 'div')

    assert.equal(marked.get('data-invalid'), 'true')
    assert.equal(marked.get('data-disabled'), 'true')
    assert.equal(cleared.has('data-invalid'), false)
    assert.equal(cleared.has('data-disabled'), false)
  })

  it("keeps the caller's own role and name", async () => {
    let root = attributes(
      await renderToString(<div role="radiogroup" aria-labelledby="plan-title" mix={field()} />),
      'div',
    )

    assert.equal(root.get('role'), 'radiogroup')
    assert.equal(root.get('aria-labelledby'), 'plan-title')
  })
})

describe('field.content(), field.label(), field.title() and field.description()', () => {
  it('give the elements the caller renders their slots', async () => {
    let html = await renderToString(
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="checkbox" id="remind" />
        <div mix={field.content()}>
          <label for="remind" mix={field.label()}>
            Remind the customer
          </label>
          <div mix={field.title()}>Reminders</div>
          <p mix={field.description()}>
            We send it three days before the due date. <a href="/settings">Settings</a>
          </p>
        </div>
      </div>,
    )
    let slots = tags(html).flatMap((tag) =>
      tag.attributes.has('data-slot') ? [`${tag.name}:${tag.attributes.get('data-slot')}`] : [],
    )

    assert.deepEqual(slots, [
      'div:field',
      'div:field-content',
      'label:field-label',
      'div:field-label',
      'p:field-description',
    ])
    assert.equal(attributes(html, 'label').get('for'), 'remind')
    assert.equal(attributes(html, 'p').has('id'), false)
  })
})

describe('field.separator()', () => {
  it('styles a native <hr>, a separator already, without a role of its own', async () => {
    let separator = attributes(await renderToString(<hr mix={field.separator()} />), 'hr')

    assert.equal(separator.get('data-slot'), 'field-separator')
    assert.equal(separator.has('role'), false)
    assert.equal(separator.has('aria-hidden'), false)
  })

  it('reads the text a <div> holds after its <hr>, which stays the separator', async () => {
    let html = await renderToString(
      <div mix={field.separator()}>
        <hr />
        Or continue with
      </div>,
    )
    let separator = attributes(html, 'div')

    assert.equal(separator.get('data-slot'), 'field-separator')
    assert.equal(separator.has('role'), false)
    assert.equal(separator.has('aria-hidden'), false)
    assert.equal(text(html), 'Or continue with')
    assert.match(html, /<div[^>]*><hr ?\/?>Or continue with<\/div>/)
  })
})

describe('field.error()', () => {
  it('is an alert on the element the caller renders, which keeps its own id', async () => {
    let error = attributes(
      await renderToString(
        <p id="email-error" mix={field.error()}>
          Enter an email address.
        </p>,
      ),
      'p',
    )

    assert.equal(error.get('role'), 'alert')
    assert.equal(error.get('data-slot'), 'field-error')
    assert.equal(error.get('id'), 'email-error')
  })
})

describe('field.Context', () => {
  it("links the field's own parts in the server's HTML, and keeps an explicit label's for", async () => {
    let html = await renderToString(
      <field.Context id="amount">
        <div mix={field()}>
          <label mix={field.label()}>Amount</label>
          <input name="amount" mix={field.control()} />
          <p mix={field.description()}>Before tax.</p>
          <p mix={field.error()}>Enter an amount.</p>
        </div>
        <label for="elsewhere" mix={field.label()}>
          Elsewhere
        </label>
      </field.Context>,
    )
    let [own, explicit] = tags(html, 'label')
    let control = attributes(html, 'input')

    assert.equal(own.attributes.get('for'), 'amount')
    assert.equal(explicit.attributes.get('for'), 'elsewhere')
    assert.equal(control.get('id'), 'amount')
    assert.equal(control.get('aria-describedby'), 'amount-description amount-error')
    assert.equal(control.get('aria-invalid'), 'true')
  })

  it('changes nothing outside a Context', async () => {
    let html = await renderToString(
      <div mix={field()}>
        <label mix={field.label()}>Amount</label>
        <input name="amount" mix={field.control()} />
        <p mix={field.description()}>Before tax.</p>
      </div>,
    )

    assert.deepEqual(
      tags(html).filter((tag) =>
        ['id', 'for', 'aria-describedby', 'aria-invalid'].some((name) => tag.attributes.has(name)),
      ),
      [],
    )
  })
})
