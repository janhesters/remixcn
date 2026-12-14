import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { describedBy, field, FieldError, fieldErrorMessages } from './field.tsx'

describe('fieldErrorMessages', () => {
  it('keeps trimmed, nonempty messages once each, in the order they first appear', () => {
    assert.deepEqual(
      fieldErrorMessages([
        { message: ' Enter an email address. ' },
        undefined,
        { message: '' },
        null,
        { message: '   ' },
        {},
        { message: 'Use your work address.' },
        { message: 'Enter an email address.' },
      ]),
      ['Enter an email address.', 'Use your work address.'],
    )
  })

  it('returns no messages for no errors', () => {
    assert.deepEqual(fieldErrorMessages(), [])
    assert.deepEqual(fieldErrorMessages([]), [])
  })
})

describe('describedBy', () => {
  it('joins the ids of the descriptions and errors that are shown, once each', () => {
    assert.equal(
      describedBy('email-hint', false, undefined, ' email-error ', null, '', 'email-hint'),
      'email-hint email-error',
    )
  })

  it('returns undefined without ids, so the attribute goes away', () => {
    assert.equal(describedBy(), undefined)
    assert.equal(describedBy(false, null, undefined, ' '), undefined)
  })
})

describe('FieldError', () => {
  async function error(node: Parameters<typeof renderToString>[0]) {
    let html = await renderToString(node)
    return { html, alerts: tags(html).filter((tag) => tag.attributes.get('role') === 'alert'), text: text(html) }
  }

  it('renders nothing without a message, never an empty alert', async () => {
    for (let node of [
      <FieldError />,
      <FieldError errors={[]} />,
      <FieldError errors={[undefined, { message: '' }, { message: '  ' }, {}]} />,
      <FieldError>{'  '}</FieldError>,
      <FieldError errors={[]}>{null}</FieldError>,
    ]) {
      let { html } = await error(node)
      assert.equal(html.replaceAll(/<style[^>]*>[\s\S]*?<\/style>/g, '').replace('<head></head>', ''), '')
    }
  })

  it('shows one message as text in an alert with an icon assistive technology skips', async () => {
    let {
      html,
      alerts,
      text: shown,
    } = await error(
      <FieldError
        id="email-error"
        errors={[{ message: 'Enter an email address.' }, { message: 'Enter an email address.' }]}
      />,
    )

    assert.equal(alerts.length, 1)
    assert.equal(alerts[0].attributes.get('id'), 'email-error')
    assert.equal(alerts[0].attributes.get('data-slot'), 'field-error')
    assert.equal(attributes(html, 'svg').get('aria-hidden'), 'true')
    assert.deepEqual(tags(html, 'ul'), [])
    assert.equal(shown, 'Enter an email address.')
  })

  it('lists several messages, trimmed and once each, in the order they first appear', async () => {
    let { html } = await error(
      <FieldError
        errors={[
          { message: 'Enter at least 8 characters.' },
          { message: ' Add a number. ' },
          { message: 'Enter at least 8 characters.' },
        ]}
      />,
    )

    assert.equal(tags(html, 'ul').length, 1)
    assert.equal(tags(html, 'li').length, 2)
    assert.equal(text(html), 'Enter at least 8 characters.Add a number.')
  })

  it('shows its children instead of the messages', async () => {
    let { text: shown } = await error(
      <FieldError errors={[{ message: 'Enter an email address.' }]}>
        <span>Choose another address.</span>
      </FieldError>,
    )

    assert.equal(shown, 'Choose another address.')
  })

  it('keeps the messages when its children hold no text, such as an empty element or fragment', async () => {
    for (let children of [
      <span> </span>,
      <>{''}</>,
      <strong>
        <em>{null}</em>
        {'  '}
      </strong>,
    ]) {
      let { alerts, text: shown } = await error(<FieldError errors={[{ message: 'Required.' }]}>{children}</FieldError>)

      assert.equal(alerts.length, 1)
      assert.equal(shown, 'Required.')
    }
  })

  it('renders nothing for children without text and no messages', async () => {
    let { html } = await error(
      <FieldError>
        <span> </span>
      </FieldError>,
    )

    assert.equal(html.replaceAll(/<style[^>]*>[\s\S]*?<\/style>/g, '').replace('<head></head>', ''), '')
  })

  it('shows text deep in its children, and a component, whose text is unknown until it renders', async () => {
    function Reason() {
      return () => <span>Choose another address.</span>
    }

    for (let [children, expected] of [
      [
        <span>
          <strong>Taken.</strong>
        </span>,
        'Taken.',
      ],
      [<Reason />, 'Choose another address.'],
    ] as const) {
      let { alerts, text: shown } = await error(<FieldError errors={[{ message: 'Required.' }]}>{children}</FieldError>)

      assert.equal(alerts.length, 1)
      assert.equal(shown, expected)
    }
  })

  it('escapes messages as text', async () => {
    let { html, text: shown } = await error(<FieldError errors={[{ message: '<img src=x onerror=alert(1)>' }]} />)

    assert.equal(tags(html, 'img').length, 0)
    assert.equal(shown, '<img src=x onerror=alert(1)>')
  })

  it("joins field.Context, which links it to the control in the server's HTML before any script runs", async () => {
    let html = await renderToString(
      <field.Context id="email">
        <div mix={field({ invalid: true })}>
          <label mix={field.label()}>Billing email</label>
          <input name="email" type="email" mix={field.control()} />
          <p mix={field.description()}>We send invoices here.</p>
          <FieldError errors={[{ message: 'Enter an email address.' }]} />
        </div>
      </field.Context>,
    )
    let control = attributes(html, 'input')
    let error = tags(html).find((tag) => tag.attributes.get('data-slot') === 'field-error')!

    assert.equal(attributes(html, 'label').get('for'), 'email')
    assert.equal(control.get('id'), 'email')
    assert.equal(control.get('aria-describedby'), `email-description ${error.attributes.get('id')}`)
    assert.equal(control.get('aria-invalid'), 'true')
    assert.equal(error.attributes.get('id'), 'email-error')
  })

  it('leaves the control valid and undescribed by an error inside field.Context that has no message', async () => {
    let html = await renderToString(
      <field.Context id="email">
        <input name="email" mix={field.control()} />
        <FieldError errors={[{ message: ' ' }]} />
      </field.Context>,
    )
    let control = attributes(html, 'input')

    assert.equal(control.has('aria-describedby'), false)
    assert.equal(control.has('aria-invalid'), false)
  })
})
