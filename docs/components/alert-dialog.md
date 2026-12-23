# Alert Dialog

A modal dialog that interrupts with something important and waits for an answer. It's Dialog's `alertdialog` look: `<dialog.Context role="alertdialog">` and Dialog's roles run it, so `dialog.md` describes how it runs, its focus and its dismissal.

- Source: `registry/ui/alert-dialog.tsx`. Needs `registry/ui/dialog.tsx`, `registry/lib/focus-scope.ts`, `styles.ts` and `theme.css`.
- Examples: `registry/examples/alert-dialog-example.tsx`. Run them with `bun run dialog-examples`.
- Upstream: shadcn/ui [`alert-dialog.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/alert-dialog.tsx), its [docs](https://ui.shadcn.com/docs/components/base/alert-dialog), and [Base UI Alert Dialog](https://base-ui.com/react/components/alert-dialog.md).

## Usage

```tsx
import { clientEntry, on } from 'remix/component'
import type { Handle } from 'remix/component'
import { alertDialog } from '#remixcn/ui/alert-dialog.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog, onDialogChange } from '#remixcn/ui/dialog.tsx'

export const DeleteInvoice = clientEntry(import.meta.url, function DeleteInvoice(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <dialog.Context role="alertdialog" open={open}>
      <button mix={[button({ variant: 'destructive' }), dialog.trigger()]}>Delete invoice</button>
      <dialog mix={[alertDialog.content({ size: 'sm' }), onDialogChange((event) => setOpen(event.open))]}>
        <div mix={alertDialog.header()}>
          <h2 mix={dialog.title()}>Delete INV-0042?</h2>
          <p mix={dialog.description()}>The invoice and its reminders go away for good.</p>
        </div>
        <div mix={alertDialog.footer()}>
          <button autofocus mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
          <button
            mix={[
              button({ variant: 'destructive' }),
              alertDialog.action(),
              on('click', async () => {
                await deleteInvoice()
                setOpen(false)
              }),
            ]}
          >
            Delete
          </button>
        </div>
      </dialog>
    </dialog.Context>
  )
})
```

## How it answers

- It's always modal, with the `alertdialog` role, a name from its title and a description from its description.
- **Cancel** is your button with `dialog.close()`. It closes the dialog with the reason `close-press` and carries the native close command, so it works before any script runs. **Escape** cancels too, with `escape-key`.
- **The action** confirms, and you decide when the dialog closes. It's your button with `alertDialog.action()`, a plain button as in Base UI: it runs your click handlers and leaves the dialog open. Control the dialog with the Context's `open` and `onDialogChange()`, and set `open` to `false` once the confirmation is done, as every example does, or keep it open while the work runs. It carries no native command, so it never confirms without your code, unless you make it a submit button of a real form, which then posts to your server; close the dialog from the form's `submit`, as `AlertDialogWithForm` does.
- **Earlier copies:** before #909 the action closed the dialog itself with the reason `action-press`, unless a handler called `preventDefault()`. An owner that relied on that now closes it from the action's handler. `action-press` stays a `DialogChangeReason`, so code that compares with it still type-checks, but no RemixCN part reports it.
- **No press outside closes it** by default. `disablePointerDismissal={false}` on the Context allows it. It stays modal whatever `modal` says.
- **Focus starts on the cancel button**, its first enabled `dialog.close()` button, the answer that changes nothing, also when a link in the description comes first. `initialFocus` names another.
- **Put `autofocus` on Cancel.** Before your script runs, or without one, the browser opens the dialog itself and focuses its first `[autofocus]` element, else its first focusable one, which may be the action or a link in the description. A mixin on the `<dialog>` can't mark its child in the server's HTML, so the attribute is yours. Every example has it, and the browser's focus then matches the script's.
- **A held key doesn't confirm.** Enter or Space that is still repeating from a press before the action had focus, such as the Enter that opened the dialog, doesn't press the action.
- **Enter in a field doesn't confirm.** In a form, Enter in a field submits the form through its default button, its first submit button, as if the user pressed it. So render `<button type="submit" disabled hidden />` right before a submit action, with the same `form` attribute, and it becomes the default button. A mixin can't render an element beside its own, so the guard is yours. The HTML standard has a disabled default button submit nothing, so this holds in the server's HTML too, before any script runs and without one. The user presses the action itself to confirm. `AlertDialogWithForm` shows it.
- It has no corner close button: the user answers with one of its buttons.

## API

### `dialog.Context` with `role="alertdialog"`

Dialog's Context: `open`, `defaultOpen` and `disablePointerDismissal`, which defaults to `true` for this role. The role keeps the dialog modal and gives the native dialog `role="alertdialog"`. Its changes are Dialog's `DialogChangeEvent` and `DialogChangeCompleteEvent`, which `onDialogChange()` and `onDialogChangeComplete()` hear on the dialog.

### `alertDialog.content(options?)`

`dialog.surface()` with Alert Dialog's look, in the middle of the screen, on your `<dialog>`, with `data-slot="alert-dialog-content"` and `data-size`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'default' \| 'sm'` | `'default'` | `sm` stays 20rem wide and puts the two answers side by side. `default` grows to 24rem from 40rem, where its text and media align to the start |
| `initialFocus` | as on `dialog.surface()` | The first enabled `dialog.close()` button that isn't in a corner, else the first `[autofocus]` or tabbable element | |
| `finalFocus` | as on `dialog.surface()` | The trigger that opened it | |

