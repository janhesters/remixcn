import * as examples from '../../../../../registry/examples/direction-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'direction',
  keywords: ['rtl', 'ltr', 'right to left', 'dir', 'lang', 'bidi', 'arabic', 'hebrew', ':dir()'],
  usage: `import { directionOf } from '#remixcn/ui/direction.tsx'

<section dir="rtl" lang="ar">
  <InvoiceSummary locale="ar" />
</section>`,
  usageNotes: () => (
    <P>
      Direction is plain HTML: write <Code>dir</Code> and <Code>lang</Code> on the element that holds the text. The
      browser lays out its subtree from it, and a nested <Code>dir</Code> sets its own part. Pass the locale to a
      component that picks its words, and style with logical properties or <Code>:dir()</Code>, since nothing reads the
      direction while the server renders. In the browser, <Code>directionOf(element)</Code> reads the direction an
      element takes from itself and its ancestors, such as to map arrow keys.
    </P>
  ),
  // Base UI's Direction page opens with a login card in Arabic.
  examples: { module: examples, lead: 'DirectionDemo' },
  accessibility: () => (
    <List>
      <li>
        <Code>dir</Code> and <Code>lang</Code> are plain attributes. Pair <Code>dir</Code> with a <Code>lang</Code> that
        matches the text, so assistive technology reads it in the right language.
      </li>
      <li>RemixCN's components use logical properties, so they mirror inside a right-to-left subtree.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server writes <Code>dir</Code> and <Code>lang</Code> on each subtree, so the direction holds before any script
      runs. The Switch example changes the locale in the browser.
    </P>
  ),
})
