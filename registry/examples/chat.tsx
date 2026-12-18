// RemixCN Chat: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { chat, onChatSend, onChatStop } from '#remixcn/lib/chat-mixins.tsx'
import type { ChatSendEvent, ChatStatus } from '#remixcn/lib/chat-mixins.tsx'
import { ArrowDownIcon, Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { attachment } from '#remixcn/ui/attachment.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { empty } from '#remixcn/ui/empty.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { messageScroller } from '#remixcn/ui/message-scroller.tsx'
import { message as messageRow } from '#remixcn/ui/message.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'
import {
  aiMessage,
  AiMessageText,
  aiMessageTextLabels,
  onAiMessageRate,
  onAiMessageRetry,
  PencilIcon,
  RetryIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '#remixcn/components/ai-message.tsx'
import type { AiMessageRating, AiMessageTextLabels } from '#remixcn/components/ai-message.tsx'
import { ArrowUpIcon } from '#remixcn/components/model-selector.tsx'
import { FileTextIcon, PlusIcon, onPromptInputFilesChange, promptInput } from '#remixcn/components/prompt-input.tsx'
import type { PromptInputFilesChangeEvent } from '#remixcn/components/prompt-input.tsx'
import { suggestion, suggestions } from '#remixcn/components/suggestion.tsx'

export { chat, ChatSendEvent, ChatStopEvent, onChatSend, onChatStop } from '#remixcn/lib/chat-mixins.tsx'
export type { ChatContextProps, ChatStatus } from '#remixcn/lib/chat-mixins.tsx'

// The thread of a conversation with an agent. You render its parts and give
// them the chat mixins inside a chat.Context, as ChatDemo does: the turns,
// each an AI Message, in a Message Scroller, and Suggestions and a Prompt
// Input below.
//
//   <chat.Context status={status}>
//     <div mix={[chat(), onChatSend(send), onChatStop(stop)]}>
//       <div mix={chat.thread()}>
//         <messageScroller.Context autoScroll>…</messageScroller.Context>
//       </div>
//       <div mix={chat.composer()}>
//         <promptInput.Context>
//           <form method="post" mix={promptInput()}>…</form>
//         </promptInput.Context>
//       </div>
//     </div>
//   </chat.Context>
//
// The person's message anchors the turn, so a new question settles near the
// top and the reply streams in under it. The view follows the reply while the
// reader stays at the end, keeps its place when they scroll back, and a
// button jumps to the latest message.
//
// Chat holds no conversation of its own: you keep the messages and the
// status, as the AI SDK's useChat gives them, and listen for the bubbling
// events of its parts: onChatSend() and onChatStop(), and AI Message's
// onAiMessageRetry(), onAiMessageRate() and onAiMessageEdit(). It runs in
// the browser inside your client entry. Without JavaScript, every message is
// in the page, and the field posts to its form's action.

/** A file attached to the person's message. Chat shows its name. */
export interface ChatFile {
  name: string
}

/** One message of the conversation. */
export interface ChatMessage {
  /** Stays the same while the message streams, so it keeps its row, its focus and its rating. */
  id: string
  role: 'user' | 'assistant'
  /** The plain text. It renders escaped, with fenced code in a Code Block. */
  text: string
  /** The files the person attached. */
  files?: ChatFile[]
  /** The reply's rating, for a rating you hold. Leave it out and the message keeps it. */
  rating?: AiMessageRating | null
  /** The person stopped the reply before it ended. */
  stopped?: boolean
}

/** The words ChatMessages shows: each message's actions, code blocks and notes. Translate them, or name them for your app. */
export interface ChatLabels extends AiMessageTextLabels {
  /** Shows while the reply is on its way. */
  pending: string
  /** Shows under a reply the person stopped. */
  stopped: string
  /** Names the files on the person's message. */
  files: string
  copy: string
  edit: string
  retry: string
  goodResponse: string
  badResponse: string
}

export const chatLabels: ChatLabels = {
  ...aiMessageTextLabels,
  pending: 'Thinking…',
  stopped: 'Stopped',
  files: 'Attached files',
  copy: 'Copy',
  edit: 'Edit',
  retry: 'Retry',
  goodResponse: 'Good response',
  badResponse: 'Bad response',
}

/** A square, for stopping the reply. */
export function StopIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" />
    </Icon>
  )
}

