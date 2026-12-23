# Native Select beside shadcn's Nova, before and after #1495

Captured 2026-12-23T16:36:33.847Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/native-select-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 5d3a65003. After: 6337ad466.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| default, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| default, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| default, rest: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| small, rest: size | all | 125px × 28px | 125px × 32px | 125px × 28px |
| small, rest: padding | all | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| small, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| small, rest: press | all | 126 × 29px | 126 × 33px | 126 × 29px |
| chosen, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| chosen, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| chosen, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| chosen, rest: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| disabled, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| disabled, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| disabled, small, rest: size | all | 125px × 28px | 125px × 32px | 125px × 28px |
| disabled, small, rest: padding | all | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| disabled, small, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, small, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| invalid, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, rest: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| invalid, small, rest: size | all | 125px × 28px | 125px × 32px | 125px × 28px |
| invalid, small, rest: padding | all | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| invalid, small, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, small, rest: press | all | 126 × 29px | 126 × 33px | 126 × 29px |
| invalid, disabled, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| invalid, disabled, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| right to left, rest: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| right to left, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| right to left, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| right to left, rest: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| in 110px, rest: size | all | 110px × 32px | 110px × 36px | 110px × 32px |
| in 110px, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| in 110px, rest: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| in 110px, rest: press | all | 111 × 33px | 111 × 37px | 111 × 33px |
| default, hover: size | desktop light, desktop dark | 125px × 32px | 125px × 36px | 125px × 32px |
| default, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, hover: transition | desktop light, desktop dark | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| default, hover: press | desktop light, desktop dark | 126 × 33px | 126 × 37px | 126 × 33px |
| default, focus: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| default, focus: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| default, focus: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| default, open: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| default, open: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| default, open: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| small, hover: size | desktop light, desktop dark | 125px × 28px | 125px × 32px | 125px × 28px |
| small, hover: padding | desktop light, desktop dark | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| small, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, hover: transition | desktop light, desktop dark | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| small, hover: press | desktop light, desktop dark | 126 × 29px | 126 × 33px | 126 × 29px |
| small, focus: size | all | 125px × 28px | 125px × 32px | 125px × 28px |
| small, focus: padding | all | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| small, focus: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| small, focus: press | all | 126 × 29px | 126 × 33px | 126 × 29px |
| small, open: size | all | 125px × 28px | 125px × 32px | 125px × 28px |
| small, open: padding | all | 2px 32px 2px 10px | 4px 32px 4px 10px | 2px 32px 2px 10px |
| small, open: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| small, open: press | all | 126 × 29px | 126 × 33px | 126 × 29px |
| invalid, hover: size | desktop light, desktop dark | 125px × 32px | 125px × 36px | 125px × 32px |
| invalid, hover: transition | desktop light, desktop dark | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, hover: press | desktop light, desktop dark | 126 × 33px | 126 × 37px | 126 × 33px |
| invalid, focus: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| invalid, focus: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, focus: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| invalid, open: size | all | 125px × 32px | 125px × 36px | 125px × 32px |
| invalid, open: transition | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0.15s | color, background-color, border-color over 0.15s |
| invalid, open: press | all | 126 × 33px | 126 × 37px | 126 × 33px |
| default, open: fill | mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 4% |
| small, open: fill | mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 4% |
| invalid, open: fill | mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 4% |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| disabled, rest: press | all | none | 126 × 37px | 126 × 33px |
| disabled, small, rest: press | all | none | 126 × 33px | 126 × 29px |
| invalid, disabled, rest: press | all | none | 126 × 37px | 126 × 33px |
| right to left, rest: padding | all | 4px 32px 4px 10px | 4px 10px 4px 32px | 4px 10px 4px 32px |
| default, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| default, open: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, open: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| small, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| small, open: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, open: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| invalid, focus: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| invalid, open: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| default, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| default, open: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| default, open: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| small, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| small, open: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| small, open: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| invalid, focus: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| invalid, open: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |

