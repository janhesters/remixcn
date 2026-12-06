# kbd: capture summary

Captured 2026-12-06T07:24:53.093Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture kbd`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/kbd, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/kbd/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | KbdDemo |  |
| Group | #group | KbdCombinations |  |
| Button | #button | KbdButton |  |
| Tooltip | #tooltip | KbdTooltip |  |
| Input Group | #input-group | KbdInputGroup |  |
| RTL | #rtl | KbdRtl |  |
| Basic | None | KbdBasic |  |
| With icons | None | KbdWithIcons |  |
| In controls | None | KbdInControls |  |
| With samp | None | KbdWithSamp |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Group | desktop | yes | yes | yes | yes |
| Group | mobile | yes | yes | yes | yes |
| Button | desktop | no | no | no | yes |
| Button | mobile | no | no | no | yes |
| Tooltip | desktop | no | yes | no | yes |
| Tooltip | mobile | no | yes | no | yes |
| Input Group | desktop | no | no | no | yes |
| Input Group | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| In controls | desktop | n/a | n/a | n/a | n/a |
| In controls | mobile | n/a | n/a | n/a | n/a |
| With samp | desktop | n/a | n/a | n/a | n/a |
| With samp | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Group | desktop-light | rest | light / light | 6, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Group | desktop-dark | rest | dark / dark | 4, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Group | mobile-light | rest | light / light | 6, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Group | mobile-dark | rest | dark / dark | 4, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Button | desktop-light | rest | light / light | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Button | desktop-dark | rest | dark / dark | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Button | mobile-light | rest | light / light | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Button | mobile-dark | rest | dark / dark | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Tooltip | desktop-light | rest | light / light | 7, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Tooltip | desktop-dark | rest | dark / dark | 6, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Tooltip | mobile-light | rest | light / light | 7, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Tooltip | mobile-dark | rest | dark / dark | 6, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Input Group | desktop-light | rest | light / light | 13, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Input Group | desktop-dark | rest | dark / dark | 12, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Input Group | mobile-light | rest | light / light | 14, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Input Group | mobile-dark | rest | dark / dark | 13, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| RTL | desktop-light | rest | light / light | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| RTL | mobile-light | rest | light / light | 11, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 8, n/a | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open | n/a: kbd has no trigger to open |
| Basic | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| Basic | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| Basic | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| Basic | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With icons | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With icons | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With icons | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With icons | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| In controls | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| In controls | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| In controls | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| In controls | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With samp | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With samp | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With samp | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |
| With samp | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: kbd has no trigger to open | n/a | n/a: kbd has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In controls | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In controls | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In controls | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In controls | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With samp | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With samp | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With samp | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With samp | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
