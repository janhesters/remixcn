# pagination: capture summary

Captured 2026-12-03T17:10:09.397Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture pagination`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/pagination, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4461/docs/components/pagination/, f74515d3ccac74422b817145680128b4a4a26207, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Simple | #simple | PaginationSimple |  |
| Icons Only | #icons-only | PaginationWithRows |  |
| RTL | #rtl | PaginationRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Simple | desktop | no | no | no | yes |
| Simple | mobile | no | no | no | yes |
| Icons Only | desktop | no | no | no | yes |
| Icons Only | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 48, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 45, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 46, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 43, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Simple | desktop-light | [rest](pairs/simple-desktop-light-rest.webp) | light / light | 27, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Simple | desktop-dark | [rest](pairs/simple-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Simple | mobile-light | [rest](pairs/simple-mobile-light-rest.webp) | light / light | 27, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Simple | mobile-dark | [rest](pairs/simple-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Icons Only | desktop-light | [rest](pairs/icons-only-desktop-light-rest.webp) | light / light | 31, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Icons Only | desktop-dark | [rest](pairs/icons-only-desktop-dark-rest.webp) | dark / dark | 26, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Icons Only | mobile-light | [rest](pairs/icons-only-mobile-light-rest.webp) | light / light | 27, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| Icons Only | mobile-dark | [rest](pairs/icons-only-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 48, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 45, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 46, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 43, n/a | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open | n/a: pagination has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons Only | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons Only | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons Only | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons Only | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
