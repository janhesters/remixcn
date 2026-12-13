import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, text } from '../../test/html.ts'
import { card } from './card.tsx'

describe('card', () => {
  it('gives each element the caller renders its data-slot, in order', async () => {
    let html = await renderToString(
      <article mix={card()}>
        <header mix={card.header()}>
          <h3 mix={card.title()}>Invoice INV-0042</h3>
          <p mix={card.description()}>Due 4 November</p>
          <div mix={card.action()}>
            <a href="#edit">Edit</a>
          </div>
        </header>
        <div mix={card.content()}>€1,200.00</div>
        <footer mix={card.footer()}>Sent by email</footer>
      </article>,
    )

    assert.deepEqual(
      ['article', 'header', 'h3', 'p', 'div', 'footer'].map((tag) => attributes(html, tag).get('data-slot')),
      ['card', 'card-header', 'card-title', 'card-description', 'card-action', 'card-footer'],
    )
    assert.equal(attributes(html, 'slot:card-content').get('data-slot'), 'card-content')
    assert.equal(text(html), 'Invoice INV-0042Due 4 NovemberEdit€1,200.00Sent by email')
  })

  it('renders the default and small sizes', async () => {
    assert.equal(attributes(await renderToString(<div mix={card()} />), 'div').get('data-size'), 'default')
    assert.equal(attributes(await renderToString(<div mix={card({ size: 'sm' })} />), 'div').get('data-size'), 'sm')
  })

  it('leaves the title on the element the caller picks, a heading or a div', async () => {
    for (let tag of ['h2', 'h3', 'div'] as const) {
      let Tag = tag as 'div'
      let html = await renderToString(<Tag mix={card.title()}>Invoice INV-0042</Tag>)

      assert.equal(attributes(html, tag).get('data-slot'), 'card-title', tag)
    }
  })

  it('marks a header that draws a border', async () => {
    let html = await renderToString(<div mix={card.header({ border: true })}>Header</div>)

    assert.equal(attributes(html, 'slot:card-header').get('data-border'), '')
    assert.equal(attributes(await renderToString(<div mix={card.header()} />), 'div').has('data-border'), false)
  })

  it('marks every footer as drawing its border', async () => {
    assert.equal(attributes(await renderToString(<div mix={card.footer()} />), 'div').get('data-border'), '')
  })

  it("keeps the caller's ARIA, ids, data attributes and own data-slot", async () => {
    let html = await renderToString(
      <section role="region" aria-labelledby="invoice-title" data-test="card" mix={card()}>
        <h2 id="invoice-title" mix={card.title()}>
          INV-0042
        </h2>
        <div data-slot="invoice-total" mix={card.content()}>
          €1,200.00
        </div>
      </section>,
    )

    assert.equal(attributes(html, 'slot:card').get('aria-labelledby'), 'invoice-title')
    assert.equal(attributes(html, 'slot:card').get('role'), 'region')
    assert.equal(attributes(html, 'slot:card').get('data-test'), 'card')
    assert.equal(attributes(html, 'slot:card-title').get('id'), 'invoice-title')
    assert.equal(attributes(html, 'slot:invoice-total').get('data-slot'), 'invoice-total')
  })
})
