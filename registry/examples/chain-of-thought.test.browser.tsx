import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { collapsibleChangeType } from '#remixcn/ui/collapsible.tsx'
import { Trace } from '#remixcn/ui/trace.tsx'

import { ChainOfThought, ChainOfThoughtContent, ChainOfThoughtHeader, ChainOfThoughtStep } from './chain-of-thought.tsx'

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

function summary(container: HTMLElement) {
  let button = container.querySelector<HTMLButtonElement>('[data-slot="chain-of-thought-header"]')
  if (!button) throw new Error('No summary trigger')
  return button
}

describe('Chain of Thought in the browser', () => {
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
          <ChainOfThought defaultOpen onOpenChange={(open) => changes.push(open)}>
            <ChainOfThoughtHeader>Researched in 1 step</ChainOfThoughtHeader>
            <ChainOfThoughtContent>
              <ChainOfThoughtStep label="Read the build log" />
            </ChainOfThoughtContent>
          </ChainOfThought>
        </Trace>
      </div>,
    )

    await act(() => summary(container).click())
    await settle(act)
    assert.equal(summary(container).getAttribute('aria-expanded'), 'true')
    assert.deepEqual(changes, [])

    cancel = false
    await act(() => summary(container).click())
    await settle(act)
    assert.equal(summary(container).getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false])
  })

  it("counts a bare image as a step's detail, so the step opens to show it", async (t) => {
    let { container } = mount(
      t,
      <Trace>
        <ChainOfThought defaultOpen>
          <ChainOfThoughtHeader>Researched in 1 step</ChainOfThoughtHeader>
          <ChainOfThoughtContent>
            <ChainOfThoughtStep label="Charted the last five deploys" defaultOpen>
              <img alt="Deploy time per phase" width="16" height="16" />
            </ChainOfThoughtStep>
          </ChainOfThoughtContent>
        </ChainOfThought>
      </Trace>,
    )

    assert.equal(summary(container).getAttribute('aria-expanded'), 'true')
    let step = container.querySelector('[data-slot="chain-of-thought-step-row"]')
    assert.ok(step, 'the step with an image is a row that opens')
    assert.equal(step.querySelector('button')?.getAttribute('aria-expanded'), 'true')
    assert.ok(step.querySelector('img[alt="Deploy time per phase"]'))
  })

  it('counts a bare image in the summary alone as content', async (t) => {
    let { container } = mount(
      t,
      <Trace>
        <ChainOfThought defaultOpen>
          <ChainOfThoughtHeader>Researched in 1 step</ChainOfThoughtHeader>
          <ChainOfThoughtContent>
            <img alt="The deploy phases as a chart" width="16" height="16" />
          </ChainOfThoughtContent>
        </ChainOfThought>
      </Trace>,
    )

    assert.equal(summary(container).getAttribute('aria-expanded'), 'true')
    assert.ok(container.querySelector('[data-slot="chain-of-thought-content"] img'))
  })
})
