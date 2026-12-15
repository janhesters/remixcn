import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { queue, queueStatusWords } from './queue-mixins.tsx'

describe('queue on the server', () => {
  it("writes a section's name, a closed list of todos hidden in the page, and each todo's ID and status", async () => {
    let html = await renderToString(
      <div mix={queue({ announce: true })}>
        <collapsible.Context id="pending">
          <div mix={queue.section({ name: 'pending' })}>
            <button mix={[queue.trigger(), collapsible.trigger()]}>1 to do</button>
            <ul mix={[queue.content(), collapsible.panel()]}>
              <li mix={queue.item({ id: 'guide', status: 'in_progress', running: true })}>Write the guide</li>
            </ul>
          </div>
        </collapsible.Context>
      </div>,
    )
    let [root, section] = tags(html, 'div')
    let [button] = tags(html, 'button')
    let [list] = tags(html, 'ul')
    let [item] = tags(html, 'li')

    assert.equal(root.attributes.get('data-slot'), 'trace')
    assert.equal(section.attributes.get('data-queue-section'), 'pending')
    assert.equal(button.attributes.get('aria-expanded'), 'false')
    assert.ok(list.attributes.has('hidden'))
    assert.equal(list.attributes.get('role'), 'list')
    assert.equal(item.attributes.get('data-todo-id'), 'guide')
    assert.equal(item.attributes.get('data-todo-status'), 'in_progress')
    assert.equal(item.attributes.get('data-status'), 'running')
    assert.match(html, /Write the guide/)
    assert.doesNotMatch(html, /role="status"/, 'only the browser needs the live region')
  })

  it('says a todo is in progress only while the agent works on the list', () => {
    assert.equal(queueStatusWords({ status: 'in_progress', running: true }), ' (in progress)')
    assert.equal(queueStatusWords({ status: 'in_progress' }), '')
    assert.equal(queueStatusWords({ status: 'pending', running: true }), '')
  })
})
