# AI Message

An AI Elements pattern: one turn of a conversation. The person's message is a muted [Bubble](bubble.md) at the end of a [Message](message.md), and the agent's reply is text at the start, with its actions under each: Copy, Edit, Good response, Bad response and Retry. A thread of these turns is Chat.

- Source: `registry/examples/ai-message.tsx`, a pattern that installs in your components directory as `ai-message`, so the base `message` keeps its name. Needs `registry/ui/message.tsx`, `bubble.tsx`, `button.tsx`, `code-block.tsx`, `tooltip.tsx` and `input-group.tsx`, and `registry/lib/icons.tsx` and `styles.ts`. Input Group is for the demo's field.
- Run the examples with `bun run turn-examples` (http://localhost:4524/).
- Upstream: shadcn/ui's [Message page](https://ui.shadcn.com/docs/ai-elements/base/message), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/message.mdx) and its preview in `apps/v4/examples/base/message-pattern.tsx`.

## Usage

Render it inside your client entry, where it can call you back. Key each message by its id:

```tsx
// npx shadcn@latest add @remixcn/ai-message installs it in your components directory.
import { AiMessage } from './ai-message.tsx'

{messages.map((message) => (
  <AiMessage
    key={message.id}
    messageId={message.id}
    from={message.role}
    text={textOf(message)}
    streaming={status === 'streaming' && message === messages.at(-1)}
    onEdit={({ text }) => putBackInTheField(text)}
    onRate={(rating, id) => saveFeedback(id, rating)}
    onRetry={(id) => regenerate({ messageId: id })}
  />
))}
```

An action shows when you pass its callback. Copy shows unless `copy={false}`.

## Content

Without children, the message shows its `text`: paragraphs at blank lines, and code fenced with ```` ``` ```` or `~~~` in a [Code Block](code-block.md) with its language as the title and a copy button. Nothing else is read as Markdown, and every character renders as text, so `<script>` in a reply shows as written. While a fence is still open, the code runs to the end of the text, so a streaming reply shows its code as it arrives. `splitMessageText()` returns the blocks, and `AiMessageText` renders them on their own.

Pass children to render the reply yourself, such as from a Markdown renderer. They take the place of the text, and Copy still copies `text`.

## Streaming

The component reads its props on every render, so a new chunk updates the same message: its rating, its copy feedback and the focus on its actions stay. While `streaming` is true:

- the reply's body is `aria-busy="true"`, so screen readers wait for it to settle,
- Good response, Bad response and Retry stay focusable but do nothing (`aria-disabled="true"`), so focus never falls to the page when a retry starts,
- Copy copies the text so far, and its "Copied" stays for its two seconds while more chunks arrive. The next press copies the text as it is then.

## Actions

| Action | Shows on | Shows when | What it does |
| --- | --- | --- | --- |
| Copy | both | `copy` isn't `false` | Copies `text` once the browser confirms the write, shows a check for two seconds and says "Copied" in a status, or says when the browser refuses |
| Edit | the person's message | `onEdit` | Calls `onEdit({ messageId, text })`, to put the text back in your field |
| Good response, Bad response | the reply | `onRate` | Toggles with `aria-pressed`, and calls `onRate(rating, messageId)` with `'up'`, `'down'` or `null` |
| Retry | the reply | `onRetry` | Calls `onRetry(messageId)`, and clears the rating it keeps and Copy's "Copied" or "Couldn't copy" for the new reply. With `retryDisabled`, it stays focusable but does nothing |

Each action is a ghost icon button named by its label, with a tooltip that shows the label on hover and keyboard focus. Add your own with `actions` and `AiMessageAction`.

## API

### `AiMessage`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `messageId` | `string` | required | The message's id. Callbacks get it back |
| `from` | `'user' \| 'assistant'` | required | The person's message renders as a Bubble at the end, the reply as text at the start |
| `text` | `string` | required | The plain text: what shows without children, and what Copy copies |
| `children` | `RemixNode` | | Your own content, in place of the text |
| `streaming` | `boolean` | `false` | Marks the reply busy and holds its ratings and Retry |
| `rating` | `'up' \| 'down' \| null` | not set: kept by the message | The rating, for a rating you hold. The buttons show it while you pass `onRate` |
| `onRate` | `(rating, messageId) => void` | | Shows the rating buttons on a reply |
| `onRetry` | `(messageId) => void` | | Shows Retry on a reply |
| `retryDisabled` | `boolean` | `false` | Holds Retry, focusable, such as while another reply of the thread streams |
| `onEdit` | `(edit: AiMessageEdit) => void` | | Shows Edit on the person's message |
| `copy` | `boolean` | `true` | Shows Copy |
| `actions` | `RemixNode` | | More actions after the built-in ones |
| `labels` | `Partial<AiMessageLabels>` | `aiMessageLabels` | The words of the actions and code blocks |
| `mix` | `MixValue` | | Mixins for the Message |

### `AiMessageAction`

A Button with `variant="ghost"`, `size="icon-sm"`, `aria-label={label}` and a tooltip. It takes every Button prop and a required `label`.

### `AiMessageCopyButton`

Code Block's copy button for text that grows: a ghost `<button>` with `button()` and `codeBlock.copy()`, which takes every Button option, `copiedLabel`, `failedLabel` and `resetKey`, and copies `value` as it is when pressed. Its "Copied" or "Couldn't copy" belongs to that press, so a new `value` doesn't clear it; a new `resetKey` does, as AI Message's Retry passes one for the next reply.

### `AiMessageText` and `splitMessageText()`

`AiMessageText` takes `text` and `labels` and renders the blocks. `splitMessageText(text)` returns `AiMessageBlock[]`: `{ kind: 'text', text }` or `{ kind: 'code', code, language, closed }`.

## How it runs

The actions stay disabled until the component runs in the browser inside your client entry, so server HTML never shows a button that does nothing. `AiMessageDemo` and `AiMessageCustomContent` are client entries without props: the demo streams a scripted reply from timers, and keeps its rating and field in its own state.

## Differences from shadcn

- shadcn's page composes Message, Bubble, Button and Tooltip in place. RemixCN ships them as the `AiMessage` part with typed data and callbacks, as AI SDK Elements' Message, MessageActions and MessageAction did.
- shadcn renders the reply with Streamdown. RemixCN adds no Markdown runtime: the text renders escaped with fenced code in Code Blocks, and you pass children for anything richer.
- Copy is Code Block's copy button: it waits for the browser's answer and says when the write fails. `AiMessageCopyButton` passes it a `resetKey` that stays while the text grows, where Code Block's button clears its answer on every change, so the reply's Copy and its code's Copy keep their feedback through a stream, and Retry clears it.
- An action shows only with its callback, as AI Elements renders each action with its handler: a `rating` without `onRate` shows no buttons that can't rate.
- The ratings and Retry wait while the reply streams, and the reply's body is `aria-busy`.
- Retry and Edit work in the demo: Retry streams the reply again, and Edit puts the question back in a field below.
- The icons are RemixCN's own.

## Accessibility

- Each action is a native button named by its label. The tooltip repeats the name, so it doesn't describe the button too.
- The ratings say their state with `aria-pressed`, and a pressed thumb fills in, so the state never relies on color.
- Copy says "Copied" or "Couldn't copy" in a `role="status"` region.
- A streaming reply is `aria-busy`; its actions keep their place and focus while chunks arrive.
- The demo's field has a label, Enter sends and Shift+Enter starts a new line, and Send stays focusable while it waits.
