# AI Message

An AI Elements pattern: one turn of a conversation. The person's message is a muted [Bubble](bubble.md) at the end of a [Message](message.md), and the agent's reply is text at the start, with its actions under each: Copy, Edit, Good response, Bad response and Retry. A thread of these turns is Chat.

- Source: `registry/examples/ai-message.tsx`, a pattern that installs in your components directory as `ai-message`, so the base `message` keeps its name. It exposes `aiMessage` and its events from `registry/lib/ai-message-mixins.tsx`. Needs `registry/ui/message.tsx`, `bubble.tsx`, `button.tsx`, `code-block.tsx`, `tooltip.tsx` and `input-group.tsx`, and `registry/lib/icons.tsx` and `styles.ts`. Input Group is for the demo's field.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Message page](https://ui.shadcn.com/docs/ai-elements/base/message), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/message.mdx) and its preview in `apps/v4/examples/base/message-pattern.tsx`.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  aiMessage,
  AiMessageText,
  onAiMessageEdit,
  onAiMessageRate,
  onAiMessageRetry,
  PencilIcon,
  RetryIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '#remixcn/components/ai-message.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { message } from '#remixcn/ui/message.tsx'

interface ThreadProps {
  question: { id: string; text: string }
  reply: { id: string; text: string }
  /** Whether the reply is still arriving. */
  streaming?: boolean
}

export const Thread = clientEntry(import.meta.url, function Thread(handle: Handle<ThreadProps>) {
  let status = ''
  let show = (next: string) => {
    status = next
    void handle.update()
  }

  return () => {
    let { question, reply, streaming } = handle.props
    let action = button({ variant: 'ghost', size: 'icon-sm' })

    return (
      <div
        mix={[
          // Put event.text back in your field.
          onAiMessageEdit((event) => show(`Edit ${event.messageId}`)),
          // Save event.rating: 'up', 'down' or null.
          onAiMessageRate((event) => show(`Rated ${event.messageId}: ${event.rating ?? 'none'}`)),
          // Answer again, such as with the AI SDK's regenerate({ messageId: event.messageId }).
          onAiMessageRetry((event) => show(`Retry ${event.messageId}`)),
        ]}
      >
        <aiMessage.Context key={question.id} messageId={question.id} text={question.text}>
          <div mix={message({ from: 'user' })}>
            <div mix={aiMessage.content()}>
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={[bubble.content(), aiMessage.text()]}>{question.text}</div>
              </div>
              <div mix={aiMessage.actions()}>
                <button aria-label="Edit" mix={[action, aiMessage.edit()]}>
                  <PencilIcon />
                </button>
              </div>
            </div>
          </div>
        </aiMessage.Context>
        <aiMessage.Context key={reply.id} messageId={reply.id} text={reply.text} streaming={streaming}>
          <div mix={message({ from: 'assistant' })}>
            <div mix={aiMessage.content()}>
              <div mix={aiMessage.body()}>
                <AiMessageText text={reply.text} />
              </div>
              <div mix={aiMessage.actions()}>
                <button aria-label="Copy" mix={[action, aiMessage.copy()]} />
                <button aria-label="Good response" mix={[action, aiMessage.rate('up')]}>
                  <ThumbsUpIcon />
                </button>
                <button aria-label="Bad response" mix={[action, aiMessage.rate('down')]}>
                  <ThumbsDownIcon />
                </button>
                <button aria-label="Retry" mix={[action, aiMessage.retry()]}>
                  <RetryIcon />
                </button>
              </div>
            </div>
          </div>
        </aiMessage.Context>
        <p role="status">{status}</p>
      </div>
    )
  }
})
```

You render every element inside your client entry. `aiMessage.Context` holds what one message's parts share, and renders nothing: put it around the `message()` and key it by the message's id. The question's bubble is the base [Bubble](bubble.md). An action shows when you render its button.

Listen on the thread for every message's events, or on one message. To show an action's name on hover and focus, put the button in a `tooltip.Context` and add `tooltip.trigger({ describe: false })`, as `AiMessageDemo` does.

## Content

`AiMessageText` shows plain text: paragraphs at blank lines, and code fenced with ```` ``` ```` or `~~~` in a [Code Block](code-block.md) with its language as the title and a copy button. Nothing else is read as Markdown, and every character renders as text, so `<script>` in a reply shows as written. While a fence is still open, the code runs to the end of the text, so a streaming reply shows its code as it arrives. `splitMessageText()` returns the blocks.

To render the reply yourself, such as from a Markdown renderer, put your elements in `aiMessage.body()`. Copy still copies the Context's `text`.

## Streaming

A new chunk updates the same message: its rating, its copy feedback and the focus on its actions stay. While the Context's `streaming` is true:

- the reply's body is `aria-busy="true"`, so screen readers wait for it to settle,
- the ratings and Retry stay focusable but do nothing (`aria-disabled="true"`), so focus never falls to the page when a retry starts,
- Copy copies the text so far, and its "Copied" stays for its two seconds while more chunks arrive. The next press copies the text as it is then.

