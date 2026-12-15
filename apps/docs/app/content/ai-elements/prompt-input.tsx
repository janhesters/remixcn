import * as examples from '../../../../../registry/examples/prompt-input.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/prompt-input installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { ArrowUpIcon } from '#remixcn/components/model-selector.tsx'
import {
  FileTextIcon,
  PlusIcon,
  onPromptInputFilesChange,
  onPromptInputSubmit,
  promptInput,
} from '#remixcn/components/prompt-input.tsx'
import { XIcon } from '#remixcn/lib/icons.tsx'
import { attachment } from '#remixcn/ui/attachment.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

export const Composer = clientEntry(import.meta.url, function Composer(handle: Handle<{ action: string }>) {
  let files: File[] = []
  let sending = false

  return () => (
    <promptInput.Context files={files}>
      <form
        method="post"
        action={handle.props.action}
        mix={[
          promptInput(),
          onPromptInputSubmit(async (event) => {
            // You send it, so the browser doesn't. The field keeps the message until your server took it.
            event.preventDefault()
            if (sending) return
            sending = true
            try {
              let response = await fetch(handle.props.action, { method: 'POST', body: event.formData() })
              if (response.ok) event.clear()
            } finally {
              sending = false
            }
          }),
          onPromptInputFilesChange((event) => {
            // A listener further out can still cancel the change, so take it once the event is over.
            queueMicrotask(() => {
              if (event.defaultPrevented) return
              files = event.files
              void handle.update()
            })
          }),
        ]}
      >
        <div mix={inputGroup()}>
          {files.length > 0 ? (
            <div aria-label="Attached files" mix={[inputGroup.addon({ align: 'block-start' }), promptInput.chips()]}>
              {files.map((file) => (
                <div key={file} mix={[attachment({ size: 'sm' }), promptInput.chip()]}>
                  <div mix={attachment.media()}>
                    <FileTextIcon />
                  </div>
                  <div mix={attachment.content()}>
                    <span mix={attachment.title()}>{file.name}</span>
                  </div>
                  <div mix={attachment.actions()}>
                    <button aria-label={\`Remove \${file.name}\`} mix={[attachment.action(), promptInput.remove(file)]}>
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
            <div mix={promptInput.tools()}>{/* Your controls, such as a model menu. */}</div>
            <button
              type="submit"
              aria-label="Send"
              mix={[inputGroup.button({ size: 'icon-sm', variant: 'default' }), promptInput.submit()]}
            >
              <ArrowUpIcon />
            </button>
          </div>
        </div>
        <p mix={promptInput.status()}>{files.length > 0 ? \`Files attached: \${files.length}\` : ''}</p>
      </form>
    </promptInput.Context>
  )
})`

export const page = componentPage({
  name: 'prompt-input',
  keywords: ['composer', 'message field', 'attachments', 'files', 'send', 'textarea', 'chat input', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      The field a person writes to an agent in: a textarea, attached files as chips, your controls such as the{' '}
      <A to="docs/ai-elements/model-selector/">Model Selector</A> menus, and a send button. You render your own form and
      its controls inside your client entry, and the <Code>promptInput</Code> mixins give them their behavior beside{' '}
      <A to="docs/components/input-group/">Input Group</A>'s and <A to="docs/components/attachment/">Attachment</A>'s
      looks. <Code>promptInput.Context</Code> holds the files and whether there's text to send.
    </P>
  ),
  examples: {
    module: examples,
    only: ['PromptInputExample', 'PromptInputForm'],
    props: { PromptInputForm: { action: '/messages' } },
    titles: { PromptInputExample: 'With files and menus', PromptInputForm: 'Native form' },
  },
  keyboard: [
    [
      'Enter',
      'Sends, once your client entry runs the field. Enter that ends an input method’s composition only ends it.',
    ],
    ['Shift+Enter', 'Adds a new line.'],
    ['Tab', 'Reaches the field, the attach button, each file’s remove button, your controls and Send.'],
    ['Enter, Space on a remove button', 'Removes the file and moves focus to the next one, or to the attach button.'],
    ['Enter, Space on Send', 'Sends and moves focus to the cleared field.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The attach button is a label for a visually hidden file input, so it opens the browser's picker without a script
        and shows a focus ring.
      </li>
      <li>A status tells screen readers how many files are attached. Send stays disabled while the text is blank.</li>
    </List>
  ),
  forms: () => (
    <List>
      <li>
        It's a native form. With an <Code>action</Code>, the browser posts the text, the files and your controls' hidden
        inputs as multipart form data. <A to="docs/remix-components/">pending()</A> on the form marks it busy meanwhile.
      </li>
      <li>
        To send it yourself, hear the bubbling <Code>PromptInputSubmitEvent</Code> with{' '}
        <Code>onPromptInputSubmit()</Code> on the form or around it: call <Code>preventDefault()</Code>, read its{' '}
        <Code>text</Code>, <Code>files</Code> and <Code>formData()</Code>, and call its <Code>clear()</Code> once your
        app took the message. Until then the field keeps it, and what someone adds after the send stays.
      </li>
      <li>
        Each pick, removal, send or reset that changes the files is a bubbling <Code>PromptInputFilesChangeEvent</Code>{' '}
        with the next <Code>files</Code>. Cancel it with <Code>preventDefault()</Code> to refuse them, such as a file
        that's too large.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Typing and attaching work all along, and Enter adds a line. With an <Code>action</Code>, Send posts the form.
      Without one, Send stays disabled until the script runs, so a message typed early waits for your listener instead
      of going to the page's own URL. Text and files added before then stay.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>disabled</Code> on the Context turns off typing, attaching, removing and sending. On the Send button
        alone, such as while the agent answers, Enter still sends, so your listener decides and can say why.
      </li>
      <li>
        Without <Code>multiple</Code> on the file input, a new pick replaces the file. The input always holds the files
        of the Context, so the form sends what the chips show.
      </li>
      <li>
        Without a Context, <Code>promptInput()</Code>, <Code>promptInput.textarea()</Code> and{' '}
        <Code>promptInput.submit()</Code> make a plain native form, without files or events. Send posts it from the
        server's HTML. Enter sends only once your client entry hydrates the textarea.
      </li>
      <li>
        <Code>isSendKey()</Code> tells a send from an Enter that ends an input method's composition, also in Safari.
      </li>
    </List>
  ),
  replaces: [['lucide-react', 'The icons RemixCN draws itself, such as `PlusIcon` and `FileTextIcon`.']],
  related: ['model-selector', 'attachment', 'input-group', 'chat'],
})
