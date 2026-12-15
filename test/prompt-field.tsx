// A message field composed from Prompt Input's mixins as a caller writes it,
// for tests of the mixins and their server HTML. It holds the attached files.
import type { Handle, RemixNode } from 'remix/component'

import { onPromptInputFilesChange, onPromptInputSubmit, promptInput } from '../registry/lib/prompt-input-mixins.ts'
import type { PromptInputSubmitEvent } from '../registry/lib/prompt-input-mixins.ts'
import { attachment } from '../registry/ui/attachment.tsx'
import { button } from '../registry/ui/button.tsx'
import { inputGroup } from '../registry/ui/input-group.tsx'

export interface PromptFieldProps {
  /** Hears each message. Without it, the browser posts the form. */
  onSubmit?: (event: PromptInputSubmitEvent) => void
  action?: string
  accept?: string
  multiple?: boolean
  defaultValue?: string
  /** Turns off the whole field, through its Context. */
  disabled?: boolean
  /** Turns off Send alone. */
  sendDisabled?: boolean
  /** Leaves the files to the Context, and only mirrors them for the chips. */
  uncontrolled?: boolean
  /** Keys the chips by their place instead of their file. */
  keyByIndex?: boolean
  /** The caller's controls before Send. */
  children?: RemixNode
}

export function PromptField(handle: Handle<PromptFieldProps>) {
  let files: File[] = []

  return () => {
    let { onSubmit, action, accept, multiple = true, defaultValue, disabled, sendDisabled } = handle.props

    return (
      <promptInput.Context files={handle.props.uncontrolled ? undefined : files} disabled={disabled}>
        <form
          action={action}
          mix={[
            promptInput(),
            onPromptInputSubmit((event) => onSubmit?.(event)),
            onPromptInputFilesChange((event) => {
              queueMicrotask(() => {
                if (event.defaultPrevented) return
                files = event.files
                void handle.update()
              })
            }),
          ]}
        >
          <div mix={inputGroup()}>
            <div mix={promptInput.chips()}>
              {files.map((file, index) => (
                <div
                  key={handle.props.keyByIndex ? index : file}
                  mix={[attachment({ size: 'sm' }), promptInput.chip()]}
                >
                  <span mix={attachment.title()}>{file.name}</span>
                  <button aria-label={`Remove ${file.name}`} mix={[attachment.action(), promptInput.remove(file)]}>
                    ×
                  </button>
                </div>
              ))}
            </div>
            <textarea
              name="text"
              aria-label="Message"
              defaultValue={defaultValue}
              mix={[inputGroup.control(), promptInput.textarea()]}
            />
            <div mix={inputGroup.addon({ align: 'block-end' })}>
              <input
                type="file"
                name="files"
                accept={accept}
                multiple={multiple}
                aria-label="Attach files"
                mix={promptInput.files()}
              />
              <label mix={[button({ variant: 'outline', size: 'icon-sm' }), promptInput.attach()]}>+</label>
              <div mix={promptInput.tools()}>{handle.props.children}</div>
              <button
                type="submit"
                aria-label="Send"
                disabled={sendDisabled}
                mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), promptInput.submit()]}
              >
                ↑
              </button>
            </div>
          </div>
          <p mix={promptInput.status()}>{`${files.length} attached`}</p>
        </form>
      </promptInput.Context>
    )
  }
}
