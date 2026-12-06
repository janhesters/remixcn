import * as examples from '../../../../../registry/examples/sources.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'sources',
  keywords: ['citations', 'links', 'references', 'web search', 'source-url', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/sources installs it in your components directory.
import { SourceList } from '#remixcn/components/sources.tsx'

// Inside your client entry, with the AI SDK's source-url parts:
<SourceList sources={message.parts.filter((part) => part.type === 'source-url')} />`,
  usageNotes: () => (
    <P>
      The pages a reply used, as a row such as “Used 3 sources” that opens into their links. <Code>SourceList</Code>{' '}
      builds it from data and shows each URL once. To lay it out yourself, compose <Code>Sources</Code>,{' '}
      <Code>SourcesTrigger</Code>, <Code>SourcesContent</Code> and <Code>Source</Code>.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['SourcesDemo', 'SourcesExample'],
    titles: { SourcesDemo: 'Demo', SourcesExample: 'One reply’s sources' },
  },
  keyboard: [
    ['Tab', 'Reaches the row, then each link while it’s open.'],
    ['Enter, Space', 'Open or close the row. Enter follows a link.'],
  ],
  accessibility: () => (
    <List>
      <li>The row is a native button named by its count.</li>
      <li>
        Each link opens a new tab with <Code>rel="noreferrer"</Code>, and says “(opens in a new tab)” in hidden text.
        The arrow after it is decorative and mirrors in right-to-left text.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the row in its first state, with working links when it starts open. The trigger is a native
      button that does nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A source's URL comes from the model or a page it read. Only an absolute <Code>http:</Code> or{' '}
        <Code>https:</Code> URL becomes a link; any other, such as <Code>javascript:</Code>, shows as text.
      </li>
      <li>A source without a title shows its host name. No sources render nothing.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `source-url` parts, or any `{ url, title }` items.'],
    ['@ai-sdk/react', 'Your client entry, which passes the reply’s sources.'],
    ['lucide-react', 'Icons drawn for RemixCN.'],
  ],
  related: ['inline-citation', 'trace', 'ai-message'],
})
