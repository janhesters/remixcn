# input-otp: capture summary

Captured 2026-12-04T00:35:58.028Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture input-otp`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/input-otp, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4753/docs/components/input-otp/, 6054975f, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | InputOTPDemo |  |
| Pattern | #pattern | InputOTPDigitsOnly |  |
| Separator | #separator | InputOTPWithSeparator |  |
| Disabled | #disabled | InputOTPDisabled |  |
| Controlled | #controlled | InputOTPControlled |  |
| Invalid | #invalid | InputOTPInvalid |  |
| Four Digits | #four-digits | InputOTPFourDigits |  |
| Alphanumeric | #alphanumeric | InputOTPAlphanumeric |  |
| Form | #form | InputOTPForm |  |
| RTL | #rtl | InputOTPRtl |  |
| Simple | None | InputOTPSimple |  |
| Masked | None | InputOTPMasked |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Pattern | desktop | no | yes | no | yes |
| Pattern | mobile | no | yes | no | yes |
| Separator | desktop | no | no | no | yes |
| Separator | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Controlled | desktop | no | no | no | yes |
| Controlled | mobile | no | no | no | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| Four Digits | desktop | no | no | no | yes |
| Four Digits | mobile | no | no | no | yes |
| Alphanumeric | desktop | no | no | no | yes |
| Alphanumeric | mobile | no | no | no | yes |
| Form | desktop | no | no | no | yes |
| Form | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Simple | desktop | n/a | n/a | n/a | n/a |
| Simple | mobile | n/a | n/a | n/a | n/a |
| Masked | desktop | n/a | n/a | n/a | n/a |
| Masked | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 26, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 26, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Pattern | desktop-light | [rest](pairs/pattern-desktop-light-rest.webp) | light / light | 36, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Pattern | desktop-dark | [rest](pairs/pattern-desktop-dark-rest.webp) | dark / dark | 33, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Pattern | mobile-light | [rest](pairs/pattern-mobile-light-rest.webp) | light / light | 36, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Pattern | mobile-dark | [rest](pairs/pattern-mobile-dark-rest.webp) | dark / dark | 33, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Separator | desktop-light | [rest](pairs/separator-desktop-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Separator | desktop-dark | [rest](pairs/separator-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Separator | mobile-light | [rest](pairs/separator-mobile-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Separator | mobile-dark | [rest](pairs/separator-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | light / light | 33, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | light / light | 33, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Invalid | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | light / light | 40, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Invalid | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | dark / dark | 38, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Invalid | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | light / light | 40, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Invalid | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | dark / dark | 38, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Four Digits | desktop-light | [rest](pairs/four-digits-desktop-light-rest.webp) | light / light | 26, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Four Digits | desktop-dark | [rest](pairs/four-digits-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Four Digits | mobile-light | [rest](pairs/four-digits-mobile-light-rest.webp) | light / light | 26, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Four Digits | mobile-dark | [rest](pairs/four-digits-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Alphanumeric | desktop-light | [rest](pairs/alphanumeric-desktop-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Alphanumeric | desktop-dark | [rest](pairs/alphanumeric-desktop-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Alphanumeric | mobile-light | [rest](pairs/alphanumeric-mobile-light-rest.webp) | light / light | 31, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Alphanumeric | mobile-dark | [rest](pairs/alphanumeric-mobile-dark-rest.webp) | dark / dark | 28, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Form | desktop-light | [rest](pairs/form-desktop-light-rest.webp) | light / light | 46, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Form | desktop-dark | [rest](pairs/form-desktop-dark-rest.webp) | dark / dark | 45, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Form | mobile-light | [rest](pairs/form-mobile-light-rest.webp) | light / light | 48, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Form | mobile-dark | [rest](pairs/form-mobile-dark-rest.webp) | dark / dark | 47, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 35, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 32, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 37, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open | n/a: input-otp has no trigger to open |
| Simple | desktop-light | [rest](pairs/simple-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Simple | desktop-dark | [rest](pairs/simple-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Simple | mobile-light | [rest](pairs/simple-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Simple | mobile-dark | [rest](pairs/simple-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Masked | desktop-light | [rest](pairs/masked-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Masked | desktop-dark | [rest](pairs/masked-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Masked | mobile-light | [rest](pairs/masked-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |
| Masked | mobile-dark | [rest](pairs/masked-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: input-otp has no trigger to open | n/a | n/a: input-otp has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Pattern | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Pattern | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Pattern | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Pattern | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Four Digits | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Four Digits | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Four Digits | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Four Digits | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alphanumeric | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alphanumeric | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alphanumeric | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alphanumeric | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Simple | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Simple | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Masked | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Masked | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Masked | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Masked | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
