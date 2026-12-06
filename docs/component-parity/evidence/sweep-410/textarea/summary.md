# textarea: capture summary

Captured 2026-12-06T07:26:31.841Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture textarea`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/textarea, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/textarea/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | TextareaBasic |  |
| Field | #field | TextareaField |  |
| Disabled | #disabled | TextareaDisabled |  |
| Invalid | #invalid | TextareaInvalid |  |
| Button | #button | TextareaButton |  |
| RTL | #rtl | TextareaRtl |  |
| With label | None | TextareaWithLabel |  |
| With description | None | TextareaWithDescription |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Field | desktop | no | yes | yes | yes |
| Field | mobile | no | yes | yes | yes |
| Disabled | desktop | yes | yes | yes | yes |
| Disabled | mobile | yes | yes | yes | yes |
| Invalid | desktop | no | yes | yes | yes |
| Invalid | mobile | no | yes | yes | yes |
| Button | desktop | no | no | no | yes |
| Button | mobile | no | no | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With label | desktop | n/a | n/a | n/a | n/a |
| With label | mobile | n/a | n/a | n/a | n/a |
| With description | desktop | n/a | n/a | n/a | n/a |
| With description | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 7, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 7, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 8, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 8, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Field | desktop-light | rest | light / light | 17, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Field | desktop-dark | rest | dark / dark | 14, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Field | mobile-light | rest | light / light | 21, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Field | mobile-dark | rest | dark / dark | 18, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Disabled | desktop-light | rest | light / light | 16, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 13, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Disabled | mobile-light | rest | light / light | 19, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 16, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Invalid | desktop-light | rest | light / light | 17, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 14, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Invalid | mobile-light | rest | light / light | 21, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 18, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Button | desktop-light | rest | light / light | 15, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Button | desktop-dark | rest | dark / dark | 13, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Button | mobile-light | rest | light / light | 18, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| Button | mobile-dark | rest | dark / dark | 16, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| RTL | desktop-light | rest | light / light | 17, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 14, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| RTL | mobile-light | rest | light / light | 21, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 18, n/a | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open | n/a: textarea has no trigger to open |
| With label | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With label | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With label | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With label | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With description | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With description | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With description | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |
| With description | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: textarea has no trigger to open | n/a | n/a: textarea has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With label | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
