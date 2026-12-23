import * as examples from '../../../../../registry/examples/navigation-menu-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'navigation-menu',
  keywords: ['nav', 'site navigation', 'header', 'mega menu', 'links', 'disclosure'],
  usage: `import { navMenu } from '#remixcn/ui/navigation-menu.tsx'

<navMenu.Context>
  <nav aria-label="Main" mix={navMenu.root()}>
    <ul mix={navMenu.list()}>
      <li>
        <a href="/reports" mix={navMenu.trigger({ value: 'reports' })}>Reports</a>
        <navMenu.Portal>
          <div mix={navMenu.content({ value: 'reports' })}>
            <a href="/reports/revenue" mix={navMenu.link({ active: true })}>Revenue</a>
            <a href="/reports/tax" mix={navMenu.link()}>Tax</a>
          </div>
        </navMenu.Portal>
      </li>
      <li>
        <a href="/settings" mix={[navMenu.link(), navMenu.triggerStyle()]}>Settings</a>
      </li>
    </ul>
    <div mix={navMenu.viewport()} />
  </nav>
</navMenu.Context>`,
  usageNotes: () => (
    <P>
      It's no ARIA menu: the links stay links in the tab order, and each panel is a disclosure its button controls. You
      render the <Code>{'<nav>'}</Code>, the list, each button and panel, and give them the roles of{' '}
      <Code>navMenu</Code>; a button and its panel share a <Code>value</Code>. Make the button a link to its section's
      page, as Reports is here, and it goes there until the script runs, or use a <Code>{'<button>'}</Code>, which opens
      its panel natively. <Code>navMenu.viewport()</Code> gives the open panels one shared surface that takes each
      panel's size; leave it out for a surface per panel. Give the link to the current page <Code>active</Code>, and
      render it inside your client entry for hover and the arrow keys.
    </P>
  ),
  examples: {
    // The reference's demo and RTL first, then RemixCN's own. Basic, the older lead, stays for the
    // links that name it, #example-basic.
    module: examples,
  },
  keyboard: [
    ['Tab', 'Reaches every button and link, also inside an open panel.'],
    ['Enter, Space', 'Open a button’s panel and move to its first link, or close it from the button.'],
    ['Arrow Down', 'Opens a button’s panel and moves to its first link.'],
    [
      'Arrow keys',
      'Move along the list and stop at its ends, mirrored in right-to-left text, or around the links of a panel.',
    ],
    ['Home, End', 'Move to the first or last item of the list or the panel.'],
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
      Panels stay in the document while closed, so their links are in the server HTML. Without a script, every link
      works, a button that's a link goes to its section's page, and a <Code>{'<button>'}</Code> opens its panel
      natively.
    </P>
  ),
})
