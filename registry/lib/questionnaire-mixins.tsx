// RemixCN Questionnaire mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { CircleAlertIcon } from '#remixcn/lib/icons.tsx'
import { createRegistry, defineChangeEvent, readContext, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, ContextReader, Registry } from '#remixcn/lib/state.ts'
import { focusRing, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'

// One question at a time, in one native form you render. Each question is
// your fieldset, named by its legend, and its answers are your own native
// radios, checkboxes and text inputs, named with the question's id, so the
// form submits and resets them itself. questionnaire.Context keeps the
// current question, the skips and the checks in the browser, inside your
// client entry. Without a script, every question shows at once and the
// browser validates and submits the form on its own.

/** Whether a question has an answer, was skipped on purpose, or neither. */
export type QuestionnaireItemStatus = 'unanswered' | 'answered' | 'skipped'

/** Answer keys: A to Z, or 1 to 9. */
export type QuestionnaireShortcutMode = 'letters' | 'numbers'

/**
 * One question's answer: the value of its checked choice or the text of its
 * freeform answer, the values of a multiple question, or null for a question
 * skipped on purpose. An empty string or list is no answer.
 */
export type QuestionnaireAnswer = string | readonly string[] | null

/** The answers by question id. A missing id has no answer. */
export type QuestionnaireAnswers = Readonly<Record<string, QuestionnaireAnswer | undefined>>

/**
 * A question, as the server needs to know it before the parts render: its
 * place in the flow, and whether it's required, takes several answers, or
 * is left out.
 */
export interface QuestionnaireItemDefinition {
  /** The question's id: unique in the questionnaire, and the `name` of its answers' inputs. */
  id: string
  required?: boolean
  multiple?: boolean
  disabled?: boolean
}

/** The position of the current question among those that take part. */
export interface QuestionnaireProgressState {
  current: number
  total: number
  first: boolean
  last: boolean
}

export interface QuestionnaireValidateDetails {
  /** The id of the question to check. */
  item: string
  answers: QuestionnaireAnswers
  /** Aborts when the answer changes, the form resets, or the questionnaire goes away. */
  signal: AbortSignal
}

/** Why the current question changes. */
export type QuestionnaireItemChangeReason = 'next' | 'previous' | 'skip' | 'invalid' | 'reset' | 'unavailable'

/**
 * Proposes another current question, on the form, and bubbles. `next` and
 * `previous` move one question, `skip` moves on from a skipped one, and
 * `invalid` goes back to one that needs an answer: `preventDefault()` keeps
 * the current question then. A change the questionnaire makes itself,
 * `reset` or `unavailable`, when the current question left the flow, goes
 * ahead anyway. It takes the place of `onItemChange`.
 */
export const QuestionnaireItemChangeEvent = defineChangeEvent(
  'remixcn:questionnaire-item-change',
  (item: string, reason: QuestionnaireItemChangeReason) => ({ item, reason }),
)
export type QuestionnaireItemChangeEvent = ChangeEventOf<typeof QuestionnaireItemChangeEvent>

/** Listens for QuestionnaireItemChangeEvent on the element it's mixed into and inside it. */
export const onQuestionnaireItemChange = QuestionnaireItemChangeEvent.on

/**
 * Says, on the form, that a person changed or skipped an answer, or reset
 * the form, with every answer as the questionnaire reads it now and the
 * question that changed. The answers live in your controls, so it reports a
 * change that already happened. It takes the place of `onAnswersChange`.
 */
export const QuestionnaireAnswersChangeEvent = defineChangeEvent(
  'remixcn:questionnaire-answers-change',
  (answers: QuestionnaireAnswers, item: string) => ({ answers, item }),
)
export type QuestionnaireAnswersChangeEvent = ChangeEventOf<typeof QuestionnaireAnswersChangeEvent>

/** Listens for QuestionnaireAnswersChangeEvent on the element it's mixed into and inside it. */
export const onQuestionnaireAnswersChange = QuestionnaireAnswersChangeEvent.on

/**
 * Says, on the question's element, that its status changed: answered,
 * skipped, or unanswered, and bubbles. It takes the place of
 * `onStatusChange`.
 */
export const QuestionnaireStatusChangeEvent = defineChangeEvent(
  'remixcn:questionnaire-status-change',
  (item: string, status: QuestionnaireItemStatus) => ({ item, status }),
)
export type QuestionnaireStatusChangeEvent = ChangeEventOf<typeof QuestionnaireStatusChangeEvent>

/** Listens for QuestionnaireStatusChangeEvent on the element it's mixed into and inside it. */
export const onQuestionnaireStatusChange = QuestionnaireStatusChangeEvent.on

/**
 * Fires on the form once every answer passed its checks, just before the
 * form submits, and bubbles. `answers` holds each question that takes part:
 * the value or text, the values of a multiple question, or null when it was
 * skipped. `formData` is what the form would send, with the submit button's
 * own field. Without a listener that cancels it, the form submits natively
 * to its action. `preventDefault()` cancels that submission, so you send the
 * answers; pass your promise to `waitUntil()`, and the questionnaire waits
 * while it runs and ignores repeated presses. A rejection keeps the answers
 * and shows its message, and a QuestionnaireSubmitError sends the person
 * back to one question. `signal` aborts when the form resets or the
 * questionnaire goes away. It takes the place of `onSubmit`.
 */
export const QuestionnaireSubmitEvent = defineChangeEvent(
  'remixcn:questionnaire-submit',
  (
    answers: Record<string, string | string[] | null>,
    formData: FormData,
    submitter: HTMLElement | null,
    signal: AbortSignal,
    waitUntil: (work: PromiseLike<unknown>) => void,
  ) => ({ answers, formData, submitter, signal, waitUntil }),
)
export type QuestionnaireSubmitEvent = ChangeEventOf<typeof QuestionnaireSubmitEvent>

/** Listens for QuestionnaireSubmitEvent on the element it's mixed into and inside it. */
export const onQuestionnaireSubmit = QuestionnaireSubmitEvent.on

/**
 * Reject the promise you pass to a submit's `waitUntil()` with it to send
 * the person back to one question, such as a server that refuses one
 * answer. Any other error shows in the questionnaire's own
 * questionnaire.Error.
 */
export class QuestionnaireSubmitError extends Error {
  /** The question whose answer was refused. */
  readonly item: string | undefined

  constructor(message: string, options: { item?: string; cause?: unknown } = {}) {
    super(message, { cause: options.cause })
    this.name = 'QuestionnaireSubmitError'
    this.item = options.item
  }
}

export interface QuestionnaireContextProps {
  /**
   * The questions in order. Pass the questions you render, so the server
   * renders the progress, the actions and the current question right away.
   */
  items?: readonly QuestionnaireItemDefinition[]
  /** The current question's id, for a questionnaire you control. Render the new one from QuestionnaireItemChangeEvent. */
  item?: string
  /** The question to start at, and again after a reset. Without one, the first that takes part. */
  defaultItem?: string
  /** Gives each enabled choice of the current question a key. */
  shortcuts?: QuestionnaireShortcutMode
  /**
   * Your own check of one question's answer, after it has one. Return an
   * error message, or nothing when it's fine. It may be async: the
   * questionnaire waits, and a rejection's message shows as the error.
   */
  validate?: (
    details: QuestionnaireValidateDetails,
  ) => string | null | undefined | void | PromiseLike<string | null | undefined | void>
  children?: RemixNode
}

/** A question's status from its answer: null was skipped, and an empty string or list is no answer. */
export function questionnaireAnswerStatus(answer: QuestionnaireAnswer | undefined): QuestionnaireItemStatus {
  if (answer === null) return 'skipped'
  return filledValues(answer).length > 0 ? 'answered' : 'unanswered'
}

function filledValues(answer: QuestionnaireAnswer | undefined): string[] {
  if (answer === null || answer === undefined) return []
  let values = typeof answer === 'string' ? [answer] : [...answer]
  return values.filter((value) => value.trim() !== '')
}

function shortcutKeys(mode: QuestionnaireShortcutMode | null): string[] {
  if (mode === 'letters') return Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index))
  if (mode === 'numbers') return Array.from({ length: 9 }, (_, index) => String(index + 1))
  return []
}

function shortcutOfKey(key: string, mode: QuestionnaireShortcutMode): string | null {
  let normalized = mode === 'letters' ? key.toUpperCase() : key
  return shortcutKeys(mode).includes(normalized) ? normalized : null
}

function sameJson(first: unknown, second: unknown) {
  return JSON.stringify(first) === JSON.stringify(second)
}

function sameAnswers(first: QuestionnaireAnswers, second: QuestionnaireAnswers, ids?: readonly string[]) {
  let keys = ids ?? [...new Set([...Object.keys(first), ...Object.keys(second)])]
  return keys.every((id) => sameJson(first[id], second[id]))
}

function isTextEntry(element: Element) {
  if (element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement) return true
  if (element instanceof HTMLInputElement) {
    return !['button', 'checkbox', 'radio', 'reset', 'submit'].includes(element.type)
  }
  return element instanceof HTMLElement && element.isContentEditable
}

function isChoice(element: Element) {
  return element instanceof HTMLInputElement && (element.type === 'radio' || element.type === 'checkbox')
}

