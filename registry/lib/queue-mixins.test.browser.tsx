import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { queue, queueStatusWords } from './queue-mixins.tsx'
import type { QueueTodoStatus } from './queue-mixins.tsx'

type Act = (fn: () => unknown) => Promise<void>

async function settle(act: Act) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

/** Waits for the live region: a list batches its lines in a microtask, and the announcer writes in a task. */
async function spoken(act: Act) {
  for (let i = 0; i < 2; i++) await act(() => new Promise((resolve) => setTimeout(resolve)))
}

function find<Node extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) {
  let found = root.querySelector<Node>(selector)
  if (!found) throw new Error(`No ${selector}`)
  return found
}

function todo(status: QueueTodoStatus, running: boolean) {
  return (
    <collapsible.Context key="ring" id="ring">
      <li mix={queue.item({ id: 'ring', status, running })}>
        <button mix={[queue.trigger(), collapsible.trigger()]}>
          <span mix={trace.line()}>
            <span mix={trace.title()}>Fix the focus ring</span>
            <span mix={trace.status()}>{queueStatusWords({ status, running })}</span>
          </span>
        </button>
        <div mix={[queue.description(), collapsible.panel()]}>It is clipped by the field.</div>
      </li>
    </collapsible.Context>
  )
}

interface ListOptions {
  status?: QueueTodoStatus
  running?: boolean
  announce?: boolean
  /** Whether the completed section starts open. */
  completedOpen?: boolean
}

/** A list with one todo that moves between two sections, as a caller writes it. */
function list({ status = 'in_progress', running = true, announce, completedOpen = true }: ListOptions = {}) {
  let section = (name: string, open: boolean, children: RemixNode) => (
    <collapsible.Context key={name} id={name} defaultOpen={open}>
      <div mix={queue.section({ name })}>
        <button mix={[queue.trigger(), collapsible.trigger()]}>{name}</button>
        <ul mix={[queue.content(), collapsible.panel()]}>{children}</ul>
      </div>
    </collapsible.Context>
  )
  return (
    <div mix={queue({ announce })}>
      {section('pending', true, status === 'completed' ? null : todo(status, running))}
      {section('completed', completedOpen, status === 'completed' ? todo(status, running) : null)}
    </div>
  )
}

const item = '[data-todo-id="ring"]'

describe('queue on plain elements', () => {
  it("hydrates the server's list in place, then opens a todo's description and closes its section", async (t) => {
    let mount = await mountMixins(t, list(), { server: true })
    let trigger = find(mount.element, `${item} > button`)
    let section = find(mount.element, '[data-queue-section="pending"]')

    await mount.act(() => trigger.click())
    await settle(mount.act)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.ok(!find(mount.element, `${item} > div`).hidden)

    let todos = find(section, 'ul')
    assert.equal(getComputedStyle(todos).display, 'flex')
    await mount.act(() => find(section, ':scope > button').click())
    await settle(mount.act)
    assert.equal(getComputedStyle(todos).display, 'none', "closed without the theme's reset")
    assert.ok(todos.contains(trigger), 'a closed section stays in the document')
  })

  it("bubbles a todo's change through its section, which a listener may cancel", async (t) => {
    let cancel = true
    let changes: unknown[] = []
    let mount = await mountMixins(t, list(), {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            let target = event.target as Element
            changes.push([
              target.closest<HTMLElement>('[data-queue-section]')?.dataset.queueSection,
              target.closest<HTMLElement>('[data-todo-id]')?.dataset.todoId,
              event.open,
            ])
            if (cancel) event.preventDefault()
          })}
        >
          {element}
        </div>
      ),
    })
    let trigger = find(mount.element, `${item} > button`)

    await mount.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    cancel = false
    await mount.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    await mount.act(() => find(mount.element, '[data-queue-section="pending"] > button').click())
    assert.deepEqual(changes, [
      ['pending', 'ring', true],
      ['pending', 'ring', true],
      ['pending', undefined, false],
    ])
  })

  it('moves keyboard focus with a todo to its new section, or to its row while that is closed', async (t) => {
    for (let completedOpen of [true, false]) {
      let mount = await mountMixins(t, list({ completedOpen }))
      find(mount.element, `${item} > button`).focus()

      await mount.update({ element: list({ status: 'completed', completedOpen }) })
      await settle(mount.act)

      let completed = find(mount.element, '[data-queue-section="completed"]')
      assert.equal(
        document.activeElement,
        find(completed, completedOpen ? `${item} > button` : ':scope > button'),
        `the completed section is ${completedOpen ? 'open' : 'closed'}`,
      )
      await mount.unmount()
    }
  })

  it('leaves focus where the reader moved it while the list updates', async (t) => {
    let mount = await mountMixins(t, list())
    let row = find(mount.element, '[data-queue-section="completed"] > button')
    row.focus()

    await mount.update({ element: list({ status: 'completed' }) })
    await settle(mount.act)
    assert.equal(document.activeElement, row)
  })

  it('reads a todo that starts and stops once, and nothing on the first render', async (t) => {
    let mount = await mountMixins(t, list({ status: 'pending', announce: true }))
    let region = find(mount.element, '[role="status"]')
    await spoken(mount.act)
    assert.equal(region.textContent, '')

    await mount.update({ element: list({ announce: true }) })
    await spoken(mount.act)
    assert.equal(find(mount.element, item).dataset.status, 'running')
    assert.equal(region.textContent, 'Fix the focus ring (in progress)')

    await mount.update({ element: list({ running: false, announce: true }) })
    await spoken(mount.act)
    assert.equal(region.textContent, 'Fix the focus ring')
  })
})
