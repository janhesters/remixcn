# progress: capture summary

Captured 2026-12-06T00:19:34.595Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture progress`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/progress, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4461/docs/components/progress/, 24ea4311, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ProgressDemo |  |
| Label | #label | ProgressWithLabel |  |
| Controlled | #controlled | ProgressControlled |  |
| RTL | #rtl | ProgressRtl |  |
| Values | None | ProgressValues |  |
| Indeterminate | None | ProgressIndeterminate |  |
| Formatted | None | ProgressFormatted |  |
| File list | None | ProgressFileList |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Label | desktop | no | no | yes | yes |
| Label | mobile | no | no | yes | yes |
| Controlled | desktop | no | no | no | yes |
| Controlled | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Values | desktop | n/a | n/a | n/a | n/a |
| Values | mobile | n/a | n/a | n/a | n/a |
| Indeterminate | desktop | n/a | n/a | n/a | n/a |
| Indeterminate | mobile | n/a | n/a | n/a | n/a |
| Formatted | desktop | n/a | n/a | n/a | n/a |
| Formatted | mobile | n/a | n/a | n/a | n/a |
| File list | desktop | n/a | n/a | n/a | n/a |
| File list | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 17, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 17, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Label | desktop-light | [rest](pairs/label-desktop-light-rest.webp) | light / light | 20, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Label | desktop-dark | [rest](pairs/label-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Label | mobile-light | [rest](pairs/label-mobile-light-rest.webp) | light / light | 23, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Label | mobile-dark | [rest](pairs/label-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | light / light | 14, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | light / light | 17, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 20, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 23, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open | n/a: progress has no trigger to open |
| Values | desktop-light | [rest](pairs/values-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Values | desktop-dark | [rest](pairs/values-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Values | mobile-light | [rest](pairs/values-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Values | mobile-dark | [rest](pairs/values-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Indeterminate | desktop-light | [rest](pairs/indeterminate-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Indeterminate | desktop-dark | [rest](pairs/indeterminate-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Indeterminate | mobile-light | [rest](pairs/indeterminate-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Indeterminate | mobile-dark | [rest](pairs/indeterminate-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Formatted | desktop-light | [rest](pairs/formatted-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Formatted | desktop-dark | [rest](pairs/formatted-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Formatted | mobile-light | [rest](pairs/formatted-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| Formatted | mobile-dark | [rest](pairs/formatted-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| File list | desktop-light | [rest](pairs/file-list-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| File list | desktop-dark | [rest](pairs/file-list-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| File list | mobile-light | [rest](pairs/file-list-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |
| File list | mobile-dark | [rest](pairs/file-list-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: progress has no trigger to open | n/a | n/a: progress has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Label | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Label | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Label | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Label | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Values | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Values | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Values | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Values | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Indeterminate | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Indeterminate | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Indeterminate | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Indeterminate | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| File list | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| File list | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| File list | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| File list | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
