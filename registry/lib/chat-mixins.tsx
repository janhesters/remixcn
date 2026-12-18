// RemixCN Chat mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { onAiMessageEdit, onAiMessageRetry } from '#remixcn/lib/ai-message-mixins.tsx'
import type { AiMessageEditEvent } from '#remixcn/lib/ai-message-mixins.tsx'
import { disabledUntilRunning } from '#remixcn/lib/aria.ts'
import { onPromptInputSubmit } from '#remixcn/lib/prompt-input-mixins.ts'
import type { PromptInputSubmitEvent } from '#remixcn/lib/prompt-input-mixins.ts'
import { createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { onSuggestionSelect } from '#remixcn/lib/suggestion-mixins.tsx'
import type { SuggestionSelectEvent } from '#remixcn/lib/suggestion-mixins.tsx'

/**
 * Where the conversation is: ready for a message, submitted and waiting for
 * the reply, or streaming it. These are the AI SDK's statuses; error counts
 * as ready.
 */
export type ChatStatus = 'ready' | 'submitted' | 'streaming' | 'error'

/**
 * Announced when the person sends a message from the field, or picks a
 * suggestion, while the agent doesn't answer. It carries the `text` and the
 * `files`, and `formData()` gives everything the field's form sends: for a
 * suggestion, its text alone, with the form's other controls, such as the
 * model, but without the draft's files. It bubbles from the form or the
 * suggestion. Cancel it with `preventDefault()` to handle the message
 * yourself, and call `clear()` to empty the field, as Prompt Input's
 * submit event does. Otherwise a send from the field goes on, and the
 * browser posts the form to its action. A suggestion only announces it: it
 * never posts once the script runs, canceled or not, and leaves the draft as
 * it is.
 */
export const ChatSendEvent = defineChangeEvent(
  'remixcn:chat-send',
  (text: string, files: File[], formData: () => FormData, clear: () => void) => ({ text, files, formData, clear }),
)
export type ChatSendEvent = ChangeEventOf<typeof ChatSendEvent>

/** Listens for `ChatSendEvent` on the element it's mixed into, such as the one with `chat()`, or around it. */
export const onChatSend = ChatSendEvent.on

/**
 * Announced from the Stop button, to end the reply, such as with the AI
 * SDK's `stop`. It bubbles. Afterwards the field takes the focus; cancel it
 * with `preventDefault()` to keep the focus on Stop.
 */
export const ChatStopEvent = defineChangeEvent('remixcn:chat-stop', () => ({}))
export type ChatStopEvent = ChangeEventOf<typeof ChatStopEvent>

/** Listens for `ChatStopEvent` on the element it's mixed into, such as the one with `chat()`, or around it. */
export const onChatStop = ChatStopEvent.on

export interface ChatContextProps {
  /** Where the conversation is. Defaults to ready. */
  status?: ChatStatus
  children?: RemixNode
}

interface ChatState {
  readonly parts: Registry<'field'>
  readonly status: ChatStatus
  /** Whether the agent answers: submitted or streaming. */
  readonly busy: boolean
  /** Whether the script runs, so the parts can do something. */
  readonly running: boolean
  /** Whether someone tried to send while the agent answered. */
  readonly refused: boolean
  field(): HTMLTextAreaElement | undefined
  focusField(): void
  /** Holds what waits for the agent before any listener on the root, or inside it, hears it. */
  gate(event: Event, refusal?: boolean): void
  submit(event: PromptInputSubmitEvent): void
  pick(event: SuggestionSelectEvent): void
  edit(event: AiMessageEditEvent): void
}

const isBusy = (status: ChatStatus) => status === 'submitted' || status === 'streaming'

// The root holds it as it captures, so it reaches no listener, on the root or inside it, nor the default action.
function hold(event: Event) {
  event.preventDefault()
  event.stopPropagation()
}

/**
 * Holds what a conversation's parts share: its status, the field the
 * messages are typed into, and whether a send waited for the agent. It
 * renders nothing. Put it inside your client entry, around the element with
 * `chat()`.
 */
function ChatContext(handle: Handle<ChatContextProps, ChatState>) {
  let parts = createRegistry<'field'>({ signal: handle.signal })
  let running = false
  let refused = false

  let status = () => handle.props.status ?? 'ready'
  let field = () => parts.entries()[0]?.node as HTMLTextAreaElement | undefined

  function refuse(next: boolean) {
    if (refused === next) return
    refused = next
    void handle.update()
  }

  let state: ChatState = {
    parts,
    get status() {
      return status()
    },
    get busy() {
      return isBusy(status())
    },
    get running() {
      return running
    },
    get refused() {
      return refused
    },
    field,
    focusField() {
      let element = field()
      if (element && !element.disabled) element.focus()
    },
    gate(event, refusal = false) {
      if (!state.busy) return
      hold(event)
      // A send's text stays in the field, and the notice says why.
      if (refusal) refuse(true)
    },
    submit(event) {
      if (event.defaultPrevented || state.busy) return
      refuse(false)
      let send = new ChatSendEvent(event.text, event.files, event.formData, event.clear)
      if (!(event.target as EventTarget).dispatchEvent(send)) event.preventDefault()
    },
    pick(event) {
      if (event.defaultPrevented || state.busy) return
      refuse(false)
      let text = event.suggestion
      let element = field()
      let form = element?.form
      let data: FormData | undefined
      // The suggestion goes alone; the text and files in the field stay for later. Controls such as the model go too.
      let formData = () => {
        if (data) return data
        data = form ? new FormData(form) : new FormData()
        for (let control of form?.elements ?? []) {
          if (control instanceof HTMLInputElement && control.type === 'file' && control.name) data.delete(control.name)
        }
        data.set(element?.name || 'text', text)
        return data
      }
      let send = new ChatSendEvent(text, [], formData, () => {})
      let handled = !(event.target as EventTarget).dispatchEvent(send)
      // The event is the suggestion's one send: a submit button posts nothing beside it, nor the draft.
      event.preventDefault()
      if (!handled) return
      formData()
      state.focusField()
    },
    edit(event) {
      if (event.defaultPrevented) return
      let element = field()
      if (!element) return
      element.value = event.text
      // promptInput.textarea() reads the text from its input event, and Send follows it.
      element.dispatchEvent(new Event('input', { bubbles: true }))
      element.focus()
      element.setSelectionRange(event.text.length, event.text.length)
    },
  }
  handle.context.set(state)

  return () => {
    if (!state.busy) refused = false
    if (!running) {
      // Tasks run only in the browser, after the first commit.
      handle.queueTask(() => {
        running = true
        void handle.update()
      })
    }
    return handle.props.children
  }
}

function getChat(handle: { context: { get(type: unknown): unknown } }, part: string): ChatState {
  let state = handle.context.get(ChatContext) as ChatState | undefined
  if (!state) throw new Error(`${part} must be inside a chat.Context`)
  return state
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm') => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})

const rootRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gap: space(4),
  width: '100%',
  height: '100%',
  minWidth: 0,
  minHeight: 0,
})
const threadRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'minmax(0, 1fr)',
  minHeight: 0,
})
// Room for the focus rings of the actions, which the viewport would clip.
const transcriptRule = css({ gap: space(6), paddingBlock: space(2), paddingInline: space(2) })
const emptyRule = css({ height: '100%' })
const filesRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  gap: space(2),
  margin: 0,
  marginBlockEnd: space(2),
  padding: 0,
  listStyle: 'none',
  '& > li': { display: 'flex', minWidth: 0, maxWidth: '100%' },
})
const pendingRule = css({
  ...text('sm'),
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  margin: 0,
  color: 'var(--muted-foreground)',
})
const stoppedRule = css({ ...text('xs'), margin: 0, marginBlockStart: space(1), color: 'var(--muted-foreground)' })
const composerRule = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(2), minWidth: 0 })
const stopRule = css({ borderRadius: '9999px' })
const hiddenRule = css(visuallyHidden)

