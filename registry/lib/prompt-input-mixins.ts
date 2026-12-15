// RemixCN Prompt Input mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { focusRing, mergeStyles, visuallyHidden } from '#remixcn/lib/styles.ts'

// The roles of a message field, on the native form and controls the caller
// renders. The form, its textarea and its file input stay the browser's, so
// they work before the script runs and without JavaScript. Inside a
// PromptInputContext, the parts share the attached files and whether there's
// text to send. Without one, promptInput(), textarea() and submit() are a
// plain native form. Enter sends only where a client entry renders the
// textarea: before its script runs, or without one, Enter adds a line and
// Send posts the form.

/** A message as you pass it on, such as Chat's `onSend` gets it. */
export interface PromptInputMessage {
  /** The text, as typed. */
  text: string
  /** The attached files, in the order they were picked. */
  files: File[]
  /** Everything the form sends: the text, the files, and the hidden inputs of controls inside, such as the menus. */
  formData: FormData
}

/**
 * Says that someone sends the message, from the form, before the browser
 * posts it. It carries the `text` and the `files`, and its `formData()`
 * gives everything the form sends. Cancel it with `preventDefault()` to
 * handle the message yourself, and call its `clear()` to empty the text and
 * the files, at once or when your app took the message. Text edited and files
 * attached since the send stay. Otherwise the browser posts the form, and
 * builds that data itself, so only call `formData()` for a message you handle.
 */
export const PromptInputSubmitEvent = defineChangeEvent(
  'remixcn:prompt-input-submit',
  (text: string, files: File[], formData: () => FormData, clear: () => void) => ({ text, files, formData, clear }),
)
export type PromptInputSubmitEvent = ChangeEventOf<typeof PromptInputSubmitEvent>

/** Listens for PromptInputSubmitEvent on the form it's mixed into, or on an element around it. */
export const onPromptInputSubmit = PromptInputSubmitEvent.on

/**
 * Says that the attached files are about to change, with the next `files`:
 * from the file input for a pick, a send or a reset, and from the button for
 * a removed file. Cancel it with `preventDefault()` to keep the current ones.
 */
export const PromptInputFilesChangeEvent = defineChangeEvent('remixcn:prompt-input-files-change', (files: File[]) => ({
  files,
}))
export type PromptInputFilesChangeEvent = ChangeEventOf<typeof PromptInputFilesChangeEvent>

/** Listens for PromptInputFilesChangeEvent on the element it's mixed into and inside it, such as the form. */
export const onPromptInputFilesChange = PromptInputFilesChangeEvent.on

/** Whether a key press on the textarea sends: Enter without Shift, outside an input method's composition. */
export function isSendKey(event: KeyboardEvent, composing = false): boolean {
  if (event.key !== 'Enter' || event.shiftKey) return false
  // Safari ends a composition before the Enter that ends it, so its keyCode tells it apart.
  return !(composing || event.isComposing || event.keyCode === 229)
}

export interface PromptInputContextProps {
  /** The attached files, when you hold them. Pass the ones `onPromptInputFilesChange()` gives you. */
  files?: File[]
  /** Turns off typing, attaching, removing and sending. */
  disabled?: boolean
  children?: RemixNode
}

type Part = { role: 'textarea' } | { role: 'files' } | { role: 'remove'; file: File }

/** What the parts of one message field share. */
interface Prompt {
  readonly parts: Registry<Part>
  readonly disabled: boolean
  /** Whether the script runs the field. Until then the browser does. */
  readonly running: boolean
  /** Whether the textarea holds more than spaces. */
  readonly hasText: boolean
  /** Whether the form names where the browser posts it. */
  posts: boolean
  /** The file input's id, which its label names. */
  filesId: string
  readText(): void
  pick(input: HTMLInputElement): void
  remove(file: File, button: HTMLElement): void
  /** Puts the files into the file input when it holds others, so the form sends them. */
  sync(input: HTMLInputElement): void
  submit(event: SubmitEvent, form: HTMLFormElement): void
  reset(event: Event, form: HTMLFormElement): void
}

function sameFiles(a: readonly File[], b: readonly File[]) {
  return a.length === b.length && a.every((file, index) => file === b[index])
}

/**
 * Holds what a message field's parts share: the attached files, whether
 * there's text to send, and the focus after a send or a removed file. It
 * renders no element. Put it inside your client entry, around the form.
 */
