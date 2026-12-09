import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import { Checkpoint, CheckpointDemo } from './checkpoint.tsx'

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '')

describe('Checkpoint', () => {
  it('renders a separator Marker with its label and a Restore button named after it, disabled until it runs', async () => {
    let html = await renderToString(<Checkpoint messageId="m2" label="Button renamed" onRestore={() => {}} />)
    let marker = attributes(html, 'slot:checkpoint')
    let [button] = tags(html, 'button')

    assert.equal(marker.get('data-variant'), 'separator')
    assert.equal(marker.get('data-message-id'), 'm2')
    assert.equal(marker.get('tabindex'), '-1')
    assert.equal(button?.attributes.get('aria-label'), 'Restore to Button renamed')
    assert.equal(button?.attributes.get('type'), 'button')
    assert.ok(button?.attributes.has('disabled'))
    assert.equal(text(html), 'Button renamedRestore')
    assert.equal(attributes(html, 'slot:marker-icon').get('aria-hidden'), 'true')
  })

  it('hides Restore for the latest turn and without a callback', async () => {
    let latest = await renderToString(
      <Checkpoint messageId="m4" label="Docs updated" canRestore={false} onRestore={() => {}} />,
    )
    let bare = await renderToString(<Checkpoint messageId="m2" label="Button renamed" />)
    let restorable = await renderToString(<Checkpoint messageId="m2" label="Button renamed" canRestore />)

    assert.equal(tags(latest, 'button').length, 0)
    assert.equal(tags(bare, 'button').length, 0)
    // canRestore says there is something to restore, but only onRestore can restore it.
    assert.equal(tags(restorable, 'button').length, 0)
    assert.equal(text(restorable), 'Button renamed')
    assert.equal(text(latest), 'Docs updated')
  })

  it('takes translated labels', async () => {
    let html = await renderToString(
      <Checkpoint
        messageId="m2"
        label="Knopf umbenannt"
        onRestore={() => {}}
        labels={{ restore: 'Wiederherstellen', restoreTo: (label) => `Zurück zu ${label}` }}
      />,
    )

    assert.equal(tags(html, 'button')[0]?.attributes.get('aria-label'), 'Zurück zu Knopf umbenannt')
    assert.ok(text(html).endsWith('Wiederherstellen'))
  })

  it('renders the whole scripted conversation before the browser runs it', async () => {
    let html = text(withoutScripts(await renderToString(<CheckpointDemo />)))

    assert.equal(
      html,
      'Rename the button component to action.Renamed Button to Action in app/ui/button.tsx.Button renamedRestore' +
        'Update the docs to match.Updated the Button page to say Action.Docs updatedContinue',
    )
  })
})
