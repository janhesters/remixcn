import * as assert from 'remix/assert'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { FieldContext, fieldControl, fieldDescription, fieldError, fieldLabel } from './field-wiring.tsx'

/** The attributes of the element with this data-part, as the server wrote them. */
function part(html: string, name: string) {
  let found = tags(html).find((tag) => tag.attributes.get('data-part') === name)
  if (!found) throw new Error(`No data-part="${name}" in ${html}`)
  return found.attributes
}

function ids(html: string) {
  return tags(html)
    .map((tag) => tag.attributes.get('id'))
    .filter((id): id is string => id !== undefined)
}

function assertUniqueIds(html: string) {
  let all = ids(html)
  assert.deepEqual(
    all.filter((id, index) => all.indexOf(id) !== index),
    [],
    `no id repeats in ${html}`,
  )
}

/** Checks that every id a for, aria-describedby or aria-labelledby names is on the page. */
function assertReferencesExist(html: string) {
  let known = new Set(ids(html))
  for (let tag of tags(html)) {
    for (let name of ['for', 'aria-describedby', 'aria-labelledby']) {
      for (let id of (tag.attributes.get(name) ?? '').split(/\s+/).filter(Boolean)) {
        assert.ok(known.has(id), `${name}="${id}" names an element in ${html}`)
      }
    }
  }
}

function Wrapper(handle: Handle<{ children?: RemixNode }>) {
  return () => <div>{handle.props.children}</div>
}

