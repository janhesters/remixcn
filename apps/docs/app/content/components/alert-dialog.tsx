import * as examples from '../../../../../registry/examples/alert-dialog-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'alert-dialog',
  keywords: ['confirm', 'confirmation', 'modal', 'delete', 'destructive', 'alertdialog'],
  usage: `import { clientEntry, on } from 'remix/component'
import type { Handle } from 'remix/component'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '#remixcn/ui/alert-dialog.tsx'
import { buttonVariants } from '#remixcn/ui/button.tsx'

export const DeleteInvoice = clientEntry(import.meta.url, function DeleteInvoice(handle: Handle) {
  let open = false
  let setOpen = (next: boolean) => void ((open = next), handle.update())

  return () => (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger mix={buttonVariants({ variant: 'destructive' })}>Delete invoice</AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete INV-0042?</AlertDialogTitle>
          <AlertDialogDescription>The invoice and its reminders go away for good.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            mix={on('click', async () => {
              await deleteInvoice()
              setOpen(false)
            })}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
})`,
  usageNotes: () => (
    <P>
      The action is a plain button, as in Base UI: it runs your click handlers and leaves the dialog open, so you decide
      when it closes. Control it with <Code>open</Code> and <Code>onOpenChange</Code>, and set <Code>open</Code> to{' '}
      <Code>false</Code> once the confirmation is done. It's built on <Code>Dialog</Code>, so its parts run inside your
      client entry too.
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
      <li>Focus starts on the cancel button, the answer that changes nothing.</li>
      <li>
        No press outside closes it unless you set <Code>disablePointerDismissal={'{false}'}</Code>, and it has no corner
        close button: the user answers with one of its buttons.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      An action that submits a real form posts to your server. Enter in a field doesn't confirm: a hidden, disabled
      submit button before the action becomes the form's default button, so only a press on the action submits.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Like Dialog, it opens and cancels through invoker commands in browsers that have them. The action carries no
      command, so without your code it confirms only as the submit button of a real form.
    </P>
  ),
})
