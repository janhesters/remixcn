import * as examples from '../../../../../registry/examples/drawer-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'drawer',
  keywords: ['bottom sheet', 'swipe', 'snap points', 'mobile', 'modal', 'gesture'],
  usage: `import { Button, buttonVariants } from '#remixcn/ui/button.tsx'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '#remixcn/ui/drawer.tsx'

<Drawer>
  <DrawerTrigger mix={buttonVariants({ variant: 'outline' })}>Pay invoice</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Pay INV-0042</DrawerTitle>
      <DrawerDescription>CHF 1,250.00 to Acme Labs, due on 30 November.</DrawerDescription>
    </DrawerHeader>
    …
    <DrawerFooter>
      <Button>Pay now</Button>
      <DrawerClose mix={buttonVariants({ variant: 'outline' })}>Cancel</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  usageNotes: () => (
    <P>
      <Code>DrawerContent</Code> renders a native <Code>{'<dialog>'}</Code>, as Dialog does, on an edge you pick with{' '}
      <Code>swipeDirection</Code>. Inside your client entry it follows the pointer: a swipe closes it, and{' '}
      <Code>snapPoints</Code> let it settle at several heights.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: [
      'DrawerSides',
      'DrawerWithSwipeHandle',
      'DrawerNested',
      'DrawerNonModal',
      'DrawerSnapPoints',
      'DrawerResponsive',
    ],
    module: examples,
    exclude: ['DrawerStartsOpen'],
    props: { DrawerWithForm: { action: '/payments' } },
  },
  keyboard: [
    ['Tab, Shift+Tab', 'Move through the drawer, and wrap inside a modal one.'],
    ['Escape', 'Closes it, and focus returns to its trigger.'],
    ['Enter, Space', 'Press a snap point button to move the drawer there.'],
  ],
  accessibility: () => (
    <List>
      <li>
        It has the <Code>dialog</Code> role, named by its title, with Dialog's focus, Escape and scroll lock.
      </li>
      <li>
        Every gesture has a button: a close button, and snap point buttons for snap points. Scrolling inside stays
        native until a region reaches the edge a swipe starts from.
      </li>
      <li>It slides with the motion tokens, so it appears at once for reduced motion.</li>
    </List>
  ),
  forms: () => <P>Fields inside it belong to the form around them, as in Dialog.</P>,
  withoutJavaScript: () => (
    <P>
      The server renders a closed <Code>{'<dialog>'}</Code> on its edge. In browsers with invoker commands it opens,
      slides in, closes from its buttons and Escape, and submits its form without a script. Gestures need the script,
      and snap point buttons stay disabled until it runs.
    </P>
  ),
  extras: () => <Toaster position="top-center" />,
})
