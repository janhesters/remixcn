# avatar: capture summary

Captured 2026-12-03T02:37:00.372Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture avatar`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/avatar, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4795/docs/components/avatar/, 28d30126, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AvatarDemo |  |
| Basic | #basic | AvatarBasic |  |
| Badge | #badge | AvatarWithBadge |  |
| Badge with Icon | #badge-with-icon | AvatarBadgeWithIcon |  |
| Avatar Group | #avatar-group | AvatarGroupExample |  |
| Avatar Group Count | #avatar-group-count | AvatarGroupCountExample |  |
| Avatar Group with Icon | #avatar-group-with-icon | AvatarGroupWithIcon |  |
| Sizes | #sizes | AvatarSizes |  |
| Dropdown | #dropdown | AvatarDropdown |  |
| RTL | #rtl | AvatarRtl |  |
| Fallbacks | None | AvatarFallbacks |  |
| Picker | None | AvatarPicker |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Basic | desktop | no | no | yes | yes |
| Basic | mobile | no | no | yes | yes |
| Badge | desktop | no | no | yes | yes |
| Badge | mobile | no | no | yes | yes |
| Badge with Icon | desktop | no | no | yes | yes |
| Badge with Icon | mobile | no | no | yes | yes |
| Avatar Group | desktop | no | no | yes | yes |
| Avatar Group | mobile | no | no | yes | yes |
| Avatar Group Count | desktop | no | no | yes | yes |
| Avatar Group Count | mobile | no | no | yes | yes |
| Avatar Group with Icon | desktop | no | no | yes | yes |
| Avatar Group with Icon | mobile | no | no | yes | yes |
| Sizes | desktop | no | no | yes | yes |
| Sizes | mobile | no | no | yes | yes |
| Dropdown | desktop | no | no | yes | yes |
| Dropdown | mobile | no | no | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Fallbacks | desktop | n/a | n/a | n/a | n/a |
| Fallbacks | mobile | n/a | n/a | n/a | n/a |
| Picker | desktop | n/a | n/a | n/a | n/a |
| Picker | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 32, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 32, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 11, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 11, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge | desktop-light | [rest](pairs/badge-desktop-light-rest.webp) | light / light | 20, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge | desktop-dark | [rest](pairs/badge-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge | mobile-light | [rest](pairs/badge-mobile-light-rest.webp) | light / light | 20, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge | mobile-dark | [rest](pairs/badge-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge with Icon | desktop-light | [rest](pairs/badge-with-icon-desktop-light-rest.webp) | light / light | 24, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge with Icon | desktop-dark | [rest](pairs/badge-with-icon-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge with Icon | mobile-light | [rest](pairs/badge-with-icon-mobile-light-rest.webp) | light / light | 24, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Badge with Icon | mobile-dark | [rest](pairs/badge-with-icon-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group | desktop-light | [rest](pairs/avatar-group-desktop-light-rest.webp) | light / light | 17, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group | desktop-dark | [rest](pairs/avatar-group-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group | mobile-light | [rest](pairs/avatar-group-mobile-light-rest.webp) | light / light | 17, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group | mobile-dark | [rest](pairs/avatar-group-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group Count | desktop-light | [rest](pairs/avatar-group-count-desktop-light-rest.webp) | light / light | 25, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group Count | desktop-dark | [rest](pairs/avatar-group-count-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group Count | mobile-light | [rest](pairs/avatar-group-count-mobile-light-rest.webp) | light / light | 25, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group Count | mobile-dark | [rest](pairs/avatar-group-count-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group with Icon | desktop-light | [rest](pairs/avatar-group-with-icon-desktop-light-rest.webp) | light / light | 27, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group with Icon | desktop-dark | [rest](pairs/avatar-group-with-icon-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group with Icon | mobile-light | [rest](pairs/avatar-group-with-icon-mobile-light-rest.webp) | light / light | 27, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Avatar Group with Icon | mobile-dark | [rest](pairs/avatar-group-with-icon-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Sizes | desktop-light | [rest](pairs/sizes-desktop-light-rest.webp) | light / light | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Sizes | desktop-dark | [rest](pairs/sizes-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Sizes | mobile-light | [rest](pairs/sizes-mobile-light-rest.webp) | light / light | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Sizes | mobile-dark | [rest](pairs/sizes-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Dropdown | desktop-light | [rest](pairs/dropdown-desktop-light-rest.webp) | light / light | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Dropdown | desktop-dark | [rest](pairs/dropdown-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Dropdown | mobile-light | [rest](pairs/dropdown-mobile-light-rest.webp) | light / light | 15, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Dropdown | mobile-dark | [rest](pairs/dropdown-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 32, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 32, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open | n/a: avatar has no trigger to open |
| Fallbacks | desktop-light | [rest](pairs/fallbacks-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Fallbacks | desktop-dark | [rest](pairs/fallbacks-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Fallbacks | mobile-light | [rest](pairs/fallbacks-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Fallbacks | mobile-dark | [rest](pairs/fallbacks-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Picker | desktop-light | [rest](pairs/picker-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Picker | desktop-dark | [rest](pairs/picker-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Picker | mobile-light | [rest](pairs/picker-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |
| Picker | mobile-dark | [rest](pairs/picker-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: avatar has no trigger to open | n/a | n/a: avatar has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge with Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge with Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge with Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge with Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group Count | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group Count | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group Count | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group Count | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group with Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group with Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group with Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group with Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fallbacks | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Fallbacks | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Fallbacks | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Fallbacks | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Picker | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Picker | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Picker | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Picker | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
