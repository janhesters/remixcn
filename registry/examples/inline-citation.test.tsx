import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import {
  Citation,
  InlineCitation,
  InlineCitationCard,
  InlineCitationCardBody,
  InlineCitationCardTrigger,
  InlineCitationExample,
  InlineCitationQuote,
  InlineCitationSource,
  InlineCitationText,
  citationHost,
  citationHref,
  citationLabel,
} from './inline-citation.tsx'

function withoutScripts(html: string) {
  return html.replaceAll(/<script[^>]*>[\s\S]*?<\/script>/g, '')
}

describe('Inline Citation helpers', () => {
  it('turns only absolute http and https URLs into link destinations', () => {
    assert.equal(citationHref('https://docs.example.com/x'), 'https://docs.example.com/x')
    for (let url of ['javascript:alert(1)', 'data:text/html,hi', '/relative', 'nope']) {
      assert.equal(citationHref(url), undefined, url)
    }
  })

  it('labels the chip with the first host and how many more sources there are', () => {
    assert.equal(citationHost('https://www.example.com/a'), 'example.com')
    assert.equal(citationHost('nope'), 'nope')
    assert.equal(citationLabel(['https://www.example.com/a']), 'example.com')
    assert.equal(
      citationLabel(['https://a.example.com', 'https://b.example.com', 'https://c.example.com']),
      'a.example.com +2',
    )
    assert.equal(citationLabel([]), '')
  })
})

describe('Inline Citation', () => {
  it('renders the chip as a new-tab link and the card closed, after it, as phrasing content', async () => {
    let html = await renderToString(
      <p>
        <InlineCitation>
          <InlineCitationText>Pages stream.</InlineCitationText>{' '}
          <InlineCitationCard>
            <InlineCitationCardTrigger sources={['https://docs.example.com/streaming']} />
            <InlineCitationCardBody>
              <InlineCitationSource url="https://docs.example.com/streaming" title="Streaming" description="How.">
                <InlineCitationQuote>In parts.</InlineCitationQuote>
              </InlineCitationSource>
            </InlineCitationCardBody>
          </InlineCitationCard>
        </InlineCitation>
      </p>,
    )

    // A div or blockquote would end the paragraph in the server's HTML.
    assert.deepEqual(
      tags(html)
        .map((tag) => tag.name)
        .filter((name) => !['span', 'a', 'q', 'p'].includes(name)),
      [],
    )
    let trigger = attributes(html, 'slot:inline-citation-card-trigger')
    assert.equal(trigger.get('href'), 'https://docs.example.com/streaming')
    assert.equal(trigger.get('target'), '_blank')
    assert.equal(trigger.get('rel'), 'noreferrer')
    let body = attributes(html, 'slot:inline-citation-card-body')
    assert.equal(body.get('popover'), 'manual')
    assert.ok(body.has('data-closed'))
    let plain = text(html)
    assert.ok(plain.indexOf('docs.example.com (opens in a new tab)') < plain.indexOf('Streaming'))
    assert.ok(plain.includes('In parts.'))
  })

  it('makes the chip a button, and the source text, when the URL is not http or https', async () => {
    let html = await renderToString(<Citation sources={[{ url: 'javascript:alert(1)', title: '<b>Notes</b>' }]} />)
    assert.equal(tags(html, 'a').length, 0)
    let trigger = attributes(html, 'button')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(tags(html, 'b').length, 0)
    assert.ok(text(html).includes('<b>Notes</b>'))
  })

  it('lists every source of a citation in its card, and renders nothing without sources', async () => {
    let html = await renderToString(
      <Citation
        sources={[
          { url: 'https://a.example.com/one', title: 'One' },
          { url: 'https://b.example.com/two', title: 'Two', quote: 'Quoted.' },
        ]}
      />,
    )
    assert.ok(text(html).includes('a.example.com +1'))
    assert.equal(tags(html).filter((tag) => tag.attributes.get('data-slot') === 'inline-citation-source').length, 2)
    assert.equal(tags(html, 'q').length, 1)

    assert.equal(text(await renderToString(<Citation sources={[]} />)).trim(), '')
  })

  it('refuses a trigger outside a card', async () => {
    await assert.rejects(
      renderToString(<InlineCitationCardTrigger sources={['https://example.com']} />),
      /InlineCitationCardTrigger must be inside an InlineCitationCard/,
    )
  })

  it('renders the example with its three chips before any script runs', async () => {
    let html = withoutScripts(await renderToString(<InlineCitationExample />))
    assert.equal(
      tags(html).filter((tag) => tag.attributes.get('data-slot') === 'inline-citation-card-trigger').length,
      3,
    )
    assert.ok(text(html).includes('example.org +1'))
  })
})
