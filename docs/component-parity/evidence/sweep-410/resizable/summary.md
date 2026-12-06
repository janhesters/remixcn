# resizable: capture summary

Captured 2026-12-06T07:28:20.327Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture resizable`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/resizable, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/resizable/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ResizableNested |  |
| Vertical | #vertical | ResizableVertical |  |
| Handle | #handle | ResizableWithHandle |  |
| RTL | #rtl | ResizableRightToLeft |  |
| Horizontal | None | ResizableHorizontal |  |
| Controlled | None | ResizableControlled |  |
| Collapsible | None | ResizableCollapsible |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Vertical | desktop | no | no | no | yes |
| Vertical | mobile | no | no | no | yes |
| Handle | desktop | no | no | no | yes |
| Handle | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Horizontal | desktop | n/a | n/a | n/a | n/a |
| Horizontal | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Collapsible | desktop | n/a | n/a | n/a | n/a |
| Collapsible | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 24, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 20, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 27, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 23, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Vertical | desktop-light | rest | light / light | 18, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Vertical | desktop-dark | rest | dark / dark | 15, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Vertical | mobile-light | rest | light / light | 21, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Vertical | mobile-dark | rest | dark / dark | 18, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Handle | desktop-light | rest | light / light | 19, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Handle | desktop-dark | rest | dark / dark | 16, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Handle | mobile-light | rest | light / light | 21, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Handle | mobile-dark | rest | dark / dark | 18, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| RTL | desktop-light | rest | light / light | 36, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 32, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| RTL | mobile-light | rest | light / light | 37, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 33, n/a | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open | n/a: resizable has no trigger to open |
| Horizontal | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Horizontal | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Horizontal | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Horizontal | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Collapsible | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Collapsible | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Collapsible | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |
| Collapsible | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: resizable has no trigger to open | n/a | n/a: resizable has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Handle | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Handle | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Handle | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Handle | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Collapsible | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Collapsible | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Collapsible | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Collapsible | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