export function PromptInputContext(handle: Handle<PromptInputContextProps, Prompt>) {
  let disposed = handle.signal
  let parts = createRegistry<Part>({ signal: disposed })
  let running = false
  let hasText = false
  // The files each input holds through a write of ours. A pick from before the script runs isn't one, so it stays.
  let held = new WeakMap<HTMLInputElement, readonly File[]>()
  let removed: { file: File; next: File | undefined } | undefined

  let files = controllable<File[]>({
    value: () => handle.props.files,
    defaultValue: [],
    change: (next) => new PromptInputFilesChangeEvent(next),
    update: () => void handle.update(),
    equal: sameFiles,
  })

  function find<Node extends HTMLElement>(role: Part['role']) {
    return parts.entries().find((entry) => entry.item.role === role)?.node as Node | undefined
  }

  function write(input: HTMLInputElement) {
    let transfer = new DataTransfer()
    for (let file of files.value) transfer.items.add(file)
    input.files = transfer.files
    held.set(input, files.value)
  }

  function propose(next: File[], target: HTMLElement) {
    removed = undefined
    let accepted = files.set(next, target)
    let input = find<HTMLInputElement>('files')
    if (input) write(input)
    return accepted
  }

  function readText() {
    let next = Boolean(find<HTMLTextAreaElement>('textarea')?.value.trim())
    if (next === hasText) return
    hasText = next
    void handle.update()
  }

  // Focus moves to the next file's remove button, or to the attach button once none are left.
  function moveFocus() {
    if (!removed) return
    let { file, next } = removed
    let buttons = parts.entries().flatMap(({ node, item }) => (item.role === 'remove' ? [{ node, ...item }] : []))
    if (buttons.some((button) => button.file === file)) return
    removed = undefined
    let target = buttons.find((button) => button.file === next)?.node ?? find('files')
    ;(target as HTMLElement | undefined)?.focus()
  }

  async function clear(
    form: HTMLFormElement,
    sent: Pick<PromptInputMessage, 'text' | 'files'>,
    sentFrom: Element | null,
  ) {
    let textarea = find<HTMLTextAreaElement>('textarea')
    // Someone may have typed or attached more since the send. That isn't sent yet, so it stays.
    if (textarea?.value === sent.text) textarea.value = ''
    propose(
      files.value.filter((file) => !sent.files.includes(file)),
      find('files') ?? form,
    )
    hasText = Boolean(textarea?.value.trim())
    await handle.update()
    // The empty field turns Send off, which drops focus onto the page. Only then does the field take it, so focus
    // your listener moved, also once its own update rendered, stays where it went.
    let active = document.activeElement
    let lost = active === sentFrom || active === document.body || !active
    if (sentFrom instanceof HTMLButtonElement && sentFrom.disabled && lost) textarea?.focus()
  }

  let prompt: Prompt = {
    parts,
    get disabled() {
      return Boolean(handle.props.disabled)
    },
    get running() {
      return running
    },
    get hasText() {
      return hasText
    },
    posts: false,
    filesId: `${handle.id}-files`,
    readText,
    pick(input) {
      let added = [...(input.files ?? [])]
      if (added.length > 0) propose(input.multiple ? [...files.value, ...added] : added, input)
    },
    remove(file, button) {
      let index = files.value.indexOf(file)
      if (index < 0) return
      let next = files.value[index + 1] ?? files.value[index - 1]
      if (propose(files.value.toSpliced(index, 1), button)) removed = { file, next }
    },
    sync(input) {
      if (!sameFiles(held.get(input) ?? [], files.value)) write(input)
    },
    submit(event, form) {
      if (event.defaultPrevented) return
      let text = find<HTMLTextAreaElement>('textarea')?.value ?? ''
      if (prompt.disabled || !text.trim()) {
        event.preventDefault()
        return
      }
      let sentFrom = document.activeElement
      let sent = { text, files: [...files.value] }
      // The browser builds the data of a message it posts, and each build runs the form's formdata listeners. So only
      // a message your listener handles is built here, once and before the field changes.
      let data: FormData | undefined
      let formData = () => (data ??= new FormData(form, event.submitter))
      let send = new PromptInputSubmitEvent(text, sent.files, formData, () => {
        formData()
        void clear(form, sent, sentFrom)
      })
      if (form.dispatchEvent(send)) return
      event.preventDefault()
      formData()
    },
    reset(event, form) {
      // The form's controls reset after this listener runs.
      setTimeout(() => {
        if (event.defaultPrevented || disposed.aborted) return
        propose([], find('files') ?? form)
        readText()
      })
    },
  }
  handle.context.set(prompt)

  parts.subscribe(() => {
    // The rest of the render that added or removed a part lands first.
    queueMicrotask(() => {
      if (disposed.aborted) return
      if (running) readText()
      moveFocus()
    })
  }, disposed)

  return () => {
    if (!running) {
      // Tasks run only in the browser, after the first commit. Remix replays the input and change events of
      // text and files someone added before then, so the parts take them over.
      handle.queueTask(() => {
        running = true
        hasText = Boolean(find<HTMLTextAreaElement>('textarea')?.value.trim())
        void handle.update()
      })
    }
    return handle.props.children
  }
}