function isRadio(element: Element): element is HTMLInputElement {
  return element instanceof HTMLInputElement && element.type === 'radio'
}

// Arrow keys leave an empty text box, but not one with text to move through.
function isEmptyTextBox(element: Element) {
  return (
    element instanceof HTMLInputElement &&
    ['email', 'password', 'search', 'tel', 'text', 'url'].includes(element.type) &&
    element.value.trim() === ''
  )
}

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message.trim() !== '' ? error.message : fallback
}

function isRightToLeft(element: Element) {
  return getComputedStyle(element).direction === 'rtl'
}

const defaultMessages = {
  required: 'Choose an answer to continue.',
  optional: 'Choose an answer or skip this question.',
  rejected: 'Your answers weren’t sent. Try again.',
  check: 'This answer couldn’t be checked. Try again.',
}

type Answers = Record<string, QuestionnaireAnswer | undefined>
type FocusTarget = 'item' | 'invalid'
// A check for Next, or a submit: its checks, then your submit listener's
// work with the answers they passed. checked holds the answers the checks see.
type Pending = {
  kind: 'next' | 'submit'
  item: string | null
  controller: AbortController
  checking: boolean
  checked: Answers
}

interface ItemInfo {
  id: string
  required: boolean
  disabled: boolean
  multiple: boolean
  /** Marked invalid by its caller, such as after a server's check. */
  external: boolean
}

/** What a question's element registers where it is. */
type ItemPart = ItemInfo

/** A description or an error, where it is. */
interface LinkPart {
  kind: 'description' | 'error'
  id: string
}

// What the browser found among the parts after a commit.
interface LayoutItem extends ItemInfo {
  choices: { value: string; disabled: boolean }[]
  hasInput: boolean
  descriptionIds: string[]
  errorIds: string[]
}

// The question whose parts render now: the server and a first render know a
// part's question by the order the parts render in. Each question counts the
// descriptions and errors written inline in its children, and its parts take
// those places in turn; once they're taken, a part belongs to no question.
interface Scope {
  id: string
  base: string
  descriptions: (string | undefined)[]
  errors: (string | undefined)[]
  description: number
  error: number
}

// What the questions that rendered so far told the Context, in this render.
interface Pass {
  items: ItemInfo[]
  claimed: string | null
  // The current question turned out disabled by its own option: the next enabled one takes its place.
  handoff: boolean
}

interface QuestionnaireModel {
  readonly id: string
  readonly running: boolean
  readonly rtl: boolean
  readonly shortcuts: QuestionnaireShortcutMode | null
  readonly pending: Pending['kind'] | null
  readonly formError: string | null
  readonly formErrorAttempt: number
  readonly items: Registry<ItemPart>
  readonly choices: Registry<null>
  readonly links: Registry<LinkPart>
  readonly actions: Registry<ActionKind>
  readonly scope: Scope | null
  enter(scope: Scope): void
  attachForm(node: HTMLFormElement, signal: AbortSignal): void
  /** What the Context's children say about a question's parts and default answer. */
  scanOf(id: string): ChildScan | undefined
  /** A new id for a part, unique in the page, also on the server, where every mixin has the same id. */
  uniqueId(kind: string): string
  /** Renders the questionnaire again, with every part in it, in one batch. */
  refresh(): void
  register(info: ItemInfo): void
  definition(id: string): QuestionnaireItemDefinition | undefined
  layoutItem(id: string): LayoutItem | undefined
  isActive(id: string, disabled: boolean): boolean
  progress(): QuestionnaireProgressState
  activeItem(): ItemInfo | null
  status(id: string): QuestionnaireItemStatus
  invalid(id: string): boolean
  required(id: string): boolean
  serverStatus(id: string, status: QuestionnaireItemStatus): QuestionnaireItemStatus
  message(id: string): string | null
  attempted(id: string): boolean
  attempt(id: string): number
  itemOf(node: Element): string | null
  shortcutOf(label: Element): string | null
  goPrevious(): void
  goNext(): void
  skip(): void
}

function getModel(handle: ContextReader, part: string): QuestionnaireModel {
  let model = readContext<QuestionnaireModel>(handle, QuestionnaireContext)
  if (!model) throw new Error(`${part} must sit inside questionnaire.Context`)
  return model
}

type ActionKind = 'previous' | 'skip' | 'next' | 'submit'

// The question a node sits in: its nearest ancestor that registered as one.
function ownerOf(node: Element, items: Registry<ItemPart>): Element | null {
  for (let parent = node.parentElement; parent; parent = parent.parentElement) {
    if (items.get(parent)) return parent
  }
  return null
}

// The native controls of a question: its fieldset's own, or the inputs in
// any other element, without those of a question inside it.
function controlsOf(node: Element, items: Registry<ItemPart>): HTMLInputElement[] {
  let candidates = node instanceof HTMLFieldSetElement ? [...node.elements] : [...node.querySelectorAll('input')]
  return candidates.filter(
    (control): control is HTMLInputElement =>
      control instanceof HTMLInputElement &&
      !['button', 'hidden', 'image', 'reset', 'submit', 'file'].includes(control.type) &&
      ownerOf(control, items) === node,
  )
}

// The controls whose values make up a question's answer: the checked
// choices and the text of a multiple question, or a single question's
// checked choice, else its text. Typing in a single question's box clears
// its choices, so a choice that's checked was picked after the text.
function answeringControls(controls: readonly HTMLInputElement[], multiple: boolean): HTMLInputElement[] {
  let checked = controls.filter((control) => isChoice(control) && control.checked && !control.disabled)
  let text = controls.find((control) => !isChoice(control) && !control.disabled && control.value.trim() !== '')
  if (multiple) return text === undefined ? checked : [...checked, text]
  let answering = checked[0] ?? text
  return answering ? [answering] : []
}

// The answer a question's controls show: the checked choices, or the text.
function readControls(node: Element, items: Registry<ItemPart>, multiple: boolean): QuestionnaireAnswer {
  let values = answeringControls(controlsOf(node, items), multiple).map((control) => control.value)
  return multiple ? values : (values[0] ?? '')
}

/**
 * Holds one questionnaire's flow, current question, skips and checks, which
 * the form, its questions and its actions share. It renders no element.
 * Your mixins and event listeners can't cross from the server to the
 * browser, so render it inside your client entry.
 */