### `alertDialog.action()`

Makes your button the answer that confirms: `data-slot="alert-dialog-action"` when no look named the slot first, and the held-key guard. Give it a look with `button()`. It keeps your `type`, so `type="submit"` posts the answer in a form.

### `alertDialog.header()`, `alertDialog.media()`, `alertDialog.footer()`

Look mixins. The header is a centered grid that aligns to the start in a wide default alert dialog, places the title beside the media there and balances the description's lines. The media holds your icon or image above the title, or beside the text in a wide default alert dialog. The footer is a column on a narrow screen, a row at the end from 40rem, and two equal columns in a small alert dialog. The title and the description are Dialog's `dialog.title()` and `dialog.description()`; the alert dialog sets the title's line height through `--dialog-title-line-height`.

`AlertDialogSize` and `AlertDialogContentOptions` are the types.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `AlertDialog` on Base UI's `AlertDialog.Root` | `dialog.Context` with `role="alertdialog"` | Dialog's Context props; the role keeps it modal |
| Base UI: no dismissal by outside presses | `disablePointerDismissal` defaults to `true` for the role | It can be turned off, since the brief keeps outside presses off by default |
| `AlertDialogTrigger` | Your button with `dialog.trigger()` | |
| `AlertDialogPortal`, `AlertDialogOverlay` | The top layer and the native `::backdrop` | As for Dialog |
| `AlertDialogContent` with `size` | `alertDialog.content({ size })` on your `<dialog>` | `data-size` on the dialog |
| `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogMedia` | `alertDialog.header()`, `footer()`, `media()` | |
| `AlertDialogTitle`, `AlertDialogDescription` | `dialog.title()`, `dialog.description()` | The header places and wraps them |
| `AlertDialogCancel` on `AlertDialog.Close` with `render={<Button />}` | Your button with `button({ variant: 'outline' })` and `dialog.close()` | The native close command |
| `AlertDialogAction`, a plain `Button` | Your button with `button()` and `alertDialog.action()` | It leaves the dialog open, as shadcn's base action does (#909). Your handler confirms, and your owner closes it through `open`; `onDialogChange()` then hears only cancels and dismissals |
| — | A held key doesn't press the action | So the Enter that opened the dialog can't confirm it |
| — | Enter in a field doesn't submit through the action | Your hidden, disabled submit button comes first in the form, so the browser's implicit submission presses nothing. `AlertDialogWithForm` shows it |
| `group/alert-dialog-content` and `has-data-[slot=alert-dialog-media]` classes | Each part's own rule reacts to `[data-slot="alert-dialog-content"][data-size]` on its ancestor, and the header to `:has([data-slot="alert-dialog-media"])`. The header sets only the title's column and the description's wrapping, which their own rules leave alone | AGENTS.md "Layers and overrides" |
| `text-left` | `text-align: start` | So right-to-left text aligns to the right |
| Docs: the lead demo, Basic, Small, Media, Small with Media, Destructive, RTL | `AlertDialogDemo`, `AlertDialogBasic`, `AlertDialogSmall`, `AlertDialogWithMedia`, `AlertDialogSmallWithMedia`, `AlertDialogDestructive`, `AlertDialogRtl` | shadcn's triggers, such as Show Dialog, and its text, in its order (#235). Each controls `open` and closes on its action, where shadcn's stays open. The destructive example also says in a status whether the chat was deleted or kept |
| Example file: In Dialog | `AlertDialogInDialog` | |
| — | `AlertDialogWithForm` | An action that posts a form with a field |

### Where it looks different from shadcn

- **It keeps a 1rem margin on a 320px screen.** shadcn's `max-w-xs` is 20rem, the whole width of that screen.
- **The destructive media's red** mixes in a quarter of the text color, as the destructive Button does, so the icon stays visible on its tint.
- The edge is a 1px border, which forced colors keep, so the panel is 2px taller than shadcn's. Motion and long content follow Dialog: see `dialog.md`.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit, besides Dialog's:

- The server renders the `alertdialog` role, its name and description, a cancel button with the native close command and an action without one.
- Focus starts on the cancel button, also when a link comes first in the description.
- Only the action confirms. Cancel, Escape and closing never do, and neither does a held Enter that opened the dialog nor Enter in a field of the action's form, with a real keyboard, also without JavaScript. Pressing the action posts the form.
- Presses outside don't close it unless allowed, and it stays modal when the Context asks otherwise. A confirmation keeps it open until its owner closes it.
- Focus skips a disabled cancel button and a nested dialog's close button, and `initialFocus` replaces the default.
- Browser tests mount `alertDialog.action()`, `content()`, `header()`, `media()` and `footer()` on plain elements, from the server's HTML, and remove them again.
- Escape closes only the alert dialog when it opened from a dialog, and focus returns to its trigger.
- The media sits beside the text in a wide default alert dialog and above it in a small one.
- axe-core finds no violation with the alert dialog open, in both themes. It fits 320px, also with text at 200%.

Not checked: screen readers, Safari itself, and Windows forced colors, as for Dialog. This isn't an accessibility certification.
