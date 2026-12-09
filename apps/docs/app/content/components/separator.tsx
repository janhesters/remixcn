import * as examples from '../../../../../registry/examples/separator-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'separator',
  keywords: ['divider', 'line', 'hr', 'rule'],
  usage: `import { Separator } from '#remixcn/ui/separator.tsx'

<Separator />
<Separator orientation="vertical" />`,
  usageNotes: () => (
    <P>
      It renders the <Code>separator</Code> role with its orientation, as Base UI does. Pass <Code>role="none"</Code> to
      hide a line that only draws from assistive technology. The <Code>decorative</Code> prop of earlier versions still
      does the same, so blocks you copied before keep working.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Vertical, Menu, List and RTL. RemixCN's own examples follow.
    lead: 'SeparatorDemo',
    fill: ['SeparatorDemo', 'SeparatorList', 'SeparatorRtl'],
    order: ['SeparatorVertical', 'SeparatorMenu', 'SeparatorList', 'SeparatorRtl'],
    module: examples,
    titles: { SeparatorRtl: 'RTL' },
  },
  accessibility: () => (
    <List>
      <li>
        A separator has the <Code>separator</Code> role and its orientation. One you give <Code>role="none"</Code> is
        hidden, without an orientation.
      </li>
      <li>
        A list may hold only its items, so put separators between lists, not in them, or use Item's{' '}
        <Code>ItemSeparator</Code>.
      </li>
      <li>The line stays visible in forced colors.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Separator is markup and styles: it needs no script.</P>,
})
