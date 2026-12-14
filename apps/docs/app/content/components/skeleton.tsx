import * as examples from '../../../../../registry/examples/skeleton-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'skeleton',
  keywords: ['loading', 'placeholder', 'shimmer', 'pulse', 'busy'],
  usage: `import { skeleton } from '#remixcn/ui/skeleton.tsx'

<p role="status" mix={css(visuallyHidden)}>Loading the invoice</p>
<div aria-busy="true">
  <div aria-hidden="true" mix={[skeleton(), css({ width: '12rem', height: '1rem' })]} />
</div>`,
  usageNotes: () => (
    <P>
      Size each shape with a <Code>css()</Code> or a style, and hide it with <Code>aria-hidden="true"</Code>. To change
      its corners or color for sure, use the style attribute or a rule in <Code>@layer app</Code>: a shared{' '}
      <Code>css()</Code> that first rendered before the look loses. Mark the region that loads{' '}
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
      <li>
        A shape says nothing: hide it with <Code>aria-hidden="true"</Code> and keep the status outside the busy region,
        where assistive technology hears it. The Reload example shows the whole cycle.
      </li>
      <li>The pulse stops for reduced motion, and the shape stays visible in forced colors.</li>
    </List>
  ),
  withoutJavaScript: () => <P>It needs no script.</P>,
})
