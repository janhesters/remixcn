import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags, text } from '../../test/html.ts'
import { InlineCitationExample } from './inline-citation.tsx'

function withoutScripts(html: string) {
  return html.replaceAll(/<script[^>]*>[\s\S]*?<\/script>/g, '')
}

describe('Inline Citation example on the server', () => {
  it('renders its three chips as links, each card in its paragraph, before any script runs', async () => {
    let html = withoutScripts(await renderToString(<InlineCitationExample />))
    let chips = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'inline-citation-card-trigger')

    assert.deepEqual(
      chips.map((chip) => [chip.name, chip.attributes.get('href')]),
      [
        ['a', 'https://docs.example.com/guides/streaming'],
        ['a', 'https://docs.example.com/reference/frame'],
        ['a', 'https://www.example.org/articles/server-rendering'],
      ],
    )
    assert.ok(text(html).includes('example.org +1'))
    assert.equal(tags(html, 'q').length, 1)
    assert.equal(tags(html).filter((tag) => tag.attributes.get('data-slot') === 'inline-citation-source').length, 4)
    // A div would end the paragraph: only the wrapper is one.
    assert.deepEqual(
      tags(html)
        .map((tag) => tag.name)
        .filter((name) => !['span', 'a', 'q', 'p'].includes(name)),
      ['div'],
    )
  })
})