function QuestionnaireContext(handle: Handle<QuestionnaireContextProps, QuestionnaireModel>) {
  let form: HTMLFormElement | undefined
  let running = false
  let layout: LayoutItem[] | null = null
  let previousFlow: string[] = []
  let initialized = false
  let uncontrolledItem: string | null = null
  let skipped = new Set<string>()
  let attempted = new Set<string>()
  let attempts = new Map<string, number>()
  let messages = new Map<string, string>()
  let statuses = new Map<string, QuestionnaireItemStatus>()
  let marked = new WeakSet<Element>()
  let ownKeys = new Map<HTMLInputElement, string | null>()
  let formError: string | null = null
  let formErrorAttempt = 0
  let pending: Pending | null = null
  let pendingFocus: { id: string; target: FocusTarget } | null = null
  let renderedActive: string | null = null
  let lastActive: string | null = null
  let resubmitting = false
  let corrected: string | null | undefined
  let rtl = false
  // Whether the first browser commits are done: a correction before then moves no focus.
  let settled = false
  let pass: Pass = { items: [], claimed: null, handoff: false }
  let scope: Scope | null = null
  let scans = new Map<string, ChildScan>()
  let parts = 0

  let items = createRegistry<ItemPart>({ signal: handle.signal })
  let choices = createRegistry<null>({ signal: handle.signal })
  let links = createRegistry<LinkPart>({ signal: handle.signal })
  let actions = createRegistry<ActionKind>({ signal: handle.signal })
  let controlsIn = (node: Element) => controlsOf(node, items)
  let choiceControls = (node: Element) => controlsIn(node).filter(isChoice)
  let textControls = (node: Element) => controlsIn(node).filter((control) => !isChoice(control))

  // Parts join one by one as a render commits, so render once it's done.
  let scheduled = false
  let schedule = () => {
    if (scheduled) return
    scheduled = true
    queueMicrotask(() => {
      scheduled = false
      if (running && form && !handle.signal.aborted && !sameJson(readLayout(), layout)) void handle.update()
    })
  }
  items.subscribe(schedule)
  choices.subscribe(schedule)
  links.subscribe(schedule)

  handle.signal.addEventListener('abort', () => pending?.controller.abort())

  function definitions() {
    return handle.props.items
  }

  function definition(id: string) {
    return definitions()?.find((item) => item.id === id)
  }

  function layoutItem(id: string) {
    return layout?.find((item) => item.id === id)
  }

  function passItem(id: string) {
    return pass.items.find((item) => item.id === id)
  }

  function ownEntries<Item>(registry: Registry<Item>) {
    return registry.entries().filter((entry) => form?.contains(entry.node))
  }

  function itemNode(id: string): Element | undefined {
    return ownEntries(items).find((entry) => entry.item.id === id)?.node
  }

  function readLayout(): LayoutItem[] {
    let parts = ownEntries(links)
    return ownEntries(items).map(({ node, item }) => {
      let own = (kind: LinkPart['kind']) =>
        parts
          .filter((part) => part.item.kind === kind && ownerOf(part.node, items) === node)
          .map((part) => part.item.id)
      return {
        ...item,
        choices: choiceControls(node).map((control) => ({
          value: control.value,
          disabled: control.hasAttribute('disabled'),
        })),
        hasInput: textControls(node).length > 0,
        descriptionIds: own('description'),
        errorIds: own('error'),
      }
    })
  }

  // What's known about a question. Its flags come from the question's own
  // options, as it rendered in this render, or as the browser found it, or
  // else from items.
  function info(id: string): ItemInfo | undefined {
    let rendered = passItem(id)
    let found = layoutItem(id)
    let defined = definition(id)
    let own = rendered ?? found
    if (!own && !defined) return undefined
    return {
      id,
      required: own ? own.required : Boolean(defined?.required),
      disabled: own ? own.disabled : Boolean(defined?.disabled),
      multiple: own ? own.multiple : Boolean(defined?.multiple),
      external: own ? own.external : false,
    }
  }

  // Every question in order, also those that don't take part.
  function order(): string[] {
    let defined = definitions()
    return defined ? defined.map((item) => item.id) : (layout ?? pass.items).map((item) => item.id)
  }

  // The questions that take part, in order.
  function flow(): ItemInfo[] {
    return order()
      .map((id) => info(id))
      .filter((item): item is ItemInfo => Boolean(item) && !item!.disabled)
  }

  function knownFlow(): ItemInfo[] | null {
    return definitions() || layout ? flow() : null
  }

  function requestedItem() {
    return handle.props.item ?? uncontrolledItem
  }

  // The current question, or another when it doesn't take part anymore:
  // the next one after a disabled question, the one now in the place of a
  // removed question, or the first.
  function resolveActive(): string | null {
    let requested = requestedItem()
    let known = knownFlow()
    if (!known) return requested
    let ids = known.map((item) => item.id)
    if (requested !== null && ids.includes(requested)) return requested
    if (ids.length === 0) return null
    let all = order()
    let at = requested === null ? -1 : all.indexOf(requested)
    if (at >= 0) {
      let after = all.slice(at + 1).find((id) => ids.includes(id))
      let before = all
        .slice(0, at)
        .reverse()
        .find((id) => ids.includes(id))
      if (after ?? before) return (after ?? before)!
    }
    let index = requested === null ? -1 : previousFlow.indexOf(requested)
    return ids[Math.min(Math.max(index, 0), ids.length - 1)] ?? null
  }

  function activeId() {
    return pass.claimed ?? renderedActive
  }

  function answer(id: string): QuestionnaireAnswer | undefined {
    if (skipped.has(id)) return null
    let node = running ? itemNode(id) : undefined
    if (!node) return undefined
    return readControls(node, items, info(id)?.multiple ?? false)
  }

  function currentAnswers(): Answers {
    let answers: Answers = {}
    for (let id of order()) {
      let value = answer(id)
      if (value !== undefined) answers[id] = value
    }
    return answers
  }

  function statusOf(id: string): QuestionnaireItemStatus {
    if (!running) return statuses.get(id) ?? 'unanswered'
    return questionnaireAnswerStatus(answer(id))
  }

  // Valid once it has an answer that no check of yours refused, or for an
  // optional question once it's skipped.
  function isValid(item: ItemInfo) {
    let status = statusOf(item.id)
    if (status === 'skipped') return !item.required
    return status === 'answered' && !externallyInvalid(item.id)
  }

  // A question its caller marks invalid, such as after a server's check.
  function externallyInvalid(id: string) {
    let item = info(id)
    return Boolean(item?.external && !item.disabled)
  }

  // Invalid once a check failed and it still has no answer, or while a
  // message or its caller says so. A skipped optional question never is.
  function invalidOf(id: string) {
    let item = info(id)
    if (!item || item.disabled) return false
    let status = statusOf(id)
    if (status === 'skipped' && !item.required) return false
    return item.external || messages.has(id) || (attempted.has(id) && status !== 'answered')
  }

  // The controls the browser checks: none of a skipped question, a single
  // question's answering control alone, so a box beside a picked choice or
  // the choices beside typed text don't count, and every control of a
  // multiple question or one without an answer.
  function validatedControls(id: string): HTMLInputElement[] {
    let node = itemNode(id)
    if (!node || skipped.has(id)) return []
    let controls = controlsIn(node)
    let multiple = info(id)?.multiple ?? false
    let answering = answeringControls(controls, multiple)
    return multiple || answering.length === 0 ? controls : answering
  }

  function nativelyValid(id: string, report: boolean) {
    if (!form?.hasAttribute('data-native-validation')) return true
    let invalid = validatedControls(id).find(
      (control) => control.hasAttribute('name') && control.willValidate && !control.validity.valid,
    )
    if (!invalid) return true
    if (report) {
      invalid.focus()
      invalid.reportValidity()
    }
    return false
  }

  async function check(item: ItemInfo, signal: AbortSignal): Promise<string | null> {
    let { validate } = handle.props
    if (!validate || statusOf(item.id) !== 'answered') return null
    try {
      let result = await validate({ item: item.id, answers: currentAnswers(), signal })
      return typeof result === 'string' && result.trim() !== '' ? result : null
    } catch (error) {
      return errorMessage(error, defaultMessages.check)
    }
  }

  function markInvalid(id: string, message?: string | null) {
    attempted.add(id)
    attempts.set(id, (attempts.get(id) ?? 0) + 1)
    if (message) messages.set(id, message)
  }

  // A person changed or skipped an answer: drop its message, and a check of
  // answers that changed, with a submit that waits for it, so the person
  // sends again.
  function answersChanged(id: string) {
    messages.delete(id)
    if (pending?.checking && (pending.kind === 'submit' || pending.item === id)) {
      pending.controller.abort()
      pending = null
    }
    form?.dispatchEvent(new QuestionnaireAnswersChangeEvent(currentAnswers(), id))
    void handle.update()
  }

  function setItem(id: string, reason: QuestionnaireItemChangeReason, target: FocusTarget = 'item') {
    if (id !== activeId()) {
      let accepted = form?.dispatchEvent(new QuestionnaireItemChangeEvent(id, reason)) ?? true
      if (!accepted && reason !== 'reset' && reason !== 'unavailable') return false
      if (handle.props.item === undefined) uncontrolledItem = id
    }
    pendingFocus = { id, target }
    void handle.update()
    return true
  }

  function position(): { items: ItemInfo[]; index: number } {
    let all = flow()
    return { items: all, index: all.findIndex((item) => item.id === activeId()) }
  }

  function goPrevious() {
    if (pending) return
    let { items: all, index } = position()
    let previous = index > 0 ? all[index - 1] : undefined
    if (previous) setItem(previous.id, 'previous')
  }

  async function goNext() {
    if (pending || !form) return
    let { items: all, index } = position()
    let active = all[index]
    let next = all[index + 1]
    if (!active || !next) return
    if (!(await passes(active, 'next'))) return
    // The question may have changed while a check ran.
    if (activeId() !== active.id) return
    setItem(next.id, 'next')
  }

  // Checks the current question before moving on, and opens its error when it fails.
  async function passes(item: ItemInfo, kind: Pending['kind']) {
    if (!isValid(item)) {
      markInvalid(item.id)
      pendingFocus = { id: item.id, target: 'invalid' }
      void handle.update()
      return false
    }
    if (!nativelyValid(item.id, true)) return false
    if (!handle.props.validate || statusOf(item.id) !== 'answered') return true

    let controller = new AbortController()
    let checking: Pending = { kind, item: item.id, controller, checking: true, checked: currentAnswers() }
    pending = checking
    void handle.update()
    let message = await check(item, controller.signal)
    if (controller.signal.aborted || dropStale(checking)) return false
    pending = null
    if (message) {
      markInvalid(item.id, message)
      pendingFocus = { id: item.id, target: 'invalid' }
      void handle.update()
      return false
    }
    return true
  }

  // Answers that changed while their checks ran make the checks mean
  // nothing: abort them, and drop the Next or the submit that waits for them.
  function dropStale(checking: Pending) {
    if (pending !== checking || !checking.checking) return false
    let ids = checking.kind === 'next' && checking.item !== null ? [checking.item] : undefined
    if (sameAnswers(checking.checked, currentAnswers(), ids)) return false
    checking.controller.abort()
    pending = null
    void handle.update()
    return true
  }

  function skip() {
    if (pending || !form) return
    let { items: all, index } = position()
    let active = all[index]
    if (!active || active.required) return
    let node = itemNode(active.id)
    skipped.add(active.id)
    // A skip clears the choices. The box keeps what was typed, for later, but sends nothing.
    for (let control of node ? choiceControls(node) : []) control.checked = false
    attempted.delete(active.id)
    answersChanged(active.id)
    let next = all[index + 1]
    if (next) {
      setItem(next.id, 'skip')
      return
    }
    // The last question: submit, once the skip rendered.
    let target = form
    void handle.update().then(() => target.requestSubmit())
  }

  // A person changed a control: a skip ends, and text typed into a single
  // question's box replaces its choice.
  function edited(event: Event) {
    if (!running || !(event.target instanceof Element)) return
    let id = itemOf(event.target)
    if (id === null) return
    let node = itemNode(id)
    let target = event.target
    if (
      node &&
      event.type === 'input' &&
      target instanceof HTMLInputElement &&
      !isChoice(target) &&
      target.value.trim() !== '' &&
      !info(id)?.multiple
    ) {
      for (let control of choiceControls(node)) control.checked = false
    }
    // A checkbox fires both, and a text box changes as it's typed: one event is enough.
    if (event.type !== (isChoice(target) ? 'change' : 'input')) return
    skipped.delete(id)
    answersChanged(id)
  }

  function snapshotAnswers() {
    let answers: Record<string, string | string[] | null> = {}
    for (let item of flow()) {
      let value = answer(item.id)
      answers[item.id] = value === null ? null : item.multiple ? filledValues(value) : (filledValues(value)[0] ?? '')
    }
    return answers
  }

  // What the form sends for each question: its answer alone, so a skip
  // sends nothing and a box beside a picked choice keeps its text.
  function formData(event: Event) {
    if (!running) return
    let data = (event as FormDataEvent).formData
    let answers = snapshotAnswers()
    for (let [id, value] of Object.entries(answers)) {
      data.delete(id)
      if (value === null) continue
      for (let entry of Array.isArray(value) ? value : value === '' ? [] : [value]) data.append(id, entry)
    }
  }

  async function submit(event: SubmitEvent) {
    let target = event.currentTarget as HTMLFormElement
    if (!running) return
    if (resubmitting) {
      resubmitting = false
      return
    }
    if (pending) {
      event.preventDefault()
      return
    }

    let all = flow()
    let invalid = all.find((item) => !isValid(item))
    if (invalid) {
      event.preventDefault()
      markInvalid(invalid.id)
      goTo(invalid.id)
      return
    }
    let natively = all.find((item) => !nativelyValid(item.id, false))
    if (natively) {
      event.preventDefault()
      goTo(natively.id)
      let id = natively.id
      void handle.update().then(() => nativelyValid(id, true))
      return
    }

    let submitter = event.submitter
    let controller = new AbortController()
    let submitting: Pending = { kind: 'submit', item: null, controller, checking: true, checked: currentAnswers() }

    if (handle.props.validate) {
      event.preventDefault()
      pending = submitting
      formError = null
      void handle.update()
      let found = await Promise.all(all.map((item) => check(item, controller.signal)))
      if (controller.signal.aborted || dropStale(submitting)) return
      let failed = found.findIndex(Boolean)
      let failedItem = all[failed]
      if (failedItem) {
        pending = null
        markInvalid(failedItem.id, found[failed])
        goTo(failedItem.id)
        return
      }
    }

    // From here the answers that passed are sent, also if the person edits them meanwhile.
    submitting.checking = false
    let work: PromiseLike<unknown>[] = []
    let data = submitter ? new FormData(target, submitter) : new FormData(target)
    let announced = new QuestionnaireSubmitEvent(snapshotAnswers(), data, submitter, controller.signal, (promise) => {
      work.push(promise)
    })
    let proceed = target.dispatchEvent(announced) && work.length === 0

    if (proceed) {
      pending = null
      if (!event.defaultPrevented) return
      void handle.update()
      resubmitting = true
      target.requestSubmit(
        submitter instanceof HTMLButtonElement || submitter instanceof HTMLInputElement ? submitter : null,
      )
      return
    }

    event.preventDefault()
    if (work.length === 0) {
      pending = null
      void handle.update()
      return
    }
    pending = submitting
    formError = null
    void handle.update()
    try {
      await Promise.all(work)
      if (controller.signal.aborted) return
      pending = null
      void handle.update()
    } catch (error) {
      if (controller.signal.aborted) return
      pending = null
      let item = error instanceof QuestionnaireSubmitError ? error.item : undefined
      if (item !== undefined && all.some((other) => other.id === item)) {
        markInvalid(item, errorMessage(error, defaultMessages.rejected))
        goTo(item)
        return
      }
      showFormError(errorMessage(error, defaultMessages.rejected), submitter)
    }
  }

  // Shows a refused submit where the questionnaire's own error is, or in
  // the current question's when there's none, and keeps focus on the form.
  function showFormError(message: string, submitter: HTMLElement | null) {
    let hasOwnError = ownEntries(links).some((part) => part.item.kind === 'error' && ownerOf(part.node, items) === null)
    let current = activeId()
    if (!hasOwnError && current) {
      markInvalid(current, message)
    } else {
      formError = message
      formErrorAttempt += 1
    }
    void handle.update().then(() => {
      if (!form || form.contains(document.activeElement)) return
      let fallback = actionButton('submit')
      ;(submitter && submitter.isConnected ? submitter : fallback)?.focus()
    })
  }

  function goTo(id: string) {
    if (id === activeId()) {
      pendingFocus = { id, target: 'invalid' }
      void handle.update()
    } else if (!setItem(id, 'invalid', 'invalid')) {
      void handle.update()
    }
  }

  function reset(event: Event) {
    if (event.defaultPrevented || !running) return
    pending?.controller.abort()
    pending = null
    skipped.clear()
    attempted.clear()
    messages.clear()
    formError = null
    let ids = flow().map((item) => item.id)
    let start = handle.props.defaultItem
    let first = start !== undefined && ids.includes(start) ? start : (ids[0] ?? null)
    // Focus moves only with the question, so a Reset that stays keeps it.
    if (first !== null && first !== activeId()) setItem(first, 'reset')
    else void handle.update()
    // The browser resets the controls after this event: read the answers afterwards.
    let timer = setTimeout(() => {
      handle.signal.removeEventListener('abort', cancel)
      form?.dispatchEvent(new QuestionnaireAnswersChangeEvent(currentAnswers(), activeId() ?? ''))
      void handle.update()
    })
    let cancel = () => clearTimeout(timer)
    handle.signal.addEventListener('abort', cancel, { once: true })
  }

  function keydown(event: KeyboardEvent) {
    let target = event.target
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || !running || !form) return
    if (!(target instanceof Element)) return
    let current = activeId()
    let node = current === null ? undefined : itemNode(current)
    let active = current === null ? undefined : info(current)
    if (!node || !active) return

    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey) {
      event.preventDefault()
      if (!event.repeat) confirm()
      return
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return

    let answers = controlsIn(node).filter((control) => !control.disabled)

    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (moveAnswerFocus(answers, node, target, event.key === 'ArrowDown' ? 1 : -1)) event.preventDefault()
      return
    }

    if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && !isTextEntry(target) && !isRadio(target)) {
      event.preventDefault()
      if (event.repeat) return
      let backward = isRightToLeft(form) ? 'ArrowRight' : 'ArrowLeft'
      if (event.key === backward) goPrevious()
      else if (statusOf(active.id) !== 'unanswered' && !actionButton('next')?.disabled) void goNext()
      return
    }

    if (event.key === 'Enter') {
      if (!(target instanceof HTMLInputElement) || !answers.includes(target)) return
      event.preventDefault()
      let filled = isChoice(target) ? target.checked : target.value.trim() !== ''
      if (!event.repeat && filled && target.hasAttribute('name')) confirm()
      return
    }

    let mode = handle.props.shortcuts
    if (!mode || isTextEntry(target)) return
    let shortcut = shortcutOfKey(event.key, mode)
    let label = shortcut
      ? ownEntries(choices).find((entry) => node.contains(entry.node) && shortcutOf(entry.node) === shortcut)?.node
      : undefined
    let choice = label instanceof HTMLLabelElement ? label.control : null
    if (!(choice instanceof HTMLInputElement) || choice.disabled) return
    event.preventDefault()
    if (event.repeat) return
    choice.focus()
    choice.click()
  }

  // The action that shows: outside the questions, or in the current one, as in a card per question.
  function actionButton(kind: 'next' | 'submit') {
    let current = activeId()
    let found = ownEntries(actions).find(({ node, item }) => {
      if (item !== kind || node.hasAttribute('hidden')) return false
      let owner = ownerOf(node, items)
      return !owner || items.get(owner)?.id === current
    })
    return found?.node as HTMLButtonElement | undefined
  }

  function moveAnswerFocus(answers: HTMLInputElement[], node: Element, target: Element, step: 1 | -1) {
    let index = answers.indexOf(target as HTMLInputElement)
    if (answers.length === 0) return false
    if (isTextEntry(target) && !isEmptyTextBox(target)) return false
    if (index < 0 && target !== node) return false
    let next =
      index < 0
        ? (answers.find((control) => isChoice(control) && control.checked) ??
          (step === 1 ? answers[0] : answers[answers.length - 1]))
        : answers[(index + step + answers.length) % answers.length]
    if (!next || next === target) return false
    // The browser moves between radios of one group, and selects them, itself.
    if (index >= 0 && isRadio(target) && isRadio(next)) return false
    next.focus()
    if (isRadio(next)) next.click()
    return true
  }

  // Ctrl or Cmd and Enter, or Enter on an answer: the next question, or a
  // submit on the last. A Next or Submit you disabled keeps the keys from it too.
  function confirm() {
    let { items: all, index } = position()
    if (!form || index < 0) return
    let last = index === all.length - 1
    let button = actionButton(last ? 'submit' : 'next')
    if (button?.disabled) return
    if (!last) void goNext()
    else form.requestSubmit(button ?? null)
  }

  function itemOf(node: Element): string | null {
    let owner = ownerOf(node, items)
    return owner ? (items.get(owner)?.id ?? null) : null
  }

  // The key of a choice: its place among the enabled choices of its question.
  function shortcutOf(label: Element): string | null {
    return label instanceof HTMLLabelElement && label.control instanceof HTMLInputElement
      ? choiceKey(label.control)
      : null
  }

  function choiceKey(control: HTMLInputElement): string | null {
    let mode = handle.props.shortcuts ?? null
    let owner = ownerOf(control, items)
    if (!mode || !running || !isChoice(control) || control.disabled || !owner) return null
    let enabled = choiceControls(owner).filter((other) => !other.disabled)
    return shortcutKeys(mode)[enabled.indexOf(control)] ?? null
  }

  // After each commit in the browser: learn what rendered, settle the
  // current question, mark the invalid answers, announce the statuses, and
  // move focus.
  function afterCommit() {
    if (!form) return
    let next = readLayout()

    if (!running) {
      running = true
      rtl = isRightToLeft(form)
      layout = next
      lastActive = resolveActive() ?? pass.claimed
      adopt(form)
      void handle.update()
      return
    }
    if (pending && dropStale(pending)) return
    if (!sameJson(next, layout) || isRightToLeft(form) !== rtl) {
      layout = next
      rtl = isRightToLeft(form)
      void handle.update()
      return
    }

    let ids = flow().map((item) => item.id)
    let requested = requestedItem()
    let resolved = resolveActive()
    previousFlow = ids
    // The current question left the flow: go on with the one in its place.
    // A caller that keeps the question hears it once, and decides.
    if (resolved !== null && resolved !== requested && corrected !== requested) {
      corrected = requested
      let focusWasHere = form.contains(document.activeElement) || document.activeElement === document.body
      if (handle.props.item === undefined) uncontrolledItem = resolved
      if (requested !== null) {
        form.dispatchEvent(new QuestionnaireItemChangeEvent(resolved, 'unavailable'))
        if (settled && focusWasHere) pendingFocus = { id: resolved, target: 'item' }
      }
      void handle.update()
      return
    }

    markControls()
    markShortcuts()
    announceStatuses()
    applyFocus(form)
    settled = true
  }

  // Answers a person gave before the script ran are in the controls
  // already: tell your listeners once, if any control changed.
  function adopt(target: HTMLFormElement) {
    let changed = ownEntries(items).find(({ node }) =>
      controlsIn(node).some((control) =>
        isChoice(control) ? control.checked !== control.defaultChecked : control.value !== control.defaultValue,
      ),
    )
    if (changed) target.dispatchEvent(new QuestionnaireAnswersChangeEvent(currentAnswers(), changed.item.id))
  }

  // An invalid question's controls say so too, unless your markup does.
  function markControls() {
    for (let { node, item } of ownEntries(items)) {
      let invalid = invalidOf(item.id)
      for (let control of controlsIn(node)) {
        if (invalid && !control.hasAttribute('aria-invalid')) {
          control.setAttribute('aria-invalid', 'true')
          marked.add(control)
        } else if (!invalid && marked.has(control)) {
          control.removeAttribute('aria-invalid')
          marked.delete(control)
        }
      }
    }
  }

  // Each answer names its own keys, as its question does: its choice's key,
  // and Enter once it's the answer, which a skipped question has none of.
  // Your own aria-keyshortcuts stays first.
  function markShortcuts() {
    for (let [control] of ownKeys) if (!control.isConnected) ownKeys.delete(control)
    for (let { node, item } of ownEntries(items)) {
      let controls = controlsIn(node).filter((control) => !control.disabled)
      let picked = controls.some((control) => isChoice(control) && control.checked)
      let text = controls.find((control) => !isChoice(control) && control.value.trim() !== '')
      let answered = statusOf(item.id) === 'answered'
      for (let control of controlsIn(node)) {
        let answer =
          answered &&
          !control.disabled &&
          (isChoice(control) ? control.checked : control === text && (item.multiple || !picked))
        let keys = [isChoice(control) ? choiceKey(control) : null, answer ? 'Enter' : null]
        if (!ownKeys.has(control)) ownKeys.set(control, control.getAttribute('aria-keyshortcuts'))
        let value = [ownKeys.get(control), ...keys].filter(Boolean).join(' ')
        if (value === '') control.removeAttribute('aria-keyshortcuts')
        else if (control.getAttribute('aria-keyshortcuts') !== value) control.setAttribute('aria-keyshortcuts', value)
      }
    }
  }

  // The form lets go: each answer gets back its own keys.
  function unmarkShortcuts() {
    for (let [control, own] of ownKeys) {
      if (own === null) control.removeAttribute('aria-keyshortcuts')
      else control.setAttribute('aria-keyshortcuts', own)
    }
    ownKeys.clear()
  }

  function announceStatuses() {
    for (let { node, item } of ownEntries(items)) {
      let status = statusOf(item.id)
      let before = statuses.get(item.id)
      statuses.set(item.id, status)
      if (before !== undefined && before !== status)
        node.dispatchEvent(new QuestionnaireStatusChangeEvent(item.id, status))
    }
  }

  function applyFocus(target: HTMLFormElement) {
    let current = activeId()
    let moved = current !== lastActive
    lastActive = current
    let focus = pendingFocus?.id === current ? pendingFocus : null
    // A caller that keeps the current question moved it: focus follows.
    if (!focus && moved && current !== null && handle.props.item !== undefined) focus = { id: current, target: 'item' }
    // A request for a question the caller didn't choose is stale once another one shows.
    if (moved || focus) pendingFocus = null
    if (!focus) return
    let node = itemNode(focus.id)
    if (!(node instanceof HTMLElement) || !target.contains(node)) return
    if (focus.target === 'item') {
      node.focus()
      return
    }
    let answers = controlsIn(node).filter((control) => !control.disabled)
    let selected = answers.find((control) =>
      isChoice(control) ? control.checked : control.hasAttribute('name') && control.value.trim() !== '',
    )
    ;(selected ?? answers[0] ?? node).focus()
  }

  let model: QuestionnaireModel = {
    get id() {
      return handle.id
    },
    get running() {
      return running
    },
    get rtl() {
      return rtl
    },
    get shortcuts() {
      return handle.props.shortcuts ?? null
    },
    get pending() {
      return pending?.kind ?? null
    },
    get formError() {
      return formError
    },
    get formErrorAttempt() {
      return formErrorAttempt
    },
    items,
    choices,
    links,
    actions,
    get scope() {
      return scope
    },
    enter(next) {
      scope = next
    },
    scanOf: (id) => scans.get(id),
    uniqueId: (kind) => `${handle.id}-${kind}-${++parts}`,
    refresh() {
      if (!handle.signal.aborted) void handle.update()
    },
    attachForm(node, signal) {
      form = node
      let listeners = [
        ['keydown', keydown],
        ['submit', (event: Event) => void submit(event as SubmitEvent)],
        ['reset', reset],
        ['formdata', formData],
        ['input', edited],
        ['change', edited],
      ] as const
      for (let [type, listener] of listeners) node.addEventListener(type, listener as EventListener)
      signal.addEventListener('abort', () => {
        for (let [type, listener] of listeners) node.removeEventListener(type, listener as EventListener)
        unmarkShortcuts()
        if (form === node) form = undefined
      })
      // A form that mounts after the Context's own commit, such as one a later render adds.
      queueMicrotask(() => {
        if (form === node && !running && !signal.aborted) afterCommit()
      })
    },
    // Each question tells the Context about itself as it renders, so parts after it know it, also on the server.
    register(item) {
      let entry = passItem(item.id)
      if (entry) Object.assign(entry, item)
      else pass.items.push({ ...item })
    },
    definition,
    layoutItem,
    isActive(id, disabled) {
      if (renderedActive === null || (pass.handoff && pass.claimed === null)) {
        if (disabled) return false
        pass.claimed ??= id
        return pass.claimed === id
      }
      if (id !== renderedActive || pass.claimed !== null) return id === pass.claimed
      if (!disabled) return true
      pass.handoff = true
      return false
    },
    progress() {
      let { items: all, index } = position()
      let total = all.length
      return { current: index + 1, total, first: total > 0 && index === 0, last: total > 0 && index === total - 1 }
    },
    activeItem() {
      let id = activeId()
      return id === null ? null : (info(id) ?? null)
    },
    status: statusOf,
    invalid: invalidOf,
    required: (id) => info(id)?.required ?? false,
    serverStatus(id, status) {
      if (!running && !statuses.has(id)) statuses.set(id, status)
      return statusOf(id)
    },
    message: (id) => messages.get(id) ?? null,
    attempted: (id) => attempted.has(id),
    attempt: (id) => attempts.get(id) ?? 0,
    itemOf,
    shortcutOf,
    goPrevious,
    goNext: () => void goNext(),
    skip,
  }

  handle.context.set(model)

  return () => {
    let { items: defined, defaultItem, children } = handle.props

    if (!initialized) {
      initialized = true
      let enabled = defined?.filter((item) => !item.disabled).map((item) => item.id)
      uncontrolledItem =
        enabled && defaultItem !== undefined && !enabled.includes(defaultItem)
          ? (enabled[0] ?? null)
          : (defaultItem ?? enabled?.[0] ?? null)
    }

    pass = { items: [], claimed: null, handoff: false }
    scope = null
    scans = new Map()
    scanChildren(children, null, scans)
    renderedActive = resolveActive()
    handle.queueTask(afterCommit)

    return children
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const scripted = '@media (scripting: enabled)'
const unscripted = '@media (scripting: none)'

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsAndProps<Options, HostProps>(args: readonly unknown[]): [Options, HostProps] {
  return (args.length > 1 ? [args[0] ?? {}, args[1]] : [{}, args[0]]) as [Options, HostProps]
}

function splitIds(value: unknown): string[] {
  return typeof value === 'string' ? value.split(/\s+/).filter(Boolean) : []
}

const formRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  minWidth: 0,
})

