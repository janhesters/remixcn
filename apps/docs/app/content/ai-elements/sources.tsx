import * as examples from '../../../../../registry/examples/sources.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/sources installs it in your components directory.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  ArrowUpRightIcon,
  GlobeIcon,
  sourceHref,
  sourceTitle,
  sources,
  uniqueSources,
  usedSourcesTitle,
} from '#remixcn/components/sources.tsx'
import type { SourceItem } from '#remixcn/components/sources.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { collapsible } from '#remixcn/ui/collapsible.tsx'

const hidden = css(visuallyHidden)

// Pass it the AI SDK's parts: message.parts.filter((part) => part.type === 'source-url')
export const UsedSources = clientEntry(import.meta.url, function UsedSources(handle: Handle<{ parts: SourceItem[] }>) {
  return () => {
    let cited = uniqueSources(handle.props.parts)

    return (
      <collapsible.Context>
        <div>
          <button mix={[sources.trigger({ count: cited.length }), collapsible.trigger()]}>
            <GlobeIcon />
            {usedSourcesTitle(cited.length)}
          </button>
          <ul mix={[sources.content(), collapsible.panel()]}>
            {cited.map((source) => {
              // undefined for anything but an absolute http or https URL, which then never becomes a link.
              let href = sourceHref(source.url)

              return (
                <li key={source.url}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" mix={sources.source()}>
                      {sourceTitle(source)}
                      <span mix={hidden}> (opens in a new tab)</span>
                      <ArrowUpRightIcon />
                    </a>
                  ) : (
                    <span mix={sources.source()}>{sourceTitle(source)}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </collapsible.Context>
    )
  }
})`

export const page = componentPage({
  name: 'sources',
  keywords: ['citations', 'links', 'references', 'web search', 'source-url', 'trace', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      The pages a reply used, as a row such as “Used 3 sources” that opens into their links. You render the button, the
      list and its links. <Code>collapsible.Context</Code> holds whether the row is open, and each change is an{' '}
      <Code>onCollapsibleChange()</Code> event you may cancel. The icons are yours to keep or leave out.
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
      <li>The row is a native button named by its text, such as its count, and the links are a list.</li>
      <li>
        Give each link <Code>rel="noreferrer"</Code> when it opens a new tab, and say so in hidden text. The arrow after
        it is decorative and mirrors in right-to-left text.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the row in its first state, with working links when it starts open. A closed row's links stay
      in the page, hidden, and its button does nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A source's URL comes from the model or a page it read. <Code>sourceHref()</Code> returns only absolute{' '}
        <Code>http:</Code> and <Code>https:</Code> URLs, so show any other, such as <Code>javascript:</Code>, as text.
      </li>
      <li>
        <Code>uniqueSources()</Code> keeps the first source of each URL, and <Code>sourceTitle()</Code> names one
        without a title by its host.
      </li>
      <li>
        With a <Code>count</Code> of 0 the button hides, and so does an empty list, so the row can stay rendered while a
        reply streams and keeps its open state.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your `source-url` parts, or any `{ url, title }` items.'],
    ['@ai-sdk/react', 'Your client entry, which passes the reply’s sources.'],
    ['lucide-react', 'Icons drawn for RemixCN.'],
  ],
  related: ['inline-citation', 'collapsible', 'trace'],
})
