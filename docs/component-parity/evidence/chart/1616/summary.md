# The gallery's charts beside shadcn's, before and after #1616

Captured 2026-12-24T19:45:20.292Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/charts, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2, each chart's own page at the width that makes its chart as wide as RemixCN's. Before: 763b4d0f3. After: 26326d19b. `desktop` is 1280×800 with a mouse, `mobile` 390×844 with touch. Both themes read alike unless a row names one. "Off" is the furthest the after build is from shadcn's.

## From the plot to the middle of the labels

| Chart | Size | shadcn | Before | After | Off |
| --- | --- | --- | --- | --- | --- |
| chart-area-axes | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-axes | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-default | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-default | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-gradient | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-gradient | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-icons | desktop | 18.5px | 12.8px | 18.8px | 0.26px |
| chart-area-icons | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-interactive | desktop | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-interactive | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-legend | desktop | 18.5px | 12.8px | 18.8px | 0.26px |
| chart-area-legend | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-linear | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-linear | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-stacked | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-stacked | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-stacked-expand | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-stacked-expand | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-area-step | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-area-step | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-bar-active | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-bar-active | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-bar-default | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-bar-default | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-bar-interactive | desktop | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-bar-interactive | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-bar-label | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-bar-label | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-bar-multiple | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-bar-multiple | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-bar-stacked | desktop | 20.5px | 14.8px | 20.8px | 0.26px |
| chart-bar-stacked | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-line-default | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-default | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-dots | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-dots | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-dots-custom | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-dots-custom | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-interactive | desktop | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-interactive | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-label | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-label | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-linear | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-linear | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-multiple | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-multiple | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-line-step | desktop | 18.5px | 12.8px | 18.8px | 0.27px |
| chart-line-step | mobile | 18.5px | 12.8px | 18.8px | 0.28px |
| chart-tooltip-advanced | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-advanced | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-default | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-default | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-formatter | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-formatter | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-icons | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-icons | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-indicator-line | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-indicator-line | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-indicator-none | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-indicator-none | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-label-custom | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-label-custom | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-label-formatter | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-label-formatter | mobile | 20.5px | 14.8px | 20.8px | 0.28px |
| chart-tooltip-label-none | desktop | 20.5px | 14.8px | 20.8px | 0.27px |
| chart-tooltip-label-none | mobile | 20.5px | 14.8px | 20.8px | 0.28px |

## The labels, and how far they are sideways

| Chart | Size | shadcn | Before | After | Off |
| --- | --- | --- | --- | --- | --- |
| chart-area-axes | desktop | Jan, Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun | - |
| chart-area-axes | mobile | Jan, Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun | Feb, Mar, Apr, May, Jun | - |
| chart-area-default | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-default | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-gradient | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-gradient | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-icons | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.42px |
| chart-area-icons | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-interactive | desktop | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 3, Apr 6, Apr 9, Apr 13, Apr 17, Apr 21, Apr 25, Apr 29, May 3, May 6, May 10, May 14, May 18, May 22, May 26, May 30, Jun 3, Jun 6, Jun 10, Jun 14, Jun 18, Jun 22, Jun 26, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | 0.16px |
| chart-area-interactive | mobile | Apr 8, Apr 28, May 18, Jun 6, Jun 30 | Apr 4, Apr 15, Apr 27, May 9, May 22, Jun 3, Jun 15, Jun 30 | Apr 7, Apr 26, May 17, Jun 6, Jun 30 | - |
| chart-area-legend | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.42px |
| chart-area-legend | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-linear | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-linear | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-stacked | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-stacked | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-stacked-expand | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-stacked-expand | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-area-step | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-area-step | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-bar-active | desktop | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | 0.43px |
| chart-bar-active | mobile | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | 0.16px |
| chart-bar-default | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.39px |
| chart-bar-default | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-bar-interactive | desktop | Apr 2, Apr 8, Apr 14, Apr 20, Apr 26, May 2, May 8, May 14, May 20, May 26, Jun 1, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | Apr 3, Apr 6, Apr 9, Apr 13, Apr 17, Apr 21, Apr 25, Apr 29, May 3, May 6, May 10, May 14, May 18, May 22, May 26, May 30, Jun 3, Jun 6, Jun 10, Jun 14, Jun 18, Jun 22, Jun 26, Jun 30 | Apr 1, Apr 7, Apr 13, Apr 19, Apr 25, May 1, May 7, May 13, May 19, May 25, May 31, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30 | - |
| chart-bar-interactive | mobile | Apr 4, Apr 25, May 17, Jun 7, Jun 30 | Apr 1, Apr 13, Apr 26, May 8, May 21, Jun 3, Jun 16, Jun 30 | Apr 5, Apr 25, May 17, Jun 7, Jun 30 | - |
| chart-bar-label | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.39px |
| chart-bar-label | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-bar-multiple | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.39px |
| chart-bar-multiple | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-bar-stacked | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.41px |
| chart-bar-stacked | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-default | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-default | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-dots | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-dots | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-dots-custom | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-dots-custom | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-interactive | desktop | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | Apr 3, Apr 6, Apr 9, Apr 13, Apr 17, Apr 21, Apr 25, Apr 29, May 3, May 6, May 10, May 14, May 18, May 22, May 26, May 30, Jun 3, Jun 6, Jun 10, Jun 14, Jun 18, Jun 22, Jun 26, Jun 30 | Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30 | 0.17px |
| chart-line-interactive | mobile | Apr 7, Apr 27, May 18, Jun 7, Jun 30 | Apr 1, Apr 13, Apr 26, May 8, May 21, Jun 3, Jun 16, Jun 30 | Apr 4, Apr 24, May 16, Jun 6, Jun 30 | - |
| chart-line-label | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-label | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-linear | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-linear | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-multiple | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-multiple | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-line-step | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.40px |
| chart-line-step | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | 0.50px |
| chart-tooltip-advanced | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.41px |
| chart-tooltip-advanced | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-default | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-default | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-formatter | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-formatter | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-icons | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-icons | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-indicator-line | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-indicator-line | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-indicator-none | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.41px |
| chart-tooltip-indicator-none | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-label-custom | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-label-custom | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-label-formatter | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.39px |
| chart-tooltip-label-formatter | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |
| chart-tooltip-label-none | desktop | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.41px |
| chart-tooltip-label-none | mobile | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | Mon, Tue, Wed, Thu, Fri, Sat | 0.33px |

