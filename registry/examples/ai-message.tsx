// RemixCN AI Message: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { aiMessage, onAiMessageEdit, onAiMessageRate, onAiMessageRetry } from '#remixcn/lib/ai-message-mixins.tsx'
import type { AiMessageRating } from '#remixcn/lib/ai-message-mixins.tsx'
import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

export {
  aiMessage,
  AiMessageEditEvent,
  AiMessageRateEvent,
  AiMessageRetryEvent,
  onAiMessageEdit,
  onAiMessageRate,
  onAiMessageRetry,
} from '#remixcn/lib/ai-message-mixins.tsx'
export type { AiMessageContextProps, AiMessageCopyOptions, AiMessageRating } from '#remixcn/lib/ai-message-mixins.tsx'

// One turn of a conversation. You render the message, its bubble or body and
// its buttons, and give them message(), bubble() and the aiMessage roles
// inside an aiMessage.Context, as AiMessageDemo does:
//
//   <aiMessage.Context messageId={reply.id} text={reply.text} streaming={streaming}>
//     <div mix={message({ from: 'assistant' })}>
//       <div mix={aiMessage.content()}>
//         <div mix={aiMessage.body()}>
//           <AiMessageText text={reply.text} />
//         </div>
//         <div mix={aiMessage.actions()}>
//           <button aria-label="Retry" mix={[button({ variant: 'ghost', size: 'icon-sm' }), aiMessage.retry()]}>
//             <RetryIcon />
//           </button>
//         </div>
//       </div>
//     </div>
//   </aiMessage.Context>
//
// The buttons announce bubbling events, so onAiMessageRate(),
// onAiMessageRetry() and onAiMessageEdit() on the thread hear every message.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

/** A piece of a message's text: a paragraph, or fenced code that may still be open while it streams. */
export type AiMessageBlock =
  { kind: 'text'; text: string } | { kind: 'code'; code: string; language?: string; closed: boolean }

const openingFence = /^ {0,3}(`{3,}|~{3,})[ \t]*([^`\s]*)[^`]*$/

function closesFence(line: string, fence: string) {
  let match = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line)
  return match !== null && match[1]?.[0] === fence[0] && (match[1]?.length ?? 0) >= fence.length
}

/**
 * Splits plain text into paragraphs, at blank lines, and fenced code blocks,
 * as Markdown fences them with ``` or ~~~. A fence that hasn't closed yet,
 * such as while a reply streams, runs to the end of the text. Nothing else in
 * the text is read as Markdown.
 */
export function splitMessageText(text: string): AiMessageBlock[] {
  let blocks: AiMessageBlock[] = []
  let paragraph: string[] = []
  let fence: { marker: string; language?: string; lines: string[] } | undefined

  let flush = () => {
    let joined = paragraph.join('\n').trim()
    if (joined !== '') blocks.push({ kind: 'text', text: joined })
    paragraph = []
  }

  for (let line of text.replace(/\r\n?/g, '\n').split('\n')) {
    if (fence) {
      if (closesFence(line, fence.marker)) {
        blocks.push({ kind: 'code', code: fence.lines.join('\n'), language: fence.language, closed: true })
        fence = undefined
      } else {
        fence.lines.push(line)
      }
      continue
    }
    let opening = openingFence.exec(line)
    if (opening?.[1]) {
      flush()
      fence = { marker: opening[1], language: opening[2] || undefined, lines: [] }
    } else if (line.trim() === '') {
      flush()
    } else {
      paragraph.push(line)
    }
  }

  flush()
  if (fence) blocks.push({ kind: 'code', code: fence.lines.join('\n'), language: fence.language, closed: false })
  return blocks
}

/** The words of a message's fenced code. Translate them, or name them for your app. */
export interface AiMessageTextLabels {
  /** The title of a block that names no language. */
  code: string
  copyCode: string
  copied: string
  copyFailed: string
}

export const aiMessageTextLabels: AiMessageTextLabels = {
  code: 'Code',
  copyCode: 'Copy code',
  copied: 'Copied',
  copyFailed: "Couldn't copy",
}

export interface AiMessageTextProps {
  text: string
  labels?: Partial<AiMessageTextLabels>
}

/**
 * Renders plain text as paragraphs and fenced code in Code Blocks with a
 * copy button. Every character renders as text, so HTML in the text shows
 * as it was written. Each block keeps its place while the text grows, so a
 * streaming reply doesn't replace what is already on the screen, and a copy's
 * result stays.
 */
export function AiMessageText(handle: Handle<AiMessageTextProps>) {
  return () => {
    let words = { ...aiMessageTextLabels, ...handle.props.labels }

    return splitMessageText(handle.props.text).map((block, index) =>
      block.kind === 'text' ? (
        <p key={index} mix={aiMessage.text()}>
          {block.text}
        </p>
      ) : (
        <div key={index} data-slot="ai-message-code" data-language={block.language} mix={codeBlock()}>
          <div mix={codeBlock.header()}>
            <span mix={codeBlock.title()}>{block.language ?? words.code}</span>
            <div mix={codeBlock.actions()}>
              <button
                aria-label={words.copyCode}
                mix={[
                  button({ variant: 'ghost', size: 'icon-xs' }),
                  codeBlock.copy(block.code, {
                    copiedLabel: words.copied,
                    failedLabel: words.copyFailed,
                    resetKey: index,
                  }),
                ]}
              />
            </div>
          </div>
          <CodeBlockContent>{block.code}</CodeBlockContent>
        </div>
      ),
    )
  }
}

/** Two arrows in a circle, for running the turn again. */
export function RetryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9" />
    </Icon>
  )
}

