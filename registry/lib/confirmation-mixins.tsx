// RemixCN Confirmation mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Controllable, Registry } from '#remixcn/lib/state.ts'

export type ConfirmationState = 'pending' | 'approved' | 'denied'

/**
 * Announced from the pressed button before the question shows its answer.
 * `approved` is the answer and `approvalId` the approval it belongs to, such
 * as for the AI SDK's `addToolApprovalResponse`; it's empty outside a
 * `confirmation.Context`. It bubbles. Cancel it with `preventDefault()` to
 * keep the question waiting.
 */
export const ConfirmationDecisionEvent = defineChangeEvent(
  'remixcn:confirmation-decision',
  (approved: boolean, approvalId: string) => ({ approved, approvalId }),
)
export type ConfirmationDecisionEvent = ChangeEventOf<typeof ConfirmationDecisionEvent>

/** The event's type, for `on(confirmationDecisionType, …)`. */
export const confirmationDecisionType = ConfirmationDecisionEvent.type

declare global {
  interface HTMLElementEventMap {
    [confirmationDecisionType]: ConfirmationDecisionEvent
  }
}

/** Listens for `ConfirmationDecisionEvent` on the element it's mixed into, such as the question or the whole thread. */
export const onConfirmationDecision = ConfirmationDecisionEvent.on

export interface ConfirmationContextProps {
  /** The approval the question asks about, such as the AI SDK's approval.id. Each id takes one decision. */
  approvalId: string
  /**
   * The answer once you know it, such as from an approval-responded part.
   * Leave it out while the question waits; the question then keeps the answer
   * the person gives.
   */
  approved?: boolean
  /** Disables both buttons, such as while the chat can't take an answer. */
  disabled?: boolean
  children?: RemixNode
}

interface Question {
  state: ConfirmationState
  disabled: boolean
  titleId: string
  descriptionId: string
  titles: Registry<string>
  descriptions: Registry<string>
  labelledBy(): string | undefined
  describedBy(): string | undefined
  watch(listener: () => void, signal: AbortSignal): void
  decide(approved: boolean, button: HTMLElement): void
  attachStatus(node: HTMLElement, signal: AbortSignal): void
  /** Gives the answer the focus a hidden button had, so it never falls to the page. */
  focusStatus(): void
}

function authoredId(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined
}

function uniqueIds(ids: string[]): string | undefined {
  let seen = [...new Set(ids.filter(Boolean))]
  return seen.length > 0 ? seen.join(' ') : undefined
}

function idsOf(registry: Registry<string>): string | undefined {
  return uniqueIds(registry.entries().map(({ item }) => item))
}

function hasMixin(mix: unknown, target: unknown): boolean {
  if (Array.isArray(mix)) return mix.some((entry) => hasMixin(entry, target))
  return mix !== null && typeof mix === 'object' && 'type' in mix && (mix as { type: unknown }).type === target
}

function collect(
  node: RemixNode,
  titleId: string,
  descriptionId: string,
  found: { titles: string[]; descriptions: string[] },
) {
  if (Array.isArray(node)) {
    for (let child of node) collect(child, titleId, descriptionId, found)
    return
  }
  if (node == null || typeof node !== 'object' || !('type' in node)) return
  let element = node as { type: unknown; props?: Record<string, unknown> }
  if (element.type === Fragment) return collect(element.props?.children as RemixNode, titleId, descriptionId, found)
  if (typeof element.type !== 'string') return

  let props = element.props ?? {}
  let own = authoredId(props.id)
  if (hasMixin(props.mix, titleMixinType)) found.titles.push(own ?? titleId)
  if (hasMixin(props.mix, descriptionMixinType)) found.descriptions.push(own ?? descriptionId)
  collect(props.children as RemixNode, titleId, descriptionId, found)
}

