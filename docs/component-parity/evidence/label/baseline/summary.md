# label: capture summary

Captured 2026-12-02T22:35:22.880Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture label`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/label, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/label/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | undefined |  |
| Label in Field | #label-in-field | LabelInField |  |
| RTL | #rtl | LabelRtl |  |
| With input | None | LabelWithInput |  |
| Disabled | None | LabelDisabled |  |
| With textarea | None | LabelWithTextarea |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Label in Field | desktop | n/a | n/a | n/a | n/a |
| Label in Field | mobile | n/a | n/a | n/a | n/a |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
| With input | desktop | n/a | n/a | n/a | n/a |
| With input | mobile | n/a | n/a | n/a | n/a |
| Disabled | desktop | n/a | n/a | n/a | n/a |
| Disabled | mobile | n/a | n/a | n/a | n/a |
| With textarea | desktop | n/a | n/a | n/a | n/a |
| With textarea | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 20, n/a | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 18, n/a | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 20, n/a | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 18, n/a | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open | n/a: label has no trigger to open |
| Label in Field | desktop-light | [rest](pairs/label-in-field-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| Label in Field | desktop-dark | [rest](pairs/label-in-field-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| Label in Field | mobile-light | [rest](pairs/label-in-field-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| Label in Field | mobile-dark | [rest](pairs/label-in-field-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open | n/a |
| With input | desktop-light | [rest](pairs/with-input-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With input | desktop-dark | [rest](pairs/with-input-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With input | mobile-light | [rest](pairs/with-input-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With input | mobile-dark | [rest](pairs/with-input-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With textarea | desktop-light | [rest](pairs/with-textarea-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With textarea | desktop-dark | [rest](pairs/with-textarea-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With textarea | mobile-light | [rest](pairs/with-textarea-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |
| With textarea | mobile-dark | [rest](pairs/with-textarea-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: label has no trigger to open | n/a | n/a: label has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Label in Field | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Label in Field | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Label in Field | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Label in Field | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| With input | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With textarea | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With textarea | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With textarea | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With textarea | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