const rootMixin = createMixin<HTMLElement>((handle) => {
  let state = getChat(handle, 'chat()')
  let gate = (event: Event) => state.gate(event)
  let listeners = [
    // A send, a suggestion or a retry never starts beside a running reply.
    onPromptInputSubmit((event) => state.gate(event, true), true),
    onSuggestionSelect(gate, true),
    onAiMessageRetry(gate, true),
    onPromptInputSubmit((event) => state.submit(event)),
    onSuggestionSelect((event) => state.pick(event)),
    onAiMessageEdit((event) => state.edit(event)),
  ]

  return (props) => (
    <handle.element data-slot={props['data-slot'] ?? 'chat'} data-status={state.status} mix={listeners} />
  )
})

const transcriptMixin = createMixin<HTMLElement>((handle) => (props) => {
  let state = getChat(handle, 'chat.transcript()')
  let streaming = state.status === 'streaming'
  return createElement(handle.element, { 'aria-busy': props['aria-busy'] ?? (streaming ? 'true' : undefined) })
})

const fieldMixin = createMixin<HTMLTextAreaElement>((handle) => () => {
  let state = getChat(handle, 'chat.field()')
  return registerPart(state.parts, 'field')
})

const stopMixin = createMixin<HTMLButtonElement>((handle) => {
  let state = getChat(handle, 'chat.stop()')
  let button: HTMLElement | undefined
  let hadFocus = false

  handle.addEventListener('insert', (event) => {
    button = event.node
  })
  // The button is still in the page here, so its focus can be read.
  handle.addEventListener('beforeRemove', () => {
    hadFocus = button !== undefined && button === button.ownerDocument.activeElement
  })
  // Stop leaves with the reply, also one that ends on its own, and the field takes the focus it had.
  handle.addEventListener('remove', () => {
    if (!hadFocus || !button) return
    let document = button.ownerDocument
    queueMicrotask(() => {
      let active = document.activeElement
      if (!active || active === document.body) state.focusField()
    })
  })

  let stop = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    if (event.currentTarget.dispatchEvent(new ChatStopEvent())) state.focusField()
  })

  return (props) => (
    <handle.element
      type={props.type ?? 'button'}
      data-slot={props['data-slot'] ?? 'chat-stop'}
      mix={[stopRule, stop, disabledUntilRunning()]}
    />
  )
})

