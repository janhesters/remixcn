# Input OTP beside shadcn's Nova, before and after #1497

Captured 2026-12-23T15:47:16.560Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/input-otp, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: e5aedfb51. After: a99250ccd.

## Changed, and the same as Nova now

| Code: part | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Lead: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Lead: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Lead: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Lead: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Lead: cursor a slot inherits | all | text | auto | text |
| Lead: area that takes a press | all | 6369 px² | 8029 px² | 6369 px² |
| Pattern: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Pattern: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Pattern: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Pattern: cursor a slot inherits | all | text | auto | text |
| Pattern: area that takes a press | all | 6369 px² | 8029 px² | 6369 px² |
| Separator: whole code | all | 224px × 32px | 280px × 36px | 224px × 32px |
| Separator: groups | all | 64px × 32px | 72px × 36px | 64px × 32px |
| Separator: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Separator: room between groups | all | 16px | 32px | 16px |
| Separator: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Separator: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Separator: cursor a slot inherits | all | text | auto | text |
| Separator: area that takes a press | all | 7425 px² | 10397 px² | 7425 px² |
| Disabled: whole code | all | 208px × 32px | 248px × 36px | 208px × 32px |
| Disabled: groups | all | 96px × 32px | 108px × 36px | 96px × 32px |
| Disabled: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Disabled: room between groups | all | 16px | 32px | 16px |
| Disabled: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Disabled: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Disabled: cursor a slot inherits | all | default | auto | default |
| Disabled: area that takes a press | all | 6897 px² | 9213 px² | 6897 px² |
| Controlled: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Controlled: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Controlled: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Controlled: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Controlled: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Controlled: cursor a slot inherits | all | text | auto | text |
| Controlled: area that takes a press | all | 6369 px² | 8029 px² | 6369 px² |
| Invalid: whole code | all | 224px × 32px | 280px × 36px | 224px × 32px |
| Invalid: groups | all | 64px × 32px | 72px × 36px | 64px × 32px |
| Invalid: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Invalid: room between groups | all | 16px | 32px | 16px |
| Invalid: each group's first slot, border top \| right \| bottom \| left | desktop light, mobile light | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(229, 229, 229) | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) |
| Invalid: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Invalid: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Invalid: cursor a slot inherits | all | text | auto | text |
| Invalid: area that takes a press | all | 7425 px² | 10397 px² | 7425 px² |
| Four Digits: whole code | all | 128px × 32px | 144px × 36px | 128px × 32px |
| Four Digits: groups | all | 128px × 32px | 144px × 36px | 128px × 32px |
| Four Digits: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Four Digits: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Four Digits: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Four Digits: cursor a slot inherits | all | text | auto | text |
| Four Digits: area that takes a press | all | 4257 px² | 5365 px² | 4257 px² |
| Alphanumeric: whole code | all | 208px × 32px | 248px × 36px | 208px × 32px |
| Alphanumeric: groups | all | 96px × 32px | 108px × 36px | 96px × 32px |
| Alphanumeric: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Alphanumeric: room between groups | all | 16px | 32px | 16px |
| Alphanumeric: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Alphanumeric: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Alphanumeric: cursor a slot inherits | all | text | auto | text |
| Alphanumeric: area that takes a press | all | 6897 px² | 9213 px² | 6897 px² |
| Form: groups | all | 132px × 48px | 128px × 48px | 132px × 48px |
| Form: slots | all | 44px × 48px | 42.66px × 48px and 42.67px × 48px | 44px × 48px |
| Form: room between groups | all | 40px | 48px | 40px |
| Form: text | all | 20px / 28px | 20px / 28.5714px | 20px / 28px |
| Form: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Form: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Form: cursor a slot inherits | all | text | auto | text |
| Form: dash | all | 24px | 16px | 24px |
| RTL: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| RTL: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| RTL: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| RTL: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| RTL: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| RTL: cursor a slot inherits | all | text | auto | text |
| RTL: area that takes a press | all | 6369 px² | 8029 px² | 6369 px² |
| Pattern, focused: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, focused: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, focused: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Pattern, focused: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Pattern, focused: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Pattern, focused: cursor a slot inherits | all | text | auto | text |
| Pattern, focused: caret | all | 1px × 16px, 15.5px from the left, 8px from the top, blinks every 1.25s | 1px × 16px, 18px from the left, 10px from the top, blinks every 1s | 1px × 16px, 15.5px from the left, 8px from the top, blinks every 1.25s |
| Pattern, 123 typed: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, 123 typed: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, 123 typed: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Pattern, 123 typed: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Pattern, 123 typed: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Pattern, 123 typed: cursor a slot inherits | all | text | auto | text |
| Pattern, 123 typed: caret | all | 1px × 16px, 15px from the left, 8px from the top, blinks every 1.25s | 1px × 16px, 17.5px from the left, 10px from the top, blinks every 1s | 1px × 16px, 15px from the left, 8px from the top, blinks every 1.25s |
| Pattern, 123456 typed: whole code | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, 123456 typed: groups | all | 192px × 32px | 216px × 36px | 192px × 32px |
| Pattern, 123456 typed: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Pattern, 123456 typed: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Pattern, 123456 typed: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Pattern, 123456 typed: cursor a slot inherits | all | text | auto | text |
| Invalid, focused: whole code | all | 224px × 32px | 280px × 36px | 224px × 32px |
| Invalid, focused: groups | all | 64px × 32px | 72px × 36px | 64px × 32px |
| Invalid, focused: slots | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Invalid, focused: room between groups | all | 16px | 32px | 16px |
| Invalid, focused: each group's first slot, border top \| right \| bottom \| left | desktop light, mobile light | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(229, 229, 229) | 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) \| 1px rgb(231, 0, 11) |
| Invalid, focused: shadow of a slot | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| Invalid, focused: color changes | all | color, border-color over 0.15s | color, border-color and shadow over 0.15s | color, border-color over 0.15s |
| Invalid, focused: cursor a slot inherits | all | text | auto | text |
| Invalid: each group's first slot, border top \| right \| bottom \| left | desktop dark, mobile dark | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) |
| Invalid, focused: each group's first slot, border top \| right \| bottom \| left | desktop dark, mobile dark | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) \| 1px rgb(255, 100, 103) |

