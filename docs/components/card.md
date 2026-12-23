# Card

A surface that groups a title, a description, an action, content and a footer about one subject.

- Source: `registry/ui/card.tsx`, which delegates to `registry/lib/card-mixin.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/card-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`card.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/card.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/card).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'

<div mix={card()}>
  <div mix={card.header()}>
    <h3 mix={card.title()}>INV-0042</h3>
    <p mix={card.description()}>Due 4 November</p>
    <div mix={card.action()}><button mix={button({ variant: 'link' })}>Edit</button></div>
  </div>
  <div mix={card.content()}>€1,200.00</div>
  <div mix={card.footer()}><button mix={button()}>Send</button></div>
</div>
```

## API

You render each element, such as a `<div>`, an `<article>`, an `<h3>` or a `<p>`, and give it its role's mixin. Each returns its rule first, so a `css()` mixed in after it wins, and sets shadcn's `data-slot` unless the element names its own.

| Mixin | Gives the element | Options |
| --- | --- | --- |
| `card(options?)` | The surface, with `data-size` | `size`: `'default'` (1rem spacing) or `'sm'` (0.75rem) |
| `card.header(options?)` | A grid of the title, the description and an action | `border`: a line under it, with the card's spacing |
| `card.title()` | The title's look, without a margin, on the heading or `<div>` you pick | |
| `card.description()` | Muted text under the title | |
| `card.action()` | The header's end column, beside the title and description | |
| `card.content()` | The card's inline padding | |
| `card.footer()` | A wrapping row on a muted band with a line above it, along the card's bottom edge, with `data-border` | |

`--card-spacing` on the card sets the padding and gaps of every part.

## Composition

- **Headings and landmarks.** Render the title as the heading that fits the page's outline, or as a `<div>` when it shouldn't join it. To make a card a landmark, add `role="region"` and `aria-labelledby` pointing at the title, as the form example does.
- **Images.** An image that starts the card reaches its top and side edges.
- **Edge to edge.** Undo the content's padding with negative margins of `var(--card-spacing)` and use the same spacing inside, as the Edge to edge example does. Content that scrolls, such as its terms, is a region a keyboard can reach.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Card` with `size` and `--card-spacing` | `card({ size })` on your element, and `--card-spacing` | Each part is a mixin on the element you render (R-1667) |
| `ring-1 ring-foreground/10` | A 1px border in `--foreground` at 10%, over what's behind the card | Stays visible in forced colors. It lies inside the card's size, where the ring lies outside it, so a card is 2px taller and its parts are 2px narrower |
| `CardHeader` grid with `has-data-[slot=card-action]` columns and `@container/card-header` | Same, with `container-name: card-header` | |
| Nova's `[--card-spacing:--spacing(4)]`, `data-[size=sm]:[--card-spacing:--spacing(3)]`, no shadow | Same | |
| `[.border-b]:pb-(--card-spacing)` on the header | `card.header({ border: true })` | A Tailwind class can't reach a component without Tailwind |
| Nova's footer: `bg-muted/50 border-t p-(--card-spacing)`, and the card's `has-data-[slot=card-footer]:pb-0` | Same | The footer keeps a 0.5rem gap between its parts, the `gap-2` every upstream footer of several parts adds. The Image example's footer has one button and sets no gap, as upstream's |
| `CardTitle` `leading-snug`, `CardDescription` | `card.title()`, `card.description()` | You pick the title's element, such as an `<h3>`. Long words break |
| `CardAction` `col-start-2 row-span-2` | Same | |
| `CardFooter` `flex items-center` | Also wraps | So buttons never overflow a narrow card |
| `has-[>img:first-child]:pt-0`, rounded image corners | Same; the card clips its corners | |
| Docs: the demo, then Size, Spacing, Edge to edge, Image, RTL | `CardDemo`, `CardSmall`, `CardSpacing`, `CardEdgeToEdge`, `CardImage`, `CardRtl`, in that order | The login form posts to the action you pass. Spacing's buttons are a Toggle Group in a client entry. Image draws its own gradient instead of a remote avatar |
| Examples: Login, Header and Footer with Border | `CardWithForm`, `CardSizes`, after the reference's | The form uses the shared Input and Label |

## Accessibility checks

Automated: every part and its order on the server; the action sits in the end column; a form in a card submits from its footer button; the card's edge mixes with the page behind it and stays visible in forced colors; descriptions are 4.5:1 or more in both themes with more contrast; the page fits 320px with text at 200% and passes axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
