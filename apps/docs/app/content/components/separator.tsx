import * as examples from '../../../../../registry/examples/separator-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'separator',
  keywords: ['divider', 'line', 'hr', 'rule'],
  usage: `import { separator } from '#remixcn/ui/separator.tsx'

<hr mix={separator()} />
<div mix={separator({ orientation: 'vertical' })} />`,
  usageNotes: () => (
    <P>
      An <Code>{'<hr>'}</Code> is a separator already. On another element, it adds the <Code>separator</Code> role with
      its orientation, as Base UI does. Pass <Code>decorative: true</Code> for a line that only draws: it renders{' '}
      <Code>aria-hidden="true"</Code> instead.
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
        A separator has the <Code>separator</Code> role and its orientation. A decorative one, or one you give{' '}
        <Code>role="none"</Code>, has neither.
      </li>
      <li>
        A list may hold only its items, so put separators between lists, not in them, or use Item's{' '}
        <Code>item.separator()</Code>.
      </li>
      <li>The line stays visible in forced colors.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Separator is markup and styles: it needs no script.</P>,
})
