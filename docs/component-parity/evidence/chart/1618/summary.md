# The gallery's labels, keyboard and touch beside shadcn's, before and after #1618

Captured 2026-12-24T20:38:17.588Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/charts, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2, each chart's own page at the width that makes its chart as wide as RemixCN's. Before: 5280f05da. After: cd3aaa239. `desktop` is 1280×800 with a mouse, `mobile` 390×844 with touch.

## Dates under the interactive charts

"Own" is each site in its own font: Geist on shadcn’s, and on RemixCN’s the fallback of this machine, which has no Inter. The other rows set `sans-serif` on both.

| Chart | Size | Font | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| chart-area-interactive | desktop | own | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 |
| chart-area-interactive | desktop | sans-serif | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 |
| chart-area-interactive | mobile | own | Apr 8, Apr 28, May 18, Jun 6, Jun 30 | Apr 7, Apr 26, May 17, Jun 6, Jun 30 | Apr 8, Apr 27, May 17, Jun 6, Jun 30 |
| chart-area-interactive | mobile | sans-serif | Apr 9, Apr 28, May 18, Jun 7, Jun 30 | Apr 7, Apr 26, May 17, Jun 6, Jun 30 | Apr 8, Apr 27, May 17, Jun 6, Jun 30 |
| chart-bar-interactive | desktop | own | Apr 2, Apr 8, Apr 14, Apr 20, Apr 26, May 2, May 8, May 14, May 20, May 26, Jun 1, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 1, Apr 7, Apr 13, Apr 19, Apr 25, May 1, May 7, May 13, May 19, May 25, May 31, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 1, Apr 7, Apr 13, Apr 19, Apr 25, May 1, May 7, May 13, May 19, May 25, May 31, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 |
| chart-bar-interactive | desktop | sans-serif | Apr 3, Apr 8, Apr 14, Apr 20, Apr 26, May 2, May 8, May 14, May 20, May 26, Jun 1, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 1, Apr 7, Apr 13, Apr 19, Apr 25, May 1, May 7, May 13, May 19, May 25, May 31, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 1, Apr 7, Apr 13, Apr 19, Apr 25, May 1, May 7, May 13, May 19, May 25, May 31, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 |
| chart-bar-interactive | mobile | own | Apr 4, Apr 25, May 17, Jun 7, Jun 30 | Apr 5, Apr 25, May 17, Jun 7, Jun 30 | Apr 4, Apr 25, May 17, Jun 7, Jun 30 |
| chart-bar-interactive | mobile | sans-serif | Apr 7, Apr 27, May 19, Jun 9, Jun 30 | Apr 5, Apr 25, May 17, Jun 7, Jun 30 | Apr 4, Apr 25, May 17, Jun 7, Jun 30 |
| chart-line-interactive | desktop | own | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 |
| chart-line-interactive | desktop | sans-serif | Apr 3, Apr 8, Apr 14, Apr 20, Apr 26, May 2, May 8, May 14, May 20, May 26, Jun 1, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 |
| chart-line-interactive | mobile | own | Apr 7, Apr 27, May 18, Jun 7, Jun 30 | Apr 4, Apr 24, May 16, Jun 6, Jun 30 | Apr 6, Apr 26, May 17, Jun 7, Jun 30 |
| chart-line-interactive | mobile | sans-serif | Apr 8, Apr 28, May 19, Jun 8, Jun 30 | Apr 4, Apr 24, May 16, Jun 6, Jun 30 | Apr 6, Apr 26, May 17, Jun 7, Jun 30 |

The furthest any date is from shadcn’s in its own font, in days. shadcn’s column compares its own dates in sans-serif:

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-area-interactive | desktop | 0 in sans-serif | 0 | 0 |
| chart-area-interactive | mobile | 1 in sans-serif | 2 | 1 |
| chart-bar-interactive | desktop | 1 in sans-serif | 1 | 1 |
| chart-bar-interactive | mobile | 3 in sans-serif | 1 | 0 |
| chart-line-interactive | desktop | Another number of dates in sans-serif | 0 | 0 |
| chart-line-interactive | mobile | 1 in sans-serif | 3 | 1 |