## Composition

```text
aiMessage.Context
└── <div mix={message({ from })}>
    └── <div mix={aiMessage.content()}>
        ├── <div mix={bubble({ align: 'end', variant: 'muted' })}> for the person
        │   └── <div mix={[bubble.content(), aiMessage.text()]}>
        ├── <div mix={aiMessage.body()}> for the reply
        │   └── AiMessageText, or your elements
        └── <div mix={aiMessage.actions()}>
            └── <button mix={[button(…), aiMessage.copy()]}>, edit(), rate('up'), rate('down') or retry()
```

## API

### `aiMessage.Context`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `messageId` | `string` | required | The message's id, which its events carry. Another id starts without a rating |
| `text` | `string` | required | The plain text Copy copies and Edit hands back |
| `streaming` | `boolean` | `false` | Marks the body busy and holds the ratings and Retry |
| `rating` | `'up' \| 'down' \| null` | not set: kept by the message | The rating, for a rating you hold |

### Layout: `aiMessage.content()`, `body()`, `text()`, `actions()`

`content()` is `message.content()` with a turn's gap, and `actions()` is `message.footer()` as a row of actions, which under a reply starts where the text does. `body()` holds the reply's blocks and is busy while it streams. `text()` keeps line breaks, on a `<p>` or beside `bubble.content()`.

### Actions

Each goes on a `<button>` you render and name. All are disabled until your client entry runs. `body()` and the actions need an `aiMessage.Context`.

| Mixin | What it does |
| --- | --- |
| `aiMessage.copy({ copiedLabel?, failedLabel? })` | Copies the message's text as [Code Block's](code-block.md) `codeBlock.copy()` does: a check for two seconds and "Copied" in a status once the browser confirms, or "Couldn't copy" when it refuses. An empty button draws its own icon |
| `aiMessage.edit()` | Announces `AiMessageEditEvent` |
| `aiMessage.rate('up' \| 'down')` | Toggles with `aria-pressed`, and announces `AiMessageRateEvent` |
| `aiMessage.retry()` | Announces `AiMessageRetryEvent`. `disabled`, such as while another reply of the thread streams, holds it focusable, as it does a rating |

### Events

Each bubbles and can be canceled. A press the caller's own `click` listener cancels announces nothing.

| Listener | Event | Afterwards |
| --- | --- | --- |
| `onAiMessageEdit()` | `AiMessageEditEvent`: `messageId`, `text` | Nothing changes in the message: put the text in your field |
| `onAiMessageRate()` | `AiMessageRateEvent`: `messageId`, `rating`, which is `null` when the person takes it back | The message keeps the rating, unless you hold it. `preventDefault()` keeps the current one |
| `onAiMessageRetry()` | `AiMessageRetryEvent`: `messageId` | The message drops the rating it keeps and Copy's result. `preventDefault()` keeps both |

### `AiMessageText` and `splitMessageText()`

`AiMessageText` takes `text` and `labels`, the words of its code blocks, and renders the blocks. `splitMessageText(text)` returns `AiMessageBlock[]`: `{ kind: 'text', text }` or `{ kind: 'code', code, language, closed }`.

## How it runs

The actions stay disabled until your client entry runs in the browser, so server HTML never shows a button that does nothing. `AiMessageDemo` and `AiMessageCustomContent` are client entries without props: the demo streams a scripted reply from timers, and keeps its rating and field in its own state.

## Differences from shadcn

- shadcn's page composes Message, Bubble, Button and Tooltip in place, with `onClick` handlers. RemixCN composes the same elements, and `aiMessage` adds the shared rating, streaming state and copy feedback with events that name their message.
- shadcn renders the reply with Streamdown. RemixCN adds no Markdown runtime: the text renders escaped with fenced code in Code Blocks, and you render your own elements for anything richer.
- Copy is Code Block's copy button: it waits for the browser's answer and says when the write fails. Its answer stays while the text grows, where Code Block's clears on every change, so the reply's Copy and its code's Copy keep their feedback through a stream, and Retry clears it.
- The ratings and Retry wait while the reply streams, and the reply's body is `aria-busy`.
- Retry and Edit work in the demo: Retry streams the reply again, and Edit puts the question back in a field below.
- The icons are RemixCN's own.

## Accessibility

- Each action is a native button you name with `aria-label`. The demo's tooltip repeats the name, so it doesn't describe the button too.
- The ratings say their state with `aria-pressed`, and a pressed thumb fills in, so the state never relies on color.
- Copy says "Copied" or "Couldn't copy" in a `role="status"` region.
- A streaming reply is `aria-busy`; its actions keep their place and focus while chunks arrive.
- The demo's field has a label, Enter sends and Shift+Enter starts a new line, and Send stays focusable while it waits.
