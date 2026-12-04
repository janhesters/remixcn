# toggle-group: capture summary

Captured 2026-12-03T21:59:43.168Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture toggle-group`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/toggle-group, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4471/docs/components/toggle-group/, c34eeb55, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Outline | #outline | ToggleGroupOutline |  |
| Size | #size | ToggleGroupSizes |  |
| Spacing | #spacing | ToggleGroupSpacing |  |
| Vertical | #vertical | ToggleGroupVertical |  |
| Disabled | #disabled | ToggleGroupDisabled |  |
| Custom | #custom | ToggleGroupCustom |  |
| RTL | #rtl | ToggleGroupRtl |  |
| Basic | None | ToggleGroupBasic | RemixCN only. |
| Joined | None | ToggleGroupJoined | RemixCN only. |
| Filter | None | ToggleGroupFilter | RemixCN only. |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Outline | desktop | no | no | yes | yes |
| Outline | mobile | no | no | yes | yes |
| Size | desktop | no | no | yes | yes |
| Size | mobile | no | no | yes | yes |
| Spacing | desktop | no | no | yes | yes |
| Spacing | mobile | no | no | yes | yes |
| Vertical | desktop | no | no | yes | yes |
| Vertical | mobile | no | no | yes | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Custom | desktop | no | no | no | yes |
| Custom | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| Joined | desktop | n/a | n/a | n/a | n/a |
| Joined | mobile | n/a | n/a | n/a | n/a |
| Filter | desktop | n/a | n/a | n/a | n/a |
| Filter | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 16, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 16, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Outline | desktop-light | [rest](pairs/outline-desktop-light-rest.webp) | light / light | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Outline | desktop-dark | [rest](pairs/outline-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Outline | mobile-light | [rest](pairs/outline-mobile-light-rest.webp) | light / light | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Outline | mobile-dark | [rest](pairs/outline-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / light | 35, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / light | 35, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Spacing | desktop-light | [rest](pairs/spacing-desktop-light-rest.webp) | light / light | 29, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Spacing | desktop-dark | [rest](pairs/spacing-desktop-dark-rest.webp) | dark / dark | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Spacing | mobile-light | [rest](pairs/spacing-mobile-light-rest.webp) | light / light | 29, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Spacing | mobile-dark | [rest](pairs/spacing-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | light / light | 28, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | light / light | 28, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 19, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 19, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 16, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Custom | desktop-light | [rest](pairs/custom-desktop-light-rest.webp) | light / light | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Custom | desktop-dark | [rest](pairs/custom-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Custom | mobile-light | [rest](pairs/custom-mobile-light-rest.webp) | light / light | 27, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Custom | mobile-dark | [rest](pairs/custom-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 26, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open | n/a: toggle-group has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Joined | desktop-light | [rest](pairs/joined-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Joined | desktop-dark | [rest](pairs/joined-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Joined | mobile-light | [rest](pairs/joined-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Joined | mobile-dark | [rest](pairs/joined-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Filter | desktop-light | [rest](pairs/filter-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Filter | desktop-dark | [rest](pairs/filter-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Filter | mobile-light | [rest](pairs/filter-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |
| Filter | mobile-dark | [rest](pairs/filter-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle-group has no trigger to open | n/a | n/a: toggle-group has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Joined | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Joined | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Joined | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Joined | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Filter | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Filter | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Filter | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Filter | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
