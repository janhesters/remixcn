# Subagent

Work the agent hands to another agent: a row for the run that opens to the task it was given, its model and tools, the tool calls it made, the runs it handed on in turn, and what it found. Subagent is an AI Elements pattern: a recipe built on Trace, Code Block and Badge.

- Source: `registry/examples/subagent.tsx`, a recipe, and `registry/lib/subagent-mixins.tsx`, the `subagent` mixins it exposes. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `code-block.tsx`, `badge.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/subagent`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Subagent docs](https://ui.shadcn.com/docs/ai-elements/base/subagent), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/subagent.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/subagent-demo.tsx), with `subagent-running` and `subagent-details` beside it.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { SubagentItems } from '#remixcn/components/subagent.tsx'
import type { SubagentRun } from '#remixcn/components/subagent.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export const Runs = clientEntry(import.meta.url, function Runs(handle: Handle<{ runs: SubagentRun[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      <SubagentItems steps={handle.props.runs} />
    </div>
  )
})
```

A run's `steps` hold its tool calls, `{ type: 'tool', id, title, status, output? }`, and nested runs, `{ type: 'subagent', ... }`, in order. With the AI SDK, a run's ID is its tool call's `toolCallId`.

To shape a row yourself, or to control whether it's open, write its elements inside a `collapsible.Context`, as `SubagentDetails` does:

```tsx
<collapsible.Context open={open}>
  <div data-subagent={run.id} mix={subagent({ status: run.status })}>
    <button mix={[subagent.trigger(), collapsible.trigger()]}>
      <SubagentLine title={run.title} status={run.status} />
    </button>
    <div mix={[subagent.content(), collapsible.panel()]}>{run.result}</div>
  </div>
</collapsible.Context>
```

Each open and close is Collapsible's `onCollapsibleChange()` event. It bubbles to your list, also from nested runs, and `preventDefault()` keeps the row as it is. `subagentId(event)` gives the run's ID, and `undefined` for a tool call's row:

```tsx
<div mix={[trace(), onCollapsibleChange((event) => save(subagentId(event), event.open))]}>
```

## API

| Mixin | On | What it does |
| --- | --- | --- |
| `subagent({ status })` | the element around a row's trigger and detail, or around its line alone | A `trace()` row whose line takes the status: its color, its shimmer and the announcement of a change |
| `subagent.trigger({ status? })` | `<button>`, beside `collapsible.trigger()` | Trace's row trigger. Pass `status` only for a trigger that holds just its text, in no `subagent()` row: it turns red on `error`, its name ends with the status words, such as " (failed)", unless a `trace.status()` inside says them, and its change is read |
| `subagent.content()` | the detail, beside `collapsible.panel()` | Trace's row detail, stacked |
| `subagent.details()` | the element around the model's and tools' badges | A row that wraps |
| `subagent.tool()` | a `<span>` with a tool's name | An outline Badge in mono type |
| `subagent.output()` | a call's `CodeBlockContent` | Scrolls past 16rem |

| Export | What it is | Props |
| --- | --- | --- |
| `SubagentItems` | The rows of runs and calls from data, nested runs too, for your `trace()` list | `steps`, `cancelledLabel` |
| `SubagentLine` | A row's line: the status icon, the title, the duration and the status in words | `title`, `status`, `duration`, `cancelledLabel` |
| `subagentId(event)` | The ID of the run an event opens or closes, from its row's `data-subagent` | |
| `subagentStatusWords(status)` | The hidden words for `trace.status()`, such as " (failed)" | |
| `SubagentRun`, `SubagentToolCall`, `SubagentStep`, `SubagentStatus` | The data, with `running`, `done`, `error` or `cancelled` | |
| `SubagentExample` | Runs done, with details and a nested run, failed and cancelled. A client entry | `runs`, `cancelledLabel` |
| `SubagentDetails` | One run with each element and its roles written out. A client entry | |
| `SubagentDemo` | A run played from a script, with Stop and Run again. A client entry | `interval`, `cancelledLabel` |

## Behavior

- **Status.** As in [task.md](task.md): running shimmers with "(in progress)", failed turns red with "(failed)", cancelled shows "Cancelled", and the icon repeats it. The duration follows the title as a description, so the name reads "Ran the research agent 48s".
- **Details.** The model shows as a secondary Badge and each tool as an outline Badge in mono type, above the task. The result follows the calls.
- **Open state.** `SubagentItems` starts each run open, so its calls show as they come, and each call closed. Each row keeps the reader's choice from then on, also while a run has nothing to open for a moment. Calls and runs are keyed by your IDs, so new calls and reorders keep each row's element and open state.
- **Announcements.** In a `trace({ announce: true })` list, screen readers hear each change of status once. A call's line becomes a trigger when its output arrives, and a run's when it has more to show. The row around it stays, so it reads the new status, such as "Ran grep -rn cacheKey scripts".
- **Without JavaScript.** The server renders each run in its first state, open, with a closed call's output in the page, hidden. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `SubagentRow`: a line, then `TraceCollapsible defaultOpen` | `subagent({ status })` with `subagent.trigger()` and `subagent.content()` in a `collapsible.Context`, which `SubagentItems` renders from data | Nested runs render through `SubagentItems` again |
| `onOpenChange` | `onCollapsibleChange()` with `subagentId()` | Bubbles, and may be canceled |
| `StepRow` with `CodeBlock size="sm"` | A call in `SubagentItems`, with `subagent.output()` | Failed output uses `codeBlock({ variant: 'destructive', size: 'sm' })` |
| `subagent-details`: Badges, task, `TraceDescription` duration | `model`, `tools`, `task`, `duration`, with `subagent.details()` and `subagent.tool()` | `SubagentDetails` writes them out |
| Tool part states, `preliminary` | `SubagentStatus` | A stopped run is `cancelled`; map `output-error` to `error` |
| `subagent-demo` with `useChat` | `SubagentDemo` with timers | Starts with the finished run |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/agent-work.test.e2e.ts`: each run is named by its title, duration and status; Enter opens and closes it; the demo streams calls, announces a call once it is done and becomes a row, opens a call's output and cancels on Stop; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
