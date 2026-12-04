# native-select: capture summary

Captured 2026-12-03T20:32:25.529Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture native-select`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/native-select, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4749/docs/components/native-select/, 163d861b, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | NativeSelectBasic |  |
| Groups | #groups | NativeSelectWithGroups |  |
| Disabled | #disabled | NativeSelectDisabled |  |
| Invalid | #invalid | NativeSelectInvalid |  |
| RTL | #rtl | NativeSelectRtl |  |
| Sizes | None | NativeSelectSizes |  |
| With a field | None | NativeSelectWithField |  |
| Controlled | None | NativeSelectControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Groups | desktop | no | no | no | yes |
| Groups | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Sizes | desktop | n/a | n/a | n/a | n/a |
| Sizes | mobile | n/a | n/a | n/a | n/a |
| With a field | desktop | n/a | n/a | n/a | n/a |
| With a field | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Groups | desktop-light | [rest](pairs/groups-desktop-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Groups | desktop-dark | [rest](pairs/groups-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Groups | mobile-light | [rest](pairs/groups-mobile-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Groups | mobile-dark | [rest](pairs/groups-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Invalid | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Invalid | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Invalid | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Invalid | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 19, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open | n/a: native-select has no trigger to open |
| Sizes | desktop-light | [rest](pairs/sizes-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Sizes | desktop-dark | [rest](pairs/sizes-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Sizes | mobile-light | [rest](pairs/sizes-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Sizes | mobile-dark | [rest](pairs/sizes-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| With a field | desktop-light | [rest](pairs/field-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| With a field | desktop-dark | [rest](pairs/field-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| With a field | mobile-light | [rest](pairs/field-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| With a field | mobile-dark | [rest](pairs/field-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: native-select has no trigger to open | n/a | n/a: native-select has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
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
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
