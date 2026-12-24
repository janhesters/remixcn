# The Chart examples' axes beside shadcn's Nova, before and after #1613

Captured 2026-12-24T19:05:56.569Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/chart, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2, and the gallery's charts at the same size. Before: 1c647d941. After: 6c76b5177. `desktop` is 1280×800 with a mouse, `mobile` 390×844 with touch. `-` marks what a side has no counterpart of.

## The charts

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Add an axis: chart | desktop dark, desktop light | 509 × 286px | 509 × 286.3px | 509 × 286.3px |
| Add an axis: chart | mobile dark, mobile light | 260 × 200px | 260 × 200px | 260 × 200px |
| Add an axis: from the outer labels to the chart’s sides | desktop dark, desktop light | 36.1px, 36.1px | 36.9px, 36.9px | 36.9px, 36.9px |
| Add an axis: from the outer labels to the chart’s sides | mobile dark, mobile light | 15.3px, 15.3px | 16.2px, 16.2px | 16.2px, 16.2px |
| Add an axis: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add an axis: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| Add an axis: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add an axis: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| Add an axis: furthest label from shadcn’s, sideways | all | - | - | 0.50px |
| Add an axis: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Add an axis: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Add an axis: grid lines, from the chart’s top | desktop dark, desktop light | 5, 66.5, 128, 189.5, 251 | 5.2, 67.4, 129.7, 191.9, 254.2 | 5.2, 66.7, 128.2, 189.7, 251.2 |
| Add an axis: grid lines, from the chart’s top | mobile dark, mobile light | 5, 45, 85, 125, 165 | 5, 45.8, 86.5, 127.3, 168 | 5, 45, 85, 125, 165 |
| Add an axis: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Add an axis: labels’ middle, below the plot | all | 20.5px | 14.8px | 20.8px |
| Add an axis: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Add an axis: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Add an axis: tallest mark | all | 95% of the plot | 95% of the plot | 95% of the plot |
| Add legend: chart | desktop dark, desktop light | 509 × 286px | 509 × 258.3px | 509 × 258.3px |
| Add legend: chart | mobile dark, mobile light | 260 × 200px | 260 × 172px | 260 × 172px |
| Add legend: from the outer labels to the chart’s sides | desktop dark, desktop light | 36.1px, 36.1px | 36.9px, 36.9px | 36.9px, 36.9px |
| Add legend: from the outer labels to the chart’s sides | mobile dark, mobile light | 15.3px, 15.3px | 16.2px, 16.2px | 16.2px, 16.2px |
| Add legend: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add legend: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.01px |
| Add legend: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add legend: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| Add legend: furthest label from shadcn’s, sideways | all | - | - | 0.50px |
| Add legend: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Add legend: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Add legend: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 38px |
| Add legend: grid lines, from the chart’s top | desktop dark, desktop light | 5, 59.5, 114, 168.5, 223 | 5.2, 60.4, 115.7, 170.9, 226.2 | 5.2, 59.7, 114.2, 168.7, 223.2 |
| Add legend: grid lines, from the chart’s top | mobile dark, mobile light | 5, 71, 104, 137 | 5, 38.8, 72.5, 106.3, 140 | 5, 38, 71, 104, 137 |
| Add legend: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Add legend: labels’ middle, below the plot | all | 20.5px | 14.8px | 20.8px |
| Add legend: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Add legend: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Add legend: tallest mark | all | 95% of the plot | 95% of the plot | 95% of the plot |
| Add tooltip: chart | desktop dark, desktop light | 509 × 286px | 509 × 286.3px | 509 × 286.3px |
| Add tooltip: chart | mobile dark, mobile light | 260 × 200px | 260 × 200px | 260 × 200px |
| Add tooltip: from the outer labels to the chart’s sides | desktop dark, desktop light | 36.1px, 36.1px | 36.9px, 36.9px | 36.9px, 36.9px |
| Add tooltip: from the outer labels to the chart’s sides | mobile dark, mobile light | 15.3px, 15.3px | 16.2px, 16.2px | 16.2px, 16.2px |
| Add tooltip: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add tooltip: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| Add tooltip: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.16px |
| Add tooltip: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| Add tooltip: furthest label from shadcn’s, sideways | all | - | - | 0.50px |
| Add tooltip: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Add tooltip: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Add tooltip: grid lines, from the chart’s top | desktop dark, desktop light | 5, 66.5, 128, 189.5, 251 | 5.2, 67.4, 129.7, 191.9, 254.2 | 5.2, 66.7, 128.2, 189.7, 251.2 |
| Add tooltip: grid lines, from the chart’s top | mobile dark, mobile light | 5, 45, 85, 125, 165 | 5, 45.8, 86.5, 127.3, 168 | 5, 45, 85, 125, 165 |
| Add tooltip: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Add tooltip: labels’ middle, below the plot | all | 20.5px | 14.8px | 20.8px |
| Add tooltip: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Add tooltip: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Add tooltip: tallest mark | all | 95% of the plot | 95% of the plot | 95% of the plot |
| Area, stacked: chart | desktop dark, desktop light | 524 × 295px | 524 × 266.8px | 524 × 266.8px |
| Area, stacked: chart | mobile dark, mobile light | 226 × 127px | 226 × 99.1px | 226 × 99.1px |
| Area, stacked: from the outer labels to the chart’s sides | desktop dark, desktop light | 29.5px, 1.5px | 114.6px, 2.6px | 114.6px, 2.6px |
| Area, stacked: from the outer labels to the chart’s sides | mobile dark, mobile light | 29.5px, 1.5px | 54.9px, 2.3px | 54.9px, 2.3px |
| Area, stacked: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Area, stacked: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Area, stacked: grid lines shadcn leaves out | desktop dark, desktop light | - | - | 5, 82.3, 159.5, 236.8px |
| Area, stacked: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 5.1, 26.4, 69.1px |
| Area, stacked: grid lines, from the chart’s top | desktop dark, desktop light | 0, 132.5, 265 | 5, 82.3, 159.5, 236.8 | 5, 82.3, 159.5, 236.8 |
| Area, stacked: grid lines, from the chart’s top | mobile dark, mobile light | 0, 48.5, 97 | 5.1, 26.4, 47.7, 69.1 | 5.1, 26.4, 47.7, 69.1 |
| Area, stacked: labels | all | Jan, Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun |
| Area, stacked: labels’ middle, below the plot | all | 18.5px | 12.8px | 18.8px |
| Area, stacked: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Area, stacked: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Area, stacked: tallest mark | all | 71% of the plot | 71% of the plot | 71% of the plot |
| Area: chart | desktop dark, desktop light | 524 × 295px | 524 × 294.8px | 524 × 294.8px |
| Area: chart | mobile dark, mobile light | 226 × 127px | 226 × 127.1px | 226 × 127.1px |
| Area: from the outer labels to the chart’s sides | desktop dark, desktop light | 1.5px, 1.5px | 2.6px, 2.6px | 2.6px, 2.6px |
| Area: from the outer labels to the chart’s sides | mobile dark, mobile light | 1.5px, 1.5px | 2.3px, 2.3px | 2.3px, 2.3px |
| Area: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.22px |
| Area: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.06px |
| Area: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.63px |
| Area: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 0.50px |
| Area: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Area: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Area: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 24.3, 72.8px |
| Area: grid lines, from the chart’s top | desktop dark, desktop light | 0, 66.3, 132.5, 198.8, 265 | 5, 69.9, 134.9, 199.8, 264.8 | 0, 66.2, 132.4, 198.6, 264.8 |
| Area: grid lines, from the chart’s top | mobile dark, mobile light | 0, 48.5, 97 | 5.1, 28.1, 51.1, 74.1, 97.1 | 0.1, 24.3, 48.6, 72.8, 97.1 |
| Area: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Area: labels’ middle, below the plot | all | 18.5px | 12.8px | 18.8px |
| Area: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Area: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Area: tallest mark | all | 97% of the plot | 97% of the plot | 97% of the plot |
| Bar, stacked: chart | desktop dark, desktop light | 524 × 295px | 524 × 266.8px | 524 × 266.8px |
| Bar, stacked: chart | mobile dark, mobile light | 226 × 127px | 226 × 99.1px | 226 × 99.1px |
| Bar, stacked: from the outer labels to the chart’s sides | desktop dark, desktop light | 37.3px, 37.3px | 38.4px, 38.4px | 38.4px, 38.4px |
| Bar, stacked: from the outer labels to the chart’s sides | mobile dark, mobile light | 12.5px, 12.5px | 13.3px, 13.3px | 13.3px, 13.3px |
| Bar, stacked: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.19px |
| Bar, stacked: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.07px |
| Bar, stacked: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.22px |
| Bar, stacked: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.06px |
| Bar, stacked: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.62px |
| Bar, stacked: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 0.50px |
| Bar, stacked: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Bar, stacked: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Bar, stacked: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 19.8, 34.6px |
| Bar, stacked: grid lines, from the chart’s top | desktop dark, desktop light | 5, 61.8, 118.5, 175.3, 232 | 5, 62.4, 119.9, 177.3, 234.8 | 5, 61.7, 118.4, 175.1, 231.8 |
| Bar, stacked: grid lines, from the chart’s top | mobile dark, mobile light | 5, 49.3, 64 | 5.1, 20.6, 36.1, 51.6, 67.1 | 5.1, 19.8, 34.6, 49.3, 64.1 |
| Bar, stacked: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Bar, stacked: labels’ middle, below the plot | all | 20.5px | 14.8px | 20.8px |
| Bar, stacked: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Bar, stacked: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Bar, stacked: tallest mark | all | 51% of the plot | 51% of the plot | 51% of the plot |
| Bar: chart | desktop dark, desktop light | 524 × 295px | 524 × 294.8px | 524 × 294.8px |
| Bar: chart | mobile dark, mobile light | 226 × 127px | 226 × 127.1px | 226 × 127.1px |
| Bar: from the outer labels to the chart’s sides | desktop dark, desktop light | 37.3px, 37.3px | 38.4px, 38.4px | 38.4px, 38.4px |
| Bar: from the outer labels to the chart’s sides | mobile dark, mobile light | 12.5px, 12.5px | 13.3px, 13.3px | 13.3px, 13.3px |
| Bar: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.20px |
| Bar: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.07px |
| Bar: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.22px |
| Bar: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.06px |
| Bar: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.61px |
| Bar: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 0.50px |
| Bar: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Bar: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Bar: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 26.8, 70.3px |
| Bar: grid lines, from the chart’s top | desktop dark, desktop light | 5, 68.8, 132.5, 196.3, 260 | 5, 69.4, 133.9, 198.3, 262.8 | 5, 68.7, 132.4, 196.1, 259.8 |
| Bar: grid lines, from the chart’s top | mobile dark, mobile light | 5, 48.5, 92 | 5.1, 27.6, 50.1, 72.6, 95.1 | 5.1, 26.8, 48.6, 70.3, 92.1 |
| Bar: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Bar: labels’ middle, below the plot | all | 20.5px | 14.8px | 20.8px |
| Bar: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Bar: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Bar: tallest mark | all | 95% of the plot | 95% of the plot | 95% of the plot |
| Desktop: chart | desktop dark, desktop light | 590 × 250px | 590 × 250px | 590 × 250px |
| Desktop: chart | mobile dark, mobile light | 324 × 250px | 324 × 250px | 324 × 250px |
| Desktop: from the outer labels to the chart’s sides | desktop dark, desktop light | 24.8px, 1.9px | 26px, 3.4px | 26px, 3.4px |
| Desktop: from the outer labels to the chart’s sides | mobile dark, mobile light | 3.5px, 0px | 12.7px, -1px | 2.7px, 0.6px |
| Desktop: furthest bar top or height from shadcn’s | all | - | - | 0.00px |
| Desktop: furthest grid line from shadcn’s | all | - | - | 0.00px |
| Desktop: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.16px |
| Desktop: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 1.06px |
| Desktop: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Desktop: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Desktop: grid lines, from the chart’s top | all | 0, 55, 110, 165, 220 | 0, 55, 110, 165, 220 | 0, 55, 110, 165, 220 |
| Desktop: labels | desktop dark, desktop light | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 |
| Desktop: labels | mobile dark, mobile light | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 |
| Desktop: labels’ middle, below the plot | all | 18.5px | 12.8px | 18.8px |
| Desktop: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Desktop: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Desktop: tallest mark | all | 76% of the plot | 76% of the plot | 76% of the plot |
| Line: chart | desktop dark, desktop light | 524 × 295px | 524 × 294.8px | 524 × 294.8px |
| Line: chart | mobile dark, mobile light | 226 × 127px | 226 × 127.1px | 226 × 127.1px |
| Line: from the outer labels to the chart’s sides | desktop dark, desktop light | 1.5px, 1.5px | 2.6px, 2.6px | 2.6px, 2.6px |
| Line: from the outer labels to the chart’s sides | mobile dark, mobile light | 1.5px, 1.5px | 2.3px, 2.3px | 2.3px, 2.3px |
| Line: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.22px |
| Line: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.06px |
| Line: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.63px |
| Line: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 0.50px |
| Line: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Line: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Line: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 24.3, 72.8px |
| Line: grid lines, from the chart’s top | desktop dark, desktop light | 0, 66.3, 132.5, 198.8, 265 | 5, 69.9, 134.9, 199.8, 264.8 | 0, 66.2, 132.4, 198.6, 264.8 |
| Line: grid lines, from the chart’s top | mobile dark, mobile light | 0, 48.5, 97 | 5.1, 28.1, 51.1, 74.1, 97.1 | 0.1, 24.3, 48.6, 72.8, 97.1 |
| Line: labels | all | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| Line: labels’ middle, below the plot | all | 18.5px | 12.8px | 18.8px |
| Line: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Line: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Line: tallest mark | desktop dark, desktop light | 73% of the plot | 73% of the plot | 73% of the plot |
| Line: tallest mark | mobile dark, mobile light | 73% of the plot | 73% of the plot | 72% of the plot |
| Mobile: chart | desktop dark, desktop light | 590 × 250px | 590 × 250px | 590 × 250px |
| Mobile: chart | mobile dark, mobile light | 324 × 250px | 324 × 250px | 324 × 250px |
| Mobile: days in the table for screen readers | all | - | 30, 2024-04-01 to 2024-04-30 | 30, 2024-04-01 to 2024-04-30 |
| Mobile: from the outer labels to the chart’s sides | desktop dark, desktop light | 24.8px, 1.9px | 26px, 3.4px | 26px, 3.4px |
| Mobile: from the outer labels to the chart’s sides | mobile dark, mobile light | 3.5px, 0px | 12.7px, -1px | 2.7px, 0.6px |
| Mobile: furthest bar top or height from shadcn’s | all | - | - | 0.00px |
| Mobile: furthest grid line from shadcn’s | all | - | - | 0.00px |
| Mobile: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.16px |
| Mobile: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 1.06px |
| Mobile: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Mobile: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Mobile: grid lines, from the chart’s top | all | 0, 55, 110, 165, 220 | 0, 55, 110, 165, 220 | 0, 55, 110, 165, 220 |
| Mobile: labels | desktop dark, desktop light | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 |
| Mobile: labels | mobile dark, mobile light | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 |
| Mobile: labels’ middle, below the plot | all | 18.5px | 12.8px | 18.8px |
| Mobile: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| Mobile: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| Mobile: tallest mark | all | 70% of the plot | 70% of the plot | 70% of the plot |
| Negative: bar heights | desktop dark, desktop light | 88.4, 97.4, 98.3, 82.2, 99.3, 101.6 | 98.7, 108.8, 109.9, 91.8, 110.9, 113.6 | 88.3, 97.3, 98.2, 82.1, 99.2, 101.6 |
| Negative: bar heights | mobile dark, mobile light | 36.3, 40, 40.4, 33.7, 40.8, 41.7 | 33.7, 37.2, 37.5, 31.4, 37.9, 38.8 | 36.3, 40, 40.4, 33.7, 40.8, 41.7 |
| Negative: chart | desktop dark, desktop light | 524 × 295px | 524 × 294.8px | 524 × 294.8px |
| Negative: chart | mobile dark, mobile light | 226 × 127px | 226 × 127.1px | 226 × 127.1px |
| Negative: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.13px |
| Negative: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.07px |
| Negative: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.25px |
| Negative: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.06px |
| Negative: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Negative: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Negative: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 34.3px |
| Negative: grid lines, from the chart’s top | desktop dark, desktop light | 5, 76.3, 147.5, 218.8, 290 | 20, 83.7, 147.4, 211.1, 274.8 | 5, 76.2, 147.4, 218.6, 289.8 |
| Negative: grid lines, from the chart’s top | mobile dark, mobile light | 5, 63.5, 92.8, 122 | 20.1, 41.8, 63.6, 85.3, 107.1 | 5.1, 34.3, 63.6, 92.8, 122.1 |
| Negative: labels on the bars | all | January, February, March, April, May, June | 186, 205, -207, 173, -209, 214 | 186, 205, -207, 173, -209, 214 |
| Negative: tallest mark | all | 36% of the plot | 45% of the plot | 36% of the plot |
| Negative: value axis | all | none | -240, -120, 0, 120, 240 | -300, -150, 0, 150, 300 |
| Negative: zero line, from the chart’s top | desktop dark, desktop light | 147.5px | 147.4px | 147.4px |
| Negative: zero line, from the chart’s top | mobile dark, mobile light | 63.5px | 63.6px | 63.6px |
| RTL: chart | desktop dark, desktop light | 558 × 314px | 558 × 285.9px | 558 × 285.9px |
| RTL: chart | mobile dark, mobile light | 260 × 200px | 260 × 172px | 260 × 172px |
| RTL: from the outer labels to the chart’s sides | desktop dark, desktop light | 41.7px, 45.2px | 42.3px, 45.3px | 42.3px, 45.3px |
| RTL: from the outer labels to the chart’s sides | mobile dark, mobile light | 16.8px, 20.3px | 17.3px, 20.3px | 17.3px, 20.3px |
| RTL: furthest bar top or height from shadcn’s | desktop dark, desktop light | - | - | 0.10px |
| RTL: furthest bar top or height from shadcn’s | mobile dark, mobile light | - | - | 0.01px |
| RTL: furthest grid line from shadcn’s | desktop dark, desktop light | - | - | 0.11px |
| RTL: furthest grid line from shadcn’s | mobile dark, mobile light | - | - | 0.00px |
| RTL: furthest label from shadcn’s, sideways | desktop dark, desktop light | - | - | 0.56px |
| RTL: furthest label from shadcn’s, sideways | mobile dark, mobile light | - | - | 0.50px |
| RTL: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| RTL: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| RTL: grid lines shadcn leaves out | mobile dark, mobile light | - | - | 38px |
| RTL: grid lines, from the chart’s top | desktop dark, desktop light | 5, 66.5, 128, 189.5, 251 | 5, 67.2, 129.4, 191.7, 253.9 | 5, 66.5, 127.9, 189.4, 250.9 |
| RTL: grid lines, from the chart’s top | mobile dark, mobile light | 5, 71, 104, 137 | 5, 38.8, 72.5, 106.3, 140 | 5, 38, 71, 104, 137 |
| RTL: labels | all | ينا, فبر, مار, أبر, ماي, يون | ينا, فبر, مار, أبر, ماي, يون | ينا, فبر, مار, أبر, ماي, يون |
| RTL: labels’ middle, below the plot | all | 21px | 14.8px | 20.8px |
| RTL: labels’ size and color | desktop dark, mobile dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| RTL: labels’ size and color | desktop light, mobile light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| RTL: tallest mark | all | 95% of the plot | 95% of the plot | 95% of the plot |

