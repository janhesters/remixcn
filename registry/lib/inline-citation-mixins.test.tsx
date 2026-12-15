import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { hoverCard } from '../ui/hover-card.tsx'
import { citationHost, citationHref, citationLabel, inlineCitation } from './inline-citation-mixins.ts'

describe('Inline Citation helpers', () => {
  it('turn only absolute http and https URLs into link destinations', () => {
    assert.equal(citationHref('https://docs.example.com/x'), 'https://docs.example.com/x')
    for (let url of ['javascript:alert(1)', 'data:text/html,hi', '/relative', 'nope']) {
      assert.equal(citationHref(url), undefined, url)
    }
  })

  it('label the chip with the first host and how many more sources there are', () => {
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

describe('inlineCitation on the server', () => {
  it("keeps the caller's link chip a new-tab link, and the card closed after it, as phrasing content", async () => {
    let html = await renderToString(
      <p>
        Pages stream.{' '}
        <hoverCard.Context>
          <a
            href="https://docs.example.com/streaming"
            target="_blank"
            rel="noreferrer"
            mix={[inlineCitation.trigger(), hoverCard.trigger()]}
          >
            docs.example.com
          </a>
          <span mix={[inlineCitation.card(), hoverCard.content()]}>
            <span mix={inlineCitation.source()}>
              <span mix={inlineCitation.title()}>Streaming</span>
              <span mix={inlineCitation.description()}>How.</span>
              <a href="https://docs.example.com/streaming" mix={inlineCitation.link()}>
                docs.example.com
              </a>
              <q mix={inlineCitation.quote()}>In parts.</q>
            </span>
          </span>
        </hoverCard.Context>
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
    assert.equal(trigger.get('data-variant'), 'secondary')
    assert.equal(trigger.get('data-size'), 'xs')
    assert.equal(trigger.has('aria-expanded'), false)
    let card = attributes(html, 'slot:inline-citation-card-body')
    assert.equal(card.get('popover'), 'manual')
    assert.ok(card.has('data-closed'))
    for (let slot of [
      'inline-citation-source',
      'inline-citation-title',
      'inline-citation-description',
      'inline-citation-link',
      'inline-citation-quote',
    ]) {
      assert.equal(slots(html, slot).length, 1, slot)
    }
    assert.ok(text(html).startsWith('Pages stream. docs.example.com'))
  })

  it('makes a button chip a plain button that reports the card closed', async () => {
    let html = await renderToString(
      <hoverCard.Context>
        <button mix={[inlineCitation.trigger(), hoverCard.trigger()]}>notes</button>
        <span mix={[inlineCitation.card(), hoverCard.content()]}>Meeting notes</span>
      </hoverCard.Context>,
    )

    let trigger = attributes(html, 'button')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'false')
  })

  it('refuses a chip outside a hoverCard.Context', async () => {
    let errors = await reported(() =>
      renderToString(
        <a href="https://example.com" mix={inlineCitation.trigger()}>
          example.com
        </a>,
      ),
    )
    assert.match(errors, /inlineCitation\.trigger\(\) must be inside a hoverCard\.Context/)
  })
})

// The server renders the element without a mixin that throws, and reports the error.
async function reported(render: () => Promise<string>) {
  let original = console.error
  let errors: string[] = []
  console.error = (error: unknown) => errors.push(String(error))
  try {
    await render()
  } finally {
    console.error = original
  }
  return errors.join('\n')
}
