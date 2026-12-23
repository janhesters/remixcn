# Combobox's sizes, states and presses

Captured 2026-12-23T18:47:48.322Z in Chromium 156.0.8078.4, headless, by [`combobox.ts`](../../../batches/1496/combobox.ts). shadcn is deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, before is `ee05e9d85` and after is `c75f8a2b9`. [`looks.json`](looks.json) has every reading.

The names in parentheses are the examples of the Combobox page.

Pictures: desktop light ([states](pairs/desktop-light-states.webp), [lists](pairs/desktop-light-lists.webp), [settings](pairs/desktop-light-settings.webp)); desktop dark ([states](pairs/desktop-dark-states.webp), [lists](pairs/desktop-dark-lists.webp), [settings](pairs/desktop-dark-settings.webp)); mobile light ([states](pairs/mobile-light-states.webp), [lists](pairs/mobile-light-lists.webp), [settings](pairs/mobile-light-settings.webp)); mobile dark ([states](pairs/mobile-dark-states.webp), [lists](pairs/mobile-dark-lists.webp), [settings](pairs/mobile-dark-settings.webp)). Settings shows the build after only.

## What matches now and did not before

| Part | Property | shadcn | Before | After | Window and theme |
| --- | --- | --- | --- | --- | --- |
| toggle while open, under the pointer (lead) | fill | transparent | rgb(245, 245, 245) | transparent | desktop light |
| highlighted description (custom-items) | text | rgb(23, 23, 23) | rgb(115, 115, 115) | rgb(23, 23, 23) | desktop light, mobile light |
| control at rest (multiple, rtl); control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | height | 32px | 36px | 32px | all |
| control at rest (multiple, rtl); control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | padding | 4px | 6px | 4px | all |
| control at rest (multiple, rtl); control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | gap | 4px | 6px | 4px | all |
| control at rest (multiple, rtl) | shadow | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | all |
| chip at rest (multiple, rtl); chip with keyboard focus (multiple, rtl); chip while open (multiple, rtl) | height | 21px | 22px | 21px | all |
| chip at rest (multiple, rtl); chip with keyboard focus (multiple, rtl); chip while open (multiple, rtl) | cursor | default | text | default | all |
| remove at rest (multiple, rtl); remove with keyboard focus (multiple, rtl); remove while open (multiple, rtl) | opacity | 0.5 | 0.7 | 0.5 | all |
| chip's place (multiple, rtl) | from the top | 5.5px | 7px | 5.5px | all |
| chip's place (multiple) | from the left edge | 5px | 7px | 5px | all |
| remove's place (multiple, rtl) | from the top | 4px | 6px | 4px | all |
| control under the pointer (multiple) | height | 32px | 36px | 32px | desktop light, desktop dark |
| control under the pointer (multiple) | padding | 4px | 6px | 4px | desktop light, desktop dark |
| control under the pointer (multiple) | gap | 4px | 6px | 4px | desktop light, desktop dark |
| control under the pointer (multiple) | shadow | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, desktop dark |
| over its toggle (disabled) | cursor | text | default | text | desktop light, desktop dark |
| highlighted description (custom-items) | text | rgb(250, 250, 250) | rgb(161, 161, 161) | rgb(250, 250, 250) | desktop dark, mobile dark |
| control with keyboard focus (popup); trigger with keyboard focus (popup) | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| control while open (popup); trigger while open (popup) | fill | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% | mobile dark |

## What still differs

