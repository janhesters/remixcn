import * as examples from '../../../../../registry/examples/direction-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'direction',
  keywords: ['rtl', 'ltr', 'right to left', 'dir', 'bidi', 'arabic', 'hebrew', 'DirectionProvider'],
  usage: `import { DirectionProvider, directionOf, getDirection } from '#remixcn/ui/direction.tsx'

<DirectionProvider direction="rtl" lang="ar">
  <InvoiceSummary />
</DirectionProvider>`,
  usageNotes: () => (
    <P>
      The provider sets the native <Code>dir</Code> attribute and adds no box. A component reads the direction while it
      renders with <Code>getDirection(handle)</Code>, and an element's in the browser with{' '}
      <Code>directionOf(element)</Code>.
    </P>
  ),
  // Base UI's Direction page opens with no preview, so this one keeps every example under Examples.
  examples: { module: examples, lead: false },
  accessibility: () => (
    <List>
      <li>
        Pair <Code>dir</Code> with a <Code>lang</Code> that matches the text, so assistive technology reads it in the
        right language.
      </li>
      <li>RemixCN's components use logical properties, so they mirror inside a right-to-left subtree.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server writes <Code>dir</Code> on each subtree, so the direction holds before any script runs. The Switch
      example changes it in the browser.
    </P>
  ),
})
