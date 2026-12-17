# Terminal

A shell command an agent runs, such as a lint, a test run or a build, as a Trace row. Its trigger says what ran and how it ended, and the output streams in underneath while it runs. You render the row's elements, and `terminal`'s mixins give them their look and behavior on top of Trace, Collapsible and Code Block, as shadcn's page composes them.

- Source: `registry/examples/terminal.tsx`, an AI Elements pattern that installs as a recipe. It exposes `terminal`, its roles and `summarizeTerminal()` from `registry/lib/terminal-mixins.tsx`, which builds on `registry/lib/trace-mixins.tsx` and `scroll-follow.ts`. The examples use `registry/ui/trace.tsx`, `code-block.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run terminal-examples` (http://localhost:4433/). `bun run capture:terminal-examples` rewrites the screenshots in `docs/images/terminal/`.
- Upstream: shadcn/ui's [Terminal page](https://ui.shadcn.com/docs/ai-elements/base/terminal), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/terminal.mdx), and the `terminal-demo` and `terminal-error` examples.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { summarizeTerminal, terminal, TerminalIcon } from '#remixcn/components/terminal.tsx'
import type { TerminalRun } from '#remixcn/components/terminal.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export const Commands = clientEntry(import.meta.url, function Commands(handle: Handle<{ runs: TerminalRun[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      {handle.props.runs.map((run) => {
        let { status, title } = summarizeTerminal(run)
        let output = run.error ?? run.output ?? ''

        return (
          <collapsible.Context key={run.command} defaultOpen={run.running || run.exitCode !== 0}>
            <button mix={[terminal.trigger(run), collapsible.trigger()]}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>{title}</span>
              {run.error === undefined ? <span mix={trace.status()}>{traceStatusWords(status)}</span> : null}
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>
              {output === '' ? (
                <p mix={terminal.empty()}>{run.running ? 'Waiting for output' : 'No output'}</p>
              ) : (
                <div mix={codeBlock({ size: 'sm' })}>
                  <CodeBlockContent wrap mix={terminal.output({ running: run.running })}>
                    {output}
                  </CodeBlockContent>
                </div>
              )}
            </div>
          </collapsible.Context>
        )
      })}
    </div>
  )
})
```

Render the rows in your client entry, where you read the streamed output, and pass the whole output so far on each render. The server renders each row's button and output in the HTML: an open row's output reads before the entry runs, and a closed row's stays in the page, hidden.

```text
collapsible.Context
├── <button mix={[terminal.trigger(run), collapsible.trigger()]}>
│   └── trace.icon() > TerminalIcon, trace.title(), trace.status()
└── <div mix={[trace.content(), collapsible.panel()]}>
    └── codeBlock({ size: 'sm' }) > CodeBlockContent mix={terminal.output({ running })}, or <p mix={terminal.empty()}>
```

## States

`summarizeTerminal(run)` gives the state, the Trace status and the title, the same table as shadcn's page. `terminal.trigger(run)` reads the same state from `running`, `exitCode` and `error`:

| The command | `state` | `status` | Title |
| --- | --- | --- | --- |
| Runs | `running` | `running` | Running pnpm build |
| Exited with `0` | `succeeded` | none | Ran pnpm build |
| Exited with another code | `exited` | `error` | pnpm lint exited with code 1 |
| Couldn't run (`error`), or ended without an exit code | `failed` | `error` | Failed to run pnpm |

A failure to run shows the tool's `error` in place of the output, and its trigger needs no hidden "failed", since the title says it.

## Roles

| Mixin | On | Gives |
| --- | --- | --- |
| `terminal.trigger(run)` | The row's `<button>`, beside `collapsible.trigger()` | `trace.trigger({ status })` with the command's status, and `data-terminal` with its state: red once it failed or exited with another code than 0, a shimmering title while it runs, and in an announcing `trace()`, each change of state read once |
| `terminal.output({ running })` | The output's scroll surface, such as Code Block's `<pre>` | A 16rem limit, `aria-busy` while `running`, and `followScroll()` from `scroll-follow.ts`: it starts at its newest line and follows each new one while the reader is at the end |
| `terminal.empty()` | A `<p>` in the panel | Muted text, such as "Waiting for output" or "No output" |

Put the icon, title and status words in the trigger with `trace.icon()`, `trace.title()` and `trace.status()`; `TerminalIcon` is the row's icon. The row's open state lives in its `collapsible.Context`: `defaultOpen` for a row that starts open, or `open` from your state, such as the demo's, which opens each row with its first output unless the reader opened or closed it. Each open or close is a bubbling, cancelable `CollapsibleChangeEvent` from the trigger, which `onCollapsibleChange()` reads, in place of shadcn's `onOpenChange`. A listener that calls `preventDefault()` keeps the row as it is, so a row you control applies the change once the event has reached every listener, as the demo does.

Once the reader scrolls back, with the wheel, touch or the keyboard, the output stays where they are; scrolling to the end follows again. A wheel turned or a key pressed toward older lines, such as Arrow Up, Page Up or Home, stops following before its scroll lands, so a line that arrives first doesn't pull the output back to the end, and neither does one that arrives right after a drag of the scrollbar. When `running` turns true again, the new run starts at its end. Code Block's `<pre>` is a tab stop, so the keyboard scrolls it.

Types: `TerminalRun` (`command`, `output`, `running`, `exitCode`, `error`), `TerminalRunState`, `TerminalState`, `TerminalSummary` and `TerminalOutputOptions`.

### The examples

| Export | What it shows | Props |
| --- | --- | --- |
| `TerminalDemo` | shadcn's demo: lint, test and build. Replay streams them line by line in an announcing list | `delay`: milliseconds between lines, 200 |
| `TerminalError` | A command that exits with code 1, open on its output | |
| `TerminalStates` | Running, done without output, not found, and an exit code | |

## Source and behavior map

| shadcn | RemixCN |
| --- | --- |
| Trace with a TraceCollapsible per command, and a CodeBlock with `size="sm"`, `wrap` and `max-h-64` | A `collapsible.Context` per command with `terminal.trigger()` and `trace.content()`, and Code Block's `<pre>` with `terminal.output()`: the same composition with a 16rem limit |
| The exit code table | `summarizeTerminal` |
| Open while running: `open ?? (running && output.length > 0)` | `open` from your state: the demo opens a row with its first output and keeps it as the reader leaves it, as the page asks ("leave it open or closed after that") |
| `onOpenChange` | `CollapsibleChangeEvent`, which bubbles from the trigger and can be cancelled |
| The AI SDK's data part with the tool call's id | Your entry passes the output it holds; the demo replays it with timers tied to `handle.signal` |
| lucide's TerminalIcon | `TerminalIcon`, drawn on RemixCN's 24 by 24 grid |

AI SDK Elements' copy and clear buttons aren't ported, as shadcn's page leaves them out; a `<button>` with `codeBlock.copy(text)` can sit next to the trigger.

## Accessibility checks

- The trigger is a native button named by its title and status, so Enter and Space open it, and the status never rests on color.
- In an announcing Trace, each change of state is read once, such as "Ran pnpm build". The streamed output isn't a live region, so screen readers aren't flooded.
- The output is a focusable, left-to-right region the keyboard scrolls, also in right-to-left pages.
- Without output there's plain text, not an empty box.
- `registry/lib/terminal-mixins.test.browser.tsx` mounts each mixin on a plain element. `test/terminal.test.e2e.ts` checks keyboard use, a change a listener cancels, scrolling back while output streams, the server HTML with and without JavaScript, axe's WCAG 2.2 A and AA rules in both themes, and reflow at 320px with text at 200%.
