# Skeleton

The look of a placeholder shape that pulses while content loads, as a mixin on the element you render.

- Source: `registry/ui/skeleton.tsx`, which delegates to `registry/lib/skeleton-mixin.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/skeleton-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`skeleton.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/skeleton.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/skeleton).

## Usage

```tsx
import { skeleton } from '#remixcn/ui/skeleton.tsx'

<p role="status" mix={css(visuallyHidden)}>Loading the invoice</p>
<div aria-busy="true">
  <div aria-hidden="true" mix={[skeleton(), css({ width: '12rem', height: '1rem' })]} />
</div>
```

## API

### `skeleton()`

Takes no options and returns the look's rule, a muted background, rounded corners and a pulse, then `data-slot="skeleton"`, unless you set your own. It sets no size: give one with a `css()` or a style. A `css()` that changes the look itself, such as its corners, wins only when it first renders after the look's rule, as one made for that element does; a rule another element rendered first loses. For a sure override, use the style attribute, a rule in `@layer app`, or a token such as `--radius-md`. The pulse stops for reduced motion. In forced colors, which drop the background, a border in `CanvasText` draws the shape. `aria-hidden="true"` is yours to write.

## Composition

A skeleton says nothing to assistive technology. Mark the region that loads with `aria-busy="true"`, and say what loads in a status outside that region, as the examples' `Loading` component does: assistive technology may hold back changes inside a busy region until it's no longer busy, so a status inside it could be cleared before anyone hears it. The Reload example shows the whole cycle, and says when it's done.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Skeleton` `animate-pulse bg-muted rounded-md` | `skeleton()` on your element | |
| — | `aria-hidden="true"` on your element | Placeholder shapes aren't content |
| — | Still for reduced motion; a border in forced colors | |
| Docs: the demo, then Avatar, Card, Text, Form, Table, RTL | `SkeletonDemo`, `SkeletonAvatar`, `SkeletonCard`, `SkeletonText`, `SkeletonForm`, `SkeletonTable`, `SkeletonRtl`, in that order, then `SkeletonReload` | Each adds a visually hidden status that says what loads, and its fixed widths shrink on a narrow screen |
| — | `SkeletonReload` | Busy, a status outside the busy region, then the content and a done status |

## Accessibility checks

Automated: every example's shapes are hidden from assistive technology on the server; every loading status sits outside its busy region; a reloading region turns busy and says what loads, keeps focus on its button, then shows the content and says it's done; the pulse stops for reduced motion; the shape stays visible in forced colors. This isn't an accessibility certification.