export interface QuestionnaireFormOptions {
  /**
   * Adds the browser's own checks of each answer, such as an email input's
   * format, once the script runs, and reports them where the answer is.
   * Without it, the questionnaire checks only that each question has an
   * answer or was skipped. Your form's own noValidate still decides what
   * the browser checks without a script.
   */
  nativeValidation?: boolean
}

const formRole = createMixin<HTMLFormElement, [options?: QuestionnaireFormOptions]>((handle) => (...args) => {
  let [{ nativeValidation = false }, props] = optionsAndProps<QuestionnaireFormOptions, Props<'form'>>(args)
  let model = getModel(handle, 'questionnaire.form()')
  let { current, total, first, last } = model.progress()
  let running = model.running
  let pending = model.pending

  return (
    <handle.element
      data-running={running ? '' : undefined}
      data-pending={pending ?? undefined}
      data-current={total > 0 && current > 0 ? String(current) : undefined}
      data-total={total > 0 ? String(total) : undefined}
      data-first={first ? '' : undefined}
      data-last={last ? '' : undefined}
      data-shortcuts={model.shortcuts ?? undefined}
      data-native-validation={nativeValidation ? '' : undefined}
      aria-busy={pending ? 'true' : props['aria-busy']}
      // Once it runs, the questionnaire validates, so a hidden question never blocks a submit.
      noValidate={running || props.noValidate === true}
      mix={[attrs({ 'data-slot': 'questionnaire' }), ref((node, signal) => model.attachForm(node, signal))]}
    />
  )
})

