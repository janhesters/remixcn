import { css } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { scrollArea } from './scroll-area.tsx'

function slots(html: string, slot: string, all = tags(html)) {
  return all.filter((tag) => tag.attributes.get('data-slot') === slot)
}

const tagNames = Array.from({ length: 20 }, (_, index) => `v1.2.0-beta.${20 - index}`)

describe('scrollArea() on the server', () => {
  it('renders the parts on the elements the caller wrote, with a focusable viewport and decorative scrollbars', async () => {
    let html = await renderToString(
      <scrollArea.Context>
        <section mix={scrollArea()}>
          <div mix={scrollArea.viewport()}>
            <ul mix={scrollArea.content()}>
              {tagNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div mix={scrollArea.scrollbar()}>
            <div mix={scrollArea.thumb()} />
          </div>
          <div mix={scrollArea.scrollbar('horizontal')}>
            <div mix={scrollArea.thumb()} />
          </div>
          <div mix={scrollArea.corner()} />
        </section>
        ,
      </scrollArea.Context>,
    )

    let order = tags(html)
    let [root] = slots(html, 'scroll-area', order)
    let [viewport] = slots(html, 'scroll-area-viewport', order)
    let [content] = slots(html, 'scroll-area-content', order)
    let scrollbars = slots(html, 'scroll-area-scrollbar', order)
    let [corner] = slots(html, 'scroll-area-corner', order)

    assert.equal(root?.name, 'section')
    assert.equal(content?.name, 'ul')
    assert.ok(root && viewport && content && corner)
    assert.equal(viewport.attributes.get('tabindex'), '0')
    assert.equal(viewport.attributes.has('role'), false)
    assert.ok(order.indexOf(root) < order.indexOf(viewport) && order.indexOf(viewport) < order.indexOf(content))
    assert.deepEqual(
      scrollbars.map((scrollbar) => scrollbar.attributes.get('data-orientation')),
      ['vertical', 'horizontal'],
    )
    for (let part of [...scrollbars, corner]) assert.equal(part.attributes.get('aria-hidden'), 'true')
    assert.equal(slots(html, 'scroll-area-thumb').length, 2)
  })

  it('leaves the scrollbars to the browser until it runs the scroll area', async () => {
    let html = await renderToString(
      <scrollArea.Context>
        <div mix={scrollArea()}>
          <div mix={scrollArea.viewport()}>Long content</div>
        </div>
      </scrollArea.Context>,
    )

    assert.equal(slots(html, 'scroll-area')[0]?.attributes.has('data-scrollbars'), false)
  })

  it('makes a named viewport a region, and keeps the role and tab stop the caller gives', async () => {
    let labelled = await renderToString(
      <scrollArea.Context>
        <div aria-label="Release tags" mix={scrollArea.viewport()} />
      </scrollArea.Context>,
    )
    assert.equal(slots(labelled, 'scroll-area-viewport')[0]?.attributes.get('role'), 'region')

    let labelledBy = await renderToString(
      <scrollArea.Context>
        <div aria-labelledby="tags-title" mix={scrollArea.viewport()} />
      </scrollArea.Context>,
    )
    assert.equal(slots(labelledBy, 'scroll-area-viewport')[0]?.attributes.get('role'), 'region')

    let own = await renderToString(
      <scrollArea.Context>
        <div role="log" tabIndex={-1} aria-label="Build log" mix={scrollArea.viewport()} />
      </scrollArea.Context>,
    )
    let [viewport] = slots(own, 'scroll-area-viewport')
    assert.equal(viewport?.attributes.get('role'), 'log')
    assert.equal(viewport?.attributes.get('tabindex'), '-1')
  })

  it("keeps the caller's attributes, and a css() mixed in after the role", async () => {
    let html = await renderToString(
      <scrollArea.Context>
        <div class="tags" data-testid="tags" mix={[scrollArea(), css({ height: '18rem' })]}>
          <div mix={scrollArea.scrollbar('horizontal')} data-testid="bar" />
        </div>
      </scrollArea.Context>,
    )

    assert.match(slots(html, 'scroll-area')[0]?.attributes.get('class') ?? '', /tags/)
    assert.equal(slots(html, 'scroll-area')[0]?.attributes.get('data-testid'), 'tags')
    assert.equal(slots(html, 'scroll-area-scrollbar')[0]?.attributes.get('data-testid'), 'bar')
    assert.match(html, /height: 18rem/)
  })

  it('renders scrollArea() alone without a Context, and reports a part outside one', async () => {
    let alone = await renderToString(
      <div tabIndex={0} mix={scrollArea()}>
        Tags
      </div>,
    )
    assert.equal(slots(alone, 'scroll-area').length, 1)

    let reported: unknown[] = []
    let report = console.error
    console.error = (error: unknown) => reported.push(error)
    try {
      let orphans = await renderToString(
        <div>
          <div mix={scrollArea.viewport()} />
          <div mix={scrollArea.scrollbar()} />
        </div>,
      )
      assert.equal(slots(orphans, 'scroll-area-viewport').length, 0)
      assert.equal(slots(orphans, 'scroll-area-scrollbar').length, 0)
    } finally {
      console.error = report
    }
    assert.deepEqual(
      reported.map((error) => String(error)),
      [
        'Error: scrollArea.viewport() must be inside a scrollArea.Context',
        'Error: scrollArea.scrollbar() must be inside a scrollArea.Context',
      ],
    )
  })
})
