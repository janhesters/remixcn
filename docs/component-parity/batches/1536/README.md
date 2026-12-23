# Batch #1536: Card's examples beside Nova

[#1536](https://github.com/janhesters/remixcn/issues/1536) settles what the [catalog comparison](../../style-differences.md) still found in Card's examples, and in the card of Skeleton's Card example. Three things changed:

- **Image's footer** has no gap, as shadcn's.
- **With form**, an example only RemixCN has, uses the shared Label and Input instead of a field of its own.
- **The card's edge** mixes with the page behind it, as shadcn's ring does. In dark it was lighter than shadcn's.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`card.ts`](card.ts) and `bun run parity:styles`, in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/card and https://ui.shadcn.com/docs/components/base/skeleton, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | A static build of `5d3a65003`, main's commit this change starts from |
| After | A static build of `f3983a426`, this change's code |

[`summary.md`](../../evidence/card/1536/summary.md) lists every value, and [`card.json`](../../evidence/card/1536/card.json) has every reading.

## Results

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Image: gap in the footer | 0px | 8px | 0px |
| Edge in dark, as painted | 1px `rgb(33, 33, 33)` | 1px `rgb(45, 45, 45)` | 1px `rgb(33, 33, 33)` |
| Edge in light, as painted | 1px `rgb(229, 229, 229)` | 1px `rgb(230, 230, 230)` | 1px `rgb(230, 230, 230)` |
| Edge in forced colors | None | 1px in the text's color | 1px in the text's color |
| With form: field | Its Input is 32px tall with 10px corners, 8px under the label | 36px, 8px corners, 6px | 32px, 10px corners, 8px |

The gap changes nothing a reader sees today, since Image's footer holds one button. It counts once someone adds a second one to the copied source.

Pictures, each with shadcn, before and after at one scale:

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The six shared examples | [picture](../../evidence/card/1536/pairs/desktop-light.webp) | [picture](../../evidence/card/1536/pairs/desktop-dark.webp) | [picture](../../evidence/card/1536/pairs/mobile-light.webp) | [picture](../../evidence/card/1536/pairs/mobile-dark.webp) |
| RemixCN's own four, before and after | [picture](../../evidence/card/1536/pairs/own-desktop-light.webp) | [picture](../../evidence/card/1536/pairs/own-desktop-dark.webp) | [picture](../../evidence/card/1536/pairs/own-mobile-light.webp) | [picture](../../evidence/card/1536/pairs/own-mobile-dark.webp) |
| Skeleton's Card example | [picture](../../evidence/card/1536/pairs/skeleton-desktop-light.webp) | [picture](../../evidence/card/1536/pairs/skeleton-desktop-dark.webp) | [picture](../../evidence/card/1536/pairs/skeleton-mobile-light.webp) | [picture](../../evidence/card/1536/pairs/skeleton-mobile-dark.webp) |

## The measured differences

Heights are the same in light and dark.

| ID | What | Window | shadcn | Recorded | Before | After | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `card-47c52` | Image: footer's gap | both | 0px | 8px | 8px | 0px | **Fixed here** |
| `card-b0177` | Login card: content's height | both | 138px | 146px | 138px | 138px | **Fixed** by [#1491](https://github.com/janhesters/remixcn/issues/1491)'s Input |
| `card-8303e` | Input's height | both | 32px | 36px | 32px | 32px | **Fixed** by #1491 |
| `card-b5617` | Input's shadow | both | None | 1px 2px | None | None | **Fixed** by #1491 |
| `card-89867` | Height a press reaches on the input | both | 32px | 36px | 32px | 32px | **Fixed** by #1491 |
| `card-ee206` | Login card's height | 1280 | 357px | 367px | 359px | 359px | The input's 8px **fixed** by #1491. **Keep** the edge's 2px |
| `card-07082` | Size: card's height | 1280 | 260.25px | 262.25px | 262.25px | 262.25px | **Keep**: the edge's 2px |
| `card-0c128` | Size: card's height | 390 | 340.25px | 302.25px | 342.25px | 342.25px | The text's lines **fixed** by [#1482](https://github.com/janhesters/remixcn/issues/1482)'s frame. **Keep** the edge's 2px |
| `card-11388` | Edge to edge: card's height | 1280 | 335px | 337px | 337px | 337px | **Keep**: the edge's 2px |
| `card-5212a` | Edge to edge: card's height | 390 | 355px | 357px | 357px | 357px | **Keep**: the edge's 2px |
| `card-f7b09` | Image: card's height | 1280 | 379px | 379.88px | 379.88px | 379.88px | **Keep**: the edge's 2px, less 1.1px of picture |
| `card-e6a7b` | Image: card's height | 390 | 371.25px | 357.13px | 372.13px | 372.13px | The frame **fixed** by #1482. **Keep** the same 0.9px |
| `skeleton-d3e4d` | Skeleton's Card: picture's height | 1280 | 162px | 160.88px | 160.88px | 160.88px | **Keep**: the picture is 2px narrower |
| `skeleton-04c80` | Skeleton's Card: picture's height | 390 | 128.25px | 154.13px | 127.13px | 127.13px | The frame **fixed** by #1482. **Keep** the same 1.1px |

The nine differences the comparison gave #1482 on a phone, `card-92fe0`, `card-188bd`, `card-00d66`, `card-c7f01`, `card-a7272`, `card-ce723`, `card-6ed6d`, `card-e34f8` and `card-3b0a2`, are gone too, apart from the edge's 2px in the first, the fifth and the seventh.

**Why the edge stays a border.** shadcn draws the card's edge as a 1px ring, a shadow outside its box. RemixCN draws a 1px border inside the box (row 10 of the [earlier decisions](../../prior-decisions.md)).

- **Forced colors.** They drop shadows, so shadcn's card has no edge there. RemixCN's keeps one, as [the readings](../../evidence/card/1536/summary.md#the-cards-edge-as-painted) show.
- **The same height on screen.** The login card and its ring paint 359px on shadcn's page, 357px and 1px above and below. RemixCN's card paints 359px too. Size and Edge to edge match the same way.
- **What it costs.** A card is as wide on both pages, so its inside is 2px narrower. A 16:9 picture that fills it is 1.1px shorter.

**Skeleton has no difference of its own here.** Its shapes fill whatever the card gives them, so nothing goes to a Skeleton issue.

## What a reader does with it

`parity:styles` pressed, focused and hovered every control of the six examples, with a mouse, the keyboard and a finger, and could measure all of them. The results are the same before and after:

- Hover, press and the width and height a press reaches match shadcn's, apart from the 2px the edge takes and the Arabic font's narrower words.
- Focus shows as a 2px outline instead of a 3px ring (row 5).
- A click on an empty form's Login takes the reader to the first field to fill in. shadcn's does nothing, since its button sits outside the form.

[The full list](../../evidence/card/1536/summary.md#what-still-differs) gives a reason for each difference that stays. Each is a Keep that the catalog comparison or [#1491](../1491/) already explains, or the edge's above.

## Rerun it

Build each commit with `bun run build:site`. `parity:styles` measures `dist/site`, so run it after each build, and keep a copy of each site:

```sh
bun run parity:styles card --local --out <measured folder>
bun run parity:styles skeleton --local --out <measured folder>
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1536/card.ts --before http://localhost:4861 --after http://localhost:4862 --measured-before <measured folder> --measured-after <measured folder> --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

`parity:styles` exits with 1 while the shared record is older than the page. `card.ts` takes under a minute. Both reach ui.shadcn.com, so no check lane runs them.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/244.json`, `card` | 10, 23, 24 | card | Keep it pending. Drop "The text colors, fonts and input height still differ" and "Content 8px taller from its inputs (Vega)" from `summary`, and add: "Since #1491 and #1536 the inputs, the content and Image's footer have Nova's measures, and the edge has the ring's color in both themes. The card stays 2px taller for its border." Add the evidence, and this change's pull request to `fix` | [Results](#results), [`summary.md`](../../evidence/card/1536/summary.md) | Rows 5, 8, 9 and 10: #1479 |
| `rows/244.json`, `skeleton` | 10 | skeleton | Keep it pending. Add to `summary`: "The Card example's picture is 1.1px shorter, since the card's border takes 2px of its width." Add the evidence | [The measured differences](#the-measured-differences) | #1479 |
| `outstanding.json`, decision 23 | 23 | card | Settle it for Card: no Vega measure is left | [The measured differences](#the-measured-differences) | None |
| `style-differences.md`, `styles/card.json`, `styles/skeleton.json` | The 14 above and #1482's nine | card, skeleton | Compare again after the batch. Give the heights that stay the reason in [The measured differences](#the-measured-differences), as the reason `hairline` has it for the border | [`summary.md`](../../evidence/card/1536/summary.md) | None |
| `prior-decisions.md`, row 10 | 10 | card | Say that Card's edge also has the ring's painted color since #1536, in both themes | [`summary.md`](../../evidence/card/1536/summary.md#the-cards-edge-as-painted) | #1479 |
| `sweep-410.md`, Card's row | 10, 23 | card | Drop "Content 8px taller from its inputs (Vega)". Say that both paint the same line in dark only since #1536 | [Results](#results) | None |

Other components that draw a border over a filled box, such as popups, may have the same lighter edge in dark. This change measured only Card.
