# table: capture summary

Captured 2026-12-06T07:28:30.837Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture table`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/table, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/table/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | TableDemo |  |
| Footer | #footer | TableWithFooter |  |
| Actions | #actions | TableWithActions |  |
| RTL | #rtl | TableRtl |  |
| Simple | None | TableSimple |  |
| With badges | None | TableWithBadges |  |
| With select | None | TableWithSelect |  |
| With input | None | TableWithInput |  |
| Scrolling | None | TableScrolling |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | yes | yes |
| Footer | desktop | no | no | no | yes |
| Footer | mobile | no | no | yes | yes |
| Actions | desktop | no | no | no | yes |
| Actions | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Simple | desktop | n/a | n/a | n/a | n/a |
| Simple | mobile | n/a | n/a | n/a | n/a |
| With badges | desktop | n/a | n/a | n/a | n/a |
| With badges | mobile | n/a | n/a | n/a | n/a |
| With select | desktop | n/a | n/a | n/a | n/a |
| With select | mobile | n/a | n/a | n/a | n/a |
| With input | desktop | n/a | n/a | n/a | n/a |
| With input | mobile | n/a | n/a | n/a | n/a |
| Scrolling | desktop | n/a | n/a | n/a | n/a |
| Scrolling | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 17, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 12, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 18, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 13, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Footer | desktop-light | rest | light / light | 17, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Footer | desktop-dark | rest | dark / dark | 12, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Footer | mobile-light | rest | light / light | 18, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Footer | mobile-dark | rest | dark / dark | 13, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Actions | desktop-light | [rest](pairs/actions-desktop-light-rest.webp) | light / light | 25, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Actions | desktop-dark | [rest](pairs/actions-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Actions | mobile-light | [rest](pairs/actions-mobile-light-rest.webp) | light / light | 25, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Actions | mobile-dark | [rest](pairs/actions-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| RTL | desktop-light | rest | light / light | 17, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 12, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| RTL | mobile-light | rest | light / light | 18, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 13, n/a | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open | n/a: table has no trigger to open |
| Simple | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Simple | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Simple | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Simple | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With badges | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With badges | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With badges | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With badges | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With select | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With select | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With select | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With select | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With input | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With input | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With input | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| With input | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Scrolling | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Scrolling | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Scrolling | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |
| Scrolling | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: table has no trigger to open | n/a | n/a: table has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Footer | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Footer | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Footer | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Footer | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With badges | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With badges | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With badges | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With badges | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With select | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With select | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With select | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With select | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrolling | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrolling | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrolling | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrolling | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
