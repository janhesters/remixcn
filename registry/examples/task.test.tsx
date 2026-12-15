import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { slots, tags, text } from '../../test/html.ts'
import { TaskDemo, TaskExample, TaskItems, getTaskStatus, scriptedTasks } from './task.tsx'
import type { TaskData, TaskStatus } from './task.tsx'

function steps(...statuses: TaskStatus[]) {
  return statuses.map((status, index) => ({ id: String(index), title: `Step ${index}`, status }))
}

/** Each button's state and text, as a screen reader meets it, in order. */
function triggers(html: string) {
  let names = text(html.replaceAll(/<button[^>]*>/g, '\u0001').replaceAll('</button>', '\u0002'))
    .split('\u0001')
    .slice(1)
    .map((part) => part.split('\u0002')[0].trim())
  return tags(html, 'button').map(({ attributes }, index) => ({
    expanded: attributes.get('aria-expanded'),
    name: names[index],
  }))
}

describe('Task', () => {
  it('takes its status from its steps: failed, then running, then cancelled, else done', () => {
    assert.equal(getTaskStatus({ steps: steps('done', 'error', 'running') }), 'error')
    assert.equal(getTaskStatus({ steps: steps('done', 'running', 'cancelled') }), 'running')
    assert.equal(getTaskStatus({ steps: steps('done', 'cancelled') }), 'cancelled')
    assert.equal(getTaskStatus({ steps: steps('done', 'done') }), 'done')
    assert.equal(getTaskStatus({ steps: [] }), 'running')
    assert.equal(getTaskStatus({ steps: steps('running'), status: 'cancelled' }), 'cancelled')
  })

  it('renders each status in words on the server, with only the running task open', async () => {
    let html = await renderToString(<TaskExample />)

    assert.deepEqual(triggers(html), [
      { expanded: 'false', name: 'Found the project files' },
      { expanded: 'false', name: 'Failed to update the page metadata (failed)' },
      { expanded: 'false', name: 'Optimizing the Open Graph image Cancelled' },
      { expanded: 'true', name: 'Running the metadata tests (in progress)' },
    ])
    assert.deepEqual(
      tags(html).flatMap((tag) => tag.attributes.get('data-task-status') ?? []),
      ['done', 'error', 'cancelled', 'running'],
    )
  })

  it('keeps the steps of closed tasks in the document, hidden, and links a step that has an href', async () => {
    let html = await renderToString(<TaskExample />)
    let panels = slots(html, 'trace-content')

    assert.deepEqual(
      panels.map((panel) => panel.has('hidden')),
      [true, true, true, false],
    )
    assert.deepEqual(
      tags(html, 'a').map((link) => link.attributes.get('href')),
      ['#app-layout', '#app-page'],
    )
    assert.ok(text(html).includes('Failed to edit app/page.tsx (failed)'))
    assert.ok(text(html).includes('Running the end-to-end tests (in progress)'))
  })

  it('renders your tasks, with your words for a cancelled one', async () => {
    let tasks: TaskData[] = [
      { id: 'a', title: 'Übersetzen', steps: [{ id: 's', title: 'Datei lesen', status: 'cancelled' }] },
    ]
    let html = await renderToString(<TaskItems tasks={tasks} cancelledLabel="Abgebrochen" />)

    assert.deepEqual(triggers(html), [{ expanded: 'false', name: 'Übersetzen Abgebrochen' }])
    assert.ok(text(html).includes('Datei lesen Abgebrochen'))
  })

  it('plays the script tick by tick, keyed by the same IDs, and cancels the running step when stopped', () => {
    let first = scriptedTasks(1)
    assert.deepEqual(
      first.map((task) => [task.id, task.title, task.steps.map((step) => [step.id, step.title, step.status])]),
      [['find', 'Finding the project files', [['find-0', 'Searching for generateMetadata', 'running']]]],
    )

    let middle = scriptedTasks(5)
    assert.deepEqual(
      middle.map((task) => [task.title, getTaskStatus(task)]),
      [
        ['Found the project files', 'done'],
        ['Updating the page metadata', 'running'],
      ],
    )
    assert.deepEqual(
      middle[1].steps.map((step) => [step.id, step.status]),
      [['update-0', 'running']],
    )

    let stopped = scriptedTasks(5, true)
    assert.equal(getTaskStatus(stopped[1]), 'cancelled')
    assert.equal(getTaskStatus(stopped[0]), 'done')

    let finished = scriptedTasks(7)
    assert.deepEqual(
      finished.map((task) => [task.title, getTaskStatus(task)]),
      [
        ['Found the project files', 'done'],
        ['Updated the page metadata', 'done'],
      ],
    )
  })

  it('starts the demo with the finished run and a button to play it again', async () => {
    let html = await renderToString(<TaskDemo />)

    assert.deepEqual(triggers(html), [
      { expanded: 'false', name: 'Found the project files' },
      { expanded: 'false', name: 'Updated the page metadata' },
      { expanded: undefined, name: 'Run again' },
    ])
    assert.equal(slots(html, 'trace-announcer').length, 0, 'the list adds its live region once its script runs')
  })
})