function ConfirmationContext(handle: Handle<ConfirmationContextProps, Question>) {
  // One answer per approval, so no approval takes two and an earlier one keeps its own.
  let answers = new Map<string, Controllable<boolean | undefined>>()
  let status: HTMLElement | undefined
  let titles = createRegistry<string>({ signal: handle.signal })
  let descriptions = createRegistry<string>({ signal: handle.signal })
  let listeners = new Set<() => void>()
  let running = false
  let seen = { titles: [] as string[], descriptions: [] as string[] }

  function labelledBy() {
    return running ? idsOf(titles) : uniqueIds(seen.titles)
  }

  function describedBy() {
    return running ? idsOf(descriptions) : uniqueIds(seen.descriptions)
  }

  function notify() {
    for (let listener of listeners) listener()
  }

  function watch(listener: () => void, signal: AbortSignal) {
    if (handle.signal.aborted || signal.aborted) return
    listeners.add(listener)
    signal.addEventListener('abort', () => listeners.delete(listener), { once: true })
  }

  handle.signal.addEventListener('abort', () => listeners.clear(), { once: true })
  titles.subscribe(notify, handle.signal)
  descriptions.subscribe(notify, handle.signal)

  // Tasks run only in the browser, after the first commit, once mounted parts have registered.
  handle.queueTask(() => {
    running = true
    notify()
  })

  function answerTo(approvalId: string) {
    let answer = answers.get(approvalId)
    if (!answer) {
      answer = controllable<boolean | undefined>({
        value: () => handle.props.approved,
        defaultValue: undefined,
        change: (approved) => new ConfirmationDecisionEvent(approved === true, approvalId),
        update: () => void handle.update(),
      })
      answers.set(approvalId, answer)
    }
    return answer
  }

  return () => {
    let { approvalId, disabled = false, children } = handle.props
    let approved = answerTo(approvalId).value
    let titleId = `${handle.id}-title`
    let descriptionId = `${handle.id}-description`
    seen = { titles: [], descriptions: [] }
    collect(children, titleId, descriptionId, seen)

    handle.context.set({
      state: approved === undefined ? 'pending' : approved ? 'approved' : 'denied',
      disabled,
      titleId,
      descriptionId,
      titles,
      descriptions,
      labelledBy,
      describedBy,
      watch,
      decide(next, button) {
        let answer = answerTo(handle.props.approvalId)
        if (!handle.props.disabled && answer.value === undefined) answer.set(next, button)
      },
      attachStatus(node, signal) {
        status = node
        signal.addEventListener('abort', () => {
          if (status === node) status = undefined
        })
      },
      focusStatus: () => status?.focus(),
    })
    return children
  }
}

interface ContextReader {
  context: { get(type: any): unknown }
}

function findQuestion(handle: ContextReader) {
  return handle.context.get(ConfirmationContext) as Question | undefined
}

function getQuestion(handle: ContextReader, part: string): Question {
  let question = findQuestion(handle)
  if (!question) throw new Error(`confirmation.${part}() must be inside a confirmation.Context`)
  return question
}

const groupMixin = createMixin<HTMLElement>((handle) => {
  let watching: AbortController | undefined
  let currentWatch: Question['watch'] | undefined
  let lastLabels = ''

  function unwatch() {
    watching?.abort()
    watching = undefined
    currentWatch = undefined
  }

  handle.addEventListener('remove', unwatch)
  handle.signal.addEventListener('abort', unwatch, { once: true })

  return (props) => {
    let question = findQuestion(handle)
    if (question?.watch !== currentWatch) {
      unwatch()
      if (question) {
        currentWatch = question.watch
        watching = new AbortController()
        let { labelledBy, describedBy } = question
        question.watch(() => {
          let next = `${labelledBy() ?? ''}\0${describedBy() ?? ''}`
          if (next !== lastLabels) void handle.update()
        }, watching.signal)
      }
    }

    let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined
    let labelledBy = question?.labelledBy()
    let describedBy = question?.describedBy()
    lastLabels = `${labelledBy ?? ''}\0${describedBy ?? ''}`

    return (
      <handle.element
        role="group"
        aria-labelledby={named ? props['aria-labelledby'] : labelledBy}
        aria-describedby={props['aria-describedby'] ?? describedBy}
        data-confirmation={question?.state ?? 'pending'}
      />
    )
  }
})

const titleMixin = createMixin<HTMLElement>((handle) => (props) => {
  let question = getQuestion(handle, 'title')
  let id = authoredId(props.id) ?? question.titleId
  return <handle.element id={id} mix={registerPart(question.titles, id)} />
})

const descriptionMixin = createMixin<HTMLElement>((handle) => (props) => {
  let question = getQuestion(handle, 'description')
  let id = authoredId(props.id) ?? question.descriptionId
  return <handle.element id={id} mix={registerPart(question.descriptions, id)} />
})

const titleMixinType = titleMixin().type
const descriptionMixinType = descriptionMixin().type

