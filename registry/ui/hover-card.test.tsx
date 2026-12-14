import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { css } from 'remix/component'
import { describe, it } from 'remix/test'

import { button } from '#remixcn/ui/button.tsx'

import { hoverCard } from './hover-card.tsx'

/** Reads the attributes of the first tag that has `marker` among its attributes. */
function attributes(html: string, marker: string) {
  let tag = [...html.matchAll(/<[\w-]+(\s[^>]*)?>/g)].map((match) => match[1] ?? '').find((tag) => tag.includes(marker))
  assert.ok(tag !== undefined, `no tag with ${marker}`)
  return new Map([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? '']))
}

describe('Hover Card on the server', () => {
  it('renders your link as it is and the hidden card, closed until the browser opens it', async () => {
    for (let defaultOpen of [false, true]) {
      let html = await renderToString(
        <hoverCard.Context defaultOpen={defaultOpen}>
          <a href="/customers/acme" mix={hoverCard.trigger()}>
            Acme Labs
          </a>
          <hoverCard.Portal>
            <div mix={hoverCard.content()}>Customer since 2021</div>
          </hoverCard.Portal>
        </hoverCard.Context>,
      )
      let trigger = attributes(html, 'data-slot="hover-card-trigger"')
      let content = attributes(html, 'data-slot="hover-card-content"')

      assert.equal(trigger.get('href'), '/customers/acme')
      for (let name of ['data-popup-open', 'aria-haspopup', 'aria-controls', 'aria-expanded', 'popovertarget']) {
        assert.ok(!trigger.has(name), `the link carries no ${name}: it navigates, and the card needs the script`)
      }
      assert.equal(content.get('popover'), 'manual')
      assert.ok(content.has('data-closed'))
      assert.ok(content.get('id'))
      assert.ok(!content.has('role'), 'a hover card is extra content for sighted users, not a dialog')
      assert.match(html, /Customer since 2021/)
    }
  })

  it("keeps the caller's attributes and slot, and makes any element a trigger", async () => {
    let html = await renderToString(
      <hoverCard.Context>
        <button type="button" mix={[button({ variant: 'outline' }), hoverCard.trigger({ delay: 100 })]}>
          Preview
        </button>
        <span
          class="wide"
          data-test="card"
          data-slot="preview-card"
          mix={[hoverCard.content(), css({ width: '20rem' })]}
        >
          Preview
        </span>
      </hoverCard.Context>,
    )
    let trigger = attributes(html, 'type="button"')
    let content = attributes(html, 'data-test="card"')

    assert.equal(trigger.get('data-slot'), 'button', "the button's own slot stays")
    assert.ok(!trigger.has('popovertarget'), 'a press never opens a hover card')
    assert.equal(content.get('data-slot'), 'preview-card')
    assert.equal(content.get('popover'), 'manual')
    assert.ok(content.get('class')?.split(' ').includes('wide'))
  })
})
