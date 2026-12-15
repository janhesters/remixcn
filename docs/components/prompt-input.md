# Prompt Input

The field people type into to message an agent: your own native form around an Input Group with a textarea, an attach button, room for your controls such as the Model Selector menus, and a send button. Attached files show as Attachment chips above the text, each with a button that removes it. It's an AI Elements pattern, a recipe of RemixCN's Input Group, Attachment, Button and Model Selector with the `promptInput` mixins, and installs as `@remixcn/prompt-input`.

- Source: `registry/examples/prompt-input.tsx`, which exposes the mixins of `registry/lib/prompt-input-mixins.ts`. Needs `registry/ui/input-group.tsx`, `registry/ui/attachment.tsx`, `registry/ui/button.tsx`, `registry/ui/dropdown-menu.tsx`, `registry/examples/model-selector.tsx`, `registry/lib/icons.tsx`, `registry/lib/navigation.ts` and what they need.
- Examples: `PromptInputExample`, which handles the message in the browser, and `PromptInputForm`, which posts it, in the same file. Run them with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`prompt-input.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/prompt-input.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/prompt-input), and the [`prompt-input-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/prompt-input-demo.tsx) example.

## How it runs

| Part | Before the script runs, and without JavaScript | Once it runs |
| --- | --- | --- |
| The form | `method="post"`, multipart, to your `action` | Announces each message with `PromptInputSubmitEvent`, and posts it unless a listener calls `preventDefault()` |
| The textarea | `required`, so the browser keeps an empty message from being sent | Enter sends, Shift+Enter adds a line. Before that, both add a line |
| The attach button | A `<label>` for the native file input, which opens the browser's file picker | The same; picked files show as chips |
| The send button | With an `action`, a submit button. Without one, disabled, since only your listener can send | Disabled until there's text |
| Text and files added before hydration | Stay in the native controls | Remix replays their input and change events, so they show and send |

## Usage

```tsx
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
                    <button aria-label={`Remove ${file.name}`} mix={[attachment.action(), promptInput.remove(file)]}>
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
        <p mix={promptInput.status()}>{files.length > 0 ? `Files attached: ${files.length}` : ''}</p>
      </form>
    </promptInput.Context>
  )
})
```

You render the form and its controls, as the shadcn example composes them, and hold the files: `onPromptInputFilesChange()` hears each change as a bubbling, cancelable `PromptInputFilesChangeEvent`, and `files` on the Context gives them back. Any listener around the form may cancel the change too, so take it in a microtask, once the event is over. The field runs inside your client entry, as `PromptInputExample` does.

Handle the message with `onPromptInputSubmit()`, give the form an `action`, or both. With an `action`, the browser posts the text, the files and the hidden inputs of the controls inside to it as multipart form data, without a listener that cancels the event or before the script runs. `PromptInputForm` does that. Without an `action`, Send stays disabled until the script runs, so a message typed early waits for your listener instead of going to the page's own URL. With neither, the form has nowhere to send: once the script runs, Send posts to the page's own URL, as any form without an `action` does. Typing and attaching work all along.

A plain form needs no Context. Rendered on the server alone, without a client entry, Send posts it and Enter adds a line. Enter sends only once a client entry of yours renders the form and hydrates the textarea:

```tsx
<form method="post" action="/chat" mix={[promptInput(), pending()]}>
  <textarea name="prompt" aria-label="Message" mix={[inputGroup.control(), promptInput.textarea()]} />
  <button type="submit" aria-label="Send" mix={[button({ size: 'icon' }), promptInput.submit()]}>↑</button>
</form>
```

## API

### `promptInput.Context`

Holds what the parts share and renders nothing. `files` are the attached files when you hold them; leave it out and the Context keeps them. `disabled` turns off typing, attaching, removing and sending.

### `promptInput()`

On the `<form>`: the layout, `method="post"` and `enctype="multipart/form-data"` unless you write others, and the submit event. A blank message goes nowhere.

### `promptInput.textarea()`

On the `<textarea>`, after `inputGroup.control()`: once your client entry runs it, Enter sends. Until then, or without a client entry, Enter adds a line, and it's `required`.

### `promptInput.files()` and `promptInput.attach()`

On the `<input type="file">` and on the `<label>` right after it. The input is visually hidden and keeps keyboard focus, and the label opens the picker and shows the input's focus ring. `accept`, `multiple` and the name stay the input's own attributes. Without `multiple`, a new pick replaces the file.

