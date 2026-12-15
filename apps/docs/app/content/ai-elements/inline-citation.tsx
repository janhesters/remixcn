import * as examples from '../../../../../registry/examples/inline-citation.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/inline-citation installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { citationHost, citationHref, inlineCitation } from '#remixcn/components/inline-citation.tsx'
import type { CitationSource } from '#remixcn/components/inline-citation.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

export const Cite = clientEntry(import.meta.url, function Cite(handle: Handle<{ source: CitationSource }>) {
  return () => {
    let { url, title, description, quote } = handle.props.source
    // undefined for anything but an absolute http or https URL, which then never becomes a link.
    let href = citationHref(url)
    let host = citationHost(url)
    let chip = [inlineCitation.trigger(), hoverCard.trigger({ delay: 10, closeDelay: 100 })]

    return (
      <hoverCard.Context>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" mix={chip}>
            {host}
          </a>
        ) : (
          <button mix={chip}>{host}</button>
        )}
        <span mix={[inlineCitation.card(), hoverCard.content()]}>
          <span mix={inlineCitation.source()}>
            <span mix={inlineCitation.title()}>{title || host}</span>
            {description ? <span mix={inlineCitation.description()}>{description}</span> : null}
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" mix={inlineCitation.link()}>
                {host}
              </a>
            ) : (
              <span mix={inlineCitation.description()}>{host}</span>
            )}
            {quote ? <q mix={inlineCitation.quote()}>{quote}</q> : null}
          </span>
        </span>
      </hoverCard.Context>
    )
  }
})`

export const page = componentPage({
  name: 'inline-citation',
  keywords: ['citation', 'source', 'footnote', 'hover card', 'quote', 'reference', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A chip after the cited words, such as “example.com +2”, that opens a card with each source. You render the chip
      and the card as phrasing elements, so a citation sits inside a paragraph, and <Code>inlineCitation</Code>'s mixins
      give them their look. The card is a <A to="docs/components/hover-card/">Hover Card</A>: its open state lives in{' '}
      <Code>hoverCard.Context</Code>, and each change, a tap's too, is an <Code>onHoverCardOpenChange()</Code> event you
      may cancel. <Code>citationHref</Code>, <Code>citationHost</Code> and <Code>citationLabel</Code> turn your sources
      into the chip's link and text.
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
        The chip is a native link to the first source, which opens a new tab. When that URL isn't http or https, render
        a native button: <Code>inlineCitation.trigger()</Code> gives it <Code>aria-expanded</Code>.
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
        <Code>citationHref</Code> returns only absolute <Code>http:</Code> and <Code>https:</Code> URLs, so others show
        as text. Caller text never renders as markup.
      </li>
      <li>A citation of several sources lists every one in its card, and its chip names the first with “+N”.</li>
    </List>
  ),
  related: ['sources', 'hover-card', 'ai-message'],
})
