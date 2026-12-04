# toggle: capture summary

Captured 2026-12-03T21:59:05.477Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture toggle`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/toggle, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4471/docs/components/toggle/, c34eeb55, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Outline | #outline | ToggleOutline |  |
| With Text | #with-text | ToggleWithText |  |
| Size | #size | ToggleSizes |  |
| Disabled | #disabled | ToggleDisabled |  |
| RTL | #rtl | ToggleRtl |  |
| Basic | None | ToggleBasic | RemixCN only. |
| With icon | None | ToggleWithIcon | RemixCN only. |
| Formatting | None | ToggleFormatting | RemixCN only. |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Outline | desktop | no | no | yes | yes |
| Outline | mobile | no | no | yes | yes |
| With Text | desktop | no | no | yes | yes |
| With Text | mobile | no | no | yes | yes |
| Size | desktop | no | yes | yes | yes |
| Size | mobile | no | yes | yes | yes |
| Disabled | desktop | no | yes | yes | yes |
| Disabled | mobile | no | yes | yes | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| With icon | desktop | n/a | n/a | n/a | n/a |
| With icon | mobile | n/a | n/a | n/a | n/a |
| Formatting | desktop | n/a | n/a | n/a | n/a |
| Formatting | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Outline | desktop-light | [rest](pairs/outline-desktop-light-rest.webp) | light / light | 18, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Outline | desktop-dark | [rest](pairs/outline-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Outline | mobile-light | [rest](pairs/outline-mobile-light-rest.webp) | light / light | 18, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Outline | mobile-dark | [rest](pairs/outline-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| With Text | desktop-light | [rest](pairs/with-text-desktop-light-rest.webp) | light / light | 11, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| With Text | desktop-dark | [rest](pairs/with-text-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| With Text | mobile-light | [rest](pairs/with-text-mobile-light-rest.webp) | light / light | 11, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| With Text | mobile-dark | [rest](pairs/with-text-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / light | 17, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / light | 17, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 16, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open | n/a: toggle has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| With icon | desktop-light | [rest](pairs/with-icon-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| With icon | desktop-dark | [rest](pairs/with-icon-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| With icon | mobile-light | [rest](pairs/with-icon-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| With icon | mobile-dark | [rest](pairs/with-icon-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Formatting | desktop-light | [rest](pairs/formatting-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Formatting | desktop-dark | [rest](pairs/formatting-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Formatting | mobile-light | [rest](pairs/formatting-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |
| Formatting | mobile-dark | [rest](pairs/formatting-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toggle has no trigger to open | n/a | n/a: toggle has no trigger to open |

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
| With Text | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Text | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Text | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Text | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatting | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatting | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatting | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatting | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
