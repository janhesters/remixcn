# Tool

An AI Elements pattern: one tool call the agent makes, such as running a command or reading a file, as a row of a [Trace](trace.md). The row follows the call from its input to its result, including errors, denied calls and calls that wait.

- Source: `registry/examples/tool.tsx`, a pattern that installs in your components directory. Needs `registry/ui/trace.tsx`, `code-block.tsx`, `button.tsx`, `message.tsx` and `bubble.tsx`, and `registry/lib/icons.tsx`. Button, Message and Bubble are for the demo.
- Run the examples with `bun run tool-examples` (http://localhost:4520/).
- Upstream: shadcn/ui's [Tool page](https://ui.shadcn.com/docs/ai-elements/base/tool), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/tool.mdx) and the `tool-*` demos in `apps/v4/examples/base/`.

## Usage

```tsx
// npx shadcn@latest add @remixcn/tool installs it in your components directory.
import { trace } from './ui/trace.tsx'
import { Tool } from './tool.tsx'

<div mix={trace()}>
  {calls.map((part) => (
    <Tool key={part.id} part={part} streaming={streaming} />
  ))}
</div>
```

`Tool` reads no AI SDK types. Map each tool part to a `ToolPart`: its id, its state, the action in a few words, and its input, output or error as text.

```ts
let part: ToolPart = {
  id: toolPart.toolCallId,
  state: toolPart.state,
  action: toolPart.input?.command ?? '',
  input: toolPart.input ? JSON.stringify(toolPart.input, null, 2) : undefined,
  output: toolPart.state === 'output-available' ? toolPart.output.stdout : undefined,
  errorText: toolPart.state === 'output-error' ? toolPart.errorText : undefined,
  approved: toolPart.approval?.approved,
}
```

The row is a `trace.line()` while there's nothing to show, and a [Trace row](trace.md#rows) once there is: the input, then the result or the error, each in a small [Code Block](code-block.md). A row that holds both labels them. Give the input from the start, and the row keeps its shape while the call runs, so `trace({ announce: true })` reads the change from running to done.

## States

`toolView(part, { streaming, waiting })` maps a state to the row, as shadcn's States table does:

| State | `status` | Title |
| --- | --- | --- |
| `input-streaming`, `input-available` while the chat streams | `running` | Running … |
| `input-streaming`, `input-available` with `waiting`, for a tool that runs in the browser | `pending` | Waiting to run … |
| `input-streaming`, `input-available` after the chat stops | `error` | Failed to run … |
| `approval-requested` | `pending` | Waiting for approval to run … Show a [Confirmation](confirmation.md) instead, as shadcn does |
| `approval-responded`, approved | `running` | Running … |
| `approval-responded`, denied, and `output-denied` | none | Denied … |
| `output-available` | none | Ran … |
| `output-error` | `error` | Failed to run … |

Assistive technology hears the status after the title, such as "Failed to run pnpm --version (failed)", from Trace.

## API

### `Tool`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `part` | `ToolPart` | required | The call |
| `streaming` | `boolean` | `false` | Whether the chat still streams the message |
| `waiting` | `boolean` | `false` | The call runs in the browser and hasn't returned, so it waits instead of failing |
| `verbs` | `Partial<ToolVerbs>` | `toolVerbs` | The verb before the action, such as `{ done: 'Called' }` for a tool that is no command, or a translation |
| `labels` | `Partial<ToolLabels>` | `toolLabels` | The labels above the input and the result or error |
| `icon` | `RemixNode` | `<ToolIcon />` | The icon before the title |
| `error` | `RemixNode` | | Shows in place of the error's Code Block once the call fails, such as `<StackTraceDetail stack={part.errorText} />` from [Stack Trace](stack-trace.md). The row keeps its button, focus and open state |
| `defaultOpen`, `open` | `boolean` | closed | Open the row, as on a [Trace row](trace.md#rows). Listen with `onCollapsibleChange()` to follow the reader |
| `mix` | `MixValue` | | Mixins for the row |

### `ToolPart`

| Field | Type | What it holds |
| --- | --- | --- |
| `id` | `string` | The call's id, such as `toolCallId`. Key rows by it |
| `state` | `ToolState` | One of `toolStates`, the AI SDK's names |
| `action` | `string` | What the call does, such as `git status --short`. The title puts a verb before it |
| `input`, `output`, `errorText` | `string` | Text. It renders as text, never as markup |
| `approved` | `boolean` | The answer, for `approval-responded` |

### `ToolCode` and `ToolIcon`

`ToolCode` is the Code Block a row shows: `size="sm"`, lines wrap, it scrolls past 16rem, an optional `label` above, and `failed` for the destructive look. `ToolIcon` is the terminal prompt.

## How it runs

Rows render on the server. A row opens once the browser runs it inside your client entry, as the examples do; before that, the server HTML shows it as it starts. `ToolStates`, `ToolInputOutput` and `ToolDemo` are client entries without props.

## Differences from shadcn

- shadcn's Tool is a page of composition with Trace and Code Block. RemixCN ships that composition as the `Tool` part, with the state table as `toolView()`, typed caller data in place of the AI SDK's tool parts, and the input in the row as AI SDK Elements' `ToolInput` showed it.
- A call that waits, for approval or for a browser tool, is a `pending` line, where shadcn leaves the approval out of Trace and calls the other a wait in words only.
- The demo plays its calls from timers instead of `useChat` and a scripted transport.

## Accessibility

- A row is a native button with `aria-expanded`, named by its title and status. A plain line is text, not a tab stop.
- Each Code Block scrolls by keyboard.
- `trace({ announce: true })` reads each finished call once.
