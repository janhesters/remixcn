import * as examples from '../../../../../registry/examples/progress-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'progress',
  keywords: ['progress bar', 'loading', 'upload', 'meter', 'indeterminate', 'percent'],
  usage: `import { Progress, ProgressLabel, ProgressValue } from '#remixcn/ui/progress.tsx'

<Progress value={56}>
  <ProgressLabel>Upload progress</ProgressLabel>
  <ProgressValue />
</Progress>
<Progress value={null} aria-label="Preparing the export" />`,
  usageNotes: () => (
    <P>
      With a value the bar is determinate; with <Code>null</Code> it's indeterminate and a short bar slides along the
      track. <Code>format</Code> and <Code>getAriaValueText</Code> change the text it shows and announces.
    </P>
  ),
  examples: { fill: true, module: examples },
  accessibility: () => (
    <List>
      <li>
        The bar has the <Code>progressbar</Code> role, its range and value, and the text <Code>ProgressValue</Code>{' '}
        shows. Its label names it.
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
