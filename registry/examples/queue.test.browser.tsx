import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '../ui/collapsible.tsx'
import { queue, QueueSections } from './queue.tsx'
import type { QueueTodo } from './queue.tsx'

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

/** Lets a closing panel finish and render once more. Without theme.css, panels move in 0s. */
async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

function trigger(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.textContent?.startsWith(name))
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

function expanded(root: ParentNode, name: string) {
  return trigger(root, name).getAttribute('aria-expanded')
}

const focus: QueueTodo = {
  id: 'focus',
  title: 'Fix the focus ring',
  description: 'It is clipped by the field.',
  status: 'pending',
}
const tests: QueueTodo = { id: 'tests', title: 'Add tests', description: 'Typing and clearing.', status: 'pending' }
const guide: QueueTodo = { id: 'guide', title: 'Write the guide', status: 'completed' }

function setup(t: TestContext, first: QueueTodo[]) {
  let show: (todos: QueueTodo[], running?: boolean) => void = () => {}
  let changes: string[] = []
  let vetoed = false

  function Owner(handle: Handle) {
    let todos = first
    let running = true
    show = (next, nextRunning = true) => {
      todos = next
      running = nextRunning
      void handle.update()
    }
    let listen = onCollapsibleChange((event) => {
      let target = event.target as Element
      let name = target.closest('[data-todo-id]')?.getAttribute('data-todo-id')
      changes.push(
        `${name ?? target.closest('[data-queue-section]')?.getAttribute('data-queue-section')}:${event.open}`,
      )
      if (vetoed) event.preventDefault()
    })
    return () => (
      <div mix={[queue(), listen]}>
        <QueueSections todos={todos} running={running} />
      </div>
    )
  }

  let result = mount(t, <Owner />)
  return {
    ...result,
    show: (todos: QueueTodo[], running?: boolean) => result.act(() => show(todos, running)),
    changes,
    veto: (next: boolean) => void (vetoed = next),
  }
}

describe('QueueSections in the browser', () => {
  it("keeps a todo's open description and a closed section while the list updates and reorders", async (t) => {
    let { container, act, show, changes } = setup(t, [focus, tests, guide])

    await act(() => trigger(container, 'Fix the focus ring').click())
    await act(() => trigger(container, '1 completed').click())
    await settle(act)
    let focusRow = trigger(container, 'Fix the focus ring')

    await show([
      tests,
      { ...focus, status: 'in_progress' },
      guide,
      { id: 'changeset', title: 'Add a changeset', status: 'completed' },
    ])
    await settle(act)

    assert.equal(trigger(container, 'Fix the focus ring'), focusRow)
    assert.equal(expanded(container, 'Fix the focus ring'), 'true')
    assert.equal(expanded(container, 'Add tests'), 'false')
    assert.equal(expanded(container, '2 completed'), 'false')
    assert.deepEqual(
      [...container.querySelectorAll('[data-queue-section="pending"] [data-slot="trace-title"]')].map(
        (node) => node.textContent,
      ),
      ['2 to do', 'Add tests', 'Fix the focus ring'],
    )
    assert.deepEqual(changes, ['focus:true', 'completed:false'])
  })

  it('moves a finished todo to the completed section and drops the section once nothing is left', async (t) => {
    let { container, show } = setup(t, [{ ...focus, status: 'in_progress' }, guide])

    assert.equal(
      trigger(container, 'Fix the focus ring').closest('[data-todo-id]')?.getAttribute('data-status'),
      'running',
    )

    await show([{ ...focus, status: 'completed' }, guide], false)

    assert.equal(container.querySelector('[data-queue-section="pending"]'), null)
    assert.equal(expanded(container, '2 completed'), 'true')
    assert.ok(container.querySelector('[data-queue-section="completed"]')?.textContent?.includes('Fix the focus ring'))
  })

  it('keeps an open, focused todo open and focused when it moves to the completed section', async (t) => {
    let { container, act, show } = setup(t, [{ ...focus, status: 'in_progress' }, tests, guide])

    await act(() => trigger(container, 'Fix the focus ring').click())
    await settle(act)
    trigger(container, 'Fix the focus ring').focus()

    await show([tests, guide, { ...focus, status: 'completed' }])
    await settle(act)

    let moved = trigger(container, 'Fix the focus ring')
    assert.ok(moved.closest('[data-queue-section="completed"]'))
    assert.equal(moved.getAttribute('aria-expanded'), 'true')
    assert.equal(document.activeElement, moved)
    assert.ok(moved.closest('[data-todo-id]')?.textContent?.includes('It is clipped by the field.'))
    assert.equal(expanded(container, 'Add tests'), 'false')
  })

  it("moves focus to the completed section's row when a focused todo moves into it while it's closed", async (t) => {
    let { container, act, show } = setup(t, [{ ...focus, status: 'in_progress' }, guide])

    await act(() => trigger(container, '1 completed').click())
    await settle(act)
    trigger(container, 'Fix the focus ring').focus()

    await show([{ ...focus, status: 'completed' }, guide, tests])
    await settle(act)

    assert.equal(document.activeElement, trigger(container, '2 completed'))
    assert.equal(expanded(container, '2 completed'), 'false')
  })
  it('keeps a description as it is when a listener around the list cancels the change', async (t) => {
    let { container, act, veto } = setup(t, [focus, guide])

    veto(true)
    await act(() => trigger(container, 'Fix the focus ring').click())
    await settle(act)
    assert.equal(expanded(container, 'Fix the focus ring'), 'false')

    veto(false)
    await act(() => trigger(container, 'Fix the focus ring').click())
    await settle(act)
    assert.equal(expanded(container, 'Fix the focus ring'), 'true')
  })
})