| Part | Property | shadcn | Before | After | Window and theme |
| --- | --- | --- | --- | --- | --- |
| control at rest (lead, groups, custom-items, clear-button, invalid, disabled); control under the pointer (lead, clear-button, disabled); control with keyboard focus (lead, invalid); control while open (lead, groups, custom-items) | width | 236.2px | 226.19px | 226.19px | desktop light, desktop dark |
| input at rest (lead, groups, custom-items, clear-button, invalid, disabled); input with keyboard focus (lead, invalid); input while open (lead, groups, custom-items) | width | 207px | 197px | 197px | desktop light, desktop dark |
| input at rest (lead, groups, custom-items, clear-button, invalid, disabled); input with keyboard focus (lead, invalid); input while open (lead, groups, custom-items) | padding | 4px 6px 4px 10px | 0px 6px 0px 10px | 0px 6px 0px 10px | all |
| input at rest (lead, groups, custom-items, clear-button, input-group, invalid, disabled); input with keyboard focus (lead, input-group, invalid); input while open (lead, groups, custom-items, input-group) | margin | 0px | -1px 0px | -1px 0px | all |
| input at rest (lead, groups, custom-items, clear-button, input-group, multiple, invalid, disabled, rtl); input with keyboard focus (lead, input-group, multiple, invalid, rtl); input while open (lead, groups, custom-items, input-group, multiple, rtl); toggle while open (lead, groups, custom-items, input-group); item (lead, groups, custom-items, input-group, multiple, popup, rtl); chip at rest (multiple, rtl); remove at rest (multiple, rtl); chip with keyboard focus (multiple, rtl); remove with keyboard focus (multiple, rtl); chip while open (multiple, rtl); remove while open (multiple, rtl); trigger at rest (popup); trigger with keyboard focus (popup); trigger while open (popup) | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| addon at rest (lead, groups, custom-items, clear-button, input-group, invalid, disabled); addon with keyboard focus (lead, input-group, invalid); addon while open (lead, groups, custom-items, input-group) | width | 32px | 27.19px | 27.19px | all |
| addon at rest (lead, groups, custom-items, clear-button, input-group, invalid, disabled); addon with keyboard focus (lead, input-group, invalid); addon while open (lead, groups, custom-items, input-group) | padding | 6px 8px 6px 0px | 6px 3.2px 6px 0px | 6px 3.2px 6px 0px | all |
| addon at rest (lead, groups, custom-items, clear-button, input-group, invalid, disabled); addon with keyboard focus (lead, input-group, invalid); addon while open (lead, groups, custom-items, input-group) | margin | 0px -4.8px 0px 0px | -3px 0px | -3px 0px | all |
| toggle's place (lead, groups, custom-items, input-group, invalid, disabled); clear's place (clear-button) | from the right edge | 4.2px | 4.19px | 4.19px | all |
| toggle under the pointer (lead); toggle while open, under the pointer (lead); clear under the pointer (clear-button); remove under the pointer (multiple); trigger under the pointer (popup) | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light |
| control with keyboard focus (lead, input-group, popup); control while open (lead, groups, custom-items, input-group); trigger with keyboard focus (popup) | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light, mobile light |
| control with keyboard focus (lead, input-group, multiple, popup, rtl); control while open (lead, groups, custom-items, input-group, multiple, rtl); trigger with keyboard focus (popup); search box (popup) | ring | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) | desktop light, mobile light |
| popup (lead, groups, custom-items) | width | 235px | 226.19px | 226.19px | desktop light, desktop dark |
| popup (lead, multiple) | height | 148px | 150px | 150px | all |
| popup (lead, groups, custom-items, input-group, multiple, popup) | margin | 0px | 6px 5px 5px 0px | 6px 5px 5px 0px | all |
| popup (lead, groups, custom-items, input-group, multiple, popup, rtl) | border width | 0px | 1px | 1px | all |
| popup (lead, groups, custom-items, input-group, multiple, popup, rtl) | border | none | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | desktop light, mobile light |
| popup (lead, groups, custom-items, input-group, multiple, popup, rtl) | shadow | rgb(0, 0, 0) at 10% 0px 0px 0px 1px and rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | desktop light, mobile light |
| list (lead, groups, custom-items); no match (lead); separator (groups) | width | 235px | 224.19px | 224.19px | desktop light, desktop dark |
| item (lead, groups, custom-items); highlighted item (lead, groups, custom-items); label (groups) | width | 227px | 216.19px | 216.19px | desktop light, desktop dark |
| popup's place (lead, groups, custom-items) | from the left edge | 1.11px | 0px | 0px | desktop light, desktop dark |
| popup's place (lead, groups, custom-items) | from the right edge | 0.09px | 0px | 0px | desktop light, desktop dark |
| popup (groups, custom-items, input-group) | height | 252px | 254px | 254px | all |
| separator (groups) | border width | 0px | 1px 0px | 1px 0px | all |
| separator (groups) | border | none | rgb(229, 229, 229) | rgb(229, 229, 229) | desktop light, mobile light |
| separator (groups) | fill | rgb(229, 229, 229) | transparent | transparent | desktop light, mobile light |
| popup's place (groups, custom-items, input-group, popup) | side | above | below | below | all |
| popup's place (groups, custom-items, input-group) | away | 5.98px | 6px | 6px | desktop light, desktop dark |
| highlighted description (custom-items) | width | 187px | 176.19px | 176.19px | desktop light, desktop dark |
| control at rest (input-group); control with keyboard focus (input-group); control while open (input-group) | width | 256.2px | 246.19px | 246.19px | desktop light, desktop dark |
| input at rest (input-group); input with keyboard focus (input-group); input while open (input-group) | width | 203px | 193px | 193px | desktop light, desktop dark |
| input at rest (input-group); input with keyboard focus (input-group); input while open (input-group) | padding | 4px 6px | 0px 6px | 0px 6px | all |
| list (input-group) | width | 240px | 238px | 238px | all |
| label (input-group); item (input-group); highlighted item (input-group) | width | 232px | 230px | 230px | all |
| popup's place (input-group) | from the left edge | -2.89px | 0px | 0px | desktop light, desktop dark |
| popup's place (input-group) | from the right edge | 19.09px | 6.19px | 6.19px | desktop light, desktop dark |
| control at rest (multiple, rtl); control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | cursor | default | text | text | all |
| input at rest (multiple); input with keyboard focus (multiple); input while open (multiple) | width | 236px | 233.31px | 239.31px | desktop light, desktop dark |
| chip at rest (multiple); chip with keyboard focus (multiple); chip while open (multiple) | width | 70px | 66.69px | 66.69px | all |
| remove at rest (multiple, rtl); remove with keyboard focus (multiple, rtl); remove while open (multiple, rtl) | padding | 0px | 4px 0px | 4px 0px | all |
| remove at rest (multiple); remove with keyboard focus (multiple); remove while open (multiple) | margin | 0px 0px 0px -4px | -1px 0px -1px -4px | -1.5px 0px -1.5px -4px | all |
| remove's place (multiple) | from the left edge | 51px | 49.69px | 47.69px | all |
| control under the pointer (multiple) | cursor | default | text | text | desktop light, desktop dark |
| remove under the pointer (multiple) | padding | 0px | 4px 0px | 4px 0px | desktop light, desktop dark |
| remove under the pointer (multiple) | margin | 0px 0px 0px -4px | -1px 0px -1px -4px | -1.5px 0px -1.5px -4px | desktop light, desktop dark |
| control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| list (multiple, rtl) | width | 320px | 318px | 318px | desktop light, desktop dark |
| item (multiple, rtl); highlighted item (multiple, rtl) | width | 312px | 310px | 310px | desktop light, desktop dark |
| popup's place (multiple) | away | 6.02px | 6px | 6px | desktop light, desktop dark |
| list (popup) | width | 284px | 282px | 282px | all |
| list (popup) | height | 252px | 250px | 250px | all |
| item (popup); highlighted item (popup); search box (popup) | width | 276px | 274px | 274px | all |
| search box (popup) | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light |
| popup's place (popup) | away | 6.23px | 6px | 6px | desktop light, desktop dark |
| popup's place (popup) | scrolls | 316px | 318px | 318px | all |
| no match (popup) | width | 284px | 282px | 282px | desktop light, desktop dark |
| control with keyboard focus (invalid) | ring | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) | desktop light, mobile light |
| input at rest (disabled) | cursor | not-allowed | default | default | all |
| input at rest (rtl); input with keyboard focus (rtl); input while open (rtl) | width | 225px | 220px | 226px | desktop light, desktop dark |
| chip at rest (rtl); chip with keyboard focus (rtl); chip while open (rtl) | width | 81px | 80px | 80px | all |
| remove at rest (rtl); remove with keyboard focus (rtl); remove while open (rtl) | margin | 0px -4px 0px 0px | -1px -4px -1px 0px | -1.5px -4px -1.5px 0px | all |
| chip's place (rtl); remove's place (rtl) | from the left edge | 234px | 233px | 235px | desktop light, desktop dark |
| popup (rtl) | height | 176px | 178px | 178px | all |
| popup (rtl) | margin | 0px | 6px 0px 5px 5px | 6px 0px 5px 5px | all |
| popup's place (rtl) | away | 5.77px | 6px | 6px | desktop light, desktop dark |
| control with keyboard focus (lead, input-group, popup); control while open (lead, groups, custom-items, input-group); trigger with keyboard focus (popup) | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark, mobile dark |
| control with keyboard focus (lead, input-group, multiple, popup, rtl); control while open (lead, groups, custom-items, input-group, multiple, rtl); trigger with keyboard focus (popup); search box (popup) | ring | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | desktop dark, mobile dark |
| toggle while open, under the pointer (lead) | fill | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | transparent | desktop dark |
| popup (lead, groups, custom-items, input-group, multiple, popup, rtl) | border | none | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | desktop dark, mobile dark |
| popup (lead, groups, custom-items, input-group, multiple, popup, rtl) | shadow | rgb(245, 245, 245) at 10% 0px 0px 0px 1px and rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | desktop dark, mobile dark |
| highlighted item (lead, groups, custom-items, input-group, multiple, popup, rtl) | fill | rgb(64, 64, 64) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark, mobile dark |
| separator (groups) | border | none | rgb(245, 255, 255) at 10% | rgb(245, 255, 255) at 10% | desktop dark, mobile dark |
| separator (groups) | fill | rgb(245, 255, 255) at 10% | transparent | transparent | desktop dark, mobile dark |
| control with keyboard focus (multiple, rtl); control while open (multiple, rtl) | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| search box (popup) | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark |
| control with keyboard focus (invalid) | ring | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) | desktop dark, mobile dark |
| control at rest (lead, groups, custom-items, clear-button, invalid, disabled); control with keyboard focus (lead, invalid); control while open (lead, groups, custom-items) | width | 260px | 252.19px | 252.19px | mobile light, mobile dark |
| input at rest (lead, groups, custom-items, clear-button, invalid, disabled); input with keyboard focus (lead, invalid); input while open (lead, groups, custom-items) | width | 230.8px | 223px | 223px | mobile light, mobile dark |
| popup (lead, groups, custom-items) | width | 259px | 252.19px | 252.19px | mobile light, mobile dark |
| list (lead, groups, custom-items); no match (lead); separator (groups) | width | 259px | 250.19px | 250.19px | mobile light, mobile dark |
| item (lead, groups, custom-items); highlighted item (lead, groups, custom-items); label (groups) | width | 251px | 242.19px | 242.19px | mobile light, mobile dark |
| popup's place (lead) | away | 6.13px | 6px | 6px | mobile light, mobile dark |
| popup's place (lead, groups, custom-items) | from the left edge | 1px | 0px | 0px | mobile light, mobile dark |
| popup's place (groups) | away | 5.8px | 6px | 6px | mobile light, mobile dark |
| highlighted description (custom-items) | width | 211px | 202.19px | 202.19px | mobile light, mobile dark |
| popup's place (custom-items) | away | 5.91px | 6px | 6px | mobile light, mobile dark |
| control at rest (input-group); control with keyboard focus (input-group); control while open (input-group) | width | 260px | 256px | 256px | mobile light, mobile dark |
| input at rest (input-group); input with keyboard focus (input-group); input while open (input-group) | width | 206.8px | 202.81px | 202.81px | mobile light, mobile dark |
| popup's place (input-group, multiple) | away | 5.92px | 6px | 6px | mobile light, mobile dark |
| popup's place (input-group) | from the left edge | -3px | 0px | 0px | mobile light, mobile dark |
| popup's place (input-group) | from the right edge | 23px | 16px | 16px | mobile light, mobile dark |
| input at rest (multiple); input with keyboard focus (multiple); input while open (multiple) | width | 176px | 173.31px | 179.31px | mobile light, mobile dark |
| list (multiple, rtl) | width | 260px | 258px | 258px | mobile light, mobile dark |
| item (multiple, rtl); highlighted item (multiple, rtl) | width | 252px | 250px | 250px | mobile light, mobile dark |
| popup (popup) | ring | 1px rgb(161, 161, 161) at 50% | none | none | mobile light |
| search box (popup) | border | rgb(229, 229, 229) at 30% | rgb(161, 161, 161) | rgb(161, 161, 161) | mobile light |
| popup's place (popup) | away | 6.16px | 6px | 6px | mobile light, mobile dark |
| input at rest (rtl); input with keyboard focus (rtl); input while open (rtl) | width | 165px | 160px | 166px | mobile light, mobile dark |
| chip's place (rtl); remove's place (rtl) | from the left edge | 174px | 173px | 175px | mobile light, mobile dark |
| popup's place (rtl) | away | 5.72px | 6px | 6px | mobile light, mobile dark |
| popup (popup) | ring | 1px rgb(116, 116, 116) at 50% | none | none | mobile dark |
| search box (popup) | border | rgb(255, 255, 255) at 4% | rgb(115, 115, 115) | rgb(115, 115, 115) | mobile dark |

