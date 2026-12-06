# input: capture summary

Captured 2026-12-06T07:41:51.942Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture input`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/input, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4853/docs/components/input/, e96ad073, last modified unknown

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
| Lead preview | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | desktop-light | rest | light / light | 8, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 8, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | mobile-light | rest | light / light | 9, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 9, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | mobile-light | rest | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field | mobile-dark | rest | dark / dark | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | desktop-light | rest | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | desktop-dark | rest | dark / dark | 24, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | mobile-light | rest | light / light | 27, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Field Group | mobile-dark | rest | dark / dark | 28, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | desktop-light | rest | light / light | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | mobile-light | rest | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | mobile-light | rest | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | mobile-light | rest | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| File | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | desktop-light | rest | light / light | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | desktop-dark | rest | dark / dark | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | mobile-light | rest | light / light | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Inline | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | desktop-dark | rest | dark / dark | 16, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | mobile-light | rest | light / light | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Grid | mobile-dark | rest | dark / dark | 17, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | mobile-light | rest | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Required | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | desktop-light | rest | light / light | 20, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | desktop-dark | rest | dark / dark | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | mobile-light | rest | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Badge | mobile-dark | rest | dark / dark | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | desktop-dark | rest | dark / dark | 16, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | mobile-light | rest | light / light | 21, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Input Group | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | desktop-light | [rest](pairs/button-group-desktop-light-rest.webp) | light / light | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | desktop-dark | [rest](pairs/button-group-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | mobile-light | [rest](pairs/button-group-mobile-light-rest.webp) | light / light | 25, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Button Group | mobile-dark | [rest](pairs/button-group-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | desktop-light | rest | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | desktop-dark | rest | dark / dark | 23, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | mobile-light | rest | light / light | 27, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| Form | mobile-dark | rest | dark / dark | 28, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | desktop-light | rest | light / light | 18, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 15, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | mobile-light | rest | light / light | 22, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 19, n/a | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open | n/a: input has no trigger to open |
| With label | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With label | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With description | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Read only | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| Types | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With datalist | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With button | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |
| With native select | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: input has no trigger to open | n/a | n/a: input has no trigger to open |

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
