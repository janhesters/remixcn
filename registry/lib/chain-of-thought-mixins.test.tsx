import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, tags, text } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { chainOfThought, chainOfThoughtStatusWords } from './chain-of-thought-mixins.ts'

function summary(defaultOpen: boolean) {
  return renderToString(
    <collapsible.Context id="research" defaultOpen={defaultOpen}>
      <div mix={chainOfThought({ status: 'error' })}>
        <button mix={[chainOfThought.header(), collapsible.trigger()]}>Researched in 2 steps, 1 failed</button>
        <ol mix={[chainOfThought.content(), collapsible.panel()]}>
          <li mix={chainOfThought.step({ status: 'done' })}>
            <span mix={trace.line()}>Read the build log</span>
          </li>
          <li mix={chainOfThought.step({ status: 'error' })}>
            <span mix={trace.line()}>
              Failed to search the web<span mix={trace.status()}>{chainOfThoughtStatusWords('error')}</span>
            </span>
          </li>
        </ol>
      </div>
    </collapsible.Context>,
  )
}

describe('chainOfThought on the server', () => {
  it("keeps the caller's button, list and items, with each status on its row and none on work that is done", async () => {
    let html = await summary(true)

    assert.equal(attributes(html, 'button').get('data-slot'), 'chain-of-thought-header')
    assert.equal(attributes(html, 'button').get('type'), 'button')
    assert.equal(attributes(html, 'button').get('aria-expanded'), 'true')
    assert.equal(attributes(html, 'button').get('aria-controls'), attributes(html, 'ol').get('id'))
    assert.deepEqual(
      slots(html, 'trace').map((row) => row.get('data-status')),
      ['error', undefined, 'error'],
    )
    assert.equal(tags(html, 'li').length, 2)
  })

  it('writes the steps of a closed summary into the HTML, hidden', async () => {
    let html = await summary(false)

    assert.equal(attributes(html, 'button').get('aria-expanded'), 'false')
    assert.ok(attributes(html, 'ol').has('hidden'))
    assert.match(text(html), /Read the build log.*Failed to search the web \(failed\)/)
    assert.doesNotMatch(shown(html), /Read the build log/)
  })

  it('gives words only to work that is not done', () => {
    assert.equal(chainOfThoughtStatusWords('running'), ' (in progress)')
    assert.equal(chainOfThoughtStatusWords('done'), '')
    assert.equal(chainOfThoughtStatusWords(), '')
  })
})
