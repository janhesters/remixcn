// RemixCN Inline Citation: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'

import { citationHost, citationHref, citationLabel, inlineCitation } from '#remixcn/lib/inline-citation-mixins.ts'
import type { CitationSource } from '#remixcn/lib/inline-citation-mixins.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

export { citationHost, citationHref, citationLabel, inlineCitation } from '#remixcn/lib/inline-citation-mixins.ts'
export type { CitationSource } from '#remixcn/lib/inline-citation-mixins.ts'

// A source in the sentence it supports: a small chip with the source's host
// name, and a card with its title, description and link. You render the
// chip and the card inside a hoverCard.Context and give them their
// inlineCitation and hoverCard roles. The card opens while the pointer rests
// on the chip or the chip has keyboard focus, and Tab moves into its link
// next. A tap opens it too, and a second tap follows the chip's link, so
// touch reaches the card.
//
// Render the parts in your client entry, as InlineCitationExample does.
// Before it runs, and without JavaScript, the chip is a plain link to the
// first source, and the card stays hidden in its paragraph.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const hiddenStyles = css(visuallyHidden)

const textStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(3),
  width: '100%',
  maxWidth: '24rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.625,
  '& p': { margin: 0 },
})

const sources = {
  streaming: {
    url: 'https://docs.example.com/guides/streaming',
    title: 'Streaming responses',
    description: 'How the server sends a page to the browser in parts.',
  },
  fallback: {
    url: 'https://docs.example.com/reference/frame',
    title: 'Frame',
    description: 'Shows a fallback until the content inside it has loaded.',
    quote: 'The finished HTML replaces the fallback in the same response.',
  },
  serverOnly: {
    url: 'https://www.example.org/articles/server-rendering',
    title: 'Rendering on the server',
    description: 'Components that render ahead of time and send no code.',
  },
  chunked: {
    url: 'https://developer.example.net/http/transfer-encoding',
    title: 'Transfer-Encoding',
    description: 'Send a response as a series of chunks.',
  },
} satisfies Record<string, CitationSource>

/**
 * A reply with a citation after each claim. Hover a chip, give it keyboard
 * focus or tap it to see its source. The last one cites two sources. Only
 * http and https URLs become links: `citationHref()` gives `undefined` for
 * any other, and the chip is a button then.
 */
export const InlineCitationExample = clientEntry(import.meta.url, function InlineCitationExample() {
  let cite = (cited: CitationSource[]) => {
    let href = citationHref(cited[0]!.url)
    let label = citationLabel(cited.map((source) => source.url))

    return (
      <hoverCard.Context>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}
          >
            {label}
            <span mix={hiddenStyles}> (opens in a new tab)</span>
          </a>
        ) : (
          <button mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}>{label}</button>
        )}
        <span mix={[inlineCitation.card(), hoverCard.content()]}>
          {cited.map((source, index) => {
            let link = citationHref(source.url)
            let host = citationHost(source.url)

            return (
              <span key={`${index}:${source.url}`} mix={inlineCitation.source()}>
                <span mix={inlineCitation.title()}>{source.title?.trim() || host}</span>
                {source.description ? <span mix={inlineCitation.description()}>{source.description}</span> : null}
                {link ? (
                  <a href={link} target="_blank" rel="noreferrer" mix={inlineCitation.link()}>
                    {host}
                    <span mix={hiddenStyles}> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span mix={inlineCitation.description()}>{host}</span>
                )}
                {source.quote ? <q mix={inlineCitation.quote()}>{source.quote}</q> : null}
              </span>
            )
          })}
        </span>
      </hoverCard.Context>
    )
  }

  return () => (
    <div mix={textStyles}>
      <p>
        The server streams a page in parts, so it shows up before every request finishes. {cite([sources.streaming])}
      </p>
      <p>
        Wrap a slow part of the page in a frame and the server sends its fallback first. When the data arrives, the
        finished HTML streams into the same response. {cite([sources.fallback])} Parts that render only on the server
        help here, because their code never reaches the browser. {cite([sources.serverOnly, sources.chunked])}
      </p>
    </div>
  )
})