## Mouse, touch and keyboard

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Add legend: a tap on February | mobile dark, mobile light | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 |
| Add legend: the mouse on February | desktop dark, desktop light | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 |
| Add tooltip: a tap on February | mobile dark, mobile light | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 |
| Add tooltip: the mouse on February | desktop dark, desktop light | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 | February: Desktop: 305: Mobile: 200 |
| Mobile: a tap on April 15 | mobile dark, mobile light | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 |
| Mobile: Tab from its button, then Arrow Right | all | Apr 2, 2024: Page Views: 180 | Apr 2, 2024: Page Views: 180 | Apr 2, 2024: Page Views: 180 |
| Mobile: the mouse on April 15 | desktop dark, desktop light | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 |
| Negative: a tap on March | mobile dark, mobile light | Visitors: -207 | Profit: -207 | Profit: -207 |
| Negative: focus, then Arrow Right | all | Visitors: 205 | Profit: 205 | Profit: 205 |
| Negative: the mouse on March | desktop dark, desktop light | Visitors: -207 | Profit: -207 | Profit: -207 |
| RTL: a tap on February | mobile dark, mobile light | فبراير: سطح المكتب: 305: الجوال: 200 | فبراير: سطح المكتب: 305: الجوال: 200 | فبراير: سطح المكتب: 305: الجوال: 200 |
| RTL: the mouse on February | desktop dark, desktop light | فبراير: سطح المكتب: 305: الجوال: 200 | فبراير: سطح المكتب: 305: الجوال: 200 | فبراير: سطح المكتب: 305: الجوال: 200 |

## RemixCN's own gallery, unchanged here

Each distance with the number of charts that keep it. shadcn’s keep 18.5px or 20.5px.

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| /charts/area/: labels’ middle, below the plot | all | - | - | 12.8px in 10 |
| /charts/bar/: labels’ middle, below the plot | all | - | - | 12.8px in 1, 14.8px in 5 |
| /charts/bar/: Negative’s tallest bar | all | - | - | 45% of the plot |
| /charts/line/: labels’ middle, below the plot | all | - | - | 12.8px in 8 |
| /charts/tooltip/: labels’ middle, below the plot | all | - | - | 14.8px in 9 |
