# Inline Citation

A source in the sentence it supports. Inline Citation is an AI Elements pattern: a chip with the source's host name, after the words it supports, and a Hover Card with the source's title, description, quote and link.

- Source: `registry/examples/inline-citation.tsx`, a recipe. Needs `registry/ui/hover-card.tsx` and `button.tsx`, and `registry/lib/styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/inline-citation`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [Inline Citation docs](https://ui.shadcn.com/docs/ai-elements/base/inline-citation), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/inline-citation.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/inline-citation-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/inline-citation installs it in your components directory.
import { Citation } from './inline-citation.tsx'

// Inside your client entry:
<p>
  Pages stream in parts. <Citation sources={[{ url, title, description }]} />
</p>
```

Or compose the parts:

```tsx
<InlineCitation>
  <InlineCitationText>Pages stream in parts.</InlineCitationText>{' '}
  <InlineCitationCard>
    <InlineCitationCardTrigger sources={[url]} />
    <InlineCitationCardBody>
      <InlineCitationSource url={url} title={title} description={description}>
        <InlineCitationQuote>{quote}</InlineCitationQuote>
      </InlineCitationSource>
    </InlineCitationCardBody>
  </InlineCitationCard>
</InlineCitation>
```

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `Citation` | The chip and card from data. No sources render nothing | `sources`, `delay`, `closeDelay` |
| `InlineCitation`, `InlineCitationText` | Spans for the cited words and their chip | `span` props |
| `InlineCitationCard` | Holds whether the card is open. Renders no element | `defaultOpen`, `onOpenChange(open)` |
| `InlineCitationCardTrigger` | The chip: the first host name, and "+2" for more sources, with a secondary extra-small Button's look | `sources` (URLs), `delay` (10), `closeDelay` (100), `class`, `id`, `mix` |
| `InlineCitationCardBody` | The card, a `<span>` in the top layer, right after the chip | `span` props and Hover Card's placement props |
| `InlineCitationSource` | A source's title, description and new-tab link | `url`, `title`, `description`, `children` |
| `InlineCitationQuote` | Quoted words, in a `<q>` with a line at its start edge | `q` props |
| `CitationSource` | `{ url, title?, description?, quote? }` | |
| `citationHref`, `citationHost`, `citationLabel` | The plain functions behind the parts | |
| `InlineCitationExample` | A reply with three citations, the last citing two sources. A client entry | |

## Behavior

- **In a paragraph.** Every part renders phrasing content (`span`, `a`, `button`, `q`), so a citation sits inside a `<p>`. A `<div>` would end the paragraph in the server's HTML, so the card is a span made a hover card with `hoverCard.content()`, left in place without `hoverCard.Portal`.
- **Pointer and keyboard.** The card opens 10ms after the pointer rests on the chip, or at once on keyboard focus, and stays while the pointer or focus is on it. Tab moves from the chip into the card's links. Escape closes it and returns focus to the chip.
- **Mouse.** A click on a linked chip follows its link at once, also after Escape closed the card, since resting the pointer on the chip already shows the card.
- **Touch and pen.** Hover Card never opens on touch, so a tap would only follow the link. Here the first tap or pen press on a linked chip opens the card, without leaving the page, and a second one follows the chip's link, as on many touch screens. A tap elsewhere closes it. The chip tells them apart by the `pointerType` of the press before the click; a click from the keyboard follows the link.
- **The chip.** It's a native link to the first source, which opens a new tab, so it works before your script runs and without JavaScript. When that URL isn't http or https, it's a native button that opens the card instead, with `aria-expanded`.
- **Safe links.** Only absolute `http:` and `https:` URLs become links; others show as text. Caller text never renders as markup.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `HoverCard` | `InlineCitationCard` | Holds the open state, so a tap can open it |
| `HoverCardTrigger render={<Button variant="secondary" size="xs" />}`, `delay={10}`, `closeDelay={100}` | `InlineCitationCardTrigger` with `button()` and `hoverCard.trigger()` | A link, not a button, so it works without JavaScript; the label counts extra sources as AI SDK Elements does |
| `HoverCardContent className="w-64"` | `InlineCitationCardBody`, a span with `hoverCard.content()` | Hover Card's look in phrasing content, `18rem` wide within the room on screen |
| Title, description and link | `InlineCitationSource` | |
| AI SDK Elements' `InlineCitationQuote` | `InlineCitationQuote` | A `<q>`, not a `<blockquote>`, for the paragraph |
| AI SDK Elements' carousel parts | Not ported | The card lists every source instead |
| `hostname()` | `citationHost` | Never throws on a URL that doesn't parse |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/references.test.e2e.ts`: keyboard focus opens the card, Tab reaches its link, and Escape closes it and returns focus; the mouse can move onto the card; a tap opens it and a second tap follows the link (with touch input); a chip without a link is a button that Enter opens; without JavaScript, the chip is a working link and each card stays in its paragraph, hidden; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