describe('field wiring on the server', () => {
  it('links the label, control, descriptions and error in the order they come, before any script runs', async () => {
    let html = await renderToString(
      <FieldContext id="email">
        <label data-part="label" mix={fieldLabel()}>
          Email
        </label>
        <p data-part="hint-before" mix={fieldDescription()}>
          Work address
        </p>
        <input data-part="control" name="email" type="email" mix={fieldControl()} />
        <p data-part="hint" mix={fieldDescription()}>
          We send invoices here.
        </p>
        <div>
          <p data-part="error" mix={fieldError()}>
            Enter an email address.
          </p>
        </div>
      </FieldContext>,
    )

    let control = part(html, 'control')
    assert.equal(control.get('id'), 'email')
    assert.equal(part(html, 'label').get('for'), 'email')
    assert.equal(part(html, 'hint-before').get('id'), 'email-description')
    assert.equal(part(html, 'hint').get('id'), 'email-description-2')
    assert.equal(part(html, 'error').get('id'), 'email-error')
    assert.equal(control.get('aria-describedby'), 'email-description email-description-2 email-error')
    assert.equal(control.get('aria-invalid'), 'true')
    assert.equal(control.has('aria-labelledby'), false, 'a native label names it, so no aria-labelledby')
    assertUniqueIds(html)
    assertReferencesExist(html)
  })

  it('leaves the control valid and its description alone without an error, and lets the Context decide invalid', async () => {
    let valid = await renderToString(
      <FieldContext id="amount">
        <label mix={fieldLabel()}>Amount</label>
        <input data-part="control" name="amount" mix={fieldControl()} />
        <p mix={fieldDescription()}>In francs.</p>
      </FieldContext>,
    )
    assert.equal(part(valid, 'control').get('aria-describedby'), 'amount-description')
    assert.equal(part(valid, 'control').has('aria-invalid'), false)

    let declared = await renderToString(
      <FieldContext id="amount" invalid>
        <input data-part="control" name="amount" mix={fieldControl()} />
      </FieldContext>,
    )
    assert.equal(part(declared, 'control').get('aria-invalid'), 'true')
    assert.equal(part(declared, 'control').has('aria-describedby'), false)

    let overruled = await renderToString(
      <FieldContext id="amount" invalid={false}>
        <input data-part="control" name="amount" mix={fieldControl()} />
        <p mix={fieldError()}>Shown, but the Context says the value is fine.</p>
      </FieldContext>,
    )
    assert.equal(part(overruled, 'control').has('aria-invalid'), false)
  })

  it('keeps the ids, for and ARIA the markup writes itself', async () => {
    let html = await renderToString(
      <FieldContext id="customer">
        <label data-part="label" for="customer-name" mix={fieldLabel()}>
          Customer
        </label>
        <input
          data-part="control"
          id="customer-name"
          aria-describedby="customer-policy customer-hint"
          aria-invalid="false"
          mix={fieldControl()}
        />
        <p data-part="hint" id="customer-hint" mix={fieldDescription()}>
          As it appears on invoices.
        </p>
        <p data-part="error" mix={fieldError()}>
          Enter the customer.
        </p>
        <p id="customer-policy">We keep it for ten years.</p>
      </FieldContext>,
    )

    let control = part(html, 'control')
    assert.equal(control.get('id'), 'customer-name')
    assert.equal(part(html, 'label').get('for'), 'customer-name')
    assert.equal(part(html, 'hint').get('id'), 'customer-hint')
    assert.equal(control.get('aria-describedby'), 'customer-policy customer-hint customer-error')
    assert.equal(control.get('aria-invalid'), 'false')
    assertUniqueIds(html)
    assertReferencesExist(html)
  })

  // Regression: an authored id equal to a generated one gave two hints the same id; https://github.com/janhesters/remixcn/pull/1262#pullrequestreview-6309605622
  it('gives a part without an id one that no authored id already takes, wherever the authored one comes', async () => {
    for (let authoredFirst of [true, false]) {
      let authored = (
        <p data-part="authored" id="email-description" mix={fieldDescription()}>
          Work address
        </p>
      )
      let plain = (
        <p data-part="plain" mix={fieldDescription()}>
          We send invoices here.
        </p>
      )
      let html = await renderToString(
        <FieldContext id="email">
          <label mix={fieldLabel()}>Email</label>
          <input data-part="control" mix={fieldControl()} />
          {authoredFirst ? [authored, plain] : [plain, authored]}
          <p data-part="error" id="email-error-2" mix={fieldError()}>
            One
          </p>
          <p data-part="other-error" mix={fieldError()}>
            Two
          </p>
        </FieldContext>,
      )

      let plainId = part(html, 'plain').get('id')!
      assert.notEqual(plainId, 'email-description')
      assert.notEqual(part(html, 'other-error').get('id'), 'email-error-2')
      let hints = authoredFirst ? ['email-description', plainId] : [plainId, 'email-description']
      assert.deepEqual(part(html, 'control').get('aria-describedby')!.split(' '), [
        ...hints,
        'email-error-2',
        part(html, 'other-error').get('id'),
      ])
      assertUniqueIds(html)
      assertReferencesExist(html)
    }
  })

  // Regression: a hint that wrote the Context's id gave the input the same id, and the label's for named an id no element had; https://github.com/janhesters/remixcn/pull/1262#pullrequestreview-6317322944
  it('gives the control an id that an authored part already takes, and points the label at it', async () => {
    let html = await renderToString(
      <FieldContext id="email">
        <label data-part="label" mix={fieldLabel()}>
          Email
        </label>
        <input data-part="control" mix={fieldControl()} />
        <p data-part="hint" id="email" mix={fieldDescription()}>
          We send invoices here.
        </p>
      </FieldContext>,
    )

    let control = part(html, 'control')
    assert.notEqual(control.get('id'), 'email')
    assert.equal(part(html, 'label').get('for'), control.get('id'))
    assert.equal(control.get('aria-describedby'), 'email')
    assertUniqueIds(html)
    assertReferencesExist(html)
  })

  it('points the label at a control that writes its own id after the label', async () => {
    let html = await renderToString(
      <FieldContext>
        <label data-part="label" mix={fieldLabel()}>
          Due date
        </label>
        <input data-part="control" id="due" type="date" mix={fieldControl()} />
      </FieldContext>,
    )

    assert.equal(part(html, 'label').get('for'), 'due')
  })

  it('makes ids of its own that differ between fields and nested Contexts', async () => {
    let html = await renderToString(
      <div>
        {['first', 'second'].map((name) => (
          <FieldContext>
            <label data-part={`${name}-label`} mix={fieldLabel()}>
              {name}
            </label>
            <input data-part={`${name}-control`} mix={fieldControl()} />
            <p data-part={`${name}-hint`} mix={fieldDescription()}>
              Hint
            </p>
            <FieldContext>
              <label data-part={`${name}-inner-label`} mix={fieldLabel()}>
                Inner
              </label>
              <input data-part={`${name}-inner-control`} mix={fieldControl()} />
              <p data-part={`${name}-inner-error`} mix={fieldError()}>
                Inner error
              </p>
            </FieldContext>
          </FieldContext>
        ))}
      </div>,
    )

    assertUniqueIds(html)
    assertReferencesExist(html)
    for (let name of ['first', 'second']) {
      let control = part(html, `${name}-control`)
      let inner = part(html, `${name}-inner-control`)
      assert.equal(part(html, `${name}-label`).get('for'), control.get('id'))
      assert.equal(control.get('aria-describedby'), part(html, `${name}-hint`).get('id'))
      assert.equal(control.has('aria-invalid'), false, 'the inner error belongs to the inner field')
      assert.equal(part(html, `${name}-inner-label`).get('for'), inner.get('id'))
      assert.equal(inner.get('aria-describedby'), part(html, `${name}-inner-error`).get('id'))
      assert.equal(inner.get('aria-invalid'), 'true')
    }
    assert.notEqual(part(html, 'first-control').get('id'), part(html, 'second-control').get('id'))
  })

  it('names a control a label element can’t name with aria-labelledby, and gives no for to it', async () => {
    let html = await renderToString(
      <FieldContext id="plan">
        <span data-part="label" mix={fieldLabel()}>
          Plan
        </span>
        <div data-part="control" role="combobox" tabIndex={0} aria-expanded="false" mix={fieldControl()} />
      </FieldContext>,
    )

    assert.equal(part(html, 'label').get('id'), 'plan-label')
    assert.equal(part(html, 'control').get('aria-labelledby'), 'plan-label')

    let div = await renderToString(
      <FieldContext id="plan">
        <label data-part="label" mix={fieldLabel()}>
          Plan
        </label>
        <div data-part="control" role="combobox" tabIndex={0} aria-expanded="false" mix={fieldControl()} />
      </FieldContext>,
    )
    assert.equal(part(div, 'label').has('for'), false)
    assert.equal(part(div, 'control').get('aria-labelledby'), 'plan-label')
  })

  it('writes no link it can’t see yet: a description inside a component links once the browser inserts it', async () => {
    let html = await renderToString(
      <FieldContext id="note">
        <label mix={fieldLabel()}>Note</label>
        <textarea data-part="control" mix={fieldControl()} />
        <Wrapper>
          <p data-part="hint" mix={fieldDescription()}>
            Shown on the invoice.
          </p>
        </Wrapper>
      </FieldContext>,
    )

    assert.equal(part(html, 'control').has('aria-describedby'), false)
    assert.equal(part(html, 'hint').get('id'), 'note-description')
    assertUniqueIds(html)
  })

  it('changes nothing outside a Context, so explicit for and id keep linking the field', async () => {
    let html = await renderToString(
      <form method="post">
        <label data-part="label" for="iban" mix={fieldLabel()}>
          IBAN
        </label>
        <input data-part="control" id="iban" name="iban" aria-describedby="iban-hint" mix={fieldControl()} />
        <p data-part="hint" id="iban-hint" mix={fieldDescription()}>
          Two letters, then digits.
        </p>
        <p data-part="error" mix={fieldError()}>
          Check the IBAN.
        </p>
      </form>,
    )

    assert.deepEqual(Object.fromEntries(part(html, 'control')), {
      'data-part': 'control',
      id: 'iban',
      name: 'iban',
      'aria-describedby': 'iban-hint',
    })
    assert.equal(part(html, 'label').get('for'), 'iban')
    assert.equal(part(html, 'error').has('id'), false)
  })
})
