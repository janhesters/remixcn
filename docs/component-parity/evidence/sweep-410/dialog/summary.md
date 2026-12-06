# dialog: capture summary

Captured 2026-12-06T07:27:36.204Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture dialog`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/dialog, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/dialog/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | DialogWithForm |  |
| Custom Close Button | #custom-close-button | DialogCustomCloseButton |  |
| No Close Button | #no-close-button | DialogNoCloseButton |  |
| Sticky Footer | #sticky-footer | DialogWithStickyFooter |  |
| Scrollable Content | #scrollable-content | DialogScrollableContent |  |
| RTL | #rtl | DialogRtl |  |
| With choices | None | DialogWithChoices |  |
| Non-modal | None | DialogNonModal |  |
| Controlled | None | DialogControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Custom Close Button | desktop | no | yes | no | yes |
| Custom Close Button | mobile | no | yes | no | yes |
| No Close Button | desktop | no | yes | no | yes |
| No Close Button | mobile | no | yes | no | yes |
| Sticky Footer | desktop | no | yes | no | yes |
| Sticky Footer | mobile | no | yes | no | yes |
| Scrollable Content | desktop | no | yes | no | yes |
| Scrollable Content | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With choices | desktop | n/a | n/a | n/a | n/a |
| With choices | mobile | n/a | n/a | n/a | n/a |
| Non-modal | desktop | n/a | n/a | n/a | n/a |
| Non-modal | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 10, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 13, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 11, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 14, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Custom Close Button | desktop-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Custom Close Button | desktop-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Custom Close Button | mobile-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Custom Close Button | mobile-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| No Close Button | desktop-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| No Close Button | desktop-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| No Close Button | mobile-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| No Close Button | mobile-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Sticky Footer | desktop-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Sticky Footer | desktop-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Sticky Footer | mobile-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Sticky Footer | mobile-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Scrollable Content | desktop-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Scrollable Content | desktop-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Scrollable Content | mobile-light | rest | light / light | 5, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| Scrollable Content | mobile-dark | rest | dark / dark | 9, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| RTL | desktop-light | rest | light / light | 11, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 14, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| RTL | mobile-light | rest | light / light | 11, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 14, n/a | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open | n/a: dialog has no trigger to open |
| With choices | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| With choices | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| With choices | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| With choices | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Non-modal | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Non-modal | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Non-modal | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Non-modal | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: dialog has no trigger to open | n/a | n/a: dialog has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Close Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Close Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Close Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Close Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| No Close Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sticky Footer | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sticky Footer | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sticky Footer | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sticky Footer | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable Content | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable Content | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable Content | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable Content | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With choices | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With choices | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With choices | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With choices | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Non-modal | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Non-modal | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Non-modal | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Non-modal | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
