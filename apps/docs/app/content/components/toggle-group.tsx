import * as examples from '../../../../../registry/examples/toggle-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toggle-group',
  keywords: ['segmented control', 'toolbar', 'alignment', 'filter', 'pressed'],
  usage: `import { on } from 'remix/component'
import { ToggleGroup, ToggleGroupItem, toggleGroupChangeType } from '#remixcn/ui/toggle-group.tsx'

<ToggleGroup aria-label="Status" mix={on(toggleGroupChangeType, (event) => setFilter(event.value))}>
  <ToggleGroupItem value="open">Open</ToggleGroupItem>
  <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
</ToggleGroup>`,
  usageNotes: () => (
    <P>
      Render it inside a client entry of your app, which keeps its items live. In single mode, pressing an item releases
      the others; <Code>multiple</Code> lets several stay pressed. <Code>spacing={'{0}'}</Code> joins the items into one
      bar.
    </P>
  ),
  examples: {
    module: examples,
    props: { ToggleGroupJoined: { label: 'Alignment' } },
    descriptions: {
      ToggleGroupBasic: 'Formatting toggles, several of which can be pressed at once.',
      ToggleGroupOutline: 'The outline variant.',
      ToggleGroupSizes: 'The small, default and large sizes.',
      ToggleGroupVertical: 'A column of toggles, where the up and down arrows move.',
      ToggleGroupDisabled: 'A disabled group.',
    },
  },
  keyboard: [
    ['Tab', 'Moves into the group, to the last focused or first pressed item, and out again.'],
    ['Arrow keys', 'Move between items in the group’s orientation, mirrored in right-to-left text.'],
    ['Home, End', 'Move to the first or last item.'],
    ['Enter, Space', 'Press or release the focused item.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The group has the <Code>group</Code> role and each item <Code>aria-pressed</Code>. Name the group with{' '}
        <Code>aria-label</Code>.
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
