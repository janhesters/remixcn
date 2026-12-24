# Batch #1618: the chart gallery's labels, keyboard and touch

[#1618](https://github.com/janhesters/remixcn/issues/1618) settles what [#1616's batch](../1616/README.md#what-stays-different) left open: the dates under the interactive charts, the negative chart's month names, the row the keyboard starts at, and what a tap reads. The keyboard and the month names are fixed, and the dates are the same as shadcn's or a day off. A tap already read the right row.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`gallery.ts`](gallery.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Charts | The three interactive charts, Negative, Horizontal, Mixed, Label custom and the 9 Tooltip charts |
| Reference | https://ui.shadcn.com/charts, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, each chart's own page at the width that makes its chart as wide as RemixCN's |
| Before | A static build of `5280f05da`, #1616's head |
| After | A static build of `cd3aaa239`, this change's code |

[`summary.md`](../../evidence/chart/1618/summary.md) lists every reading, and [`gallery.json`](../../evidence/chart/1618/gallery.json) holds them as data.

## Dates

| Chart | Size | Furthest date from shadcn's, before | After |
| --- | --- | --- | --- |
| Area interactive | 1280 | Same dates | Same dates |
| Line interactive | 1280 | Same dates | Same dates |
| Bar interactive | 1280 | 1 day | 1 day |
| Area interactive | 390 | 2 days | 1 day |
| Line interactive | 390 | 3 days | 1 day |
| Bar interactive | 390 | 1 day | **Same dates** |

**Cause.** Recharts measures each label, and RemixCN estimates its width, so the server and the browser draw the same dates. The rule that picks them is the same: run on widths measured in shadcn's font, it gave shadcn's dates in all 24 cases tried, the three charts at both sizes, at two pixel densities and in two fonts.

**Fix.** The estimate for category labels is closer to Geist, shadcn's font: 0.59em a character, and 0.39em for a narrow one, which now includes "1". The gap of 32px, the last date and the table for screen readers are as before.

**Why a day stays.** shadcn's own dates depend on the font. In `sans-serif`, five of the six charts pick other dates on shadcn's page too: up to 3 days away, and at 1280 Line shows 16 dates instead of 15. Measuring in the browser, as Recharts does, was tried. In this machine's font, it moved Line at 1280 and the Chart page's first example away from shadcn's dates, which they match now.

**Elsewhere.** #1616's comparison ran again over all 39 Area, Bar, Line and Tooltip charts. Beyond the differences it records, only the first Arrow Right in the 9 Tooltip charts changed, and it now reads what shadcn's does. The Chart page, Create's chart preview and the pie, radar and radial charts draw the same labels as before. Dashboard 01 at 1280 changes, and is now closer to shadcn's: April 9, 16 and 24, as there, where it had April 5, 12 and 20.

## Negative chart

| What | shadcn | Before | After |
| --- | --- | --- | --- |
| Names at 1280 | All six, in full | February missing | All six, in full, 9.5px or more apart |
| Names at 390 | All six, in full, 0.2px apart | February missing | All six, short: Jan to Jun, 29.6px or more apart |
| Names at 200% text | | February missing | February missing, the others short |
| Above zero, light | The bar's color, 1.8:1 | Text color, 19.8:1 | Text color, 19.8:1 |
| Above zero, dark | The bar's color, 9.9:1 | Text color, 17.2:1 | **The bar's color**, 12.1:1 |
| Below zero, light | The bar's color, 3.8:1 | Text color, 19.8:1 | **The bar's color**, 4.7:1 |
| Below zero, dark | The bar's color, 4.8:1 | Text color, 17.2:1 | Muted text color, 6.9:1 |

- **Short names.** At 390, a month has 49.7px, and "January" beside "February" needs up to 51.5px, depending on the font. So a chart narrower than 21rem shows the short names. The tooltip and the table keep the full ones.
- **Colors.** A name takes its bar's Neutral color where that has a contrast of 4.5:1 or more. Two don't: the light gray on a white card, 1.5:1, and the darker gray on a dark one, 3.8:1. Those take the text color closest to them. Forced colors are unchanged, since the shared label rule sets them.
- **At 200% text,** a month has about 40px at 1280 and 36px at 390, less than "Jan" beside "Feb" needs. The shared guard then leaves out February rather than let the names touch. The tooltip and the table still name it.

## Keyboard

Rows from focus, then one Arrow Right at a time, at both sizes:

| Charts | shadcn | Before | After |
| --- | --- | --- | --- |
| The 9 Tooltip charts | 1, 2, 3, 4, 5, 6 | 2, 3, 4, 5, 6: Arrow Right alone never read row 1 | **1, 2, 3, 4, 5, 6** |
| Horizontal, Label custom | 1, and stays there | 1, 2, 3, 4, 5, 6 | The same as before |
| Mixed | 1, and stays there | 1, 2, 3, 4, 5 | The same as before |
| Negative | 1 to 6 | 1 to 6 | The same as before |
| The interactive charts | 1 to 91 | 1 to 91 | The same as before |

- **The Tooltip charts** open on their second row, by `defaultIndex`. The keyboard now starts at the first row, as shadcn's does. If the reader already pointed at a row, it goes on from there, as before.
- **The other three** already read row 1 on focus, so the first Arrow Right reads row 2. shadcn's stay on row 1 at every Arrow Right. RemixCN keeps its one step a press, which reaches every row.

## Touch and mouse

Every bar and point reads its own row at its middle and near both edges, before and after. Nothing needed a fix. The 30% taps differ because that place lies between two marks:

| Chart, at 390 | The place | shadcn | RemixCN | Why |
| --- | --- | --- | --- | --- |
| Bar interactive | 97.2px | April 27 | April 26 | The bar of April 26 reaches from 94.8 to 97.4px, so it's the one under the finger |
| Line interactive | 97.2px | April 26 | April 27 | The middle between the two points is 97.0px, so April 27 is nearer. shadcn also reads April 26 at 97.3px |
| Horizontal | Half the height | April | March | Exactly between March and April, with no bar there. shadcn's chart is 173px tall, and RemixCN's 192px by its minimum height of 12rem |

A second tap in the same shadcn chart often reads nothing or keeps the old row, so each of its taps was read on a fresh page.

## Size, spacing, border and color

| What | Result |
| --- | --- |
| Size | The same before and after. Within 0.4px of shadcn's, apart from Horizontal's height, above, and Area interactive's legend, which RemixCN counts apart from the chart |
| Borders and grid lines | No border on either side, and the same 1px grid lines |
| Spacing | The labels' distance to the plot and the plots are #1616's, unchanged |
| Colors | Only the negative chart's names change |

## What stays different

| Difference | Why | Owner |
| --- | --- | --- |
| Dates a day off in Bar at 1280 and in Area and Line at 390 | [The font](#dates) | Kept |
| Short month names at 390 | [No room for the full ones](#negative-chart) | Kept |
| February at 200% text | [No room](#negative-chart) | Kept |
| Two of the four name colors | [Contrast](#negative-chart) | Kept |
| Arrow Right moves on in Horizontal, Mixed and Label custom | [It reaches every row](#keyboard) | Kept |
| The 30% taps | [They fall between marks](#touch-and-mouse) | Kept |
| Even grid lines, "Jan" in Area axes, gray against blue, the summary and table | [#1616's batch](../1616/README.md#what-stays-different) | Kept |

## Pictures

Each picture shows shadcn, before and after at one scale.

| Chart | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| Negative | [picture](../../evidence/chart/1618/pairs/bar-negative-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-negative-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/bar-negative-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-negative-mobile-dark.webp) |
| Tooltip default, focused | [picture](../../evidence/chart/1618/pairs/tooltip-default-focused-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/tooltip-default-focused-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/tooltip-default-focused-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/tooltip-default-focused-mobile-dark.webp) |
| Area interactive | [picture](../../evidence/chart/1618/pairs/area-interactive-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/area-interactive-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/area-interactive-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/area-interactive-mobile-dark.webp) |
| Bar interactive | [picture](../../evidence/chart/1618/pairs/bar-interactive-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-interactive-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/bar-interactive-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-interactive-mobile-dark.webp) |
| Line interactive | [picture](../../evidence/chart/1618/pairs/line-interactive-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/line-interactive-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/line-interactive-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/line-interactive-mobile-dark.webp) |
| Horizontal | [picture](../../evidence/chart/1618/pairs/bar-horizontal-desktop-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-horizontal-desktop-dark.webp) | [picture](../../evidence/chart/1618/pairs/bar-horizontal-mobile-light.webp) | [picture](../../evidence/chart/1618/pairs/bar-horizontal-mobile-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1618/gallery.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It fails when a key skips a row, a mark reads another row, a month is missing or a date is more than a day from shadcn's. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Proposed |
| --- | --- |
| [`chart.md`](../../chart.md#what-stays-different) | The Tooltip charts' first row and the negative chart's names are fixed. Link [Keyboard](#keyboard) and [Negative chart](#negative-chart) |
| `rows/246.json`, `chart` | 97 stays Pending. Add this evidence and PR for [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `SOURCES.md`, the row of `registry/examples/charts/` | The negative chart shows short month names in a narrow chart, and colors them by contrast |
| The sitemap | A new date for the Chart page, `charts/`, `charts/area/`, `charts/bar/`, `charts/line/`, `charts/tooltip/` and `blocks/dashboard/` |