## The same on all three

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| default, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| default, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| default, rest: radius | all | 10px | 10px | 10px |
| default, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| default, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| default, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| default, rest: outline | all | none | none | none |
| default, rest: opacity | all | 1 | 1 | 1 |
| default, rest: cursor | all | default | default | default |
| default, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| small, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| small, rest: radius | all | 8px | 8px | 8px |
| small, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| small, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| small, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| small, rest: outline | all | none | none | none |
| small, rest: opacity | all | 1 | 1 | 1 |
| small, rest: cursor | all | default | default | default |
| small, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| chosen, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| chosen, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| chosen, rest: radius | all | 10px | 10px | 10px |
| chosen, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| chosen, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| chosen, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| chosen, rest: outline | all | none | none | none |
| chosen, rest: opacity | all | 1 | 1 | 1 |
| chosen, rest: cursor | all | default | default | default |
| chosen, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| disabled, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| disabled, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| disabled, rest: radius | all | 10px | 10px | 10px |
| disabled, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| disabled, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| disabled, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| disabled, rest: outline | all | none | none | none |
| disabled, rest: opacity | all | 0.5 | 0.5 | 0.5 |
| disabled, rest: cursor | all | default | default | default |
| disabled, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| disabled, small, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| disabled, small, rest: radius | all | 8px | 8px | 8px |
| disabled, small, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| disabled, small, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| disabled, small, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| disabled, small, rest: outline | all | none | none | none |
| disabled, small, rest: opacity | all | 0.5 | 0.5 | 0.5 |
| disabled, small, rest: cursor | all | default | default | default |
| disabled, small, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| invalid, rest: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, rest: radius | all | 10px | 10px | 10px |
| invalid, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| invalid, rest: shadow | desktop light, mobile light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, rest: outline | all | none | none | none |
| invalid, rest: opacity | all | 1 | 1 | 1 |
| invalid, rest: cursor | all | default | default | default |
| invalid, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, small, rest: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, small, rest: radius | all | 8px | 8px | 8px |
| invalid, small, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, small, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, small, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| invalid, small, rest: shadow | desktop light, mobile light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, small, rest: outline | all | none | none | none |
| invalid, small, rest: opacity | all | 1 | 1 | 1 |
| invalid, small, rest: cursor | all | default | default | default |
| invalid, small, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, disabled, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| invalid, disabled, rest: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, disabled, rest: radius | all | 10px | 10px | 10px |
| invalid, disabled, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, disabled, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, disabled, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| invalid, disabled, rest: shadow | desktop light, mobile light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, disabled, rest: outline | all | none | none | none |
| invalid, disabled, rest: opacity | all | 0.5 | 0.5 | 0.5 |
| invalid, disabled, rest: cursor | all | default | default | default |
| invalid, disabled, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| right to left, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| right to left, rest: radius | all | 10px | 10px | 10px |
| right to left, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| right to left, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| right to left, rest: outline | all | none | none | none |
| right to left, rest: opacity | all | 1 | 1 | 1 |
| right to left, rest: cursor | all | default | default | default |
| right to left, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| in 110px, rest: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| in 110px, rest: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| in 110px, rest: radius | all | 10px | 10px | 10px |
| in 110px, rest: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| in 110px, rest: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| in 110px, rest: fill | desktop light, mobile light | transparent | transparent | transparent |
| in 110px, rest: outline | all | none | none | none |
| in 110px, rest: opacity | all | 1 | 1 | 1 |
| in 110px, rest: cursor | all | default | default | default |
| in 110px, rest: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| default, hover: padding | desktop light, desktop dark | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| default, hover: border | desktop light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| default, hover: radius | desktop light, desktop dark | 10px | 10px | 10px |
| default, hover: text | desktop light, desktop dark | 14px / 20px | 14px / 20px | 14px / 20px |
| default, hover: color | desktop light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| default, hover: fill | desktop light | transparent | transparent | transparent |
| default, hover: outline | desktop light, desktop dark | none | none | none |
| default, hover: opacity | desktop light, desktop dark | 1 | 1 | 1 |
| default, hover: cursor | desktop light, desktop dark | default | default | default |
| default, hover: options | desktop light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| default, focus: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| default, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) |
| default, focus: radius | all | 10px | 10px | 10px |
| default, focus: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| default, focus: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| default, focus: fill | desktop light, mobile light | transparent | transparent | transparent |
| default, focus: opacity | all | 1 | 1 | 1 |
| default, focus: cursor | all | default | default | default |
| default, focus: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| default, open: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| default, open: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) |
| default, open: radius | all | 10px | 10px | 10px |
| default, open: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| default, open: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| default, open: fill | desktop light, mobile light | transparent | transparent | transparent |
| default, open: opacity | all | 1 | 1 | 1 |
| default, open: cursor | all | default | default | default |
| default, open: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| small, hover: border | desktop light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| small, hover: radius | desktop light, desktop dark | 8px | 8px | 8px |
| small, hover: text | desktop light, desktop dark | 14px / 20px | 14px / 20px | 14px / 20px |
| small, hover: color | desktop light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| small, hover: fill | desktop light | transparent | transparent | transparent |
| small, hover: outline | desktop light, desktop dark | none | none | none |
| small, hover: opacity | desktop light, desktop dark | 1 | 1 | 1 |
| small, hover: cursor | desktop light, desktop dark | default | default | default |
| small, hover: options | desktop light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| small, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) |
| small, focus: radius | all | 8px | 8px | 8px |
| small, focus: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| small, focus: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| small, focus: fill | desktop light, mobile light | transparent | transparent | transparent |
| small, focus: opacity | all | 1 | 1 | 1 |
| small, focus: cursor | all | default | default | default |
| small, focus: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| small, open: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) |
| small, open: radius | all | 8px | 8px | 8px |
| small, open: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| small, open: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| small, open: fill | desktop light, mobile light | transparent | transparent | transparent |
| small, open: opacity | all | 1 | 1 | 1 |
| small, open: cursor | all | default | default | default |
| small, open: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, hover: padding | desktop light, desktop dark | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| invalid, hover: border | desktop light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, hover: radius | desktop light, desktop dark | 10px | 10px | 10px |
| invalid, hover: text | desktop light, desktop dark | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, hover: color | desktop light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, hover: fill | desktop light | transparent | transparent | transparent |
| invalid, hover: shadow | desktop light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, hover: outline | desktop light, desktop dark | none | none | none |
| invalid, hover: opacity | desktop light, desktop dark | 1 | 1 | 1 |
| invalid, hover: cursor | desktop light, desktop dark | default | default | default |
| invalid, hover: options | desktop light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, focus: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| invalid, focus: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, focus: radius | all | 10px | 10px | 10px |
| invalid, focus: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, focus: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, focus: fill | desktop light, mobile light | transparent | transparent | transparent |
| invalid, focus: shadow | desktop light, mobile light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, focus: opacity | all | 1 | 1 | 1 |
| invalid, focus: cursor | all | default | default | default |
| invalid, focus: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| invalid, open: padding | all | 4px 32px 4px 10px | 4px 32px 4px 10px | 4px 32px 4px 10px |
| invalid, open: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) | 1px rgb(231, 0, 11) |
| invalid, open: radius | all | 10px | 10px | 10px |
| invalid, open: text | all | 14px / 20px | 14px / 20px | 14px / 20px |
| invalid, open: color | desktop light, mobile light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| invalid, open: fill | desktop light, mobile light | transparent | transparent | transparent |
| invalid, open: shadow | desktop light, mobile light | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| invalid, open: opacity | all | 1 | 1 | 1 |
| invalid, open: cursor | all | default | default | default |
| invalid, open: options | desktop light, mobile light | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) | rgb(0, 0, 0) on rgb(255, 255, 255) |
| default, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| default, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| default, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| default, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| small, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| small, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| small, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| small, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| chosen, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| chosen, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| chosen, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| chosen, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| disabled, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| disabled, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| disabled, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| disabled, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| disabled, small, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| disabled, small, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| disabled, small, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| disabled, small, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, rest: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| invalid, rest: shadow | desktop dark, mobile dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, small, rest: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, small, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, small, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| invalid, small, rest: shadow | desktop dark, mobile dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, small, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, disabled, rest: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, disabled, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, disabled, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| invalid, disabled, rest: shadow | desktop dark, mobile dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, disabled, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| right to left, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| right to left, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| right to left, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| right to left, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| in 110px, rest: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| in 110px, rest: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| in 110px, rest: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| in 110px, rest: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| default, hover: border | desktop dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| default, hover: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| default, hover: fill | desktop dark | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% |
| default, hover: options | desktop dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| default, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| default, focus: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| default, focus: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| default, focus: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| default, open: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| default, open: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| default, open: fill | desktop dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| default, open: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| small, hover: border | desktop dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| small, hover: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| small, hover: fill | desktop dark | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% |
| small, hover: options | desktop dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| small, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| small, focus: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| small, focus: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| small, focus: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| small, open: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| small, open: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| small, open: fill | desktop dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| small, open: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, hover: border | desktop dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, hover: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, hover: fill | desktop dark | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 7% |
| invalid, hover: shadow | desktop dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, hover: options | desktop dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, focus: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, focus: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, focus: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| invalid, focus: shadow | desktop dark, mobile dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, focus: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |
| invalid, open: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 102) at 50% |
| invalid, open: color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| invalid, open: fill | desktop dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| invalid, open: shadow | desktop dark, mobile dark | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| invalid, open: options | desktop dark, mobile dark | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) | rgb(255, 255, 255) on rgb(18, 18, 18) |

