# Terminal

A shell command an agent runs, such as a lint, a test run or a build, as a Trace row. The line says what ran and how it ended, and the output streams in underneath while it runs. There's no new component: the recipe composes Trace and Code Block, as shadcn's page does.

- Source: `registry/examples/terminal.tsx`, an AI Elements pattern that installs as a recipe. Needs `registry/ui/trace.tsx`, `code-block.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run terminal-examples` (http://localhost:4433/). `bun run capture:terminal-examples` rewrites the screenshots in `docs/images/terminal/`.
- Upstream: shadcn/ui's [Terminal page](https://ui.shadcn.com/docs/ai-elements/base/terminal), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/terminal.mdx), and the `terminal-demo` and `terminal-error` examples.

## Usage

```tsx
// npx shadcn@latest add @remixcn/terminal installs it in your components directory.
import { trace } from './ui/trace.tsx'
import { Terminal } from './terminal.tsx'

<div mix={trace({ announce: true })}>
  {commands.map((command) => (
    <Terminal
      key={command.id}
      command={command.line}
      output={command.output}
      running={command.running}
      exitCode={command.exitCode}
      error={command.toolError}
    />
  ))}
</div>
```

`Terminal` and `TerminalOutput` run in the browser inside your client entry, where you read the streamed output. Pass the whole output so far on each render: the row reads it from its props. Before the entry runs, and on a page that renders only on the server, the row shows its first state as text.

```text
collapsible.Context > <div> (data-terminal: the state)
├── <button mix={[trace.trigger(), collapsible.trigger()]}>
│   └── trace.line({ status }) > trace.icon(), trace.title(), trace.status()
└── <div mix={[trace.content(), collapsible.panel()]}>
    └── TerminalOutput: a small code block, `codeBlock({ size: 'sm' })`, or plain text when there's no output
```

## States

`summarizeTerminal(run)` gives the state, the Trace status and the title, the same table as shadcn's page:

| The command | `state` | `status` | Title |
| --- | --- | --- | --- |
| Runs | `running` | `running` | Running pnpm build |
| Exited with `0` | `succeeded` | none | Ran pnpm build |
| Exited with another code | `exited` | `error` | pnpm lint exited with code 1 |
| Couldn't run (`error`), or ended without an exit code | `failed` | `error` | Failed to run pnpm |

A failure to run shows the tool's `error` in place of the output, and its line adds no hidden "failed", since the title says it.

## Parts

### `Terminal`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `command` | `string` | | The command line |
| `output` | `string` | `''` | The output so far, rendered as text |
| `running` | `boolean` | `false` | |
| `exitCode` | `number` | | 0 for success |
| `error` | `string` | | Why it couldn't run |
| `open` | `boolean` | | For a row you control |
| `defaultOpen` | `boolean` | | Left out, the row opens once the first output arrives while the command runs, and stays open after |
| `onOpenChange` | `(open: boolean) => void` | | Called when the reader opens or closes it |
| `emptyLabel` | `string` | | As in `TerminalOutput` |

`id` and `disabled` reach the row's `collapsible.Context`, and other props its `<div>`. The reader's choice holds for the rest of the run; a new run (`running` turning true again) starts from `defaultOpen` again. An `onCollapsibleChange()` listener that calls `preventDefault()`, in `mix` or on any ancestor, keeps the row as it is, without calling `onOpenChange`: the row decides once the event has reached every listener.

### `TerminalOutput`

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `output` | `string` | | |
| `running` | `boolean` | | Marks the output `aria-busy` |
| `emptyLabel` | `string` | "Waiting for output" while running, "No output" after | The plain text shown without output |

The output wraps and scrolls past 16rem. It starts at its newest line and follows each new one while the reader is there. Once they scroll back, with the wheel, touch or the keyboard, it stays where they are; scrolling to the end follows again. A scroll toward the end counts once it reaches the end there was when the wheel turned, the touch started or the key was pressed, since it can land after more lines arrived. A scroll toward older lines never follows, and a wheel turned or a key pressed toward them, such as Arrow Up, Page Up or Home, stops following at once, so a line that arrives before the scroll lands doesn't pull the output back to the end. Output that doesn't continue the last, such as a new run, starts at its end. It's a tab stop, so the keyboard scrolls it.

### The examples

| Export | What it shows | Props |
| --- | --- | --- |
| `TerminalDemo` | shadcn's demo: lint, test and build. Replay streams them line by line in an announcing list | `delay`: milliseconds between lines, 200 |
| `TerminalError` | A command that exits with code 1, open on its output | |
| `TerminalStates` | Running, done without output, not found, and an exit code | |

## Source and behavior map

| shadcn | RemixCN |
| --- | --- |
| Trace with a TraceCollapsible per command, and a CodeBlock with `size="sm"`, `wrap` and `max-h-64` | `Terminal` and `TerminalOutput`, the same composition with a 16rem limit |
| The exit code table | `summarizeTerminal` |
| Open while running: `open ?? (running && output.length > 0)` | The row opens with the first output, and stays open afterwards, as the page asks ("leave it open or closed after that") |
| The AI SDK's data part with the tool call's id | Your entry passes the output it holds; the demo replays it with timers tied to `handle.signal` |
| lucide's TerminalIcon | An icon drawn on RemixCN's 24 by 24 grid |

AI SDK Elements' copy and clear buttons aren't ported, as shadcn's page leaves them out; a `<button>` with `codeBlock.copy(text)` can sit next to the trigger.

## Accessibility checks

- The trigger is a native button named by its title and status, so Enter and Space open it, and the status never rests on color.
- In an announcing Trace, each change of state is read once, such as "Ran pnpm build". The streamed output isn't a live region, so screen readers aren't flooded.
- The output is a focusable, left-to-right region the keyboard scrolls, also in right-to-left pages.
- Without output there's plain text, not an empty box.
- `test/terminal.test.e2e.ts` checks keyboard use, scrolling back while output streams, the server HTML with and without JavaScript, axe's WCAG 2.2 A and AA rules in both themes, and reflow at 320px with text at 200%.
