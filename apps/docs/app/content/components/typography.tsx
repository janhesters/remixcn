import * as examples from '../../../../../registry/examples/typography.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'typography',
  keywords: ['text', 'headings', 'prose', 'paragraph', 'blockquote', 'list', 'inline code', 'recipe'],
  usage: `// npx shadcn@latest add @remixcn/typography installs it in your components directory.
import { typography } from '#remixcn/components/typography.tsx'

<h2 mix={typography.h2}>Payment terms</h2>
<p mix={typography.p}>Invoices are due in 14 days.</p>`,
  usageNotes: () => (
    <P>
      Typography is a recipe, not a component: <Code>typography</Code> holds a style for each native element, such as{' '}
      <Code>h1</Code>, <Code>p</Code>, <Code>blockquote</Code>, <Code>inlineCode</Code> and <Code>link</Code>. Give each
      element you want styled its style. Nothing styles your markup without one.
    </P>
  ),
  examples: {
    // The retired Base UI page's order: the demo leads, then each style, then right to left.
    lead: 'TypographyDemo',
    order: [
      'TypographyH1',
      'TypographyH2',
      'TypographyH3',
      'TypographyH4',
      'TypographyP',
      'TypographyBlockquote',
      'TypographyTable',
      'TypographyList',
      'TypographyInlineCode',
      'TypographyLead',
      'TypographyLarge',
      'TypographySmall',
      'TypographyMuted',
      'TypographyRtl',
    ],
    fill: true,
    module: examples,
    descriptions: {
      TypographyH1: 'The page title, `typography.h1`.',
      TypographyH2: 'A section heading with a rule below it, `typography.h2`.',
      TypographyH3: 'A subsection heading, `typography.h3`.',
      TypographyH4: 'A minor heading, `typography.h4`.',
      TypographyP: 'Body text with space before every paragraph but the first, `typography.p`.',
      TypographyBlockquote: 'A quote set off by a border on its starting side, `typography.blockquote`.',
      TypographyList: 'A bulleted list, `typography.list`.',
      TypographyInlineCode: 'Code in running text, such as a package name, `typography.inlineCode`.',
      TypographyLead: 'An introduction in larger, muted text, `typography.lead`.',
      TypographyLarge: "Large text that isn't a heading, `typography.large`.",
      TypographySmall: 'Small text, such as a label, `typography.small`.',
      TypographyMuted: 'Secondary text in the muted color, `typography.muted`.',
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
