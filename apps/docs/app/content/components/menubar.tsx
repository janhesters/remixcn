import * as examples from '../../../../../registry/examples/menubar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'menubar',
  keywords: ['menu bar', 'application menu', 'file edit view', 'desktop', 'menus'],
  usage: `import { menu, menubar } from '#remixcn/ui/menubar.tsx'

<menubar.Context>
  <div mix={menubar.root()}>
    <menu.Context>
      <button mix={menubar.trigger()}>File</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>
          New invoice <span mix={menu.shortcut()}>⌘N</span>
        </button>
      </div>
    </menu.Context>
    <menu.Context>
      <button mix={menubar.trigger()}>Edit</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>Undo</button>
      </div>
    </menu.Context>
  </div>
</menubar.Context>`,
  usageNotes: () => (
    <P>
      <Code>menubar.root()</Code> makes the element you render the bar, and <Code>menubar.trigger()</Code> each button.
      Each menu is a <Code>menu.Context</Code> of <A to="docs/components/dropdown-menu/">Dropdown Menu</A>, whose page
      documents its parts, with its own <Code>open</Code> and <Code>defaultOpen</Code>, and its{' '}
      <Code>onMenuOpenChange()</Code> event, as in Base UI. Once a menu is open, the pointer opens the others by moving
      onto their buttons. The mixins run inside your client entry.
    </P>
  ),
  examples: {
    // The reference's demo and examples first, in its order, then RemixCN's own. Basic, the older
    // lead, stays for the links that name it, #example-basic.
    module: examples,
  },
  keyboard: [
    ['Tab', 'Moves into the bar, to one button, and out again.'],
    [
      'Arrow Left, Arrow Right',
      'Move between the buttons, or to the menu beside the open one, where Arrow Down then goes to its first item.',
    ],
    ['Arrow Down, Enter, Space', 'Open the focused button’s menu.'],
    ['Escape', 'Closes the menu, and focus returns to its button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The bar has the <Code>menubar</Code> role and one tab stop. The arrow keys skip disabled buttons and wrap unless{' '}
        <Code>loopFocus</Code> on <Code>menubar.Context</Code> is false.
      </li>
      <li>
        <Code>orientation="vertical"</Code> on <Code>menubar.Context</Code> runs the buttons down, with the up and down
        arrows between them.
      </li>
      <li>On a narrow screen its buttons wrap.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Each button opens its menu natively with <Code>popovertarget</Code>, as Dropdown Menu's does.
    </P>
  ),
})
