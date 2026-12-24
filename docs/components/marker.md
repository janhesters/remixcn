# Marker

A line of status, a note, or a labelled divider in a conversation, such as "Explored 4 files" or "Today".

- Source: `registry/ui/marker.tsx`, which delegates to `registry/lib/marker-mixin.ts`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/marker-example.tsx`. Run them with `bun run conversation-examples`.
- Upstream: shadcn/ui [`marker.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/marker.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/marker).

## Usage

```tsx
import { css } from 'remix/component'

import { shimmer } from '#remixcn/lib/styles.ts'
import { marker } from '#remixcn/ui/marker.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const shimmering = css(shimmer())

<div role="status" mix={marker()}>
  <span mix={marker.icon()}>
    <Spinner decorative />
  </span>
  <span mix={[marker.content(), shimmering]}>Checking the logs…</span>
</div>

<div mix={marker({ variant: 'separator' })}>
  <span mix={marker.content()}>Today</span>
</div>

<a href="/pulls/42" mix={marker()}>
  <span mix={marker.content()}>View the pull request</span>
</a>
```

## API

Each mixin goes on an element you render and gives it its look's `css()` rule and its data attributes. A `data-slot` you set yourself stays. Remix orders each `css()` rule by where the page first renders it, not by its place in `mix`: a rule made for your element and mixed in after a role first renders after the look's, so it wins, but a rule that another element rendered first, such as a shared `css()` an earlier paragraph uses, loses. For a sure override, use the style attribute, a rule in `@layer app`, or a token such as `--muted-foreground`:

```tsx
<div mix={marker()} style={{ color: 'var(--foreground)' }}>
  <span mix={marker.content()}>Invoice sent</span>
</div>
```

| Mixin | Options | Notes |
| --- | --- | --- |
| `marker(options?)` | `variant`: `'default'`, `'border'` or `'separator'` | On a `<div>`, or a native `<a>` or `<button>`, which keeps its role. No role; give one that changes while work runs `role="status"` |
| `marker.icon()` | | A decorative 1rem icon, usually on a `<span>`, with `aria-hidden="true"` |
| `marker.content()` | | The text, usually on a `<span>`. Long words break. In a separator, it's centered and wraps between the lines |

`markerVariantNames` lists the variants. `shimmer()` in `registry/lib/styles.ts` is shadcn's `shimmer` utility as a style object. Its highlight comes from the text's own color, as shadcn's does. With more contrast, it sits between `--foreground` and `--muted-foreground`, so text on the page or a card keeps 4.5:1 through the sweep; set `--shimmer-color` for text on another surface.

## Composition

- **Status.** For a step that runs, such as "Thinking…", set `role="status"`, so assistive technology announces each change, and mark the spinner `decorative`, since the text says the same.
- **Labelled dividers.** Use the separator variant without a role. Its lines are decorative, and its text reads as ordinary content. Don't add `role="separator"`, which would hide the label.
- **Icon only.** A marker without text needs a name, such as `role="img"` and `aria-label="Synced"`.
- **Links and buttons.** Use `marker()` on a native element. A link is underlined; a button drops its native box and keeps the browser's cursor, the arrow, as shadcn's does.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Marker`, `MarkerIcon`, `MarkerContent`, `markerVariants` | `marker()`, `marker.icon()`, `marker.content()` on your own elements | Mixins instead of class names |
| `render` | `marker()` on the native element | |
| Separator `before:`/`after:` with `bg-border` | Pseudo-elements drawn with a top border | So forced colors keep them. Each keeps 1rem, so a long label wraps between visible lines |
| Separator content `flex-none` | `flex: 0 1 auto` | So a long label wraps instead of overflowing |
| Border `border-b pb-2` | Same, with a logical border | |
| `[a]:underline`, `[a]:hover:text-foreground` | Same | |
| `text-left` | `text-align: start` | Follows right-to-left text |
| The `shimmer` utility from the `shadcn` package | `shimmer()` in `styles.ts` | Still for reduced motion, plain text in forced colors. The same highlight, which fades light text to about 1.3:1. With more contrast, it sits between `--foreground` and `--muted-foreground`, so the text keeps 4.5:1 |
| Docs: the demo, Variants, Status, Shimmer, Separator, Border, With Icon, Links and Buttons, in that order and with the same text | `MarkerDemo`, `MarkerVariants`, `MarkerStatus`, `MarkerShimmer`, `MarkerSeparator`, `MarkerBorder`, `MarkerWithIcon`, `MarkerLinksAndButtons` (#254) | Plus `MarkerRtl`. The icons are Lucide's, at the version shadcn pins, and the spinner is `decorative`, since the text says the same. The revert button's `toast()` is Sonner's, in the page's Toaster |
| Examples: Accordion, Drawer | Not ported | |

## Accessibility checks

Automated: a running marker is a `role="status"` named by its text alone, its spinner hidden; the shimmer animates only without reduced motion, takes shadcn's highlight, and keeps 4.5:1 through the sweep in both schemes with more contrast; separator lines stay in forced colors; a marker button works with Enter; text reaches 4.5:1 in both themes with more contrast; the page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%. This isn't an accessibility certification.

Manual gaps: how often screen readers repeat a fast-changing status was not checked with a screen reader.
