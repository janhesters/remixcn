# Batch #1512: Carousel beside Nova

[#1512](https://github.com/janhesters/remixcn/issues/1512) gives Carousel's Vertical and Autoplay examples the height of shadcn's Nova page, and stops autoplay for good after a hover or a touch, as shadcn's does. [`carousel.md`](../../carousel.md) has the results, and [`evidence/carousel/1512/`](../../evidence/carousel/1512/) the measurements and pictures.

[`carousel.ts`](carousel.ts) compares shadcn's Carousel page, which draws Nova, with two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **The examples.** It reads the size, place, spacing, border and color of each part in the seven examples both pages have, and pictures them at the first slide, at rest and with the keyboard's focus on Next.
- **Presses.** With real pointer coordinates, or taps on the phone, it presses Next in the middle and one pixel inside three of its edges, counts the pixels that take a press, and reads how the held button moves.
- **Keys.** It presses each arrow key on Previous, and Enter on Next up to the last slide, and reads where the focus ends.
- **Autoplay.** It watches the slides for longer than two delays while and after a mouse, the keyboard's focus or a finger was there, and with reduced motion.

For the pictures and presses it holds shadcn's own timer, so each side shows the same slide. The autoplay runs leave it alone.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4912 node apps/docs/preview.ts <before folder>
PORT=4913 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1512/carousel.ts --before http://localhost:4912 --after http://localhost:4913 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Left for #1547

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the parity records that several components share, once this batch and its family's evidence have landed. Until then, these files are as on main and still describe Carousel before #1512. The proposals:

| Shared file | Finding or row | Component | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- | --- | --- |
| [`rows/245.json`](../../rows/245.json) | The `carousel` row | Carousel | Stays **Pending**, with the fields below | [`carousel.md`](../../carousel.md#nova-comparison), [`summary.md`](../../evidence/carousel/1512/summary.md) | [#1479](https://github.com/janhesters/remixcn/issues/1479), [#1482](https://github.com/janhesters/remixcn/issues/1482), [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| [`rows/245-carousel-resizable-scroll-area.md`](../../rows/245-carousel-resizable-scroll-area.md#carousel) | `carousel-orientation`: row 106, and row 105's keys | Carousel | The height is fixed, and Left and Right work too. The line below replaces the old one | [What changed](../../carousel.md#what-changed) | None for the height. [#1479](https://github.com/janhesters/remixcn/issues/1479) for row 105 |
| The same | `carousel-plugin`: row 156 | Carousel | The restart after a hover is fixed. The line below replaces the old one | [Autoplay](../../evidence/carousel/1512/summary.md#autoplay) | None. The stop button stays under row 105, [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| [`prior-decisions.md`](../../prior-decisions.md#decisions) | Row 105 | Carousel | **Keep**, with its reason corrected: "Left and Right still move Vertical" wasn't true before #1512, and is now | [Presses and keys](../../evidence/carousel/1512/summary.md#presses-and-keys) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| [`style-differences.md`](../../style-differences.md) | `carousel-b2df1`, `carousel-e53a4` | Carousel | Still a **Fix**, with another cause: the 2px are the Card's border, not the page's width. The view is 192px wide on both | [The recorded catalog comparison](../../carousel.md#the-recorded-catalog-comparison) | [#1536](https://github.com/janhesters/remixcn/issues/1536), in place of [#1482](https://github.com/janhesters/remixcn/issues/1482) |

[`resolved/1512.json`](../../resolved/1512.json) already settles rows 36, 106 and 156 for Carousel, so `outstanding.json` needs no change. Rows 23, 85 and 105 stay open there under [#1479](https://github.com/janhesters/remixcn/issues/1479). `states.md` needs none either.

The fields of the `carousel` row in `rows/245.json`:

```json
{
  "name": "carousel",
  "result": "pending",
  "summary": "PR #288 matches every example's order, width, slides per view, Card slides and round buttons, and their keys and buttons. Since #1512, Vertical and Autoplay are as tall as Nova's, and autoplay stays stopped after a hover or a touch. Focus at the ends, Up and Down, the reading direction of the arrow keys and the autoplay toggle differ for accessibility. Pending on the differences other issues own, such as the Card's border (#1536) and the focus outline and icons (#1479).",
  "evidence": [
    "carousel.md#nova-comparison",
    "evidence/carousel/1512/summary.md",
    "rows/245-carousel-resizable-scroll-area.md#carousel",
    "rows/245-carousel-resizable-scroll-area.md#base-styles-on-the-current-base",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/base-styles.md#carousel",
    "https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/pairs-after",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/interact-after.json",
    "https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/state-pairs-after",
    "sweep-410.md#carousel",
    "evidence/sweep-410/carousel/summary.md",
    "evidence/sweep-410/carousel/capture.json"
  ],
  "findings": [
    "carousel.md#what-still-differs",
    "sweep-410.md#carousel"
  ],
  "fix": [
    "https://github.com/janhesters/remixcn/pull/288",
    "https://github.com/janhesters/remixcn/pull/1548"
  ]
}
```

The two lines of the Carousel table in `rows/245-carousel-resizable-scroll-area.md`:

```md
| `carousel-orientation` | `CarouselVertical` | Fixed; differs for accessibility | 320px wide with two cards in view, as shadcn's. The viewport was 270px tall, where shadcn's is 266px; since [#1512](../carousel.md#nova-comparison) both are 266px. Up and Down move it too; shadcn's moves only with Left and Right, which RemixCN's takes as well since #1512. |
| `carousel-plugin` | `CarouselAutoplay` | Fixed; differs for accessibility | 320px wide, where it was 384px. It rotates every 2 seconds and holds while hovered, as shadcn's. It has a stop button (WCAG 2.2.2), and since [#1512](../carousel.md#nova-comparison) it stays stopped once the pointer leaves, as shadcn's. |
```
