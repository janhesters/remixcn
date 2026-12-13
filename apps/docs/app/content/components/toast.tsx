import { Toaster } from '../../../../../registry/ui/toast.tsx'
import * as examples from '../../../../../registry/examples/toast-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toast',
  keywords: ['notification', 'snackbar', 'alert', 'message', 'promise', 'undo', 'toaster'],
  usage: `import { on } from 'remix/component'
import { button } from '#remixcn/ui/button.tsx'
import { Toaster, toast } from '#remixcn/ui/toast.tsx'

// Once, at the end of <body>:
<Toaster />

// In your client entry:
<button
  mix={[button(), on('click', () => {
    let id = toast.add({
      title: 'Invoice archived',
      description: 'INV-0042 moved to the archive.',
      actionProps: { children: 'Undo', mix: [on('click', () => toast.close(id))] },
    })
  })]}
>
  Archive
</button>`,
  usageNotes: () => (
    <>
      <P>
        Render the <Code>Toaster</Code> once, as the last child of <Code>{'<body>'}</Code>. It's a client entry, so it
        hydrates on its own. Then show, update and close toasts from browser code with the shared <Code>toast</Code>{' '}
        manager: <Code>toast.add()</Code>, <Code>toast.update()</Code>, <Code>toast.close()</Code> and{' '}
        <Code>toast.promise()</Code>, which follows a task in one toast.
      </P>
      <P>
        To build your own list, compose <Code>ToastProvider</Code>, <Code>ToastViewport</Code> and a <Code>Toast</Code>{' '}
        with its parts for each toast, as Base UI's anatomy does and the Own provider example shows. Code written for
        shadcn's Sonner uses <A to="docs/components/sonner/">Sonner</A>, which keeps Sonner's names on top of Toast.
      </P>
    </>
  ),
  examples: { module: examples },
  keyboard: [
    ['F6', 'Moves focus to the newest toast, and back to where it was. The viewport’s hotkey prop changes it.'],
    ['Tab, Shift+Tab', 'Move through a toast’s action and close buttons.'],
    ['Escape', 'Closes the focused toast; focus moves to the next toast or back to where it was.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The viewport is a region named with its hotkey, “Notifications (F6)”. Announcements go to two hidden live
        regions beside it, polite or assertive by <Code>priority</Code>, so the buttons aren't read out and a render
        never repeats one.
      </li>
      <li>
        A toast pauses its timer while the pointer is over the stack or presses a toast, while keyboard focus is in it,
        and while the page is hidden. Give a toast someone must act on <Code>timeout: 0</Code>, which keeps it until
        it's closed (WCAG 2.2.1).
      </li>
      <li>The type is said in text, not only by the icon's color.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the empty region and its live regions, and no toast: the managers refuse toasts there, so
      nothing about one request reaches another. Before the Toaster hydrates, <Code>toast.add()</Code> throws. A message
      the user must see without a script belongs in the page, such as an <A to="docs/components/alert/">Alert</A>.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        <Code>toast.promise()</Code> shows its loading toast at once, then success or error in its place. Loading toasts
        stay until the task settles.
      </li>
      <li>
        The same <Code>id</Code> updates one toast instead of stacking copies, and restarts its timer, as the
        Deduplicated example shows. Past the provider's <Code>limit</Code>, 3 by default, older toasts are hidden and
        inert until newer ones close.
      </li>
      <li>
        A modal dialog makes everything outside it inert, toasts included. Render the Toaster outside any element with a{' '}
        <Code>transform</Code>, which would move its fixed box.
      </li>
    </List>
  ),
  replaces: [['@base-ui/react', 'Toast’s own store, manager and parts, with Base UI’s anatomy and names.']],
  related: ['sonner', 'alert', 'button'],
  extras: () => <Toaster />,
})