- popup, input while open: only on RemixCN
- popup, no match: only on RemixCN

## Presses

| What | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop: lead's input, area that takes a press | 207 × 32.5px | 197 × 32.5px | 197 × 32.5px |
| desktop: clicks just inside the 4 edges of lead's input that open the list | 4 | 4 | 4 |
| desktop: lead's toggle, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |
| desktop: clicks just inside the 4 edges of lead's toggle that open the list | 4 | 4 | 4 |
| desktop: popup's trigger, area that takes a press | 256.5 × 32.5px | 256.5 × 32.5px | 256.5 × 32.5px |
| desktop: clicks just inside the 4 edges of popup's trigger that open the list | 4 | 4 | 4 |
| desktop: lead's item, area that takes a press | 227.5 × 28px | 217 × 28px | 217 × 28px |
| desktop: clicks just inside an item's 4 edges that choose it | 4 | 4 | 4 |
| desktop: multiple's remove button, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |
| desktop: clear-button's clear button, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |
| mobile: lead's input, area that takes a press | 230.5 × 32.5px | 223 × 32.5px | 223 × 32.5px |
| mobile: taps just inside the 4 edges of lead's input that open the list | 4 | 4 | 4 |
| mobile: lead's toggle, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |
| mobile: taps just inside the 4 edges of lead's toggle that open the list | 4 | 4 | 4 |
| mobile: popup's trigger, area that takes a press | 256.5 × 32.5px | 256.5 × 32.5px | 256.5 × 32.5px |
| mobile: taps just inside the 4 edges of popup's trigger that open the list | 4 | 4 | 4 |
| mobile: lead's item, area that takes a press | 251.5 × 28px | 243 × 28px | 243 × 28px |
| mobile: taps just inside an item's 4 edges that choose it | 4 | 4 | 4 |
| mobile: multiple's remove button, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |
| mobile: clear-button's clear button, area that takes a press | 24.5 × 24.5px | 24.5 × 24.5px | 24.5 × 24.5px |

