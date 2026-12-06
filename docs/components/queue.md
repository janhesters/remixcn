# Queue

The agent's todo list, in two sections: what is left and what is done. Queue is an AI Elements pattern: a recipe built on Trace, with a row for each section that opens to its todos. The icon on each todo shows its status, and a todo moves to the completed section once it is done.

- Source: `registry/examples/queue.tsx`, a recipe. Needs `registry/ui/trace.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/queue`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Queue docs](https://ui.shadcn.com/docs/ai-elements/base/queue), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/queue.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/queue-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/queue installs it in your components directory.
import { Queue } from './queue.tsx'

// Inside your client entry, rendered again with each new list:
<Queue todos={todos} running={streaming} announce />
```

The AI SDK's todo tools send the whole list with each call, so render the last call's list. Set `running` while the agent works.

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `Queue` | The To do and Completed sections, each with its count. A section without todos isn't shown | `todos`, `running`, `defaultOpen` (sections, both by default), `onOpenChange(open, section)`, `pendingTitle(count)`, `completedTitle(count)`, `announce`, and Trace's props |
| `QueueItem` | One todo: a line, or a row that opens its description | `todo`, `running`, `open`, `onOpenChange(open, id)` |
| `QueueTodo`, `QueueTodoStatus`, `QueueSection` | `{ id, title, description?, status }`, `pending`, `in_progress` or `completed`, and `pending` or `completed` | |
| `QueueExample` | Todos with descriptions; the completed section starts closed. A client entry | `todos`, `running` |
| `QueueDemo` | A list played from a script, with Stop and Run again. A client entry | `interval` |

## Behavior

- **Status.** A pending todo shows an empty circle, the one in progress a dotted circle, a completed one a check. Only while `running` is set does the todo in progress shimmer and add the hidden words "(in progress)", so it stops when the agent stops.
- **Open state and focus.** Each section and each todo with a description keeps its own open state, keyed by its ID, while the list updates or reorders. A todo that moves to the other section is a new row there: Queue keeps its description open if the reader opened it, and moves keyboard focus from the old row to the new one, or to its section's row while that section is closed.
- **Section titles.** "2 to do" and "1 completed" by default; pass `pendingTitle` and `completedTitle` for your words.
- **Without JavaScript.** The server renders the sections in their first state. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TraceCollapsible defaultOpen` per section | `Queue` | Keyed by section, so the completed section keeps its state when the to-do section goes |
| `TodoLine` with `CircleIcon`, `CircleDotIcon`, `CircleCheckIcon` | `QueueItem` with drawn icons | |
| `queue-descriptions` | `QueueItem` with `description`, `QueueExample` | |
| `writeTodos` tool parts and `useChat` | `QueueTodo` data and `QueueDemo` with timers | Todos keyed by `id`, not by their text |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/agent-work.test.e2e.ts`: sections and todos are named by their titles, with "(in progress)" only while the agent runs; Enter opens a section and a description; the demo moves todos and leaves the one in progress after Stop; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%. `registry/examples/queue.test.browser.tsx` checks, in the same browsers, that a todo that moves to the completed section keeps its open description and keyboard focus.
