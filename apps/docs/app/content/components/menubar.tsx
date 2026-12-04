import * as examples from '../../../../../registry/examples/menubar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'menubar',
  keywords: ['menu bar', 'application menu', 'file edit view', 'desktop', 'menus'],
  usage: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '#remixcn/ui/menubar.tsx'

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New invoice <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Undo</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  usageNotes: () => (
    <P>
      Each menu is <A to="docs/components/dropdown-menu/">Dropdown Menu</A>'s engine, with its own <Code>open</Code>,{' '}
      <Code>defaultOpen</Code> and <Code>onOpenChange</Code>, as in Base UI. Once a menu is open, the pointer opens the
      others by moving onto their buttons. Render it inside your client entry.
    </P>
  ),
  examples: {
    // The reference's demo and examples first, in its order, then RemixCN's own. Basic, the older
    // lead, stays for the links that name it, #example-basic.
    module: examples,
  },
  keyboard: [
    ['Tab', 'Moves into the bar, to one button, and out again.'],
    ['Arrow Left, Arrow Right', 'Move between the buttons, or to the menu beside the open one.'],
    ['Arrow Down, Enter, Space', 'Open the focused button’s menu.'],
    ['Escape', 'Closes the menu, and focus returns to its button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The bar has the <Code>menubar</Code> role and one tab stop. The arrow keys skip disabled buttons and wrap unless{' '}
        <Code>loopFocus</Code> is false.
      </li>
      <li>
        <Code>orientation="vertical"</Code> runs the buttons down, with the up and down arrows between them.
      </li>
      <li>On a narrow screen its buttons wrap.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Each button opens its menu natively, as Dropdown Menu's does.</P>,
})