/**
 * Makes your native `<form>` the questionnaire: one question shows at a
 * time once the script runs, and Enter, Ctrl or Cmd and Enter, the arrows
 * and the answer keys move through it. It checks each question before it
 * moves on or submits, fires QuestionnaireSubmitEvent once every answer
 * passed, and sends each question's answer alone, without a skipped one.
 * Without a script, every question shows and the browser validates and
 * posts the form, also to its action.
 */
function form(options?: QuestionnaireFormOptions): MixInput<HTMLFormElement> {
  return [formRule, formRole(options)]
}

const itemRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  minWidth: 0,
  margin: 0,
  padding: 0,
  border: 0,
  // Until the script runs, the other questions hide by style. Without a
  // script they all show, and the browser submits them together. Like
  // theme.css's [hidden], these win over any display, also your own.
  [scripted]: { '&[data-inactive]': { display: 'none !important' } },
  '&[data-disabled]': { display: 'none !important' },
  // As easy to tap on a narrow screen as the actions. The element name makes it win over Input's own height.
  '@media (max-width: 40rem)': { '& input:where([data-slot="input"])': { minHeight: space(11) } },
})

export interface QuestionnaireItemOptions {
  /** The question's id: unique in the questionnaire, and the `name` of its answers' inputs. */
  id: string
  /** Asks for an answer: Skip doesn't apply. Without it, from items. */
  required?: boolean
  /** Takes several answers, from your checkboxes. Without it, from items. */
  multiple?: boolean
  /** Leaves the question out of the flow, the progress and the submit. Without it, from items. */
  disabled?: boolean
  /** Marks the question invalid, such as after your server's check. Say why in a questionnaire.Error. */
  invalid?: boolean
}

