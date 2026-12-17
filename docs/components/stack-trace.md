# Stack Trace

An AI Elements pattern: a tool call that failed, as a row of a [Trace](trace.md). The error is the title, such as "Failed: TypeError: …". Open it for the frames: your own first, as lines or links to the file, then the framework frames folded in a row of their own.

- Source: `registry/examples/stack-trace.tsx`, a pattern that installs in your components directory. Needs `registry/ui/trace.tsx`, `code-block.tsx`, `button.tsx`, `message.tsx` and `bubble.tsx`, `registry/lib/icons.tsx`, and the Tool pattern. Button, Message, Bubble and Tool are for the demo.
- Run the examples with `bun run tool-examples` (http://localhost:4520/).
- Upstream: shadcn/ui's [Stack Trace page](https://ui.shadcn.com/docs/ai-elements/base/stack-trace), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/stack-trace.mdx) and the `stack-trace-*` demos in `apps/v4/examples/base/`.

## Usage

```tsx
// npx shadcn@latest add @remixcn/stack-trace installs it in your components directory.
import { trace } from './ui/trace.tsx'
import { StackTrace } from './stack-trace.tsx'

<div mix={trace()}>
  <StackTrace stack={part.errorText} frameHref={(frame) => `vscode://file/${root}/${frame.file}:${frame.line}`} />
</div>
```

For a tool call that can fail while someone reads it, keep its [Tool](tool.md) row and show the stack in its detail in place of the error's block, so the row keeps its button, focus and open state when the call fails:

```tsx
<div mix={[tool.content(), collapsible.panel()]}>
  {input === undefined ? null : (
    <div mix={tool.code()}>
      <CodeBlockContent wrap mix={tool.text()}>
        {input}
      </CodeBlockContent>
    </div>
  )}
  {failed && result !== undefined ? <StackTraceDetail stack={result} /> : null}
</div>
```

Firefox and Safari leave the error's type and message out of `error.stack`. Pass them as `error`, such as `error={String(caught)}`, or the title says only "Failed".

A failed AI SDK tool part holds only the message unless your server sends the stack, such as from `onError` in `toUIMessageStreamResponse`. A stack shows your server's file paths, so send it only in development.

## Parsing

`parseStack(stack)` splits a stack into the error, every line before the first frame, and its frames. It reads V8's frames (`at name (file:1:2)`, `at async name (…)`, `at file:1:2`) and Firefox's and Safari's (`name@file:1:2`), also with a name that holds a space, such as Safari's `global code` or Firefox's `setTimeout handler*retry`. A message line that ends in a source location, such as `Error: Could not read revision @ https://example.test/source.ts:8:3`, stays part of the error: a frame's name never ends in a space or holds a colon and a space. The error is empty for a stack that starts with its frames, as Firefox's and Safari's do. A frame from `node_modules`, `node:` or `internal/`, or of the engine's own code (`at JSON.parse (<anonymous>)`, `parse@[native code]`), is a framework frame. A later line in no known form, such as `... 4 more`, stays a frame of text. `stackFrameLabel(frame)` names a frame, such as "seedUsers in db/seed.ts:27".

## API

### `StackTrace`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `stack` | `string` | required | The stack as text. It renders as text, never as markup |
| `error` | `string` | the lines before the first frame | The error's type and message, such as `String(caught)`, for a stack without them |
| `frameHref` | `(frame: StackFrame) => string \| undefined` | | Turns your frames into links. A `javascript:`, `data:` or `vbscript:` link renders as text, since stack text can come from anywhere. `isSafeFrameHref` reads the protocol with the URL parser, as the browser does, so control characters before it or tabs inside it change nothing |
| `defaultOpen`, `open` | `boolean` | closed | Open the frames, as on a [Trace row](trace.md#rows) |
| `labels` | `Partial<StackTraceLabels>` | `stackTraceLabels` | "Failed" and the framework row's count, such as `(count) => \`${count} Framework-Frames\`` |
| `icon` | `RemixNode` | a crossed circle | The icon before the error |
| `mix` | `MixValue` | | Mixins for the row |

### `StackTraceDetail`

What the row opens to: the error, left out when it's empty, your frames and the framework row. It takes `stack`, `error`, `frameHref` and `labels`, and goes in a Tool row's detail, or anywhere else a stack shows.

### `StackFrame`

`text`, the line; `name`, `file`, `line` and `column` when the line has them; and `internal` for a framework frame.

## How it runs

The row renders on the server and opens once the browser runs it inside your client entry. `StackTraceFrames` and `StackTraceDemo` are client entries without props. The demo keeps the seed call a Tool row while it runs and fails, so a reader who opened it keeps their place.

## Differences from shadcn

- shadcn's page composes Trace in place. RemixCN ships it as the `StackTrace` part with `parseStack()`, which also reads `async` frames, frames without a function, and Firefox's and Safari's form.
- The title wraps instead of truncating, so the full error under it is the error's other lines too. The status words "(failed)" are left out, since the title says it.
- The framework frames sit in a small Code Block, which scrolls sideways by keyboard, instead of a muted list.
- The demo plays from timers instead of `useChat`.

## Accessibility

- The row is a native button with `aria-expanded`, named by its title. Each frame link is a native link, and the framework row a native button.
- The error keeps the `--destructive` color and says "Failed" in words, so it doesn't rest on color.
