import * as examples from '../../../../../registry/examples/progress-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'progress',
  keywords: ['progress bar', 'loading', 'upload', 'meter', 'indeterminate', 'percent'],
  usage: `import { progress } from '#remixcn/ui/progress.tsx'

<div aria-label="Upload" mix={progress({ value: 40 })}>
  <div mix={progress.indicator()} />
</div>
<div aria-label="Preparing the export" mix={progress({ value: null })}>
  <div mix={progress.indicator()} />
</div>`,
  usageNotes: () => (
    <P>
      With a value the bar is determinate; with <Code>null</Code> it's indeterminate and a short bar slides along the
      track. Name it with <Code>aria-label</Code>, or <Code>aria-labelledby</Code> on a visible label. A value you show
      is your own text: hide it with <Code>aria-hidden="true"</Code>, since <Code>aria-valuetext</Code> says the same.
    </P>
  ),
  examples: { fill: true, module: examples },
  accessibility: () => (
    <List>
      <li>
        The bar has the <Code>progressbar</Code> role, its range, its value and a text: the percentage, the{' '}
        <Code>format</Code> you give, or an <Code>aria-valuetext</Code> you write.
      </li>
      <li>
        The fill animates with the motion tokens, so it jumps for reduced motion, and the sliding bar stands still.
      </li>
      <li>In forced colors, the track draws a border and the fill takes the system highlight.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the bar at its value, with its role and text. A value that changes needs your client entry to
      render it again.
    </P>
  ),
})
