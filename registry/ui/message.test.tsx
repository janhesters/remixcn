import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { message, messageSenders } from './message.tsx'

describe('message()', () => {
  it('gives the group, row, avatar, content, header and footer you render their data-slot, in order', async () => {
    let html = await renderToString(
      <div mix={message.group()}>
        <div mix={message()}>
          <div mix={message.avatar()}>
            <span>OL</span>
          </div>
          <div mix={message.content()}>
            <div mix={message.header()}>Olivia</div>
            <p>The retry finished.</p>
            <div mix={message.footer()}>Delivered</div>
          </div>
        </div>
      </div>,
    )

    assert.deepEqual(
      tags(html)
        .map((tag) => tag.attributes.get('data-slot'))
        .filter(Boolean),
      ['message-group', 'message', 'message-avatar', 'message-content', 'message-header', 'message-footer'],
    )
    let row = attributes(html, 'slot:message')
    assert.equal(row.get('data-from'), 'assistant')
    assert.equal(row.get('data-align'), 'start')
    assert.equal(row.has('style'), false)
    assert.equal(text(html), 'OLOliviaThe retry finished.Delivered')
  })

  it('puts each sender on its side, and renders no role, so the conversation keeps its own semantics', async () => {
    let sides = { assistant: 'start', user: 'end' }
    for (let from of messageSenders) {
      let row = attributes(await renderToString(<div mix={message({ from })} />), 'div')

      assert.equal(row.get('data-from'), from)
      assert.equal(row.get('data-align'), sides[from])
      assert.equal(row.has('role'), false)
    }
  })

  it('renders the row and content as the brief writes them', async () => {
    let html = await renderToString(
      <div mix={message({ from: 'assistant' })}>
        <div mix={message.content()}>Invoice ready.</div>
      </div>,
    )

    assert.equal(attributes(html, 'slot:message').get('data-from'), 'assistant')
    assert.equal(attributes(html, 'slot:message-content').get('data-slot'), 'message-content')
    assert.equal(text(html), 'Invoice ready.')
  })

  it('keeps your element, role, label, style and other attributes', async () => {
    let html = await renderToString(
      <ul role="list" aria-label="Messages from Olivia" mix={message.group()}>
        <li id="message-7" aria-labelledby="message-7-sender" style="color: red" mix={message()}>
          <div mix={message.content()}>
            <h3 id="message-7-sender" mix={message.header()}>
              Olivia
            </h3>
          </div>
        </li>
      </ul>,
    )

    assert.equal(tags(html)[0].name, 'ul')
    assert.equal(attributes(html, 'slot:message-group').get('aria-label'), 'Messages from Olivia')
    let row = attributes(html, 'slot:message')
    assert.equal(tags(html)[1].name, 'li')
    assert.equal(row.get('aria-labelledby'), 'message-7-sender')
    assert.equal(row.get('style'), 'color: red')
    assert.equal(attributes(html, 'slot:message-header').get('id'), 'message-7-sender')
  })

  it('escapes sender names and text, so untrusted content never becomes markup', async () => {
    let html = await renderToString(
      <div mix={message()}>
        <div mix={message.content()}>
          <div mix={message.header()}>{'<b onmouseover="alert(1)">Mallory</b>'}</div>
        </div>
      </div>,
    )

    assert.equal(tags(html, 'b').length, 0)
    assert.equal(text(html), '<b onmouseover="alert(1)">Mallory</b>')
  })
})