const sendMixin = createMixin<HTMLButtonElement>((handle) => (props) => {
  let state = getChat(handle, 'chat.send()')
  // Until the script runs, the browser posts the form to its action, also while the agent answers.
  return createElement(handle.element, { disabled: Boolean(props.disabled) || (state.running && state.busy) })
})

const noticeMixin = createMixin<HTMLElement, [text: string]>((handle) => {
  let state = getChat(handle, 'chat.notice()')
  // This role's own lifetime: a queued task gets the host's, which outlives the role.
  let slot = handle.signal
  let host: HTMLElement | undefined
  let said: Node | null = null

  handle.addEventListener('insert', (event) => {
    host = event.node
  })
  // The host may stay without the role, so the words it said go with it.
  handle.addEventListener('remove', () => {
    if (said && host && said.parentNode === host) host.removeChild(said)
    said = null
  })

  return (words) => {
    handle.queueTask((node) => {
      if (slot.aborted) return
      let next = state.refused ? words : ''
      if (node.textContent === next) return
      node.textContent = next
      said = node.firstChild
    })
    return <handle.element mix={[hiddenRule, attrs({ role: 'status', 'data-slot': 'chat-notice' })]} />
  }
})

function root(): MixInput<HTMLElement> {
  return [rootRule, rootMixin()]
}

function thread(): MixInput<HTMLElement> {
  return [threadRule, attrs({ 'data-slot': 'chat-thread' })]
}

function transcript(): MixInput<HTMLElement> {
  return [transcriptRule, transcriptMixin()]
}

function empty(): MixInput<HTMLElement> {
  return emptyRule
}

function files(): MixInput<HTMLElement> {
  return [filesRule, attrs({ 'data-slot': 'chat-files' })]
}

function pending(): MixInput<HTMLElement> {
  return [pendingRule, attrs({ role: 'status', 'data-slot': 'chat-pending' })]
}

function stopped(): MixInput<HTMLElement> {
  return [stoppedRule, attrs({ 'data-slot': 'chat-stopped' })]
}

function composer(): MixInput<HTMLElement> {
  return [composerRule, attrs({ 'data-slot': 'chat-composer' })]
}

function field(): MixInput<HTMLTextAreaElement> {
  return fieldMixin()
}

function stop(): MixInput<HTMLButtonElement> {
  return stopMixin()
}

function send(): MixInput<HTMLButtonElement> {
  return sendMixin()
}

function notice(text: string): MixInput<HTMLElement> {
  return noticeMixin(text)
}

/**
 * A conversation with an agent on the elements you render: the root, which
 * turns Prompt Input's sends and Suggestion's picks into `ChatSendEvent`,
 * and the looks and roles of its thread and its field, inside a
 * `chat.Context`.
 */
export const chat = Object.assign(root, {
  /**
   * Holds the conversation's status, its field and whether a send waited for
   * the agent, for the parts inside it. It renders nothing: put it around the
   * element with `chat()`.
   */
  Context: ChatContext,
  /** Makes the element you render the thread above the field, which fills the room the root leaves. */
  thread,
  /**
   * `messageScroller.content()`'s gap between turns and room for the actions'
   * focus rings. While a reply streams, it's aria-busy, so the reply is read
   * once it's whole.
   */
  transcript,
  /** Lets `empty()` fill the thread while there are no messages. */
  empty,
  /** Makes the `<ul>` you render the person's attached files above their message, each `<li>` an attachment. */
  files,
  /** Makes the `<p>` you render a status after the question while the reply is on its way. */
  pending,
  /** Makes the `<p>` you render the note under a reply the person stopped. */
  stopped,
  /** Makes the element you render the room under the thread, for the suggestions and the field. */
  composer,
  /**
   * Makes the `<textarea>` you render, beside `promptInput.textarea()`, the
   * field that Edit puts a question back in, and that takes the focus after a
   * suggestion or Stop.
   */
  field,
  /**
   * Makes the `<button>` you render announce `ChatStopEvent`. It's disabled
   * until your client entry runs. Render it only while the agent answers:
   * once it leaves with focus, the field takes it.
   */
  stop,
  /**
   * Turns the send `<button>` you render off while the agent answers, as in AI
   * Elements' Chat. Until your client entry runs, the browser posts the form.
   */
  send,
  /**
   * Makes the empty `<p>` you render a hidden status that says `text`, such as
   * "The agent is still answering.", after someone sends while the agent
   * answers, until it's done.
   */
  notice,
})
