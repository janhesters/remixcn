import * as examples from '../../../../../registry/examples/popover-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'popover',
  keywords: ['popup', 'floating', 'dropdown panel', 'anchor', 'non-modal dialog', 'top layer'],
  usage: `import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#remixcn/ui/popover.tsx'

<Popover>
  <PopoverTrigger mix={buttonVariants({ variant: 'outline' })}>Payment terms</PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Payment terms</PopoverTitle>
      <PopoverDescription>Invoices are due 30 days after they are sent.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  usageNotes: () => (
    <P>
      The parts run inside your client entry and take your mixins. The content is a native <Code>popover</Code> in the
      top layer, placed beside its trigger with CSS anchor positioning, or measured where the browser lacks it.{' '}
      <Code>side</Code>, <Code>align</Code> and their offsets place it.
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
        The content is a dialog named by its title and described by its description.
      </li>
      <li>
        It isn't modal by default: the page stays usable beside it. <Code>modal</Code> keeps focus in it and its trigger
        and stops the page scrolling.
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
