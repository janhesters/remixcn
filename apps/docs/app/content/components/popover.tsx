import * as examples from '../../../../../registry/examples/popover-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'popover',
  keywords: ['popup', 'floating', 'dropdown panel', 'anchor', 'non-modal dialog', 'top layer'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { popover } from '#remixcn/ui/popover.tsx'

<popover.Context>
  <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Payment terms</button>
  <popover.Portal>
    <div mix={popover.content({ align: 'start' })}>
      <h2 mix={popover.title()}>Payment terms</h2>
      <p mix={popover.description()}>Invoices are due 30 days after they are sent.</p>
      <button mix={[button({ variant: 'outline', size: 'sm' }), popover.close()]}>Close</button>
    </div>
  </popover.Portal>
</popover.Context>`,
  usageNotes: () => (
    <P>
      You render each element and give it its role with <Code>mix</Code>; <Code>popover.Context</Code> holds the state
      they share and renders nothing. The content is a native <Code>popover</Code> in the top layer, placed beside its
      trigger with CSS anchor positioning, or measured where the browser lacks it. <Code>side</Code>, <Code>align</Code>{' '}
      and their offsets place it. <Code>onPopoverOpenChange()</Code> hears each change it asks for.
    </P>
  ),
  examples: { module: examples },
  keyboard: [
    ['Enter, Space', 'Open it from its trigger. Focus moves inside.'],
    ['Escape', 'Closes it, and focus returns to the trigger.'],
    ['Tab', 'Moves through it. Focus leaving it and its trigger closes it, unless it’s modal.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger has <Code>aria-haspopup="dialog"</Code>, <Code>aria-controls</Code> and <Code>aria-expanded</Code>.
        The content is a dialog named by its title and described by its description, or by a label of your own.
      </li>
      <li>
        It isn't modal by default: the page stays usable beside it. <Code>modal</Code> on the Context keeps focus in it
        and its trigger and stops the page scrolling.
      </li>
      <li>A nested popover closes first on Escape.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Until it runs, the trigger opens the popover natively with <Code>popovertarget</Code>, and its close button closes
      it the same way. The browser shows it in the middle of the screen, not beside its trigger, and Escape or a press
      elsewhere closes it.
    </P>
  ),
})
