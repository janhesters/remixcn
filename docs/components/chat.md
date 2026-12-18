# Chat

The thread of a conversation with an agent. Each turn is an AI Message inside a Message Scroller. The person's message is the scroll anchor, so a new question settles near the top and the reply streams in under it. Below the thread sit Suggestions and a Prompt Input. It's an AI Elements pattern, a recipe of RemixCN's Message Scroller, AI Message, Prompt Input and Suggestion, and installs as `@remixcn/chat`.

- Source: `registry/examples/chat.tsx`. Needs `registry/ui/message-scroller.tsx`, `registry/ui/message.tsx`, `registry/ui/bubble.tsx`, `registry/ui/attachment.tsx`, `registry/ui/button.tsx`, `registry/ui/empty.tsx`, `registry/ui/input-group.tsx`, `registry/ui/spinner.tsx`, `registry/ui/tooltip.tsx`, `registry/examples/ai-message.tsx`, `registry/examples/model-selector.tsx`, `registry/examples/prompt-input.tsx`, `registry/examples/suggestion.tsx`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and what they need. `npx shadcn@latest add @remixcn/chat` installs all of them.
- Example: `ChatDemo`, a scripted conversation in one client entry, in the same file. Run it with `bun run chat-examples` (http://localhost:4525/), and `bun run capture:chat-examples` writes the screenshots in `docs/images/chat/`.
- Upstream: shadcn/ui's AI Elements [`chat.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/chat.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/chat), and the [`chat-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/chat-demo.tsx) example.

## How it runs

| Part | Before the script runs, and without JavaScript | Once it runs |
| --- | --- | --- |
| The transcript | Every message is in the page, in a log inside the scroll area named Messages | Opens at the end, or where `defaultScrollPosition` says, and follows the reply at the live edge |
| The field | Posts the text and files to your `action`, as Prompt Input does | Calls your `onSend` instead |
| Suggestions | Disabled, so a press sends nothing before `onSend` can | Call your `onSend` with the suggestion alone |
| Copy, Edit, Retry, the ratings, Stop | Disabled, since only the script runs them. Stop waits for the script too, as AI Message's actions do | Work, as AI Message describes |

## Usage

```tsx
import { Chat } from '#remixcn/components/chat.tsx'
import type { ChatMessage, ChatStatus } from '#remixcn/components/chat.tsx'

<div style="height: 36rem">
  <Chat
    messages={messages}
    status={status}
    suggestions={['Fix the failing build']}
    onSend={({ text, files }) => send(text, files)}
    onStop={() => controller.abort()}
    onRetry={(id) => retry(id)}
    onRate={(rating, id) => rate(id, rating)}
  />
</div>
```

Chat holds no conversation of its own. You keep the messages and the status, and update them as the reply arrives: append the question, set `submitted`, append the reply with a stable `id`, grow its `text` while `streaming`, then set `ready`. Chat fills its parent, so give the parent a height.

Chat runs inside your client entry, as `ChatDemo` does. It isn't one itself: an entry's props must serialize to JSON, so it couldn't take your callbacks. `ChatDemo` takes serializable seed messages and a title, and keeps its timers, files and callbacks inside. It stops its stream when its entry goes away, through `handle.signal`.

## API

### `Chat`

- `messages`: `ChatMessage[]`, each `{ id, role, text, files?, rating?, stopped? }`. Keep `id` the same while a reply streams and when it's retried, so its row, its focus and its rating stay. The text renders escaped, with fenced code in a Code Block.
- `status`: `ready`, `submitted`, `streaming` or `error`, the AI SDK's statuses. `submitted` shows a pending row after the question. `streaming` marks the last reply busy. `error` counts as ready.
- `onSend(message)`: gets Prompt Input's `{ text, files, formData }` when the person sends or picks a suggestion. Return `false` to keep the text and the files. While the agent answers, Send is off, as in AI Elements' Chat, and nothing is sent: the text stays, and Enter says why in a status.
- `onStop()`: shows Stop in the field while the agent answers. Focus goes to the field once Stop goes away.
- `onRetry(id)`, `onRate(rating, id)`, `onEdit(edit)`: AI Message's actions, whose events Chat hears on its root. Edit puts the question back in the field and focuses it. While the agent answers, every reply's Retry waits, focusable, so a retry never starts beside a running reply. A reply without text, such as one stopped before its first chunk, offers Retry alone: it has nothing to copy or rate.
- `suggestions`: prompts above the field, sent in one press. They stay focusable but do nothing while the agent answers.
- `action`, `accept`, `multiple`, `placeholder`: the field's form, file input and textarea take them. `children` are your controls in the field, such as the Model Selector menus.
- `promptLabels`: your own words for the field, `ChatPromptLabels`: `message`, `attach`, `send`, `remove(fileName)`, `attached(count)` and `files`.
- `defaultScrollPosition`: Message Scroller's, the end by default.
- `labels`, `messageLabels`: your own words for Chat's text, and for the messages' actions and code blocks. `chatLabels` and `chatMessageLabels` hold the defaults.

### `ChatDemo`

A client entry with a scripted agent: three questions, each answered in streamed chunks, a fallback answer for anything else, and Reset. A reply stopped before its first chunk still gets its row, empty and marked Stopped, so Retry answers the same turn, and its finished answer is read once. Reset shows the seeded thread again under a new `key`, so it opens at its usual position and a cancelled reply is never read. `messages` seeds the thread, `title` names it.

### `StopIcon`, `ChatEmptyIcon`

Stop's square and the empty conversation's dashed bubble.

## Behavior

- **Anchoring.** Each question is the scroll anchor of its turn, so a sent question moves near the top of the view and the reply grows under it.
- **The live edge.** While the reader is at the end, the transcript follows the reply. Once they scroll back, it keeps their place, and the jump button takes them to the latest message. From there it follows again.
- **Sending.** Enter or Send sends; a suggestion sends its own text and leaves the draft alone. While the agent answers, Send is off, as in AI Elements' Chat, and Stop sits beside it. Enter keeps the text, and a polite status says to stop the agent or wait. The field stays enabled, so focus never drops.
- **Stopping.** Stop ends the reply through your `onStop`, and focus moves to the field. It's disabled until the script runs, so it never shows as a button that does nothing. A message with `stopped` shows Stopped under it. When the reader stops before the first chunk, add the reply with `stopped` and empty text, as `ChatDemo` does, so the turn keeps its Retry, which is then its only action.
- **Empty.** Without messages, an Empty state and the suggestions take the transcript's place.
- **Files.** The names of a question's files show as Attachment chips above it.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `MessageScrollerProvider autoScroll`, `MessageScroller`, `Viewport`, `Content`, `Button` | `messageScroller.Context autoScroll` and the `root()`, `viewport()`, `content()` and `toBottom()` mixins on Chat's own elements | The viewport is the scroll area named Messages, and the content its log, `aria-busy` while a reply streams |
| `MessageScrollerItem messageId scrollAnchor` on the person's turn | `messageScroller.item({ messageId, scrollAnchor })` on each turn's row | Each message keeps its `id` |
| `Message` and `Bubble` per turn, `Markdown` for the reply | `message()`, `bubble()` and `aiMessage`'s roles | Escaped text with Code Blocks instead of a Markdown runtime, and AI Message's actions |
| Reasoning and tool rows in a `Trace` | Not shipped | Compose Trace, Reasoning or Tool in your own rows |
| `motion` entry animations | Not shipped | The scroller's own scroll behavior, which reduced motion respects |
| `Empty` with `MessageCircleDashedIcon` | `empty()` with `ChatEmptyIcon` | |
| `InputGroupTextarea` with a `+` menu and a send button | A form with the `promptInput` mixins, with `suggestions()` above | Native form, files, Stop while answering |
| `canSend` is false while `busy`, so Send is off | `sendDisabled` while the agent answers | Enter still reaches Chat, which says why in a status |
| No actions on the thread's replies; the Message page's Copy, ratings and Retry | AI Message's actions on each reply | Retry waits while any reply streams; a reply without text offers Retry alone |
| `useChat` and `createChat` | Your `messages`, `status` and callbacks | `ChatDemo` scripts its turns with timers |
| A tooltip Reset button | A text Reset button in the demo's header | |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- A suggestion goes from pending to streaming to ready; its question settles near the top, and the view is at the end once the reply ends.
- A reader who scrolls back while a reply streams keeps their place; the jump button returns them to the end, also while the same reply still streams, and the rest of it is followed.
- Typing with Shift+Enter, Stop with the keyboard, Retry, Copy and Edit; focus moves to the field when Stop goes away. A reply stopped before its first chunk offers Retry alone.
- In the browser lane: Send is off while the agent answers, an older reply's Retry waits while another streams, and a rating stays on its reply while that reply's and the next one's text change.
- Text with markup shows as text; attached files show by name.
- Without JavaScript, the saved thread shows and the field posts to its action.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, after a stopped reply, and at 320px with text at 200%.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
