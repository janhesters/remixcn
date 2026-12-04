# combobox: capture summary

Captured 2026-12-02T22:43:01.715Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture combobox`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/combobox, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/combobox/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ComboboxBasic |  |
| Basic | #basic | ComboboxBasic | RemixCN's Basic example is its lead preview. |
| Multiple | #multiple | ComboboxMultiple |  |
| Clear Button | #clear-button | ComboboxWithClear |  |
| Groups | #groups | ComboboxWithGroups |  |
| Custom Items | #custom-items-1 | ComboboxWithCustomItems |  |
| Invalid | #invalid | ComboboxInvalid |  |
| Disabled | #disabled | ComboboxDisabled |  |
| Auto Highlight | #auto-highlight | ComboboxAutoHighlight |  |
| Popup | #popup | ComboboxInPopup |  |
| Input Group | #input-group | ComboboxInputAddon |  |
| RTL | #rtl | ComboboxRtl |  |
| Sides | None | ComboboxSides |  |
| With groups and separator | None | ComboboxWithGroupsAndSeparator |  |
| Large list | None | ComboboxLargeList |  |
| With form | None | ComboboxWithForm |  |
| Multiple, disabled | None | ComboboxMultipleDisabled |  |
| Multiple, invalid | None | ComboboxMultipleInvalid |  |
| Multiple, no remove | None | ComboboxMultipleNoRemove |  |
| In a dialog | None | ComboboxInDialog |  |
| With other inputs | None | ComboboxWithOtherInputs |  |
| Disabled items | None | ComboboxDisabledItems |  |
| Controlled | None | ComboboxControlled |  |
| Async | None | ComboboxAsync |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Basic | desktop | no | no | no | yes |
| Basic | mobile | no | no | no | yes |
| Multiple | desktop | no | no | no | yes |
| Multiple | mobile | no | no | no | yes |
| Clear Button | desktop | no | no | no | yes |
| Clear Button | mobile | no | no | no | yes |
| Groups | desktop | no | no | no | yes |
| Groups | mobile | no | no | no | yes |
| Custom Items | desktop | no | no | no | yes |
| Custom Items | mobile | no | no | no | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Auto Highlight | desktop | no | no | no | yes |
| Auto Highlight | mobile | no | no | no | yes |
| Popup | desktop | no | no | no | yes |
| Popup | mobile | no | no | no | yes |
| Input Group | desktop | no | no | no | yes |
| Input Group | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Sides | desktop | n/a | n/a | n/a | n/a |
| Sides | mobile | n/a | n/a | n/a | n/a |
| With groups and separator | desktop | n/a | n/a | n/a | n/a |
| With groups and separator | mobile | n/a | n/a | n/a | n/a |
| Large list | desktop | n/a | n/a | n/a | n/a |
| Large list | mobile | n/a | n/a | n/a | n/a |
| With form | desktop | n/a | n/a | n/a | n/a |
| With form | mobile | n/a | n/a | n/a | n/a |
| Multiple, disabled | desktop | n/a | n/a | n/a | n/a |
| Multiple, disabled | mobile | n/a | n/a | n/a | n/a |
| Multiple, invalid | desktop | n/a | n/a | n/a | n/a |
| Multiple, invalid | mobile | n/a | n/a | n/a | n/a |
| Multiple, no remove | desktop | n/a | n/a | n/a | n/a |
| Multiple, no remove | mobile | n/a | n/a | n/a | n/a |
| In a dialog | desktop | n/a | n/a | n/a | n/a |
| In a dialog | mobile | n/a | n/a | n/a | n/a |
| With other inputs | desktop | n/a | n/a | n/a | n/a |
| With other inputs | mobile | n/a | n/a | n/a | n/a |
| Disabled items | desktop | n/a | n/a | n/a | n/a |
| Disabled items | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Async | desktop | n/a | n/a | n/a | n/a |
| Async | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | desktop-light | [rest](pairs/multiple-desktop-light-rest.webp) | light / light | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | desktop-dark | [rest](pairs/multiple-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | mobile-light | [rest](pairs/multiple-mobile-light-rest.webp) | light / light | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | mobile-dark | [rest](pairs/multiple-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | desktop-light | [rest](pairs/clear-button-desktop-light-rest.webp) | light / light | 33, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | desktop-dark | [rest](pairs/clear-button-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | mobile-light | [rest](pairs/clear-button-mobile-light-rest.webp) | light / light | 33, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | mobile-dark | [rest](pairs/clear-button-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | desktop-light | [rest](pairs/groups-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | desktop-dark | [rest](pairs/groups-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | mobile-light | [rest](pairs/groups-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | mobile-dark | [rest](pairs/groups-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | desktop-light | [rest](pairs/custom-items-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | desktop-dark | [rest](pairs/custom-items-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | mobile-light | [rest](pairs/custom-items-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | mobile-dark | [rest](pairs/custom-items-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | dark / dark | 21, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 29, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 29, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | desktop-light | [rest](pairs/auto-highlight-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | desktop-dark | [rest](pairs/auto-highlight-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | mobile-light | [rest](pairs/auto-highlight-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | mobile-dark | [rest](pairs/auto-highlight-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | desktop-light | [rest](pairs/popup-desktop-light-rest.webp) | light / light | 16, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | desktop-dark | [rest](pairs/popup-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | mobile-light | [rest](pairs/popup-mobile-light-rest.webp) | light / light | 16, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | mobile-dark | [rest](pairs/popup-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | desktop-light | [rest](pairs/input-group-desktop-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | desktop-dark | [rest](pairs/input-group-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | mobile-light | [rest](pairs/input-group-mobile-light-rest.webp) | light / light | 28, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | mobile-dark | [rest](pairs/input-group-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 24, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 26, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 25, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Sides | desktop-light | [rest](pairs/sides-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | desktop-dark | [rest](pairs/sides-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | mobile-light | [rest](pairs/sides-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | mobile-dark | [rest](pairs/sides-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With groups and separator | desktop-light | [rest](pairs/groups-and-separator-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With groups and separator | desktop-dark | [rest](pairs/groups-and-separator-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With groups and separator | mobile-light | [rest](pairs/groups-and-separator-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With groups and separator | mobile-dark | [rest](pairs/groups-and-separator-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | desktop-light | [rest](pairs/large-list-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | desktop-dark | [rest](pairs/large-list-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | mobile-light | [rest](pairs/large-list-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | mobile-dark | [rest](pairs/large-list-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | desktop-light | [rest](pairs/form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | desktop-dark | [rest](pairs/form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | mobile-light | [rest](pairs/form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | mobile-dark | [rest](pairs/form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | desktop-light | [rest](pairs/multiple-disabled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | desktop-dark | [rest](pairs/multiple-disabled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | mobile-light | [rest](pairs/multiple-disabled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | mobile-dark | [rest](pairs/multiple-disabled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | desktop-light | [rest](pairs/multiple-invalid-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | desktop-dark | [rest](pairs/multiple-invalid-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | mobile-light | [rest](pairs/multiple-invalid-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | mobile-dark | [rest](pairs/multiple-invalid-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | desktop-light | [rest](pairs/multiple-no-remove-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | desktop-dark | [rest](pairs/multiple-no-remove-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | mobile-light | [rest](pairs/multiple-no-remove-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | mobile-dark | [rest](pairs/multiple-no-remove-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | desktop-light | [rest](pairs/dialog-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | desktop-dark | [rest](pairs/dialog-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | mobile-light | [rest](pairs/dialog-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | mobile-dark | [rest](pairs/dialog-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | desktop-light | [rest](pairs/other-inputs-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | desktop-dark | [rest](pairs/other-inputs-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | mobile-light | [rest](pairs/other-inputs-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | mobile-dark | [rest](pairs/other-inputs-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | desktop-light | [rest](pairs/disabled-items-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | desktop-dark | [rest](pairs/disabled-items-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | mobile-light | [rest](pairs/disabled-items-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | mobile-dark | [rest](pairs/disabled-items-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | desktop-light | [rest](pairs/async-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | desktop-dark | [rest](pairs/async-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | mobile-light | [rest](pairs/async-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | mobile-dark | [rest](pairs/async-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |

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
| Multiple | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups and separator | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups and separator | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups and separator | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups and separator | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
