import * as examples from '../../../../../registry/examples/sheet-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'sheet',
  keywords: ['side panel', 'slide over', 'off-canvas', 'drawer', 'modal', 'side'],
  usage: `import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#remixcn/ui/sheet.tsx'

<Sheet>
  <SheetTrigger mix={buttonVariants({ variant: 'outline' })}>Filters</SheetTrigger>
  <SheetContent side="left">
    <SheetHeader>
      <SheetTitle>Filter invoices</SheetTitle>
      <SheetDescription>Show only the invoices you need.</SheetDescription>
    </SheetHeader>
    …
    <SheetFooter>
      <SheetClose mix={buttonVariants({ variant: 'outline' })}>Done</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
  usageNotes: () => (
    <P>
      A sheet is a Dialog that slides in from an edge: <Code>side</Code> picks top, right, bottom or left. It has
      Dialog's parts, state and events, and runs inside your client entry.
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