## Grid lines, from the chart’s top in pixels

"Extra" lines are those shadcn leaves out.

| Chart | Size | shadcn | Before | After | Off |
| --- | --- | --- | --- | --- | --- |
| chart-area-axes | desktop | 0, 80.5, 161 | 5, 82.9, 160.9 | 0, 80.4, 160.9 | 0.11px |
| chart-area-axes | mobile | 0, 71.5, 143 | 5.1, 74.1, 143.1 | 0.1, 71.6, 143.1 | 0.13px |
| chart-area-default | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-area-default | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-area-gradient | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-area-gradient | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-area-icons | desktop | 0, 66.5, 99.8, 133 | 5, 37, 68.9, 100.9, 132.9 | 0, 33.2, 66.4, 99.7, 132.9 | 0.11px, extra at 33.2 |
| chart-area-icons | mobile | 0, 57.5, 115 | 5.1, 32.6, 60.1, 87.6, 115.1 | 0.1, 28.9, 57.6, 86.4, 115.1 | 0.13px, extra at 28.9, 86.4 |
| chart-area-interactive | desktop | 5, 50.5, 96, 141.5, 187 | 5, 51.8, 98.5, 145.3, 192 | 5, 50.5, 96, 141.5, 187 | 0.00px |
| chart-area-interactive | mobile | 5, 50.5, 96, 141.5, 187 | 5, 51.8, 98.5, 145.3, 192 | 5, 50.5, 96, 141.5, 187 | 0.00px |
| chart-area-legend | desktop | 0, 66.5, 99.8, 133 | 5, 37, 68.9, 100.9, 132.9 | 0, 33.2, 66.4, 99.7, 132.9 | 0.11px, extra at 33.2 |
| chart-area-legend | mobile | 0, 57.5, 115 | 5.1, 32.6, 60.1, 87.6, 115.1 | 0.1, 28.9, 57.6, 86.4, 115.1 | 0.13px, extra at 28.9, 86.4 |
| chart-area-linear | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-area-linear | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-area-stacked | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-area-stacked | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-area-stacked-expand | desktop | 12, 49.3, 86.5, 123.8, 161 | 12, 49.2, 86.4, 123.7, 160.9 | 12, 49.2, 86.4, 123.7, 160.9 | 0.11px |
| chart-area-stacked-expand | mobile | 12, 44.8, 77.5, 110.3, 143 | 12.1, 44.9, 77.6, 110.4, 143.1 | 12.1, 44.9, 77.6, 110.4, 143.1 | 0.13px |
| chart-area-step | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.11px, extra at 40.2 |
| chart-area-step | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-bar-active | desktop | 5, 42.8, 80.5, 118.3, 156 | 5, 43.5, 81.9, 120.4, 158.9 | 5, 42.7, 80.4, 118.2, 155.9 | 0.11px |
| chart-bar-active | mobile | 5, 71.5, 104.8, 138 | 5.1, 39.1, 73.1, 107.1, 141.1 | 5.1, 38.4, 71.6, 104.9, 138.1 | 0.13px, extra at 38.4 |
| chart-bar-default | desktop | 5, 42.8, 80.5, 118.3, 156 | 5, 43.5, 81.9, 120.4, 158.9 | 5, 42.7, 80.4, 118.2, 155.9 | 0.11px |
| chart-bar-default | mobile | 5, 71.5, 104.8, 138 | 5.1, 39.1, 73.1, 107.1, 141.1 | 5.1, 38.4, 71.6, 104.9, 138.1 | 0.13px, extra at 38.4 |
| chart-bar-horizontal | desktop | none | none | none | - |
| chart-bar-horizontal | mobile | none | none | none | - |
| chart-bar-interactive | desktop | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 | 0.00px |
| chart-bar-interactive | mobile | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 | 0.00px |
| chart-bar-label | desktop | 20, 55.3, 90.5, 125.8, 161 | 20, 54.7, 89.4, 124.2, 158.9 | 20, 55.2, 90.4, 125.7, 160.9 | 0.12px |
| chart-bar-label | mobile | 20, 50.8, 81.5, 112.3, 143 | 20.1, 50.4, 80.6, 110.9, 141.1 | 20.1, 50.9, 81.6, 112.4, 143.1 | 0.13px |
| chart-bar-label-custom | desktop | none | none | none | - |
| chart-bar-label-custom | mobile | none | none | none | - |
| chart-bar-mixed | desktop | none | none | none | - |
| chart-bar-mixed | mobile | none | none | none | - |
| chart-bar-multiple | desktop | 5, 42.8, 80.5, 118.3, 156 | 5, 43.5, 81.9, 120.4, 158.9 | 5, 42.7, 80.4, 118.2, 155.9 | 0.10px |
| chart-bar-multiple | mobile | 5, 71.5, 104.8, 138 | 5.1, 39.1, 73.1, 107.1, 141.1 | 5.1, 38.4, 71.6, 104.9, 138.1 | 0.13px, extra at 38.4 |
| chart-bar-negative | desktop | 5, 50.3, 95.5, 140.8, 186 | 5, 50.2, 95.4, 140.7, 185.9 | 5, 50.2, 95.4, 140.7, 185.9 | 0.12px |
| chart-bar-negative | mobile | 5, 45.8, 86.5, 127.3, 168 | 5.1, 45.9, 86.6, 127.4, 168.1 | 5.1, 45.9, 86.6, 127.4, 168.1 | 0.13px |
| chart-bar-stacked | desktop | 5, 66.5, 97.3, 128 | 5, 36.5, 67.9, 99.4, 130.9 | 5, 35.7, 66.4, 97.2, 127.9 | 0.11px, extra at 35.7 |
| chart-bar-stacked | mobile | 5, 57.5, 110 | 5.1, 32.1, 59.1, 86.1, 113.1 | 5.1, 31.4, 57.6, 83.9, 110.1 | 0.13px, extra at 31.4, 83.9 |
| chart-line-default | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-line-default | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-line-dots | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-line-dots | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-line-dots-colors | desktop | 24, 65.8, 107.5, 149.3, 191 | 24, 64.5, 104.9, 145.4, 185.9 | 24, 65.7, 107.4, 149.1, 190.9 | 0.14px |
| chart-line-dots-colors | mobile | 24, 61.3, 98.5, 135.8, 173 | 24.1, 60.1, 96.1, 132.1, 168.1 | 24.1, 61.4, 98.6, 135.9, 173.1 | 0.13px |
| chart-line-dots-custom | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.11px, extra at 40.2 |
| chart-line-dots-custom | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-line-interactive | desktop | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 | 0.00px |
| chart-line-interactive | mobile | 0, 55, 110, 165, 220 | 5, 58.8, 112.5, 166.3, 220 | 0, 55, 110, 165, 220 | 0.00px |
| chart-line-label | desktop | 20, 55.3, 90.5, 125.8, 161 | 20, 55.2, 90.4, 125.7, 160.9 | 20, 55.2, 90.4, 125.7, 160.9 | 0.12px |
| chart-line-label | mobile | 20, 50.8, 81.5, 112.3, 143 | 20.1, 50.9, 81.6, 112.4, 143.1 | 20.1, 50.9, 81.6, 112.4, 143.1 | 0.13px |
| chart-line-label-custom | desktop | 24, 65.8, 107.5, 149.3, 191 | 24, 64.5, 104.9, 145.4, 185.9 | 24, 65.7, 107.4, 149.2, 190.9 | 0.13px |
| chart-line-label-custom | mobile | 24, 61.3, 98.5, 135.8, 173 | 24.1, 60.1, 96.1, 132.1, 168.1 | 24.1, 61.4, 98.6, 135.9, 173.1 | 0.13px |
| chart-line-linear | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-line-linear | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-line-multiple | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.12px, extra at 40.2 |
| chart-line-multiple | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-line-step | desktop | 0, 80.5, 120.8, 161 | 5, 44, 82.9, 121.9, 160.9 | 0, 40.2, 80.4, 120.7, 160.9 | 0.11px, extra at 40.2 |
| chart-line-step | mobile | 0, 71.5, 107.3, 143 | 5.1, 39.6, 74.1, 108.6, 143.1 | 0.1, 35.9, 71.6, 107.4, 143.1 | 0.13px, extra at 35.9 |
| chart-tooltip-advanced | desktop | none | none | none | - |
| chart-tooltip-advanced | mobile | none | none | none | - |
| chart-tooltip-default | desktop | none | none | none | - |
| chart-tooltip-default | mobile | none | none | none | - |
| chart-tooltip-formatter | desktop | none | none | none | - |
| chart-tooltip-formatter | mobile | none | none | none | - |
| chart-tooltip-icons | desktop | none | none | none | - |
| chart-tooltip-icons | mobile | none | none | none | - |
| chart-tooltip-indicator-line | desktop | none | none | none | - |
| chart-tooltip-indicator-line | mobile | none | none | none | - |
| chart-tooltip-indicator-none | desktop | none | none | none | - |
| chart-tooltip-indicator-none | mobile | none | none | none | - |
| chart-tooltip-label-custom | desktop | none | none | none | - |
| chart-tooltip-label-custom | mobile | none | none | none | - |
| chart-tooltip-label-formatter | desktop | none | none | none | - |
| chart-tooltip-label-formatter | mobile | none | none | none | - |
| chart-tooltip-label-none | desktop | none | none | none | - |
| chart-tooltip-label-none | mobile | none | none | none | - |

