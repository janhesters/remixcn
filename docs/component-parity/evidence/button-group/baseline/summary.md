# button-group: capture summary

Captured 2026-12-03T08:40:12.885Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture button-group`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/button-group, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/button-group/, the deployed site, last modified Thu, 03 Dec 2026 07:15:40 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | undefined |  |
| Orientation | #orientation | ButtonGroupOrientation |  |
| Size | #size | ButtonGroupSize |  |
| Nested | #nested | ButtonGroupNested |  |
| Separator | #separator | ButtonGroupSeparated |  |
| Split | #split | ButtonGroupSplit |  |
| Input | #input | ButtonGroupWithInput |  |
| Input Group | #input-group | ButtonGroupInputGroup |  |
| Dropdown Menu | #dropdown-menu | ButtonGroupDropdown |  |
| Select | #select | ButtonGroupSelect |  |
| Popover | #popover | ButtonGroupPopover |  |
| RTL | #rtl | ButtonGroupRtl |  |
| Basic | None | ButtonGroupBasic | RemixCN only. |
| Vertical | None | ButtonGroupVertical | RemixCN only. |
| With text | None | ButtonGroupWithText | RemixCN only. |
| With icons | None | ButtonGroupWithIcons | RemixCN only. |
| Sizes | None | ButtonGroupSizes | RemixCN only. |
| With count | None | ButtonGroupWithCount | RemixCN only. |
| Pagination | None | ButtonGroupPagination | RemixCN only. |
| Labelled | None | ButtonGroupLabelled | RemixCN only. |
| Stepper | None | ButtonGroupStepper | RemixCN only. |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Orientation | desktop | n/a | n/a | n/a | n/a |
| Orientation | mobile | n/a | n/a | n/a | n/a |
| Size | desktop | n/a | n/a | n/a | n/a |
| Size | mobile | n/a | n/a | n/a | n/a |
| Nested | desktop | no | no | no | yes |
| Nested | mobile | no | no | no | yes |
| Separator | desktop | n/a | n/a | n/a | n/a |
| Separator | mobile | n/a | n/a | n/a | n/a |
| Split | desktop | no | no | no | yes |
| Split | mobile | no | no | no | yes |
| Input | desktop | no | no | no | yes |
| Input | mobile | no | no | no | yes |
| Input Group | desktop | n/a | n/a | n/a | n/a |
| Input Group | mobile | n/a | n/a | n/a | n/a |
| Dropdown Menu | desktop | n/a | n/a | n/a | n/a |
| Dropdown Menu | mobile | n/a | n/a | n/a | n/a |
| Select | desktop | n/a | n/a | n/a | n/a |
| Select | mobile | n/a | n/a | n/a | n/a |
| Popover | desktop | n/a | n/a | n/a | n/a |
| Popover | mobile | n/a | n/a | n/a | n/a |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| Vertical | desktop | n/a | n/a | n/a | n/a |
| Vertical | mobile | n/a | n/a | n/a | n/a |
| With text | desktop | n/a | n/a | n/a | n/a |
| With text | mobile | n/a | n/a | n/a | n/a |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| Sizes | desktop | n/a | n/a | n/a | n/a |
| Sizes | mobile | n/a | n/a | n/a | n/a |
| With count | desktop | n/a | n/a | n/a | n/a |
| With count | mobile | n/a | n/a | n/a | n/a |
| Pagination | desktop | n/a | n/a | n/a | n/a |
| Pagination | mobile | n/a | n/a | n/a | n/a |
| Labelled | desktop | n/a | n/a | n/a | n/a |
| Labelled | mobile | n/a | n/a | n/a | n/a |
| Stepper | desktop | n/a | n/a | n/a | n/a |
| Stepper | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 18, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 17, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Orientation | desktop-light | [rest](pairs/orientation-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Orientation | desktop-dark | [rest](pairs/orientation-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Orientation | mobile-light | [rest](pairs/orientation-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Orientation | mobile-dark | [rest](pairs/orientation-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Nested | desktop-light | [rest](pairs/nested-desktop-light-rest.webp) | light / light | 37, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Nested | desktop-dark | [rest](pairs/nested-desktop-dark-rest.webp) | dark / dark | 38, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Nested | mobile-light | [rest](pairs/nested-mobile-light-rest.webp) | light / light | 37, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Nested | mobile-dark | [rest](pairs/nested-mobile-dark-rest.webp) | dark / dark | 38, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Separator | desktop-light | [rest](pairs/separator-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Separator | desktop-dark | [rest](pairs/separator-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Separator | mobile-light | [rest](pairs/separator-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Separator | mobile-dark | [rest](pairs/separator-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Split | desktop-light | [rest](pairs/split-desktop-light-rest.webp) | light / light | 21, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Split | desktop-dark | [rest](pairs/split-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Split | mobile-light | [rest](pairs/split-mobile-light-rest.webp) | light / light | 21, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Split | mobile-dark | [rest](pairs/split-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Input | desktop-light | [rest](pairs/input-desktop-light-rest.webp) | light / light | 29, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Input | desktop-dark | [rest](pairs/input-desktop-dark-rest.webp) | dark / dark | 30, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Input | mobile-light | [rest](pairs/input-mobile-light-rest.webp) | light / light | 30, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Input | mobile-dark | [rest](pairs/input-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open | n/a: button-group has no trigger to open |
| Input Group | desktop-light | [rest](pairs/input-group-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Input Group | desktop-dark | [rest](pairs/input-group-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Input Group | mobile-light | [rest](pairs/input-group-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Input Group | mobile-dark | [rest](pairs/input-group-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Dropdown Menu | desktop-light | [rest](pairs/dropdown-menu-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Dropdown Menu | desktop-dark | [rest](pairs/dropdown-menu-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Dropdown Menu | mobile-light | [rest](pairs/dropdown-menu-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Dropdown Menu | mobile-dark | [rest](pairs/dropdown-menu-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Select | desktop-light | [rest](pairs/select-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Select | desktop-dark | [rest](pairs/select-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Select | mobile-light | [rest](pairs/select-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Select | mobile-dark | [rest](pairs/select-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Popover | desktop-light | [rest](pairs/popover-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Popover | desktop-dark | [rest](pairs/popover-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Popover | mobile-light | [rest](pairs/popover-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Popover | mobile-dark | [rest](pairs/popover-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open | n/a |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With text | desktop-light | [rest](pairs/with-text-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With text | desktop-dark | [rest](pairs/with-text-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With text | mobile-light | [rest](pairs/with-text-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With text | mobile-dark | [rest](pairs/with-text-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With icons | desktop-light | [rest](pairs/with-icons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With icons | desktop-dark | [rest](pairs/with-icons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With icons | mobile-light | [rest](pairs/with-icons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With icons | mobile-dark | [rest](pairs/with-icons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Sizes | desktop-light | [rest](pairs/sizes-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Sizes | desktop-dark | [rest](pairs/sizes-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Sizes | mobile-light | [rest](pairs/sizes-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Sizes | mobile-dark | [rest](pairs/sizes-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With count | desktop-light | [rest](pairs/with-count-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With count | desktop-dark | [rest](pairs/with-count-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With count | mobile-light | [rest](pairs/with-count-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| With count | mobile-dark | [rest](pairs/with-count-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Pagination | desktop-light | [rest](pairs/pagination-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Pagination | desktop-dark | [rest](pairs/pagination-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Pagination | mobile-light | [rest](pairs/pagination-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Pagination | mobile-dark | [rest](pairs/pagination-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Labelled | desktop-light | [rest](pairs/labelled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Labelled | desktop-dark | [rest](pairs/labelled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Labelled | mobile-light | [rest](pairs/labelled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Labelled | mobile-dark | [rest](pairs/labelled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Stepper | desktop-light | [rest](pairs/stepper-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Stepper | desktop-dark | [rest](pairs/stepper-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Stepper | mobile-light | [rest](pairs/stepper-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |
| Stepper | mobile-dark | [rest](pairs/stepper-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: button-group has no trigger to open | n/a | n/a: button-group has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Orientation | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Orientation | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Orientation | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Orientation | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Nested | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Separator | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Separator | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Separator | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Split | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Split | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Split | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Split | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Dropdown Menu | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Dropdown Menu | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Dropdown Menu | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Dropdown Menu | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Select | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Select | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Select | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Select | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With text | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With text | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With text | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With text | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With count | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With count | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With count | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With count | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pagination | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pagination | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pagination | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Pagination | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Labelled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Labelled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Labelled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Labelled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Stepper | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Stepper | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Stepper | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Stepper | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
