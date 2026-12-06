# sheet: capture summary

Captured 2026-12-06T07:28:26.219Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture sheet`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/sheet, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/sheet/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SheetWithForm |  |
| Side | #side | SheetSides |  |
| No Close Button | #no-close-button | SheetNoCloseButton |  |
| RTL | #rtl | SheetRtl |  |
| Long content | None | SheetLongContent |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Side | desktop | no | no | no | yes |
| Side | mobile | no | no | no | yes |
| No Close Button | desktop | no | yes | no | yes |
| No Close Button | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| Long content | desktop | n/a | n/a | n/a | n/a |
| Long content | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 17, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 16, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 17, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 16, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Side | desktop-light | rest | light / light | 10, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Side | desktop-dark | rest | dark / dark | 13, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Side | mobile-light | rest | light / light | 10, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Side | mobile-dark | rest | dark / dark | 13, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| No Close Button | desktop-light | rest | light / light | 5, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| No Close Button | desktop-dark | rest | dark / dark | 9, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| No Close Button | mobile-light | rest | light / light | 5, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| No Close Button | mobile-dark | rest | dark / dark | 9, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| RTL | desktop-light | rest | light / light | 18, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 17, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| RTL | mobile-light | rest | light / light | 18, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 17, n/a | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open | n/a: sheet has no trigger to open |
| Long content | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: sheet has no trigger to open | n/a | n/a: sheet has no trigger to open |
| Long content | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: sheet has no trigger to open | n/a | n/a: sheet has no trigger to open |
| Long content | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: sheet has no trigger to open | n/a | n/a: sheet has no trigger to open |
| Long content | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: sheet has no trigger to open | n/a | n/a: sheet has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Long content | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