// What the server reads among a question's children: its descriptions and
// errors written inline, with their own ids, and whether a control starts
// with an answer.
interface ChildScan {
  descriptions: (string | undefined)[]
  errors: (string | undefined)[]
  answered: boolean
}

function mixes(mix: unknown, type: unknown): boolean {
  if (Array.isArray(mix)) return mix.some((entry) => mixes(entry, type))
  return typeof mix === 'object' && mix !== null && (mix as { type?: unknown }).type === type
}

/** The id a host element's question mixin names, read from its mix list. */
function questionIdOf(mix: unknown): string | undefined {
  if (Array.isArray(mix)) {
    for (let entry of mix) {
      let id = questionIdOf(entry)
      if (id !== undefined) return id
    }
    return undefined
  }
  if (typeof mix !== 'object' || mix === null) return undefined
  let descriptor = mix as { type?: unknown; args?: unknown[] }
  if (descriptor.type !== itemType) return undefined
  let options = descriptor.args?.[0] as { id?: unknown } | undefined
  return typeof options?.id === 'string' ? options.id : undefined
}

// Reads the Context's children for each question's descriptions, errors
// and default answers. A mixin gets no children in the browser, so the
// Context reads them, on the server and in the browser alike, and both
// render the same ids. Parts a component of yours renders stay unknown here,
// and the questionnaire finds them in the document once it runs.
function scanChildren(node: unknown, found: ChildScan | null, scans: Map<string, ChildScan>) {
  if (Array.isArray(node)) {
    for (let child of node) scanChildren(child, found, scans)
    return
  }
  if (node === null || typeof node !== 'object' || !('type' in node) || !('props' in node)) return
  let element = node as { type: unknown; props: Record<string, unknown> | null }
  let props = element.props ?? {}
  if (element.type === QuestionnaireError) {
    found?.errors.push(typeof props.id === 'string' ? props.id : undefined)
    return
  }
  if (typeof element.type === 'string') {
    let id = questionIdOf(props.mix)
    if (id !== undefined) {
      // A question keeps its own parts, also one inside another.
      let own: ChildScan = { descriptions: [], errors: [], answered: false }
      if (!scans.has(id)) scans.set(id, own)
      scanChildren(props.children, own, scans)
      return
    }
    if (found && mixes(props.mix, descriptionType)) {
      found.descriptions.push(typeof props.id === 'string' ? props.id : undefined)
    }
    if (found && element.type === 'input') {
      let type = typeof props.type === 'string' ? props.type : 'text'
      if (type === 'radio' || type === 'checkbox') found.answered ||= Boolean(props.checked ?? props.defaultChecked)
      else found.answered ||= String(props.value ?? props.defaultValue ?? '').trim() !== ''
    }
  } else if (element.type !== Fragment && typeof element.type !== 'function') {
    return
  }
  scanChildren(props.children, found, scans)
}

function linkId(base: string, kind: string, index: number) {
  return index === 0 ? `${base}-${kind}` : `${base}-${kind}-${index + 1}`
}

