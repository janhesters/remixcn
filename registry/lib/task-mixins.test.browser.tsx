import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { task, taskStatusWords } from './task-mixins.tsx'
import type { TaskStatus } from './task-mixins.tsx'

// Browser tests run without theme.css, so the elements set the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens = '--spacing: 4px; --muted-foreground: rgb(100, 100, 100); --destructive: rgb(200, 0, 0)'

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

const context = (defaultOpen: boolean) => (element: RemixNode) => (
  <collapsible.Context id="task" defaultOpen={defaultOpen}>
    {element}
  </collapsible.Context>
)
const announcing = (element: RemixNode) => (
  <div style={tokens} mix={trace({ announce: true })}>
    {context(true)(element)}
  </div>
)

function line(title: string, status: TaskStatus) {
  return (
    <span mix={trace.line()}>
      <span mix={trace.title()}>{title}</span>
      <span mix={trace.status()}>{taskStatusWords(status)}</span>
    </span>
  )
}

/** A task's row with one step, as a caller writes it. */
function row(title: string, status: TaskStatus, step: TaskStatus = 'done') {
  return (
    <div style={tokens} mix={task({ id: 'tests', status })}>
      <button mix={[task.trigger(), collapsible.trigger()]}>{line(title, status)}</button>
      <ul mix={[task.content(), collapsible.panel()]}>
        <li mix={task.step({ status: step })}>{line('Edited app/page.tsx', step)}</li>
      </ul>
    </div>
  )
}

/** The ticket's own markup: a trigger that holds only its title, without a row around it. */
function bareTrigger(title: string, status: TaskStatus) {
  return <button mix={[task.trigger({ status }), collapsible.trigger()]}>{title}</button>
}

describe('task on plain elements', () => {
  it("hydrates the server's row in place, then opens and closes its list of steps", async (t) => {
    let mount = await mountMixins(t, row('Ran the tests', 'done'), { within: context(false), server: true })
    let button = find<HTMLButtonElement>(mount.element, 'button')
    let steps = find(mount.element, 'ul')

    assert.equal(getComputedStyle(steps).display, 'none', "closed without the theme's reset")
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.equal(getComputedStyle(steps).display, 'flex')

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.ok(steps.hidden && steps.isConnected, 'a closed list stays in the document')
  })

  it('announces each change with an event that bubbles, and keeps the state a listener cancels', async (t) => {
    let cancel = true
    let changes: unknown[] = []
    let mount = await mountMixins(t, row('Ran the tests', 'done'), {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            changes.push([(event.target as Element).closest<HTMLElement>('[data-task-id]')?.dataset.taskId, event.open])
            if (cancel) event.preventDefault()
          })}
        >
          {context(false)(element)}
        </div>
      ),
    })
    let button = find<HTMLButtonElement>(mount.element, 'button')

    await mount.act(() => button.click())
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    cancel = false
    await mount.act(() => button.click())
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(changes, [
      ['tests', true],
      ['tests', true],
    ])
  })

  it("gives the row's and the step's line their status, and reads a change of both once, keeping the button", async (t) => {
    let mount = await mountMixins(t, row('Running the tests', 'running', 'running'), { within: announcing })
    let button = find(mount.element, 'button')
    let region = find(mount.element.parentElement!, '[role="status"]')
    await spoken(mount.act)
    assert.equal(region.textContent, '', 'nothing is read on the first render')

    await mount.update({ element: row('Failed to run the tests', 'error', 'error') })
    await spoken(mount.act)

    assert.equal(find(mount.element, 'button'), button)
    let [own, step] = mount.element.querySelectorAll('[data-slot="trace-line"]')
    assert.equal(getComputedStyle(own!).color, 'rgb(200, 0, 0)')
    assert.equal(getComputedStyle(step!).color, 'rgb(200, 0, 0)')
    assert.deepEqual(region.textContent?.split('. ').sort(), [
      'Edited app/page.tsx (failed)',
      'Failed to run the tests (failed)',
    ])
  })

  it('colors, names and reads a trigger that holds only its title, without a row around it', async (t) => {
    let mount = await mountMixins(t, bareTrigger('Running the tests', 'running'), { within: announcing, server: true })
    let region = find(mount.element.parentElement!, '[role="status"]')
    let chevron = () => getComputedStyle(mount.element, '::after')
    // The chevron's content is a zero-width space, and its alternative text ends the button's name.
    assert.match(chevron().content, /^"(\u200b|\\200b)" \/ " \(in progress\)"$/i)
    assert.equal(chevron().width, '16px', 'the chevron still draws')

    await mount.update({ element: bareTrigger('Running the tests', 'error') })
    await spoken(mount.act)
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')
    assert.match(chevron().content, /^"(\u200b|\\200b)" \/ " \(failed\)"$/i)
    assert.equal(region.textContent, 'Running the tests (failed)')

    await mount.update({ element: bareTrigger('Ran the tests', 'done') })
    await spoken(mount.act)
    assert.equal(getComputedStyle(mount.element).color, 'rgb(100, 100, 100)')
    assert.equal(chevron().content, '""')
    assert.equal(region.textContent, 'Ran the tests')
  })
})
