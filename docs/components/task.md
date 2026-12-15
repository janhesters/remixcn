# Task

The steps an agent takes on a piece of work, as it takes them. Task is an AI Elements pattern built on Trace and Collapsible: you render a row for each task, its button and its list of steps, and give them the `task` roles. Use it when the steps come from the work itself; when the agent knows every step before it starts, list them as a plan.

- Source: `registry/lib/task-mixins.tsx`, the mixins, and `registry/examples/task.tsx`, a recipe that exposes them. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/task`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Task docs](https://ui.shadcn.com/docs/ai-elements/base/task), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/task.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/task-demo.tsx).

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { TaskItems } from '#remixcn/components/task.tsx'
import type { TaskData } from '#remixcn/components/task.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export const Tasks = clientEntry(import.meta.url, function Tasks(handle: Handle<{ tasks: TaskData[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      <TaskItems tasks={handle.props.tasks} />
    </div>
  )
})
```

Render it with serializable seed data, and again with new data as the work goes on. Write a task's title in the present tense while it runs, "Updating the page metadata", and in the past tense once it is done.

Or write a row yourself:

```tsx
<collapsible.Context defaultOpen={status === 'running'}>
  <div mix={task({ id: 'tests', status })}>
    <button mix={[task.trigger(), collapsible.trigger()]}>
      <TaskLine icon status={status}>
        Running the metadata tests
      </TaskLine>
    </button>
    <ul mix={[task.content(), collapsible.panel()]}>
      <li mix={task.step({ status: 'done' })}>
        <TaskLine status="done">Ran the unit tests</TaskLine>
      </li>
    </ul>
  </div>
</collapsible.Context>
```

## Parts

| Export | What it is | Options or props |
| --- | --- | --- |
| `task()` | A task's row on your element, in a list with `trace()`. Its line takes its status, and a list that announces reads a change | `status`, `id` (written as `data-task-id`) |
| `task.trigger()` | The row's `<button>`, beside `collapsible.trigger()` | `status`, for a trigger that holds its title as text without a `task()` row around it: its name then ends with the status words, such as "(failed)", unless you give it an `aria-label` |
| `task.content()` | The `<ul>` of its steps, beside `collapsible.panel()` | |
| `task.step()` | One step's `<li>`, around its line or a link that holds it | `status` |
| `TaskLine` | A line: an icon, the title and the status in words | `status`, `icon`, `cancelledLabel`, `children` |
| `TaskItems` | The rows from data, keyed by their IDs, inside your list | `tasks`, `cancelledLabel` |
| `getTaskStatus` | A task's status: its own, else failed when a step failed, running while one runs or before the first, cancelled when one was cancelled, done otherwise | `task` |
| `taskStatusWords` | The hidden words for `trace.status()`: " (in progress)", " (failed)", else '' | `status` |
| `TaskData`, `TaskStep`, `TaskStatus` | The data: `{ id, title, steps, status? }`, `{ id, title, status, href? }`, and `running`, `done`, `error` or `cancelled` | |
| `TaskExample` | Tasks in each status, each element written out. A client entry | |
| `TaskDemo` | Tasks played from a script, with Stop and Run again. A client entry | `interval`, `cancelledLabel` |

## Behavior

- **Status.** A running task or step shimmers, and a failed one turns red; both add hidden words after the title, "(in progress)" or "(failed)", as Trace does. A cancelled one shows "Cancelled" after its title, or your `cancelledLabel`. The icon repeats the status, so it never rests on color or motion alone.
- **Open state.** A `collapsible.Context` around each row holds it. `TaskItems` keeps a task open while it runs and closes it once it is done, until the reader opens or closes it; from then on their choice wins. For rows you write, `defaultOpen` sets the start and `open` controls it. The steps of a closed task stay in the document, hidden.
- **Events.** Each open and close is Collapsible's change event. It bubbles, so `onCollapsibleChange()` on the list hears every task, `(event.target as Element).closest('[data-task-id]')` finds the row, and `preventDefault()` keeps the state. It replaces `onOpenChange`.
- **Identity.** Tasks and steps are keyed by your IDs, so an update that adds a step, changes a status or reorders the tasks keeps each row's element, focus and open state.
- **Announcements.** With `trace({ announce: true })`, the list reads each change of status through one polite live region, such as "Found the project files".
- **Without JavaScript.** The server renders each task in its first state: the running one open, and a closed one's steps hidden in the page. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TraceCollapsible` per task, `TraceCollapsibleContent keepMounted` | `collapsible.Context` around `task()`, `task.trigger()` and `task.content()` | Same composition on your elements. RemixCN's closed panels always stay in the document, hidden |
| `TraceLine` per step | `task.step()` on an `<li>` around a `TaskLine` | The steps are a list |
| `open ?? status === "running"` with `useState` | `TaskItems`, from Collapsible's change event | |
| `status: "running" \| "error" \| undefined` | `TaskStatus` adds `cancelled` | A stopped run cancels its running step instead of failing it |
| `data-task` parts keyed by `id` | `TaskData` keyed by `id` | Plain data, no AI SDK |
| `LoaderCircleIcon`, `CircleAlertIcon`, `CircleCheckIcon` from lucide | `Spinner`, `CircleAlertIcon`, `CircleCheckIcon`, and a drawn circle-slash for cancelled | |
| `task-demo` with `useChat` and a scripted transport | `TaskDemo` with timers | Starts with the finished run, so the server HTML shows it |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test:e2e`, `test/agent-work.test.e2e.ts`): each task's name says its title and status; Enter and Space open and close it, and Tab skips the steps but reaches a step link; the demo announces changes and keeps a task the reader opened; the server HTML survives hydration and stays put without JavaScript; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px, also with text at 200%. `registry/lib/task-mixins.test.browser.tsx` checks the roles on plain elements, and `registry/examples/task.test.browser.tsx` `TaskItems`, in the same browsers.
