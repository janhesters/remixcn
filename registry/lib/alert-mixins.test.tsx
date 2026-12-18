import { renderToString } from 'remix/component/server'
import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { alert } from './alert-mixins.ts'

describe('alert()', () => {
  it('marks the element the caller renders as a default alert, without a live role of its own', async () => {
    let host = attributes(await renderToString(<div mix={alert()}>Invoices are numbered per year.</div>), 'div')

    assert.equal(host.get('data-slot'), 'alert')
    assert.equal(host.get('data-variant'), 'default')
    assert.equal(host.has('role'), false)
    assert.ok(host.get('class'), 'the alert has its styles')
  })

  it('renders the destructive variant, and keeps the role, id and other attributes the caller writes', async () => {
    let host = attributes(
      await renderToString(
        <section
          id="payment-error"
          role="alert"
          aria-labelledby="payment-error-title"
          mix={alert({ variant: 'destructive' })}
        >
          Payment failed.
        </section>,
      ),
      'section',
    )

    assert.equal(host.get('data-variant'), 'destructive')
    assert.equal(host.get('role'), 'alert')
    assert.equal(host.get('id'), 'payment-error')
    assert.equal(host.get('aria-labelledby'), 'payment-error-title')
  })

  it("stacks with the caller's own css()", async () => {
    let own = css({ backgroundColor: 'rebeccapurple' })
    let [plain, styled] = await Promise.all([
      renderToString(<div mix={alert()} />),
      renderToString(<div mix={[alert(), own]} />),
    ])
    let classes = (html: string) => attributes(html, 'div').get('class')!.split(' ')

    assert.equal(classes(styled).length, classes(plain).length + 1)
    for (let name of classes(plain)) assert.ok(classes(styled).includes(name))
  })

  it('renders the title, description and action on the elements the caller picks, in order', async () => {
    let html = await renderToString(
      <div mix={alert()}>
        <h2 mix={alert.title()}>Reminder scheduled</h2>
        <p mix={alert.description()}>Acme Labs gets a reminder on 4 November.</p>
        <div mix={alert.action()}>
          <button type="button">Undo</button>
        </div>
      </div>,
    )

    assert.equal(attributes(html, 'h2').get('data-slot'), 'alert-title')
    assert.equal(attributes(html, 'p').get('data-slot'), 'alert-description')
    assert.deepEqual(
      tags(html, 'div').map((tag) => tag.attributes.get('data-slot')),
      ['alert', 'alert-action'],
    )
    assert.equal(text(html), 'Reminder scheduledAcme Labs gets a reminder on 4 November.Undo')
  })
})
