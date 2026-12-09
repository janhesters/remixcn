import * as examples from '../../../../../registry/examples/inline-citation.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'inline-citation',
  keywords: ['citation', 'source', 'footnote', 'hover card', 'quote', 'reference', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/inline-citation installs it in your components directory.
import { Citation } from '#remixcn/components/inline-citation.tsx'

// Inside your client entry:
<p>
  Pages stream in parts. <Citation sources={[{ url, title, description }]} />
</p>`,
  usageNotes: () => (
    <P>
      A chip after the cited words, such as “example.com +2”, that opens a card with each source. Every part renders
      phrasing content, so a citation sits inside a paragraph. <Code>Citation</Code> builds it from data; compose{' '}
      <Code>InlineCitationCard</Code> and its parts to lay it out yourself. The card is a{' '}
      <A to="docs/components/hover-card/">Hover Card</A>.
    </P>
  ),
  examples: {
    module: examples,
    only: ['InlineCitationExample'],
    titles: { InlineCitationExample: 'A reply with citations' },
  },
  keyboard: [
    ['Tab', 'Focus on the chip opens its card; Tab then moves into the card’s links.'],
    ['Escape', 'Closes the card and returns focus to the chip.'],
    ['Enter', 'Follows the chip’s link, or opens the card when it has none.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The chip is a native link to the first source, which opens a new tab. When that URL isn't http or https, it's a
        native button with <Code>aria-expanded</Code>.
      </li>
      <li>
        A mouse click follows the link. On touch or with a pen, the first tap opens the card without leaving the page,
        and a second tap follows the link. A tap elsewhere closes it.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The chip is a working link to its first source, and each card stays in its paragraph, hidden, until your entry
      runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Only absolute <Code>http:</Code> and <Code>https:</Code> URLs become links; others show as text. Caller text
        never renders as markup.
      </li>
      <li>No sources render nothing. A citation of several sources lists every one in its card.</li>
    </List>
  ),
  related: ['sources', 'hover-card', 'ai-message'],
})
