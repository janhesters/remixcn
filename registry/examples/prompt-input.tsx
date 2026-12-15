// RemixCN Prompt Input: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronDownIcon, Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { focusRing, mergeStyles, visuallyHidden } from '#remixcn/lib/styles.ts'
import { attachment } from '#remixcn/ui/attachment.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import {
  ArrowUpIcon,
  exampleProviders,
  modelSelector,
  modelSelectorChoice,
  modelSelectorEfforts,
} from '#remixcn/components/model-selector.tsx'

// The field people type into to message an agent: an Input Group with a
// textarea, an attach button, room for your own controls such as the Model
// Selector menus, and a send button. Files people attach show as Attachment
// chips above the text, each with a button that removes it. Enter sends,
// Shift+Enter adds a new line, and Enter that ends an input method's
// composition only ends it. Send waits for text.
//
// It's a native form. Give it onSubmit to handle the message in the
// browser, or an action, and the browser sends the text and the files as
// multipart form data. Without an action, Send waits for the script, so a
// message never goes anywhere your onSubmit can't see. The file input
// stays the browser's: the attach
// button is its label, so it opens the file picker also before the script
// runs and without JavaScript. Prompt Input runs in the browser inside
// your client entry, as PromptInputExample does. Text and files someone adds
// before that stay: Remix replays their events once it hydrates the field.

/** A message ready to send. */
export interface PromptInputMessage {
  /** The text, as typed. */
  text: string
  /** The attached files, in the order they were picked. */
  files: File[]
  /** Everything the form sends: the text, the files, and the hidden inputs of controls inside, such as the menus. */
  formData: FormData
}

export interface PromptInputLabels {
  /** Names the textarea. Defaults to "Message". */
  message?: string
  /** Names the attach button. Defaults to "Attach files". */
  attach?: string
  /** Names the send button. Defaults to "Send". */
  send?: string
  /** Names a file's remove button. Defaults to "Remove report.pdf". */
  remove?: (fileName: string) => string
  /** Tells screen readers how many files are attached. Defaults to "2 files attached". */
  attached?: (count: number) => string
  /** Names the chips above the text. Defaults to "Attached files". */
  files?: string
}

export interface PromptInputProps {
  /**
   * Handles the message in the browser instead of sending the form. The
   * field empties afterwards, unless it returns false, such as when your
   * app can't take the message yet.
   */
  onSubmit?: (message: PromptInputMessage, event: SubmitEvent) => void | boolean
  /** Where the form sends the message without onSubmit, as multipart form data. */
  action?: string
  /** The name the text goes by. Defaults to "text". */
  name?: string
  /** The name the files go by. Defaults to "files". */
  filesName?: string
  /** The file types the picker offers, as the file input's accept attribute. */
  accept?: string
  /** Whether people can attach more than one file. Defaults to true. */
  multiple?: boolean
  /** The text it starts with. */
  defaultValue?: string
  /** Defaults to "Ask the agent to change your code...". */
  placeholder?: string
  /** Turns off typing, attaching and sending. */
  disabled?: boolean
  /**
   * Turns off Send alone, such as while the agent answers. Typing and
   * attaching go on, and Enter still submits, so your onSubmit decides and
   * can say why.
   */
  sendDisabled?: boolean
  /** Your own words, such as a translation. */
  labels?: PromptInputLabels
  /** Your controls between the attach and send buttons, such as the Model Selector menus. */
  children?: RemixNode
}

/** A plus sign, for the attach button. */
export function PlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

/** A sheet with lines of text, for an attached file. */
export function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M6 3.5h8l4 4V20.5H6Z" />
      <path d="M13.5 3.5v4.5H18M9 12.5h6M9 16h6" />
    </Icon>
  )
}

/** Whether a key press on the textarea sends: Enter without Shift, outside an input method's composition. */
export function isSendKey(event: KeyboardEvent, composing = false): boolean {
  if (event.key !== 'Enter' || event.shiftKey) return false
  // Safari ends a composition before the Enter that ends it, so its keyCode tells it apart.
  return !(composing || event.isComposing || event.keyCode === 229)
}

