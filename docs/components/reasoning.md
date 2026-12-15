# Reasoning

The model's thinking as one row: "Thinking" while it streams, then "Thought" with the time it took. It opens while the text streams in and closes when it's done, unless the reader opened or closed it. It's an AI Elements pattern built on [Trace](trace.md).

- Source: `registry/examples/reasoning.tsx`, a pattern. Needs `registry/ui/trace.tsx`, `collapsible.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Reasoning page](https://ui.shadcn.com/docs/ai-elements/base/reasoning), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/reasoning.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/reasoning-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/reasoning installs it in your components directory.
import { Reasoning, ReasoningContent, ReasoningTrigger } from './reasoning.tsx'
import { trace } from './ui/trace.tsx'

<div mix={trace()}>
  {parts.map((part, index) => (
    <Reasoning key={index} streaming={part.streaming} duration={part.seconds}>
      <ReasoningTrigger />
      <ReasoningContent>{part.text}</ReasoningContent>
    </Reasoning>
  ))}
</div>
```

Some models send several reasoning parts in one message: give each its own `Reasoning` in the same list with `trace()`. The parts run in the browser inside your client entry, which owns the stream. Before the script runs, and on a page that only renders on the server, they show the state they start in.

## Parts

| Part | Renders | Props |
| --- | --- | --- |
| `Reasoning` | The row: a Trace row in a `collapsible.Context` once there's text, a plain wrapper before | `streaming`, `duration` (seconds), `open`, `defaultOpen`, `onOpenChange(open)` |
| `ReasoningTrigger` | A `trace.line()` with a spinner and "Thinking", or a check, "Thought" and the duration; a button with `trace.trigger()` around it once there's text | children replace the title; `button` props |
| `ReasoningContent` | A panel with `trace.content()` that keeps line breaks; nothing before there's text | `div` props, `collapsible.panel()`'s options, children (the text) |
| `formatReasoningDuration` | "5s" or "1m 4s" | seconds |

## Behavior

- **Open state.** Left alone, the row is open while `streaming` and closed once it ends. Once the reader opens or closes it, their choice wins until the next stream starts, so new text never undoes it. `open` makes it controlled; `defaultOpen` sets a starting choice.
- **Nothing to open.** While the content has no text, the row is a plain line that says "Thinking (in progress)", not a button.
- **Duration.** The AI SDK doesn't time reasoning: measure it on the server and pass `duration`. It shows after the title once the stream ends.
- **Status.** While it streams, the title shimmers and hidden words say "(in progress)". Reduced motion stops the spinner and the shimmer.
- **Keyboard.** The row is a native button: Tab reaches it, Enter and Space open and close it.
- **Without JavaScript.** The row shows its first state, and its button does nothing.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Reasoning` with `isStreaming`, `open`, `defaultOpen`, `onOpenChange`, `duration` | `Reasoning` with `streaming`, `open`, `defaultOpen`, `onOpenChange`, `duration` | A row for your `Trace`, so several parts share one |
| `ReasoningTrigger` with the Shimmer | `ReasoningTrigger` | Trace's running status shimmers the title; the duration is a `trace.description()`, as the page's Duration section shows |
| `ReasoningContent` with Streamdown | `ReasoningContent` | Plain text with its line breaks; render Markdown yourself if you need it |
| The page's `ReasoningLine`: a line until text arrives, `open ?? running` | Built in | |
| `useReasoning` context | Remix context inside the parts | Not exported |
| `reasoning-demo` | `ReasoningDemo` | Played from a script; the question is plain text instead of a Bubble |

## Examples

| Export | What it shows |
| --- | --- |
| `ReasoningFinished` | Done and open, with the duration |
| `ReasoningCollapsed` | Done and closed |
| `ReasoningInProgress` | Open while text streams in |
| `ReasoningEmpty` | Thinking with no text yet: a line with nothing to open |
| `ReasoningDemo` | A stream played from a script, with Run and Run again |
| `ReasoningPreview` | The client entry behind them, from plain JSON seed props |

## Accessibility checks

Automated in Chromium, Firefox and WebKit (`test/thinking.test.e2e.ts`): each named state, the row following the stream and keeping the reader's choice while text arrives, the first state through hydration and without JavaScript, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
