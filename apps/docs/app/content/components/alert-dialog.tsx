import * as examples from '../../../../../registry/examples/alert-dialog-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'alert-dialog',
  keywords: ['confirm', 'confirmation', 'modal', 'delete', 'destructive', 'alertdialog'],
  usage: `import { clientEntry, on } from 'remix/component'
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
})`,
  usageNotes: () => (
    <P>
      An alert dialog is Dialog with the <Code>alertdialog</Code> role:{' '}
      <Code>{'<dialog.Context role="alertdialog">'}</Code> makes it modal and keeps it open on presses outside, and
      Dialog's trigger, close, title and description roles do the rest. <Code>alertDialog.content()</Code> gives your{' '}
      <Code>{'<dialog>'}</Code> its look. The action is a plain button, as in Base UI: it runs your click handlers and
      leaves the dialog open, so you control <Code>open</Code> and set it to <Code>false</Code> once the confirmation is
      done.
    </P>
  ),
  examples: { module: examples, props: { AlertDialogWithForm: { action: '/invoices/delete' } } },
  keyboard: [
    ['Tab, Shift+Tab', 'Move between the dialog’s buttons, and wrap inside it.'],
    ['Escape', 'Cancels and closes it.'],
    ['Enter, Space', 'Press the focused button. A key still held from before the action had focus doesn’t confirm.'],
  ],
  accessibility: () => (
    <List>
      <li>
        It's always modal, with the <Code>alertdialog</Code> role, named by its title and described by its description.
      </li>
      <li>
        Focus starts on its first <Code>dialog.close()</Code> button, the answer that changes nothing, unless you pass{' '}
        <Code>initialFocus</Code>. Before your script runs, the browser opens the dialog itself and focuses its first{' '}
        <Code>autofocus</Code> element, else its first focusable one, which may be the action or a link. So put{' '}
        <Code>autofocus</Code> on Cancel, as every example does.
      </li>
      <li>
        No press outside closes it unless you set <Code>disablePointerDismissal={'{false}'}</Code> on the Context, and
        it has no corner close button: the user answers with one of its buttons.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      An action that submits a real form posts to your server. So that Enter in a field doesn't confirm, render{' '}
      <Code>{'<button type="submit" disabled hidden />'}</Code> right before the action: it becomes the form's default
      button, which submits nothing, so only a press on the action submits.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Like Dialog, it opens and cancels through invoker commands in browsers that have them. The action carries no
      command, so without your code it confirms only as the submit button of a real form.
    </P>
  ),
})