const decideMixin = createMixin<HTMLButtonElement, [approved: boolean]>((handle) => {
  let running = false
  let shown = true
  let node: HTMLButtonElement | undefined
  let attach = ref<HTMLButtonElement>((inserted) => {
    node = inserted
  })

  // Tasks run only in the browser, after the first commit.
  handle.queueTask(() => {
    running = true
    void handle.update()
  })

  return (approved, props) => {
    let question = findQuestion(handle)
    let pending = question === undefined || question.state === 'pending'

    // Read before the button hides, since a browser may drop its focus as it does.
    if (node && shown && !pending && node.ownerDocument.activeElement === node) {
      handle.queueTask((button) => {
        let { activeElement, body } = button.ownerDocument
        // The caller may have moved focus on while it heard the decision.
        if (activeElement === null || activeElement === body || activeElement === button) question?.focusStatus()
      })
    }
    shown = pending

    return (
      <handle.element
        type="button"
        hidden={!pending || props.hidden}
        disabled={Boolean(props.disabled) || question?.disabled || !running}
        mix={[
          attach,
          on<HTMLButtonElement, 'click'>('click', (event) => {
            if (event.defaultPrevented) return
            if (question) question.decide(approved, event.currentTarget)
            else event.currentTarget.dispatchEvent(new ConfirmationDecisionEvent(approved, ''))
          }),
        ]}
      />
    )
  }
})

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const statusRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: 'var(--radius-md)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontWeight: 500,
})
const answerRule = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: space(1.5),
  '& svg': { width: '1rem', height: '1rem', flexShrink: 0 },
})

const statusMixin = createMixin<HTMLElement>((handle) => () => {
  let question = getQuestion(handle, 'status')

  return (
    <handle.element
      role="status"
      tabIndex={-1}
      hidden={question.state === 'pending'}
      mix={[
        statusRule,
        attrs({ 'data-slot': 'confirmation-status' }),
        ref<HTMLElement>((node, signal) => question.attachStatus(node, signal)),
      ]}
    />
  )
})

const answerMixin = createMixin<HTMLElement, [state: 'approved' | 'denied']>((handle) => (state) => (
  <handle.element
    hidden={getQuestion(handle, 'answer').state !== state}
    mix={[answerRule, attrs({ 'data-slot': 'confirmation-answer' })]}
  />
))

/**
 * Makes the element you render, beside Item's look, the question: a
 * `role="group"` with the question's state in `data-confirmation`, named and
 * described by the `confirmation.title()` and `confirmation.description()`
 * of its Context. Without a Context, name it with `aria-label`.
 */
function group(): MixInput<HTMLElement> {
  return groupMixin()
}

function title(): MixInput<HTMLElement> {
  return titleMixin()
}

function description(): MixInput<HTMLElement> {
  return descriptionMixin()
}

function approve(): MixInput<HTMLButtonElement> {
  return decideMixin(true)
}

function deny(): MixInput<HTMLButtonElement> {
  return decideMixin(false)
}

function status(): MixInput<HTMLElement> {
  return statusMixin()
}

function answer(state: 'approved' | 'denied'): MixInput<HTMLElement> {
  return answerMixin(state)
}

/** Confirmation's roles on the elements you render, and the Context they share. */
export const confirmation = Object.assign(group, {
  /**
   * Holds one question's approval id and its answer for the parts inside it,
   * so an approval takes one decision however fast the presses come. It
   * renders nothing: put it around the element with `confirmation()`.
   */
  Context: ConfirmationContext,
  /** The question, such as "Run rm -rf dist?", which names the group. */
  title,
  /** What happens if the person approves. It describes the group. */
  description,
  /**
   * Makes the `<button>` you render approve: a press announces
   * `ConfirmationDecisionEvent`, and the button hides once the question has
   * its answer. It stays disabled until your client entry runs, so server
   * HTML never shows a button that does nothing. Without a Context, every
   * press announces, and your own state shows the answer.
   */
  approve,
  /** Makes the `<button>` you render deny, as `confirmation.approve()` approves. */
  deny,
  /**
   * The element that says the answer, hidden while the question waits: a
   * `role="status"`, which takes the focus of the button that hides. Put a
   * `confirmation.answer()` for each answer in it.
   */
  status,
  /** Shows the element you render, such as an icon and "Approved", only for this answer. */
  answer,
})