## Pixels painted differently from Nova, at rest

The same words in the same font, at two device pixels per CSS pixel, with 5px around each select.

| Select | Size and theme | Before | After |
| --- | --- | --- | --- |
| chosen | all | another size: 135 × 46px against 135 × 42px | 75 of 22680 |
| default | all | another size: 135 × 46px against 135 × 42px | 75 of 22680 |
| disabled | all | another size: 135 × 46px against 135 × 42px | 75 of 22680 |
| disabled, small | all | another size: 135 × 42px against 135 × 38px | 75 of 20520 |
| in 110px | all | another size: 120 × 46px against 120 × 42px | 75 of 20160 |
| invalid | all | another size: 135 × 46px against 135 × 42px | 75 of 22680 |
| invalid, disabled | all | another size: 135 × 46px against 135 × 42px | 75 of 22680 |
| invalid, small | all | another size: 135 × 42px against 135 × 38px | 75 of 20520 |
| right to left | desktop dark, mobile dark | another size: 135 × 46px against 135 × 42px | 2315 of 22680 |
| right to left | desktop light, mobile light | another size: 135 × 46px against 135 × 42px | 2312 of 22680 |
| small | all | another size: 135 × 42px against 135 × 38px | 75 of 20520 |

## Presses and keys

Clicks and taps land on the middle and one pixel inside each edge.

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| default: clicks | desktop light, desktop dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| default: closed, key by key | all | ArrowDown todo, ArrowDown progress, ArrowUp todo, End cancelled, Home none, d done | ArrowDown todo, ArrowDown progress, ArrowUp todo, End cancelled, Home none, d done | ArrowDown todo, ArrowDown progress, ArrowUp todo, End cancelled, Home none, d done |
| default: opened by a press, then ArrowDown twice and Enter | all | opens, chooses progress, closes and keeps focus | opens, chooses progress, closes and keeps focus | opens, chooses progress, closes and keeps focus |
| default: Tab moves on to | all | small | small | small |
| default: taps | mobile light, mobile dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| disabled: clicks | desktop light, desktop dark | 0 of 5 open the list, 0 focus it | 0 of 5 open the list, 0 focus it | 0 of 5 open the list, 0 focus it |
| disabled: taps | mobile light, mobile dark | 0 of 5 open the list, 0 focus it | 0 of 5 open the list, 0 focus it | 0 of 5 open the list, 0 focus it |
| invalid: clicks | desktop light, desktop dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| invalid: taps | mobile light, mobile dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| right to left: clicks | desktop light, desktop dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| right to left: taps | mobile light, mobile dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| small: clicks | desktop light, desktop dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |
| small: taps | mobile light, mobile dark | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it | 5 of 5 open the list, 5 focus it |

