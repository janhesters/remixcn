import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, text } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { formatReasoningDuration, reasoning, reasoningStatus, reasoningStatusWords } from './reasoning-mixins.ts'

function row({ streaming, defaultOpen }: { streaming?: boolean; defaultOpen: boolean }) {
  return renderToString(
    <collapsible.Context id="thinking" defaultOpen={defaultOpen}>
      <div mix={reasoning({ streaming })}>
        <button mix={[reasoning.trigger({ streaming, seconds: 12.4 }), collapsible.trigger()]}>
          <span mix={trace.line()}>
            <span mix={trace.title()}>{streaming ? 'Thinking' : 'Thought'}</span>
            <span mix={trace.status()}>{reasoningStatusWords(streaming)}</span>
          </span>
        </button>
        <div mix={[reasoning.content(), collapsible.panel()]}>The cache key includes the commit hash.</div>
      </div>
    </collapsible.Context>,
  )
}

describe('reasoning on the server', () => {
  it("keeps the caller's row, button and text, with the running status on the row while it streams", async () => {
    let html = await row({ streaming: true, defaultOpen: true })
    let button = attributes(html, 'button')

    assert.deepEqual(
      slots(html, 'trace').map((node) => [node.get('data-status'), node.get('data-streaming')]),
      [['running', '']],
    )
    assert.equal(button.get('data-slot'), 'reasoning-trigger')
    assert.equal(button.get('data-streaming'), '')
    assert.equal(button.has('data-seconds'), false, 'no duration while it streams')
    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('aria-expanded'), 'true')
    assert.equal(button.get('aria-controls'), attributes(html, 'slot:reasoning-content').get('id'))
    assert.match(text(html), /Thinking \(in progress\)/)
  })

  it('writes the text of a closed row into the HTML, hidden, and marks a finished row with no status', async () => {
    let html = await row({ defaultOpen: false })
    let content = attributes(html, 'slot:reasoning-content')

    assert.deepEqual(
      slots(html, 'trace').map((node) => [node.get('data-status'), node.get('data-streaming')]),
      [[undefined, undefined]],
    )
    assert.equal(attributes(html, 'button').get('aria-expanded'), 'false')
    assert.equal(attributes(html, 'button').get('data-seconds'), '12')
    assert.equal(attributes(html, 'button').has('data-streaming'), false)
    assert.ok(content.has('hidden'))
    assert.match(text(html), /The cache key includes the commit hash\./)
    assert.doesNotMatch(shown(html), /The cache key/)
  })

  it('gives words and a status only while it streams, and formats the duration in seconds and minutes', () => {
    assert.equal(reasoningStatus(true), 'running')
    assert.equal(reasoningStatus(), undefined)
    assert.equal(reasoningStatusWords(true), ' (in progress)')
    assert.equal(reasoningStatusWords(false), '')
    assert.deepEqual([0, 4.6, 59, 64, 600, -3].map(formatReasoningDuration), [
      '0s',
      '5s',
      '59s',
      '1m 4s',
      '10m 0s',
      '0s',
    ])
  })
})
