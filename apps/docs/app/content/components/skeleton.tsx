import * as examples from '../../../../../registry/examples/skeleton-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'skeleton',
  keywords: ['loading', 'placeholder', 'shimmer', 'pulse', 'busy'],
  usage: `import { Skeleton } from '#remixcn/ui/skeleton.tsx'

<p role="status" mix={css(visuallyHidden)}>Loading the invoice</p>
<div aria-busy="true">
  <Skeleton mix={css({ width: '12rem', height: '1rem' })} />
</div>`,
  usageNotes: () => (
    <P>
      Size each skeleton with a <Code>css()</Code> in <Code>mix</Code>. Mark the region that loads{' '}
      <Code>aria-busy="true"</Code>, and say what loads in a status outside it.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Avatar, Card, Text, Form, Table and RTL. RemixCN's own example follows.
    lead: 'SkeletonDemo',
    order: ['SkeletonAvatar', 'SkeletonCard', 'SkeletonText', 'SkeletonForm', 'SkeletonTable', 'SkeletonRtl'],
    fill: true,
    module: examples,
    titles: { SkeletonRtl: 'RTL' },
  },
  accessibility: () => (
    <List>
      <li>A skeleton is hidden from assistive technology: it says nothing itself.</li>
      <li>
        Keep the status outside the busy region: assistive technology may hold back changes inside it, so a status there
        could be cleared before anyone hears it. The Reload example shows the whole cycle.
      </li>
      <li>The pulse stops for reduced motion, and the shape stays visible in forced colors.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Skeleton is markup and styles: it pulses without a script.</P>,
})
