import * as examples from '../../../../../registry/examples/dropdown-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'dropdown-menu',
  keywords: ['menu', 'actions', 'more', 'overflow', 'theme picker', 'checkbox item', 'radio item', 'submenu'],
  usage: `import { on } from 'remix/component'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'

<DropdownMenu>
  <DropdownMenuTrigger aria-label={\`Theme: \${label}\`} mix={buttonVariants({ variant: 'outline', size: 'icon' })}>
    <SunIcon />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuRadioGroup
      aria-label="Theme"
      value={theme}
      mix={on(dropdownMenuValueChangeType, (event) => {
        theme = event.value
        handle.update()
      })}
    >
      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
  usageNotes: () => (
    <P>
      A menu holds actions, options that turn on and off (<Code>DropdownMenuCheckboxItem</Code>), choices (
      <Code>DropdownMenuRadioItem</Code>), links (<Code>DropdownMenuLinkItem</Code>) and submenus. You supply the
      labels, the current values and what a change does. The parts run inside your client entry. The{' '}
      <A to="docs/components/context-menu/">Context Menu</A> and <A to="docs/components/menubar/">Menubar</A> pages show
      the groups, shortcuts and submenus they share with it.
    </P>
  ),
  examples: {
    // The reference's demo and examples first, in its order, then RemixCN's theme picker.
    titles: { DropdownMenuRadioGroupDemo: 'Radio group', DropdownMenuCheckboxesIcons: 'Checkboxes icons' },
    module: examples,
  },
  keyboard: [
    ['Enter, Space, Arrow Down', 'Open the menu on its first item. Arrow Up opens it on the last.'],
    ['Arrow keys, Home, End', 'Move between items, skipping disabled ones.'],
    ['Letters', 'Move to the next item that starts with them.'],
    ['Enter, Space', 'Activate the item. An action or a choice closes the menu; an option keeps it open.'],
    ['Arrow Right, Arrow Left', 'Open and close a submenu, mirrored in right-to-left text.'],
    ['Escape', 'Closes the menu, and focus returns to the trigger.'],
    ['Tab', 'Closes the menu and moves on from the trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger has <Code>aria-haspopup="menu"</Code>, <Code>aria-controls</Code> and <Code>aria-expanded</Code>.
        The content has the <Code>menu</Code> role, and its items <Code>menuitem</Code>, <Code>menuitemcheckbox</Code>{' '}
        or <Code>menuitemradio</Code> with their checked state.
      </li>
      <li>
        Name an icon-only trigger with <Code>aria-label</Code> that says the current choice, as the example does.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Until the menu runs, the trigger opens it natively with <Code>popovertarget</Code>, in the middle of the screen,
      and Escape or a press elsewhere closes it. Items are <Code>{'<button type="button">'}</Code>, so they submit no
      form, and only link items act. Rendered outside a client entry, a menu stays this way.
    </P>
  ),
})
