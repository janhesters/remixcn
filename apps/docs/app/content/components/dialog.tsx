import * as examples from '../../../../../registry/examples/dialog-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'dialog',
  keywords: ['modal', 'popup', 'window', 'overlay', 'lightbox', 'showModal'],
  usage: `import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'

<dialog.Context>
  <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Edit customer</button>
  <dialog mix={dialog.content()}>
    <div mix={dialog.header()}>
      <h2 mix={dialog.title()}>Edit customer</h2>
      <p mix={dialog.description()}>Change the billing contact of Acme Labs.</p>
    </div>
    …
    <div mix={dialog.footer()}>
      <button mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
    </div>
    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
      <XIcon label="Close" />
    </button>
  </dialog>
</dialog.Context>`,
  usageNotes: () => (
    <P>
      You render each element and mix in its role. <Code>dialog.content()</Code> gives your <Code>{'<dialog>'}</Code>{' '}
      Dialog's look, and <Code>dialog.surface()</Code> none. Wrap a dialog that isn't modal in{' '}
      <Code>dialog.Portal</Code>. Name the corner close button and put it last, so focus starts on the first field.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: [
      'DialogCustomCloseButton',
      'DialogNoCloseButton',
      'DialogWithStickyFooter',
      'DialogScrollableContent',
      'DialogRtl',
    ],
    module: examples,
    exclude: ['DialogStartsOpen'],
    props: { DialogWithForm: { action: '/customers' } },
  },
  keyboard: [
    ['Enter, Space', 'Open the dialog from its trigger.'],
    ['Tab, Shift+Tab', 'Move through the dialog, and wrap inside a modal one.'],
    ['Escape', 'Closes the topmost dialog, and focus returns to its trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The dialog has the <Code>dialog</Code> role, named by its title and described by its description. A modal one
        makes the rest of the page inert and stops it scrolling.
      </li>
      <li>
        Focus moves to the first focusable element, or to <Code>initialFocus</Code>, and returns to the trigger, or a
        fallback when the trigger is gone. A dialog opened by touch focuses itself, so no virtual keyboard opens.
      </li>
      <li>
        Put long content in a scroll region of its own, with <Code>tabIndex={'{0}'}</Code>, a role and a name, so the
        title and footer stay in view and the keyboard can scroll it.
      </li>
      <li>A nested dialog closes first on Escape and on a press outside, and draws no second backdrop.</li>
    </List>
  ),
  forms: () => (
    <P>
      The dialog stays where you render it in the document, so fields inside it belong to the form around them, and its
      submit button sends them, also without a script.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders a closed <Code>{'<dialog>'}</Code> whose trigger and close buttons carry invoker commands. In
      browsers with invoker commands (Chrome and Edge 135, Firefox 144, Safari 26.2 and later), it opens, closes from
      its buttons and Escape, and submits its form before any script runs. In older browsers the trigger does nothing
      until the script runs. A dialog with <Code>defaultOpen</Code> renders open, as a dialog that isn't modal.
    </P>
  ),
})
