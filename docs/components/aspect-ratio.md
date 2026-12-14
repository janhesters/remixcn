# Aspect Ratio

Keeps its content at a width-to-height ratio, with the native CSS `aspect-ratio` property.

- Source: `registry/ui/aspect-ratio.tsx`, which delegates to `registry/lib/aspect-ratio-mixin.tsx`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/aspect-ratio-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`aspect-ratio.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/aspect-ratio.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/aspect-ratio).

## Usage

```tsx
import { aspectRatio } from '#remixcn/ui/aspect-ratio.tsx'

<div mix={aspectRatio(16 / 9)}>
  <img src="/chart.png" alt="Revenue by month" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
</div>
```

## API

### `aspectRatio(ratio)`

A mixin for the element you render, such as a `<div>` or a `<figure>`. `ratio` is a number such as `16 / 9`. It adds `--ratio` to the element's `style`, next to the style you set, and its rule sets `aspect-ratio: var(--ratio)` and `position: relative`, first, so a `css()` mixed in after it wins. A ratio that isn't a positive finite number is left out, so the box sizes by its content. It sets `data-slot="aspect-ratio"` unless the element names its own.

## Composition

- Position the content yourself, as in shadcn: absolute and filling the box, with `object-fit` for an image.
- The box takes its shape from CSS, before the image loads and without JavaScript, so nothing moves when it arrives.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `AspectRatio` with `ratio` and `--ratio` | `aspectRatio(ratio)` on your element, with `--ratio` | A ratio that isn't positive or finite is dropped |
| `relative aspect-(--ratio)` | Same, in its `css()` | |
| Docs: the lead demo, Square, Portrait, RTL | `AspectRatioDemo`, `AspectRatioSquare`, `AspectRatioPortrait`, `AspectRatioRtl` | shadcn's ratios and widths, in its order (#235). The photo is a light gray gradient drawn inline, about as light as shadcn's grayscale avatar, dimmed in the dark theme as shadcn's `dark:brightness-20` dims it, since the site loads no outside image |
| Example file: 16:9, 1:1, 9:16, 21:9 | `AspectRatioRatios`, `AspectRatioVideo` | |

## Accessibility checks

Automated: the server HTML sets the ratio on the caller's element, a caller's style stays, a new ratio and the mixin's removal apply after hydration, and invalid ratios fall back to the content's size. Images in the examples have alt text. The page passes axe-core's WCAG 2.2 A and AA rules and fits 320px with text at 200%. This isn't an accessibility certification.
