// RemixCN Prompt Input: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronDownIcon, Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { pending } from '#remixcn/lib/navigation.ts'
import { onPromptInputFilesChange, onPromptInputSubmit, promptInput } from '#remixcn/lib/prompt-input-mixins.ts'
import type { PromptInputFilesChangeEvent, PromptInputSubmitEvent } from '#remixcn/lib/prompt-input-mixins.ts'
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

// The field people type into to message an agent: your own form around an
// Input Group with a textarea, an attach button, room for your controls such
// as the Model Selector menus, and a send button, with the promptInput
// mixins on them. Files people attach show as Attachment chips above the
// text, each with a button that removes it. Enter sends, Shift+Enter adds a
// new line, and Enter that ends an input method's composition only ends it.
// Send waits for text.
//
// It's a native form. Listen with onPromptInputSubmit() to handle the
// message in the browser, or give the form an action, and the browser sends
// the text and the files as multipart form data. Without an action, Send
// waits for the script, so a message never goes anywhere your listener can't
// see. The file input stays the browser's: the attach button is its label, so
// it opens the file picker also before the script runs and without
// JavaScript. Text and files someone adds before that stay: Remix replays
// their events once it hydrates the field.

export {
  PromptInputFilesChangeEvent,
  PromptInputSubmitEvent,
  isSendKey,
  onPromptInputFilesChange,
  onPromptInputSubmit,
  promptInput,
} from '#remixcn/lib/prompt-input-mixins.ts'
export type { PromptInputContextProps, PromptInputMessage } from '#remixcn/lib/prompt-input-mixins.ts'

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

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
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
// shadcn's w-48 and w-36, since the menus are wider than their buttons.
const modelMenuStyles = css({ width: space(48) })
const effortMenuStyles = css({ width: space(36) })
const detailStyles = css({ display: 'block', color: 'var(--muted-foreground)' })

/** What the status tells screen readers once the attached files change. */
function filesAttached(count: number) {
  return count === 1 ? '1 file attached' : `${count} files attached`
}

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
  let files: File[] = []
  let attached = ''

  function takeFiles(event: PromptInputFilesChangeEvent) {
    // A listener further out can still cancel the change, so take it once the event is over.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      files = event.files
      attached = filesAttached(files.length)
      void handle.update()
    })
  }

  function send(event: PromptInputSubmitEvent) {
    event.preventDefault()
    let { text, files } = event
    let formData = event.formData()
    let model = models.find((item) => item.id === formData.get('model'))?.name ?? ''
    let effort = modelSelectorEfforts.find((item) => item.id === formData.get('effort'))?.name ?? ''
    let names = files.length > 0 ? ` · ${files.map((file) => file.name).join(', ')}` : ''
    sent = [...sent, { id: nextId++, text, details: `${model} · ${effort} effort${names}` }]
    event.clear()
    void handle.update()
  }

  return () => {
    let currentModel = modelSelectorChoice(models, model)!
    let currentEffort = modelSelectorChoice(modelSelectorEfforts, effort)!

    return (
      <div mix={exampleStyles}>
        <promptInput.Context files={files}>
          <form method="post" mix={[promptInput(), onPromptInputSubmit(send), onPromptInputFilesChange(takeFiles)]}>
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
                mix={[inputGroup.control(), promptInput.textarea()]}
              />
              <div mix={inputGroup.addon({ align: 'block-end' })}>
                <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
                <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>
                  <PlusIcon />
                </label>
                <div mix={promptInput.tools()}>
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
                        modelMenuStyles,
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
                        index > 0 ? (
                          <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} />
                        ) : null,
                        <menu.RadioContext key={provider.name} value={currentModel.id}>
                          <div mix={menu.radioGroup()}>
                            <div mix={menu.label()}>{provider.name}</div>
                            {provider.models.map((item) => (
                              <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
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
                        effortMenuStyles,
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
                            <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                              {item.name}
                            </button>
                          ))}
                        </div>
                      </menu.RadioContext>
                    </div>
                  </menu.Context>
                  <input type="hidden" name="effort" value={currentEffort.id} />
                </div>
                <button
                  type="submit"
                  aria-label="Send"
                  mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), promptInput.submit()]}
                >
                  <ArrowUpIcon />
                </button>
              </div>
            </div>
            <p mix={promptInput.status()}>{attached}</p>
          </form>
        </promptInput.Context>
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
 * Without a listener, the browser sends the form to its action: the text, the
 * files and the chosen model, as multipart form data. It works before the
 * script runs and without JavaScript too, and `pending()` marks the form busy
 * while it sends.
 */
export const PromptInputForm = clientEntry(
  import.meta.url,
  function PromptInputForm(handle: Handle<{ action: string }>) {
    let models = exampleProviders.flatMap((provider) => provider.models)
    let model = models[0]?.id
    let files: File[] = []
    let attached = ''

    function takeFiles(event: PromptInputFilesChangeEvent) {
      // A listener further out can still cancel the change, so take it once the event is over.
      queueMicrotask(() => {
        if (event.defaultPrevented) return
        files = event.files
        attached = filesAttached(files.length)
        void handle.update()
      })
    }

    return () => {
      let currentModel = modelSelectorChoice(models, model)!

      return (
        <div mix={exampleStyles}>
          <promptInput.Context files={files}>
            <form
              method="post"
              action={handle.props.action}
              mix={[promptInput(), pending(), onPromptInputFilesChange(takeFiles)]}
            >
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
                  placeholder="Describe the change and attach a screenshot..."
                  mix={[inputGroup.control(), promptInput.textarea()]}
                />
                <div mix={inputGroup.addon({ align: 'block-end' })}>
                  <input type="file" name="files" multiple aria-label="Attach files" mix={promptInput.files()} />
                  <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>
                    <PlusIcon />
                  </label>
                  <div mix={promptInput.tools()}>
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
                          modelMenuStyles,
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
                          index > 0 ? (
                            <div key={`separator-${provider.name}`} role="separator" mix={menu.separator()} />
                          ) : null,
                          <menu.RadioContext key={provider.name} value={currentModel.id}>
                            <div mix={menu.radioGroup()}>
                              <div mix={menu.label()}>{provider.name}</div>
                              {provider.models.map((item) => (
                                <button key={item.id} mix={menu.radioItem({ value: item.id, closeOnClick: true })}>
                                  {item.name}
                                </button>
                              ))}
                            </div>
                          </menu.RadioContext>,
                        ])}
                      </div>
                    </menu.Context>
                    <input type="hidden" name="model" value={currentModel.id} />
                  </div>
                  <button
                    type="submit"
                    aria-label="Send"
                    mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), promptInput.submit()]}
                  >
                    <ArrowUpIcon />
                  </button>
                </div>
              </div>
              <p mix={promptInput.status()}>{attached}</p>
            </form>
          </promptInput.Context>
        </div>
      )
    }
  },
)
