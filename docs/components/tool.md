# Tool

An AI Elements pattern: one tool call the agent makes, such as running a command or reading a file, as a row of a [Trace](trace.md). The row follows the call from its input to its result, including errors, denied calls and calls that wait.

- Source: `registry/examples/tool.tsx`, a pattern that installs in your components directory, and `registry/lib/tool-mixins.ts`, the `tool` mixins it exposes. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `code-block.tsx`, `button.tsx`, `message.tsx` and `bubble.tsx`, and `registry/lib/icons.tsx`. Button, Message and Bubble are for the demo.
- Run the examples with `bun run tool-examples` (http://localhost:4520/).
- Upstream: shadcn/ui's [Tool page](https://ui.shadcn.com/docs/ai-elements/base/tool), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/tool.mdx) and the `tool-*` demos in `apps/v4/examples/base/`.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { tool, toolDetail, ToolLine, toolView } from '#remixcn/components/tool.tsx'
import type { ToolPart } from '#remixcn/components/tool.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

interface ToolCallsProps {
  calls: ToolPart[]
  /** Whether the chat still streams the message. */
  streaming: boolean
}

export const ToolCalls = clientEntry(import.meta.url, function ToolCalls(handle: Handle<ToolCallsProps>) {
  return () => {
    let { calls, streaming } = handle.props

    return (
      <div mix={trace({ announce: true })}>
        {calls.map((part) => {
          let { input, result, failed } = toolDetail(part, toolView(part, { streaming }))
          let state = { state: part.state, approved: part.approved, streaming }
          let line = <ToolLine key={part.id} part={part} streaming={streaming} />
          if (input === undefined && result === undefined) return line

          return (
            <collapsible.Context key={part.id}>
              <div mix={trace()}>
                <button mix={[tool.trigger(state), collapsible.trigger()]}>{line}</button>
                <div mix={[tool.content(), collapsible.panel()]}>
                  {input === undefined ? null : (
                    <div mix={tool.code()}>
                      <div mix={codeBlock.header()}>
                        <span mix={codeBlock.title()}>Input</span>
                      </div>
                      <CodeBlockContent wrap mix={tool.text()}>
                        {input}
                      </CodeBlockContent>
                    </div>
                  )}
                  {result === undefined ? null : (
                    <div mix={tool.code({ failed })}>
                      <div mix={codeBlock.header()}>
                        <span mix={codeBlock.title()}>{failed ? 'Error' : 'Output'}</span>
                      </div>
                      <CodeBlockContent wrap mix={tool.text()}>
                        {result}
                      </CodeBlockContent>
                    </div>
                  )}
                </div>
              </div>
            </collapsible.Context>
          )
        })}
      </div>
    )
  }
})
```

You render the elements. `tool.trigger({ state })` goes on the call's `<button>`, as `<button mix={[tool.trigger({ state: 'output-available' }), collapsible.trigger()]}>search_web</button>`, and gives it the call's state and status. `ToolLine` draws a line with `tool.line({ state })`, inside the trigger or alone while there's nothing to show. Pass each new state to both, so they keep their nodes while the call runs and `trace({ announce: true })` around the rows reads the change from running to done: the line reads it, or a trigger with text of its own. `tool.trigger()` and `tool.content()` go beside [Collapsible](collapsible.md)'s `collapsible.trigger()` and `collapsible.panel()` in a `collapsible.Context`, in a `trace()` row. Each open and close is a `CollapsibleChangeEvent` that bubbles and may be canceled, which `onCollapsibleChange()` listens to. `tool.code()` makes the input or the result a small [Code Block](code-block.md), destructive with `failed`, and `tool.text()` its `CodeBlockContent` that scrolls past 16rem. `ToolLine` draws the line: the icon, the verb and the action, and the hidden status words.

The mixins read no AI SDK types. Map each tool part to a `ToolPart`: its id, its state, the action in a few words, and its input, output or error as text.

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

Give the input from the start, and the row keeps its trigger while the call runs, so a reader who opened it keeps their place.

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

### Roles

| Mixin | On | What it does |
| --- | --- | --- |
| `tool.trigger(options)` | `<button>`, beside `collapsible.trigger()` | Trace's row trigger, with a chevron that turns while open, and the call's `data-tool-state` and status: destructive when it failed, shimmering while it runs when it holds no line, and read by an announcing Trace when it changes and holds no line |
| `tool.line(options)` | the line's element, such as a `<span>` | Trace's line with the call's `data-tool-state` and status, which colors and shimmers it, and which an announcing Trace reads when it changes |
| `tool.content()` | the detail, beside `collapsible.panel()` | Trace's row detail, stacking the input and the result |
| `tool.code({ failed })` | the element around a block's header and text | A small Code Block, destructive with `failed` |
| `tool.text()` | the block's `CodeBlockContent`, with `wrap` | Scrolls past 16rem |

`tool.trigger()` and `tool.line()` take the call's options:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `state` | `ToolState` | required | The call's state, which gives the element its status |
| `approved` | `boolean` | | The answer, for `approval-responded` |
| `streaming` | `boolean` | `false` | Whether the chat still streams the message |
| `waiting` | `boolean` | `false` | The call runs in the browser and hasn't returned, so it waits instead of failing |

### Helpers

| Export | What it does |
| --- | --- |
| `toolView(part, { streaming, waiting })` | The row's `status`, the `verb` of its title, and whether its detail holds the `output` or the `error` |
| `toolTitle(part, view, verbs?)` | The title, such as "Ran git status --short". `verbs` takes other words, such as `{ done: 'Called' }` for a tool that is no command, or a translation of `toolVerbs` |
| `toolStatusWords(view)` | The hidden words after the title, such as " (failed)", for `trace.status()` |
| `toolDetail(part, view)` | The `input` and the `result` the detail holds, without empty text, and whether the result `failed` |
| `toolLabels` | The labels above the input and the result or error: Input, Output and Error |

### `ToolLine`

The line, inside the trigger or alone, on `tool.line()`: `ToolIcon` or your `icon`, `toolTitle()` and `toolStatusWords()`. It takes `part`, `streaming`, `waiting`, `icon` and `verbs`. `ToolIcon` is the terminal prompt.

### `ToolPart`

| Field | Type | What it holds |
| --- | --- | --- |
| `id` | `string` | The call's id, such as `toolCallId`. Key rows by it |
| `state` | `ToolState` | One of `toolStates`, the AI SDK's names |
| `action` | `string` | What the call does, such as `git status --short`. The title puts a verb before it |
| `input`, `output`, `errorText` | `string` | Text. It renders as text, never as markup |
| `approved` | `boolean` | The answer, for `approval-responded` |

## How it runs

Rows render on the server, a closed row's detail in the page, hidden. A row opens once the browser runs it inside your client entry, as the examples do; before that, the server HTML shows it as it starts. `ToolStates`, `ToolInputOutput` and `ToolDemo` are client entries without props.

## Differences from shadcn

- shadcn's Tool is a page of composition with Trace and Code Block. RemixCN ships that composition as the `tool` mixins on the elements you render, with the state table as `toolView()`, typed caller data in place of the AI SDK's tool parts, and the input in the row as AI SDK Elements' `ToolInput` showed it.
- A call that waits, for approval or for a browser tool, is a `pending` line, where shadcn leaves the approval out of Trace and calls the other a wait in words only.
- The demo plays its calls from timers instead of `useChat` and a scripted transport.

## Accessibility

- A row is a native button with `aria-expanded`, named by its line's title and status. A plain line is text, not a tab stop.
- Each Code Block scrolls by keyboard.
- `trace({ announce: true })` around the rows reads each finished call once.
