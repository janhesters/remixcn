import * as examples from '../../../../../registry/examples/badge-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'badge',
  keywords: ['label', 'tag', 'status', 'count', 'chip', 'pill'],
  usage: `import { badge } from '#remixcn/ui/badge.tsx'

<span mix={badge({ variant: 'secondary' })}>Paid</span>
<a href="/invoices?status=overdue" mix={badge({ variant: 'destructive' })}>3 overdue</a>`,
  usageNotes: () => (
    <P>
      Mark an icon or spinner with <Code>data-icon="inline-start"</Code> or <Code>"inline-end"</Code> to tighten the
      padding on that side. Long text wraps when the badge would be wider than its container.
    </P>
  ),
  examples: {
    module: examples,
    // Base UI's order, for the demos it shows too.
    order: ['BadgeVariants', 'BadgeWithIcons', 'BadgeWithSpinner', 'BadgeAsLink', 'BadgeCustomColors', 'BadgeRtl'],
  },
  keyboard: [['Tab, Enter', 'Reach and follow a badge that is a link. Other badges take no focus.']],
  accessibility: () => (
    <List>
      <li>Only a badge that is a link reacts to the pointer and shows the focus ring, also in forced colors.</li>
      <li>
        Text is 4.5:1 or more in both themes when a reader asks for more contrast. A spinner next to text is decorative.
      </li>
    </List>
  ),
  withoutJavaScript: () => <P>Badge is markup and styles, and link badges are native links: no script needed.</P>,
})
