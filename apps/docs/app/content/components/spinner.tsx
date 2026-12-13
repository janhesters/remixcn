import * as examples from '../../../../../registry/examples/spinner-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'spinner',
  keywords: ['loading', 'loader', 'busy', 'pending', 'progress'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

<Spinner label="Loading invoices" />
<button disabled mix={button()}>
  <Spinner decorative data-icon="inline-start" />
  Sending…
</button>`,
  usageNotes: () => (
    <P>
      A spinner is a named status by default. Mark it <Code>decorative</Code> where the text around it already says
      what's pending, such as inside a button.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Customization, Size, Button, Badge, Input Group, Empty and RTL. RemixCN's own example follows.
    lead: 'SpinnerDemo',
    order: [
      'SpinnerCustom',
      'SpinnerSizes',
      'SpinnerInButtons',
      'SpinnerInBadges',
      'SpinnerInputGroup',
      'SpinnerEmpty',
      'SpinnerRtl',
    ],
    fill: ['SpinnerDemo', 'SpinnerInputGroup', 'SpinnerEmpty', 'SpinnerRtl'],
    module: examples,
    titles: { SpinnerCustom: 'Customization', SpinnerInputGroup: 'Input Group', SpinnerRtl: 'RTL' },
  },
  accessibility: () => (
    <List>
      <li>
        A spinner has the <Code>status</Code> role and its <Code>label</Code>. A decorative one is hidden.
      </li>
      <li>The ring stops turning for reduced motion.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Spinner is markup and a CSS animation: it turns without a script.</P>,
})
