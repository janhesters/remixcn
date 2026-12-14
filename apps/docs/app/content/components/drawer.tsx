import * as examples from '../../../../../registry/examples/drawer-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'drawer',
  keywords: ['bottom sheet', 'swipe', 'snap points', 'mobile', 'modal', 'gesture'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { drawer } from '#remixcn/ui/drawer.tsx'

<drawer.Context>
  <button mix={[button({ variant: 'outline' }), drawer.trigger()]}>Pay invoice</button>
  <dialog mix={drawer.content({ side: 'bottom' })}>
    <div mix={drawer.handle()} />
    <div mix={drawer.body()}>
      <div mix={drawer.header()}>
        <h2 mix={drawer.title()}>Pay INV-0042</h2>
        <p mix={drawer.description()}>CHF 1,250.00 to Acme Labs, due on 30 November.</p>
      </div>
      …
      <div mix={drawer.footer()}>
        <button mix={button()}>Pay now</button>
        <button mix={[button({ variant: 'outline' }), drawer.close()]}>Cancel</button>
      </div>
    </div>
  </dialog>
</drawer.Context>`,
  usageNotes: () => (
    <>
      <P>
        <Code>drawer.content()</Code> makes your <Code>{'<dialog>'}</Code> a drawer on the edge its <Code>side</Code>{' '}
        picks, with Dialog's focus, Escape and scroll lock. <Code>drawer.Context</Code> holds its open state and snap
        point. Inside your client entry the drawer follows the pointer: a swipe toward its edge closes it, and the
        Context's <Code>snapPoints</Code> let it settle at several heights.
      </P>
      <P>
        Put <Code>drawer.handle()</Code> first, if you show one, then <Code>drawer.body()</Code> with everything else:
        the column that scrolls and keeps its content in view at every snap point. A mouse or pen drags from the handle
        and selects text in the body; touch drags from anywhere. <Code>drawer.snapPoint({'{ value }'})</Code> makes a
        button move the drawer to a snap point. To control it, pass <Code>open</Code> or <Code>snapPoint</Code> and
        render what <Code>onDialogChange()</Code> and <Code>onDrawerSnapChange()</Code> propose; call{' '}
        <Code>preventDefault()</Code> to refuse a change.
      </P>
    </>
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
    ['Enter, Space', 'Press a drawer.snapPoint() button to move the drawer there.'],
  ],
  accessibility: () => (
    <List>
      <li>
        It has the <Code>dialog</Code> role, named by its title, with Dialog's focus, Escape and scroll lock.
      </li>
      <li>
        Every gesture has a button: a close button, and <Code>drawer.snapPoint()</Code> buttons for snap points, which
        say the active one with <Code>aria-pressed</Code>. The handle is decorative and hidden from assistive
        technology. Scrolling inside stays native until a region reaches the edge a swipe starts from.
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
