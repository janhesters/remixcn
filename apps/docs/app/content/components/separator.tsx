import * as examples from '../../../../../registry/examples/separator-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'separator',
  keywords: ['divider', 'line', 'hr', 'rule'],
  usage: `import { Separator } from '#remixcn/ui/separator.tsx'

<Separator />
<Separator orientation="vertical" decorative />`,
  usageNotes: () => (
    <P>
      Use a meaningful separator between sections, and a <Code>decorative</Code> one between things that already read as
      separate, such as links in a row.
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
        A meaningful separator has the <Code>separator</Code> role and its orientation. A decorative one is hidden.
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