export function PencilIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z" />
      <path d="m14.5 6.5 3 3" />
    </Icon>
  )
}

export function ThumbsUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7.5 10.5v9h-3v-9h3Z" />
      <path d="M7.5 10.5 11 4a2.2 2.2 0 0 1 3 2.5l-.8 3.5h5a2 2 0 0 1 2 2.4l-1.2 5.5a2 2 0 0 1-2 1.6H7.5" />
    </Icon>
  )
}

export function ThumbsDownIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M16.5 13.5v-9h3v9h-3Z" />
      <path d="M16.5 13.5 13 20a2.2 2.2 0 0 1-3-2.5l.8-3.5h-5a2 2 0 0 1-2-2.4L5 6.1a2 2 0 0 1 2-1.6h9.5" />
    </Icon>
  )
}

// The examples handle events, so each is a client entry with no props. The
// demo keeps every message and reply in its own state and hears the actions on
// its thread, as an app does with the AI SDK's useChat.

const ratings = [
  { value: 'up', label: 'Good response', RatingIcon: ThumbsUpIcon },
  { value: 'down', label: 'Bad response', RatingIcon: ThumbsDownIcon },
] as const

const threadStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(8),
  width: '100%',
  maxWidth: '28rem',
  minWidth: 0,
})
const formStyles = css({ margin: 0 })
const promptStyles = css({ padding: space(3) })
const sendStyles = css({ marginInlineStart: 'auto', borderRadius: '9999px' })
const visuallyHiddenStyles = css(visuallyHidden)

const settingsQuestion = 'How do I add a settings dialog? It should open from the gear icon in the header.'
const settingsReply = `Install Dialog, then open it from the gear button in site-header.tsx.

\`\`\`bash
npx shadcn@latest add @remixcn/dialog
\`\`\`

Mix dialog.trigger() into the gear button, and put the settings form in a <dialog> with dialog.content(). Focus moves into the dialog when it opens, and Esc closes it.`
const otherReply = `This demo only knows one answer, so here it is again for your question.

${settingsReply}`

export function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
    </Icon>
  )
}

/**
 * A turn played from a script: the reply streams in, word by word, as plain
 * text with its code in a Code Block. Copy, the ratings and Retry act on the
 * reply, Edit puts the question back in the field, and sending it asks again.
 */
