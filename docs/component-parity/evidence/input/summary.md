# input: capture summary

Captured 2026-12-03T21:05:21.124Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture input`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/input, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4753/docs/components/input/, 22b0af3c, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | InputDemo |  |
| Basic | #basic | InputBasic |  |
| Field | #field | InputField |  |
| Field Group | #field-group | InputFieldGroup |  |
| Disabled | #disabled | InputDisabled |  |
| Invalid | #invalid | InputInvalid |  |
| File | #file | InputFile |  |
| Inline | #inline | InputInline |  |
| Grid | #grid | InputGrid |  |
| Required | #required | InputRequired |  |
| Badge | #badge | InputBadge |  |
| Input Group | #input-group | InputInputGroup |  |
| Button Group | #button-group | InputButtonGroup |  |
| Form | #form | InputForm |  |
| RTL | #rtl | InputRtl |  |
| With label | None | InputWithLabel |  |
| With description | None | InputWithDescription |  |
| Read only | None | InputReadOnly |  |
| Types | None | InputTypes |  |
| With datalist | None | InputWithDatalist |  |
| With button | None | InputWithButton |  |
| With native select | None | InputWithNativeSelect |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Basic | desktop | no | no | no | yes |
| Basic | mobile | no | no | no | yes |
| Field | desktop | no | yes | yes | yes |
| Field | mobile | no | yes | yes | yes |
| Field Group | desktop | no | yes | yes | yes |
| Field Group | mobile | no | yes | yes | yes |
| Disabled | desktop | no | yes | yes | yes |
| Disabled | mobile | no | yes | yes | yes |
| Invalid | desktop | no | yes | yes | yes |
| Invalid | mobile | no | yes | yes | yes |
| File | desktop | no | yes | yes | yes |
| File | mobile | no | yes | yes | yes |
| Inline | desktop | no | no | no | yes |
| Inline | mobile | no | no | no | yes |
| Grid | desktop | yes | yes | yes | yes |
| Grid | mobile | yes | yes | yes | yes |
| Required | desktop | no | no | yes | yes |
| Required | mobile | no | no | yes | yes |
| Badge | desktop | no | yes | yes | yes |
| Badge | mobile | no | yes | yes | yes |
| Input Group | desktop | no | no | yes | yes |
| Input Group | mobile | no | no | yes | yes |
| Button Group | desktop | no | yes | yes | yes |
| Button Group | mobile | no | yes | yes | yes |
| Form | desktop | no | yes | no | yes |
| Form | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With label | desktop | n/a | n/a | n/a | n/a |
| With label | mobile | n/a | n/a | n/a | n/a |
| With description | desktop | n/a | n/a | n/a | n/a |
| With description | mobile | n/a | n/a | n/a | n/a |
| Read only | desktop | n/a | n/a | n/a | n/a |
| Read only | mobile | n/a | n/a | n/a | n/a |
| Types | desktop | n/a | n/a | n/a | n/a |
| Types | mobile | n/a | n/a | n/a | n/a |
| With datalist | desktop | n/a | n/a | n/a | n/a |
| With datalist | mobile | n/a | n/a | n/a | n/a |
| With button | desktop | n/a | n/a | n/a | n/a |
| With button | mobile | n/a | n/a | n/a | n/a |
| With native select | desktop | n/a | n/a | n/a | n/a |
| With native select | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 8, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 9, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | desktop-light | [rest](pairs/field-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | desktop-dark | [rest](pairs/field-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | mobile-light | [rest](pairs/field-mobile-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | mobile-dark | [rest](pairs/field-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | desktop-light | [rest](pairs/field-group-desktop-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | desktop-dark | [rest](pairs/field-group-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | mobile-light | [rest](pairs/field-group-mobile-light-rest.webp) | light / light | 27, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | mobile-dark | [rest](pairs/field-group-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | desktop-light | [rest](pairs/file-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | desktop-dark | [rest](pairs/file-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | mobile-light | [rest](pairs/file-mobile-light-rest.webp) | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | mobile-dark | [rest](pairs/file-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | desktop-light | [rest](pairs/inline-desktop-light-rest.webp) | light / light | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | desktop-dark | [rest](pairs/inline-desktop-dark-rest.webp) | dark / dark | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | mobile-light | [rest](pairs/inline-mobile-light-rest.webp) | light / light | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | mobile-dark | [rest](pairs/inline-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | desktop-light | [rest](pairs/grid-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | desktop-dark | [rest](pairs/grid-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | mobile-light | [rest](pairs/grid-mobile-light-rest.webp) | light / light | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | mobile-dark | [rest](pairs/grid-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | desktop-light | [rest](pairs/required-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | desktop-dark | [rest](pairs/required-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | mobile-light | [rest](pairs/required-mobile-light-rest.webp) | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | mobile-dark | [rest](pairs/required-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | desktop-light | [rest](pairs/badge-desktop-light-rest.webp) | light / light | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | desktop-dark | [rest](pairs/badge-desktop-dark-rest.webp) | dark / dark | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | mobile-light | [rest](pairs/badge-mobile-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | mobile-dark | [rest](pairs/badge-mobile-dark-rest.webp) | dark / dark | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | desktop-light | [rest](pairs/input-group-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | desktop-dark | [rest](pairs/input-group-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | mobile-light | [rest](pairs/input-group-mobile-light-rest.webp) | light / light | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | mobile-dark | [rest](pairs/input-group-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | desktop-light | [rest](pairs/button-group-desktop-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | desktop-dark | [rest](pairs/button-group-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | mobile-light | [rest](pairs/button-group-mobile-light-rest.webp) | light / light | 25, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | mobile-dark | [rest](pairs/button-group-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | desktop-light | [rest](pairs/form-desktop-light-rest.webp) | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | desktop-dark | [rest](pairs/form-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | mobile-light | [rest](pairs/form-mobile-light-rest.webp) | light / light | 27, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | mobile-dark | [rest](pairs/form-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| With label | desktop-light | [rest](pairs/with-label-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | desktop-dark | [rest](pairs/with-label-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | mobile-light | [rest](pairs/with-label-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | mobile-dark | [rest](pairs/with-label-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | desktop-light | [rest](pairs/with-description-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | desktop-dark | [rest](pairs/with-description-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | mobile-light | [rest](pairs/with-description-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | mobile-dark | [rest](pairs/with-description-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | desktop-light | [rest](pairs/read-only-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | desktop-dark | [rest](pairs/read-only-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | mobile-light | [rest](pairs/read-only-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | mobile-dark | [rest](pairs/read-only-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | desktop-light | [rest](pairs/types-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | desktop-dark | [rest](pairs/types-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | mobile-light | [rest](pairs/types-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | mobile-dark | [rest](pairs/types-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | desktop-light | [rest](pairs/with-datalist-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | desktop-dark | [rest](pairs/with-datalist-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | mobile-light | [rest](pairs/with-datalist-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | mobile-dark | [rest](pairs/with-datalist-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | desktop-light | [rest](pairs/with-button-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | desktop-dark | [rest](pairs/with-button-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | mobile-light | [rest](pairs/with-button-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | mobile-dark | [rest](pairs/with-button-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | desktop-light | [rest](pairs/with-native-select-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | desktop-dark | [rest](pairs/with-native-select-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | mobile-light | [rest](pairs/with-native-select-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | mobile-dark | [rest](pairs/with-native-select-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |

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
| Field | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| File | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| File | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| File | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| File | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Inline | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Inline | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Inline | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Inline | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Grid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Grid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Grid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Grid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Required | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Required | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Required | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Required | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With label | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With label | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With description | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Read only | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Read only | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Read only | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Read only | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Types | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Types | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Types | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Types | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With datalist | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With datalist | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With datalist | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With datalist | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With button | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With button | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With button | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With button | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With native select | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With native select | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With native select | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With native select | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
