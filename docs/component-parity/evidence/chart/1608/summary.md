# The lead Chart example's scale beside shadcn's Nova, before and after #1608

Captured 2026-12-24T18:08:46.380Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/chart, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 6a0b9dcca. After: 94a4387a3. `desktop` is 1280×800 with a mouse, `mobile` 390×844 with touch. `-` marks what a side has no counterpart of.

## The lead

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Desktop: bar color | all | rgb(43, 127, 255) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Desktop: bar width, and from one bar to the next | desktop dark, desktop light | 15px, 18.9px | 15.1px, 18.9px | 15.1px, 18.9px |
| Desktop: bar width, and from one bar to the next | mobile dark, mobile light | 8px, 10px | 8px, 10px | 8px, 10px |
| Desktop: chart | desktop dark, desktop light | 590 × 250px | 590 × 250px | 590 × 250px |
| Desktop: chart | mobile dark, mobile light | 324 × 250px | 324 × 250px | 324 × 250px |
| Desktop: dates | desktop dark, desktop light | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 |
| Desktop: dates | mobile dark, mobile light | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 |
| Desktop: furthest bar height from shadcn's, after | all | - | - | 0.00px |
| Desktop: furthest bar top from shadcn's, after | all | - | - | 0.00px |
| Desktop: furthest grid line from shadcn's, after | all | - | - | 0.00px |
| Desktop: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Desktop: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Desktop: grid lines, from the chart's top | all | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 |
| Desktop: rows and total for screen readers | all | - | 30 days, 7324 in all | 30 days, 7324 in all |
| Desktop: space between grid lines | all | 55px | 53.8px | 55px |
| Desktop: tallest bar | all | 166.5px | 203.4px | 166.5px |
| Desktop: tallest bar's share | all | 76% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 76% of the plot, 5 grid lines |
| Desktop: the dates' middle, below the bars | all | 18.5px | 12.8px | 12.8px |
| Desktop: top of the scale, from all 30 bars | all | 600 | 480 | 600 |
| Desktop: total on its button | all | 7,324 | 7,324 | 7,324 |
| Mobile: bar color | all | rgb(142, 197, 255) | rgb(212, 212, 212) | rgb(212, 212, 212) |
| Mobile: bar width, and from one bar to the next | desktop dark, desktop light | 15px, 18.9px | 15.1px, 18.9px | 15.1px, 18.9px |
| Mobile: bar width, and from one bar to the next | mobile dark, mobile light | 8px, 10px | 8px, 10px | 8px, 10px |
| Mobile: chart | desktop dark, desktop light | 590 × 250px | 590 × 250px | 590 × 250px |
| Mobile: chart | mobile dark, mobile light | 324 × 250px | 324 × 250px | 324 × 250px |
| Mobile: dates | desktop dark, desktop light | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 | Apr 2, Apr 6, Apr 10, Apr 14, Apr 18, Apr 22, Apr 26, Apr 30 |
| Mobile: dates | mobile dark, mobile light | Apr 1, Apr 8, Apr 15, Apr 22, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 | Apr 2, Apr 9, Apr 16, Apr 23, Apr 30 |
| Mobile: furthest bar height from shadcn's, after | all | - | - | 0.00px |
| Mobile: furthest bar top from shadcn's, after | all | - | - | 0.00px |
| Mobile: furthest grid line from shadcn's, after | all | - | - | 0.00px |
| Mobile: grid line | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% |
| Mobile: grid line | desktop light, mobile light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% |
| Mobile: grid lines, from the chart's top | all | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 |
| Mobile: rows and total for screen readers | all | - | 30 days, 7250 in all | 30 days, 7250 in all |
| Mobile: space between grid lines | all | 55px | 53.8px | 55px |
| Mobile: tallest bar | all | 154px | 188.1px | 154px |
| Mobile: tallest bar's share | all | 70% of the plot, 5 grid lines | 87% of the plot, 5 grid lines | 70% of the plot, 5 grid lines |
| Mobile: the dates' middle, below the bars | all | 18.5px | 12.8px | 12.8px |
| Mobile: top of the scale, from all 30 bars | all | 600 | 480 | 600 |
| Mobile: total on its button | all | 7,250 | 7,250 | 7,250 |

## Mouse, touch and keyboard

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Desktop: a tap on April 15 | mobile dark, mobile light | Apr 15, 2024: Page Views: 120 | Apr 15, 2024: Page Views: 120 | Apr 15, 2024: Page Views: 120 |
| Desktop: the mouse on April 15 | desktop dark, desktop light | Apr 15, 2024: Page Views: 120 | Apr 15, 2024: Page Views: 120 | Apr 15, 2024: Page Views: 120 |
| Mobile: a tap on April 15 | mobile dark, mobile light | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 |
| Mobile: Tab from its button, then Arrow Right | all | Apr 2, 2024: Page Views: 180 | Apr 2, 2024: Page Views: 180 | Apr 2, 2024: Page Views: 180 |
| Mobile: the mouse on April 15 | desktop dark, desktop light | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 | Apr 15, 2024: Page Views: 170 |

## The other charts

The tallest mark of each chart, as a share of its plot. The page rows compare with the same chart on shadcn’s page or in its gallery.

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Add a grid | desktop light, mobile light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Add an axis | desktop light, mobile light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Add legend | desktop light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Add legend | mobile light | 95% of the plot, 4 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Add tooltip | desktop light, mobile light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Gallery: Area, interactive | desktop light | 78% of the plot, 5 grid lines | 78% of the plot, 5 grid lines | 78% of the plot, 5 grid lines |
| Gallery: Bar, interactive | desktop light | 83% of the plot, 5 grid lines | 83% of the plot, 5 grid lines | 83% of the plot, 5 grid lines |
| Gallery: Line, interactive | desktop light | 73% of the plot, 5 grid lines | 73% of the plot, 5 grid lines | 73% of the plot, 5 grid lines |
| Page: Area | desktop light | 97% of the plot, 5 grid lines | 97% of the plot, 5 grid lines | 97% of the plot, 5 grid lines |
| Page: Bar | desktop light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| Page: Bar, negative | desktop light | 36% of the plot, 5 grid lines | 45% of the plot, 5 grid lines | 45% of the plot, 5 grid lines |
| Page: Bar, stacked | desktop light | 51% of the plot, 5 grid lines | 51% of the plot, 5 grid lines | 51% of the plot, 5 grid lines |
| Page: Line | desktop light | 72% of the plot, 5 grid lines | 73% of the plot, 5 grid lines | 73% of the plot, 5 grid lines |
| RTL | desktop light | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
| RTL | mobile light | 95% of the plot, 4 grid lines | 95% of the plot, 5 grid lines | 95% of the plot, 5 grid lines |