const itemRole = createMixin<HTMLElement, [options: QuestionnaireItemOptions]>((handle) => (options, props) => {
  let model = getModel(handle, 'questionnaire.item()')
  let { id, required: ownRequired, multiple: ownMultiple, disabled: ownDisabled, invalid: external = false } = options
  let defined = model.definition(id)
  let required = ownRequired ?? defined?.required ?? false
  let multiple = ownMultiple ?? defined?.multiple ?? false
  let disabled = ownDisabled ?? defined?.disabled ?? false
  let part = { id, required, disabled, multiple, external }
  model.register(part)

  let scan = model.scanOf(id) ?? { descriptions: [], errors: [], answered: false }
  // A question's id may hold any character, also a space, so its parts' ids spell each other one out.
  let base = `${model.id}-question-${[...id].map((c) => (/[A-Za-z0-9-]/.test(c) ? c : `_${c.codePointAt(0)!.toString(16)}_`)).join('')}`
  model.enter({ id, base, descriptions: scan.descriptions, errors: scan.errors, description: 0, error: 0 })

  let active = model.isActive(id, disabled)
  let status = model.serverStatus(id, scan.answered ? 'answered' : 'unanswered')
  let invalid = model.invalid(id)
  let { first, last } = model.progress()
  let found = model.layoutItem(id)
  let descriptionIds =
    found?.descriptionIds ?? scan.descriptions.map((own, index) => own ?? linkId(base, 'description', index))
  let errorIds = found?.errorIds ?? scan.errors.map((own, index) => own ?? linkId(base, 'error', index))

  let running = model.running
  let describedBy =
    [...descriptionIds, ...(invalid ? errorIds : []), ...splitIds(props['aria-describedby'])].join(' ') || undefined
  let enabledChoices = found?.choices.filter((choice) => !choice.disabled).length ?? 0
  let keys = running && active ? shortcutKeys(model.shortcuts).slice(0, enabledChoices) : []
  let keyShortcuts =
    [
      props['aria-keyshortcuts'],
      ...keys,
      running && active ? 'Meta+Enter Control+Enter' : undefined,
      running && active ? 'ArrowUp ArrowDown' : undefined,
      running && active && !first ? (model.rtl ? 'ArrowRight' : 'ArrowLeft') : undefined,
      running && active && !last && status !== 'unanswered' ? (model.rtl ? 'ArrowLeft' : 'ArrowRight') : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined
  let ownTabIndex = props.tabIndex !== undefined || (props as { tabindex?: unknown }).tabindex !== undefined

  return createElement(handle.element, {
    'data-name': id,
    'data-active': active ? '' : undefined,
    'data-inactive': active ? undefined : '',
    'data-status': status,
    'data-required': required ? '' : undefined,
    'data-multiple': multiple ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-invalid': invalid ? '' : undefined,
    'data-external-invalid': external && !disabled ? '' : undefined,
    ...(ownTabIndex ? null : { tabIndex: -1 }),
    'aria-describedby': describedBy,
    'aria-invalid': invalid ? 'true' : undefined,
    'aria-keyshortcuts': keyShortcuts,
    disabled,
    hidden: running && !active ? true : undefined,
    inert: running && !active ? true : undefined,
    mix: [attrs({ 'data-slot': 'questionnaire-item' }), registerPart(model.items, part)],
  })
})

const itemType = itemRole({ id: '' }).type

/**
 * Makes your `<fieldset>` one question, named by its legend. Name its
 * radios, checkboxes and text input with the question's `id`: radios for one
 * answer, checkboxes for several. Only the current question shows once the
 * script runs; the others are hidden and inert. Its descriptions, and its
 * errors while it's invalid, describe it.
 */
function item(options: QuestionnaireItemOptions): MixInput<HTMLElement> {
  return [itemRule, itemRole(options)]
}

const titleRule = css({
  margin: 0,
  padding: 0,
  fontSize: 'var(--text-base)',
  lineHeight: 1.375,
  fontWeight: 500,
  textWrap: 'pretty',
  overflowWrap: 'anywhere',
  // A legend sits outside the fieldset's gaps, so it keeps its own space.
  marginBlockEnd: space(4),
  '&:has(~ [data-slot="questionnaire-description"])': { marginBlockEnd: 0 },
})

/**
 * Gives your `<legend>` the question's look. Make it the fieldset's first
 * child, so it names the question. To put the question in a card's header
 * instead, use your own heading with an id, and name it in the fieldset's
 * aria-labelledby.
 */
function title(): MixInput<HTMLElement> {
  return [titleRule, attrs({ 'data-slot': 'questionnaire-title' })]
}

const descriptionRule = css({
  ...smallText,
  margin: 0,
  color: 'var(--muted-foreground)',
  textWrap: 'pretty',
  overflowWrap: 'anywhere',
})

// A description or an error takes its question and id once, in render
// order, and keeps them; in the browser, its place in the document decides.
interface LinkSlot {
  item: string | null
  id: string
}

function takeLink(model: QuestionnaireModel, kind: LinkPart['kind'], own: string | undefined, fallback: string) {
  let scope = model.scope
  if (!scope) return { item: null, id: own ?? fallback }
  let list = kind === 'description' ? scope.descriptions : scope.errors
  let index = kind === 'description' ? scope.description : scope.error
  if (index >= list.length) return { item: null, id: own ?? fallback }
  if (kind === 'description') scope.description += 1
  else scope.error += 1
  return { item: scope.id, id: own ?? list[index] ?? linkId(scope.base, kind, index) }
}

const descriptionRole = createMixin<HTMLElement>((handle) => {
  let slot: LinkSlot | undefined
  return (props) => {
    let model = getModel(handle, 'questionnaire.description()')
    let own = typeof props.id === 'string' ? props.id : undefined
    slot ??= takeLink(model, 'description', own, model.uniqueId('description'))
    let id = own ?? slot.id
    return createElement(handle.element, {
      id,
      mix: registerPart(model.links, { kind: 'description', id }),
    })
  }
})

const descriptionType = descriptionRole().type

/** Makes your element help for the question. Its question names it in its aria-describedby. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, attrs({ 'data-slot': 'questionnaire-description' }), descriptionRole()]
}

const choicesRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(2),
  minWidth: 0,
})

/** Lays out the answers of a question in one column: its choices, and a freeform input after them. */
function choices(): MixInput<HTMLElement> {
  return [choicesRule, attrs({ 'data-slot': 'questionnaire-choices' })]
}

const enabledChoice = ':not(:has(input:disabled))'
const keyed = ':where([data-slot="questionnaire"][data-shortcuts]) &'
const darkChoiceFill = 'color-mix(in oklab, var(--input) 20%, transparent)'
// In dark, a choice keeps its own fill under the mouse.
const hoveredFill = (darkFill: string) => `light-dark(color-mix(in oklab, var(--muted) 50%, transparent), ${darkFill})`

const choiceRule = css(
  mergeStyles(
    {
      ...smallText,
      position: 'relative',
      display: 'flex',
      alignItems: 'flex-start',
      gap: space(2.5),
      minWidth: 0,
      minHeight: space(11),
      paddingBlock: space(2.5),
      paddingInline: space(3),
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: `light-dark(transparent, ${darkChoiceFill})`,
      lineHeight: 1.375,
      textAlign: 'start',
      overflowWrap: 'anywhere',
      cursor: 'pointer',
      userSelect: 'none',
      // Lines the control up with the first line of the text.
      '& > input': { flexShrink: 0, marginBlockStart: 'calc((1.375em - 1rem) / 2)' },
      // The browser sets an arrow on its own radio and checkbox. A cursor you give the control still wins.
      ':where(& > input:enabled)': { cursor: 'inherit' },
      '@media (hover: hover)': {
        [`&:hover${enabledChoice}`]: { backgroundColor: hoveredFill(darkChoiceFill) },
        [`&:hover${enabledChoice}:has(input:checked)`]: { backgroundColor: hoveredFill('var(--muted)') },
      },
      // The checked input, so a choice made before the script runs shows too.
      '&:has(input:checked)': {
        borderColor: 'color-mix(in oklab, var(--primary) 40%, transparent)',
        backgroundColor: 'var(--muted)',
      },
      ':where([data-slot="questionnaire-item"][data-invalid]) &': { borderColor: 'var(--destructive)' },
      '&:has(input:focus-visible)': { borderColor: 'var(--ring)' },
      '&:has(input:disabled)': { cursor: 'not-allowed', opacity: 0.5 },
      // The choice's key, from the questionnaire's shortcuts. It does nothing until the script runs, and nothing without one.
      [`${keyed}::after`]: {
        content: '""',
        display: 'inline-flex',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        width: space(5),
        height: space(5),
        marginInlineStart: 'auto',
        translate: `0 ${space(0.45)}`,
        border: '1px solid var(--input)',
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--background)',
        color: 'var(--muted-foreground)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.625rem',
        fontWeight: 500,
        lineHeight: 1,
        visibility: 'hidden',
      },
      '@supports (content: "a" / "")': {
        [`${keyed}[data-shortcut]::after`]: { content: 'attr(data-shortcut) / ""', visibility: 'visible' },
      },
      [`${keyed}:has([data-slot="questionnaire-choice-description"])::after`]: { translate: `0 ${space(0.5)}` },
      [`${keyed}:has(input:disabled)::after`]: { visibility: 'hidden' },
      [unscripted]: { '&::after': { display: 'none' } },
      '@media (forced-colors: active)': {
        borderColor: 'CanvasText',
        '&:has(input:checked)': { borderColor: 'Highlight', borderWidth: '2px' },
      },
    },
    focusRing('&:has(input:focus-visible)'),
    transition('background-color', 'border-color'),
  ),
)

const choiceRole = createMixin<HTMLLabelElement>((handle) => {
  let node: HTMLLabelElement | undefined
  handle.addEventListener('insert', (event) => {
    node = event.node
  })
  handle.addEventListener('remove', () => {
    node = undefined
  })

  return () => {
    let model = getModel(handle, 'questionnaire.choice()')
    let shortcut = node ? model.shortcutOf(node) : null
    return createElement(handle.element, {
      'data-shortcut': shortcut ?? undefined,
      mix: [attrs({ 'data-slot': 'questionnaire-choice' }), registerPart(model.choices, null)],
    })
  }
})

/**
 * Makes your `<label>` around a native radio or checkbox one fixed answer:
 * a row you pick by a click anywhere on it, with the control first, your
 * text after it, and its key at the end while the questionnaire has
 * shortcuts. Style the control with `radio()` or `checkbox()`.
 */
function choice(): MixInput<HTMLLabelElement> {
  return [choiceRule, choiceRole()]
}

const choiceDescriptionRule = css({
  display: 'block',
  marginBlockStart: space(0.5),
  color: 'var(--muted-foreground)',
})

/** Gives your element the look of more about a choice, below its text. */
function choiceDescription(): MixInput<HTMLElement> {
  return [choiceDescriptionRule, attrs({ 'data-slot': 'questionnaire-choice-description' })]
}