type ContextReader = { context: { get(type: unknown): unknown } }

function readPrompt(handle: ContextReader) {
  return handle.context.get(PromptInputContext) as Prompt | undefined
}

function usePrompt(handle: ContextReader, part: string) {
  let prompt = readPrompt(handle)
  if (!prompt) throw new Error(`${part} must be inside a promptInput.Context`)
  return prompt
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formRule = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', width: '100%' })
const textareaRule = css({ padding: space(3) })
const hiddenRule = css(visuallyHidden)
// The file input is hidden but keeps focus: its label is the button people see,
// and shows the input's focus ring, as a button would.
const attachRule = css(
  mergeStyles(
    {
      borderRadius: '9999px',
      cursor: 'pointer',
      ':where(input:disabled) + &': { opacity: 0.5, pointerEvents: 'none', cursor: 'default' },
    },
    focusRing(':where(input:focus-visible) + &'),
  ),
)
const submitRule = css({ borderRadius: '9999px' })
const toolsRule = css({
  display: 'flex',
  flex: '1 1 0%',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: space(2),
  // Takes the room between the buttons, and wraps its controls before it gets narrower than 8rem.
  minWidth: 'min(100%, 8rem)',
})
const chipsRule = css({ gap: space(2) })
// A fixed width lines the chips up.
const chipRule = css({ width: 'min(100%, 14rem)' })

const formRole = createMixin<HTMLFormElement>((handle) => (props) => {
  let prompt = readPrompt(handle)
  if (!prompt) return
  prompt.posts = props.action !== undefined
  return [
    on<HTMLFormElement, 'submit'>('submit', (event) => prompt.submit(event, event.currentTarget)),
    on<HTMLFormElement, 'reset'>('reset', (event) => prompt.reset(event, event.currentTarget)),
  ]
})

const textareaRole = createMixin<HTMLTextAreaElement>((handle) => {
  let composing = false

  return (props) => {
    let prompt = readPrompt(handle)
    return createElement(handle.element, {
      // Without the script, the browser keeps an empty message from being sent.
      required: props.required ?? !prompt?.running,
      disabled: props.disabled || prompt?.disabled,
      mix: [
        prompt ? registerPart(prompt.parts, { role: 'textarea' }) : undefined,
        on<HTMLTextAreaElement, 'input'>('input', () => prompt?.readText()),
        on<HTMLTextAreaElement, 'compositionstart'>('compositionstart', () => {
          composing = true
        }),
        on<HTMLTextAreaElement, 'compositionend'>('compositionend', () => {
          composing = false
        }),
        on<HTMLTextAreaElement, 'keydown'>('keydown', (event) => {
          if (event.defaultPrevented || !isSendKey(event, composing)) return
          event.preventDefault()
          let { form, value } = event.currentTarget
          if (prompt && (prompt.disabled || !value.trim())) return
          form?.requestSubmit()
        }),
      ],
    })
  }
})

const filesRole = createMixin<HTMLInputElement>((handle) => (props) => {
  let prompt = usePrompt(handle, 'promptInput.files()')
  prompt.filesId = props.id ?? prompt.filesId
  handle.queueTask((input) => prompt.sync(input))
  return createElement(handle.element, {
    id: prompt.filesId,
    disabled: props.disabled || prompt.disabled,
    mix: [
      registerPart(prompt.parts, { role: 'files' }),
      on<HTMLInputElement, 'change'>('change', (event) => prompt.pick(event.currentTarget)),
    ],
  })
})

const attachRole = createMixin<HTMLLabelElement>((handle) => (props) => {
  let prompt = usePrompt(handle, 'promptInput.attach()')
  return createElement(handle.element, { for: props.for ?? prompt.filesId })
})

const removeRole = createMixin<HTMLButtonElement, [file: File]>((handle) => (file, props) => {
  let prompt = usePrompt(handle, 'promptInput.remove()')
  return createElement(handle.element, {
    disabled: props.disabled || prompt.disabled,
    mix: [
      registerPart(prompt.parts, { role: 'remove', file }),
      on<HTMLButtonElement, 'click'>('click', (event) => {
        if (event.defaultPrevented) return
        // The file goes, so its button leaves before the press reaches the addon. Its default action would focus
        // the message instead of the next file.
        event.preventDefault()
        prompt.remove(file, event.currentTarget)
      }),
    ],
  })
})

const submitRole = createMixin<HTMLButtonElement>((handle) => (props) => {
  let prompt = readPrompt(handle)
  if (!prompt) return
  // Without an action, only your listener can send, so Send waits for the script. With one, the browser posts the
  // form until then.
  let waits = prompt.running ? !prompt.hasText : !prompt.posts
  return createElement(handle.element, { disabled: props.disabled || prompt.disabled || waits })
})

/**
 * Makes the `<form>` you render a message field, posted as multipart form
 * data by default. Inside a `promptInput.Context`, it announces each message
 * with text as a `PromptInputSubmitEvent`, which `onPromptInputSubmit()`
 * hears, and a blank one goes nowhere. Alone, it's a plain native form, which
 * Send posts also without a script.
 */
function form(): MixInput<HTMLFormElement> {
  return [formRule, attrs({ method: 'post', enctype: 'multipart/form-data', 'data-slot': 'prompt-input' }), formRole()]
}

/**
 * Makes the `<textarea>` you render the message, after
 * `inputGroup.control()`. Once your client entry runs it, Enter sends,
 * Shift+Enter adds a line, and Enter that ends an input method's composition
 * only ends it. Until then Enter adds a line, and it's `required`, so the
 * browser keeps an empty message from being sent.
 */
function textarea(): MixInput<HTMLTextAreaElement> {
  return [textareaRule, textareaRole()]
}

/**
 * Makes the `<input type="file">` you render hold the attached files, inside
 * a `promptInput.Context`: each pick adds its files, or replaces the one when
 * the input isn't `multiple`, and the form always sends what the Context
 * holds. It's hidden but keeps keyboard focus, so put the label with
 * `promptInput.attach()` right after it, which shows its focus ring.
 */
function files(): MixInput<HTMLInputElement> {
  return [hiddenRule, filesRole()]
}

/**
 * Makes the `<label>` right after the file input the attach button, with
 * `button()`'s look before it. It opens the browser's file picker, also
 * before the script runs and without JavaScript.
 */
function attach(): MixInput<HTMLLabelElement> {
  return [attachRule, attrs({ 'data-slot': 'prompt-input-attach' }), attachRole()]
}

/** The gaps of the attached files' row, after `inputGroup.addon({ align: 'block-start' })`. Render it while there are files. */
function chips(): MixInput<HTMLElement> {
  return chipsRule
}

/** The width of one file's chip, after `attachment({ size: 'sm' })`, so the chips line up. */
function chip(): MixInput<HTMLElement> {
  return chipRule
}

/**
 * Makes the `<button>` you render, with `attachment.action()`'s look, remove
 * `file` from the attached ones. Focus then moves to the next file's button,
 * or to the attach button once none are left. Name it, such as "Remove
 * report.pdf".
 */
function remove(file: File): MixInput<HTMLButtonElement> {
  return removeRole(file)
}

/** The room for your controls between the attach and send buttons, such as the Model Selector menus. It wraps when narrow. */
function tools(): MixInput<HTMLElement> {
  return [toolsRule, attrs({ 'data-slot': 'prompt-input-tools' })]
}

/**
 * Makes the `<button type="submit">` you render the round send button, after
 * `inputGroup.button()`'s or `button()`'s look. Inside a
 * `promptInput.Context`, it's disabled while the text is blank, and until the
 * script runs when the form has no `action`. Your own `disabled` turns it off
 * alone: Enter still sends, so your listener decides.
 */
function submit(): MixInput<HTMLButtonElement> {
  return [submitRule, submitRole()]
}

/** Makes the element you render a status only screen readers hear, such as "2 files attached". */
function status(): MixInput<HTMLElement> {
  return [hiddenRule, attrs({ role: 'status' })]
}

/**
 * A message field on the elements you render: `promptInput()` on the form,
 * and `promptInput.textarea()`, `.files()`, `.attach()`, `.chips()`,
 * `.chip()`, `.remove()`, `.tools()`, `.submit()` and `.status()` on its
 * parts, inside a `promptInput.Context` that holds what they share.
 */
export const promptInput = Object.assign(form, {
  Context: PromptInputContext,
  textarea,
  files,
  attach,
  chips,
  chip,
  remove,
  tools,
  submit,
  status,
})
