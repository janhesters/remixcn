# Chat

The thread of a conversation with an agent. Each turn is an AI Message inside a Message Scroller. The person's message is the scroll anchor, so a new question settles near the top and the reply streams in under it. Below the thread sit Suggestions and a Prompt Input. It's an AI Elements pattern, a recipe of RemixCN's Message Scroller, AI Message, Prompt Input and Suggestion, and installs as `@remixcn/chat`.

- Source: `registry/examples/chat.tsx`, with its mixins in `registry/lib/chat-mixins.tsx`. Needs `registry/ui/message-scroller.tsx`, `registry/ui/message.tsx`, `registry/ui/bubble.tsx`, `registry/ui/attachment.tsx`, `registry/ui/button.tsx`, `registry/ui/empty.tsx`, `registry/ui/input-group.tsx`, `registry/ui/spinner.tsx`, `registry/ui/tooltip.tsx`, `registry/examples/ai-message.tsx`, `registry/examples/model-selector.tsx`, `registry/examples/prompt-input.tsx`, `registry/examples/suggestion.tsx`, `registry/lib/icons.tsx` and what they need. `npx shadcn@latest add @remixcn/chat` installs all of them.
- Example: `ChatDemo`, a scripted conversation in one client entry, in the same file. Run it with `bun run chat-examples` (http://localhost:4525/), and `bun run capture:chat-examples` writes the screenshots in `docs/images/chat/`.
- Upstream: shadcn/ui's AI Elements [`chat.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/chat.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/chat), and the [`chat-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/chat-demo.tsx) example.

## How it runs

| Part | Before the script runs, and without JavaScript | Once it runs |
| --- | --- | --- |
| The transcript | Every message is in the page, in a log inside the scroll area you name | Opens at the end, or where `defaultScrollPosition` says, and follows the reply at the live edge |
| The field | Posts the text and files to its form's `action`, as Prompt Input does | Announces `ChatSendEvent`; a listener that cancels it handles the message |
| Suggestions | Disabled, so a press sends nothing before a listener can | Announce `ChatSendEvent` with the suggestion alone |
| Copy, Edit, Retry, the ratings, Stop | Disabled, since only the script runs them | Work, as AI Message describes; Stop announces `ChatStopEvent` |

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { chat, ChatMessages, onChatSend, onChatStop, StopIcon } from '#remixcn/components/chat.tsx'
import type { ChatMessage, ChatStatus } from '#remixcn/components/chat.tsx'
import { ArrowUpIcon } from '#remixcn/components/model-selector.tsx'
import { promptInput } from '#remixcn/components/prompt-input.tsx'
import { ArrowDownIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { messageScroller } from '#remixcn/ui/message-scroller.tsx'

// Chat fills its parent, so give the parent a height.
export const Conversation = clientEntry(
  import.meta.url,
  function Conversation(handle: Handle<{ messages: ChatMessage[] }>) {
    let messages = handle.props.messages
    let status: ChatStatus = 'ready'

    return () => (
      <chat.Context status={status}>
        <div
          mix={[
            chat(),
            // Send event.text and event.files, such as with the AI SDK's sendMessage(), and keep its messages and status.
            onChatSend((event) => {
              event.preventDefault()
              event.clear()
              messages = [...messages, { id: crypto.randomUUID(), role: 'user', text: event.text }]
              status = 'submitted'
              void handle.update()
            }),
            onChatStop(() => {
              status = 'ready'
              void handle.update()
            }),
          ]}
        >
          <div mix={chat.thread()}>
            <messageScroller.Context autoScroll>
              <div mix={messageScroller.root()}>
                <div aria-label="Messages" mix={messageScroller.viewport()}>
                  <div mix={[messageScroller.content(), chat.transcript()]}>
                    <ChatMessages messages={messages} status={status} retry={false} />
                  </div>
                </div>
                <button
                  aria-label="Scroll to the latest message"
                  mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}
                >
                  <ArrowDownIcon />
                </button>
              </div>
            </messageScroller.Context>
          </div>
          <div mix={chat.composer()}>
            <promptInput.Context>
              <form method="post" action="/chat" mix={promptInput()}>
                <div mix={inputGroup()}>
                  <textarea
                    name="text"
                    aria-label="Message"
                    mix={[inputGroup.control(), promptInput.textarea(), chat.field()]}
                  />
                  <div mix={inputGroup.addon({ align: 'block-end' })}>
                    <div mix={promptInput.tools()}>
                      {status === 'submitted' || status === 'streaming' ? (
                        <button
                          aria-label="Stop"
                          mix={[inputGroup.button({ size: 'icon-sm', variant: 'outline' }), chat.stop()]}
                        >
                          <StopIcon />
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="submit"
                      aria-label="Send"
                      mix={[
                        inputGroup.button({ size: 'icon-sm', variant: 'default' }),
                        promptInput.submit(),
                        chat.send(),
                      ]}
                    >
                      <ArrowUpIcon />
                    </button>
                  </div>
                </div>
              </form>
            </promptInput.Context>
            <p mix={chat.notice('The agent is still answering. Stop it, or send once it ends.')} />
          </div>
        </div>
      </chat.Context>
    )
  },
)
```

You render every part and give it its mixin inside a `chat.Context`, as `ChatDemo` does. Chat holds no conversation of its own: you keep the messages and the status, and update them as the reply arrives: append the question, set `submitted`, append the reply with a stable `id`, grow its `text` while `streaming`, then set `ready`. Chat fills its parent, so give the parent a height.

Its parts announce bubbling events in place of callbacks, so a listener on the element with `chat()`, or around it, hears them: `onChatSend()` and `onChatStop()`, and AI Message's `onAiMessageRetry()`, `onAiMessageRate()` and `onAiMessageEdit()`. The mixins run in the browser inside your client entry, as `ChatDemo` does. `ChatDemo` takes serializable seed messages and a title, and keeps its timers, files and listeners inside. It stops its stream when its entry goes away, through `handle.signal`.

## API

### `chat.Context`

- `status`: `ready`, `submitted`, `streaming` or `error`, the AI SDK's statuses. `error` counts as ready. It renders nothing: put it around the element with `chat()`.

### `chat()` and its roles

- `chat()`: the root, a grid of the thread over the composer, with `data-status`. It turns Prompt Input's submit and Suggestion's pick into `ChatSendEvent`. While the agent answers, it holds both, and every reply's Retry, as they pass it on their way in, so their events reach no listener inside the element with `chat()` and no bubbling listener on it or around it. Only a capture listener on that element or around it still sees them. The text stays, and after a send `chat.notice()` says why. It puts an edited question back in the field and focuses it.
- `chat.thread()`, `chat.composer()`: the room for the transcript, and the room under it for the suggestions and the field.
- `chat.transcript()`: beside `messageScroller.content()`, the gap between turns and room for the actions' focus rings. It's `aria-busy` while a reply streams.
- `chat.empty()`: lets `empty()` fill the thread while there are no messages.
- `chat.files()`, `chat.pending()`, `chat.stopped()`: the person's files above their message, the status while the reply is on its way, and the note under a reply they stopped.
- `chat.field()`: beside `promptInput.textarea()`, the field Edit fills and that takes the focus after a suggestion or Stop.
- `chat.stop()`: a button that announces `ChatStopEvent`, disabled until your client entry runs. Render it only while the agent answers; once it leaves with focus, the field takes it.
- `chat.send()`: beside `promptInput.submit()`, Send off while the agent answers, as in AI Elements' Chat. Until the script runs, the browser posts the form.
- `chat.notice(text)`: an empty `<p>` that says `text`, a polite status, after a send while the agent answers, until it's done.

### Events

- `ChatSendEvent`, heard by `onChatSend()`: `text`, `files`, `formData()` and `clear()`, as Prompt Input's submit gives them. Cancel it with `preventDefault()` to handle the message, and call `clear()` to empty the field. Otherwise a send from the field goes on, and the browser posts the form to its action. A suggestion sends its text alone, with the form's other controls, such as the model, and only through this event: once the script runs, it never posts, canceled or not, also as a submit button, and the draft stays.
- `ChatStopEvent`, heard by `onChatStop()`: end the reply, such as with the AI SDK's `stop`. Afterwards the field takes the focus; cancel it to keep the focus on Stop.
- Retry, the ratings and Edit are AI Message's `AiMessageRetryEvent`, `AiMessageRateEvent` and `AiMessageEditEvent`.

### `ChatMessages`

Renders the turns as rows of your `messageScroller.content()`.

- `messages`: `ChatMessage[]`, each `{ id, role, text, files?, rating?, stopped? }`. Keep `id` the same while a reply streams and when it's retried, so its row, its focus and its rating stay. The text renders escaped, with fenced code in a Code Block.
- `status`: `submitted` shows a pending row after the question. `streaming` marks the last reply busy, and while either lasts, every Retry waits, focusable.
- `rate`, `retry`: show the ratings and Retry on each reply. Both default to true. A reply without text, such as one stopped before its first chunk, offers Retry alone: it has nothing to copy or rate.
- `labels`: your own words, `ChatLabels`, for the actions, the code blocks, the pending row, the Stopped note and the files. `chatLabels` holds the defaults.

### `ChatDemo`

A client entry with a scripted agent: three questions, each answered in streamed chunks, a fallback answer for anything else, and Reset. A reply stopped before its first chunk still gets its row, empty and marked Stopped, so Retry answers the same turn, and its finished answer is read once. Reset shows the seeded thread again under a new `key`, so it opens at its usual position and a cancelled reply is never read. `messages` seeds the thread, `title` names it.

### `StopIcon`, `ChatEmptyIcon`

Stop's square and the empty conversation's dashed bubble.

## Behavior

- **Anchoring.** Each question is the scroll anchor of its turn, so a sent question moves near the top of the view and the reply grows under it.
- **The live edge.** While the reader is at the end, the transcript follows the reply. Once they scroll back, it keeps their place, and the jump button takes them to the latest message. From there it follows again.
- **Sending.** Enter or Send sends; a suggestion sends its own text and leaves the draft alone. While the agent answers, Send is off, as in AI Elements' Chat, and Stop sits beside it. Enter keeps the text, and a polite status says to stop the agent or wait. The field stays enabled, so focus never drops.
- **Stopping.** Stop announces `ChatStopEvent`, your listener ends the reply, and focus moves to the field. It's disabled until the script runs, so it never shows as a button that does nothing. A message with `stopped` shows Stopped under it. When the reader stops before the first chunk, add the reply with `stopped` and empty text, as `ChatDemo` does, so the turn keeps its Retry, which is then its only action.
- **Empty.** Without messages, an Empty state and the suggestions take the transcript's place.
- **Files.** The names of a question's files show as Attachment chips above it.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `MessageScrollerProvider autoScroll`, `MessageScroller`, `Viewport`, `Content`, `Button` | `messageScroller.Context autoScroll` and the `root()`, `viewport()`, `content()` and `toBottom()` mixins on your elements, with `chat.transcript()` | The viewport is the scroll area named Messages, and the content its log, `aria-busy` while a reply streams |
| `MessageScrollerItem messageId scrollAnchor` on the person's turn | `messageScroller.item({ messageId, scrollAnchor })` on each turn's row | Each message keeps its `id` |
| `Message` and `Bubble` per turn, `Markdown` for the reply | `message()`, `bubble()` and `aiMessage`'s roles | Escaped text with Code Blocks instead of a Markdown runtime, and AI Message's actions |
| Reasoning and tool rows in a `Trace` | Not shipped | Compose Trace, Reasoning or Tool in your own rows |
| `motion` entry animations | Not shipped | The scroller's own scroll behavior, which reduced motion respects |
| `Empty` with `MessageCircleDashedIcon` | `empty()` and `chat.empty()` with `ChatEmptyIcon` | |
| `InputGroupTextarea` with a `+` menu and a send button | A form with the `promptInput` mixins, with `suggestions()` above | Native form, files, Stop while answering |
| `canSend` is false while `busy`, so Send is off | `chat.send()` while the agent answers | Enter still reaches `chat()`, which says why in `chat.notice()` |
| No actions on the thread's replies; the Message page's Copy, ratings and Retry | AI Message's actions on each reply | Retry waits while any reply streams; a reply without text offers Retry alone |
| `useChat` and `createChat` | Your `messages` and `status` in `chat.Context`, and listeners for `ChatSendEvent`, `ChatStopEvent` and AI Message's events | `ChatDemo` scripts its turns with timers |
| A tooltip Reset button | A text Reset button in the demo's header | |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- A suggestion goes from pending to streaming to ready; its question settles near the top, and the view is at the end once the reply ends.
- A reader who scrolls back while a reply streams keeps their place; the jump button returns them to the end, also while the same reply still streams, and the rest of it is followed.
- Typing with Shift+Enter, Stop with the keyboard, Retry, Copy and Edit; focus moves to the field when Stop goes away. A reply stopped before its first chunk offers Retry alone.
- In the browser lane, the chat mixins on plain elements: a sent message and a picked suggestion announce `ChatSendEvent`, a message nobody handles posts while a suggestion nobody handles posts nothing, also as a submit button, Send is off and a send waits with its notice while the agent answers, Edit fills the field, Retry is held from listeners on the root and around it, and Stop gives the field its focus, also when it leaves with the reply.
- In the browser lane: an older reply's Retry waits while another streams, and a rating stays on its reply while that reply's and the next one's text change.
- Text with markup shows as text; attached files show by name.
- Without JavaScript, the saved thread shows and the field posts to its action.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes, after a stopped reply, and at 320px with text at 200%.

Not checked, so not claimed: screen readers, Safari itself and Windows forced colors. This isn't an accessibility certification.
