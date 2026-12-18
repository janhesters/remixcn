import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { slots, tags, text } from '../../test/html.ts'
import { trace } from '../ui/trace.tsx'
import { SubagentDemo, SubagentDetails, SubagentExample, SubagentItems, scriptedRun } from './subagent.tsx'

/** Each button's state and text, in order. */
function buttons(html: string) {
  let names = text(html.replaceAll(/<button[^>]*>/g, '\u0001').replaceAll('</button>', '\u0002'))
    .split('\u0001')
    .slice(1)
    .map((part) => part.split('\u0002')[0].trim())
  return tags(html, 'button').map(({ attributes }, index) => ({
    expanded: attributes.get('aria-expanded'),
    name: names[index],
  }))
}

describe('Subagent', () => {
  it('renders done, failed and cancelled runs in words, with nested runs and calls with output as rows', async () => {
    let html = await renderToString(<SubagentExample />)

    assert.deepEqual(buttons(html), [
      { expanded: 'true', name: 'Ran the research agent 48s' },
      { expanded: 'false', name: 'Ran sed -n 13,15p scripts/optimize-images.ts' },
      { expanded: 'true', name: 'Ran the history agent 12s' },
      { expanded: 'true', name: 'Failed to run the benchmark agent 3s (failed)' },
      { expanded: 'false', name: 'Failed to run pnpm bench (failed)' },
      { expanded: 'true', name: 'Running the docs agent Cancelled' },
    ])
    assert.deepEqual(
      tags(html).flatMap((tag) => tag.attributes.get('data-subagent') ?? []),
      ['research', 'history', 'benchmark', 'docs'],
    )
  })

  it('shows the task, the model and the tools, and the result', async () => {
    let html = await renderToString(<SubagentExample />)
    let content = text(html)

    assert.ok(content.includes('example/research-model'))
    assert.ok(content.includes('runCommand'))
    assert.ok(content.includes('Find out why image optimization reruns on every deploy.'))
    assert.ok(content.includes('The cache is keyed on the commit SHA.'))
    assert.ok(content.includes('Searching the image docs Cancelled'))
    assert.equal(slots(html, 'badge').length, 2)
  })

  it('renders a run without details, calls or a result as a line', async () => {
    let html = await renderToString(
      <div mix={trace()}>
        <SubagentItems steps={[{ type: 'subagent', id: 'r', title: 'Running the review agent', status: 'running' }]} />
      </div>,
    )

    assert.equal(tags(html, 'button').length, 0)
    assert.ok(text(html).includes('Running the review agent (in progress)'))
  })

  it('writes one run from its roles, with its model, tool, task, call and result', async () => {
    let html = await renderToString(<SubagentDetails />)

    assert.deepEqual(buttons(html), [{ expanded: 'true', name: 'Ran the review agent 21s' }])
    assert.equal(slots(html, 'badge').length, 2)
    for (let part of ['Check the cache change', 'Read scripts/optimize-images.ts', 'The new key only changes']) {
      assert.ok(text(html).includes(part), part)
    }
  })

  it('plays the script with the same IDs, and cancels the running call and the run when stopped', () => {
    let first = scriptedRun(0)
    assert.equal(first.status, 'running')
    assert.deepEqual(
      first.steps?.map((step) => [step.id, step.title, step.status]),
      [['step-0', 'Running grep -rn cacheKey scripts', 'running']],
    )
    assert.equal(first.result, undefined)

    let stopped = scriptedRun(1, true)
    assert.equal(stopped.status, 'cancelled')
    assert.deepEqual(
      stopped.steps?.map((step) => step.status),
      ['done', 'cancelled'],
    )

    let finished = scriptedRun(3)
    assert.equal(finished.title, 'Ran the research agent')
    assert.equal(finished.status, 'done')
    assert.equal(finished.steps?.length, 3)
    assert.ok(finished.result)
  })

  it('starts the demo with the finished run and a button to play it again', async () => {
    let html = await renderToString(<SubagentDemo />)

    assert.equal(buttons(html)[0].name, 'Ran the research agent')
    assert.equal(buttons(html).at(-1)?.name, 'Run again')
  })
})
