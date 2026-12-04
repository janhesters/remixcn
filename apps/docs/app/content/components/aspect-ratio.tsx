import * as examples from '../../../../../registry/examples/aspect-ratio-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'aspect-ratio',
  keywords: ['ratio', 'image', 'video', '16:9', 'media'],
  usage: `import { css } from 'remix/component'

import { AspectRatio } from '#remixcn/ui/aspect-ratio.tsx'

<AspectRatio ratio={16 / 9}>
  <img src="/chart.png" alt="Revenue by month" mix={css({ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' })} />
</AspectRatio>`,
  usageNotes: () => (
    <P>
      The box takes its shape from the native CSS <Code>aspect-ratio</Code> property. Position the content yourself,
      absolute and filling the box, with <Code>object-fit</Code> for an image.
    </P>
  ),
  examples: { fill: true, module: examples },
  accessibility: () => (
    <List>
      <li>The box adds no role. Give the image or video inside it its own text alternative.</li>
      <li>An invalid ratio falls back to the content's own size.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>Aspect Ratio needs no script. The box keeps its shape before the image loads, so nothing moves when it does.</P>
  ),
})
