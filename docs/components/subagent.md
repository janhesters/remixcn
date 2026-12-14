# Subagent

Work the agent hands to another agent: a row for the run that opens to the task it was given, its model and tools, the tool calls it made, the runs it handed on in turn, and what it found. Subagent is an AI Elements pattern: a recipe built on Trace, Code Block and Badge.

- Source: `registry/examples/subagent.tsx`, a recipe. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `code-block.tsx`, `badge.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Install it with `npx shadcn@latest add @remixcn/subagent`. Run the examples with `bun run agent-work-examples`.
- Upstream: shadcn/ui's [Subagent docs](https://ui.shadcn.com/docs/ai-elements/base/subagent), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/subagent.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/subagent-demo.tsx), with `subagent-running` and `subagent-details` beside it.

## Usage

```tsx
// npx shadcn@latest add @remixcn/subagent installs it in your components directory.
import { SubagentList } from './subagent.tsx'

// Inside your client entry, rendered again as the run streams:
<SubagentList runs={runs} announce />
```

A run's `steps` hold its tool calls, `{ type: 'tool', id, title, status, output? }`, and nested runs, `{ type: 'subagent', ... }`, in order. With the AI SDK, a run's ID is its tool call's `toolCallId`.

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `SubagentList` | A Trace of runs, keyed by their IDs | `runs`, `onOpenChange(open, id)`, `cancelledLabel`, `announce`, and Trace's props |
| `Subagent` | One run. A run with no task, details, steps or result is a line | `run`, `open`, `defaultOpen` (true), `onOpenChange(open, id)`, `cancelledLabel` |
| `SubagentToolCallLine` | One tool call: a line, or a row that opens its output in a Code Block, red when it failed | `call`, `cancelledLabel` |
| `SubagentRun`, `SubagentToolCall`, `SubagentStep`, `SubagentStatus` | The data, with `running`, `done`, `error` or `cancelled` | |
| `SubagentExample` | Runs done, with details and a nested run, failed and cancelled. A client entry | `runs`, `cancelledLabel` |
| `SubagentDemo` | A run played from a script, with Stop and Run again. A client entry | `interval`, `cancelledLabel` |

## Behavior

- **Status.** As in [task.md](task.md): running shimmers with "(in progress)", failed turns red with "(failed)", cancelled shows "Cancelled", and the icon repeats it. The duration follows the title as a description, so the name reads "Ran the research agent 48s".
- **Details.** The model shows as a secondary Badge and each tool as an outline Badge in mono type, above the task. The result follows the calls.
- **Open state.** A run starts open, so its calls show as they come, and keeps the reader's choice from then on; a nested run keeps its own. Calls and runs are keyed by your IDs, so new calls and reorders keep each row's element and open state. `onOpenChange` reports nested runs too, with their IDs.
- **Announcements.** With `announce`, screen readers hear each change of status. A call becomes a row when its output arrives, and a run when it has more to show; the row is new, so Trace wouldn't announce it, and the call or run says its new status itself, such as "Ran grep -rn cacheKey scripts".
- **Without JavaScript.** The server renders each run in its first state. The triggers are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `SubagentRow`: a line, then `TraceCollapsible defaultOpen` | `Subagent` | Nested runs render as `Subagent` again |
| `StepRow` with `CodeBlock size="sm"` | `SubagentToolCallLine` | Failed output uses `codeBlock({ variant: 'destructive', size: 'sm' })` |
| `subagent-details`: Badges, task, `TraceDescription` duration | `model`, `tools`, `task`, `duration` | |
| Tool part states, `preliminary` | `SubagentStatus` | A stopped run is `cancelled`; map `output-error` to `error` |
| `subagent-demo` with `useChat` | `SubagentDemo` with timers | Starts with the finished run |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/agent-work.test.e2e.ts`: each run is named by its title, duration and status; Enter opens and closes it; the demo streams calls, announces a call once it is done and becomes a row, opens a call's output and cancels on Stop; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
