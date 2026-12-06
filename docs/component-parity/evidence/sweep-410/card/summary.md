# card: capture summary

Captured 2026-12-06T07:25:09.340Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture card`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/card, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/card/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | CardDemo |  |
| Size | #size | CardSmall |  |
| Spacing | #spacing | CardSpacing |  |
| Edge to edge | #spacing | CardEdgeToEdge |  |
| Image | #image | CardImage |  |
| RTL | #rtl | CardRtl |  |
| With form | None | CardWithForm |  |
| Sizes | None | CardSizes |  |
| With image | None | CardWithImage |  |
| Custom spacing | None | CardCustomSpacing |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Size | desktop | no | no | yes | yes |
| Size | mobile | no | no | yes | yes |
| Spacing | desktop | no | yes | yes | yes |
| Spacing | mobile | no | yes | yes | yes |
| Edge to edge | desktop | no | no | yes | yes |
| Edge to edge | mobile | no | no | yes | yes |
| Image | desktop | no | yes | yes | yes |
| Image | mobile | no | yes | yes | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With form | desktop | n/a | n/a | n/a | n/a |
| With form | mobile | n/a | n/a | n/a | n/a |
| Sizes | desktop | n/a | n/a | n/a | n/a |
| Sizes | mobile | n/a | n/a | n/a | n/a |
| With image | desktop | n/a | n/a | n/a | n/a |
| With image | mobile | n/a | n/a | n/a | n/a |
| Custom spacing | desktop | n/a | n/a | n/a | n/a |
| Custom spacing | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 27, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 20, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 31, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 24, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | desktop-light | rest | light / light | 23, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | desktop-dark | rest | dark / dark | 17, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | mobile-light | rest | light / light | 27, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | mobile-dark | rest | dark / dark | 21, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | desktop-light | rest | light / light | 27, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | desktop-dark | rest | dark / dark | 20, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | mobile-light | rest | light / light | 31, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | mobile-dark | rest | dark / dark | 24, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | desktop-light | rest | light / light | 23, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | desktop-dark | rest | dark / dark | 17, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | mobile-light | rest | light / light | 24, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | mobile-dark | rest | dark / dark | 18, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | desktop-light | rest | light / light | 24, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | desktop-dark | rest | dark / dark | 18, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | mobile-light | rest | light / light | 28, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | mobile-dark | rest | dark / dark | 22, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| RTL | desktop-light | rest | light / light | 27, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 20, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| RTL | mobile-light | rest | light / light | 31, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 24, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| With form | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With form | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With form | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With form | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Sizes | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Sizes | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Sizes | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Sizes | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With image | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With image | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With image | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| With image | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Custom spacing | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Custom spacing | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Custom spacing | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |
| Custom spacing | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With image | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With image | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With image | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With image | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom spacing | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom spacing | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom spacing | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom spacing | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
