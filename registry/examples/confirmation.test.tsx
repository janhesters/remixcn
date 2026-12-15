import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { slots, tags, text } from '../../test/html.ts'

import { ConfirmationDemo, ConfirmationStates } from './confirmation.tsx'

describe('Confirmation', () => {
  it('describes only the questions in ConfirmationStates that render a description, with every ARIA id resolving', async () => {
    let html = await renderToString(<ConfirmationStates />)
    let ids = new Set(
      tags(html)
        .map((tag) => tag.attributes.get('id'))
        .filter((id): id is string => id !== undefined && id !== ''),
    )
    let groups = slots(html, 'item')
    let titles = slots(html, 'item-title')
    let descriptions = slots(html, 'item-description')

    assert.equal(groups.length, 3)
    assert.equal(descriptions.length, 1)
    assert.equal(groups[0]?.get('aria-labelledby'), titles[0]?.get('id'))
    assert.equal(groups[0]?.get('aria-describedby'), descriptions[0]?.get('id'))
    assert.equal(groups[1]?.get('aria-labelledby'), titles[1]?.get('id'))
    assert.equal(groups[1]?.has('aria-describedby'), false)
    assert.equal(groups[2]?.get('aria-labelledby'), titles[2]?.get('id'))
    assert.equal(groups[2]?.has('aria-describedby'), false)
    for (let group of groups) {
      for (let attr of ['aria-labelledby', 'aria-describedby'] as const) {
        let value = group.get(attr)
        if (!value) continue
        for (let id of value.split(/\s+/)) assert.ok(ids.has(id), `${attr} references missing id "${id}"`)
      }
    }
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<ConfirmationDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
