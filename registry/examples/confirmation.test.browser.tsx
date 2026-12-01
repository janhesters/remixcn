import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Confirmation } from './confirmation.tsx'
import type { ConfirmationDecision } from './confirmation.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function button(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.textContent?.trim() === name)
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** An owner that asks about one approval at a time and can move on to the next. */
function Owner(handle: Handle<{ decisions: ConfirmationDecision[]; next: (go: (id: string) => void) => void }>) {
  let approvalId = 'approval-1'
  handle.props.next((id) => {
    approvalId = id
    void handle.update()
  })

  return () => (
    <Confirmation
      approvalId={approvalId}
      title="Run rm -rf dist?"
      description="It deletes the build output."
      onDecision={(decision) => handle.props.decisions.push(decision)}
    />
  )
}

describe('Confirmation in the browser', () => {
  it('enables its buttons once it runs, and sends one decision for presses that come before it renders again', async (t) => {
    let decisions: ConfirmationDecision[] = []
    let { container, act } = mount(t, <Owner decisions={decisions} next={() => {}} />)
    await act(() => nextFrame())

    let approve = button(container, 'Approve')
    let deny = button(container, 'Deny')
    assert.equal(approve.disabled, false)

    await act(() => {
      approve.click()
      approve.click()
      deny.click()
    })

    assert.deepEqual(decisions, [{ approvalId: 'approval-1', approved: true }])
    assert.equal(container.querySelector('[data-slot="item"]')?.getAttribute('data-confirmation'), 'approved')
    assert.equal(container.querySelectorAll('button').length, 0)
    assert.equal(container.querySelector('[role="status"]')?.textContent, 'Approved')
  })

  it('takes a new decision for a new approval id, and shows the earlier answer when its owner asks about an answered one again', async (t) => {
    let decisions: ConfirmationDecision[] = []
    let go: (id: string) => void = () => {}
    let { container, act } = mount(t, <Owner decisions={decisions} next={(set) => (go = set)} />)
    await act(() => nextFrame())

    await act(() => button(container, 'Deny').click())
    await act(() => go('approval-2'))

    assert.equal(container.querySelector('[data-slot="item"]')?.getAttribute('data-confirmation'), 'pending')
    await act(() => button(container, 'Approve').click())
    await act(() => go('approval-1'))

    assert.equal(container.querySelector('[data-slot="item"]')?.getAttribute('data-confirmation'), 'denied')
    assert.equal(container.querySelectorAll('button').length, 0)
    assert.deepEqual(decisions, [
      { approvalId: 'approval-1', approved: false },
      { approvalId: 'approval-2', approved: true },
    ])
  })

  it('hands the focus the button had to the answer, which a screen reader hears from the status', async (t) => {
    let { container, act } = mount(t, <Owner decisions={[]} next={() => {}} />)
    await act(() => nextFrame())

    let deny = button(container, 'Deny')
    deny.focus()
    await act(() => deny.click())
    await act(() => nextFrame())

    let status = container.querySelector('[role="status"]') as HTMLElement
    assert.equal(status.textContent, 'Denied')
    assert.equal(document.activeElement, status)
  })

  it('leaves focus alone when the answer comes from its owner, and sends no decision for it', async (t) => {
    let decisions: ConfirmationDecision[] = []
    let answer: (approved: boolean) => void = () => {}

    function Answered(handle: Handle) {
      let approved: boolean | undefined
      answer = (next) => {
        approved = next
        void handle.update()
      }
      return () => (
        <Confirmation
          approvalId="approval-1"
          title="Run rm -rf dist?"
          approved={approved}
          onDecision={(decision) => decisions.push(decision)}
        />
      )
    }
    let outside = document.createElement('button')
    document.body.append(outside)
    t.after(() => outside.remove())
    let { container, act } = mount(t, <Answered />)
    await act(() => nextFrame())

    outside.focus()
    await act(() => answer(true))

    assert.equal(container.querySelector('[role="status"]')?.textContent, 'Approved')
    assert.equal(document.activeElement, outside)
    assert.deepEqual(decisions, [])
  })

  it('sends nothing while disabled', async (t) => {
    let decisions: ConfirmationDecision[] = []
    let { container, act } = mount(
      t,
      <Confirmation
        approvalId="a"
        title="Run rm -rf dist?"
        disabled
        onDecision={(decision) => decisions.push(decision)}
      />,
    )
    await act(() => nextFrame())

    let approve = button(container, 'Approve')
    assert.equal(approve.disabled, true)
    await act(() => approve.dispatchEvent(new MouseEvent('click', { bubbles: true })))
    assert.deepEqual(decisions, [])
  })
})
