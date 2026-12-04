import * as examples from '../../../../../registry/examples/context-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'context-menu',
  keywords: ['right click', 'menu', 'long press', 'shift+f10', 'actions'],
  usage: `import { on } from 'remix/component'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '#remixcn/ui/context-menu.tsx'

<ContextMenu>
  <ContextMenuTrigger tabIndex={0}>Invoice INV-2041</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem mix={on('click', open)}>Open</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  usageNotes: () => (
    <P>
      The menu opens where you right-click inside its area. Inside, it's{' '}
      <A to="docs/components/dropdown-menu/">Dropdown Menu</A>'s engine: the same items, groups, checkbox and radio
      items, submenus, keys and events. Render it inside your client entry.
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
        users may never find it.
      </li>
      <li>
        Give the area <Code>tabIndex={'{0}'}</Code>, or put focusable elements in it, so the keyboard can open the menu.
      </li>
      <li>A held touch opens it at the finger, in browsers that send the events for it.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>A right click shows the browser's own menu. Nothing in the area depends on the context menu.</P>
  ),
})