/** A speech bubble with dashes, for an empty conversation. */
export function ChatEmptyIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2.5 21.5Z" stroke-dasharray="3 3" />
    </Icon>
  )
}

/** An action's button with a tooltip that shows its name. */
function ChatAction(handle: Handle<{ label: string; children: RemixNode }>) {
  return () => (
    <tooltip.Context>
      {handle.props.children}
      <tooltip.Portal>
        <div mix={tooltip.content()}>{handle.props.label}</div>
      </tooltip.Portal>
    </tooltip.Context>
  )
}

interface ChatTurnProps {
  message: ChatMessage
  streaming: boolean
  /** Whether the reply offers its ratings, and Retry. */
  rate: boolean
  retry: boolean
  /** Holds Retry, focusable, while the agent answers. */
  answering: boolean
  labels: ChatLabels
}

/** One message with its actions, whose events bubble to the element with chat(). */
function ChatTurn(handle: Handle<ChatTurnProps>) {
  return () => {
    let { message, streaming, answering, labels: words } = handle.props
    let user = message.role === 'user'
    // A reply without text, such as one stopped before its first chunk, has nothing to copy or rate.
    let blank = !user && message.text.trim() === ''
    let rate = !user && handle.props.rate && !blank
    let retry = !user && handle.props.retry
    let action = [button({ variant: 'ghost', size: 'icon-sm' }), tooltip.trigger({ describe: false })]

    return (
      <aiMessage.Context
        messageId={message.id}
        text={message.text}
        streaming={streaming}
        rating={blank ? undefined : message.rating}
      >
        <div data-message-id={message.id} mix={messageRow({ from: message.role })}>
          <div mix={aiMessage.content()}>
            {user ? (
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={[bubble.content(), aiMessage.text()]}>{message.text}</div>
              </div>
            ) : (
              <div mix={aiMessage.body()}>
                <AiMessageText text={message.text} labels={words} />
              </div>
            )}
            {!blank || retry ? (
              <div mix={aiMessage.actions()}>
                {blank ? null : (
                  <ChatAction label={words.copy}>
                    <button
                      aria-label={words.copy}
                      mix={[action, aiMessage.copy({ copiedLabel: words.copied, failedLabel: words.copyFailed })]}
                    />
                  </ChatAction>
                )}
                {user ? (
                  <ChatAction label={words.edit}>
                    <button aria-label={words.edit} mix={[action, aiMessage.edit()]}>
                      <PencilIcon />
                    </button>
                  </ChatAction>
                ) : null}
                {rate ? (
                  <ChatAction label={words.goodResponse}>
                    <button aria-label={words.goodResponse} mix={[action, aiMessage.rate('up')]}>
                      <ThumbsUpIcon />
                    </button>
                  </ChatAction>
                ) : null}
                {rate ? (
                  <ChatAction label={words.badResponse}>
                    <button aria-label={words.badResponse} mix={[action, aiMessage.rate('down')]}>
                      <ThumbsDownIcon />
                    </button>
                  </ChatAction>
                ) : null}
                {retry ? (
                  <ChatAction label={words.retry}>
                    <button aria-label={words.retry} disabled={answering} mix={[action, aiMessage.retry()]}>
                      <RetryIcon />
                    </button>
                  </ChatAction>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </aiMessage.Context>
    )
  }
}

export interface ChatMessagesProps {
  messages: ChatMessage[]
  /** Defaults to ready. Submitted shows a pending row after the question, and streaming marks the last reply busy. */
  status?: ChatStatus
  /** Shows Good response and Bad response on each reply that has text. Defaults to true. */
  rate?: boolean
  /** Shows Retry on each reply. It waits, focusable, while the agent answers. Defaults to true. */
  retry?: boolean
  labels?: Partial<ChatLabels>
}

/**
 * The turns of a conversation from your messages, as the rows of your
 * `messageScroller.content()`: each message an AI Message with its actions,
 * keyed and anchored by its id, the person's files above their message, a
 * Stopped note under a reply they stopped, and a pending row while the reply
 * is on its way. The actions announce AI Message's events, which bubble to
 * the element with `chat()`.
 */
export function ChatMessages(handle: Handle<ChatMessagesProps>) {
  return () => {
    let { messages, status = 'ready', rate = true, retry = true } = handle.props
    let words = { ...chatLabels, ...handle.props.labels }
    let answering = status === 'submitted' || status === 'streaming'
    let last = messages.at(-1)

    return (
      <>
        {messages.map((message) => {
          let user = message.role === 'user'
          return (
            <div key={message.id} mix={messageScroller.item({ messageId: message.id, scrollAnchor: user })}>
              {user && message.files && message.files.length > 0 ? (
                <ul aria-label={words.files} mix={chat.files()}>
                  {message.files.map((file, index) => (
                    <li key={index}>
                      <div mix={attachment({ size: 'xs' })}>
                        <div mix={attachment.media()}>
                          <FileTextIcon />
                        </div>
                        <div mix={attachment.content()}>
                          <span mix={attachment.title()}>{file.name}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}
              <ChatTurn
                message={message}
                streaming={status === 'streaming' && !user && message === last}
                rate={rate}
                retry={retry}
                answering={answering}
                labels={words}
              />
              {!user && message.stopped ? <p mix={chat.stopped()}>{words.stopped}</p> : null}
            </div>
          )
        })}
        {status === 'submitted' && last?.role !== 'assistant' ? (
          <div key="chat-pending" mix={messageScroller.item()}>
            <p mix={chat.pending()}>
              <Spinner decorative />
              {words.pending}
            </p>
          </div>
        ) : null}
      </>
    )
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

// The demo handles events, so it's a client entry. Its props are seed data
// that serialize to JSON; the replies, timers and files stay inside it.

interface ScriptedTurn {
  question: string
  answer: string
}

const script: ScriptedTurn[] = [
  {
    question: 'Add a dark mode toggle to the settings page.',
    answer: `The theme is already set up in app/root.tsx: it writes data-theme on <html> and saves the choice, so the toggle only has to change it.

I added a Theme field to app/settings/page.tsx with three choices, Light, Dark and System:

\`\`\`tsx
<div role="radiogroup" aria-label="Theme" mix={radioGroup()}>
  <label><input type="radio" name="theme" value="light" defaultChecked={theme === 'light'} mix={radio()} /> Light</label>
  <label><input type="radio" name="theme" value="dark" defaultChecked={theme === 'dark'} mix={radio()} /> Dark</label>
  <label><input type="radio" name="theme" value="system" defaultChecked={theme === 'system'} mix={radio()} /> System</label>
</div>
\`\`\`

Choosing one updates the page at once and keeps the choice for the next visit. System follows the device and changes with it.`,
  },
  {
    question: 'Make it follow the system setting by default.',
    answer: `It started as light for new visitors. I changed the default in app/root.tsx, so a visitor without a saved choice now gets the device's theme:

\`\`\`ts
let theme = savedTheme(request) ?? 'system'
\`\`\`

Anyone who picked Light or Dark keeps it. Picking System again goes back to the device's setting.`,
  },
  {
    question: 'Run the build before I ship it.',
    answer: `I ran the build:

\`\`\`sh
bun run build
✓ Compiled in 4.2s
✓ No type errors
✓ 12 pages generated
\`\`\`

The build passes, so the toggle is ready to ship.`,
  },
]

const demoStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'auto minmax(0, 1fr)',
  height: '34rem',
  // A narrow screen stacks the header and the field's controls, so the transcript needs the extra height.
  '@media (max-width: 30rem)': { height: '44rem' },
  width: '100%',
  minWidth: 0,
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  overflow: 'hidden',
})
const headerStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: space(3),
  padding: space(4),
  paddingBlockEnd: 0,
  '& h3': { ...text('sm'), margin: 0, fontWeight: 500 },
  '& p': { ...text('sm'), margin: 0, color: 'var(--muted-foreground)' },
})
const headingStyles = css({ display: 'grid', gap: space(1), minWidth: 0 })
const bodyStyles = css({ minHeight: 0, padding: space(4) })

const attachedWords = (count: number) => (count === 1 ? '1 file attached' : `${count} files attached`)

export interface ChatDemoProps {
  /** The messages the thread starts with, such as a saved conversation. Leave it out to start empty. */
  messages?: ChatMessage[]
  /** The thread's title. */
  title?: string
}

/**
 * A scripted conversation: send a suggestion or your own message, and the
 * reply waits a moment, then streams in word by word. Stop ends it early,
 * Retry streams it again, Edit puts a question back in the field, and Reset
 * starts over. Nothing leaves the page.
 */
export const ChatDemo = clientEntry(import.meta.url, function ChatDemo(handle: Handle<ChatDemoProps>) {
  let messages: ChatMessage[] = [...(handle.props.messages ?? [])]
  let status: ChatStatus = 'ready'
  let turn = 0
  // Reset shows the saved thread again as a new one, so it opens as it did and nothing cancelled is read aloud.
  let thread = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let files: File[] = []
  let attached = ''
  let titleId = `${handle.id}-title`

  let answering = () => status === 'submitted' || status === 'streaming'

  function halt() {
    clearTimeout(timer)
    timer = undefined
  }
  handle.signal.addEventListener('abort', halt)

  function answerFor(question: ChatMessage | undefined) {
    let scripted = script.find((entry) => entry.question === question?.text.trim())
    if (scripted) return scripted.answer
    let names = question?.files?.map((file) => file.name) ?? []
    let note = names.length > 0 ? `\n\nYou attached ${names.join(', ')}, but this demo doesn't read files.` : ''
    return `This demo only knows the suggested questions, so it can't answer that one. Pick a suggestion, or press Reset to start over.${note}`
  }

  function update(id: string, change: Partial<ChatMessage>) {
    messages = messages.map((message) => (message.id === id ? { ...message, ...change } : message))
  }

  function stream(id: string, answer: string) {
    halt()
    // Each chunk ends after a word or a line break, as a model sends them.
    let chunks = answer.match(/\S+\s*|\s+/g) ?? []
    let sent = 0
    status = 'streaming'
    let tick = () => {
      sent += 3
      update(id, { text: chunks.slice(0, sent).join('') })
      if (sent >= chunks.length) {
        timer = undefined
        status = 'ready'
      } else {
        timer = setTimeout(tick, 50)
      }
      void handle.update()
    }
    tick()
  }

  function send(event: ChatSendEvent) {
    // The demo answers in the page, so the form never posts.
    event.preventDefault()
    if (answering()) return
    event.clear()
    turn++
    let question: ChatMessage = {
      id: `turn-${turn}-question`,
      role: 'user',
      text: event.text,
      files: event.files.map((file) => ({ name: file.name })),
    }
    let replyId = `turn-${turn}-reply`
    messages = [...messages, question]
    status = 'submitted'
    void handle.update()
    timer = setTimeout(() => {
      messages = [...messages, { id: replyId, role: 'assistant', text: '' }]
      stream(replyId, answerFor(question))
    }, 600)
  }

  function stop() {
    if (status === 'submitted') {
      // Stopped before its first chunk, the turn still gets its reply row, so Retry can answer it.
      messages = [...messages, { id: `turn-${turn}-reply`, role: 'assistant', text: '', stopped: true }]
    } else if (status === 'streaming') {
      let reply = messages.at(-1)
      if (reply?.role === 'assistant') update(reply.id, { stopped: true })
    }
    halt()
    status = 'ready'
    void handle.update()
  }

  function retry(id: string) {
    if (answering()) return
    let index = messages.findIndex((message) => message.id === id)
    if (index < 0) return
    let question = messages
      .slice(0, index)
      .reverse()
      .find((message) => message.role === 'user')
    // The reply keeps its row, so focus stays on Retry while it streams again. Later turns go.
    messages = [...messages.slice(0, index), { ...messages[index]!, text: '', rating: null, stopped: false }]
    stream(id, answerFor(question))
  }

  function takeFiles(event: PromptInputFilesChangeEvent) {
    // A listener further out can still cancel the change, so take it once the event is over.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      files = event.files
      attached = attachedWords(files.length)
      void handle.update()
    })
  }

  function reset() {
    halt()
    messages = [...(handle.props.messages ?? [])]
    status = 'ready'
    files = []
    attached = ''
    thread++
    void handle.update()
  }

  return () => {
    let asked = new Set(messages.filter((message) => message.role === 'user').map((message) => message.text.trim()))
    let prompts = script.map((entry) => entry.question).filter((question) => !asked.has(question))

    return (
      <section aria-labelledby={titleId} data-slot="chat-demo" mix={demoStyles}>
        <header mix={headerStyles}>
          <div mix={headingStyles}>
            <h3 id={titleId}>{handle.props.title ?? 'New thread'}</h3>
            <p>Ask the agent to change your code.</p>
          </div>
          <button mix={[button({ variant: 'outline', size: 'sm' }), on('click', reset)]}>
            <RetryIcon data-icon="inline-start" />
            Reset
          </button>
        </header>
        <div mix={bodyStyles}>
          <chat.Context key={thread} status={status}>
            <div
              mix={[
                chat(),
                onChatSend(send),
                onChatStop(stop),
                onAiMessageRetry((event) => retry(event.messageId)),
                onAiMessageRate((event) => {
                  update(event.messageId, { rating: event.rating })
                  void handle.update()
                }),
              ]}
            >
              <div mix={chat.thread()}>
                {messages.length === 0 && status !== 'submitted' ? (
                  <div mix={[empty(), chat.empty()]}>
                    <div mix={empty.header()}>
                      <div mix={empty.media({ variant: 'icon' })}>
                        <ChatEmptyIcon />
                      </div>
                      <div mix={empty.title()}>What should we build?</div>
                      <div mix={empty.description()}>Ask the agent to change your code. It answers in this thread.</div>
                    </div>
                  </div>
                ) : (
                  <messageScroller.Context autoScroll>
                    <div mix={messageScroller.root()}>
                      <div aria-label="Messages" mix={messageScroller.viewport()}>
                        <div mix={[messageScroller.content(), chat.transcript()]}>
                          <ChatMessages messages={messages} status={status} />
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
                )}
              </div>
              <div mix={chat.composer()}>
                {prompts.length > 0 ? (
                  <div aria-label="Suggestions" mix={suggestions()}>
                    {prompts.map((prompt) => (
                      <button
                        key={prompt}
                        disabled={answering()}
                        mix={[
                          button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
                          suggestion(prompt),
                        ]}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                ) : null}
                <promptInput.Context files={files}>
                  <form method="post" mix={[promptInput(), onPromptInputFilesChange(takeFiles)]}>
                    <div mix={inputGroup()}>
                      {files.length > 0 ? (
                        <div
                          aria-label="Attached files"
                          mix={[inputGroup.addon({ align: 'block-start' }), promptInput.chips()]}
                        >
                          {files.map((file) => (
                            <div key={file} mix={[attachment({ size: 'sm' }), promptInput.chip()]}>
                              <div mix={attachment.media()}>
                                <FileTextIcon />
                              </div>
                              <div mix={attachment.content()}>
                                <span mix={attachment.title()}>{file.name}</span>
                              </div>
                              <div mix={attachment.actions()}>
                                <button
                                  aria-label={`Remove ${file.name}`}
                                  mix={[attachment.action(), promptInput.remove(file)]}
                                >
                                  <XIcon />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : null}
                      <textarea
                        name="text"
                        aria-label="Message"
                        placeholder="Ask the agent to change your code..."
                        mix={[inputGroup.control(), promptInput.textarea(), chat.field()]}
                      />
                      <div mix={inputGroup.addon({ align: 'block-end' })}>
                        <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
                        <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>
                          <PlusIcon />
                        </label>
                        <div mix={promptInput.tools()}>
                          {answering() ? (
                            <button
                              key="stop"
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
                    <p mix={promptInput.status()}>{attached}</p>
                  </form>
                </promptInput.Context>
                <p mix={chat.notice('The agent is still answering. Stop it, or send once it ends.')} />
              </div>
            </div>
          </chat.Context>
        </div>
      </section>
    )
  }
})
