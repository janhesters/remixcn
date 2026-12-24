# Batch #1616: the chart gallery's axes

[#1616](https://github.com/janhesters/remixcn/issues/1616) brings to the gallery what [#1613's batch](../1613/README.md) did for the Chart page. The labels under 33 charts now sit as far below the plot as shadcn's, and the negative chart has shadcn's scale. A few differences stay, listed [below](#what-stays-different).

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`gallery.ts`](gallery.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Charts | All 39 of Area, Bar, Line and Tooltip. 33 of them have labels under the plot: 10, 6, 8 and 9 |
| Reference | https://ui.shadcn.com/charts, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. Each chart's own page, `/view/new-york-v4/<chart>`, which the gallery shows in a frame, at the width that makes its chart as wide as RemixCN's. shadcn has no Nova version of these pages |
| Before | A static build of `763b4d0f3`. No gallery chart changed between it and this branch's base |
| After | A static build of `26326d19b`, this change's code |

[`summary.md`](../../evidence/chart/1616/summary.md) lists every value for every chart, and [`gallery.json`](../../evidence/chart/1616/gallery.json) holds the same readings as data.

## Label offset

The distance from the plot to the middle of the labels, the same at both sizes and in both themes:

| Charts | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| 19: the 10 Area charts, the 8 Line charts and Bar interactive | 18.5px | 12.8px | 18.8px | **Fixed here** |
| 14: the other 5 Bar charts and the 9 Tooltip charts | 20.5px | 14.8px | 20.8px | **Fixed here** |

Recharts keeps 6px for a tick line it doesn't draw, and RemixCN's `XAxis` doesn't. Each chart adds those 6px to its `tickMargin`. Its margins then keep the plot as tall as shadcn's, which also corrects plots that were up to 5px shorter or longer. Recharts reads a side missing from `margin` as 0, and RemixCN as 5, so the charts name the sides they need.

In these 33 charts, every label is within 0.5px of shadcn's sideways where both show the same labels. Every grid line shadcn draws is within 0.14px, and every bar within 0.13px.

With text at 200%, the labels keep at least 9.8px to the plot, 6.2px to the legend or the chart's end, and 3px between each other.

## Negative scale

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Scale | −300 to 300 | −240 to 240 | −300 to 300 | **Fixed here** |
| Tallest bar, June's 214 | 36% of the plot | 45% | 36% | **Fixed here** |
| Zero line, at 1280 and 390 | 95.5px, 86.5px | 95.4px, 86.6px | The same as before | Same |
| Furthest bar from shadcn's | | | 0.13px | |

The chart has a hidden `YAxis` with `domain={[-300, 300]}`. Signs, colors and the months it names are unchanged.

## Other charts with the same causes

| Chart | What | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Bar active | Tallest bar, now on a hidden axis from 0 to 280 | 98% of the plot | 86% | 98% |
| Area and Line interactive | Dates at 1280 | 15, April 6 to June 30 | 24, April 3 to June 30 | The same 15 dates as shadcn |
| Bar interactive | Dates at 1280 | 16, April 2 to June 30 | 24, April 3 to June 30 | 16, April 1 to June 30 |
| The three interactive charts | Dates at 390 | 5 | 8, and the last ran past the chart | 5, inside the chart |
| Line dots colors, Line label custom, Bar mixed, Bar label custom | Plot, by their margins | | Up to 5.1px off | Within 0.7px |

The interactive charts take shadcn's `minTickGap` of 32. An element without padding around each keeps the last date inside the chart.

## Area stacked

It matches its own counterpart, `chart-area-stacked`. Neither has a value axis, and both show January to June. The label offset, the plot and the shared grid lines match as above. #1613 had compared the Chart page's Area stacked with `chart-area-axes`, which has a value axis.

`chart-area-axes` leaves out "Jan", as before, since RemixCN keeps labels from reaching under the axis beside them. shadcn shows it. Its "600" sits level with the top grid line and reaches 7.7px above the chart, in full view. shadcn moves it down inside the chart.

## Size, border, color and input

| What | Result |
| --- | --- |
| Each chart's width and height | The same before and after. Within 0.3px of shadcn's, apart from Bar horizontal. RemixCN counts a legend's 28px apart from the chart |
| Grid line | 1px, `rgb(229, 229, 229)` at 50%, in dark white at 5%, on all three sides |
| Labels | 12px. RemixCN's follow `--muted-foreground`, `rgb(115, 115, 115)` in light and `rgb(161, 161, 161)` in dark; shadcn's are `rgb(102, 102, 102)` in both. Unchanged |
| Mouse, tap and Arrow Right | The same values before and after in all 39 charts |
| Summary and table for screen readers | Unchanged |

## What stays different

None of these is new. All were there before.

| Difference | Why | Owner |
| --- | --- | --- |
| Some dates in the interactive charts are 1 to 3 days from shadcn's: all three at 390, and Bar at 1280 | Probably because RemixCN estimates a label's width where Recharts measures it. Not proven. It's in the shared chart code | Nobody yet: the PM routes it |
| Negative leaves out "February", between "January" and the bar beside it. shadcn shows all six months | The shared label list leaves out a label that would touch another | Nobody yet: the PM routes it |
| Arrow Right in the 9 Tooltip charts, Bar horizontal, Bar mixed and Bar label custom reads the second row. shadcn reads the first | The shared chart code | Nobody yet: the PM routes it |
| A tap at 30% of the width reads a neighboring day in Bar and Line interactive, and another month in Bar horizontal | The shared chart code, and Bar horizontal's height | Nobody yet: the PM routes it |
| Bar horizontal is 192px tall, against 191 and 173px, so its bars are up to 12.7px off. Its labels are beside the bars, so the offset doesn't apply | Its minimum height of 12rem, set on purpose | Kept |
| "Jan" in Area axes | [Above](#area-stacked) | Kept |
| Extra grid lines, such as Area's at 40.2px | The ticket keeps even lines. Recharts leaves out a line whose value label wouldn't fit | Kept |
| Negative's month names take the text color, against the bars' color | Unchanged here | Nobody yet: the PM routes it |
| The labels sit 0.3px lower | The label's line height and font | Kept |
| Gray against blue, and the summary and table | Row 97's choices | Kept, row 97 |

## Pictures

Each picture shows shadcn, before and after at one scale, before any tooltip opens.

| Charts | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| Area, all 10 | [picture](../../evidence/chart/1616/pairs/area-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/area-desktop-dark.webp) | [picture](../../evidence/chart/1616/pairs/area-mobile-light.webp) | [picture](../../evidence/chart/1616/pairs/area-mobile-dark.webp) |
| Bar, all 10 | [picture](../../evidence/chart/1616/pairs/bar-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/bar-desktop-dark.webp) | [picture](../../evidence/chart/1616/pairs/bar-mobile-light.webp) | [picture](../../evidence/chart/1616/pairs/bar-mobile-dark.webp) |
| Line, all 10 | [picture](../../evidence/chart/1616/pairs/line-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/line-desktop-dark.webp) | [picture](../../evidence/chart/1616/pairs/line-mobile-light.webp) | [picture](../../evidence/chart/1616/pairs/line-mobile-dark.webp) |
| Tooltip, all 9 | [picture](../../evidence/chart/1616/pairs/tooltip-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/tooltip-desktop-dark.webp) | [picture](../../evidence/chart/1616/pairs/tooltip-mobile-light.webp) | [picture](../../evidence/chart/1616/pairs/tooltip-mobile-dark.webp) |
| Negative | [picture](../../evidence/chart/1616/pairs/bar-negative-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/bar-negative-desktop-dark.webp) | [picture](../../evidence/chart/1616/pairs/bar-negative-mobile-light.webp) | [picture](../../evidence/chart/1616/pairs/bar-negative-mobile-dark.webp) |
| Area interactive | [picture](../../evidence/chart/1616/pairs/area-interactive-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/area-interactive-desktop-dark.webp) | In Area | In Area |
| Bar interactive | [picture](../../evidence/chart/1616/pairs/bar-interactive-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/bar-interactive-desktop-dark.webp) | In Bar | In Bar |
| Line interactive | [picture](../../evidence/chart/1616/pairs/line-interactive-desktop-light.webp) | [picture](../../evidence/chart/1616/pairs/line-interactive-desktop-dark.webp) | In Line | In Line |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1616/gallery.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It fails on a difference this page doesn't record. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Proposed |
| --- | --- |
| [`chart.md`](../../chart.md#what-stays-different), and #1613's batch | The gallery's label offset and negative scale are fixed. Link [Label offset](#label-offset) and [Negative scale](#negative-scale) |
| `rows/246.json`, `chart` | 97 stays Pending. Add this evidence and PR for [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `SOURCES.md`, the row of `registry/examples/charts/` | The charts name margins and scales that Recharts takes by default |
| The sitemap | A new date for `charts/`, `charts/area/`, `charts/bar/`, `charts/line/` and `charts/tooltip/` |
