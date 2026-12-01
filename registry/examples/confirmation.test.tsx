import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import { Confirmation, ConfirmationDemo } from './confirmation.tsx'

describe('Confirmation', () => {
  it('renders a group named by its question and described by its detail, with both buttons disabled until it runs', async () => {
    let html = await renderToString(
      <Confirmation approvalId="a1" title="Run rm -rf dist?" description="It deletes the build output." />,
    )
    let group = attributes(html, 'slot:item')
    let title = attributes(html, 'slot:item-title')
    let description = attributes(html, 'slot:item-description')
    let buttons = tags(html, 'button')

    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('aria-labelledby'), title.get('id'))
    assert.equal(group.get('aria-describedby'), description.get('id'))
    assert.equal(group.get('data-confirmation'), 'pending')
    assert.deepEqual(
      buttons.map((button) => [button.attributes.get('type'), button.attributes.has('disabled')]),
      [
        ['button', true],
        ['button', true],
      ],
    )
    assert.equal(text(html), 'Run rm -rf dist?It deletes the build output.DenyApprove')
    assert.equal(attributes(html, 'span').get('role'), 'status')
  })

  it('leaves the description out of the name and the description when there is none', async () => {
    let html = await renderToString(<Confirmation approvalId="a1" title="Run bun run deploy:preview?" />)

    assert.ok(!attributes(html, 'slot:item').has('aria-describedby'))
  })

  it('renders an answer its owner already knows as the decided state, without buttons', async () => {
    let approved = await renderToString(<Confirmation approvalId="a1" title="Run rm -rf dist?" approved />)
    let denied = await renderToString(
      <Confirmation approvalId="a1" title="Run rm -rf dist?" approved={false} labels={{ denied: 'Abgelehnt' }} />,
    )

    assert.equal(attributes(approved, 'slot:item').get('data-confirmation'), 'approved')
    assert.equal(tags(approved, 'button').length, 0)
    assert.ok(text(approved).endsWith('Approved'))
    assert.equal(attributes(denied, 'slot:item').get('data-confirmation'), 'denied')
    assert.ok(text(denied).endsWith('Abgelehnt'))
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<ConfirmationDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
