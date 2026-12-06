# date-picker: capture summary

Captured 2026-12-06T07:23:58.972Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture date-picker`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/date-picker, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/date-picker/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | DatePickerDemo |  |
| Basic | #basic | DatePickerBasic |  |
| Range Picker | #range-picker | DatePickerRange |  |
| Date of Birth | #date-of-birth | DatePickerDateOfBirth |  |
| Input | #input | DatePickerInput |  |
| Time Picker | #time-picker | DatePickerTime |  |
| Natural Language Picker | #natural-language-picker | None |  |
| RTL | #rtl | DatePickerRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Basic | desktop | no | no | yes | yes |
| Basic | mobile | no | no | yes | yes |
| Range Picker | desktop | no | no | no | yes |
| Range Picker | mobile | no | no | no | yes |
| Date of Birth | desktop | no | no | yes | yes |
| Date of Birth | mobile | no | no | yes | yes |
| Input | desktop | no | no | no | yes |
| Input | mobile | no | no | no | yes |
| Time Picker | desktop | no | no | yes | yes |
| Time Picker | mobile | no | no | yes | yes |
| Natural Language Picker | desktop | n/a | n/a | n/a | n/a |
| Natural Language Picker | mobile | n/a | n/a | n/a | n/a |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 4, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 8, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 4, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 8, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Basic | desktop-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Basic | mobile-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Range Picker | desktop-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Range Picker | desktop-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Range Picker | mobile-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Range Picker | mobile-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Date of Birth | desktop-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Date of Birth | desktop-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Date of Birth | mobile-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Date of Birth | mobile-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Input | desktop-light | rest | light / light | 22, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Input | desktop-dark | rest | dark / dark | 19, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Input | mobile-light | rest | light / light | 22, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Input | mobile-dark | rest | dark / dark | 19, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Time Picker | desktop-light | rest | light / light | 12, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Time Picker | desktop-dark | rest | dark / dark | 14, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Time Picker | mobile-light | rest | light / light | 15, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Time Picker | mobile-dark | rest | dark / dark | 17, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| Natural Language Picker | desktop-light | rest | light / - | n/a, n/a | n/a: date-picker has no trigger to open | n/a | n/a: date-picker has no trigger to open | n/a |
| Natural Language Picker | desktop-dark | rest | dark / - | n/a, n/a | n/a: date-picker has no trigger to open | n/a | n/a: date-picker has no trigger to open | n/a |
| Natural Language Picker | mobile-light | rest | light / - | n/a, n/a | n/a: date-picker has no trigger to open | n/a | n/a: date-picker has no trigger to open | n/a |
| Natural Language Picker | mobile-dark | rest | dark / - | n/a, n/a | n/a: date-picker has no trigger to open | n/a | n/a: date-picker has no trigger to open | n/a |
| RTL | desktop-light | rest | light / light | 5, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 9, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| RTL | mobile-light | rest | light / light | 5, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 9, n/a | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open | n/a: date-picker has no trigger to open |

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
| Range Picker | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Picker | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Picker | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Picker | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date of Birth | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date of Birth | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date of Birth | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date of Birth | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Time Picker | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Time Picker | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Time Picker | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Time Picker | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Natural Language Picker | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Natural Language Picker | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Natural Language Picker | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Natural Language Picker | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
