import * as examples from '../../../../../registry/examples/navigation-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'navigation-menu',
  keywords: ['nav', 'site navigation', 'header', 'mega menu', 'links', 'disclosure'],
  usage: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '#remixcn/ui/navigation-menu.tsx'

<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Reports</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/reports/revenue" active>Revenue</NavigationMenuLink>
        <NavigationMenuLink href="/reports/tax">Tax</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/settings" mix={navigationMenuTriggerStyle()}>
        Settings
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
  usageNotes: () => (
    <P>
      It's no ARIA menu: the links stay links in the tab order, and each panel is a disclosure its button controls. Give
      the link to the current page <Code>active</Code>. Render it inside your client entry for hover and the arrow keys.
    </P>
  ),
  examples: {
    // The reference's demo and RTL first, then RemixCN's own. Basic, the older lead, stays for the
    // links that name it, #example-basic.
    module: examples,
  },
  keyboard: [
    ['Tab', 'Reaches every button and link, also inside an open panel.'],
    ['Enter, Space', 'Open or close a button’s panel.'],
    ['Arrow Down', 'Moves into an open panel.'],
    ['Arrow keys, Home, End', 'Move between the list’s buttons and links, mirrored in right-to-left text.'],
    ['Escape', 'Closes the panel, and focus returns to its button.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A <Code>{'<nav>'}</Code> landmark: name it with <Code>aria-label</Code>. The current link carries{' '}
        <Code>aria-current="page"</Code>.
      </li>
      <li>
        Each button has <Code>aria-expanded</Code> and <Code>aria-controls</Code>, and never opens on focus alone.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Panels stay in the document while closed, so their links are in the server HTML. Without a script, the links work
      and each button opens its panel natively.
    </P>
  ),
})