interface Picked {
  id: number
  file: File
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', width: '100%' })
const textareaStyles = css({ padding: space(3) })
const hiddenStyles = css(visuallyHidden)
// The file input is hidden but keeps focus: its label is the button people see,
// and shows the input's focus ring, as a button would.
const attachStyles = css(
  mergeStyles(
    {
      borderRadius: '9999px',
      cursor: 'pointer',
      ':where(input:disabled) + &': { opacity: 0.5, pointerEvents: 'none', cursor: 'default' },
    },
    focusRing(':where(input:focus-visible) + &'),
  ),
)
const roundStyles = css({ borderRadius: '9999px' })
const toolsStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: space(2),
  // Takes the room between the buttons, and wraps its controls before it gets narrower than 8rem.
  minWidth: 'min(100%, 8rem)',
})
const chipsStyles = css({ gap: space(2) })
// A fixed width lines the chips up.
const chipStyles = css({ width: 'min(100%, 14rem)' })

/**
 * The message field: a form with an Input Group. It runs in the browser
 * inside your client entry, which gives it your onSubmit and your controls.
 */
export function PromptInput(handle: Handle<PromptInputProps>) {
  let running = false
  let canSend = Boolean(handle.props.defaultValue?.trim())
  let composing = false
  let picked: Picked[] = []
  let nextId = 0
  let announcement = ''
  let form: HTMLFormElement | undefined
  let textarea: HTMLTextAreaElement | undefined
  let fileInput: HTMLInputElement | undefined

  let labels = () => {
    let own = handle.props.labels ?? {}
    return {
      message: own.message ?? 'Message',
      attach: own.attach ?? 'Attach files',
      send: own.send ?? 'Send',
      remove: own.remove ?? ((name: string) => `Remove ${name}`),
      attached: own.attached ?? ((count: number) => (count === 1 ? '1 file attached' : `${count} files attached`)),
      files: own.files ?? 'Attached files',
    }
  }

  function readText() {
    let next = Boolean(textarea?.value.trim())
    if (next === canSend) return
    canSend = next
    void handle.update()
  }

  // Puts the attached files back into the file input, so the form sends them.
  function syncInput() {
    if (!fileInput) return
    let transfer = new DataTransfer()
    for (let { file } of picked) transfer.items.add(file)
    fileInput.files = transfer.files
  }

  function setFiles(next: Picked[]) {
    let changed = next.length !== picked.length
    picked = next
    if (changed) announcement = labels().attached(picked.length)
  }

  async function clear(sentFrom: Element | null) {
    if (textarea) textarea.value = ''
    if (fileInput) fileInput.value = ''
    setFiles([])
    canSend = false
    await handle.update()
    // The empty field turns Send off, which drops focus onto the page. Only then does the field take it, so focus
    // your onSubmit moved, also once its own update rendered, stays where it went.
    let lost =
      document.activeElement === sentFrom || document.activeElement === document.body || !document.activeElement
    if (sentFrom instanceof HTMLButtonElement && sentFrom.disabled && lost) textarea?.focus()
  }

  async function remove(id: number) {
    let index = picked.findIndex((entry) => entry.id === id)
    let next = picked[index + 1] ?? picked[index - 1]
    setFiles(picked.filter((entry) => entry.id !== id))
    syncInput()
    await handle.update()
    // Focus moves to the next file's remove button, or to the attach button once none are left.
    let target = next ? form?.querySelector<HTMLElement>(`[data-picked="${next.id}"]`) : fileInput
    target?.focus()
  }

  return () => {
    let {
      onSubmit,
      action,
      name = 'text',
      filesName = 'files',
      accept,
      multiple = true,
      defaultValue,
      placeholder = 'Ask the agent to change your code...',
      disabled,
      sendDisabled,
      children,
    } = handle.props
    let words = labels()
    let fileId = `${handle.id}-files`

    if (!running) {
      // Tasks run only in the browser, after the first commit. Remix replays the input and change events of
      // text and files someone added before then, so the listeners below take them over.
      handle.queueTask(() => {
        running = true
        void handle.update()
      })
    }

    return (
      <form
        method="post"
        action={action}
        enctype="multipart/form-data"
        data-slot="prompt-input"
        mix={[
          formStyles,
          ref((node) => (form = node)),
          on('submit', (event) => {
            if (event.defaultPrevented) return
            let text = textarea?.value ?? ''
            if (disabled || !text.trim()) {
              event.preventDefault()
              return
            }
            if (!onSubmit) return
            event.preventDefault()
            let formData = new FormData(event.currentTarget, event.submitter)
            let message = { text, files: picked.map((entry) => entry.file), formData }
            let sentFrom = document.activeElement
            if (onSubmit(message, event) !== false) void clear(sentFrom)
          }),
          on('reset', () => {
            // The form's controls reset after this listener runs.
            setTimeout(() => {
              setFiles([])
              canSend = Boolean(textarea?.value.trim())
              void handle.update()
            })
          }),
        ]}
      >
        <div data-disabled={disabled ? 'true' : undefined} mix={inputGroup()}>
          {picked.length > 0 ? (
            <div aria-label={words.files} mix={[inputGroup.addon({ align: 'block-start' }), chipsStyles]}>
              {picked.map(({ id, file }) => (
                <div key={id} mix={[attachment({ size: 'sm' }), chipStyles]}>
                  <div mix={attachment.media()}>
                    <FileTextIcon />
                  </div>
                  <div mix={attachment.content()}>
                    <span mix={attachment.title()}>{file.name}</span>
                  </div>
                  <div mix={attachment.actions()}>
                    <button
                      aria-label={words.remove(file.name)}
                      data-picked={id}
                      disabled={disabled}
                      mix={[
                        attachment.action(),
                        on('click', (event) => {
                          // The file goes, so its button leaves before the press reaches the addon. Its default
                          // action would focus the message instead of the next file.
                          event.preventDefault()
                          void remove(id)
                        }),
                      ]}
                    >
                      <XIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          <textarea
            name={name}
            aria-label={words.message}
            placeholder={placeholder}
            defaultValue={defaultValue}
            // Without the script, the browser keeps an empty message from being sent.
            required={!running}
            disabled={disabled}
            mix={[
              inputGroup.control(),
              textareaStyles,
              ref((node) => (textarea = node)),
              on('input', readText),
              on('compositionstart', () => {
                composing = true
              }),
              on('compositionend', () => {
                composing = false
              }),
              on('keydown', (event) => {
                if (event.defaultPrevented || !isSendKey(event, composing)) return
                event.preventDefault()
                if (canSend && !disabled) form?.requestSubmit()
              }),
            ]}
          />
          <div mix={inputGroup.addon({ align: 'block-end' })}>
            <input
              id={fileId}
              type="file"
              name={filesName}
              accept={accept}
              multiple={multiple}
              disabled={disabled}
              aria-label={words.attach}
              mix={[
                hiddenStyles,
                ref((node) => (fileInput = node)),
                on('change', (event) => {
                  let added = [...(event.currentTarget.files ?? [])].map((file) => ({ id: nextId++, file }))
                  if (added.length === 0) return
                  setFiles(multiple ? [...picked, ...added] : added)
                  syncInput()
                  void handle.update()
                }),
              ]}
            />
            <label
              for={fileId}
              data-slot="prompt-input-attach"
              mix={[button({ variant: 'outline', size: 'icon-sm' }), attachStyles]}
            >
              <PlusIcon />
            </label>
            <div data-slot="prompt-input-tools" mix={toolsStyles}>
              {children}
            </div>
            <button
              type="submit"
              aria-label={words.send}
              // Without an action, only your onSubmit can send, so Send waits for the script. With one, the browser
              // posts the form until then.
              disabled={disabled || (running ? sendDisabled || !canSend : !action)}
              mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), roundStyles]}
            >
              <ArrowUpIcon />
            </button>
          </div>
        </div>
        <p role="status" mix={hiddenStyles}>
          {announcement}
        </p>
      </form>
    )
  }
}

const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(4),
  width: '100%',
  maxWidth: '32rem',
  marginInline: 'auto',
})
const sentStyles = css({
  display: 'grid',
  gap: space(2),
  margin: 0,
  padding: 0,
  listStyle: 'none',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& > li': {
    padding: space(3),
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
    overflowWrap: 'anywhere',
    whiteSpace: 'pre-wrap',
  },
})
const detailStyles = css({ display: 'block', color: 'var(--muted-foreground)' })

