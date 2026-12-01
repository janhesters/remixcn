import * as examples from '../../../../../registry/examples/alert-dialog-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'alert-dialog',
  keywords: ['confirm', 'confirmation', 'modal', 'delete', 'destructive', 'alertdialog'],
  usage: `import { on } from 'remix/component'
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

<AlertDialog>
  <AlertDialogTrigger mix={buttonVariants({ variant: 'destructive' })}>Delete invoice</AlertDialogTrigger>
  <AlertDialogContent size="sm">
    <AlertDialogHeader>
      <AlertDialogTitle>Delete INV-0042?</AlertDialogTitle>
      <AlertDialogDescription>The invoice and its reminders go away for good.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive" mix={on('click', deleteInvoice)}>
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  usageNotes: () => (
    <P>
      The action runs your click handlers, then closes the dialog. Call <Code>preventDefault()</Code> in your handler to
      keep it open while the confirmation runs, and close it from its owner. It's built on <Code>Dialog</Code>, so its
      parts run inside your client entry too.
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
