import * as examples from '../../../../../registry/examples/context-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'context-menu',
  keywords: ['right click', 'menu', 'long press', 'shift+f10', 'actions'],
  usage: `import { on } from 'remix/component'
import { menu } from '#remixcn/ui/context-menu.tsx'

<menu.Context>
  <div tabIndex={0} mix={menu.contextTrigger()}>
    Invoice INV-2041
  </div>
  <div mix={menu.content()}>
    <button mix={[menu.item(), on('click', open)]}>Open</button>
    <hr mix={menu.separator()} />
    <button mix={menu.item({ variant: 'destructive' })}>Delete</button>
  </div>
</menu.Context>`,
  usageNotes: () => (
    <P>
      <Code>menu</Code> here is <A to="docs/components/dropdown-menu/">Dropdown Menu</A>'s namespace with one more role:{' '}
      <Code>menu.contextTrigger()</Code> makes the element you render open the menu where you right-click inside it.
      Everything else, the items, groups, checkbox and radio items, submenus, keys and events, is the menu's, so its
      page documents them. A <Code>menu.trigger()</Code> button in the same <Code>menu.Context</Code> opens the same
      menu at itself, as the rows example shows. The mixins run inside your client entry.
    </P>
  ),
  examples: {
    // The reference's demo and examples come first, in its order, then RemixCN's own. With icons and
    // With groups stay for the links that name them, #example-with-icons and #example-with-groups.
    module: examples,
  },
  keyboard: [
    ['Shift+F10, Context Menu key', 'Open the menu at the focused element inside the area.'],
    ['Arrow keys, Home, End, letters', 'Move between items, as in Dropdown Menu.'],
    ['Enter, Space', 'Activate the item.'],
    ['Escape', 'Closes the menu, and focus returns to where it was.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A context menu is a shortcut: offer its actions somewhere visible too, since touch and assistive technology
        users may never find it. A <Code>menu.trigger()</Code> button beside the area opens the same menu, and the menu
        takes that button's text as its name. Without one, give the menu an <Code>aria-label</Code>.
      </li>
      <li>
        Give the area <Code>tabIndex={'{0}'}</Code>, or put focusable elements in it, so the keyboard can open the menu.
      </li>
      <li>A held touch opens it at the finger, in browsers that send the events for it.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      A right click shows the browser's own menu. A <Code>menu.trigger()</Code> button in the same{' '}
      <Code>menu.Context</Code> still opens the menu natively, so its actions stay in reach.
    </P>
  ),
})