interface Sent {
  id: number
  text: string
  details: string
}

/**
 * The shadcn example: attach files, pick a model and an effort, and send
 * with Enter or the send button. It shows what it would have sent below the
 * field. Nothing leaves the page.
 */
export const PromptInputExample = clientEntry(import.meta.url, function PromptInputExample(handle: Handle) {
  let sent: Sent[] = []
  let nextId = 0
  let models = exampleProviders.flatMap((provider) => provider.models)
  let model = models[0]?.id
  let effort = 'medium'

  function send({ text, files, formData }: PromptInputMessage) {
    let model = models.find((item) => item.id === formData.get('model'))?.name ?? ''
    let effort = modelSelectorEfforts.find((item) => item.id === formData.get('effort'))?.name ?? ''
    let attached = files.length > 0 ? ` · ${files.map((file) => file.name).join(', ')}` : ''
    sent = [...sent, { id: nextId++, text, details: `${model} · ${effort} effort${attached}` }]
    void handle.update()
  }

  return () => {
    let currentModel = modelSelectorChoice(models, model)!
    let currentEffort = modelSelectorChoice(modelSelectorEfforts, effort)!

    return (
      <div mix={exampleStyles}>
        <PromptInput onSubmit={send}>
          <menu.Context>
            <button mix={modelSelector.trigger()}>
              <span mix={modelSelector.value()}>
                <span mix={modelSelector.label({ hidden: true })}>Model: </span>
                {currentModel.name}
              </span>
              <ChevronDownIcon data-icon="inline-end" />
            </button>
            <div
              mix={[
                menu.content(),
                onMenuValueChange((event) => {
                  // A listener further out can still cancel the change, so take it once the event is over.
                  queueMicrotask(() => {
                    if (event.defaultPrevented) return
                    model = event.value
                    void handle.update()
                  })
                }),
              ]}
            >
              {exampleProviders.map((provider, index) => [
                index > 0 ? <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} /> : null,
                <menu.RadioContext key={provider.name} value={currentModel.id}>
                  <div mix={menu.radioGroup()}>
                    <div mix={menu.label()}>{provider.name}</div>
                    {provider.models.map((item) => (
                      <button key={item.id} mix={menu.radioItem({ value: item.id })}>
                        {item.name}
                      </button>
                    ))}
                  </div>
                </menu.RadioContext>,
              ])}
            </div>
          </menu.Context>
          <input type="hidden" name="model" value={currentModel.id} />
          <menu.Context>
            <button mix={modelSelector.trigger()}>
              <span mix={modelSelector.value()}>
                <span mix={modelSelector.label()}>Effort</span> {currentEffort.name}
              </span>
              <ChevronDownIcon data-icon="inline-end" />
            </button>
            <div
              mix={[
                menu.content(),
                onMenuValueChange((event) => {
                  queueMicrotask(() => {
                    if (event.defaultPrevented) return
                    effort = event.value
                    void handle.update()
                  })
                }),
              ]}
            >
              <menu.RadioContext value={currentEffort.id}>
                <div mix={menu.radioGroup()}>
                  <div mix={menu.label()}>Effort</div>
                  {modelSelectorEfforts.map((item) => (
                    <button key={item.id} mix={menu.radioItem({ value: item.id })}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </menu.RadioContext>
            </div>
          </menu.Context>
          <input type="hidden" name="effort" value={currentEffort.id} />
        </PromptInput>
        {sent.length > 0 ? (
          <ul aria-label="Sent messages" mix={sentStyles}>
            {sent.map((message) => (
              <li key={message.id}>
                {message.text}
                <span mix={detailStyles}>{message.details}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    )
  }
})

/**
 * Without onSubmit, the browser sends the form to its action: the text, the
 * files and the chosen model, as multipart form data. It works before the
 * script runs and without JavaScript too.
 */
export const PromptInputForm = clientEntry(
  import.meta.url,
  function PromptInputForm(handle: Handle<{ action: string }>) {
    let models = exampleProviders.flatMap((provider) => provider.models)
    let model = models[0]?.id

    return () => {
      let currentModel = modelSelectorChoice(models, model)!

      return (
        <div mix={exampleStyles}>
          <PromptInput action={handle.props.action} placeholder="Describe the change and attach a screenshot...">
            <menu.Context>
              <button mix={modelSelector.trigger()}>
                <span mix={modelSelector.value()}>
                  <span mix={modelSelector.label({ hidden: true })}>Model: </span>
                  {currentModel.name}
                </span>
                <ChevronDownIcon data-icon="inline-end" />
              </button>
              <div
                mix={[
                  menu.content(),
                  onMenuValueChange((event) => {
                    queueMicrotask(() => {
                      if (event.defaultPrevented) return
                      model = event.value
                      void handle.update()
                    })
                  }),
                ]}
              >
                {exampleProviders.map((provider, index) => [
                  index > 0 ? <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} /> : null,
                  <menu.RadioContext key={provider.name} value={currentModel.id}>
                    <div mix={menu.radioGroup()}>
                      <div mix={menu.label()}>{provider.name}</div>
                      {provider.models.map((item) => (
                        <button key={item.id} mix={menu.radioItem({ value: item.id })}>
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </menu.RadioContext>,
                ])}
              </div>
            </menu.Context>
            <input type="hidden" name="model" value={currentModel.id} />
          </PromptInput>
        </div>
      )
    }
  },
)
