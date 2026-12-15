import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { plan, planStepWords } from './plan-mixins.ts'
import type { PlanStepStatus } from './plan-mixins.ts'
import { trace } from './trace-mixins.tsx'

// Without theme.css the panels move in 0s, as with reduced motion.
async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

const inContext = (element: RemixNode) => <collapsible.Context defaultOpen>{element}</collapsible.Context>

function steps(...statuses: PlanStepStatus[]) {
  return (
    <ol mix={[plan.content(), collapsible.panel()]}>
      {statuses.map((status, index) => (
        <li key={index} mix={plan.step({ status })}>
          <span mix={trace.title()}>Step {index + 1}</span>
          <span mix={trace.status()}>{planStepWords({ status })}</span>
        </li>
      ))}
    </ol>
  )
}

const trigger = <button mix={[plan.trigger(), collapsible.trigger()]}>Plan: key the image cache</button>
const expanded = (row: HTMLElement) => row.querySelector('button')!.getAttribute('aria-expanded')

describe('plan on plain elements', () => {
  it('announces each open and close from the trigger, and stays open when a listener on the row cancels it', async (t) => {
    let cancel = true
    let changes: boolean[] = []
    let listen = onCollapsibleChange((event) => {
      changes.push(event.open)
      if (cancel) event.preventDefault()
    })
    let mount = await mountMixins(
      t,
      <div mix={[plan(), listen]}>
        {trigger}
        {steps('done')}
      </div>,
      { within: inContext, server: true },
    )

    await mount.act(() => mount.element.querySelector('button')!.click())
    await settle(mount.act)
    assert.equal(expanded(mount.element), 'true')
    assert.equal(mount.element.querySelector('ol')!.hidden, false)

    cancel = false
    await mount.act(() => mount.element.querySelector('button')!.click())
    await settle(mount.act)
    assert.equal(expanded(mount.element), 'false')
    assert.equal(mount.element.querySelector('ol')!.hidden, true)
    assert.deepEqual(changes, [false, false])
  })

  it('keeps the plan closed as the reader left it while steps change, also through a moment without steps', async (t) => {
    let row = (...statuses: PlanStepStatus[]) => (
      <div mix={plan()}>
        {statuses.length > 0 ? trigger : <span mix={trace.line({ status: 'running' })}>Planning</span>}
        {statuses.length > 0 ? steps(...statuses) : null}
      </div>
    )
    let mount = await mountMixins(t, row('active', 'pending'), { within: inContext })
    await mount.act(() => mount.element.querySelector('button')!.click())
    await settle(mount.act)

    await mount.update({ element: row('done', 'active') })
    assert.equal(expanded(mount.element), 'false')
    await mount.update({ element: row() })
    assert.equal(mount.element.querySelector('button'), null)
    await mount.update({ element: row('active', 'pending') })
    assert.equal(expanded(mount.element), 'false')
  })

  it('updates a step in place as its status changes', async (t) => {
    let item = (status: PlanStepStatus, streaming: boolean) => <li mix={plan.step({ status, streaming })}>Read</li>
    let mount = await mountMixins(t, item('pending', true))
    let node = mount.element
    let state = () => [node.dataset.planStep, node.dataset.status]

    assert.deepEqual(state(), ['pending', 'pending'])
    await mount.update({ element: item('active', true) })
    assert.deepEqual(state(), ['active', 'running'])
    await mount.update({ element: item('active', false) })
    assert.deepEqual(state(), ['active', undefined])
    await mount.update({ element: item('done', false) })
    assert.deepEqual(state(), ['done', undefined])
    assert.equal(mount.element, node)
  })

  it('resets the list of steps, as the panel and inside one, and lays the action beside the trigger', async (t) => {
    let mount = await mountMixins(
      t,
      <div style="width: 480px" mix={plan()}>
        <div mix={plan.header()}>
          {trigger}
          <div mix={plan.action()}>
            <button>Edit</button>
          </div>
        </div>
        <div mix={[plan.content(), collapsible.panel()]}>
          <p>Why the plan changed.</p>
          <ol>
            <li mix={plan.step({ status: 'done' })}>Read the cache key</li>
          </ol>
        </div>
      </div>,
      { within: inContext },
    )
    let list = mount.element.querySelector('ol')!
    assert.equal(getComputedStyle(list).listStyleType, 'none')
    assert.equal(getComputedStyle(list).paddingInlineStart, '0px')
    assert.equal(getComputedStyle(list).marginBlockStart, '0px')

    let [open, edit] = [...mount.element.querySelectorAll('button')].map((node) => node.getBoundingClientRect())
    assert.ok(edit!.left >= open!.right, 'the action starts after the trigger')
    assert.ok(edit!.top < open!.bottom, 'on the same line')
  })
})
