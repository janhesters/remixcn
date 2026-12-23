import * as examples from '../../../../../registry/examples/dropdown-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'dropdown-menu',
  keywords: ['menu', 'actions', 'more', 'overflow', 'theme picker', 'checkbox item', 'radio item', 'submenu'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'

<menu.Context>
  <button aria-label={\`Theme: \${label}\`} mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}>
    <SunIcon />
  </button>
  <div mix={menu.content({ align: 'end' })}>
    <a href="/settings" mix={menu.item()}>Settings</a>
    <hr mix={menu.separator()} />
    <menu.RadioContext value={theme}>
      <div
        mix={[
          menu.radioGroup(),
          onMenuValueChange((event) => {
            theme = event.value
            handle.update()
          }),
        ]}
      >
        <div mix={menu.label()}>Theme</div>
        <button mix={menu.radioItem({ value: 'light' })}>Light</button>
        <button mix={menu.radioItem({ value: 'dark' })}>Dark</button>
        <button mix={menu.radioItem({ value: 'system' })}>System</button>
      </div>
    </menu.RadioContext>
  </div>
</menu.Context>`,
  usageNotes: () => (
    <P>
      You render every element and give it its role with a mixin of <Code>menu</Code>: the trigger, the content, actions
      and links (<Code>menu.item()</Code>), options that turn on and off (<Code>menu.checkboxItem()</Code>), choices (
      <Code>menu.radioItem()</Code> inside a <Code>menu.RadioContext</Code>) and submenus, a <Code>menu.Context</Code>{' '}
      with a <Code>menu.subTrigger()</Code> inside the content. You supply the labels, the current values and what a
      change does. The mixins run inside your client entry. The <A to="docs/components/context-menu/">Context Menu</A>{' '}
      and <A to="docs/components/menubar/">Menubar</A> pages show the groups, shortcuts and submenus they share with it.
    </P>
  ),
  examples: {
    // The reference's demo and examples first, in its order, then RemixCN's theme picker.
    titles: { DropdownMenuRadioGroupDemo: 'Radio group', DropdownMenuCheckboxesIcons: 'Checkboxes icons' },
    module: examples,
  },
  keyboard: [
    ['Enter, Space, Arrow Down', 'Open the menu on its first item. Arrow Up opens it on the last.'],
    ['Arrow keys, Home, End', 'Move between items. They reach a disabled one, which nothing activates.'],
    ['Letters', 'Move to the next item that starts with them.'],
    ['Enter, Space', 'Activate the item. An action closes the menu; an option or a choice keeps it open.'],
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
      <li>
        A <Code>menu.label()</Code> first in a group names it, in the server's HTML too.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Until the menu runs, the trigger opens it natively with <Code>popovertarget</Code>, in the middle of the screen,
      and Escape or a press elsewhere closes it. Button items get <Code>{'type="button"'}</Code>, so they submit no
      form, and only links act. Rendered outside a client entry, a menu stays this way.
    </P>
  ),
})
