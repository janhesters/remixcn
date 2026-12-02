import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import * as examples from '../../../../../registry/examples/sonner-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'sonner',
  keywords: ['toast', 'notification', 'toaster', 'sonner', 'promise', 'snackbar'],
  usage: `import { Toaster, toast } from '#remixcn/ui/sonner.tsx'

// Once, at the end of <body>:
<Toaster />

// From browser code, such as an event handler in your client entry:
toast('Event has been created', { description: 'Monday, January 3rd at 6:00pm' })
toast.success('Invoice paid')
toast('Event deleted', { action: { label: 'Undo', onClick: () => restore() } })`,
  usageNotes: () => (
    <P>
      Sonner keeps Sonner's <Code>Toaster</Code> and <Code>toast()</Code> names on top of RemixCN's{' '}
      <A to="docs/components/toast/">Toast</A>, so code written for shadcn's Sonner keeps its calls, and the toasts look
      and behave as Toast's. shadcn's own Sonner page now points to Toast; use Toast for new code, and Sonner when you
      move code that already calls <Code>toast()</Code>.
    </P>
  ),
  examples: {
    module: examples,
    descriptions: {
      SonnerBasic: 'A message, `toast()`.',
      SonnerWithDescription: 'A message with a description below it.',
    },
  },
  keyboard: [
    ['F6', 'Moves focus to the newest toast, and back.'],
    ['Escape', 'Closes the focused toast.'],
  ],
  accessibility: () => (
    <List>
      <li>The toasts are Toast's: a named region, hidden live regions for the announcements, and timers that pause.</li>
      <li>
        <Code>toast.custom()</Code> renders your content in the toast frame. Its text names the toast and is announced.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      As with Toast, the server renders the empty region and no toast, and <Code>toast()</Code> throws before the
      Toaster hydrates.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        An action's <Code>onClick</Code> runs, then the toast closes, unless it calls{' '}
        <Code>event.preventDefault()</Code>.
      </li>
      <li>
        <Code>toast.promise()</Code> shows loading, then success or error, in one toast. A Toaster with an{' '}
        <Code>id</Code> shows only the toasts sent to it with <Code>toasterId</Code>.
      </li>
    </List>
  ),
  replaces: [
    ['sonner', 'Sonner’s names on top of RemixCN’s Toast.'],
    ['next-themes', 'The theme tokens: toasts follow `data-theme` and the system’s light or dark scheme.'],
  ],
  related: ['toast'],
  extras: () => <Toaster />,
})
