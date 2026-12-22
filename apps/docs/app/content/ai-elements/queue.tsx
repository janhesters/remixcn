import * as examples from '../../../../../registry/examples/queue.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/queue installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { queue, QueueSections } from '#remixcn/components/queue.tsx'
import type { QueueTodo } from '#remixcn/components/queue.tsx'

interface TodosProps {
  todos: QueueTodo[]
  /** Whether the agent still works on the list. */
  running: boolean
}

export const Todos = clientEntry(import.meta.url, function Todos(handle: Handle<TodosProps>) {
  return () => (
    <div mix={queue({ announce: true })}>
      <QueueSections todos={handle.props.todos} running={handle.props.running} />
    </div>
  )
})`

export const page = componentPage({
  name: 'queue',
  keywords: ['todo', 'todos', 'to do', 'completed', 'agent', 'trace', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        An agent's todo list, in a To do and a Completed section, each with its count. You render the list, and{' '}
        <Code>QueueSections</Code> renders its sections from data. The AI SDK's todo tools send the whole list with each
        call, so render the last call's list, and set <Code>running</Code> while the agent works.
      </P>
      <P>
        Or write the sections yourself, as With descriptions below does: put a <Code>collapsible.Context</Code> around
        an element with <Code>queue.section()</Code>, give its button <Code>queue.trigger()</Code> and{' '}
        <Code>collapsible.trigger()</Code>, its <Code>{'<ul>'}</Code> <Code>queue.content()</Code> and{' '}
        <Code>collapsible.panel()</Code>, and each todo's <Code>{'<li>'}</Code> <Code>queue.item()</Code>.
      </P>
    </>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['QueueDemo', 'QueueExample'],
    titles: { QueueDemo: 'Demo', QueueExample: 'With descriptions' },
  },
  keyboard: [
    ['Tab', 'Reaches each section and each todo with a description.'],
    ['Enter, Space', 'Open or close a section or a todo.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each section and each todo with a description is a native button with <Code>aria-expanded</Code>.
      </li>
      <li>
        A todo's icon says its status: an empty circle, a dotted circle while in progress, a check once done. Only while{' '}
        <Code>running</Code> does the todo in progress shimmer and say “(in progress)”.
      </li>
      <li>
        When a todo moves to the other section, focus moves with it, or to its section's row while that section is
        closed.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the sections in their first state, with a closed one's todos hidden in the page. The triggers
      are native buttons that do nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>QueueSections</Code> leaves out a section without todos, and keeps each section and todo as open as the
        reader left it, keyed by its ID, while the list updates or reorders.
      </li>
      <li>
        Each open and close is an <Code>onCollapsibleChange()</Code> event that bubbles to your list and that you may
        cancel. <Code>data-queue-section</Code> and <Code>data-todo-id</Code> around its target name the section and the
        todo.
      </li>
      <li>
        The titles say “2 to do” and “1 completed”; pass <Code>pendingTitle</Code> and <Code>completedTitle</Code> for
        your words.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: `QueueTodo` items, as the todo tools send them.'],
    ['@ai-sdk/react', 'Your client entry, which renders the list again with each call.'],
    ['lucide-react', 'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, and icons of the pattern’s own.'],
  ],
  related: ['trace', 'task', 'plan', 'collapsible'],
})
