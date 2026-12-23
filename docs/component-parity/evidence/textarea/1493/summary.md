# Textarea beside shadcn's Nova, before and after #1493

Captured 2026-12-23T12:35:46.897Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/textarea-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 50ad1aae5. After: 1d12526ab.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| placeholder, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| placeholder, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| five lines, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| five lines, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| six rows, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| six rows, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| read-only, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| read-only, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| disabled, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| disabled, empty, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, empty, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, disabled, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| right to left, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| right to left, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| read-only, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| read-only, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| read-only, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| value, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| invalid, focus: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| read-only, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| read-only, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| value, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| invalid, focus: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| read-only, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| read-only, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Pixels painted differently from Nova, at rest

The same words in the same font, at two device pixels per CSS pixel.

| Textarea | Size and theme | Before | After |
| --- | --- | --- | --- |
| disabled | desktop dark | 0 of 83968 | 0 of 83968 |
| disabled | desktop light | 41 of 83968 | 0 of 83968 |
| disabled, empty | desktop dark, mobile dark | 0 of 83968 | 0 of 83968 |
| disabled, empty | desktop light, mobile light | 41 of 83968 | 0 of 83968 |
| disabled | mobile dark | 0 of 86592 | 0 of 86592 |
| disabled | mobile light | 41 of 86592 | 0 of 86592 |
| five lines | desktop dark | 0 of 154816 | 0 of 154816 |
| five lines | desktop light | 84 of 154816 | 0 of 154816 |
| five lines | mobile dark | 0 of 181056 | 0 of 181056 |
| five lines | mobile light | 84 of 181056 | 0 of 181056 |
| invalid | desktop light, desktop dark | 0 of 83968 | 0 of 83968 |
| invalid, disabled | desktop light, desktop dark | 0 of 83968 | 0 of 83968 |
| invalid, disabled | mobile light, mobile dark | 0 of 86592 | 0 of 86592 |
| invalid | mobile light, mobile dark | 0 of 86592 | 0 of 86592 |
| placeholder | desktop dark, mobile dark | 0 of 83968 | 0 of 83968 |
| placeholder | desktop light, mobile light | 84 of 83968 | 0 of 83968 |
| read-only | desktop dark | 0 of 83968 | 0 of 83968 |
| read-only | desktop light | 84 of 83968 | 0 of 83968 |
| read-only | mobile dark | 0 of 86592 | 0 of 86592 |
| read-only | mobile light | 84 of 86592 | 0 of 86592 |
| right to left | desktop dark, mobile dark | 0 of 83968 | 0 of 83968 |
| right to left | desktop light, mobile light | 84 of 83968 | 0 of 83968 |
| six rows | desktop dark | 0 of 83968 | 0 of 83968 |
| six rows | desktop light | 84 of 83968 | 0 of 83968 |
| six rows | mobile dark | 0 of 86592 | 0 of 86592 |
| six rows | mobile light | 84 of 86592 | 0 of 86592 |
| value | desktop dark | 0 of 83968 | 0 of 83968 |
| value | desktop light | 84 of 83968 | 0 of 83968 |
| value | mobile dark | 0 of 86592 | 0 of 86592 |
| value | mobile light | 84 of 86592 | 0 of 86592 |

## Presses and keys

Clicks and taps land on the middle and one pixel inside each edge. The mouse drags the corner handle.

| Textarea | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled: clicks | desktop light, desktop dark | 0 of 5 focus it | 0 of 5 focus it | 0 of 5 focus it |
| disabled: taps | mobile light, mobile dark | 0 of 5 focus it | 0 of 5 focus it | 0 of 5 focus it |
| invalid: clicks | desktop light, desktop dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |
| invalid: dragged by its corner | desktop light, desktop dark | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up |
| invalid: taps | mobile light, mobile dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |
| placeholder: Tab moves on to | all | value | value | value |
| placeholder: typed with Enter between lines | desktop light, desktop dark | "Hello 123\nmore\nmore\nmore\nmore", 64px to 118px | "Hello 123\nmore\nmore\nmore\nmore", 64px to 118px | "Hello 123\nmore\nmore\nmore\nmore", 64px to 118px |
| placeholder: typed with Enter between lines | mobile light, mobile dark | "Hello 123\nmore\nmore\nmore\nmore", 64px to 138px | "Hello 123\nmore\nmore\nmore\nmore", 64px to 138px | "Hello 123\nmore\nmore\nmore\nmore", 64px to 138px |
| read-only: clicks | desktop light, desktop dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |
| read-only: taps | mobile light, mobile dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |
| read-only: typed text | all | ignored | ignored | ignored |
| value: clicks | desktop light, desktop dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |
| value: dragged by its corner | desktop light, desktop dark | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up | 328 × 104px after 40px down and 60px to the side, 328 × 64px after 300px up |
| value: taps | mobile light, mobile dark | 5 of 5 focus it | 5 of 5 focus it | 5 of 5 focus it |