## The tallest bar, as a share of the plot, and how far any bar’s top or height is off

| Chart | Size | shadcn | Before | After | Off |
| --- | --- | --- | --- | --- | --- |
| chart-bar-active | desktop | 98% | 86% | 98% | 0.11px |
| chart-bar-active | mobile | 98% | 86% | 98% | 0.13px |
| chart-bar-default | desktop | 95% | 95% | 95% | 0.11px |
| chart-bar-default | mobile | 95% | 95% | 95% | 0.13px |
| chart-bar-horizontal | desktop | - | - | - | 4.85px |
| chart-bar-horizontal | mobile | - | - | - | 12.65px |
| chart-bar-interactive | desktop | 83% | 83% | 83% | 0.00px |
| chart-bar-interactive | mobile | 83% | 83% | 83% | 0.00px |
| chart-bar-label | desktop | 95% | 95% | 95% | 0.10px |
| chart-bar-label | mobile | 95% | 95% | 95% | 0.13px |
| chart-bar-label-custom | desktop | - | - | - | 0.45px |
| chart-bar-label-custom | mobile | - | - | - | 0.13px |
| chart-bar-mixed | desktop | - | - | - | 0.54px |
| chart-bar-mixed | mobile | - | - | - | 0.68px |
| chart-bar-multiple | desktop | 95% | 95% | 95% | 0.10px |
| chart-bar-multiple | mobile | 95% | 95% | 95% | 0.13px |
| chart-bar-negative | desktop | 36% | 45% | 36% | 0.06px |
| chart-bar-negative | mobile | 36% | 45% | 36% | 0.13px |
| chart-bar-stacked | desktop | 51% | 51% | 51% | 0.09px |
| chart-bar-stacked | mobile | 51% | 51% | 51% | 0.13px |
| chart-tooltip-advanced | desktop | - | - | - | 0.09px |
| chart-tooltip-advanced | mobile | - | - | - | 0.13px |
| chart-tooltip-default | desktop | - | - | - | 0.10px |
| chart-tooltip-default | mobile | - | - | - | 0.13px |
| chart-tooltip-formatter | desktop | - | - | - | 0.10px |
| chart-tooltip-formatter | mobile | - | - | - | 0.13px |
| chart-tooltip-icons | desktop | - | - | - | 0.10px |
| chart-tooltip-icons | mobile | - | - | - | 0.13px |
| chart-tooltip-indicator-line | desktop | - | - | - | 0.10px |
| chart-tooltip-indicator-line | mobile | - | - | - | 0.13px |
| chart-tooltip-indicator-none | desktop | - | - | - | 0.09px |
| chart-tooltip-indicator-none | mobile | - | - | - | 0.13px |
| chart-tooltip-label-custom | desktop | - | - | - | 0.10px |
| chart-tooltip-label-custom | mobile | - | - | - | 0.13px |
| chart-tooltip-label-formatter | desktop | - | - | - | 0.10px |
| chart-tooltip-label-formatter | mobile | - | - | - | 0.13px |
| chart-tooltip-label-none | desktop | - | - | - | 0.09px |
| chart-tooltip-label-none | mobile | - | - | - | 0.13px |