## The negative chart’s month names

With the least room between two names on one line.

| Size | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop | January, February, March, April, May, June; closest 5.3px | January, March, April, May, June; closest 81.6px | January, February, March, April, May, June; closest 9.5px |
| mobile | January, February, March, April, May, June; closest 0.2px | January, March, April, May, June; closest 71.3px | Jan, Feb, Mar, Apr, May, Jun; closest 29.6px |

With text at 200%:

| Size and build | Names |
| --- | --- |
| desktop, after | Jan, Mar, Apr, May, Jun; closest 38.0px |
| desktop, before | January, March, April, May, June; closest 25.3px |
| mobile, after | Jan, Mar, Apr, May, Jun; closest 29.3px |
| mobile, before | January, March, April, May, June; closest 16.7px |

Colors, each with its contrast against the card:

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| Above zero, dark | rgb(142, 197, 255), 9.9:1 | rgb(250, 250, 250), 17.2:1 | rgb(212, 212, 212), 12.1:1 |
| Above zero, light | rgb(142, 197, 255), 1.8:1 | rgb(10, 10, 10), 19.8:1 | rgb(10, 10, 10), 19.8:1 |
| Bar above zero, dark | rgb(142, 197, 255), 9.9:1 | rgb(212, 212, 212), 12.1:1 | rgb(212, 212, 212), 12.1:1 |
| Bar above zero, light | rgb(142, 197, 255), 1.8:1 | rgb(212, 212, 212), 1.5:1 | rgb(212, 212, 212), 1.5:1 |
| Bar below zero, dark | rgb(43, 127, 255), 4.8:1 | rgb(115, 115, 115), 3.8:1 | rgb(115, 115, 115), 3.8:1 |
| Bar below zero, light | rgb(43, 127, 255), 3.8:1 | rgb(115, 115, 115), 4.7:1 | rgb(115, 115, 115), 4.7:1 |
| Below zero, dark | rgb(43, 127, 255), 4.8:1 | rgb(250, 250, 250), 17.2:1 | rgb(161, 161, 161), 6.9:1 |
| Below zero, light | rgb(43, 127, 255), 3.8:1 | rgb(10, 10, 10), 19.8:1 | rgb(115, 115, 115), 4.7:1 |

## Rows the keys read

From focus through one Arrow Right more than the chart has rows, so the last row shows twice. Rows count from 1.

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-area-interactive | desktop | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-area-interactive | mobile | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-bar-horizontal | desktop | 1 (7 times) | 1 to 6, 6 | 1 to 6, 6 |
| chart-bar-horizontal | mobile | 1 (7 times) | 1 to 6, 6 | 1 to 6, 6 |
| chart-bar-interactive | desktop | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-bar-interactive | mobile | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-bar-label-custom | desktop | 1 (7 times) | 1 to 6, 6 | 1 to 6, 6 |
| chart-bar-label-custom | mobile | 1 (7 times) | 1 to 6, 6 | 1 to 6, 6 |
| chart-bar-mixed | desktop | 1 (6 times) | 1 to 5, 5 | 1 to 5, 5 |
| chart-bar-mixed | mobile | 1 (6 times) | 1 to 5, 5 | 1 to 5, 5 |
| chart-bar-negative | desktop | 1 to 6, 6 | 1 to 6, 6 | 1 to 6, 6 |
| chart-bar-negative | mobile | 1 to 6, 6 | 1 to 6, 6 | 1 to 6, 6 |
| chart-line-interactive | desktop | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-line-interactive | mobile | 1 to 91, 91 | 1 to 91, 91 | 1 to 91, 91 |
| chart-tooltip-advanced | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-advanced | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-default | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-default | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-formatter | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-formatter | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-icons | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-icons | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-indicator-line | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-indicator-line | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-indicator-none | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-indicator-none | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-custom | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-custom | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-formatter | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-formatter | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-none | desktop | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |
| chart-tooltip-label-none | mobile | 1 to 6, 6 | 2 to 6, 6, 6 | 1 to 6, 6 |

