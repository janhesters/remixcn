import * as examples from '../../../../../registry/examples/tabs-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'tabs',
  keywords: ['tab', 'tablist', 'panel', 'segmented', 'views'],
  usage: `import { on } from 'remix/component'
import { Tabs, TabsContent, TabsList, TabsTrigger, tabsChangeType } from '#remixcn/ui/tabs.tsx'

<Tabs id="settings" defaultValue="account" mix={on(tabsChangeType, (event) => remember(event.value))}>
  <TabsList aria-label="Settings">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="password">…</TabsContent>
</Tabs>`,
  usageNotes: () => (
    <P>
      Render Tabs inside a client entry of your app, with an <Code>id</Code> that stays the same on the server and in
      the browser. By default the arrow keys only move focus and Enter or Space selects; set{' '}
      <Code>activateOnFocus</Code> when panels show at once.
    </P>
  ),
  examples: {
    module: examples,
    // The demo sits at shadcn's 25rem, so a longer card doesn't widen it or move its tabs.
    widths: { TabsDemo: '25rem', TabsRtl: '24rem' },
    // The examples #248 removed keep their published links, on the closest example left.
    anchors: {
      TabsDemo: ['example-basic', 'example-multiple', 'example-with-content', 'example-with-input-and-button'],
      TabsLine: ['example-variants-alignment', 'example-line-with-content'],
    },
  },
  keyboard: [
    ['Tab', 'Enters the list at the selected tab, and leaves it with the next Tab.'],
    [
      'Arrow keys',
      'Move between tabs in the list’s orientation, swapped in right-to-left text. Disabled tabs are skipped.',
    ],
    ['Home, End', 'Move to the first or last tab.'],
    ['Enter, Space', 'Select the focused tab, unless the arrow keys already did.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The list has the <Code>tablist</Code> role, each trigger <Code>tab</Code> with <Code>aria-selected</Code>, and
        each panel <Code>tabpanel</Code>, named by its tab.
      </li>
      <li>
        Name the list with <Code>aria-label</Code>, and an icon-only tab with its own <Code>aria-label</Code>.
      </li>
      <li>Labels wrap only when a tab can't fit, so a narrow screen never scrolls sideways.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Before the browser runs them, the server HTML shows the selected tab and its panel, every tab is in the tab order,
      and the other tabs do nothing. Hydration keeps the selection.
    </P>
  ),
})
