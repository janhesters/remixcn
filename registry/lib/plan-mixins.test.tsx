import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, text } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { plan, planProgress, planStepWords } from './plan-mixins.ts'
import { trace } from './trace-mixins.tsx'

describe('Plan helpers', () => {
  it('say how far the plan got and where a step stands, also one left active once the stream stopped', () => {
    assert.equal(planProgress([{ status: 'done' }, { status: 'active' }, { status: 'pending' }]), '1 of 3 done')
    assert.equal(planProgress([]), '0 of 0 done')
    assert.equal(planStepWords({ status: 'done', streaming: true }), '')
    assert.equal(planStepWords({ status: 'active' }), ' (in progress)')
    assert.equal(planStepWords({ status: 'active', streaming: false }), ' (not finished)')
    assert.equal(planStepWords({ status: 'pending', streaming: false }), ' (not started)')
  })
})

describe('plan on the server', () => {
  it('keeps a closed plan as a native button and an ordered list that is in the page, hidden', async () => {
    let html = await renderToString(
      <collapsible.Context id="cache">
        <div mix={plan()}>
          <button mix={[plan.trigger(), collapsible.trigger()]}>Plan: key the image cache</button>
          <ol mix={[plan.content(), collapsible.panel()]}>
            <li mix={plan.step({ status: 'active', streaming: false })}>
              <span mix={trace.title()}>Read the cache key</span>
              <span mix={trace.status()}>{planStepWords({ status: 'active', streaming: false })}</span>
            </li>
          </ol>
        </div>
      </collapsible.Context>,
    )

    let trigger = attributes(html, 'slot:plan-trigger')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'false')
    let content = attributes(html, 'ol')
    assert.equal(content.get('data-slot'), 'plan-content')
    assert.equal(content.get('id'), 'cache-panel')
    assert.ok(content.has('hidden'))
    let step = attributes(html, 'li')
    assert.equal(step.get('data-plan-step'), 'active')
    assert.equal(step.has('data-status'), false, 'a step left active no longer runs')
    assert.match(text(html), /Read the cache key\s*\(not finished\)/)
  })
})
