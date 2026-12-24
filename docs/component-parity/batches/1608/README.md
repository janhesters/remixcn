# Batch #1608: the lead Chart example's scale

[#1608](https://github.com/janhesters/remixcn/issues/1608) repairs the scale [#1516's comparison](../../chart.md#what-stays-different) left open. The lead drew the same numbers as shadcn's chart, but its scale ended at 480 instead of 600, so its bars stood taller. Now both series run from 0 to 600 on the same grid lines as shadcn's.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`scale.ts`](scale.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/chart, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| Before | A static build of `6a0b9dcca`, main's commit this change starts from |
| After | A static build of `94a4387a3`, this change's code |

[`summary.md`](../../evidence/chart/1608/summary.md) lists every value, and [`scale.json`](../../evidence/chart/1608/scale.json) holds the same readings as data.

## Results

The values hold at both sizes and in both themes.

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Top of the scale, from all 30 bars of each series | 600 | 480 | 600 | **Fixed here** |
| Grid lines, from the chart's top | 0, 55, 110, 165, 220px | 5, 58.8, 112.5, 166.3, 220px | 0, 55, 110, 165, 220px | **Fixed here** |
| Desktop's tallest bar, April 30's 454 | 166.5px, 76% of the plot | 203.4px, 95% | 166.5px, 76% | **Fixed here** |
| Mobile's tallest bar, April 27's 420 | 154px, 70% of the plot | 188.1px, 87% | 154px, 70% | **Fixed here** |
| Chart's size | 590×250px, 324×250px on the phone | The same | The same | Same |
| Bar width, and from one bar to the next | 15px and 18.9px, 8px and 10px on the phone | 15.1px and 18.9px, 8px and 10px | The same as before | Same |
| Grid line's width and color | 1px, `rgb(229, 229, 229)` at 50%, in dark white at 5% | The same | The same | Same |
| The mouse, or a tap, on April 15 | Page Views 120, and 170 for Mobile | The same | The same | Same |
| Tab from Mobile's button, then Arrow Right | April 2, Page Views 180 | The same | The same | Same |
| Totals on the buttons | 7,324 and 7,250 | The same | The same | Same |
| Table for screen readers | None | 30 days, adding up to those totals | The same | Kept, row 97 |

Every grid line and every bar of the after build is within 0.01px of shadcn's.

### How

The example adds `<YAxis hide domain={[0, 600]} />` and sets its top margin to 0. Both are existing props, so `niceTicks()`, the public API and every other chart stay as they are. The domain fits this example's numbers, and a comment beside it says to change it, or leave the axis out, for other data.

### What stays different

| Difference | Why | Owner |
| --- | --- | --- |
| The bars are gray, against blue | Neutral's chart colors are gray. The blue belongs to shadcn's site | Kept, row 97. [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The dates' middle is 12.8px below the bars, against 18.5px | A new finding. Recharts keeps 6px for a tick line it doesn't draw, and RemixCN's `XAxis` doesn't. It applies to each chart with `tickLine={false}`, so it's outside this ticket | Nobody yet: the PM routes it |
| On the phone, the dates start at April 2, against April 1 | Recorded by [#1516](../1516/README.md), unchanged here | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Title, font and description | Recorded by [#1516](../1516/README.md), unchanged here | As recorded there |

## The other charts

The tallest mark's share of the plot is the same before and after in each chart. "Add a grid", "Add an axis", "Add tooltip", "Add legend", RTL, Area, Bar, Bar stacked, and the gallery's three interactive charts match shadcn's. Line reads 73% against 72%. "Your first chart" has no grid lines to measure against.

| Chart | shadcn | RemixCN | Cause | Owner |
| --- | --- | --- | --- | --- |
| `ChartBarNegativeExample`, against the gallery's `chart-bar-negative` | 36% of the plot, a scale of −300 to 300 | 45%, a scale of −240 to 240 | The same rounding as the lead's, with the same numbers. It's outside this ticket | Nobody yet: the PM routes it |
| "Add legend" and RTL at 390px | 4 grid lines, unevenly spaced: Recharts leaves one out | 5, evenly spaced | The scale and the bars' share are the same | Nobody yet: the PM routes it |

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| Desktop's bars | [picture](../../evidence/chart/1608/pairs/desktop-desktop-light.webp) | [picture](../../evidence/chart/1608/pairs/desktop-desktop-dark.webp) | [picture](../../evidence/chart/1608/pairs/desktop-mobile-light.webp) | [picture](../../evidence/chart/1608/pairs/desktop-mobile-dark.webp) |
| Mobile's bars | [picture](../../evidence/chart/1608/pairs/mobile-desktop-light.webp) | [picture](../../evidence/chart/1608/pairs/mobile-desktop-dark.webp) | [picture](../../evidence/chart/1608/pairs/mobile-mobile-light.webp) | [picture](../../evidence/chart/1608/pairs/mobile-mobile-dark.webp) |
| Mobile's bars, with the tooltip | [picture](../../evidence/chart/1608/pairs/mobile-tooltip-desktop-light.webp) | [picture](../../evidence/chart/1608/pairs/mobile-tooltip-desktop-dark.webp) | [picture](../../evidence/chart/1608/pairs/mobile-tooltip-mobile-light.webp) | [picture](../../evidence/chart/1608/pairs/mobile-tooltip-mobile-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1608/scale.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it. It fails when a grid line or a bar of the after build is half a pixel or more from shadcn's.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Still open |
| --- | --- | --- | --- |
| [`chart.md`](../../chart.md#what-stays-different), and #1516's batch | The top of Chart's scale, 480 against 600 | Fixed for the lead. Link [Results](#results) | The negative chart, above |
| `chart.md` | The dates sit 5.7px higher | Add it as a new finding | Nobody yet: the PM routes it |
| `rows/246.json`, `chart` | 97 | Stays Pending. Add this evidence and PR | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
