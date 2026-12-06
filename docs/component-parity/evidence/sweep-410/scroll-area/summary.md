# scroll-area: capture summary

Captured 2026-12-06T07:28:21.011Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture scroll-area`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/scroll-area, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/scroll-area/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ScrollAreaVertical |  |
| Horizontal | #horizontal | ScrollAreaHorizontal |  |
| RTL | #rtl | ScrollAreaRightToLeft |  |
| Both axes | None | ScrollAreaBothAxes |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Horizontal | desktop | no | no | no | yes |
| Horizontal | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Both axes | desktop | n/a | n/a | n/a | n/a |
| Both axes | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 9, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 7, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 9, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 7, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Horizontal | desktop-light | rest | light / light | 8, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Horizontal | desktop-dark | rest | dark / dark | 6, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Horizontal | mobile-light | rest | light / light | 10, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Horizontal | mobile-dark | rest | dark / dark | 8, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| RTL | desktop-light | rest | light / light | 16, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 14, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| RTL | mobile-light | rest | light / light | 16, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 14, n/a | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open | n/a: scroll-area has no trigger to open |
| Both axes | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: scroll-area has no trigger to open | n/a | n/a: scroll-area has no trigger to open |
| Both axes | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: scroll-area has no trigger to open | n/a | n/a: scroll-area has no trigger to open |
| Both axes | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: scroll-area has no trigger to open | n/a | n/a: scroll-area has no trigger to open |
| Both axes | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: scroll-area has no trigger to open | n/a | n/a: scroll-area has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Both axes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Both axes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Both axes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Both axes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