## Still different from Nova

| Code: part | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Pattern, focused: area that takes a press | all | 6144 px² | 8029 px² | 6369 px² |
| Pattern, focused: active slot, ring | desktop light, mobile light | shadow rgb(161, 161, 161) at 50% 0px 0px 0px 3px | outline 2px rgb(161, 161, 161) | outline 2px rgb(161, 161, 161) |
| Pattern, 123 typed: area that takes a press | all | 6144 px² | 8029 px² | 6369 px² |
| Pattern, 123 typed: active slot, ring | desktop light, mobile light | shadow rgb(161, 161, 161) at 50% 0px 0px 0px 3px | outline 2px rgb(161, 161, 161) | outline 2px rgb(161, 161, 161) |
| Pattern, 123456 typed: area that takes a press | all | 6144 px² | 8029 px² | 6369 px² |
| Pattern, 123456 typed: active slot, ring | desktop light, mobile light | shadow rgb(161, 161, 161) at 50% 0px 0px 0px 3px | outline 2px rgb(161, 161, 161) | outline 2px rgb(161, 161, 161) |
| Invalid, focused: area that takes a press | all | 7168 px² | 10397 px² | 7425 px² |
| Invalid, focused: active slot, ring | desktop light, mobile light | shadow rgb(230, 0, 10) at 20% 0px 0px 0px 3px | outline 2px rgb(231, 0, 11) | outline 2px rgb(231, 0, 11) |
| Pattern, focused: active slot, ring | desktop dark, mobile dark | shadow rgb(116, 116, 116) at 50% 0px 0px 0px 3px | outline 2px rgb(115, 115, 115) | outline 2px rgb(115, 115, 115) |
| Pattern, 123 typed: active slot, ring | desktop dark, mobile dark | shadow rgb(116, 116, 116) at 50% 0px 0px 0px 3px | outline 2px rgb(115, 115, 115) | outline 2px rgb(115, 115, 115) |
| Pattern, 123456 typed: active slot, ring | desktop dark, mobile dark | shadow rgb(116, 116, 116) at 50% 0px 0px 0px 3px | outline 2px rgb(115, 115, 115) | outline 2px rgb(115, 115, 115) |
| Invalid, focused: active slot, ring | desktop dark, mobile dark | shadow rgb(255, 100, 103) at 40% 0px 0px 0px 3px | outline 2px rgb(255, 100, 103) | outline 2px rgb(255, 100, 103) |

## Pixels painted differently from Nova

The same words in the same font and text color, at two device pixels per CSS pixel.

| Code | Size and theme | Before | After |
| --- | --- | --- | --- |
| Lead | all | another size | 0 |
| Pattern | all | another size | 0 |
| Separator | all | another size | 0 |
| Disabled | all | another size | 0 |
| Controlled | all | another size | 0 |
| Invalid | all | another size | 4 |
| Four Digits | all | another size | 0 |
| Alphanumeric | all | another size | 0 |
| Form | desktop light, mobile light | 4678 | 0 |
| RTL | all | another size | 0 |
| Pattern, focused | desktop light, mobile light | another size | 1590 |
| Pattern, 123 typed | all | another size | 1680 |
| Pattern, 123456 typed | desktop light, mobile light | another size | 1597 |
| Invalid, focused | all | another size | 1472 |
| Form | desktop dark, mobile dark | 3629 | 0 |
| Pattern, focused | desktop dark, mobile dark | another size | 1593 |
| Pattern, 123456 typed | desktop dark, mobile dark | another size | 1595 |

