import * as examples from '../../../../../registry/examples/sheet-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'sheet',
  keywords: ['side panel', 'slide over', 'off-canvas', 'drawer', 'modal', 'side'],
  usage: `import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { sheet } from '#remixcn/ui/sheet.tsx'

<dialog.Context>
  <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Filters</button>
  <dialog mix={sheet.content({ side: 'left' })}>
    <div mix={sheet.header()}>
      <h2 mix={dialog.title()}>Filter invoices</h2>
      <p mix={dialog.description()}>Show only the invoices you need.</p>
    </div>
    …
    <div mix={sheet.footer()}>
      <button mix={[button({ variant: 'outline' }), dialog.close()]}>Done</button>
    </div>
    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sheet.close()]}>
      <XIcon label="Close" />
    </button>
  </dialog>
</dialog.Context>`,
  usageNotes: () => (
    <P>
      A sheet is Dialog's look along an edge: <Code>sheet.content()</Code> gives your <Code>{'<dialog>'}</Code> the
      panel, and its <Code>side</Code> picks top, right, bottom or left. Dialog's Context, trigger, close, title and
      description do the rest. <Code>sheet.close()</Code> puts your close button in the top corner, where it stays while
      the sheet scrolls; name it and put it last.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['SheetSides', 'SheetNoCloseButton', 'SheetRtl'],
    module: examples,
    props: { SheetWithForm: { action: '/profile' } },
  },
  keyboard: [
    ['Tab, Shift+Tab', 'Move through the sheet, and wrap inside it.'],
    ['Escape', 'Closes it, and focus returns to its trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        It has the <Code>dialog</Code> role, named by its title, and makes the rest of the page inert.
      </li>
      <li>It slides with the motion tokens, so it appears at once for reduced motion.</li>
    </List>
  ),
  forms: () => <P>Fields inside it belong to the form around them, as in Dialog.</P>,
  withoutJavaScript: () => (
    <P>As with Dialog, it opens and closes through invoker commands in browsers that have them.</P>
  ),
})
