# Task

The steps an agent takes on a piece of work, as it takes them. Task is an AI Elements pattern: a recipe built on Trace, with a row for each task that opens to its steps. Use it when the steps come from the work itself; when the agent knows every step before it starts, list them as a plan.

- Source: `registry/examples/task.tsx`, a recipe. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/task`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Task docs](https://ui.shadcn.com/docs/ai-elements/base/task), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/task.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/task-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/task installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { TaskList } from './task.tsx'
import type { TaskData } from './task.tsx'

export const Tasks = clientEntry(import.meta.url, function Tasks(handle: Handle<{ tasks: TaskData[] }>) {
  return () => <TaskList tasks={handle.props.tasks} announce />
})
```

Render it inside your client entry, with serializable seed data, and render it again with new data as the work goes on. Write a task's title in the present tense while it runs, "Updating the page metadata", and in the past tense once it is done.

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `TaskList` | A Trace of tasks, keyed by their IDs | `tasks`, `onOpenChange(open, id)`, `cancelledLabel`, `announce`, and Trace's props |
| `Task` | One task: a status icon and the title, which opens its steps. Put it in a Trace | `task`, `open`, `defaultOpen`, `onOpenChange(open, id)`, `cancelledLabel` |
| `TaskStepLine` | One step: its title, or a link when it has `href` | `step`, `cancelledLabel` |
| `getTaskStatus` | A task's status: its own, else failed when a step failed, running while one runs or before the first, cancelled when one was cancelled, done otherwise | `task` |
| `TaskData`, `TaskStep`, `TaskStatus` | The data: `{ id, title, steps, status? }`, `{ id, title, status, href? }`, and `running`, `done`, `error` or `cancelled` | |
| `TaskExample` | Tasks in each status. A client entry | `tasks`, `cancelledLabel` |
| `TaskDemo` | Tasks played from a script, with Stop and Run again. A client entry | `interval`, `cancelledLabel` |

## Behavior

- **Status.** A running task or step shimmers, and a failed one turns red; both add hidden words after the title, "(in progress)" or "(failed)", as Trace does. A cancelled one shows "Cancelled" after its title, or your `cancelledLabel`. The icon repeats the status, so it never rests on color or motion alone.
- **Open state.** A task stays open while it runs and closes once it is done, until the reader opens or closes it; from then on their choice wins. `defaultOpen` replaces the status as the starting point, and `open` controls it. The steps of a closed task stay in the document, hidden.
- **Identity.** Tasks and steps are keyed by your IDs, so an update that adds a step, changes a status or reorders the tasks keeps each row's element, focus and open state.
- **Announcements.** With `announce`, the list reads each change of status through one polite live region, such as "Found the project files".
- **Without JavaScript.** The server renders each task in its first state: the running one open. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TraceCollapsible` per task, `TraceCollapsibleContent keepMounted` | `Task` | Same composition. RemixCN's closed panels always stay in the document, hidden |
| `open ?? status === "running"` with `useState` | Component state and Collapsible's change event | |
| `status: "running" \| "error" \| undefined` | `TaskStatus` adds `cancelled` | A stopped run cancels its running step instead of failing it |
| `data-task` parts keyed by `id` | `TaskData` keyed by `id` | Plain data, no AI SDK |
| `LoaderCircleIcon`, `CircleAlertIcon`, `CircleCheckIcon` from lucide | `Spinner`, `CircleAlertIcon`, `CircleCheckIcon`, and a drawn circle-slash for cancelled | |
| `task-demo` with `useChat` and a scripted transport | `TaskDemo` with timers | Starts with the finished run, so the server HTML shows it |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test:e2e`, `test/agent-work.test.e2e.ts`): each task's name says its title and status; Enter and Space open and close it, and Tab skips the steps but reaches a step link; the demo announces changes and keeps a task the reader opened; the server HTML survives hydration and stays put without JavaScript; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px, also with text at 200%.
