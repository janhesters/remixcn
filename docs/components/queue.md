# Queue

The agent's todo list, in two sections: what is left and what is done. Queue is an AI Elements pattern built on Trace and Collapsible: you render the list, a row for each section that opens to its todos, and the todos, and give them the `queue` roles. The icon on each todo shows its status, and a todo moves to the completed section once it is done.

- Source: `registry/lib/queue-mixins.tsx`, the mixins, and `registry/examples/queue.tsx`, a recipe that exposes them. Needs `registry/ui/trace.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/queue`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Queue docs](https://ui.shadcn.com/docs/ai-elements/base/queue), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/queue.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/queue-demo.tsx).

## Usage

```tsx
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
})
```

The AI SDK's todo tools send the whole list with each call, so render the last call's list. Set `running` while the agent works.

Or write a section yourself:

```tsx
<collapsible.Context defaultOpen>
  <div mix={queue.section({ name: 'pending' })}>
    <button mix={[queue.trigger(), collapsible.trigger()]}>
      <QueueSectionLine section="pending">1 to do</QueueSectionLine>
    </button>
    <ul mix={[queue.content(), collapsible.panel()]}>
      <li mix={queue.item({ id: 'guide', status: 'in_progress', running })}>
        <QueueLine status="in_progress" running={running}>
          Write the migration guide
        </QueueLine>
      </li>
    </ul>
  </div>
</collapsible.Context>
```

A todo with a description gets a `collapsible.Context` of its own around its `<li>`, with `queue.trigger()` on a button around the line and `queue.description()` on the description.

## Parts

| Export | What it is | Options or props |
| --- | --- | --- |
| `queue()` | The list on your element. Keyboard focus moves with a todo to another section | `announce` |
| `queue.section()` | A section, around its row and its todos | `name` (written as `data-queue-section`) |
| `queue.trigger()` | A section's or todo's `<button>`, beside `collapsible.trigger()` | |
| `queue.content()` | The `<ul>` of a section's todos, beside `collapsible.panel()` | |
| `queue.item()` | One todo's `<li>`. Its line takes its status | `id` (written as `data-todo-id`), `status`, `running` |
| `queue.description()` | A todo's description, beside `collapsible.panel()` | |
| `QueueSectionLine`, `QueueLine` | A section's line, and a todo's with its status icon and hidden words | `section`, `children`, and `status`, `running`, `children` |
| `QueueSections` | The To do and Completed sections from data, each with its count, inside your list. A section without todos isn't shown | `todos`, `running`, `defaultOpen` (sections, both by default), `pendingTitle(count)`, `completedTitle(count)` |
| `queueStatusWords` | The hidden words for `trace.status()`: " (in progress)", else '' | `status`, `running` |
| `QueueTodo`, `QueueTodoStatus`, `QueueSection` | `{ id, title, description?, status }`, `pending`, `in_progress` or `completed`, and `pending` or `completed` | |
| `QueueExample` | Todos with descriptions, each element written out; the completed section starts closed. A client entry | |
| `QueueDemo` | A list played from a script, with Stop and Run again. A client entry | `interval` |

## Behavior

- **Status.** A pending todo shows an empty circle, the one in progress a dotted circle, a completed one a check. Only while `running` is set does the todo in progress shimmer and add the hidden words "(in progress)", so it stops when the agent stops.
- **Open state.** A `collapsible.Context` around each section and each todo with a description holds it. A todo that moves to the other section is a new row there: `QueueSections` keeps its description open if the reader opened it.
- **Focus.** `queue()` moves keyboard focus from a todo's old row to its new one, or to its section's row while that section is closed. It finds both by the IDs and names you give `queue.item()` and `queue.section()`.
- **Events.** Each open and close is Collapsible's change event. It bubbles, so `onCollapsibleChange()` on the list hears them all, `closest('[data-queue-section]')` and `closest('[data-todo-id]')` on its target find the section and the todo, and `preventDefault()` keeps the state. It replaces `onOpenChange`.
- **Section titles.** "2 to do" and "1 completed" by default; pass `pendingTitle` and `completedTitle` for your words.
- **Without JavaScript.** The server renders the sections in their first state, with a closed one's todos hidden in the page. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TraceCollapsible defaultOpen` per section | `collapsible.Context` around `queue.section()`, `queue.trigger()` and `queue.content()` | `QueueSections` keys them by section, so the completed one keeps its state when the to-do one goes |
| `TodoLine` with `CircleIcon`, `CircleDotIcon`, `CircleCheckIcon` | `queue.item()` on an `<li>` around a `QueueLine`, with drawn icons | The todos are a list |
| `queue-descriptions` | `queue.trigger()` and `queue.description()` in the todo, `QueueExample` | |
| `writeTodos` tool parts and `useChat` | `QueueTodo` data and `QueueDemo` with timers | Todos keyed by `id`, not by their text |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/agent-work.test.e2e.ts`: sections and todos are named by their titles, with "(in progress)" only while the agent runs; Enter opens a section and a description; the demo moves todos and leaves the one in progress after Stop; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%. `registry/lib/queue-mixins.test.browser.tsx` checks the roles on plain elements, and `registry/examples/queue.test.browser.tsx`, in the same browsers, that a todo that moves to the completed section keeps its open description and keyboard focus.
