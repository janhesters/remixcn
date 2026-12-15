// RemixCN AI Message mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { disabledControl } from '#remixcn/lib/aria.ts'
import { message } from '#remixcn/lib/message-mixins.ts'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { codeBlock } from '#remixcn/ui/code-block.tsx'

/** The person's rating of a reply. */
export type AiMessageRating = 'up' | 'down'

/**
 * Announced from a rating button before the rating changes. `rating` is the
 * next one, or null when the person takes theirs back, and `messageId` names
 * the reply. It bubbles, so one listener can serve a whole thread. Cancel it
 * with `preventDefault()` to keep the current rating.
 */
export const AiMessageRateEvent = defineChangeEvent(
  'remixcn:ai-message-rate',
  (rating: AiMessageRating | null, messageId: string) => ({ rating, messageId }),
)
export type AiMessageRateEvent = ChangeEventOf<typeof AiMessageRateEvent>

/** Listens for `AiMessageRateEvent` on the element it's mixed into, such as the message or the whole thread. */
export const onAiMessageRate = AiMessageRateEvent.on

/**
 * Announced from the Retry button, with the `messageId` to answer again, such
 * as for the AI SDK's `regenerate`. It bubbles. Afterwards the message drops
 * the rating it keeps and Copy's result, since a new reply follows. Cancel it
 * with `preventDefault()` to keep both.
 */
export const AiMessageRetryEvent = defineChangeEvent('remixcn:ai-message-retry', (messageId: string) => ({ messageId }))
export type AiMessageRetryEvent = ChangeEventOf<typeof AiMessageRetryEvent>

/** Listens for `AiMessageRetryEvent` on the element it's mixed into, such as the message or the whole thread. */
export const onAiMessageRetry = AiMessageRetryEvent.on

/**
 * Announced from the Edit button, with the `messageId` and its `text`, to put
 * back in your field. It bubbles, and the message itself changes nothing.
 */
export const AiMessageEditEvent = defineChangeEvent('remixcn:ai-message-edit', (messageId: string, text: string) => ({
  messageId,
  text,
}))
export type AiMessageEditEvent = ChangeEventOf<typeof AiMessageEditEvent>

/** Listens for `AiMessageEditEvent` on the element it's mixed into, such as the message or the whole thread. */
export const onAiMessageEdit = AiMessageEditEvent.on

export interface AiMessageContextProps {
  /** The message's id, such as the AI SDK's message.id. Its events carry it. Key each message by it. */
  messageId: string
  /** The message as plain text, which `aiMessage.copy()` copies and `aiMessage.edit()` hands back. */
  text: string
  /** Whether the reply is still arriving. Its body is aria-busy, and rating and Retry wait, focusable, until it ends. */
  streaming?: boolean
  /**
   * The reply's rating, for a rating you hold; null means none. Update it
   * from `AiMessageRateEvent`. Leave it out and the message keeps the
   * person's rating itself.
   */
  rating?: AiMessageRating | null
  children?: RemixNode
}

export interface AiMessageCopyOptions {
  /** The status, and the button's name, after a copy. Defaults to "Copied". */
  copiedLabel?: string
  /** The status, and the button's name, after a refusal. Defaults to "Couldn't copy". */
  failedLabel?: string
}

interface AiMessageState {
  text: string
  streaming: boolean
  /** Whether the script runs, so an action can do something. */
  running: boolean
  rating: AiMessageRating | null
  /** Names the reply Copy's result belongs to: it stays while chunks arrive, and changes with a retry. */
  reply: string
  rate(value: AiMessageRating, target: EventTarget): void
  retry(target: EventTarget): void
  edit(target: EventTarget): void
}

function AiMessageContext(handle: Handle<AiMessageContextProps, AiMessageState>) {
  let update = () => void handle.update()
  let noRating = () =>
    controllable<AiMessageRating | null>({
      value: () => handle.props.rating,
      defaultValue: null,
      change: (next) => new AiMessageRateEvent(next, handle.props.messageId),
      update,
    })

  let shownId = handle.props.messageId
  let rating = noRating()
  let retries = 0
  let running = false

  // Tasks run only in the browser, after the first commit.
  handle.queueTask(() => {
    running = true
    update()
  })

  return () => {
    let { messageId, text, streaming = false, children } = handle.props
    if (messageId !== shownId) {
      shownId = messageId
      rating = noRating()
    }

    handle.context.set({
      text,
      streaming,
      running,
      rating: rating.value,
      reply: `${retries} ${messageId}`,
      rate(value, target) {
        rating.set(rating.value === value ? null : value, target)
      },
      retry(target) {
        if (!target.dispatchEvent(new AiMessageRetryEvent(messageId))) return
        rating = noRating()
        retries++
        update()
      },
      edit(target) {
        target.dispatchEvent(new AiMessageEditEvent(messageId, text))
      },
    })
    return children
  }
}

