# Batch #1621: Carousel's arrows on a phone beside Nova

[#1621](https://github.com/janhesters/remixcn/issues/1621) puts Previous and Next beside the slides on a phone, as shadcn's page does. They sat below the slides on every window up to 418px wide.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`arrows.ts`](arrows.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/carousel, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| Before | A static build of `ccdd03589`, main's commit this change starts from |
| After | A static build of `c7869d32b`, this change's code |
| Windows | 320, 360, 390 and 414px wide with touch, 1280×800, and 320 and 390px with text at 200% |

[`summary.md`](../../evidence/carousel/1621/summary.md) lists every value, and [`arrows.json`](../../evidence/carousel/1621/arrows.json) has every reading.

## Results

| Window | Examples | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 360, 390 and 414px | Lead, Sizes, Spacing, API, Autoplay, RTL | Beside | Below | **Beside**, 20px from the slides as in shadcn |
| 360, 390 and 414px | Loop, Invoices | No such example | Below | **Beside** |
| 320px | API, Autoplay | Beside | Below | **Beside**, with 3px between the focus outline and the frame |
| 320px | Lead, Sizes, Spacing, RTL | Beside, cut off by the frame's edge | Below | Below |
| 320 and 390px, text at 200% | All | Beside, cut off, and the page scrolls sideways | Below | Below, and the page doesn't scroll sideways |
| 1280px | All | Beside | Beside | Beside |
| Every window | Vertical | Above and below | The same | The same |

No slide, card, arrow or color changed at any of these sizes. At 390px, the lead's view is 192×224px and its card 184×216px, before and after.

### Where the arrows move

| Slides on a phone | Examples | The example needs | On the docs page, that's a window of | Left beside the focus outline there |
| --- | --- | --- | --- | --- |
| 12rem | Lead, Sizes, Spacing, RTL, Loop, Invoices | 13.75rem, 220px | 350px | 2px on each side |
| 10rem | API, Autoplay | 11.75rem, 188px | 318px | 2px on each side |

**Why it fits.** An arrow and its gap take 48px on each side of the slides, and the focus outline 4px more. So 192px of slides need 296px. The frame lends the 40px of padding on each side, which leaves 216px for the example itself. The cutoff is 4px higher, so the outline never touches the frame's edge.

**Why not 16rem.** The brief proposed it as a start. At 360px the example has 230px, less than 256px, so the arrows would still sit below the slides there.

**Why the slides kept their size.** Beside the arrows, the slides took the example's width minus 96px, 164px at 390px. Now they never get smaller than their phone width, 192px or 160px, and the arrows reach into the frame's padding.

### Presses, focus and keys

These are the same before and after:

| What | shadcn | RemixCN |
| --- | --- | --- |
| Taps at 360 and 390px and clicks at 1280px, in the middle of each arrow and 1px inside its four edges | Each moves one slide | The same, in all eight horizontal examples |
| Arrow size | 28×28px | The same |
| Held | Moves 1px down | The same |
| Border and fill | 1px, `rgb(229, 229, 229)` on white. Dark: white at 15% on white at 4% | The same |
| API's count at the last slide | Slide 5 of 5 | The same |

Next takes a press on 673px² on shadcn's page and on 668 to 677px² here. A round button on another fraction of a pixel covers a few pixels more or less.

The [Carousel suite](../../../../test/carousel.test.e2e.ts) covers native scrolling without a script, announcements, focus at the ends, keys, autoplay and reduced motion, and passes in Chromium, Firefox and WebKit. Its new test checks the arrows' place, room and press area at each width in both directions.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| At 320px, the lead's arrows sit below the slides | Beside them, shadcn's are cut off by the frame | Kept |
| A card is 2px smaller, or 2px taller where its number sets the height | Its hairline is a border, which forced colors keep (row 10) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus stays on Next at the last slide, the stop button, and keys that follow right-to-left text | Rows 85 and 105 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The chevron is `rgb(10, 10, 10)` in light, against black | The Neutral theme's own color (row 8) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Held on a phone, the arrow has the gray hover fill | Button's rule. shadcn hovers only with a mouse | For the PM to route, as in [#1590's batch](../1590/README.md#for-the-shared-records) |
| Vertical is 228px wide at 390px, against 260px | Its example adds 16px of its own on each side | For the PM to route. Not part of this issue |

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Lead, API, Autoplay and RTL | [picture](../../evidence/carousel/1621/pairs/examples-desktop-light.webp) | [picture](../../evidence/carousel/1621/pairs/examples-desktop-dark.webp) | [picture](../../evidence/carousel/1621/pairs/examples-phone-light.webp) | [picture](../../evidence/carousel/1621/pairs/examples-phone-dark.webp) |
| Sizes, Spacing and Vertical | [picture](../../evidence/carousel/1621/pairs/several-desktop-light.webp) | [picture](../../evidence/carousel/1621/pairs/several-desktop-dark.webp) | [picture](../../evidence/carousel/1621/pairs/several-phone-light.webp) | [picture](../../evidence/carousel/1621/pairs/several-phone-dark.webp) |
| Next focused, then held | [picture](../../evidence/carousel/1621/pairs/focused-and-held-desktop-light.webp) | [picture](../../evidence/carousel/1621/pairs/focused-and-held-desktop-dark.webp) | [picture](../../evidence/carousel/1621/pairs/focused-and-held-phone-light.webp) | [picture](../../evidence/carousel/1621/pairs/focused-and-held-phone-dark.webp) |

The lead at [320](../../evidence/carousel/1621/pairs/lead-320.webp), [360](../../evidence/carousel/1621/pairs/lead-360.webp), [390](../../evidence/carousel/1621/pairs/lead-390.webp) and [414px](../../evidence/carousel/1621/pairs/lead-414.webp), and with text at 200% at [320](../../evidence/carousel/1621/pairs/lead-320-text-200.webp) and [390px](../../evidence/carousel/1621/pairs/lead-390-text-200.webp).

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4921 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4922 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1621/arrows.ts --before http://localhost:4921 --after http://localhost:4922 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| [#1479](https://github.com/janhesters/remixcn/issues/1479)'s family evidence | Carousel's arrows below the slides on a phone | Fixed | [Results](#results) | None |
| `outstanding.json` | New: Vertical's width on a phone | For the PM to route | [`summary.md`](../../evidence/carousel/1621/summary.md#390px), Orientation | No open issue found |
| [`carousel.md`](../../carousel.md) | What still differs | Link this batch, and give Vertical's width at 390px as 228px, against 260px | The same | None |

There's no `resolved/1621.json`: `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from a finding's owner. Carousel stays Pending.