## Value axis

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-area-axes | desktop | 0, 300, 600 | 0, 300, 600 | 0, 300, 600 |
| chart-area-axes | mobile | 0, 300, 600 | 0, 300, 600 | 0, 300, 600 |
| chart-bar-horizontal | desktop | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| chart-bar-horizontal | mobile | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun | Jan, Feb, Mar, Apr, May, Jun |
| chart-bar-mixed | desktop | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other |
| chart-bar-mixed | mobile | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other |

## Labels on the bars and points

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-bar-label | desktop | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 |
| chart-bar-label | mobile | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 |
| chart-bar-label-custom | desktop | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 |
| chart-bar-label-custom | mobile | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 | January, February, March, April, May, June, 186, 305, 237, 73, 209, 214 |
| chart-bar-negative | desktop | January, February, March, April, May, June | January, March, April, May, June | January, March, April, May, June |
| chart-bar-negative | mobile | January, February, March, April, May, June | January, March, April, May, June | January, March, April, May, June |
| chart-line-label | desktop | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 |
| chart-line-label | mobile | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 | 186, 305, 237, 73, 209, 214 |
| chart-line-label-custom | desktop | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other |
| chart-line-label-custom | mobile | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other | Chrome, Safari, Firefox, Edge, Other |

## Size of the chart

