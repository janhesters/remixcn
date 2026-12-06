# typography-demo: capture summary

Captured 2026-12-06T07:25:33.112Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture typography-demo`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/view/new-york-v4/typography-demo, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/typography/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| typography-demo | lead preview | TypographyDemo |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| typography-demo | desktop | no | no | no | yes |
| typography-demo | mobile | no | no | no | yes |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| typography-demo | desktop-light | rest | light / light | 37, n/a | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open |
| typography-demo | desktop-dark | rest | dark / dark | 36, n/a | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open |
| typography-demo | mobile-light | rest | light / light | 38, n/a | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open |
| typography-demo | mobile-dark | rest | dark / dark | 37, n/a | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open | n/a: typography-demo has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| typography-demo | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| typography-demo | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| typography-demo | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| typography-demo | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
