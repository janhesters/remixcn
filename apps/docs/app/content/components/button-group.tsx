import * as examples from '../../../../../registry/examples/button-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'button-group',
  keywords: ['group', 'toolbar', 'split button', 'segmented', 'stepper', 'joined'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { ButtonGroup } from '#remixcn/ui/button-group.tsx'

<ButtonGroup aria-label="Invoice actions">
  <button mix={button({ variant: 'outline' })}>Archive</button>
  <button mix={button({ variant: 'outline' })}>Report</button>
</ButtonGroup>`,
  usageNotes: () => (
    <P>
      Use Button Group for buttons that act, and Toggle Group for buttons that switch a state. Only parts with a{' '}
      <Code>data-slot</Code> join their neighbors, so a hidden input submits its value without breaking the joins. Give
      a native input <Code>data-slot="input"</Code> and merge <Code>buttonGroupItem</Code> into its styles to join it.
    </P>
  ),
  examples: {
    // Base UI's demo leads, then its examples in its order, then RemixCN's own (#242).
    lead: 'ButtonGroupDemo',
    order: [
      'ButtonGroupOrientation',
      'ButtonGroupSize',
      'ButtonGroupNested',
      'ButtonGroupSeparated',
      'ButtonGroupSplit',
      'ButtonGroupWithInput',
      'ButtonGroupInputGroup',
      'ButtonGroupDropdown',
      'ButtonGroupSelect',
      'ButtonGroupPopover',
      'ButtonGroupRtl',
    ],
    module: examples,
    titles: {
      ButtonGroupSeparated: 'Separator',
      ButtonGroupDropdown: 'Dropdown Menu',
      ButtonGroupRtl: 'Right to left',
    },
    props: {
      ButtonGroupWithInput: { action: '/invoices/search' },
      ButtonGroupStepper: { label: 'invoices', name: 'invoices', initial: 1, max: 3 },
    },
  },
  keyboard: [['Tab', 'Moves through the parts one by one: the group itself is no tab stop.']],
  accessibility: () => (
    <List>
      <li>
        The group has the <Code>group</Code> role. Name it with <Code>aria-label</Code> when its purpose isn't clear
        from around it.
      </li>
      <li>A focused part draws its ring above its neighbors, and the separator stays visible in forced colors.</li>
      <li>Joins mirror in right-to-left text. A wrapped row keeps the corners of one row.</li>
    </List>
  ),
  forms: () => (
    <P>
      Every part keeps its form owner, also with a <Code>form</Code> attribute, so a grouped input and hidden inputs
      submit with their form.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The group is markup and styles: it needs no script. The Stepper example changes its count in the browser, and its
      field still submits without one.
    </P>
  ),
})
