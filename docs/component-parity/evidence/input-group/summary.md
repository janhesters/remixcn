# input-group: capture summary

Captured 2026-12-04T00:34:15.974Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture input-group`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/input-group, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4753/docs/components/input-group/, 6054975f, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | InputGroupDemo |  |
| inline-start | #inline-start | InputGroupInlineStart |  |
| inline-end | #inline-end | InputGroupInlineEnd |  |
| block-start | #block-start | InputGroupBlockStart |  |
| block-end | #block-end | InputGroupBlockEnd |  |
| Icon | #icon | InputGroupIcon |  |
| Text | #text | InputGroupTextAddons |  |
| Button | #button | InputGroupButtons |  |
| Kbd | #kbd | InputGroupKbd |  |
| Dropdown | #dropdown | InputGroupDropdown |  |
| Spinner | #spinner | InputGroupSpinner |  |
| Textarea | #textarea | InputGroupCodeEditor |  |
| Custom Input | #custom-input | InputGroupCustom |  |
| RTL | #rtl | InputGroupRtl |  |
| Basic | None | InputGroupBasic |  |
| With addons | None | InputGroupWithAddons |  |
| With buttons | None | InputGroupWithButtons |  |
| Copy link | None | InputGroupCopyLink |  |
| With kbd | None | InputGroupWithKbd |  |
| In card | None | InputGroupInCard |  |
| Textareas | None | InputGroupTextareas |  |
| In button group | None | InputGroupInButtonGroup |  |
| Search form | None | InputGroupSearchForm |  |
| Counter | None | InputGroupCounter |  |
| Custom control | None | InputGroupCustomControl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| inline-start | desktop | no | no | yes | yes |
| inline-start | mobile | no | no | yes | yes |
| inline-end | desktop | no | no | yes | yes |
| inline-end | mobile | no | no | yes | yes |
| block-start | desktop | no | no | yes | yes |
| block-start | mobile | no | no | yes | yes |
| block-end | desktop | no | yes | yes | yes |
| block-end | mobile | no | yes | yes | yes |
| Icon | desktop | no | no | no | yes |
| Icon | mobile | no | no | no | yes |
| Text | desktop | no | no | no | yes |
| Text | mobile | no | no | no | yes |
| Button | desktop | no | no | no | yes |
| Button | mobile | no | no | no | yes |
| Kbd | desktop | no | no | no | yes |
| Kbd | mobile | no | no | no | yes |
| Dropdown | desktop | no | no | no | yes |
| Dropdown | mobile | no | no | no | yes |
| Spinner | desktop | no | no | no | no |
| Spinner | mobile | no | no | no | no |
| Textarea | desktop | no | no | no | yes |
| Textarea | mobile | no | no | no | yes |
| Custom Input | desktop | no | no | no | yes |
| Custom Input | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | no |
| RTL | mobile | no | no | no | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| With addons | desktop | n/a | n/a | n/a | n/a |
| With addons | mobile | n/a | n/a | n/a | n/a |
| With buttons | desktop | n/a | n/a | n/a | n/a |
| With buttons | mobile | n/a | n/a | n/a | n/a |
| Copy link | desktop | n/a | n/a | n/a | n/a |
| Copy link | mobile | n/a | n/a | n/a | n/a |
| With kbd | desktop | n/a | n/a | n/a | n/a |
| With kbd | mobile | n/a | n/a | n/a | n/a |
| In card | desktop | n/a | n/a | n/a | n/a |
| In card | mobile | n/a | n/a | n/a | n/a |
| Textareas | desktop | n/a | n/a | n/a | n/a |
| Textareas | mobile | n/a | n/a | n/a | n/a |
| In button group | desktop | n/a | n/a | n/a | n/a |
| In button group | mobile | n/a | n/a | n/a | n/a |
| Search form | desktop | n/a | n/a | n/a | n/a |
| Search form | mobile | n/a | n/a | n/a | n/a |
| Counter | desktop | n/a | n/a | n/a | n/a |
| Counter | mobile | n/a | n/a | n/a | n/a |
| Custom control | desktop | n/a | n/a | n/a | n/a |
| Custom control | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 21, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 18, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 22, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-start | desktop-light | [rest](pairs/inline-start-desktop-light-rest.webp) | light / light | 30, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-start | desktop-dark | [rest](pairs/inline-start-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-start | mobile-light | [rest](pairs/inline-start-mobile-light-rest.webp) | light / light | 35, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-start | mobile-dark | [rest](pairs/inline-start-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-end | desktop-light | [rest](pairs/inline-end-desktop-light-rest.webp) | light / light | 30, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-end | desktop-dark | [rest](pairs/inline-end-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-end | mobile-light | [rest](pairs/inline-end-mobile-light-rest.webp) | light / light | 35, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| inline-end | mobile-dark | [rest](pairs/inline-end-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-start | desktop-light | [rest](pairs/block-start-desktop-light-rest.webp) | light / light | 32, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-start | desktop-dark | [rest](pairs/block-start-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-start | mobile-light | [rest](pairs/block-start-mobile-light-rest.webp) | light / light | 38, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-start | mobile-dark | [rest](pairs/block-start-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-end | desktop-light | [rest](pairs/block-end-desktop-light-rest.webp) | light / light | 34, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-end | desktop-dark | [rest](pairs/block-end-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-end | mobile-light | [rest](pairs/block-end-mobile-light-rest.webp) | light / light | 40, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| block-end | mobile-dark | [rest](pairs/block-end-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Icon | desktop-light | [rest](pairs/icon-desktop-light-rest.webp) | light / light | 25, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Icon | desktop-dark | [rest](pairs/icon-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Icon | mobile-light | [rest](pairs/icon-mobile-light-rest.webp) | light / light | 28, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Icon | mobile-dark | [rest](pairs/icon-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Text | desktop-light | [rest](pairs/text-desktop-light-rest.webp) | light / light | 25, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Text | desktop-dark | [rest](pairs/text-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Text | mobile-light | [rest](pairs/text-mobile-light-rest.webp) | light / light | 27, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Text | mobile-dark | [rest](pairs/text-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Button | desktop-light | [rest](pairs/button-desktop-light-rest.webp) | light / light | 34, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Button | desktop-dark | [rest](pairs/button-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Button | mobile-light | [rest](pairs/button-mobile-light-rest.webp) | light / light | 36, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Button | mobile-dark | [rest](pairs/button-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Kbd | desktop-light | [rest](pairs/kbd-desktop-light-rest.webp) | light / light | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Kbd | desktop-dark | [rest](pairs/kbd-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Kbd | mobile-light | [rest](pairs/kbd-mobile-light-rest.webp) | light / light | 26, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Kbd | mobile-dark | [rest](pairs/kbd-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Dropdown | desktop-light | [rest](pairs/dropdown-desktop-light-rest.webp) | light / light | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Dropdown | desktop-dark | [rest](pairs/dropdown-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Dropdown | mobile-light | [rest](pairs/dropdown-mobile-light-rest.webp) | light / light | 33, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Dropdown | mobile-dark | [rest](pairs/dropdown-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Spinner | desktop-light | [rest](pairs/spinner-desktop-light-rest.webp) | light / light | 25, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Spinner | desktop-dark | [rest](pairs/spinner-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Spinner | mobile-light | [rest](pairs/spinner-mobile-light-rest.webp) | light / light | 28, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Spinner | mobile-dark | [rest](pairs/spinner-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Textarea | desktop-light | [rest](pairs/textarea-desktop-light-rest.webp) | light / light | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Textarea | desktop-dark | [rest](pairs/textarea-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Textarea | mobile-light | [rest](pairs/textarea-mobile-light-rest.webp) | light / light | 34, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Textarea | mobile-dark | [rest](pairs/textarea-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Custom Input | desktop-light | [rest](pairs/custom-input-desktop-light-rest.webp) | light / light | 27, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Custom Input | desktop-dark | [rest](pairs/custom-input-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Custom Input | mobile-light | [rest](pairs/custom-input-mobile-light-rest.webp) | light / light | 29, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Custom Input | mobile-dark | [rest](pairs/custom-input-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 38, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 42, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 35, n/a | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open | n/a: input-group has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With addons | desktop-light | [rest](pairs/with-addons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With addons | desktop-dark | [rest](pairs/with-addons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With addons | mobile-light | [rest](pairs/with-addons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With addons | mobile-dark | [rest](pairs/with-addons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With buttons | desktop-light | [rest](pairs/with-buttons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With buttons | desktop-dark | [rest](pairs/with-buttons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With buttons | mobile-light | [rest](pairs/with-buttons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With buttons | mobile-dark | [rest](pairs/with-buttons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Copy link | desktop-light | [rest](pairs/copy-link-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Copy link | desktop-dark | [rest](pairs/copy-link-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Copy link | mobile-light | [rest](pairs/copy-link-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Copy link | mobile-dark | [rest](pairs/copy-link-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With kbd | desktop-light | [rest](pairs/with-kbd-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With kbd | desktop-dark | [rest](pairs/with-kbd-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With kbd | mobile-light | [rest](pairs/with-kbd-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| With kbd | mobile-dark | [rest](pairs/with-kbd-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In card | desktop-light | [rest](pairs/in-card-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In card | desktop-dark | [rest](pairs/in-card-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In card | mobile-light | [rest](pairs/in-card-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In card | mobile-dark | [rest](pairs/in-card-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Textareas | desktop-light | [rest](pairs/textareas-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Textareas | desktop-dark | [rest](pairs/textareas-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Textareas | mobile-light | [rest](pairs/textareas-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Textareas | mobile-dark | [rest](pairs/textareas-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In button group | desktop-light | [rest](pairs/in-button-group-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In button group | desktop-dark | [rest](pairs/in-button-group-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In button group | mobile-light | [rest](pairs/in-button-group-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| In button group | mobile-dark | [rest](pairs/in-button-group-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Search form | desktop-light | [rest](pairs/search-form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Search form | desktop-dark | [rest](pairs/search-form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Search form | mobile-light | [rest](pairs/search-form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Search form | mobile-dark | [rest](pairs/search-form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Counter | desktop-light | [rest](pairs/counter-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Counter | desktop-dark | [rest](pairs/counter-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Counter | mobile-light | [rest](pairs/counter-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Counter | mobile-dark | [rest](pairs/counter-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Custom control | desktop-light | [rest](pairs/custom-control-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Custom control | desktop-dark | [rest](pairs/custom-control-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Custom control | mobile-light | [rest](pairs/custom-control-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |
| Custom control | mobile-dark | [rest](pairs/custom-control-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-group has no trigger to open | n/a | n/a: input-group has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-start | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-start | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-start | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-start | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-end | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-end | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-end | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| inline-end | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-start | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-start | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-start | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-start | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-end | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-end | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-end | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| block-end | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Kbd | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Kbd | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Kbd | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Kbd | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Input | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Input | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Input | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Input | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With addons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With addons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With addons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With addons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With buttons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With buttons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With buttons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With buttons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Copy link | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Copy link | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Copy link | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Copy link | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With kbd | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With kbd | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With kbd | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With kbd | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Textareas | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Textareas | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Textareas | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Textareas | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In button group | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In button group | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In button group | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In button group | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Search form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Search form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Search form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Search form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Counter | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Counter | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Counter | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Counter | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom control | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom control | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom control | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom control | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