function getAiMessage(handle: { context: { get(type: any): unknown } }, part: string): AiMessageState {
  let state = handle.context.get(AiMessageContext) as AiMessageState | undefined
  if (!state) throw new Error(`aiMessage.${part}() must be inside an aiMessage.Context`)
  return state
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const contentRule = css({ gap: space(2) })
const bodyRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(3),
  minWidth: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& > :where(p, ul, ol)': { margin: 0 },
})
const textRule = css({ margin: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' })
// A reply has no bubble around it, so its actions start where its text does.
const actionsRule = css({
  gap: space(0.5),
  ':where([data-slot="message"][data-align="start"]) > * > &': { paddingInline: 0 },
})
const rateRule = css({ '&[aria-pressed="true"] svg': { fill: 'currentColor' } })

const bodyMixin = createMixin<HTMLElement>((handle) => () => (
  <handle.element
    aria-busy={getAiMessage(handle, 'body').streaming ? 'true' : undefined}
    mix={[bodyRule, attrs({ 'data-slot': 'ai-message-body' })]}
  />
))

const copyMixin = createMixin<HTMLButtonElement, [options: AiMessageCopyOptions]>(
  (handle) =>
    ({ copiedLabel, failedLabel }) => {
      let { text, reply } = getAiMessage(handle, 'copy')
      return <handle.element mix={codeBlock.copy(text, { copiedLabel, failedLabel, resetKey: reply })} />
    },
)

const editMixin = createMixin<HTMLButtonElement>((handle) => (props) => {
  let state = getAiMessage(handle, 'edit')

  return (
    <handle.element
      type="button"
      disabled={Boolean(props.disabled) || !state.running}
      mix={on<HTMLButtonElement, 'click'>('click', (event) => {
        if (!event.defaultPrevented) state.edit(event.currentTarget)
      })}
    />
  )
})

const rateMixin = createMixin<HTMLButtonElement, [value: AiMessageRating]>((handle) => (value, props) => {
  let state = getAiMessage(handle, 'rate')

  return (
    <handle.element
      type="button"
      aria-pressed={state.rating === value ? 'true' : 'false'}
      disabled={Boolean(props.disabled) || state.streaming || !state.running}
      mix={[
        rateRule,
        disabledControl({ focusableWhenDisabled: true }),
        on<HTMLButtonElement, 'click'>('click', (event) => {
          if (!event.defaultPrevented) state.rate(value, event.currentTarget)
        }),
      ]}
    />
  )
})

const retryMixin = createMixin<HTMLButtonElement>((handle) => (props) => {
  let state = getAiMessage(handle, 'retry')

  return (
    <handle.element
      type="button"
      disabled={Boolean(props.disabled) || state.streaming || !state.running}
      mix={[
        disabledControl({ focusableWhenDisabled: true }),
        on<HTMLButtonElement, 'click'>('click', (event) => {
          if (!event.defaultPrevented) state.retry(event.currentTarget)
        }),
      ]}
    />
  )
})

function content(): MixInput<HTMLElement> {
  return [message.content(), contentRule]
}

function body(): MixInput<HTMLElement> {
  return bodyMixin()
}

function text(): MixInput<HTMLElement> {
  return [textRule, attrs({ 'data-slot': 'ai-message-text' })]
}

function actions(): MixInput<HTMLElement> {
  return [message.footer(), actionsRule]
}

function copy(options: AiMessageCopyOptions = {}): MixInput<HTMLButtonElement> {
  return copyMixin(options)
}

function edit(): MixInput<HTMLButtonElement> {
  return editMixin()
}

function rate(rating: AiMessageRating): MixInput<HTMLButtonElement> {
  return rateMixin(rating)
}

function retry(): MixInput<HTMLButtonElement> {
  return retryMixin()
}

/**
 * One turn of a conversation on the elements you render, inside a
 * `message()`, and the Context its parts share.
 */
export const aiMessage = {
  /**
   * Holds one message's id, text, streaming state and rating, for the body
   * and the actions inside it. It renders nothing: put it around the
   * `message()` you render.
   */
  Context: AiMessageContext,
  /** Message's content with the gap of a turn: holds the bubble or the body, and the actions. */
  content,
  /** Holds the agent's reply, stacked as blocks. While it streams, it's aria-busy. */
  body,
  /** Shows plain text with its line breaks, on a paragraph or beside `bubble.content()`. */
  text,
  /** Message's footer as a row of actions. Under a reply, it starts where the text does. */
  actions,
  /**
   * Makes the `<button>` you render copy the message's text, as
   * `codeBlock.copy()` does. Its result stays while a streamed reply grows,
   * until the next press or a retry. An empty button draws its own icon.
   */
  copy,
  /** Makes the `<button>` you render announce `AiMessageEditEvent`. It's disabled until your client entry runs. */
  edit,
  /**
   * Makes the `<button>` you render a toggle for the rating `'up'` or
   * `'down'`, with `aria-pressed` and an icon that fills in. A press announces
   * `AiMessageRateEvent`. While the reply streams, or while you disable it, it
   * stays focusable but does nothing.
   */
  rate,
  /**
   * Makes the `<button>` you render announce `AiMessageRetryEvent`. While the
   * reply streams, or while you disable it, such as while another reply
   * streams, it stays focusable but does nothing.
   */
  retry,
}
