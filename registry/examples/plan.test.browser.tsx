import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { collapsibleChangeType } from '#remixcn/ui/collapsible.tsx'
import { Trace } from '#remixcn/ui/trace.tsx'

import { Plan, PlanContent, PlanHeader, PlanStep, PlanTitle } from './plan.tsx'

// Without theme.css the panels move in 0s, as with reduced motion.
function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

function trigger(container: HTMLElement) {
  let button = container.querySelector<HTMLButtonElement>('[data-slot="plan-trigger"]')
  if (!button) throw new Error('No plan trigger')
  return button
}

describe('Plan in the browser', () => {
  it('stays open when a surrounding listener cancels closing, and closes once nothing cancels it', async (t) => {
    let cancel = true
    let changes: boolean[] = []
    let { container, act } = mount(
      t,
      <div
        mix={on(collapsibleChangeType, (event) => {
          if (cancel) event.preventDefault()
        })}
      >
        <Trace>
          <Plan defaultOpen onOpenChange={(open) => changes.push(open)}>
            <PlanHeader>
              <PlanTitle>Plan: key the image cache</PlanTitle>
            </PlanHeader>
            <PlanContent>
              <PlanStep status="done">Read the cache config</PlanStep>
            </PlanContent>
          </Plan>
        </Trace>
      </div>,
    )

    await act(() => trigger(container).click())
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    assert.deepEqual(changes, [])

    cancel = false
    await act(() => trigger(container).click())
    await settle(act)
    assert.equal(trigger(container).getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false])
  })

  it('counts a bare image as the plan content, so the plan opens to show it', async (t) => {
    let { container } = mount(
      t,
      <Trace>
        <Plan defaultOpen>
          <PlanHeader>
            <PlanTitle>Plan: key the image cache</PlanTitle>
          </PlanHeader>
          <PlanContent>
            <img alt="The plan as a diagram" width="16" height="16" />
          </PlanContent>
        </Plan>
      </Trace>,
    )

    assert.equal(trigger(container).getAttribute('aria-expanded'), 'true')
    assert.ok(container.querySelector('[data-slot="plan-content"] img[alt="The plan as a diagram"]'))
  })
})