## The build after, by what the reader asks for

On the desktop, where a setting changes something.

| Part | Theme | Property | Default | More contrast | Forced colors | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- |
| lead, control at rest | light | border | rgb(229, 229, 229) | rgb(134, 134, 134) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| lead, control at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, input at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, toggle at rest | light | border | none | none | rgb(0, 0, 0) | none |
| lead, toggle at rest | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| lead, addon at rest | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| lead, control with keyboard focus | light | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(0, 0, 0) | rgb(161, 161, 161) |
| lead, control with keyboard focus | light | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(0, 0, 0) | 2px rgb(161, 161, 161) |
| lead, control with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, input with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, toggle with keyboard focus | light | border | none | none | rgb(0, 0, 0) | none |
| lead, toggle with keyboard focus | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| lead, addon with keyboard focus | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| lead, popup | light | border | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | rgb(0, 0, 0) | rgb(10, 10, 10) at 10% |
| lead, popup | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, list | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| lead, item | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, control at rest | light | border | rgb(229, 229, 229) | rgb(134, 134, 134) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| multiple, control at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, control at rest | light | height | 32px | 32px | 33px | 32px |
| multiple, input at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, chip at rest | light | border | none | none | rgb(0, 0, 0) | none |
| multiple, chip at rest | light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) |
| multiple, chip at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, chip at rest | light | height | 21px | 21px | 23px | 21px |
| multiple, remove at rest | light | border | none | none | rgb(0, 0, 0) | none |
| multiple, remove at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, remove at rest | light | opacity | 0.5 | 0.7 | 0.5 | 0.5 |
| multiple, control with keyboard focus | light | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(0, 0, 0) | rgb(161, 161, 161) |
| multiple, control with keyboard focus | light | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(0, 0, 0) | 2px rgb(161, 161, 161) |
| multiple, control with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, control with keyboard focus | light | height | 32px | 32px | 33px | 32px |
| multiple, input with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, chip with keyboard focus | light | border | none | none | rgb(0, 0, 0) | none |
| multiple, chip with keyboard focus | light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) |
| multiple, chip with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, chip with keyboard focus | light | height | 21px | 21px | 23px | 21px |
| multiple, remove with keyboard focus | light | border | none | none | rgb(0, 0, 0) | none |
| multiple, remove with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, remove with keyboard focus | light | opacity | 0.5 | 0.7 | 0.5 | 0.5 |
| multiple, popup | light | border | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | rgb(0, 0, 0) | rgb(10, 10, 10) at 10% |
| multiple, popup | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, list | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, item | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| multiple, highlighted item | light | ring | none | none | 2px rgb(5, 0, 73) at 80% | none |
| multiple, highlighted item | light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) |
| multiple, highlighted item | light | text | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| popup, control at rest | light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| popup, control at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, trigger at rest | light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| popup, trigger at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, control with keyboard focus | light | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(5, 0, 73) at 80% | rgb(161, 161, 161) |
| popup, control with keyboard focus | light | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(5, 0, 73) at 80% | 2px rgb(161, 161, 161) |
| popup, control with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, trigger with keyboard focus | light | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(5, 0, 73) at 80% | rgb(161, 161, 161) |
| popup, trigger with keyboard focus | light | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(5, 0, 73) at 80% | 2px rgb(161, 161, 161) |
| popup, trigger with keyboard focus | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, popup | light | border | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | rgb(0, 0, 0) | rgb(10, 10, 10) at 10% |
| popup, popup | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, list | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, item | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| popup, highlighted item | light | ring | none | none | 2px rgb(5, 0, 73) at 80% | none |
| popup, highlighted item | light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) |
| popup, highlighted item | light | text | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| popup, search box | light | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(0, 0, 0) | rgb(161, 161, 161) |
| popup, search box | light | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(0, 0, 0) | 2px rgb(161, 161, 161) |
| popup, search box | light | fill | rgb(229, 229, 229) at 30% | rgb(245, 245, 245) | rgb(255, 255, 255) at 30% | rgb(229, 229, 229) at 30% |
| popup, search box | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| disabled, control at rest | light | border | rgb(229, 229, 229) | rgb(134, 134, 134) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| disabled, control at rest | light | fill | rgb(229, 229, 229) at 50% | rgb(133, 133, 133) at 50% | rgb(255, 255, 255) at 50% | rgb(229, 229, 229) at 50% |
| disabled, control at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| disabled, input at rest | light | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(96, 0, 0) | rgb(10, 10, 10) |
| disabled, toggle at rest | light | border | none | none | rgb(96, 0, 0) | none |
| disabled, toggle at rest | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(96, 0, 0) | rgb(115, 115, 115) |
| disabled, addon at rest | light | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| lead, control at rest | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(255, 255, 255) at 15% |
| lead, control at rest | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| lead, control at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, input at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, toggle at rest | dark | border | none | none | rgb(255, 255, 255) | none |
| lead, toggle at rest | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(255, 255, 255) | rgb(161, 161, 161) |
| lead, addon at rest | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(255, 255, 255) | rgb(161, 161, 161) |
| lead, control with keyboard focus | dark | border | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(115, 115, 115) |
| lead, control with keyboard focus | dark | ring | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | 2px rgb(255, 255, 255) | 2px rgb(115, 115, 115) |
| lead, control with keyboard focus | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| lead, control with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, input with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, toggle with keyboard focus | dark | border | none | none | rgb(255, 255, 255) | none |
| lead, toggle with keyboard focus | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(255, 255, 255) | rgb(161, 161, 161) |
| lead, addon with keyboard focus | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(255, 255, 255) | rgb(161, 161, 161) |
| lead, popup | dark | border | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | rgb(255, 255, 255) | rgb(245, 245, 245) at 10% |
| lead, popup | dark | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| lead, popup | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, list | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| lead, highlighted item | dark | ring | none | none | 2px rgb(0, 230, 255) at 80% | none |
| lead, highlighted item | dark | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(0, 0, 0) | rgb(38, 38, 38) |
| lead, highlighted item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, control at rest | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(255, 255, 255) at 15% |
| multiple, control at rest | dark | fill | rgb(255, 255, 255) at 4% | rgb(114, 114, 114) at 15% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| multiple, control at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, control at rest | dark | height | 32px | 32px | 33px | 32px |
| multiple, input at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, chip at rest | dark | border | none | none | rgb(255, 255, 255) | none |
| multiple, chip at rest | dark | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(0, 0, 0) | rgb(38, 38, 38) |
| multiple, chip at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, chip at rest | dark | height | 21px | 21px | 23px | 21px |
| multiple, remove at rest | dark | border | none | none | rgb(255, 255, 255) | none |
| multiple, remove at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, remove at rest | dark | opacity | 0.5 | 0.7 | 0.5 | 0.5 |
| multiple, control with keyboard focus | dark | border | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(115, 115, 115) |
| multiple, control with keyboard focus | dark | ring | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | 2px rgb(255, 255, 255) | 2px rgb(115, 115, 115) |
| multiple, control with keyboard focus | dark | fill | rgb(255, 255, 255) at 4% | rgb(114, 114, 114) at 15% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| multiple, control with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, control with keyboard focus | dark | height | 32px | 32px | 33px | 32px |
| multiple, input with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, chip with keyboard focus | dark | border | none | none | rgb(255, 255, 255) | none |
| multiple, chip with keyboard focus | dark | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(0, 0, 0) | rgb(38, 38, 38) |
| multiple, chip with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, chip with keyboard focus | dark | height | 21px | 21px | 23px | 21px |
| multiple, remove with keyboard focus | dark | border | none | none | rgb(255, 255, 255) | none |
| multiple, remove with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, remove with keyboard focus | dark | opacity | 0.5 | 0.7 | 0.5 | 0.5 |
| multiple, popup | dark | border | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | rgb(255, 255, 255) | rgb(245, 245, 245) at 10% |
| multiple, popup | dark | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| multiple, popup | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, list | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| multiple, highlighted item | dark | ring | none | none | 2px rgb(0, 230, 255) at 80% | none |
| multiple, highlighted item | dark | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(0, 0, 0) | rgb(38, 38, 38) |
| multiple, highlighted item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, control at rest | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(255, 255, 255) at 15% |
| popup, control at rest | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| popup, control at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, trigger at rest | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(255, 255, 255) at 15% |
| popup, trigger at rest | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| popup, trigger at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, control with keyboard focus | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(0, 230, 255) at 80% | rgb(255, 255, 255) at 15% |
| popup, control with keyboard focus | dark | ring | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | 2px rgb(0, 230, 255) at 80% | 2px rgb(115, 115, 115) |
| popup, control with keyboard focus | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| popup, control with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, trigger with keyboard focus | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(0, 230, 255) at 80% | rgb(255, 255, 255) at 15% |
| popup, trigger with keyboard focus | dark | ring | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | 2px rgb(0, 230, 255) at 80% | 2px rgb(115, 115, 115) |
| popup, trigger with keyboard focus | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| popup, trigger with keyboard focus | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, popup | dark | border | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | rgb(255, 255, 255) | rgb(245, 245, 245) at 10% |
| popup, popup | dark | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| popup, popup | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, list | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, highlighted item | dark | ring | none | none | 2px rgb(0, 230, 255) at 80% | none |
| popup, highlighted item | dark | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(0, 0, 0) | rgb(38, 38, 38) |
| popup, highlighted item | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| popup, search box | dark | border | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(115, 115, 115) |
| popup, search box | dark | ring | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | 2px rgb(255, 255, 255) | 2px rgb(115, 115, 115) |
| popup, search box | dark | fill | rgb(255, 255, 255) at 4% | rgb(116, 116, 116) at 30% | rgb(0, 0, 0) at 4% | rgb(255, 255, 255) at 4% |
| popup, search box | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| disabled, control at rest | dark | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) | rgb(255, 255, 255) at 15% |
| disabled, control at rest | dark | fill | rgb(255, 255, 255) at 12% | rgb(115, 115, 115) at 80% | rgb(0, 0, 0) at 12% | rgb(255, 255, 255) at 12% |
| disabled, control at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(255, 255, 255) | rgb(250, 250, 250) |
| disabled, input at rest | dark | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(63, 242, 63) | rgb(250, 250, 250) |
| disabled, toggle at rest | dark | border | none | none | rgb(63, 242, 63) | none |
| disabled, toggle at rest | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(63, 242, 63) | rgb(161, 161, 161) |
| disabled, addon at rest | dark | text | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(255, 255, 255) | rgb(161, 161, 161) |
