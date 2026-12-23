# Bubble

A message surface that sizes to its text, in seven looks, aligned to the start or the end, with reactions on its edge.

- Source: `registry/ui/bubble.tsx`, which delegates to `registry/lib/bubble-mixin.ts`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/bubble-example.tsx`. Run them with `bun run conversation-examples`.
- Upstream: shadcn/ui [`bubble.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/bubble.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/bubble).

## Usage

```tsx
import { on } from 'remix/component'
import { bubble } from '#remixcn/ui/bubble.tsx'

<div mix={bubble({ variant: 'secondary' })}>
  <div mix={bubble.content()}>I checked the registry output and removed the stale route.</div>
  <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
    <span>👍</span>
  </div>
</div>

<div mix={bubble({ variant: 'muted', align: 'end' })}>
  <button type="button" mix={[bubble.content(), on('click', reply)]}>
    I forgot my password
  </button>
</div>
```

## API

Each mixin goes on an element you render, usually a `<div>`, and gives it its look's `css()` rule and its data attributes. A `data-slot` you set yourself stays. Remix orders each `css()` rule by where the page first renders it, not by its place in `mix`: a rule made for your element and mixed in after a role first renders after the look's, so it wins, but a rule that another element rendered first, such as a shared `css()` an earlier paragraph uses, loses. For a sure override, use the style attribute, a rule in `@layer app`, or a token such as `--primary`:

```tsx
<div mix={bubble({ variant: 'outline' })}>
  <p mix={bubble.content()} style={{ color: 'var(--destructive)' }}>
    Payment failed
  </p>
</div>
```

| Mixin | Options | Notes |
| --- | --- | --- |
| `bubble(options?)` | `variant`: `'default'`, `'secondary'`, `'muted'`, `'tinted'`, `'outline'`, `'ghost'` or `'destructive'`. `align`: `'start'` (default) or `'end'` | Up to 80% of its column wide; a ghost bubble may span it. In an end `Message`, it moves to the end too |
| `bubble.content()` | | The framed text. Long words break. On a native `<a>` or `<button>`, the whole bubble is one control |
| `bubble.reactions(options?)` | `side`: `'bottom'` (default) or `'top'`. `align`: `'end'` (default) or `'start'` | Overlaps that edge, 0.75rem from that end |
| `bubble.group()` | | Stacks consecutive bubbles from one sender. Give each bubble its own `align` |

`bubbleVariantNames` lists the variants.

## Composition

- **Meaning beyond color.** The variants tell people apart by color. Say who wrote a message in text nearby, such as in `message.header()`, and say a failure in the text of a destructive bubble.
- **Reactions.** Name a row of emoji once, with `role="img"` and an `aria-label` such as "Reactions: thumbs up and 3 more". Make interactive reactions buttons, each with its own name and `aria-pressed`. The row overlaps the bubble, so leave room above or below it.
- **Links and buttons.** Use `bubble.content()` on a native element, so the whole bubble is one control named by its text, with the theme's focus ring.
- **Show more.** As shadcn's, the Show more example shows the first 180 characters and toggles the rest with a button that has `button({ variant: 'link' })`. Collapsible renders no panel there, so the button carries `aria-expanded` and `aria-controls` itself.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `BubbleGroup`, `Bubble`, `BubbleContent`, `BubbleReactions` | `bubble.group()`, `bubble()`, `bubble.content()`, `bubble.reactions()` on your own elements | Same data attributes |
| Seven variants on the content from the bubble's class | The content's own rule reacts to its bubble's `data-variant` | So no rule depends on the order Remix renders them in |
| `max-w-[80%]`, ghost `max-w-full`, `self-end` | Same | |
| `BubbleContent` with `render` | `bubble.content()` on the native element | |
| `focus-visible:ring-3` on links and buttons | The theme's 2px outline | Stays visible in forced colors |
| No cursor of its own | Same | The browser's: the arrow over a button, the hand over a link |
| `border-transparent` | Same; 1px of padding in its place on a ghost bubble | Same size. Forced colors draw each frame, and leave ghost text unframed |
| Destructive `text-destructive` | The same red, mixed with 25% `--foreground` with more contrast | Reaches 4.5:1 |
| Tinted `oklch(from var(--primary) …)` with `dark:` | The same colors through `light-dark()` | Follows `data-theme` |
| Reactions `left-3`/`right-3`, `ring-3 ring-card` | Logical insets, a 3px `--card` shadow and a transparent outline | Mirrors in right-to-left text. The outline takes no room, so the row is 24px tall as Nova's, and draws a frame in forced colors |
| `wrap-break-word` | `overflow-wrap: anywhere` | So a long link fits a narrow screen |
| Docs: the demo, Variants, Alignment, Bubble Group, Links and Buttons, Reactions, Show More, Tooltip, Popover, in that order and with the same text | `BubbleDemo`, `BubbleVariants`, `BubbleAlignment`, `BubbleGrouped`, `BubbleLinksAndButtons`, `BubbleWithReactions`, `BubbleShowMore`, `BubbleTooltip`, `BubblePopover` (#254) | Plus `BubbleSizes`, `BubbleReactionButtons` and `BubbleRtl`. The ghost bubble's Markdown is plain paragraphs, since RemixCN has no Markdown runtime. The read receipt's icon button is named Read, and its tooltip describes it. `toast()` is Sonner's, in the page's Toaster |

## Accessibility checks

Automated: text escapes on the server; reaction toggles report `aria-pressed`; a button bubble works with Enter and shows its toast; Show more reports `aria-expanded`; text reaches 4.5:1 in every variant in both themes with more contrast; frames, the reactions' too, stay in forced colors; a reaction row is 24px tall; reactions mirror in right-to-left text; the page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%. This isn't an accessibility certification.

Manual gaps: how screen readers read a reaction row named with `role="img"` was not checked with a screen reader.
