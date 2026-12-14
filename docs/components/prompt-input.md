# Prompt Input

The field people type into to message an agent: a native form around an Input Group with a textarea, an attach button, room for your own controls such as the Model Selector menus, and a send button. Attached files show as Attachment chips above the text, each with a button that removes it. It's an AI Elements pattern, a recipe of RemixCN's Input Group, Attachment, Button and Model Selector, and installs as `@remixcn/prompt-input`.

- Source: `registry/examples/prompt-input.tsx`. Needs `registry/ui/input-group.tsx`, `registry/ui/attachment.tsx`, `registry/ui/button.tsx`, `registry/examples/model-selector.tsx`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and what they need.
- Examples: `PromptInputExample`, which handles the message in the browser, and `PromptInputForm`, which posts it, in the same file. Run them with `bun run composer-examples` (http://localhost:4523/), and `bun run capture:composer-examples` writes the screenshots in `docs/images/composer/`.
- Upstream: shadcn/ui's AI Elements [`prompt-input.mdx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/prompt-input.mdx), its [docs](https://ui.shadcn.com/docs/ai-elements/base/prompt-input), and the [`prompt-input-demo.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/prompt-input-demo.tsx) example.

## How it runs

| Part | Before the script runs, and without JavaScript | Once it runs |
| --- | --- | --- |
| The form | `method="post"`, multipart, to your `action` | Calls your `onSubmit` instead, when you give one |
| The textarea | `required`, so the browser keeps an empty message from being sent | Enter sends, Shift+Enter adds a line |
| The attach button | A `<label>` for the native file input, which opens the browser's file picker | The same; picked files show as chips |
| The send button | With an `action`, a submit button. Without one, disabled, since only your `onSubmit` can send | Disabled until there's text |
| Text and files added before hydration | Stay in the native controls | Remix replays their input and change events, so they show and send |

## Usage

```tsx
import { ModelEffortSelector, ModelSelector } from '#remixcn/components/model-selector.tsx'
import { PromptInput } from '#remixcn/components/prompt-input.tsx'

<PromptInput
  accept="image/*,.pdf,.txt"
  onSubmit={({ text, files, formData }) => {
    sendMessage({ text, files, model: formData.get('model') })
  }}
>
  <ModelSelector providers={providers} name="model" />
  <ModelEffortSelector name="effort" defaultValue="medium" />
</PromptInput>
```

Prompt Input runs inside your client entry, as `PromptInputExample` does. It isn't one itself: an entry's props must serialize to JSON, so it couldn't take your `onSubmit` or your controls.

Give it `onSubmit`, an `action`, or both. With an `action`, the browser posts the text, the files and the hidden inputs of the controls inside to it as multipart form data, without `onSubmit` or before the script runs. `PromptInputForm` does that. Without an `action`, Send stays disabled until the script runs, so a message typed early waits for your `onSubmit` instead of going to the page's own URL. With neither, the form has nowhere to send: once the script runs, Send posts to the page's own URL, as any form without an `action` does. Typing and attaching work all along.

## API

### `PromptInput`

- `onSubmit(message, event)`: gets `{ text, files, formData }` once someone sends. The field clears afterwards; return `false` to keep the text and the files, such as when the send failed.
- `action`: where the form posts without `onSubmit`. Give it or `onSubmit`: with neither, a hydrated form posts to the page's own URL.
- `name` and `filesName`: the field names of the text and the files, `text` and `files` by default.
- `accept` and `multiple`: as on the file input. With `multiple={false}`, a new pick replaces the file.
- `defaultValue`, `placeholder`, `disabled`: as usual. `disabled` turns off typing, attaching, removing and sending.
- `sendDisabled`: turns off Send alone, as AI Elements' Chat does while the agent answers. Typing and attaching go on, and Enter still submits, so your `onSubmit` decides and can say why.
- `labels`: your own words for `message`, `attach`, `send`, `remove(name)`, `attached(count)` and `files`.
- `children`: your controls between the attach and send buttons.

### `isSendKey(event, composing)`

Whether a key press sends: Enter without Shift, and not while an input method composes (`isComposing`, `keyCode` 229, or your own flag).

### `PlusIcon`, `FileTextIcon`

The attach button's and the chips' icons.

## Behavior

- **Keyboard.** Enter sends, Shift+Enter adds a new line. Enter that ends an input method's composition only ends it, also in Safari, which reports such an Enter as `keyCode` 229 after `compositionend`.
- **Files.** Each pick adds its files. Removing one moves focus to the next file's remove button, or to the attach button once none are left. The file input always holds the files the chips show, so a native post sends them. A status tells screen readers how many files are attached.
- **Sending.** Send stays disabled while the text is blank. A send clears the text and the files, which turns Send off. Enter leaves focus in the textarea, and a send from the Send button moves focus there, so it never drops onto the page.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `<form onSubmit>` around `InputGroup` and `InputGroupTextarea` | `PromptInput` | A native form, also without JavaScript |
| Attach `InputGroupButton` that clicks a hidden file input | A `<label>` styled as the button, for a visually hidden file input | Opens the picker without a script; the input keeps keyboard focus and draws its ring on the label |
| Attachment chips in a `block-start` addon, each with a remove button | The same, with `attachment({ size: 'sm' })` | Fixed-width chips, so they line up. Attachment keeps a short name's remove button beside it at its natural width too |
| Enter versus Shift+Enter with `requestSubmit()` | The same, through `isSendKey()` | Adds the input method checks |
| `disabled={!canSend}` on send | The same, once the script runs | Before that, `required` on the textarea, and Send disabled without an `action` |
| Model and effort menus before the send button | `children` | Model Selector's menus fit there |
| AI SDK `sendMessage({ text, files })` | `onSubmit({ text, files, formData })` | You send it |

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
