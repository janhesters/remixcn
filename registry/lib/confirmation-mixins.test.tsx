import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, tags, text } from '../../test/html.ts'
import { serverHtml } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { item } from '../ui/item.tsx'
import { confirmation } from './confirmation-mixins.tsx'

function question(approved?: boolean) {
  return (
    <confirmation.Context approvalId="a1" approved={approved}>
      <section mix={[item(), confirmation()]}>
        <h3 mix={confirmation.title()}>Run rm -rf dist?</h3>
        <p mix={confirmation.description()}>It deletes the build output.</p>
        <button mix={[button(), confirmation.deny()]}>Deny</button>
        <button mix={[button(), confirmation.approve()]}>Approve</button>
        <output mix={confirmation.status()}>
          <b mix={confirmation.answer('approved')}>Approved</b>
          <b mix={confirmation.answer('denied')}>Denied</b>
        </output>
      </section>
    </confirmation.Context>
  )
}

const page = (approved?: boolean) => serverHtml(<div>{question(approved)}</div>)

describe('confirmation mixins on the server', () => {
  it('name and describe the group by its title and description, with both buttons disabled until it runs', async () => {
    let html = await page()
    let group = attributes(html, 'section')

    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('data-slot'), 'item')
    assert.equal(group.get('data-confirmation'), 'pending')
    assert.ok(group.get('aria-labelledby'))
    assert.equal(group.get('aria-labelledby'), attributes(html, 'h3').get('id'))
    assert.equal(group.get('aria-describedby'), attributes(html, 'p').get('id'))
    assert.deepEqual(
      tags(html, 'button').map(({ attributes: own }) => [own.get('type'), own.has('disabled'), own.has('hidden')]),
      [
        ['button', true, false],
        ['button', true, false],
      ],
    )
    assert.equal(attributes(html, 'output').get('role'), 'status')
    assert.equal(text(shown(html)), 'Run rm -rf dist?It deletes the build output.DenyApprove')
  })

  it('show an answer the owner already knows in place of the buttons', async () => {
    for (let [approved, state, answer] of [
      [true, 'approved', 'Approved'],
      [false, 'denied', 'Denied'],
    ] as const) {
      let html = await page(approved)

      assert.equal(attributes(html, 'section').get('data-confirmation'), state)
      assert.equal(text(shown(html)), `Run rm -rf dist?It deletes the build output.${answer}`)
    }
  })

  it("render the brief's question on an Item without a Context", async () => {
    let html = await serverHtml(
      <div mix={[item(), confirmation()]}>
        <button mix={[button(), confirmation.approve()]}>Approve</button>
      </div>,
    )

    assert.equal(attributes(html, 'div').get('role'), 'group')
    assert.equal(attributes(html, 'div').get('data-confirmation'), 'pending')
    assert.ok(attributes(html, 'button').has('disabled'))
    assert.equal(text(html), 'Approve')
  })

  it('leave aria-describedby off the group when no description is rendered, and aria-labelledby off without a title', async () => {
    let withoutDescription = await serverHtml(
      <confirmation.Context approvalId="a1">
        <section mix={[item(), confirmation()]}>
          <h3 mix={confirmation.title()}>Run bun install?</h3>
          <button mix={[button(), confirmation.approve()]}>Approve</button>
        </section>
      </confirmation.Context>,
    )
    let group = attributes(withoutDescription, 'section')

    assert.equal(group.get('aria-labelledby'), attributes(withoutDescription, 'h3').get('id'))
    assert.equal(group.has('aria-describedby'), false)

    let withoutTitle = await serverHtml(
      <confirmation.Context approvalId="a1">
        <div mix={confirmation()}>
          <button mix={confirmation.approve()}>Approve</button>
        </div>
      </confirmation.Context>,
    )
    assert.equal(attributes(withoutTitle, 'div').has('aria-labelledby'), false)
    assert.equal(attributes(withoutTitle, 'div').has('aria-describedby'), false)
  })

  it("keep the caller's own ARIA attributes and authored title/description ids", async () => {
    let explicit = await serverHtml(
      <confirmation.Context approvalId="a1">
        <div aria-label="Delete the build folder?" aria-describedby="external-note" mix={confirmation()}>
          <h3 mix={confirmation.title()}>Ignored title</h3>
          <p mix={confirmation.description()}>Ignored description</p>
        </div>
      </confirmation.Context>,
    )
    let div = attributes(explicit, 'div')

    assert.equal(div.get('aria-label'), 'Delete the build folder?')
    assert.equal(div.has('aria-labelledby'), false)
    assert.equal(div.get('aria-describedby'), 'external-note')

    let explicitLabelledBy = await serverHtml(
      <confirmation.Context approvalId="a1">
        <div aria-labelledby="custom-heading" aria-describedby="custom-note" mix={confirmation()} />
      </confirmation.Context>,
    )
    assert.equal(attributes(explicitLabelledBy, 'div').get('aria-labelledby'), 'custom-heading')
    assert.equal(attributes(explicitLabelledBy, 'div').get('aria-describedby'), 'custom-note')

    let authoredIds = await serverHtml(
      <confirmation.Context approvalId="a1">
        <section mix={confirmation()}>
          <h3 id="deploy-title" mix={confirmation.title()}>
            Deploy preview?
          </h3>
          <p id="deploy-detail" mix={confirmation.description()}>
            Uploads this branch.
          </p>
        </section>
      </confirmation.Context>,
    )
    assert.equal(attributes(authoredIds, 'h3').get('id'), 'deploy-title')
    assert.equal(attributes(authoredIds, 'p').get('id'), 'deploy-detail')
    assert.equal(attributes(authoredIds, 'section').get('aria-labelledby'), 'deploy-title')
    assert.equal(attributes(authoredIds, 'section').get('aria-describedby'), 'deploy-detail')
  })
})
