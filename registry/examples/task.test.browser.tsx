import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { TaskItems } from './task.tsx'
import type { TaskData } from './task.tsx'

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

const searching: TaskData = {
  id: 'find',
  title: 'Finding the project files',
  steps: [{ id: 'search', title: 'Searching for generateMetadata', status: 'running' }],
}
const found: TaskData = {
  id: 'find',
  title: 'Found the project files',
  steps: [
    { id: 'search', title: 'Searched for generateMetadata', status: 'done' },
    { id: 'read', title: 'Read app/page.tsx', status: 'done' },
  ],
}
const updating: TaskData = {
  id: 'update',
  title: 'Updating the page metadata',
  steps: [{ id: 'edit', title: 'Editing app/page.tsx', status: 'running' }],
}

/** Renders the tasks its test passes through `show`, the way streamed data arrives. */
function setup(t: TestContext, first: TaskData[]) {
  let show: (tasks: TaskData[]) => void = () => {}
  let changes: string[] = []
  let vetoed = false

  function Owner(handle: Handle) {
    let tasks = first
    show = (next) => {
      tasks = next
      void handle.update()
    }
    let listen = onCollapsibleChange((event) => {
      changes.push(`${(event.target as Element).closest('[data-task-id]')?.getAttribute('data-task-id')}:${event.open}`)
      if (vetoed) event.preventDefault()
    })
    return () => (
      <div mix={[trace(), listen]}>
        <TaskItems tasks={tasks} />
      </div>
    )
  }

  let result = mount(t, <Owner />)
  return {
    ...result,
    show: (tasks: TaskData[]) => result.act(() => show(tasks)),
    changes,
    veto: (next: boolean) => void (vetoed = next),
  }
}

describe('TaskItems in the browser', () => {
  it('stays open while it runs and closes once it is done, until the reader opens or closes it', async (t) => {
    let { container, act, show, changes } = setup(t, [searching])

    assert.equal(expanded(container, 'Finding the project files'), 'true')

    await show([found])
    await settle(act)
    assert.equal(expanded(container, 'Found the project files'), 'false')

    await act(() => trigger(container, 'Found the project files').click())
    assert.equal(expanded(container, 'Found the project files'), 'true')
    assert.deepEqual(changes, ['find:true'])

    // A new update, with another task ahead of it, keeps the reader's choice.
    await show([updating, found])
    await settle(act)
    assert.equal(expanded(container, 'Found the project files'), 'true')
    assert.equal(expanded(container, 'Updating the page metadata'), 'true')

    // Closing a running task keeps it closed while it goes on running.
    await act(() => trigger(container, 'Updating the page metadata').click())
    await settle(act)
    await show([
      { ...updating, steps: [...updating.steps, { id: 'more', title: 'Editing app/layout.tsx', status: 'running' }] },
      found,
    ])
    await settle(act)
    assert.equal(expanded(container, 'Updating the page metadata'), 'false')
    assert.deepEqual(changes, ['find:true', 'update:false'])
  })

  it('keeps each task and step element by its ID when the list reorders', async (t) => {
    let { container, show } = setup(t, [found, updating])
    let findRow = trigger(container, 'Found the project files').parentElement
    let step = [...container.querySelectorAll('[data-slot="trace-title"]')].find(
      (node) => node.textContent === 'Read app/page.tsx',
    )

    await show([updating, { ...found, steps: [...found.steps].reverse() }])

    assert.equal(trigger(container, 'Found the project files').parentElement, findRow)
    assert.ok(step?.isConnected)
    assert.equal(
      [...container.querySelectorAll('button')].map((button) => button.textContent?.split(' (')[0]).join(' | '),
      'Updating the page metadata | Found the project files',
    )
    let titles = [...findRow!.querySelectorAll('[data-slot="trace-title"]')].map((node) => node.textContent)
    assert.deepEqual(titles, ['Found the project files', 'Read app/page.tsx', 'Searched for generateMetadata'])
  })
  it('keeps a running task open when a listener around the list cancels the close', async (t) => {
    let { container, act, veto } = setup(t, [updating])

    veto(true)
    await act(() => trigger(container, 'Updating the page metadata').click())
    await settle(act)
    assert.equal(expanded(container, 'Updating the page metadata'), 'true')

    veto(false)
    await act(() => trigger(container, 'Updating the page metadata').click())
    await settle(act)
    assert.equal(expanded(container, 'Updating the page metadata'), 'false')
  })
})