## Larger text

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Text at 32px | all | 32px tall | 58px tall | 58px tall |

## Where the chevron is painted

Its painted size and its distance from the outer edges, read from the pictures.

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| chosen | all | 9.5 × 6px, 13px from the end and 13px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| default | all | 9.5 × 6px, 13px from the end and 13px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| disabled | all | 9 × 5px, 13.5px from the end and 13.5px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| disabled, small | all | 9 × 5px, 13.5px from the end and 11.5px from the top | 9 × 5px, 15px from the end and 13px from the top | 9 × 5px, 14px from the end and 11px from the top |
| in 110px | all | 9 × 6px, 13.5px from the end and 13px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| invalid | all | 9.5 × 6px, 13px from the end and 13px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| invalid, disabled | all | 9 × 5px, 13.5px from the end and 13.5px from the top | 9 × 5px, 15px from the end and 15px from the top | 9 × 5px, 14px from the end and 13px from the top |
| invalid, small | all | 9.5 × 6px, 13px from the end and 11px from the top | 9 × 5px, 15px from the end and 13px from the top | 9 × 5px, 14px from the end and 11px from the top |
| small | all | 9.5 × 6px, 13px from the end and 11px from the top | 9 × 5px, 15px from the end and 13px from the top | 9 × 5px, 14px from the end and 11px from the top |

## In forced colors

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| default, focused | desktop dark, mobile dark | border 1px rgb(0, 230, 255) at 80%, outline none | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% |
| default, focused | desktop light, mobile light | border 1px rgb(5, 0, 73) at 80%, outline none | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% |
| disabled | desktop dark, mobile dark | border 1px rgb(63, 242, 63), outline none | border 1px rgb(63, 242, 63), outline none | border 1px rgb(63, 242, 63), outline none |
| disabled | desktop light, mobile light | border 1px rgb(96, 0, 0), outline none | border 1px rgb(96, 0, 0), outline none | border 1px rgb(96, 0, 0), outline none |
| invalid | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| invalid | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |
| small | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| small | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |

