# checkbox: capture summary

Captured 2026-12-03T21:39:57.879Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture checkbox`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/checkbox, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4441/docs/components/checkbox/, 6e344452fcb8859c29725e26671b2d9c14b85fe1, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Invalid State | #invalid-state | CheckboxInvalid |  |
| Basic | #basic | CheckboxBasic |  |
| Description | #description | CheckboxWithDescription |  |
| Disabled | #disabled | CheckboxDisabled |  |
| Group | #group | CheckboxGroup |  |
| Table | #table | CheckboxSelectAll |  |
| RTL | #rtl | CheckboxRtl |  |
| With title | None | CheckboxWithTitle |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Invalid State | desktop | no | no | no | yes |
| Invalid State | mobile | no | no | no | yes |
| Basic | desktop | no | yes | no | yes |
| Basic | mobile | no | yes | no | yes |
| Description | desktop | no | no | no | yes |
| Description | mobile | no | no | no | yes |
| Disabled | desktop | no | yes | yes | yes |
| Disabled | mobile | no | yes | yes | yes |
| Group | desktop | no | no | no | yes |
| Group | mobile | no | no | no | yes |
| Table | desktop | no | no | no | yes |
| Table | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| With title | desktop | n/a | n/a | n/a | n/a |
| With title | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 33, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 35, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Invalid State | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | light / light | 27, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Invalid State | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Invalid State | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | light / light | 27, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Invalid State | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 25, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 25, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Description | desktop-light | [rest](pairs/description-desktop-light-rest.webp) | light / light | 35, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Description | desktop-dark | [rest](pairs/description-desktop-dark-rest.webp) | dark / dark | 26, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Description | mobile-light | [rest](pairs/description-mobile-light-rest.webp) | light / light | 37, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Description | mobile-dark | [rest](pairs/description-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 25, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 25, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 36, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 36, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 27, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Table | desktop-light | [rest](pairs/table-desktop-light-rest.webp) | light / light | 16, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Table | desktop-dark | [rest](pairs/table-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Table | mobile-light | [rest](pairs/table-mobile-light-rest.webp) | light / light | 15, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| Table | mobile-dark | [rest](pairs/table-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 33, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 36, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 32, n/a | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open | n/a: checkbox has no trigger to open |
| With title | desktop-light | [rest](pairs/with-title-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: checkbox has no trigger to open | n/a | n/a: checkbox has no trigger to open |
| With title | desktop-dark | [rest](pairs/with-title-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: checkbox has no trigger to open | n/a | n/a: checkbox has no trigger to open |
| With title | mobile-light | [rest](pairs/with-title-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: checkbox has no trigger to open | n/a | n/a: checkbox has no trigger to open |
| With title | mobile-dark | [rest](pairs/with-title-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: checkbox has no trigger to open | n/a | n/a: checkbox has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid State | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid State | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid State | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid State | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With title | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With title | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With title | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With title | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