## Larger text

| Textarea | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Text at 32px | all | 162px tall | 162px tall | 162px tall |

## In forced colors

| Textarea | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled | desktop dark, mobile dark | border 1px rgb(63, 242, 63), outline none | border 1px rgb(63, 242, 63), outline none | border 1px rgb(63, 242, 63), outline none |
| disabled | desktop light, mobile light | border 1px rgb(96, 0, 0), outline none | border 1px rgb(96, 0, 0), outline none | border 1px rgb(96, 0, 0), outline none |
| invalid | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| invalid | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |
| value, focused | desktop dark, mobile dark | border 1px rgb(0, 230, 255) at 80%, outline none | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% |
| value, focused | desktop light, mobile light | border 1px rgb(5, 0, 73) at 80%, outline none | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% |

## The docs page's examples

| Example: part | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button: A field's gap | all | none | none | none |
| button: Buttons | all | 32px | 32px | 32px |
| button: Shadow | all | none | small | none |
| button: Textarea | all | 64px | 64px | 64px |
| disabled: A field's gap | all | 8px | 12px | 12px |
| disabled: Buttons | all | none | none | none |
| disabled: Shadow | all | none | small | none |
| disabled: Textarea | all | 64px | 64px | 64px |
| field: A field's gap | all | 8px | 12px | 12px |
| field: Buttons | all | none | none | none |
| field: Shadow | all | none | small | none |
| field: Textarea | all | 64px | 64px | 64px |
| invalid: A field's gap | all | 8px | 12px | 12px |
| invalid: Buttons | all | none | none | none |
| invalid: Shadow | all | none | none | none |
| invalid: Textarea | all | 64px | 64px | 64px |
| lead: A field's gap | all | none | none | none |
| lead: Buttons | all | none | none | none |
| lead: Shadow | all | none | small | none |
| lead: Textarea | all | 64px | 64px | 64px |
| rtl: A field's gap | all | 8px | 12px | 12px |
| rtl: Buttons | all | none | none | none |
| rtl: Shadow | all | none | small | none |
| rtl: Textarea | all | 64px | 64px | 64px |

## In a native form

| Textarea | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| In a form | all | valid false while a required one is empty, then true; sends note=Changed&reason=Late; resets to Paid | valid false while a required one is empty, then true; sends note=Changed&reason=Late; resets to Paid | valid false while a required one is empty, then true; sends note=Changed&reason=Late; resets to Paid |

## With more contrast

| Textarea | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| disabled: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| invalid: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) |
| invalid: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(225, 0, 0) | 1px rgb(225, 0, 0) |
| value: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| value: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |

## Every component page with a textarea (row 25)

The heights of the textareas each docs page shows, also in the popups its examples open, in the light theme.

| Page | Window | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button-group | desktop | 1 at textarea 64px | 1 at textarea 64px with a shadow | 1 at textarea 64px |
| button-group | mobile | 1 at textarea 64px | 1 at textarea 64px with a shadow | 1 at textarea 64px |
| field | desktop | 3 at textarea 64px | 5 at textarea 64px with a shadow | 5 at textarea 64px |
| field | mobile | 2 at textarea 64px and 1 at textarea 66px | 5 at textarea 64px with a shadow | 5 at textarea 64px |
| input-group | desktop | 1 at input-group-control 200px and 5 at input-group-control 64px and 1 at plain textarea 20px | 2 at input-group-control 100px and 1 at input-group-control 192px and 1 at input-group-control 200px and 11 at input-group-control 64px and 1 at textarea 64px with a shadow | 2 at input-group-control 100px and 1 at input-group-control 192px and 1 at input-group-control 200px and 11 at input-group-control 64px and 1 at textarea 64px |
| input-group | mobile | 1 at input-group-control 200px and 5 at input-group-control 64px and 1 at plain textarea 20px | 2 at input-group-control 100px and 1 at input-group-control 192px and 1 at input-group-control 200px and 11 at input-group-control 64px and 1 at textarea 64px with a shadow | 2 at input-group-control 100px and 1 at input-group-control 192px and 1 at input-group-control 200px and 11 at input-group-control 64px and 1 at textarea 64px |
| label | desktop | 1 at textarea 64px | 2 at textarea 64px with a shadow | 2 at textarea 64px |
| label | mobile | 1 at textarea 64px | 2 at textarea 64px with a shadow | 2 at textarea 64px |
| textarea | desktop | 6 at textarea 64px | 1 at textarea 64px and 7 at textarea 64px with a shadow | 8 at textarea 64px |
| textarea | mobile | 6 at textarea 64px | 1 at textarea 64px and 7 at textarea 64px with a shadow | 8 at textarea 64px |