RemixCN counts the legend apart from the chart.

| Chart | Size | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chart-area-axes | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-axes | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-default | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-default | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-gradient | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-gradient | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-icons | desktop | 339 × 191px | 339.3 × 162.9px | 339.3 × 162.9px |
| chart-area-icons | mobile | 308 × 173px | 308 × 145.3px | 308 × 145.3px |
| chart-area-interactive | desktop | 1150 × 250px | 1150 × 222px | 1150 × 222px |
| chart-area-interactive | mobile | 324 × 250px | 324 × 222px | 324 × 222px |
| chart-area-legend | desktop | 339 × 191px | 339.3 × 162.9px | 339.3 × 162.9px |
| chart-area-legend | mobile | 308 × 173px | 308 × 145.3px | 308 × 145.3px |
| chart-area-linear | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-linear | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-stacked | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-stacked | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-stacked-expand | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-stacked-expand | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-area-step | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-area-step | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-active | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-active | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-default | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-default | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-horizontal | desktop | 339 × 191px | 339.3 × 192px | 339.3 × 192px |
| chart-bar-horizontal | mobile | 308 × 173px | 308 × 192px | 308 × 192px |
| chart-bar-interactive | desktop | 1150 × 250px | 1150 × 250px | 1150 × 250px |
| chart-bar-interactive | mobile | 324 × 250px | 324 × 250px | 324 × 250px |
| chart-bar-label | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-label | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-label-custom | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-label-custom | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-mixed | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-mixed | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-multiple | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-multiple | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-negative | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-bar-negative | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-bar-stacked | desktop | 339 × 191px | 339.3 × 162.9px | 339.3 × 162.9px |
| chart-bar-stacked | mobile | 308 × 173px | 308 × 145.3px | 308 × 145.3px |
| chart-line-default | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-default | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-dots | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-dots | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-dots-colors | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-dots-colors | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-dots-custom | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-dots-custom | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-interactive | desktop | 1150 × 250px | 1150 × 250px | 1150 × 250px |
| chart-line-interactive | mobile | 324 × 250px | 324 × 250px | 324 × 250px |
| chart-line-label | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-label | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-label-custom | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-label-custom | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-linear | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-linear | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-multiple | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-multiple | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-line-step | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-line-step | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-advanced | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-advanced | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-default | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-default | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-formatter | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-formatter | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-icons | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-icons | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-indicator-line | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-indicator-line | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-indicator-none | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-indicator-none | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-label-custom | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-label-custom | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-label-formatter | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-label-formatter | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |
| chart-tooltip-label-none | desktop | 339 × 191px | 339.3 × 190.9px | 339.3 × 190.9px |
| chart-tooltip-label-none | mobile | 308 × 173px | 308 × 173.3px | 308 × 173.3px |