const progressRule = css({
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  minHeight: '1lh',
  width: 'fit-content',
  minWidth: '14ch',
  maxWidth: '100%',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  fontVariantNumeric: 'tabular-nums',
  overflowWrap: 'anywhere',
  // Without a script, every question shows at once.
  [unscripted]: { display: 'none' },
})

export interface QuestionnaireProgressProps extends Omit<Props<'div'>, 'children' | 'role'> {
  /** Replaces "Question 1 of 3". A function gets the position. */
  children?: RemixNode | ((state: QuestionnaireProgressState) => RemixNode)
}

/**
 * The position of the current question, as a named progress bar with its
 * text, which it computes, so it's a component of its own.
 */
function QuestionnaireProgress(handle: Handle<QuestionnaireProgressProps>) {
  return () => {
    let model = getModel(handle, 'questionnaire.Progress')
    let { children, mix, ...props } = handle.props
    let state = model.progress()
    let known = state.total > 0 && state.current > 0
    let label = known ? `Question ${state.current} of ${state.total}` : undefined

    return (
      <div
        role="progressbar"
        aria-label="Questionnaire progress"
        aria-live="polite"
        aria-valuemin={known ? 1 : undefined}
        aria-valuemax={known ? state.total : undefined}
        aria-valuenow={known ? state.current : undefined}
        aria-valuetext={label}
        data-slot="questionnaire-progress"
        data-current={known ? String(state.current) : undefined}
        data-total={known ? String(state.total) : undefined}
        data-first={state.first ? '' : undefined}
        data-last={state.last ? '' : undefined}
        {...props}
        mix={[progressRule, mix]}
      >
        {typeof children === 'function' ? children(state) : (children ?? label)}
      </div>
    )
  }
}

const errorRule = css({
  ...smallText,
  display: 'flex',
  alignItems: 'flex-start',
  gap: space(1.5),
  margin: 0,
  marginBlockStart: space(2),
  color: 'var(--destructive)',
  overflowWrap: 'anywhere',
})

const errorMessageRule = css({
  display: 'contents',
  '& > svg': { flexShrink: 0, width: '1rem', height: '1rem', marginBlockStart: '0.125rem' },
})

/**
 * Why a question can't go on yet, with role="alert" once it shows: an icon
 * and the message, which it computes, so it's a component of its own. It
 * stays hidden until its question fails a check or you mark it invalid.
 * Children replace the message. Outside a question, it shows a submit that
 * failed.
 */
function QuestionnaireError(handle: Handle<Omit<Props<'p'>, 'role'>>) {
  let slot: LinkSlot | undefined
  // The question the document puts it in, once it's there.
  let placed: string | null | undefined

  return () => {
    let model = getModel(handle, 'questionnaire.Error')
    let { id, children, mix, ...props } = handle.props
    let own = typeof id === 'string' ? id : undefined
    slot ??= takeLink(model, 'error', own, `${model.id}-error`)
    let item = placed === undefined ? slot.item : placed
    let errorId = own ?? (item === null ? `${model.id}-error` : item === slot.item ? slot.id : `${handle.id}-error`)
    let invalid = item === null ? model.formError !== null : model.invalid(item)
    let message =
      item === null
        ? model.formError
        : (model.message(item) ?? (model.required(item) ? defaultMessages.required : defaultMessages.optional))
    let attempt = item === null ? model.formErrorAttempt : model.attempt(item)

    return (
      <p
        data-slot="questionnaire-error"
        data-scope={item === null ? 'questionnaire' : 'item'}
        data-invalid={invalid ? '' : undefined}
        {...props}
        id={errorId}
        role={invalid ? 'alert' : undefined}
        hidden={!invalid}
        mix={[
          errorRule,
          mix,
          registerPart(model.links, { kind: 'error', id: errorId }),
          ref((node, signal) => {
            handle.queueTask(() => {
              if (signal.aborted) return
              let found = model.itemOf(node)
              if (found === (placed === undefined ? slot?.item : placed)) return
              placed = found
              // The questionnaire renders again after its first commit anyway, so this joins that render.
              model.refresh()
            })
          }),
        ]}
      >
        {invalid ? (
          // A new key each time, so a repeated message is announced again.
          <span key={attempt} data-slot="questionnaire-error-message" mix={errorMessageRule}>
            <CircleAlertIcon />
            <span>{children ?? message}</span>
          </span>
        ) : null}
      </p>
    )
  }
}

const actionsRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: space(2),
  width: '100%',
  minWidth: 0,
  minHeight: space(8),
  '@media (max-width: 40rem)': { minHeight: space(11) },
})

/** Lays out the navigation in your element: Previous at the start, then Skip, and Next or Submit at the end. */
function actions(): MixInput<HTMLElement> {
  return [actionsRule, attrs({ 'data-slot': 'questionnaire-actions' })]
}

const actionRule = css({
  // Easy to tap on a narrow screen, also where a Button's own rule comes later.
  '@media (max-width: 40rem)': { '&[data-kind]': { minHeight: space(11) } },
  '&:where([data-kind="previous"])': { marginInlineEnd: 'auto' },
  // Button's own display comes from another rule, so these must win over it.
  [scripted]: { '&[data-hidden]': { display: 'none !important' } },
  // Without a script, the browser submits every question at once.
  [unscripted]: { '&:not([data-kind="submit"])': { display: 'none !important' } },
})

function actionRole(kind: ActionKind) {
  return createMixin<HTMLButtonElement>((handle) => {
    let press = on<HTMLButtonElement, 'click'>('click', (event) => {
      let model = getModel(handle, `questionnaire.${kind}()`)
      if (event.defaultPrevented || !model.running) return
      if (model.pending) {
        event.preventDefault()
        return
      }
      if (kind === 'previous') model.goPrevious()
      else if (kind === 'next') model.goNext()
      else if (kind === 'skip') model.skip()
    })

    return (props) => {
      let model = getModel(handle, `questionnaire.${kind}()`)
      let disabled = Boolean(props.disabled)
      let { total, first, last } = model.progress()
      let active = model.activeItem()
      let status = active ? model.status(active.id) : null
      let visible =
        kind === 'previous'
          ? total > 1 && !first
          : kind === 'next'
            ? total > 1 && !last
            : kind === 'skip'
              ? active !== null && !active.required
              : total > 0 && last
      let running = model.running
      // Navigation needs the script. Submit works without it.
      let needsScript = kind !== 'submit' && !running
      let pending = model.pending
      let ownPending = (kind === 'next' && pending === 'next') || (kind === 'submit' && pending === 'submit')
      let shortcut = (kind === 'next' || kind === 'submit') && visible && !disabled && running ? 'Enter' : undefined

      return createElement(handle.element, {
        type: kind === 'submit' ? 'submit' : 'button',
        'data-kind': kind,
        'data-visible': visible ? '' : undefined,
        'data-hidden': visible ? undefined : '',
        'data-status': status ?? undefined,
        'data-pending': ownPending ? '' : undefined,
        'data-shortcut': shortcut,
        disabled: disabled || needsScript,
        'aria-disabled': pending && running ? 'true' : props['aria-disabled'],
        'aria-keyshortcuts': shortcut,
        hidden: running && !visible ? true : undefined,
        inert: running && !visible ? true : undefined,
        mix: [attrs({ 'data-slot': `questionnaire-${kind}` }), registerPart(model.actions, kind), press],
      })
    }
  })
}

const previousRole = actionRole('previous')
const skipRole = actionRole('skip')
const nextRole = actionRole('next')
const submitRole = actionRole('submit')

/** Makes your button go back one question, keeping every answer. It shows from the second question on. */
function previous(): MixInput<HTMLButtonElement> {
  return [actionRule, previousRole()]
}

/** Makes your button record an optional question as skipped and move on, or submit on the last. It shows only for optional questions. */
function skip(): MixInput<HTMLButtonElement> {
  return [actionRule, skipRole()]
}

/** Makes your button check the current question and move on. It shows until the last question. */
function next(): MixInput<HTMLButtonElement> {
  return [actionRule, nextRole()]
}

/** Makes your button the form's native submit button. It shows on the last question, and checks every question first. */
function submit(): MixInput<HTMLButtonElement> {
  return [actionRule, submitRole()]
}

const defaultButtonRole = createMixin<HTMLButtonElement>(
  (handle) => () =>
    createElement(handle.element, {
      type: 'submit',
      disabled: true,
      hidden: true,
      tabIndex: -1,
      'aria-hidden': 'true',
      mix: attrs({ 'data-slot': 'questionnaire-default-button' }),
    }),
)

/**
 * Makes your empty `<button>`, the form's first, its disabled, hidden
 * default button. Enter in a field presses a form's first submit button,
 * and a disabled one does nothing, so Enter never sends a half-answered
 * form, also before the script runs: the submit button still sends it
 * without one. In the browser, Enter on an answer continues instead.
 */
function defaultButton(): MixInput<HTMLButtonElement> {
  return defaultButtonRole()
}

/** Questionnaire's Context, components and role mixins. */
export const questionnaire = {
  Context: QuestionnaireContext,
  Progress: QuestionnaireProgress,
  Error: QuestionnaireError,
  form,
  defaultButton,
  item,
  title,
  description,
  choices,
  choice,
  choiceDescription,
  actions,
  previous,
  skip,
  next,
  submit,
}
