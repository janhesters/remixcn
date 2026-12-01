import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { Checkpoint } from './checkpoint.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** A thread of four messages with a checkpoint after the second; restoring drops the rest. */
function Thread(handle: Handle<{ restores: string[]; grow: (go: () => void) => void }>) {
  let shown = 4
  handle.props.grow(() => {
    shown = 4
    void handle.update()
  })

  return () => (
    <div>
      <p>Rename the button.</p>
      <p>Renamed it.</p>
      <Checkpoint
        messageId="m2"
        label="Button renamed"
        canRestore={shown > 2}
        onRestore={(id) => {
          handle.props.restores.push(id)
          shown = 2
          void handle.update()
        }}
      />
      {shown > 2 ? <p>Update the docs.</p> : null}
      {shown > 2 ? <p>Updated them.</p> : null}
    </div>
  )
}

describe('Checkpoint in the browser', () => {
  it('restores through its callback, then hands the focus Restore had to the checkpoint and says it restored', async (t) => {
    let restores: string[] = []
    let grow = () => {}
    let { container, act } = mount(t, <Thread restores={restores} grow={(go) => (grow = go)} />)
    await act(() => nextFrame())

    let restore = container.querySelector('button') as HTMLButtonElement
    let checkpoint = container.querySelector('[data-slot="checkpoint"]') as HTMLElement
    let status = checkpoint.querySelector('[role="status"]') as HTMLElement
    assert.equal(restore.disabled, false)
    assert.equal(status.textContent, '')

    restore.focus()
    await act(() => restore.click())
    await act(() => nextFrame())

    assert.deepEqual(restores, ['m2'])
    assert.equal(container.querySelectorAll('p').length, 2)
    assert.equal(container.querySelector('button'), null)
    assert.equal(document.activeElement, checkpoint)
    assert.equal(status.textContent, 'Restored to Button renamed')

    // Once something follows the turn again, Restore comes back and the status clears.
    await act(() => grow())
    assert.ok(container.querySelector('button'))
    assert.equal(status.textContent, '')
  })

  it('leaves focus alone when Restore is pressed without focus', async (t) => {
    let { container, act } = mount(t, <Thread restores={[]} grow={() => {}} />)
    await act(() => nextFrame())
    let outside = document.createElement('button')
    container.append(outside)
    outside.focus()

    await act(() => (container.querySelector('[data-slot="checkpoint"] button') as HTMLButtonElement).click())
    await act(() => nextFrame())

    assert.equal(document.activeElement, outside)
  })
})
