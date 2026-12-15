import { Toaster } from '../../../../../registry/ui/toast.tsx'
import * as examples from '../../../../../registry/examples/toast-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toast',
  keywords: ['notification', 'snackbar', 'alert', 'message', 'promise', 'undo', 'toaster'],
  usage: `import { on } from 'remix/component'
import { button } from '#remixcn/ui/button.tsx'
import { Toaster, toastManager } from '#remixcn/ui/toast.tsx'

// Once, at the end of <body>:
<Toaster />

// In your client entry:
<button
  mix={[button(), on('click', () => {
    let id = toastManager.add({
      title: 'Invoice archived',
      description: 'INV-0042 moved to the archive.',
      actionProps: { children: 'Undo', mix: [on('click', () => toastManager.close(id))] },
    })
  })]}
>
  Archive
</button>`,
  usageNotes: () => (
    <>
      <P>
        Render the <Code>Toaster</Code> once, as the last child of <Code>{'<body>'}</Code>. It's a client entry, so it
        hydrates on its own. Then show, update and close toasts from browser code with its shared{' '}
        <Code>toastManager</Code>: <Code>add()</Code>, <Code>update()</Code>, <Code>close()</Code> and{' '}
        <Code>promise()</Code>, which follows a task in one toast.
      </P>
      <P>
        To render the toasts yourself, create a manager with <Code>createToastManager()</Code> in your client entry,
        update on its <Code>change</Code> event, and mix the roles into your own elements:{' '}
        <Code>toast.viewport({'{ manager }'})</Code> on a <Code>{'<section>'}</Code>, <Code>toast.item(t)</Code> on an
        element per item of <Code>manager.items</Code>, keyed by its id, and <Code>toast.title()</Code>,{' '}
        <Code>toast.description()</Code>, <Code>toast.action()</Code> and <Code>toast.close()</Code> on its parts, each
        given the toast's <Code>{'{ type }'}</Code> for its <Code>data-type</Code>, as the Own viewport example shows.
        Its <Code>close</Code> and <Code>remove</Code> events say when a toast starts to close and when it left. Code
        written for shadcn's Sonner uses <A to="docs/components/sonner/">Sonner</A>, which keeps Sonner's names on top
        of Toast.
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
        The viewport is a region named with its hotkey, “Notifications (F6)”. Once its script runs, it adds two hidden
        live regions beside it, and announces each toast's title and description there, polite or assertive by{' '}
        <Code>priority</Code>, so the buttons aren't read out and a render never repeats one.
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
      The server renders the empty, named region and no toast: a manager refuses toasts until a viewport in the browser
      shows them, so nothing about one request reaches another. Before the viewport hydrates, <Code>add()</Code> throws.
      Toasts need JavaScript: a message the user must see without a script belongs in the page, such as an{' '}
      <A to="docs/components/alert/">Alert</A>.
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
        Deduplicated example shows. Past the manager's <Code>limit</Code>, 3 by default, older toasts are hidden and
        inert until newer ones close.
      </li>
      <li>
        A modal dialog makes everything outside it inert, toasts included. Render the viewport outside any element with
        a <Code>transform</Code>, which would move its fixed box. Once the last viewport of a manager goes away, its
        toasts leave with a <Code>remove</Code> event each and no <Code>close</Code>.
      </li>
    </List>
  ),
  replaces: [['@base-ui/react', 'Toast’s manager and the role mixins of its parts, after Base UI’s anatomy.']],
  related: ['sonner', 'alert', 'button'],
  extras: () => <Toaster />,
})
