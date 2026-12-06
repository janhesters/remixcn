# switch: capture summary

Captured 2026-12-06T07:31:03.261Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture switch`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/switch, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/switch/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Description | #description | SwitchWithDescription |  |
| Choice Card | #choice-card | SwitchChoiceCard |  |
| Disabled | #disabled | SwitchDisabled |  |
| Invalid | #invalid | SwitchInvalid |  |
| Size | #size | SwitchSizes |  |
| RTL | #rtl | SwitchRtl |  |
| With label | None | SwitchWithLabel |  |
| Controlled | None | SwitchControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Description | desktop | no | yes | no | yes |
| Description | mobile | no | yes | no | yes |
| Choice Card | desktop | no | no | no | yes |
| Choice Card | mobile | no | no | no | yes |
| Disabled | desktop | no | yes | yes | yes |
| Disabled | mobile | no | yes | yes | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| Size | desktop | no | yes | no | yes |
| Size | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | no | yes |
| RTL | mobile | no | yes | no | yes |
| With label | desktop | n/a | n/a | n/a | n/a |
| With label | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 18, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 18, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Description | desktop-light | rest | light / light | 25, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Description | desktop-dark | rest | dark / dark | 20, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Description | mobile-light | rest | light / light | 27, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Description | mobile-dark | rest | dark / dark | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Choice Card | desktop-light | rest | light / light | 29, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Choice Card | desktop-dark | rest | dark / dark | 23, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Choice Card | mobile-light | rest | light / light | 29, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Choice Card | mobile-dark | rest | dark / dark | 23, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Disabled | desktop-light | rest | light / light | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 18, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Disabled | mobile-light | rest | light / light | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 18, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Invalid | desktop-light | rest | light / light | 27, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 23, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Invalid | mobile-light | rest | light / light | 28, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 24, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Size | desktop-light | rest | light / light | 27, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Size | desktop-dark | rest | dark / dark | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Size | mobile-light | rest | light / light | 27, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| Size | mobile-dark | rest | dark / dark | 22, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| RTL | desktop-light | rest | light / light | 25, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 20, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| RTL | mobile-light | rest | light / light | 26, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 21, n/a | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open | n/a: switch has no trigger to open |
| With label | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| With label | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| With label | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| With label | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: switch has no trigger to open | n/a | n/a: switch has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With label | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