## Grid line, and the labels’ size and color

| Theme | shadcn | Before | After | Readings |
| --- | --- | --- | --- | --- |
| dark | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 1px rgb(255, 255, 255) at 5% | 54 |
| light | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 1px rgb(229, 229, 229) at 50% | 54 |
| dark | none | none | none | 24 |
| light | none | none | none | 24 |
| dark | 12px rgb(102, 102, 102) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) | 66 |
| light | 12px rgb(102, 102, 102) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) | 66 |
| dark | none | none | none | 12 |
| light | none | none | none | 12 |

## Room around the labels with text at 200%, after

Pixels to the plot above, to the legend or the chart’s end below, and between the two closest labels.

| Chart | desktop | mobile |
| --- | --- | --- |
| chart-area-interactive | 9.8, 37.2, 33.7 | 9.8, 37.2, 40.5 |
| chart-area-default | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-linear | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-step | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-legend | 9.8, 32.2, 4.6 | 9.8, 32.2, 42.2 |
| chart-area-stacked | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-stacked-expand | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-icons | 9.8, 32.2, 4.6 | 9.8, 32.2, 42.2 |
| chart-area-gradient | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-area-axes | 9.8, 8.2, 35.0 | 9.8, 8.2, 24.6 |
| chart-bar-interactive | 9.8, 8.2, 37.6 | 9.8, 8.2, 39.2 |
| chart-bar-default | 11.8, 11.2, 42.0 | 11.8, 11.2, 33.3 |
| chart-bar-multiple | 11.8, 11.2, 42.0 | 11.8, 11.2, 33.3 |
| chart-bar-stacked | 11.8, 35.2, 42.0 | 11.8, 35.2, 33.3 |
| chart-bar-label | 11.8, 6.2, 3.0 | 11.8, 6.2, 36.6 |
| chart-bar-active | 11.8, 11.2, 18.2 | 11.8, 11.2, 7.8 |
| chart-line-interactive | 9.8, 8.2, 35.8 | 9.8, 8.2, 39.4 |
| chart-line-default | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-linear | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-step | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-multiple | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-dots | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-dots-custom | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-line-label | 9.8, 8.2, 4.6 | 9.8, 8.2, 42.2 |
| chart-tooltip-default | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-indicator-line | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-indicator-none | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-label-custom | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-label-formatter | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-label-none | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-formatter | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-icons | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |
| chart-tooltip-advanced | 11.8, 11.2, 8.7 | 11.8, 11.2, 31.8 |

## Keyboard, mouse and touch

What the tooltip reads after Arrow Right on the focused chart, then with the mouse, or a tap on mobile, at 30% of the chart’s width.