## Slots in the page itself

| Example | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Lead | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Pattern | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Separator | desktop light, desktop dark | 32px × 32px | 36px × 36px | 32px × 32px |
| Disabled | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Controlled | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Invalid | desktop light, desktop dark | 32px × 32px | 36px × 36px | 32px × 32px |
| Four Digits | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Alphanumeric | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Form | desktop light, desktop dark | 44px × 48px | 42.3px × 48px | 43.7px × 48px |
| RTL | all | 32px × 32px | 36px × 36px | 32px × 32px |
| Separator | mobile light, mobile dark | 32px × 32px | 32.7px × 36px | 32px × 32px |
| Invalid | mobile light, mobile dark | 32px × 32px | 32.7px × 36px | 32px × 32px |
| Form | mobile light, mobile dark | 44px × 48px | 29.7px × 48px | 31px × 48px |

## Presses, keys and pastes

Presses land on the middle, one pixel inside each edge and on the first dash. Brackets mark the active slots.

| Example: action | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Lead: clicks that focus it | desktop light, desktop dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Pattern: clicks that focus it | desktop light, desktop dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Separator: clicks that focus it | desktop light, desktop dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Disabled: clicks that focus it | desktop light, desktop dark | 0 of 6 | 0 of 6 | 0 of 6 |
| Controlled: clicks that focus it | desktop light, desktop dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Invalid: clicks that focus it | desktop light, desktop dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Four Digits: clicks that focus it | desktop light, desktop dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Alphanumeric: clicks that focus it | desktop light, desktop dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Form: clicks that focus it | desktop light, desktop dark | 6 of 6 | 6 of 6 | 6 of 6 |
| RTL: clicks that focus it | desktop light, desktop dark | 4 of 5 | 5 of 5 | 5 of 5 |
| Pattern: focused | all | [_] _ _ _ _ _ | [_] _ _ _ _ _ | [_] _ _ _ _ _ |
| Pattern: then 12a3 typed | all | 1 2 3 [_] _ _ | 1 2 3 [_] _ _ | 1 2 3 [_] _ _ |
| Pattern: then 456 typed | all | 1 2 3 4 5 [6] | 1 2 3 4 5 [6] | 1 2 3 4 5 [6] |
| Pattern: then Left twice | all | 1 2 3 [4] 5 6 | 1 2 3 [4] 5 6 | 1 2 3 [4] 5 6 |
| Pattern: then 9 typed | all | 1 2 3 9 [5] 6 | 1 2 3 9 [5] 6 | 1 2 3 9 [5] 6 |
| Pattern: then Backspace | all | 1 2 3 [9] 6 _ | 1 2 3 [9] 6 _ | 1 2 3 [9] 6 _ |
| Pattern: then 654321 pasted over it | all | 6 5 4 3 2 [1] | 6 5 4 3 2 [1] | 6 5 4 3 2 [1] |
| Pattern: then 123-456 pasted over it | all | 6 5 4 3 2 [1] | 1 2 3 4 5 [6] | 1 2 3 4 5 [6] |
| Form: Verify after 123456 | all | sends nothing | sends code=123456 | sends code=123456 |
| Lead: taps that focus it | mobile light, mobile dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Pattern: taps that focus it | mobile light, mobile dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Separator: taps that focus it | mobile light, mobile dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Disabled: taps that focus it | mobile light, mobile dark | 0 of 6 | 0 of 6 | 0 of 6 |
| Controlled: taps that focus it | mobile light, mobile dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Invalid: taps that focus it | mobile light, mobile dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Four Digits: taps that focus it | mobile light, mobile dark | 5 of 5 | 5 of 5 | 5 of 5 |
| Alphanumeric: taps that focus it | mobile light, mobile dark | 6 of 6 | 6 of 6 | 6 of 6 |
| Form: taps that focus it | mobile light, mobile dark | 5 of 6 | 6 of 6 | 6 of 6 |
| RTL: taps that focus it | mobile light, mobile dark | 5 of 5 | 5 of 5 | 5 of 5 |

## Forced colors and reduced motion

| Mode | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Forced colors: active slot's outline | all | none | solid | solid |
| Reduced motion: caret | all | blinks | still | still |
