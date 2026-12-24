# Badge

A small label for a status, a count or a category, in six variants, as `badge()`, a mixin for the `<span>` or link you render.

- Source: `registry/ui/badge.tsx`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/badge-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`badge.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/badge.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/badge).

## Usage

```tsx
import { badge } from '#remixcn/ui/badge.tsx'

<span mix={badge({ variant: 'secondary' })}>Paid</span>
<a href="/invoices?status=overdue" mix={badge({ variant: 'destructive' })}>3 overdue</a>
```

## API

### `badge(options?)`

Returns the mixins that give the element you render a badge's look, `data-slot="badge"` and `data-variant`: a `<span>` for a label, or a native link, which keeps its link role and navigation. `variant` is `'default'`, `'secondary'`, `'destructive'`, `'outline'`, `'ghost'` or `'link'`, and `badgeVariantNames` lists them. Your own attributes and mixins stay; a `css()` mixed in after it wins. `aria-invalid="true"` draws a red border.

## Composition

- **Icons and spinners.** Mark one with `data-icon="inline-start"` or `"inline-end"` to tighten the padding on that side. A spinner next to text is `decorative`.
- **Links.** Only a badge that is a link reacts to the pointer and shows the focus ring.
- **Long text** wraps when the badge would be wider than its container.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Badge` with `render` | `badge()` on the element you render (R-1667) | A link keeps its own role |
| Six variants | Same names and colors | |
| `[a]:hover` colors | Same, with outline's and ghost's muted text | Ghost's and link's hovers apply only to links too, so a plain badge never looks clickable. Secondary mixes in 5% `--foreground` instead of fading to 80%, which changes its light fill by only 2 of 255 |
| `h-5 py-0.5` | A 20px minimum height without block padding | The fixed height absorbs the padding, so text and icons sit in the same place. With a minimum height, the padding would make one line 22px |
| `whitespace-nowrap overflow-hidden` | Wraps only when it would overflow | So no text is cut off on a narrow screen or with large text |
| `has-data-[icon=…]` padding, `[&>svg]:size-3!` | Same, with `!important`, so a Spinner takes 12px too | |
| `focus-visible:ring-[3px]` | The theme's 2px outline and a `--ring` border | Stays visible in forced colors |
| `aria-invalid:border-destructive` | `invalidBorder` | The border alone, as shadcn draws it at rest |
| Destructive `text-destructive` on its tint | The same red, mixed with 25% `--foreground` with more contrast | As in Button, to reach 4.5:1 |
| Docs: Demo, Variants, With Icon, With Spinner, Link, Custom Colors, RTL | `BadgeDemo`, `BadgeVariants`, `BadgeWithIcons`, `BadgeWithSpinner`, `BadgeAsLink`, `BadgeCustomColors`, `BadgeRtl`, in that order | |
| Example: Long Text | `BadgeLongText` | |
| — | `BadgeInvalid` | |

## Accessibility checks

Automated: every variant renders on the server, links keep their href, text is 4.5:1 or more in both themes with more contrast, link badges show a focus ring also in forced colors, arrows mirror in right-to-left text, and the page fits 320px with text at 200%. Screen readers weren't run. This isn't an accessibility certification.
