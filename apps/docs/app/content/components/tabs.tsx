import * as examples from '../../../../../registry/examples/tabs-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'tabs',
  keywords: ['tab', 'tablist', 'panel', 'segmented', 'views'],
  usage: `import { onTabsChange, tabs } from '#remixcn/ui/tabs.tsx'

<tabs.Context id="settings" defaultValue="account">
  <div mix={[tabs.root(), onTabsChange((event) => remember(event.value))]}>
    <div aria-label="Settings" mix={tabs.list({ variant: 'line' })}>
      <button mix={tabs.tab({ value: 'account' })}>Account</button>
      <button mix={tabs.tab({ value: 'password' })}>Password</button>
    </div>
    <section mix={tabs.panel({ value: 'account' })}>…</section>
    <section mix={tabs.panel({ value: 'password' })}>…</section>
  </div>
</tabs.Context>`,
  usageNotes: () => (
    <P>
      You render each element and mix in its role. Render them inside a client entry of your app, with an{' '}
      <Code>id</Code> on <Code>tabs.Context</Code> that stays the same on the server and in the browser. By default the
      arrow keys only move focus and Enter or Space selects; set <Code>activateOnFocus</Code> when panels show at once.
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
      'Left and Right move between tabs, swapped in right-to-left text, and in a column Up and Down do too. They reach a disabled tab, which nothing selects.',
    ],
    ['Home, End', 'Move to the first or last tab.'],
    ['Enter, Space', 'Select the focused tab, unless the arrow keys already did.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The list has the <Code>tablist</Code> role, each tab <Code>tab</Code> with <Code>aria-selected</Code>, and each
        panel <Code>tabpanel</Code>, named by its tab.
      </li>
      <li>
        Name the list with <Code>aria-label</Code>, and an icon-only tab with its own <Code>aria-label</Code>.
      </li>
      <li>
        A tab is best a native <Code>{'<button>'}</Code>. Any other element works too: it takes focus, and Enter or
        Space selects it. A link keeps the browser's Enter, and a cancelled change cancels its navigation too.
      </li>
      <li>Labels wrap only when a tab can't fit, so a narrow screen never scrolls sideways.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server HTML holds every panel, with all but the selected tab's <Code>hidden</Code>. Before the browser runs
      them, every tab is in the tab order and the other tabs do nothing, unless a tab is a link, such as{' '}
      <Code>{'<a href="?tab=password">'}</Code>, whose page your server renders with that <Code>value</Code>. Hydration
      keeps the selection.
    </P>
  ),
})
