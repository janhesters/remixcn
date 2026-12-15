# Inline Citation

A source in the sentence it supports. Inline Citation is an AI Elements pattern: a chip with the source's host name, after the words it supports, and a Hover Card with the source's title, description, quote and link.

- Source: `registry/examples/inline-citation.tsx`, which exposes `inlineCitation` and the URL helpers from `registry/lib/inline-citation-mixins.ts`. Needs `registry/ui/hover-card.tsx` and `button.tsx`, and `registry/lib/styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/inline-citation`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [Inline Citation docs](https://ui.shadcn.com/docs/ai-elements/base/inline-citation), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/inline-citation.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/inline-citation-demo.tsx).

## Usage

```tsx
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
})
```

Render it in your paragraph, right after the words it supports: `<p>Pages stream in parts. <Cite source={source} /></p>`. A model may supply any URL, so pass each one through `citationHref()`: it gives `undefined` for anything but an absolute http or https URL. The chip is a `<button>` then, and the card shows the source as text.

## Roles

| Export | What it is |
| --- | --- |
| `inlineCitation.trigger()` | The chip, on your `<a>` or `<button>` beside `hoverCard.trigger()`: a secondary extra-small Button's look, and a first tap that opens the card |
| `inlineCitation.card()` | The card, on your `<span>` beside `hoverCard.content()`: it resets the sentence's italic, alignment and indent, and stacks its sources while open |
| `inlineCitation.source()`, `title()`, `description()`, `link()`, `quote()` | A source's column, its title, its muted description, its small underlined link and a quote on a `<q>` with a line at its start edge |
| `CitationSource` | `{ url, title?, description?, quote? }` |
| `citationHref`, `citationHost`, `citationLabel` | A safe link destination, the host without `www.`, and the chip's text, such as "example.com +2" |
| `InlineCitationExample` | A reply with three citations, the last citing two sources. A client entry |

## Behavior

- **In a paragraph.** Every part goes on phrasing content (`span`, `a`, `button`, `q`), so a citation sits inside a `<p>`. A `<div>` would end the paragraph in the server's HTML, so the card is a span, left in place without `hoverCard.Portal`.
- **Pointer and keyboard.** The card opens after the pointer rests on the chip, 10ms in the examples, as in shadcn, or at once on keyboard focus, and stays while the pointer or focus is on it. Tab moves from the chip into the card's links. Escape closes it and returns focus to the chip.
- **Mouse.** A click on a linked chip follows its link at once, since resting the pointer on the chip already shows the card.
- **Touch and pen.** Hover Card never opens on touch, so a tap would only follow the link. `inlineCitation.trigger()` makes the first tap or pen press on a linked chip open the card, without leaving the page, and a second one follow the link. A tap elsewhere closes it. The chip tells them apart by the `pointerType` of the press before the click; a click from the keyboard follows the link.
- **Events.** Each open and close is Hover Card's `HoverCardOpenChangeEvent`, which bubbles: listen with `onHoverCardOpenChange()` on an element around the citation, and cancel it to keep the card as it is. It replaces the `onOpenChange` callback.
- **The chip.** A link chip works before your script runs and without JavaScript. A button chip opens the card on any press, reports it with `aria-expanded`, and a second tap closes it.
- **Safe links.** Only absolute `http:` and `https:` URLs become links when you pass them through `citationHref()`; show others as text. Caller text never renders as markup.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `HoverCard` | `hoverCard.Context` | The same Hover Card |
| `HoverCardTrigger render={<Button variant="secondary" size="xs" />}`, `delay={10}`, `closeDelay={100}` | `inlineCitation.trigger()` beside `hoverCard.trigger({ delay: 10, closeDelay: 100 })` | A link, not a button, so it works without JavaScript, and a tap opens the card |
| `HoverCardContent className="flex w-64 flex-col gap-1"` | `inlineCitation.card()` beside `hoverCard.content()` on a span | Hover Card's 16rem look in phrasing content |
| Title, description and link | `inlineCitation.title()`, `description()`, `link()` | The link stays underlined |
| AI SDK Elements' `InlineCitationQuote` | `inlineCitation.quote()` | A `<q>`, not a `<blockquote>`, for the paragraph |
| AI SDK Elements' carousel parts | Not ported | The card lists every source instead |
| `hostname()` | `citationHost` | Never throws on a URL that doesn't parse |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/references.test.e2e.ts`: keyboard focus opens the card, Tab reaches its link, and Escape closes it and returns focus; the mouse can move onto the card; a tap opens it and a second tap follows the link (with touch input); a chip without a link is a button that Enter opens; without JavaScript, the chip is a working link and each card stays in its paragraph, hidden; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%. `registry/lib/inline-citation-mixins.test.browser.tsx` mounts the roles on plain elements: hydration, taps, a pen, a canceled open-change event, a button chip's `aria-expanded`, the card's look in an italic paragraph, and a chip without the mixin.