| Chart | Size | Input | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| chart-area-axes | desktop | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-axes | desktop | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-axes | mobile | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-axes | mobile | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-default | desktop | keys | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-area-default | desktop | pointer | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-area-default | mobile | keys | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-area-default | mobile | pointer | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-area-gradient | desktop | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-gradient | desktop | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-gradient | mobile | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-gradient | mobile | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-icons | desktop | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-icons | desktop | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-icons | mobile | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-icons | mobile | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-interactive | desktop | keys | Apr 2 Mobile 180 Desktop 97 | Apr 2 Mobile 180 Desktop 97 | Apr 2 Mobile 180 Desktop 97 |
| chart-area-interactive | desktop | pointer | Apr 28 Mobile 180 Desktop 122 | Apr 28 Mobile 180 Desktop 122 | Apr 28 Mobile 180 Desktop 122 |
| chart-area-interactive | mobile | keys | Apr 2 Mobile 180 Desktop 97 | Apr 2 Mobile 180 Desktop 97 | Apr 2 Mobile 180 Desktop 97 |
| chart-area-interactive | mobile | pointer | Apr 27 Mobile 420 Desktop 383 | Apr 27 Mobile 420 Desktop 383 | Apr 27 Mobile 420 Desktop 383 |
| chart-area-legend | desktop | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-legend | desktop | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-legend | mobile | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-legend | mobile | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-linear | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-linear | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-linear | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-linear | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-stacked | desktop | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-stacked | desktop | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-stacked | mobile | keys | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-stacked | mobile | pointer | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 | February Mobile 200 Desktop 305 |
| chart-area-stacked-expand | desktop | keys | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 |
| chart-area-stacked-expand | desktop | pointer | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 |
| chart-area-stacked-expand | mobile | keys | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 |
| chart-area-stacked-expand | mobile | pointer | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 | February Other 100 Mobile 200 Desktop 305 |
| chart-area-step | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-step | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-step | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-area-step | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-active | desktop | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-bar-active | desktop | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-bar-active | mobile | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-bar-active | mobile | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-bar-default | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-default | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-default | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-default | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-horizontal | desktop | keys | Desktop 186 | Desktop 305 | Desktop 305 |
| chart-bar-horizontal | desktop | pointer | Desktop 237 | Desktop 237 | Desktop 237 |
| chart-bar-horizontal | mobile | keys | Desktop 186 | Desktop 305 | Desktop 305 |
| chart-bar-horizontal | mobile | pointer | Desktop 73 | Desktop 237 | Desktop 237 |
| chart-bar-interactive | desktop | keys | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 |
| chart-bar-interactive | desktop | pointer | Apr 27, 2024 Page Views 383 | Apr 27, 2024 Page Views 383 | Apr 27, 2024 Page Views 383 |
| chart-bar-interactive | mobile | keys | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 |
| chart-bar-interactive | mobile | pointer | Apr 27, 2024 Page Views 383 | Apr 26, 2024 Page Views 75 | Apr 26, 2024 Page Views 75 |
| chart-bar-label | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-label | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-label | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-label | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-bar-label-custom | desktop | keys | January Desktop 186 | February Desktop 305 | February Desktop 305 |
| chart-bar-label-custom | desktop | pointer | March Desktop 237 | March Desktop 237 | March Desktop 237 |
| chart-bar-label-custom | mobile | keys | January Desktop 186 | February Desktop 305 | February Desktop 305 |
| chart-bar-label-custom | mobile | pointer | March Desktop 237 | March Desktop 237 | March Desktop 237 |
| chart-bar-mixed | desktop | keys | Visitors 275 | Visitors 200 | Visitors 200 |
| chart-bar-mixed | desktop | pointer | Visitors 187 | Visitors 187 | Visitors 187 |
| chart-bar-mixed | mobile | keys | Visitors 275 | Visitors 200 | Visitors 200 |
| chart-bar-mixed | mobile | pointer | Visitors 187 | Visitors 187 | Visitors 187 |
| chart-bar-multiple | desktop | keys | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-bar-multiple | desktop | pointer | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-bar-multiple | mobile | keys | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-bar-multiple | mobile | pointer | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-bar-negative | desktop | keys | Visitors 205 | Visitors 205 | Visitors 205 |
| chart-bar-negative | desktop | pointer | Visitors 205 | Visitors 205 | Visitors 205 |
| chart-bar-negative | mobile | keys | Visitors 205 | Visitors 205 | Visitors 205 |
| chart-bar-negative | mobile | pointer | Visitors 205 | Visitors 205 | Visitors 205 |
| chart-bar-stacked | desktop | keys | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 |
| chart-bar-stacked | desktop | pointer | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 |
| chart-bar-stacked | mobile | keys | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 |
| chart-bar-stacked | mobile | pointer | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 | Desktop 305 Mobile 200 |
| chart-line-default | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-default | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-default | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-default | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots-colors | desktop | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-dots-colors | desktop | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-dots-colors | mobile | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-dots-colors | mobile | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-dots-custom | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots-custom | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots-custom | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-dots-custom | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-interactive | desktop | keys | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 |
| chart-line-interactive | desktop | pointer | Apr 28, 2024 Page Views 122 | Apr 28, 2024 Page Views 122 | Apr 28, 2024 Page Views 122 |
| chart-line-interactive | mobile | keys | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 | Apr 2, 2024 Page Views 97 |
| chart-line-interactive | mobile | pointer | Apr 26, 2024 Page Views 75 | Apr 27, 2024 Page Views 383 | Apr 27, 2024 Page Views 383 |
| chart-line-label | desktop | keys | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-line-label | desktop | pointer | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-line-label | mobile | keys | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-line-label | mobile | pointer | February Desktop 305 | February Desktop 305 | February Desktop 305 |
| chart-line-label-custom | desktop | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-label-custom | desktop | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-label-custom | mobile | keys | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-label-custom | mobile | pointer | Visitors 200 | Visitors 200 | Visitors 200 |
| chart-line-linear | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-linear | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-linear | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-linear | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-multiple | desktop | keys | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-line-multiple | desktop | pointer | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-line-multiple | mobile | keys | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-line-multiple | mobile | pointer | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 | February Desktop 305 Mobile 200 |
| chart-line-step | desktop | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-step | desktop | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-step | mobile | keys | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-line-step | mobile | pointer | Desktop 305 | Desktop 305 | Desktop 305 |
| chart-tooltip-advanced | desktop | keys | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 520 kcal Swimming 120 kcal Total 640 kcal | Running 520 kcal Swimming 120 kcal Total 640 kcal |
| chart-tooltip-advanced | desktop | pointer | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 380 kcal Swimming 420 kcal Total 800 kcal |
| chart-tooltip-advanced | mobile | keys | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 520 kcal Swimming 120 kcal Total 640 kcal | Running 520 kcal Swimming 120 kcal Total 640 kcal |
| chart-tooltip-advanced | mobile | pointer | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 380 kcal Swimming 420 kcal Total 800 kcal | Running 380 kcal Swimming 420 kcal Total 800 kcal |
| chart-tooltip-default | desktop | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-default | desktop | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-default | mobile | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-default | mobile | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-formatter | desktop | keys | Running 380 kcal Swimming 420 kcal | Running 520 kcal Swimming 120 kcal | Running 520 kcal Swimming 120 kcal |
| chart-tooltip-formatter | desktop | pointer | Running 380 kcal Swimming 420 kcal | Running 380 kcal Swimming 420 kcal | Running 380 kcal Swimming 420 kcal |
| chart-tooltip-formatter | mobile | keys | Running 380 kcal Swimming 420 kcal | Running 520 kcal Swimming 120 kcal | Running 520 kcal Swimming 120 kcal |
| chart-tooltip-formatter | mobile | pointer | Running 380 kcal Swimming 420 kcal | Running 380 kcal Swimming 420 kcal | Running 380 kcal Swimming 420 kcal |
| chart-tooltip-icons | desktop | keys | Running 380 Swimming 420 | Running 520 Swimming 120 | Running 520 Swimming 120 |
| chart-tooltip-icons | desktop | pointer | Running 380 Swimming 420 | Running 380 Swimming 420 | Running 380 Swimming 420 |
| chart-tooltip-icons | mobile | keys | Running 380 Swimming 420 | Running 520 Swimming 120 | Running 520 Swimming 120 |
| chart-tooltip-icons | mobile | pointer | Running 380 Swimming 420 | Running 380 Swimming 420 | Running 380 Swimming 420 |
| chart-tooltip-indicator-line | desktop | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-indicator-line | desktop | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-indicator-line | mobile | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-indicator-line | mobile | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-indicator-none | desktop | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-indicator-none | desktop | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-indicator-none | mobile | keys | 2024-07-16 Running 380 Swimming 420 | 2024-07-17 Running 520 Swimming 120 | 2024-07-17 Running 520 Swimming 120 |
| chart-tooltip-indicator-none | mobile | pointer | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 | 2024-07-16 Running 380 Swimming 420 |
| chart-tooltip-label-custom | desktop | keys | Activities Running 380 Swimming 420 | Activities Running 520 Swimming 120 | Activities Running 520 Swimming 120 |
| chart-tooltip-label-custom | desktop | pointer | Activities Running 380 Swimming 420 | Activities Running 380 Swimming 420 | Activities Running 380 Swimming 420 |
| chart-tooltip-label-custom | mobile | keys | Activities Running 380 Swimming 420 | Activities Running 520 Swimming 120 | Activities Running 520 Swimming 120 |
| chart-tooltip-label-custom | mobile | pointer | Activities Running 380 Swimming 420 | Activities Running 380 Swimming 420 | Activities Running 380 Swimming 420 |
| chart-tooltip-label-formatter | desktop | keys | July 16, 2024 Running 380 Swimming 420 | July 17, 2024 Running 520 Swimming 120 | July 17, 2024 Running 520 Swimming 120 |
| chart-tooltip-label-formatter | desktop | pointer | July 16, 2024 Running 380 Swimming 420 | July 16, 2024 Running 380 Swimming 420 | July 16, 2024 Running 380 Swimming 420 |
| chart-tooltip-label-formatter | mobile | keys | July 16, 2024 Running 380 Swimming 420 | July 17, 2024 Running 520 Swimming 120 | July 17, 2024 Running 520 Swimming 120 |
| chart-tooltip-label-formatter | mobile | pointer | July 16, 2024 Running 380 Swimming 420 | July 16, 2024 Running 380 Swimming 420 | July 16, 2024 Running 380 Swimming 420 |
| chart-tooltip-label-none | desktop | keys | Running 380 Swimming 420 | Running 520 Swimming 120 | Running 520 Swimming 120 |
| chart-tooltip-label-none | desktop | pointer | Running 380 Swimming 420 | Running 380 Swimming 420 | Running 380 Swimming 420 |
| chart-tooltip-label-none | mobile | keys | Running 380 Swimming 420 | Running 520 Swimming 120 | Running 520 Swimming 120 |
| chart-tooltip-label-none | mobile | pointer | Running 380 Swimming 420 | Running 380 Swimming 420 | Running 380 Swimming 420 |
