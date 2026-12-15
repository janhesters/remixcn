import * as examples from '../../../../../registry/examples/typography.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'typography',
  keywords: ['text', 'headings', 'prose', 'paragraph', 'blockquote', 'list', 'inline code', 'recipe'],
  usage: `// npx shadcn@latest add @remixcn/typography installs it in your components directory.
import { typography } from '#remixcn/components/typography.tsx'

<article mix={typography()}>
  <h2>Payment terms</h2>
  <p>Invoices are due in 14 days.</p>
</article>`,
  usageNotes: () => (
    <P>
      Typography is a recipe, not a component: <Code>typography()</Code> styles the native elements inside the element
      you give it, such as <Code>h1</Code>, <Code>p</Code>, <Code>blockquote</Code>, <Code>code</Code> and{' '}
      <Code>a</Code>. A paragraph takes <Code>data-variant="lead"</Code>, <Code>"large"</Code> or <Code>"muted"</Code>.
      Nothing outside that element changes, and a component inside it keeps its own styles.
    </P>
  ),
  examples: {
    // The demo leads, as on the retired Base UI page, then the headings, the text styles, the table and right to left.
    lead: 'TypographyDemo',
    order: ['TypographyHeadings', 'TypographyText', 'TypographyTable', 'TypographyRtl'],
    fill: true,
    module: examples,
    descriptions: {
      TypographyRtl:
        'The demo in Arabic, right to left: the quote’s border, the list’s indent and the table follow the text direction.',
    },
  },
  accessibility: () => (
    <List>
      <li>
        The styles keep native elements, so headings, lists and tables keep their roles. Keep heading levels in order.
      </li>
      <li>A table that's too wide scrolls in a named region the keyboard can reach.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Typography is styles for native elements: it needs no script.</P>,
})
