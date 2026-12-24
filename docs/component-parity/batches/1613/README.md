# Batch #1613: the Chart examples' axes, dates and narrow grids

[#1613](https://github.com/janhesters/remixcn/issues/1613) follows up what [#1608's batch](../1608/README.md#the-other-charts) left open. The negative chart now has shadcn's scale. The labels under the charts sit as far below the plot as shadcn's, and the lead's dates on a phone are the same days. On narrow charts, Recharts leaves out a grid line that RemixCN draws. That stays pending.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`axes.ts`](axes.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/chart, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. The examples shadcn's page doesn't show are compared with its gallery's charts, at the same size as on our page |
| Before | A static build of `1c647d941`, #1608's last commit |
| After | A static build of `6c76b5177`, this change's code |

[`summary.md`](../../evidence/chart/1613/summary.md) lists every value, and [`axes.json`](../../evidence/chart/1613/axes.json) holds the same readings as data.

## Negative scale

Against the gallery's `chart-bar-negative`, which has the same six numbers.

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Scale | −300 to 300 | −240 to 240 | −300 to 300 | **Fixed here** |
| Tallest bar, June's 214 | 36% of the plot | 45% | 36% | **Fixed here** |
| Grid lines at 1280 | 5, 76.3, 147.5, 218.8, 290px | 20, 83.7, 147.4, 211.1, 274.8px | 5, 76.2, 147.4, 218.6, 289.8px | **Fixed here** |
| Zero line, at 1280 and 390 | 147.5px, 63.5px | 147.4px, 63.6px | The same as before | Same |
| Furthest bar from shadcn's | | | 0.13px | |
| Labels on the bars | Month names, no value axis | Values, with a value axis | The same as before | Kept: the example documents both, and the summary and table name the months |

The example sets `domain={[-300, 300]}` on its `YAxis` and drops the 20px it kept above and below the plot. The labels on the bars still fit, since the bars now end further inside. The lead still runs from 0 to 600 for both series.

## Date and month offset

The distance from the plot to the middle of the labels:

| Examples | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| The lead's dates, Area, Line, Area stacked | 18.5px | 12.8px | 18.8px | **Fixed here** |
| Add an axis, Add tooltip, Add legend, Bar, Bar stacked | 20.5px | 14.8px | 20.8px | **Fixed here** |
| RTL | 21px | 14.8px | 20.8px | **Fixed here** |

Recharts keeps 6px for a tick line it doesn't draw, and RemixCN's `XAxis` doesn't. Each example adds those 6px to its `tickMargin`, and a bottom margin of 2 or −1 keeps the plot as tall as shadcn's. In every example with a matching shadcn chart, the grid lines and bars are within 0.25px of shadcn's, and the labels within 0.63px sideways, or 1.06px for the lead's dates on the phone. "Your first chart" and "Add a grid" have no x axis.

The labels stay clear of the plot and of the legend or the chart's end, also with text at 200%.

## Dates on the phone (03959)

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Dates at 390 | Apr 1, 8, 15, 22, 30 | Apr 2, 9, 16, 23, 30 | Apr 1, 8, 15, 22, 30 | **Fixed here** |
| Last date's end, from the chart's side | 0px inside | 1px outside | 0.6px inside | **Fixed here** |
| Dates at 1280 | Apr 2, 6, 10, 14, 18, 22, 26, 30 | The same | The same | Same |
| Table for screen readers | None | 30 days, 2024-04-01 to 2024-04-30 | The same | Kept, row 97 |

RemixCN's labels may use the padding of the element around the chart. shadcn's stay inside the chart, so the last date moves in and the others are picked from there. The lead now has an element without padding around its chart, which gives the same days. `minTickGap` stays 32.

## Narrow grids

**Pending.** The positions of the grid lines at 390×844, from the chart's top:

| Example | shadcn | Before | After | Scale and bars |
| --- | --- | --- | --- | --- |
| Add legend | 5, 71, 104, 137px | 5, 38.8, 72.5, 106.3, 140px | 5, **38**, 71, 104, 137px | The tallest bar is 95% of the plot in all three. Bars within 0.01px |
| RTL | 5, 71, 104, 137px | 5, 38.8, 72.5, 106.3, 140px | 5, **38**, 71, 104, 137px | The same |

Four of the five lines now match exactly. The fifth, at 38px, exists only in RemixCN. In the smaller charts of the gallery's size, shadcn leaves out more: 24.3 and 72.8px in Area and Line, 26.8 and 70.3px in Bar, 19.8 and 34.6px in Bar stacked, and 34.3px in Negative.

**Cause.** Recharts draws grid lines only where a value label would fit, even when the chart shows no value axis. The line under the top one goes when it's too close to the chart's top edge for a label. The gap is then twice as tall as the others.

**Why it isn't matched here.** `CartesianGrid` draws one line per tick, evenly spaced. No prop drops a single line, and fewer ticks move the others. Matching needs a change to the shared grid or its tick selection, which this ticket leaves to the PM.

**Recommendation.** Keep RemixCN's even lines. They show the same scale, and an uneven gap reads as a missing value.

## Size, border, color and input

| What | Result |
| --- | --- |
| Each chart's width and height | The same before and after, and within 0.3px of shadcn's. RemixCN counts the legend apart from the chart: 260×172px and 28px for the legend, against 260×200px |
| Grid line | 1px, `rgb(229, 229, 229)` at 50%, in dark white at 5%, on all three sides |
| Labels | 12px. RemixCN's follow `--muted-foreground`, `rgb(115, 115, 115)` in light and `rgb(161, 161, 161)` in dark; shadcn's are `rgb(102, 102, 102)` in both. Unchanged |
| Mouse and tap, on April 15, February and March | The same values on all three sides |
| Tab from Mobile's button, then Arrow Right | April 2, Page Views 180 on all three sides |
| Negative, focused, then Arrow Right | 205 on all three sides |

## What stays different

| Difference | Why | Owner |
| --- | --- | --- |
| The extra grid line on narrow charts | [Above](#narrow-grids). It needs a shared change | Nobody yet: the PM routes it |
| RemixCN's own chart gallery keeps the old offset, 12.8px or 14.8px in 33 of its charts, and its `chart-bar-negative` still runs from −240 to 240 | The ticket covers the examples in `chart-example.tsx`. For the offset, one fix in `XAxis` would cover every chart, and the examples would then drop their added 6px | Nobody yet: the PM routes it |
| Area stacked leaves out "Jan" beside its value axis. shadcn's nearest chart, `chart-area-axes`, shows it | RemixCN keeps labels from reaching under the axis beside them. That chart also shows 3 grid lines, by its own setting | Nobody yet: the PM routes it |
| The labels sit 0.3px lower, or 0.2px higher in RTL | The label's line height and font | Kept |
| Gray against blue, and the summary and table | Row 97's choices | Kept, row 97 |
| Title, font and description | Recorded by [#1516](../1516/README.md), unchanged here | As recorded there |

## Pictures

Each picture shows shadcn, before and after at one scale, before any tooltip opens.

| Example | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| The lead, Desktop | [picture](../../evidence/chart/1613/pairs/desktop-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/desktop-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/desktop-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/desktop-mobile-dark.webp) |
| The lead, Mobile | [picture](../../evidence/chart/1613/pairs/mobile-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/mobile-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/mobile-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/mobile-mobile-dark.webp) |
| Add an axis | [picture](../../evidence/chart/1613/pairs/add-an-axis-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/add-an-axis-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/add-an-axis-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/add-an-axis-mobile-dark.webp) |
| Add legend | [picture](../../evidence/chart/1613/pairs/add-legend-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/add-legend-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/add-legend-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/add-legend-mobile-dark.webp) |
| RTL | [picture](../../evidence/chart/1613/pairs/rtl-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/rtl-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/rtl-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/rtl-mobile-dark.webp) |
| Negative | [picture](../../evidence/chart/1613/pairs/negative-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/negative-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/negative-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/negative-mobile-dark.webp) |
| Area | [picture](../../evidence/chart/1613/pairs/area-desktop-light.webp) | [picture](../../evidence/chart/1613/pairs/area-desktop-dark.webp) | [picture](../../evidence/chart/1613/pairs/area-mobile-light.webp) | [picture](../../evidence/chart/1613/pairs/area-mobile-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1613/axes.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Still open |
| --- | --- | --- | --- |
| [`chart.md`](../../chart.md#what-stays-different), and #1608's batch | The negative chart's scale | Fixed. Link [Negative scale](#negative-scale) | The gallery's copy |
| The same | The labels' distance from the plot | Fixed for the examples. Link [Date and month offset](#date-and-month-offset) | The gallery |
| The same | 03959, the first date on the phone | Fixed. Link [Dates on the phone](#dates-on-the-phone-03959) | |
| The same | The narrow grids of "Add legend" and RTL | Stays pending. Link [Narrow grids](#narrow-grids) | Nobody yet: the PM routes it |
| `rows/246.json`, `chart` | 97 | Stays Pending. Add this evidence and PR | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `sources/entries/chart.md` | | The negative example fixes its scale at −300 to 300 | |
| The sitemap | | A new date for `docs/components/chart/` | |