## Rows a tap or the mouse reads

At 8%, 50% and 92% of a bar, or of a point’s share of the width, with the place from the chart’s left, or in Bar horizontal from its top.

| Chart | Size | Place | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| chart-bar-interactive | desktop | 30% of the width | Apr 27 at 345.0px | Apr 27 at 345.0px | Apr 27 at 345.0px |
| chart-bar-interactive | desktop | Row 1, first edge | Apr 1 at 14.0px | Apr 1 at 14.0px | Apr 1 at 14.0px |
| chart-bar-interactive | desktop | Row 1, middle | Apr 1 at 17.7px | Apr 1 at 18.2px | Apr 1 at 18.2px |
| chart-bar-interactive | desktop | Row 1, last edge | Apr 1 at 21.5px | Apr 1 at 22.3px | Apr 1 at 22.3px |
| chart-bar-interactive | desktop | Row 26, first edge | Apr 26 at 323.3px | Apr 26 at 323.4px | Apr 26 at 323.4px |
| chart-bar-interactive | desktop | Row 26, middle | Apr 26 at 327.1px | Apr 26 at 327.5px | Apr 26 at 327.5px |
| chart-bar-interactive | desktop | Row 26, last edge | Apr 26 at 330.9px | Apr 26 at 331.7px | Apr 26 at 331.7px |
| chart-bar-interactive | desktop | Row 27, first edge | Apr 27 at 335.7px | Apr 27 at 335.7px | Apr 27 at 335.7px |
| chart-bar-interactive | desktop | Row 27, middle | Apr 27 at 339.5px | Apr 27 at 339.9px | Apr 27 at 339.9px |
| chart-bar-interactive | desktop | Row 27, last edge | Apr 27 at 343.2px | Apr 27 at 344.1px | Apr 27 at 344.1px |
| chart-bar-interactive | desktop | Row 91, first edge | Jun 30 at 1127.6px | Jun 30 at 1127.7px | Jun 30 at 1127.7px |
| chart-bar-interactive | desktop | Row 91, middle | Jun 30 at 1131.4px | Jun 30 at 1131.8px | Jun 30 at 1131.8px |
| chart-bar-interactive | desktop | Row 91, last edge | Jun 30 at 1135.1px | Jun 30 at 1136.0px | Jun 30 at 1136.0px |
| chart-bar-interactive | mobile | 30% of the width | Apr 27 at 97.2px | Apr 26 at 97.2px | Apr 26 at 97.2px |
| chart-bar-interactive | mobile | Row 1, first edge | Apr 1 at 12.5px | Apr 1 at 12.5px | Apr 1 at 12.5px |
| chart-bar-interactive | mobile | Row 1, middle | Apr 1 at 13.3px | Apr 1 at 13.7px | Apr 1 at 13.7px |
| chart-bar-interactive | mobile | Row 1, last edge | Apr 1 at 14.2px | Apr 1 at 14.8px | Apr 1 at 14.8px |
| chart-bar-interactive | mobile | Row 26, first edge | Apr 26 at 94.9px | Apr 26 at 95.0px | Apr 26 at 95.0px |
| chart-bar-interactive | mobile | Row 26, middle | Apr 26 at 95.7px | Apr 26 at 96.1px | Apr 26 at 96.1px |
| chart-bar-interactive | mobile | Row 26, last edge | Apr 26 at 96.6px | Apr 26 at 97.2px | Apr 26 at 97.2px |
| chart-bar-interactive | mobile | Row 27, first edge | Apr 27 at 98.2px | Apr 27 at 98.3px | Apr 27 at 98.3px |
| chart-bar-interactive | mobile | Row 27, middle | Apr 27 at 99.0px | Apr 27 at 99.4px | Apr 27 at 99.4px |
| chart-bar-interactive | mobile | Row 27, last edge | Apr 27 at 99.9px | Apr 27 at 100.5px | Apr 27 at 100.5px |
| chart-bar-interactive | mobile | Row 91, first edge | Jun 30 at 309.2px | Jun 30 at 309.2px | Jun 30 at 309.2px |
| chart-bar-interactive | mobile | Row 91, middle | Jun 30 at 310.0px | Jun 30 at 310.4px | Jun 30 at 310.4px |
| chart-bar-interactive | mobile | Row 91, last edge | Jun 30 at 310.9px | Jun 30 at 311.5px | Jun 30 at 311.5px |
| chart-line-interactive | desktop | 30% of the width | Apr 28 at 345.0px | Apr 28 at 345.0px | Apr 28 at 345.0px |
| chart-line-interactive | desktop | Row 1, middle | Apr 1 at 12.0px | Apr 1 at 12.0px | Apr 1 at 12.0px |
| chart-line-interactive | desktop | Row 1, last edge | Apr 1 at 17.3px | Apr 1 at 17.3px | Apr 1 at 17.3px |
| chart-line-interactive | desktop | Row 26, first edge | Apr 26 at 319.5px | Apr 26 at 319.5px | Apr 26 at 319.5px |
| chart-line-interactive | desktop | Row 26, middle | Apr 26 at 324.8px | Apr 26 at 324.8px | Apr 26 at 324.8px |
| chart-line-interactive | desktop | Row 26, last edge | Apr 26 at 330.0px | Apr 26 at 330.0px | Apr 26 at 330.0px |
| chart-line-interactive | desktop | Row 27, first edge | Apr 27 at 332.0px | Apr 27 at 332.0px | Apr 27 at 332.0px |
| chart-line-interactive | desktop | Row 27, middle | Apr 27 at 337.3px | Apr 27 at 337.3px | Apr 27 at 337.3px |
| chart-line-interactive | desktop | Row 27, last edge | Apr 27 at 342.5px | Apr 27 at 342.5px | Apr 27 at 342.5px |
| chart-line-interactive | desktop | Row 91, first edge | Jun 30 at 1132.7px | Jun 30 at 1132.7px | Jun 30 at 1132.7px |
| chart-line-interactive | desktop | Row 91, middle | Jun 30 at 1138.0px | Jun 30 at 1138.0px | Jun 30 at 1138.0px |
| chart-line-interactive | mobile | 30% of the width | Apr 26 at 97.2px | Apr 27 at 97.2px | Apr 27 at 97.2px |
| chart-line-interactive | mobile | Row 1, middle | Apr 1 at 12.0px | Apr 1 at 12.0px | Apr 1 at 12.0px |
| chart-line-interactive | mobile | Row 1, last edge | Apr 1 at 13.4px | Apr 1 at 13.4px | Apr 1 at 13.4px |
| chart-line-interactive | mobile | Row 26, first edge | Apr 26 at 93.9px | Apr 26 at 93.9px | Apr 26 at 93.9px |
| chart-line-interactive | mobile | Row 26, middle | Apr 26 at 95.3px | Apr 26 at 95.3px | Apr 26 at 95.3px |
| chart-line-interactive | mobile | Row 26, last edge | Apr 26 at 96.7px | Apr 26 at 96.7px | Apr 26 at 96.7px |
| chart-line-interactive | mobile | Row 27, first edge | Apr 26 at 97.3px | Apr 27 at 97.3px | Apr 27 at 97.3px |
| chart-line-interactive | mobile | Row 27, middle | Apr 27 at 98.7px | Apr 27 at 98.7px | Apr 27 at 98.7px |
| chart-line-interactive | mobile | Row 27, last edge | Apr 27 at 100.1px | Apr 27 at 100.1px | Apr 27 at 100.1px |
| chart-line-interactive | mobile | Row 91, first edge | Jun 30 at 310.6px | Jun 30 at 310.6px | Jun 30 at 310.6px |
| chart-line-interactive | mobile | Row 91, middle | Jun 30 at 312.0px | Jun 30 at 312.0px | Jun 30 at 312.0px |
| chart-bar-horizontal | desktop | 30% of the width | March at 95.5px | March at 96.0px | March at 96.0px |
| chart-bar-horizontal | desktop | Row 1, first edge | January at 5.2px | January at 10.0px | January at 10.0px |
| chart-bar-horizontal | desktop | Row 1, middle | January at 15.7px | January at 20.2px | January at 20.2px |
| chart-bar-horizontal | desktop | Row 1, last edge | January at 26.2px | January at 30.4px | January at 30.4px |
| chart-bar-horizontal | desktop | Row 2, first edge | February at 37.0px | February at 40.3px | February at 40.3px |
| chart-bar-horizontal | desktop | Row 2, middle | February at 47.5px | February at 50.5px | February at 50.5px |
| chart-bar-horizontal | desktop | Row 2, last edge | February at 58.0px | February at 60.7px | February at 60.7px |
| chart-bar-horizontal | desktop | Row 3, first edge | March at 68.9px | March at 70.6px | March at 70.6px |
| chart-bar-horizontal | desktop | Row 3, middle | March at 79.4px | March at 80.8px | March at 80.8px |
| chart-bar-horizontal | desktop | Row 3, last edge | March at 89.9px | March at 91.0px | March at 91.0px |
| chart-bar-horizontal | desktop | Row 4, first edge | April at 100.7px | April at 101.0px | April at 101.0px |
| chart-bar-horizontal | desktop | Row 4, middle | April at 111.2px | April at 111.2px | April at 111.2px |
| chart-bar-horizontal | desktop | Row 4, last edge | April at 121.7px | April at 121.4px | April at 121.4px |
| chart-bar-horizontal | desktop | Row 5, first edge | May at 132.5px | May at 131.3px | May at 131.3px |
| chart-bar-horizontal | desktop | Row 5, middle | May at 143.0px | May at 141.5px | May at 141.5px |
| chart-bar-horizontal | desktop | Row 5, last edge | May at 153.5px | May at 151.7px | May at 151.7px |
| chart-bar-horizontal | desktop | Row 6, first edge | June at 164.4px | June at 161.6px | June at 161.6px |
| chart-bar-horizontal | desktop | Row 6, middle | June at 174.9px | June at 171.8px | June at 171.8px |
| chart-bar-horizontal | desktop | Row 6, last edge | June at 185.4px | June at 182.0px | June at 182.0px |
| chart-bar-horizontal | mobile | 30% of the width | April at 86.5px | March at 96.0px | March at 96.0px |
| chart-bar-horizontal | mobile | Row 1, first edge | January at 4.7px | January at 10.0px | January at 10.0px |
| chart-bar-horizontal | mobile | Row 1, middle | January at 14.4px | January at 20.2px | January at 20.2px |
| chart-bar-horizontal | mobile | Row 1, last edge | January at 24.0px | January at 30.4px | January at 30.4px |
| chart-bar-horizontal | mobile | Row 2, first edge | February at 33.6px | February at 40.3px | February at 40.3px |
| chart-bar-horizontal | mobile | Row 2, middle | February at 43.2px | February at 50.5px | February at 50.5px |
| chart-bar-horizontal | mobile | Row 2, last edge | February at 52.9px | February at 60.7px | February at 60.7px |
| chart-bar-horizontal | mobile | Row 3, first edge | March at 62.4px | March at 70.6px | March at 70.6px |
| chart-bar-horizontal | mobile | Row 3, middle | March at 72.1px | March at 80.8px | March at 80.8px |
| chart-bar-horizontal | mobile | Row 3, last edge | March at 81.7px | March at 91.0px | March at 91.0px |
| chart-bar-horizontal | mobile | Row 4, first edge | April at 91.2px | April at 101.0px | April at 101.0px |
| chart-bar-horizontal | mobile | Row 4, middle | April at 100.9px | April at 111.2px | April at 111.2px |
| chart-bar-horizontal | mobile | Row 4, last edge | April at 110.5px | April at 121.4px | April at 121.4px |
| chart-bar-horizontal | mobile | Row 5, first edge | May at 120.1px | May at 131.3px | May at 131.3px |
| chart-bar-horizontal | mobile | Row 5, middle | May at 129.7px | May at 141.5px | May at 141.5px |
| chart-bar-horizontal | mobile | Row 5, last edge | May at 139.4px | May at 151.7px | May at 151.7px |
| chart-bar-horizontal | mobile | Row 6, first edge | June at 148.9px | June at 161.6px | June at 161.6px |
| chart-bar-horizontal | mobile | Row 6, middle | June at 158.5px | June at 171.8px | June at 171.8px |
| chart-bar-horizontal | mobile | Row 6, last edge | June at 168.2px | June at 182.0px | June at 182.0px |

