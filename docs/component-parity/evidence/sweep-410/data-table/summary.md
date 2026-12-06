# data-table: capture summary

Captured 2026-12-06T07:27:27.809Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture data-table`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/data-table, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/data-table/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | DataTableDemo |  |
| RTL | #rtl | DataTableRtl |  |
| Controlled | None | DataTableControlled |  |
| Server | None | DataTableServer |  |
| States | None | DataTableStates |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Server | desktop | n/a | n/a | n/a | n/a |
| Server | mobile | n/a | n/a | n/a | n/a |
| States | desktop | n/a | n/a | n/a | n/a |
| States | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 43, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 43, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 41, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 41, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| RTL | desktop-light | rest | light / light | 43, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 43, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| RTL | mobile-light | rest | light / light | 41, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 41, n/a | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open | n/a: data-table has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Server | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Server | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Server | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| Server | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| States | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| States | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| States | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |
| States | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: data-table has no trigger to open | n/a | n/a: data-table has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Server | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Server | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Server | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Server | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| States | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| States | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| States | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| States | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
