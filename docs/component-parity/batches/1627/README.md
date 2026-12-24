# Batch #1627: The width of Carousel's Vertical slides beside Nova

[#1627](https://github.com/janhesters/remixcn/issues/1627) gives Vertical's slides all the room of a phone, as shadcn's page does. They were 32px narrower on every phone.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`vertical.ts`](vertical.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/carousel, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| Before | A static build of `0c5980c57`, #1621's accepted commit this change builds on |
| After | A static build of `d89b34f08`, this change's code |
| Windows | 320, 360, 390 and 414px wide with touch, 1280×800, and 320 and 390px with text at 200% |

[`summary.md`](../../evidence/carousel/1627/summary.md) lists every value, and [`vertical.json`](../../evidence/carousel/1627/vertical.json) has every reading.

## Results

| Window | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 320px | View | 190×266px | 158×266px | **190×266px** |
| 320px | Card | 182×116px | 150×118px | **182×118px** |
| 360px | View | 230×266px | 198×266px | **230×266px** |
| 390px | View | 260×266px | 228×266px | **260×266px** |
| 390px | Card | 252×116px | 220×118px | **252×118px** |
| 414px | View | 284×266px | 252×266px | **284×266px** |
| 1280px | View | 320×266px | 320×266px | 320×266px |
| 1280px | Card | 312×116px | 312×118px | 312×118px |

**Why it was narrower.** The example added 16px of padding on each side, inside the docs frame's own 40px. shadcn's example has only the frame's. The padding above and below stays, since the arrows sit in it.

### Spacing, borders and colors

These are the same before and after:

| What | shadcn | RemixCN |
| --- | --- | --- |
| From one card to the next | 135px | The same |
| From an arrow to the slides | 20px | The same |
| Arrows | 28×28px, round, a 1px border, in the middle of the slides | The same |
| Card corners | 14px | The same |
| Arrow border and fill | `rgb(229, 229, 229)` on white. Dark: white at 15% on white at 4% | The same |

### Room for the arrows and the focus

| Window | Arrow's focus outline to the frame | Slides' focus outline to the frame | Page scrolls sideways |
| --- | --- | --- | --- |
| 320px | 71px | 36px | No |
| 390px | 71px | 36px | No |
| 320px, text at 200% | 79px | 36px | No. shadcn's does |
| 390px, text at 200% | 114px | 44.75px | No. shadcn's does |

At 320px with text at 200%, the cards cut their numbers off before. They're 126px wide now, against 62px, and show them whole.

### Touch, keys and the ends

These are the same before and after:

| What | shadcn | RemixCN |
| --- | --- | --- |
| Taps at 320 and 390px and clicks at 1280px, in the middle of each arrow and 1px inside its four edges | Each moves one slide | The same |
| Four swipes up, then four down, at 320 and 390px, 8px inside the slides' edge | Slides 1 to 4 and back, and each end holds | The same |
| Enter on Next, four times | Slides 1 to 4, and the end holds | The same |
| Left and Right | One slide back or on | The same |
| Up and Down | Nothing | One slide back or on (row 105) |
| Focus at the last slide | Lost to the page | Stays on Next (row 85) |
| Announced at the last slide | Nothing | "Slides 4 to 5 of 5" |

Two of the five slides show at once, so slide 4 is the last that can come first.

### The horizontal examples

All 56 readings, eight examples in seven windows, are the same before and after: where the arrows sit, and the size of the slides and cards. [#1621's batch](../1621/README.md) explains them.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| A card is 2px taller, and drawn 1px smaller on each side | Its hairline is a border inside its box, which forced colors keep. shadcn's is a shadow around it (row 10) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus stays on Next at the last slide, and Up and Down move the slides | Rows 85 and 105 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Text and chevrons are `rgb(10, 10, 10)` in light, against black | The Neutral theme's own color (row 8) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| With text at 200%, two slides show, against one | The view's height is in rem, so it grows with the text. shadcn's stays 270px | Kept |

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| First slide | [picture](../../evidence/carousel/1627/pairs/vertical-desktop-light.webp) | [picture](../../evidence/carousel/1627/pairs/vertical-desktop-dark.webp) | [picture](../../evidence/carousel/1627/pairs/vertical-phone-light.webp) | [picture](../../evidence/carousel/1627/pairs/vertical-phone-dark.webp) |
| Second slide, Next focused | [picture](../../evidence/carousel/1627/pairs/focused-desktop-light.webp) | [picture](../../evidence/carousel/1627/pairs/focused-desktop-dark.webp) | [picture](../../evidence/carousel/1627/pairs/focused-phone-light.webp) | [picture](../../evidence/carousel/1627/pairs/focused-phone-dark.webp) |

Also at [320](../../evidence/carousel/1627/pairs/vertical-320.webp), [360](../../evidence/carousel/1627/pairs/vertical-360.webp) and [414px](../../evidence/carousel/1627/pairs/vertical-414.webp), and with text at 200% at [320](../../evidence/carousel/1627/pairs/vertical-320-text-200.webp) and [390px](../../evidence/carousel/1627/pairs/vertical-390-text-200.webp).

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1627/vertical.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| [#1479](https://github.com/janhesters/remixcn/issues/1479)'s family evidence | Finding 3 of [#1622](https://github.com/janhesters/remixcn/pull/1622): Vertical is 228px wide at 390px, against 260px | Fixed | [Results](#results) | None |
| [`carousel.md`](../../carousel.md) | What still differs | Link this batch, and leave Vertical's width out of the list | The same | None |

There's no `resolved/1627.json`: `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from a finding's owner. Carousel stays Pending.