## Size and border

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-area-interactive | desktop | 1150.0 × 250.0px, border 0px, grid line 1px | 1150.0 × 222.0px, border 0px, grid line 1px | 1150.0 × 222.0px, border 0px, grid line 1px |
| chart-area-interactive | mobile | 324.0 × 250.0px, border 0px, grid line 1px | 324.0 × 222.0px, border 0px, grid line 1px | 324.0 × 222.0px, border 0px, grid line 1px |
| chart-bar-horizontal | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 192.0px, border 0px, grid line none | 339.3 × 192.0px, border 0px, grid line none |
| chart-bar-horizontal | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 192.0px, border 0px, grid line none | 308.0 × 192.0px, border 0px, grid line none |
| chart-bar-interactive | desktop | 1150.0 × 250.0px, border 0px, grid line 1px | 1150.0 × 250.0px, border 0px, grid line 1px | 1150.0 × 250.0px, border 0px, grid line 1px |
| chart-bar-interactive | mobile | 324.0 × 250.0px, border 0px, grid line 1px | 324.0 × 250.0px, border 0px, grid line 1px | 324.0 × 250.0px, border 0px, grid line 1px |
| chart-bar-label-custom | desktop | 339.0 × 191.0px, border 0px, grid line 1px | 339.3 × 190.9px, border 0px, grid line 1px | 339.3 × 190.9px, border 0px, grid line 1px |
| chart-bar-label-custom | mobile | 308.0 × 173.0px, border 0px, grid line 1px | 308.0 × 173.3px, border 0px, grid line 1px | 308.0 × 173.3px, border 0px, grid line 1px |
| chart-bar-mixed | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-bar-mixed | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-bar-negative | desktop | 339.0 × 191.0px, border 0px, grid line 1px | 339.3 × 190.9px, border 0px, grid line 1px | 339.3 × 190.9px, border 0px, grid line 1px |
| chart-bar-negative | mobile | 308.0 × 173.0px, border 0px, grid line 1px | 308.0 × 173.3px, border 0px, grid line 1px | 308.0 × 173.3px, border 0px, grid line 1px |
| chart-line-interactive | desktop | 1150.0 × 250.0px, border 0px, grid line 1px | 1150.0 × 250.0px, border 0px, grid line 1px | 1150.0 × 250.0px, border 0px, grid line 1px |
| chart-line-interactive | mobile | 324.0 × 250.0px, border 0px, grid line 1px | 324.0 × 250.0px, border 0px, grid line 1px | 324.0 × 250.0px, border 0px, grid line 1px |
| chart-tooltip-advanced | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-advanced | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-default | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-default | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-formatter | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-formatter | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-icons | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-icons | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-indicator-line | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-indicator-line | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-indicator-none | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-indicator-none | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-label-custom | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-label-custom | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-label-formatter | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-label-formatter | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
| chart-tooltip-label-none | desktop | 339.0 × 191.0px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none | 339.3 × 190.9px, border 0px, grid line none |
| chart-tooltip-label-none | mobile | 308.0 × 173.0px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none | 308.0 × 173.3px, border 0px, grid line none |
