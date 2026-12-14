import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { bubble, bubbleVariantNames } from './bubble.tsx'

describe('bubble()', () => {
  it('gives the group, bubble, content and reactions you render their data-slot, in order', async () => {
    let html = await renderToString(
      <div mix={bubble.group()}>
        <div mix={bubble()}>
          <div mix={bubble.content()}>I checked the registry output.</div>
          <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
            <span>👍</span>
          </div>
        </div>
      </div>,
    )

    assert.deepEqual(
      tags(html).map((tag) => `${tag.name}:${tag.attributes.get('data-slot') ?? ''}`),
      ['div:bubble-group', 'div:bubble', 'div:bubble-content', 'div:bubble-reactions', 'span:'],
    )
    let root = attributes(html, 'slot:bubble')
    assert.equal(root.get('data-variant'), 'default')
    assert.equal(root.get('data-align'), 'start')
    let reactions = attributes(html, 'slot:bubble-reactions')
    assert.equal(reactions.get('data-side'), 'bottom')
    assert.equal(reactions.get('data-align'), 'end')
    assert.equal(reactions.get('role'), 'img')
    assert.equal(reactions.get('aria-label'), 'Reactions: thumbs up')
    assert.equal(text(html), 'I checked the registry output.👍')
  })

  it('renders each variant and alignment, and each side and alignment of the reactions', async () => {
    for (let variant of bubbleVariantNames) {
      for (let align of ['start', 'end'] as const) {
        let root = attributes(await renderToString(<div mix={bubble({ variant, align })} />), 'div')

        assert.equal(root.get('data-variant'), variant)
        assert.equal(root.get('data-align'), align)
      }
    }
    for (let side of ['top', 'bottom'] as const) {
      for (let align of ['start', 'end'] as const) {
        let reactions = attributes(await renderToString(<div mix={bubble.reactions({ side, align })} />), 'div')

        assert.equal(reactions.get('data-side'), side)
        assert.equal(reactions.get('data-align'), align)
      }
    }
  })

  it('renders a ghost bubble with its framed text, as the brief writes it', async () => {
    let html = await renderToString(
      <div mix={bubble({ variant: 'ghost' })}>
        <div mix={bubble.content()}>Looks good</div>
      </div>,
    )

    assert.equal(attributes(html, 'slot:bubble').get('data-variant'), 'ghost')
    assert.equal(attributes(html, 'slot:bubble-content').get('data-slot'), 'bubble-content')
    assert.equal(text(html), 'Looks good')
  })

  it('makes a native link or button the content, which keeps its href and type', async () => {
    let html = await renderToString(
      <>
        <div mix={bubble({ variant: 'muted' })}>
          <a href="/invoices/42" mix={bubble.content()}>
            Open invoice 42
          </a>
        </div>
        <div mix={bubble({ variant: 'outline', align: 'end' })}>
          <button type="button" mix={bubble.content()}>
            I forgot my password
          </button>
        </div>
      </>,
    )

    assert.equal(attributes(html, 'a').get('data-slot'), 'bubble-content')
    assert.equal(attributes(html, 'a').get('href'), '/invoices/42')
    assert.equal(attributes(html, 'button').get('data-slot'), 'bubble-content')
    assert.equal(attributes(html, 'button').get('type'), 'button')
  })

  it('escapes message text, so untrusted content never becomes markup', async () => {
    let html = await renderToString(
      <div mix={bubble()}>
        <div mix={bubble.content()}>{'</div><script>alert(1)</script>'}</div>
      </div>,
    )

    assert.equal(tags(html, 'script').length, 0)
    assert.equal(text(html), '</div><script>alert(1)</script>')
  })

  it("keeps a caller's attributes and own data-slot", async () => {
    let html = await renderToString(
      <div id="reply" aria-describedby="reply-time" mix={bubble()}>
        <div lang="de" mix={bubble.content()}>
          Hallo
        </div>
        <div data-slot="reply-actions" mix={bubble.reactions()} />
      </div>,
    )

    assert.equal(attributes(html, 'slot:bubble').get('id'), 'reply')
    assert.equal(attributes(html, 'slot:bubble').get('aria-describedby'), 'reply-time')
    assert.equal(attributes(html, 'slot:bubble-content').get('lang'), 'de')
    assert.equal(attributes(html, 'slot:reply-actions').get('data-side'), 'bottom')
  })
})
