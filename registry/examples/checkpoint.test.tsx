import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags, text } from '../../test/html.ts'

import { CheckpointDemo } from './checkpoint.tsx'

const withoutScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '')

describe('CheckpointDemo', () => {
  it('renders the whole scripted conversation before the browser runs it, with Restore only where something follows', async () => {
    let html = withoutScripts(await renderToString(<CheckpointDemo />))
    let restores = tags(html, 'button').filter((button) => button.attributes.has('aria-label'))

    assert.equal(
      text(html),
      'Rename the button component to action.Renamed Button to Action in app/ui/button.tsx.Button renamedRestore' +
        'Update the docs to match.Updated the Button page to say Action.Docs updatedContinue',
    )
    assert.deepEqual(
      restores.map(({ attributes }) => [attributes.get('aria-label'), attributes.has('disabled')]),
      [['Restore to Button renamed', true]],
    )
  })
})
