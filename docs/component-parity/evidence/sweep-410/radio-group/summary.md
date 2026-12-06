# radio-group: capture summary

Captured 2026-12-06T07:30:57.397Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture radio-group`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/radio-group, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/radio-group/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Description | #description | RadioGroupWithDescriptions |  |
| Choice Card | #choice-card | RadioGroupChoiceCard |  |
| Fieldset | #fieldset | RadioGroupWithFieldset |  |
| Disabled | #disabled | RadioGroupDisabled |  |
| Invalid | #invalid | RadioGroupInvalid |  |
| RTL | #rtl | RadioGroupRtl |  |
| Grid | None | RadioGroupGrid |  |
| Controlled | None | RadioGroupControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Description | desktop | no | no | no | yes |
| Description | mobile | no | no | no | yes |
| Choice Card | desktop | no | no | no | yes |
| Choice Card | mobile | no | no | no | yes |
| Fieldset | desktop | no | yes | no | yes |
| Fieldset | mobile | no | yes | no | yes |
| Disabled | desktop | no | no | no | yes |
| Disabled | mobile | no | no | no | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Grid | desktop | n/a | n/a | n/a | n/a |
| Grid | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 28, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 26, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 28, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 26, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Description | desktop-light | rest | light / light | 38, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Description | desktop-dark | rest | dark / dark | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Description | mobile-light | rest | light / light | 39, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Description | mobile-dark | rest | dark / dark | 35, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Choice Card | desktop-light | rest | light / light | 39, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Choice Card | desktop-dark | rest | dark / dark | 25, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Choice Card | mobile-light | rest | light / light | 39, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Choice Card | mobile-dark | rest | dark / dark | 25, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Fieldset | desktop-light | rest | light / light | 44, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Fieldset | desktop-dark | rest | dark / dark | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Fieldset | mobile-light | rest | light / light | 45, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Fieldset | mobile-dark | rest | dark / dark | 35, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Disabled | desktop-light | rest | light / light | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 31, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Disabled | mobile-light | rest | light / light | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 31, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Invalid | desktop-light | rest | light / light | 41, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 35, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Invalid | mobile-light | rest | light / light | 46, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 40, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| RTL | desktop-light | rest | light / light | 38, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| RTL | mobile-light | rest | light / light | 38, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 34, n/a | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open | n/a: radio-group has no trigger to open |
| Grid | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Grid | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Grid | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Grid | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: radio-group has no trigger to open | n/a | n/a: radio-group has no trigger to open |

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
| Fieldset | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Grid | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Grid | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Grid | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Grid | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