### `promptInput.chips()`, `promptInput.chip()` and `promptInput.remove(file)`

The looks of the files' row and of one chip, and the button that removes a file.

### `promptInput.tools()`, `promptInput.submit()` and `promptInput.status()`

The room for your controls, the round send button, and a status only screen readers hear, where you say how many files are attached. `disabled` on the send button turns off Send alone, as AI Elements' Chat does while the agent answers: typing and attaching go on, and Enter still sends, so your listener decides and can say why.

### `onPromptInputSubmit()` and `PromptInputSubmitEvent`

The event carries `text`, `files`, `formData()` and `clear()`. `formData()` gives everything the form sends: the text, the files and the hidden inputs of your controls. `preventDefault()` keeps the browser from posting the form. Otherwise the browser builds that data itself, so only call `formData()` for a message you handle, or the form's `formdata` listeners run twice. `clear()` empties the text and the files, at once or once the send succeeded, and leaves your other controls. Text edited and files attached after the send stay.

### `onPromptInputFilesChange()` and `PromptInputFilesChangeEvent`

The event carries the next `files`. `preventDefault()` keeps the current ones.

### `isSendKey(event, composing)`

Whether a key press sends: Enter without Shift, and not while an input method composes (`isComposing`, `keyCode` 229, or your own flag).

### `PlusIcon`, `FileTextIcon`

The attach button's and the chips' icons.

## Behavior

- **Keyboard.** Once the script runs, Enter sends, Shift+Enter adds a new line. Enter that ends an input method's composition only ends it, also in Safari, which reports such an Enter as `keyCode` 229 after `compositionend`.
- **Files.** Each pick adds its files. Removing one moves focus to the next file's remove button, or to the attach button once none are left. The file input always holds the files the chips show, so a native post sends them. A status tells screen readers how many files are attached.
- **Sending.** Send stays disabled while the text is blank. The event's `clear()` empties the text and the files, which turns Send off. Enter leaves focus in the textarea, and a send from the Send button moves focus there, so it never drops onto the page.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `<form onSubmit>` around `InputGroup` and `InputGroupTextarea` | `<form mix={promptInput()}>` in `promptInput.Context`, with `inputGroup()` and `promptInput.textarea()` inside | A native form, also without JavaScript |
| Attach `InputGroupButton` that clicks a hidden file input | `promptInput.files()` on the file input and `promptInput.attach()` on its `<label>`, with `button()`'s look | Opens the picker without a script; the input keeps keyboard focus and draws its ring on the label |
| Attachment chips in a `block-start` addon, each with a remove button | Your chips with `attachment({ size: 'sm' })`, `promptInput.chip()` and `promptInput.remove(file)` | Fixed-width chips, so they line up. Attachment keeps a short name's remove button beside it at its natural width too |
| The files in React state | `files` on the Context and `onPromptInputFilesChange()` | Cancel the event to keep the files |
| Enter versus Shift+Enter with `requestSubmit()` | `promptInput.textarea()`, through `isSendKey()` | Adds the input method checks |
| `disabled={!canSend}` on send | `promptInput.submit()`, once the script runs | Before that, `required` on the textarea, and Send disabled without an `action` |
| Model and effort menus before the send button | Your controls in `promptInput.tools()` | Model Selector's menus fit there |
| AI SDK `sendMessage({ text, files })` | `onPromptInputSubmit()` with `text`, `files`, `formData()` and `clear()` | You send it |

## Accessibility checks

Automated, in Chromium and Firefox here, and WebKit in CI:

- Enter sends and Shift+Enter adds a line, with real typing; Enter on the Send button sends and moves focus to the cleared textarea; an input method composition in Chromium commits with Enter and sends nothing.
- The attach button opens the browser's file picker, also without JavaScript; it's reached with Tab and shows a focus ring.
- Removing files with Enter and Space moves focus to the next file, then to the attach button.
- The native form posts the text, the files and the model, with and without a client entry; an empty message isn't sent.
- Text and files added before the script runs stay and send once it does; a press on Send before then sends nothing without an `action`.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes.
- The page fits 320px without scrolling sideways, also with text at 200%, with long file names, and the buttons swap sides in right-to-left text.

Not checked, so not claimed: screen readers, IME in Firefox and WebKit, Safari itself and Windows forced colors. This isn't an accessibility certification.