export const AiMessageDemo = clientEntry(import.meta.url, function AiMessageDemo(handle: Handle) {
  let turn = 1
  let question = settingsQuestion
  let answer = settingsReply
  let reply = settingsReply
  let streaming = false
  let rating: AiMessageRating | null = null
  let canSend = false
  let timer: ReturnType<typeof setInterval> | undefined
  let field: HTMLTextAreaElement | undefined
  let promptId = `${handle.id}-prompt`

  function stop() {
    clearInterval(timer)
    timer = undefined
  }
  handle.signal.addEventListener('abort', stop)

  function stream() {
    stop()
    // Each chunk ends after a word or a line break, as a model sends them.
    let chunks = answer.match(/\S+\s*|\s+/g) ?? []
    let sent = 0
    reply = ''
    rating = null
    streaming = true
    void handle.update()
    timer = setInterval(() => {
      reply += chunks.slice(sent, sent + 3).join('')
      sent += 3
      if (sent >= chunks.length) {
        stop()
        streaming = false
      }
      void handle.update()
    }, 60)
  }

  function send(event: Event) {
    event.preventDefault()
    let text = field?.value.trim() ?? ''
    if (text === '' || streaming) return
    if (field) field.value = ''
    canSend = false
    turn++
    question = text
    answer = text === settingsQuestion ? settingsReply : otherReply
    stream()
  }

  return () => (
    <div
      mix={[
        threadStyles,
        onAiMessageEdit(({ text }) => {
          if (!field) return
          field.value = text
          canSend = true
          void handle.update()
          field.focus()
          field.setSelectionRange(text.length, text.length)
        }),
        onAiMessageRate((event) => {
          rating = event.rating
          void handle.update()
        }),
        onAiMessageRetry(stream),
      ]}
    >
      <aiMessage.Context key={`question-${turn}`} messageId={`question-${turn}`} text={question}>
        <div data-message-id={`question-${turn}`} mix={message({ from: 'user' })}>
          <div mix={aiMessage.content()}>
            <div mix={bubble({ align: 'end', variant: 'muted' })}>
              <div mix={[bubble.content(), aiMessage.text()]}>{question}</div>
            </div>
            <div mix={aiMessage.actions()}>
              <tooltip.Context>
                <button
                  aria-label="Copy"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.copy(),
                  ]}
                />
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Copy</div>
                </tooltip.Portal>
              </tooltip.Context>
              <tooltip.Context>
                <button
                  aria-label="Edit"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.edit(),
                  ]}
                >
                  <PencilIcon />
                </button>
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Edit</div>
                </tooltip.Portal>
              </tooltip.Context>
            </div>
          </div>
        </div>
      </aiMessage.Context>
      <aiMessage.Context
        key={`reply-${turn}`}
        messageId={`reply-${turn}`}
        text={reply}
        streaming={streaming}
        rating={rating}
      >
        <div data-message-id={`reply-${turn}`} mix={message({ from: 'assistant' })}>
          <div mix={aiMessage.content()}>
            <div mix={aiMessage.body()}>
              <AiMessageText text={reply} />
            </div>
            <div mix={aiMessage.actions()}>
              <tooltip.Context>
                <button
                  aria-label="Copy"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.copy(),
                  ]}
                />
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Copy</div>
                </tooltip.Portal>
              </tooltip.Context>
              {ratings.map(({ value, label, RatingIcon }) => (
                <tooltip.Context key={value}>
                  <button
                    aria-label={label}
                    mix={[
                      button({ variant: 'ghost', size: 'icon-sm' }),
                      tooltip.trigger({ describe: false }),
                      aiMessage.rate(value),
                    ]}
                  >
                    <RatingIcon />
                  </button>
                  <tooltip.Portal>
                    <div mix={tooltip.content()}>{label}</div>
                  </tooltip.Portal>
                </tooltip.Context>
              ))}
              <tooltip.Context>
                <button
                  aria-label="Retry"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.retry(),
                  ]}
                >
                  <RetryIcon />
                </button>
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Retry</div>
                </tooltip.Portal>
              </tooltip.Context>
            </div>
          </div>
        </div>
      </aiMessage.Context>
      <form aria-label="Ask the agent" mix={[formStyles, on<HTMLFormElement, 'submit'>('submit', send)]}>
        <div mix={inputGroup()}>
          <label for={promptId} mix={visuallyHiddenStyles}>
            Message
          </label>
          <textarea
            id={promptId}
            name="prompt"
            rows={2}
            placeholder="Ask the agent to change your code…"
            mix={[
              inputGroup.control(),
              promptStyles,
              ref<HTMLTextAreaElement>((node, signal) => {
                field = node
                signal.addEventListener('abort', () => {
                  if (field === node) field = undefined
                })
              }),
              on('input', (event) => {
                let next = event.currentTarget.value.trim() !== ''
                if (next === canSend) return
                canSend = next
                void handle.update()
              }),
              on('keydown', (event) => {
                if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }),
            ]}
          />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <button
              type="submit"
              aria-label="Send"
              disabled={!canSend || streaming}
              mix={[
                inputGroup.button({ size: 'icon-sm', variant: 'default', focusableWhenDisabled: true }),
                sendStyles,
              ]}
            >
              <ArrowUpIcon />
            </button>
          </div>
        </div>
      </form>
    </div>
  )
})

