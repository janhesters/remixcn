import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags, text } from '../../test/html.ts'
import { QueueDemo, QueueExample, QueueSections, scriptedTodos } from './queue.tsx'
import type { QueueTodo } from './queue.tsx'

/** Each button's state and text, in order. */
function buttons(html: string) {
  let names = text(html.replaceAll(/<button[^>]*>/g, '\u0001').replaceAll('</button>', '\u0002'))
    .split('\u0001')
    .slice(1)
    .map((part) => part.split('\u0002')[0].trim())
  return tags(html, 'button').map(({ attributes }, index) => ({
    expanded: attributes.get('aria-expanded'),
    name: names[index],
  }))
}

const todos: QueueTodo[] = [
  { id: 'a', title: 'Write the guide', status: 'completed' },
  { id: 'b', title: 'Fix the focus ring', status: 'in_progress' },
  { id: 'c', title: 'Update the snapshots', status: 'pending' },
]

describe('QueueSections', () => {
  it('splits the todos into what is left and what is done, each with its count', async () => {
    let html = await renderToString(<QueueSections todos={todos} />)

    assert.deepEqual(buttons(html), [
      { expanded: 'true', name: '2 to do' },
      { expanded: 'true', name: '1 completed' },
    ])
    assert.deepEqual(
      tags(html, 'li').map(({ attributes }) => attributes.get('data-todo-status')),
      ['in_progress', 'pending', 'completed'],
    )
  })

  it('says the todo in progress is in progress only while the agent runs', async () => {
    let running = text(await renderToString(<QueueSections todos={todos} running />))
    let stopped = text(await renderToString(<QueueSections todos={todos} />))

    assert.ok(running.includes('Fix the focus ring (in progress)'))
    assert.ok(!stopped.includes('(in progress)'))
  })

  it('leaves out a section without todos, and takes your section titles and open sections', async () => {
    let html = await renderToString(
      <QueueSections
        todos={todos.filter((todo) => todo.status !== 'completed')}
        defaultOpen={[]}
        pendingTitle={(count) => `Noch ${count}`}
        completedTitle={(count) => `${count} erledigt`}
      />,
    )

    assert.deepEqual(buttons(html), [{ expanded: 'false', name: 'Noch 2' }])
    assert.deepEqual(
      tags(html).flatMap((tag) => tag.attributes.get('data-queue-section') ?? []),
      ['pending'],
    )
  })

  it('opens a todo with a description, and keeps a closed section in the document', async () => {
    let html = await renderToString(<QueueExample />)

    assert.deepEqual(buttons(html), [
      { expanded: 'true', name: '3 to do' },
      { expanded: 'false', name: 'Fix the focus ring on the select trigger (in progress)' },
      { expanded: 'false', name: 'Add tests for the combobox' },
      { expanded: 'false', name: '2 completed' },
      { expanded: 'false', name: 'Write the migration guide' },
    ])
    assert.ok(text(html).includes('Add a changeset'))
  })

  it('plays the script with the same IDs, moving each finished todo to the completed section', () => {
    assert.deepEqual(
      scriptedTodos(0).map((todo) => [todo.id, todo.status]),
      [
        ['tokens', 'in_progress'],
        ['cookie', 'pending'],
        ['toggle', 'pending'],
        ['contrast', 'pending'],
      ],
    )
    assert.deepEqual(
      scriptedTodos(2).map((todo) => todo.status),
      ['completed', 'completed', 'in_progress', 'pending'],
    )
    assert.ok(scriptedTodos(4).every((todo) => todo.status === 'completed'))
  })

  it('starts the demo with the finished list and a button to play it again', async () => {
    let html = await renderToString(<QueueDemo />)

    assert.deepEqual(buttons(html), [
      { expanded: 'true', name: '4 completed' },
      { expanded: undefined, name: 'Run again' },
    ])
  })
})
