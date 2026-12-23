import * as examples from '../../../../../registry/examples/toggle-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toggle-group',
  keywords: ['segmented control', 'toolbar', 'alignment', 'filter', 'pressed', 'onToggleGroupChange'],
  usage: `import { onToggleGroupChange, toggleGroup } from '#remixcn/ui/toggle-group.tsx'

<toggleGroup.Context type="multiple">
  <div aria-label="Format" mix={[toggleGroup.root(), onToggleGroupChange((event) => setFormat(event.value))]}>
    <button mix={toggleGroup.item({ value: 'bold' })}>B</button>
    <button mix={toggleGroup.item({ value: 'italic' })}>I</button>
  </div>
</toggleGroup.Context>`,
  usageNotes: () => (
    <P>
      <Code>toggleGroup.Context</Code> holds the value, the mode and the look its parts share, and renders nothing.{' '}
      <Code>toggleGroup.root()</Code> makes your element the group, and <Code>toggleGroup.item()</Code> makes each
      button one of its toggles. Render them inside a client entry of your app, which keeps the items live. In single
      mode, pressing an item releases the others; <Code>type="multiple"</Code> lets several stay pressed.{' '}
      <Code>spacing={'{0}'}</Code> joins the items into one bar.
    </P>
  ),
  examples: {
    // Base UI's demo leads, then its examples in its order, then RemixCN's own (#242).
    lead: 'ToggleGroupDemo',
    module: examples,
    props: { ToggleGroupJoined: { label: 'Alignment' } },
    titles: { ToggleGroupRtl: 'Right to left' },
    descriptions: {
      ToggleGroupBasic: 'Formatting toggles with a little space between them, bold pressed from the start.',
      ToggleGroupOutline: 'The outline variant, with one item pressed.',
      ToggleGroupSizes: 'The small and default sizes.',
    },
  },
  keyboard: [
    ['Tab', 'Moves into the group, to the last focused or first pressed item, and out again.'],
    ['Left, Right', 'Move between items, mirrored in right-to-left text.'],
    ['Up, Down', 'Move between items in a vertical group.'],
    ['Home, End', 'Move to the first or last item.'],
    ['Enter, Space', 'Press or release the focused item.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The root has the <Code>group</Code> role, unless you give it another, and each item <Code>aria-pressed</Code>,
        also in the server's HTML. Name the group with <Code>aria-label</Code> or <Code>aria-labelledby</Code>.
      </li>
      <li>Disabled, inert and hidden items are skipped, and nested groups keep their own focus.</li>
    </List>
  ),
  forms: () => <P>Like Toggle, a group submits nothing. Render hidden inputs from its value to send it.</P>,
  withoutJavaScript: () => (
    <P>
      Before the browser runs it, the group shows its server-rendered state and every item is in the tab order. It
      changes state and moves focus only once it runs.
    </P>
  ),
})