const customStyles = css({
  '& code': {
    paddingInline: space(1),
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.875em',
    overflowWrap: 'anywhere',
  },
  '& ul': { paddingInlineStart: space(5) },
})

const releaseQuestion = 'What changed in the 2.4 release?'
const releaseReply = `Release 2.4 adds three things:
- Invoices can be paid in parts.
- The export runs in the background.
- Reminders go out at 09:00 in the customer's time zone.

Run bun run migrate before you deploy it.`

/**
 * A reply you render yourself, such as from Markdown: your elements take the
 * place of AiMessageText, and Copy still copies the plain text.
 */
export const AiMessageCustomContent = clientEntry(import.meta.url, function AiMessageCustomContent(handle: Handle) {
  let rating: AiMessageRating | null = 'up'

  return () => (
    <div
      mix={[
        threadStyles,
        onAiMessageRate((event) => {
          rating = event.rating
          void handle.update()
        }),
      ]}
    >
      <aiMessage.Context messageId="release-question" text={releaseQuestion}>
        <div data-message-id="release-question" mix={message({ from: 'user' })}>
          <div mix={aiMessage.content()}>
            <div mix={bubble({ align: 'end', variant: 'muted' })}>
              <div mix={[bubble.content(), aiMessage.text()]}>{releaseQuestion}</div>
            </div>
            <div mix={aiMessage.actions()}>
              <tooltip.Context>
                <button
                  aria-label="Copy"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.copy(),
                  ]}
                />
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Copy</div>
                </tooltip.Portal>
              </tooltip.Context>
            </div>
          </div>
        </div>
      </aiMessage.Context>
      <aiMessage.Context messageId="release-reply" text={releaseReply} rating={rating}>
        <div data-message-id="release-reply" mix={[message({ from: 'assistant' }), customStyles]}>
          <div mix={aiMessage.content()}>
            <div mix={aiMessage.body()}>
              <p>
                Release <strong>2.4</strong> adds three things:
              </p>
              <ul>
                <li>Invoices can be paid in parts.</li>
                <li>The export runs in the background.</li>
                <li>Reminders go out at 09:00 in the customer's time zone.</li>
              </ul>
              <p>
                Run <code>bun run migrate</code> before you deploy it.
              </p>
            </div>
            <div mix={aiMessage.actions()}>
              <tooltip.Context>
                <button
                  aria-label="Copy"
                  mix={[
                    button({ variant: 'ghost', size: 'icon-sm' }),
                    tooltip.trigger({ describe: false }),
                    aiMessage.copy(),
                  ]}
                />
                <tooltip.Portal>
                  <div mix={tooltip.content()}>Copy</div>
                </tooltip.Portal>
              </tooltip.Context>
              {ratings.map(({ value, label, RatingIcon }) => (
                <tooltip.Context key={value}>
                  <button
                    aria-label={label}
                    mix={[
                      button({ variant: 'ghost', size: 'icon-sm' }),
                      tooltip.trigger({ describe: false }),
                      aiMessage.rate(value),
                    ]}
                  >
                    <RatingIcon />
                  </button>
                  <tooltip.Portal>
                    <div mix={tooltip.content()}>{label}</div>
                  </tooltip.Portal>
                </tooltip.Context>
              ))}
            </div>
          </div>
        </div>
      </aiMessage.Context>
    </div>
  )
})