## The docs page's examples

| Example: part | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled: Height | all | 32px | 36px | 32px |
| disabled: Shadow | all | none | small | none |
| disabled: Width | all | 105px | 104px | 104px |
| groups: Height | all | 32px | 36px | 32px |
| groups: Shadow | all | none | small | none |
| groups: Width | all | 191px | 188px | 188px |
| invalid: Height | all | 32px | 36px | 32px |
| invalid: Shadow | all | none | none | none |
| invalid: Width | all | 111px | 110px | 110px |
| lead: Height | all | 32px | 36px | 32px |
| lead: Shadow | all | none | small | none |
| lead: Width | all | 130px | 125px | 125px |
| rtl: Height | all | 32px | 36px | 32px |
| rtl: Shadow | all | none | small | none |
| rtl: Width | all | 104px | 99px | 99px |

## In a native form

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| In a form | all | valid false while a required one is empty, then true; sends status=done&reason=cancelled; resets to todo | valid false while a required one is empty, then true; sends status=done&reason=cancelled; resets to todo | valid false while a required one is empty, then true; sends status=done&reason=cancelled; resets to todo |

## With more contrast, and with reduced motion

| Select | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| default: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| default: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| default: transition with reduced motion | all | color, background-color, border-color over 0.15s | color, background-color, border-color, box-shadow over 0s | color, background-color, border-color over 0s |
| disabled: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| disabled: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| invalid: border | desktop dark, mobile dark | 1px rgb(255, 100, 102) at 50% | 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) |
| invalid: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(225, 0, 0) | 1px rgb(225, 0, 0) |
| small: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| small: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |

## Every component page row 24 leaves to #1495

The native selects each docs page shows in the light theme, with the height of the controls beside each. shadcn's pages show a Select where RemixCN's show a native select.

| Page | Window | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| data-table | desktop | 1 × Select 28px beside 28px | 3 × native select 32px with a shadow | 3 × native select 28px |
| data-table | mobile | 1 × Select 28px beside 28px | 3 × native select 32px with a shadow | 3 × native select 28px |
| field | desktop | 1 × Select 28px beside 28px; 5 × Select 32px | 3 × native select 36px with a shadow | 3 × native select 32px |
| field | mobile | 1 × Select 28px beside 28px; 5 × Select 32px | 3 × native select 36px with a shadow | 3 × native select 32px |
| input | desktop | 1 × Select 28px beside 28px; 1 × Select 32px | 1 × native select 36px with a shadow beside 32px | 1 × native select 32px beside 32px |
| input | mobile | 1 × Select 28px beside 28px; 1 × Select 32px | 1 × native select 36px with a shadow | 1 × native select 32px |
| native-select | desktop | 5 × native select 32px; 1 × Select 28px beside 28px | 1 × native select 32px with a shadow; 1 × native select 36px; 7 × native select 36px with a shadow | 1 × native select 28px; 8 × native select 32px |
| native-select | mobile | 5 × native select 32px; 1 × Select 28px beside 28px | 1 × native select 32px with a shadow; 1 × native select 36px; 7 × native select 36px with a shadow | 1 × native select 28px; 8 × native select 32px |
| pagination | desktop | 1 × Select 28px beside 28px; 1 × Select 32px | 1 × native select 32px with a shadow beside 28px | 1 × native select 28px beside 28px |
| pagination | mobile | 1 × Select 28px beside 28px; 1 × Select 32px | 1 × native select 32px with a shadow beside 28px | 1 × native select 28px beside 28px |
| questionnaire | desktop | 1 × native select 32px | 1 × native select 36px with a shadow | 1 × native select 32px |
| questionnaire | mobile | 1 × native select 32px | 1 × native select 36px with a shadow | 1 × native select 32px |
| select | desktop | 1 × Select 28px beside 28px; 7 × Select 32px | 1 × native select 36px with a shadow beside 32px and 2px | 1 × native select 32px beside 32px and 2px |
| select | mobile | 1 × Select 28px beside 28px; 7 × Select 32px | 1 × native select 36px with a shadow beside 32px | 1 × native select 32px beside 32px |
| table | desktop | 1 × Select 28px beside 28px | 3 × native select 32px with a shadow | 3 × native select 28px |
| table | mobile | 1 × Select 28px beside 28px | 3 × native select 32px with a shadow | 3 × native select 28px |
