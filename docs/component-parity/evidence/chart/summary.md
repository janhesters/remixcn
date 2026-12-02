# chart: capture summary

Captured 2026-12-06T00:28:39.532Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture chart`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/chart, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4461/docs/components/chart/, 24ea4311, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ChartBarInteractiveExample |  |
| Your First Chart | #your-first-chart | ChartStepBars |  |
| Add a Grid | lead preview | ChartStepGrid | The reference's preview is the first after #add-a-grid |
| Add an Axis | lead preview | ChartStepAxis | The reference's preview is the first after #add-an-axis |
| Add Tooltip | lead preview | ChartStepTooltip | The reference's preview is the first after #add-tooltip |
| Add Legend | lead preview | ChartStepLegend | The reference's preview is the first after #add-legend |
| Tooltip | #tooltip | ChartTooltipExample |  |
| RTL | #rtl | ChartRtlExample |  |
| Area | None | ChartAreaExample |  |
| Bar | None | ChartBarExample |  |
| Bar stacked | None | ChartBarStackedExample |  |
| Bar negative | None | ChartBarNegativeExample |  |
| Line | None | ChartLineExample |  |
| Area stacked | None | ChartAreaStackedExample |  |
| Pie | None | ChartPieExample |  |
| Radial | None | ChartRadialExample |  |
| Radar | None | ChartRadarExample |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Your First Chart | desktop | no | no | no | yes |
| Your First Chart | mobile | no | no | no | yes |
| Add a Grid | desktop | no | no | no | yes |
| Add a Grid | mobile | no | no | no | yes |
| Add an Axis | desktop | no | no | no | yes |
| Add an Axis | mobile | no | no | no | yes |
| Add Tooltip | desktop | no | no | no | yes |
| Add Tooltip | mobile | no | no | no | yes |
| Add Legend | desktop | no | no | no | yes |
| Add Legend | mobile | no | no | no | yes |
| Tooltip | desktop | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |
| Tooltip | mobile | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Area | desktop | n/a | n/a | n/a | n/a |
| Area | mobile | n/a | n/a | n/a | n/a |
| Bar | desktop | n/a | n/a | n/a | n/a |
| Bar | mobile | n/a | n/a | n/a | n/a |
| Bar stacked | desktop | n/a | n/a | n/a | n/a |
| Bar stacked | mobile | n/a | n/a | n/a | n/a |
| Bar negative | desktop | n/a | n/a | n/a | n/a |
| Bar negative | mobile | n/a | n/a | n/a | n/a |
| Line | desktop | n/a | n/a | n/a | n/a |
| Line | mobile | n/a | n/a | n/a | n/a |
| Area stacked | desktop | n/a | n/a | n/a | n/a |
| Area stacked | mobile | n/a | n/a | n/a | n/a |
| Pie | desktop | n/a | n/a | n/a | n/a |
| Pie | mobile | n/a | n/a | n/a | n/a |
| Radial | desktop | n/a | n/a | n/a | n/a |
| Radial | mobile | n/a | n/a | n/a | n/a |
| Radar | desktop | n/a | n/a | n/a | n/a |
| Radar | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Your First Chart | desktop-light | [rest](pairs/your-first-chart-desktop-light-rest.webp) | light / light | 7, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Your First Chart | desktop-dark | [rest](pairs/your-first-chart-desktop-dark-rest.webp) | dark / dark | 5, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Your First Chart | mobile-light | [rest](pairs/your-first-chart-mobile-light-rest.webp) | light / light | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Your First Chart | mobile-dark | [rest](pairs/your-first-chart-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add a Grid | desktop-light | [rest](pairs/add-a-grid-desktop-light-rest.webp) | light / light | 7, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add a Grid | desktop-dark | [rest](pairs/add-a-grid-desktop-dark-rest.webp) | dark / dark | 5, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add a Grid | mobile-light | [rest](pairs/add-a-grid-mobile-light-rest.webp) | light / light | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add a Grid | mobile-dark | [rest](pairs/add-a-grid-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add an Axis | desktop-light | [rest](pairs/add-an-axis-desktop-light-rest.webp) | light / light | 8, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add an Axis | desktop-dark | [rest](pairs/add-an-axis-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add an Axis | mobile-light | [rest](pairs/add-an-axis-mobile-light-rest.webp) | light / light | 7, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add an Axis | mobile-dark | [rest](pairs/add-an-axis-mobile-dark-rest.webp) | dark / dark | 5, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Tooltip | desktop-light | [rest](pairs/add-tooltip-desktop-light-rest.webp) | light / light | 9, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Tooltip | desktop-dark | [rest](pairs/add-tooltip-desktop-dark-rest.webp) | dark / dark | 7, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Tooltip | mobile-light | [rest](pairs/add-tooltip-mobile-light-rest.webp) | light / light | 8, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Tooltip | mobile-dark | [rest](pairs/add-tooltip-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Legend | desktop-light | [rest](pairs/add-legend-desktop-light-rest.webp) | light / light | 15, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Legend | desktop-dark | [rest](pairs/add-legend-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Legend | mobile-light | [rest](pairs/add-legend-mobile-light-rest.webp) | light / light | 14, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Add Legend | mobile-dark | [rest](pairs/add-legend-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Tooltip | desktop-light | [rest](pairs/tooltip-desktop-light-rest.webp) | light / light | no root on shadcn, no root on shadcn | no root | n/a: chart has no trigger to open | no root | n/a: chart has no trigger to open |
| Tooltip | desktop-dark | [rest](pairs/tooltip-desktop-dark-rest.webp) | dark / dark | no root on shadcn, no root on shadcn | no root | n/a: chart has no trigger to open | no root | n/a: chart has no trigger to open |
| Tooltip | mobile-light | [rest](pairs/tooltip-mobile-light-rest.webp) | light / light | no root on shadcn, no root on shadcn | no root | n/a: chart has no trigger to open | no root | n/a: chart has no trigger to open |
| Tooltip | mobile-dark | [rest](pairs/tooltip-mobile-dark-rest.webp) | dark / dark | no root on shadcn, no root on shadcn | no root | n/a: chart has no trigger to open | no root | n/a: chart has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 16, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 15, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open | n/a: chart has no trigger to open |
| Area | desktop-light | [rest](pairs/area-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area | desktop-dark | [rest](pairs/area-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area | mobile-light | [rest](pairs/area-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area | mobile-dark | [rest](pairs/area-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar | desktop-light | [rest](pairs/bar-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar | desktop-dark | [rest](pairs/bar-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar | mobile-light | [rest](pairs/bar-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar | mobile-dark | [rest](pairs/bar-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar stacked | desktop-light | [rest](pairs/bar-stacked-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar stacked | desktop-dark | [rest](pairs/bar-stacked-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar stacked | mobile-light | [rest](pairs/bar-stacked-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar stacked | mobile-dark | [rest](pairs/bar-stacked-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar negative | desktop-light | [rest](pairs/bar-negative-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar negative | desktop-dark | [rest](pairs/bar-negative-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar negative | mobile-light | [rest](pairs/bar-negative-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Bar negative | mobile-dark | [rest](pairs/bar-negative-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Line | desktop-light | [rest](pairs/line-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Line | desktop-dark | [rest](pairs/line-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Line | mobile-light | [rest](pairs/line-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Line | mobile-dark | [rest](pairs/line-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area stacked | desktop-light | [rest](pairs/area-stacked-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area stacked | desktop-dark | [rest](pairs/area-stacked-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area stacked | mobile-light | [rest](pairs/area-stacked-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Area stacked | mobile-dark | [rest](pairs/area-stacked-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Pie | desktop-light | [rest](pairs/pie-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Pie | desktop-dark | [rest](pairs/pie-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Pie | mobile-light | [rest](pairs/pie-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Pie | mobile-dark | [rest](pairs/pie-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radial | desktop-light | [rest](pairs/radial-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radial | desktop-dark | [rest](pairs/radial-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radial | mobile-light | [rest](pairs/radial-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radial | mobile-dark | [rest](pairs/radial-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radar | desktop-light | [rest](pairs/radar-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radar | desktop-dark | [rest](pairs/radar-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radar | mobile-light | [rest](pairs/radar-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |
| Radar | mobile-dark | [rest](pairs/radar-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: chart has no trigger to open | n/a | n/a: chart has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Your First Chart | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Your First Chart | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Your First Chart | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Your First Chart | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add a Grid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add a Grid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add a Grid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add a Grid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add an Axis | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add an Axis | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add an Axis | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add an Axis | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Tooltip | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Tooltip | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Tooltip | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Tooltip | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Legend | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Legend | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Legend | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Add Legend | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | desktop-light | none: no trigger at the same place is enabled on both sites | no root / n/a | no root / n/a | no root / n/a | no root / n/a |
| Tooltip | desktop-dark | none: no trigger at the same place is enabled on both sites | no root / n/a | no root / n/a | no root / n/a | no root / n/a |
| Tooltip | mobile-light | none: no trigger at the same place is enabled on both sites | no root / n/a | no root / n/a | no root / n/a | no root / n/a |
| Tooltip | mobile-dark | none: no trigger at the same place is enabled on both sites | no root / n/a | no root / n/a | no root / n/a | no root / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Area | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar stacked | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar stacked | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar stacked | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar stacked | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar negative | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar negative | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar negative | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Bar negative | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area stacked | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area stacked | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area stacked | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Area stacked | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pie | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pie | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pie | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pie | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radial | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radial | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radial | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radial | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radar | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radar | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radar | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Radar | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

## Previews without the component's root

These previews show on the page but don't hold the component's root, `[data-slot="chart"]`. Their rest screenshots are kept. Their styles, structure, accessibility tree, focus order and interactions need the root, so they aren't measured, and their cells above read "no root".

| Example | Combination | Site | Screenshot |
| --- | --- | --- | --- |
| Tooltip | desktop-light | shadcn | [rest](pairs/tooltip-desktop-light-rest.webp) |
| Tooltip | desktop-dark | shadcn | [rest](pairs/tooltip-desktop-dark-rest.webp) |
| Tooltip | mobile-light | shadcn | [rest](pairs/tooltip-mobile-light-rest.webp) |
| Tooltip | mobile-dark | shadcn | [rest](pairs/tooltip-mobile-dark-rest.webp) |
