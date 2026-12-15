import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, text } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { subagent, subagentStatuses, subagentStatusWords } from './subagent-mixins.tsx'
import type { SubagentStatus } from './subagent-mixins.tsx'

function row(status: SubagentStatus, defaultOpen: boolean) {
  return renderToString(
    <collapsible.Context id="run" defaultOpen={defaultOpen}>
      <div mix={subagent({ status })}>
        <button mix={[subagent.trigger(), collapsible.trigger()]}>
          <span mix={trace.line()}>
            <span mix={trace.title()}>Research</span>
            <span mix={trace.status()}>{subagentStatusWords(status)}</span>
          </span>
        </button>
        <div mix={[subagent.content(), collapsible.panel()]}>
          <div mix={subagent.details()}>
            <span mix={subagent.tool()}>readFile</span>
          </div>
          <p>The cache key changed.</p>
        </div>
      </div>
    </collapsible.Context>,
  )
}

describe('subagent on the server', () => {
  it('gives a row the Trace status of each state, and says running and failed in words', async () => {
    let seen = []
    for (let status of subagentStatuses) {
      let node = slots(await row(status, true), 'trace')[0]
      seen.push([node?.get('data-subagent-status'), node?.get('data-status'), subagentStatusWords(status)])
    }

    assert.deepEqual(seen, [
      ['running', 'running', ' (in progress)'],
      ['done', undefined, ''],
      ['error', 'error', ' (failed)'],
      ['cancelled', undefined, ''],
    ])
  })

  it('wires the trigger to the detail, and keeps a closed detail in the HTML, hidden', async () => {
    let open = await row('done', true)
    let button = attributes(open, 'button')
    assert.equal(button.get('data-slot'), 'subagent-trigger')
    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('aria-expanded'), 'true')
    assert.equal(button.get('aria-controls'), attributes(open, 'slot:subagent-content').get('id'))

    let closed = await row('done', false)
    assert.ok(attributes(closed, 'slot:subagent-content').has('hidden'))
    assert.match(text(closed), /The cache key changed\./)
    assert.doesNotMatch(shown(closed), /The cache key changed\./)
  })
})
