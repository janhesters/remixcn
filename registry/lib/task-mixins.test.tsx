import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { task, taskStatusWords } from './task-mixins.tsx'

describe('task on the server', () => {
  it("writes a row's status and ID, a closed list of steps hidden in the page, and each step's status", async () => {
    let html = await renderToString(
      <collapsible.Context id="tests">
        <div mix={task({ id: 'tests', status: 'cancelled' })}>
          <button mix={[task.trigger(), collapsible.trigger()]}>Running the tests</button>
          <ul mix={[task.content(), collapsible.panel()]}>
            <li mix={task.step({ status: 'error' })}>Failed to run the unit tests</li>
          </ul>
        </div>
      </collapsible.Context>,
    )
    let [row] = tags(html, 'div')
    let [button] = tags(html, 'button')
    let [list] = tags(html, 'ul')
    let [step] = tags(html, 'li')

    assert.equal(row.attributes.get('data-task-id'), 'tests')
    assert.equal(row.attributes.get('data-task-status'), 'cancelled')
    assert.ok(!row.attributes.has('data-status'), 'cancelled work has no Trace status')
    assert.equal(button.attributes.get('aria-expanded'), 'false')
    assert.ok(list.attributes.has('hidden'))
    assert.equal(list.attributes.get('role'), 'list')
    assert.equal(step.attributes.get('data-step-status'), 'error')
    assert.equal(step.attributes.get('data-status'), 'error')
    assert.match(html, /Failed to run the unit tests/)
  })

  it("ends the name of a trigger that holds only its title with its status, and keeps the caller's own name", async () => {
    let failed = await renderToString(
      <button mix={task.trigger({ status: 'error' })} aria-label="Retry the build">
        Read the build log
      </button>,
    )
    let [button] = tags(failed, 'button')
    assert.equal(button.attributes.get('data-task-status'), 'error')
    assert.equal(button.attributes.get('aria-label'), 'Retry the build')
    assert.match(failed, />Read the build log<\/button>/)
    // The chevron's content is a zero-width space, and its alternative text ends the name.
    assert.match(failed, /\[data-task-status="error"\]::after\s*\{\s*content: "\\200B" \/ " \(failed\)"/)
    assert.match(failed, /\[data-task-status="running"\]::after\s*\{\s*content: "\\200B" \/ " \(in progress\)"/)
    assert.doesNotMatch(failed, /\[data-task-status="(done|cancelled)"\]::after/)
  })

  it('gives hidden words only to running and failed work', () => {
    assert.deepEqual(
      (['running', 'error', 'done', 'cancelled', undefined] as const).map((status) => taskStatusWords(status)),
      [' (in progress)', ' (failed)', '', '', ''],
    )
  })
})
