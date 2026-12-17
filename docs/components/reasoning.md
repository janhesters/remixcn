# Reasoning

The model's thinking as one row: "Thinking" while it streams, then "Thought" with the time it took. It opens while the text streams in and closes when it's done, unless the reader opened or closed it. It's an AI Elements pattern built on [Trace](trace.md) and [Collapsible](collapsible.md).

- Source: `registry/examples/reasoning.tsx`, a pattern, and `registry/lib/reasoning-mixins.ts`, the mixins it exposes. Needs `registry/lib/trace-mixins.tsx`, `registry/ui/trace.tsx`, `collapsible.tsx`, `spinner.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run thinking-examples`.
- Upstream: the AI Elements [Reasoning page](https://ui.shadcn.com/docs/ai-elements/base/reasoning), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/reasoning.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/reasoning-demo.tsx).

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { reasoning, ReasoningLine } from '#remixcn/components/reasoning.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

interface ThinkingProps {
  text: string
  streaming: boolean
  seconds?: number
}

export const Thinking = clientEntry(import.meta.url, function Thinking(handle: Handle<ThinkingProps>) {
  // The reader's choice. Until they make one, the row is open while it streams.
  let choice: boolean | undefined
  let streaming = false
  // A listener around the row may still cancel the change, so the choice counts once the dispatch is over.
  let onChoice = onCollapsibleChange((event) => {
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { text, seconds } = handle.props
    // A new stream starts with the row following it again.
    if (handle.props.streaming && !streaming) choice = undefined
    streaming = handle.props.streaming

    let line = <ReasoningLine streaming={streaming} seconds={seconds} />
    if (!text) return <div mix={reasoning({ streaming })}>{line}</div>

    return (
      <collapsible.Context open={choice ?? streaming}>
        <div mix={reasoning({ streaming })}>
          <button mix={[reasoning.trigger({ streaming, seconds }), collapsible.trigger(), onChoice]}>{line}</button>
          <div mix={[reasoning.content(), collapsible.panel()]}>{text}</div>
        </div>
      </collapsible.Context>
    )
  }
})
```

You render the row, its button and its text. `reasoning()`'s mixins give them their look and status, `ReasoningLine` draws the line, and `collapsible.Context` holds whether the row is open. Some models send several reasoning parts in one message: give each its own row, inside a list with `trace()`. The parts run in the browser inside your client entry, which owns the stream. Before the script runs, and on a page that only renders on the server, they show the state they start in.

## Parts

| Part | On | Gives |
| --- | --- | --- |
| `reasoning({ streaming, announce })` | The row's element, such as a `<div>`, around its trigger and text, or its line alone | `trace()`'s row with the running status while `streaming`, and `data-streaming`; `announce` reads the change once it's done through a polite live region |
| `reasoning.trigger({ streaming, seconds })` | Your `<button>`, beside `collapsible.trigger()` | `trace.trigger()`'s look, with the chevron, `data-slot="reasoning-trigger"`, and `data-streaming`, or `data-seconds` once it's done. A mixin can't add text, so `ReasoningLine` inside shows the duration |
| `reasoning.content()` | The text's element, beside `collapsible.panel()` | `trace.content()`'s line down its start edge, line breaks kept, and `data-slot="reasoning-content"` |
| `ReasoningLine` | A component inside the trigger, or alone | A spinner and "Thinking", or a check, "Thought" and the duration, with the hidden status words. Props: `streaming`, `seconds`, children replace the title |
| `reasoningStatus(streaming)` | | `'running'` while it streams, or nothing |
| `reasoningStatusWords(streaming)` | | " (in progress)" while it streams, for `trace.status()` |
| `formatReasoningDuration(seconds)` | | "5s" or "1m 4s" |

## Behavior

- **Open state.** `collapsible.Context` holds it. The usage and the examples pass `open={choice ?? streaming}`: open while the text streams, closed once it ends, and the reader's choice, from `onCollapsibleChange()`, wins until the next stream starts, so new text never undoes it.
- **Events.** Each open and close is Collapsible's change event, which bubbles from the button and which a listener may cancel with `preventDefault()`. It replaces `onOpenChange`.
- **Nothing to open.** While there's no text, render the row with its line alone: a plain line that says "Thinking (in progress)", not a button.
- **Duration.** The AI SDK doesn't time reasoning: measure it on the server and pass `seconds`. It shows after the title once the stream ends.
- **Status.** While it streams, the title shimmers and hidden words say "(in progress)". Reduced motion stops the spinner and the shimmer.
- **Keyboard.** The row is a native button: Tab reaches it, Enter and Space open and close it.
- **Without JavaScript.** The row shows its first state, its button does nothing, and a closed row's text stays in the page, hidden.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Reasoning` with `isStreaming`, `open`, `defaultOpen`, `onOpenChange`, `duration` | `reasoning({ streaming })` on your row in a `collapsible.Context` with `open` or `defaultOpen` | Collapsible's bubbling change event replaces `onOpenChange`; a row for your `trace()` list, so several parts share one |
| `ReasoningTrigger` with the Shimmer | `reasoning.trigger({ streaming, seconds })` on your button, with `ReasoningLine` inside | Trace's running status shimmers the title; the duration is a `trace.description()`, as the page's Duration section shows |
| `ReasoningContent` with Streamdown | `reasoning.content()` on your element | Plain text with its line breaks; render Markdown yourself if you need it |
| The page's `ReasoningLine`: a line until text arrives, `open ?? running` | `ReasoningLine`, and your row without a button until there's text | The examples show both |
| `useReasoning` context | `collapsible.Context` | |
| `reasoning-demo` | `ReasoningDemo` | Played from a script; the question is plain text instead of a Bubble |

## Examples

| Export | What it shows |
| --- | --- |
| `ReasoningFinished` | Done and open, with the duration |
| `ReasoningCollapsed` | Done and closed, its text in the page, hidden |
| `ReasoningInProgress` | Open while text streams in |
| `ReasoningEmpty` | Thinking with no text yet: a line with nothing to open |
| `ReasoningDemo` | A stream played from a script, with Run and Run again |
| `ReasoningPreview` | The client entry behind them, from plain JSON seed props: `text`, `streaming`, `seconds`, `defaultOpen` |

## Accessibility checks

Automated in Chromium, Firefox and WebKit: the mixins on plain elements, hydration in place, a canceled change and the announcement once it's done (`registry/lib/reasoning-mixins.test.browser.tsx`), the row following the stream and keeping the reader's choice (`registry/examples/reasoning.test.browser.tsx`), and in `test/thinking.test.e2e.ts` each named state, the first state through hydration and without JavaScript, with a closed row's text in the page, axe-core's WCAG 2.2 A and AA rules in both color schemes, right-to-left text, and a 320px window with text at 200%.
