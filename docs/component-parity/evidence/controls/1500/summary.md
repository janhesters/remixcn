# Checkbox, Radio Group and Switch beside shadcn's Nova, before and after #1500

Captured 2026-12-23T08:44:36.577Z in Chromium 156.0.8078.4, headless. Reference: `https://ui.shadcn.com/preview/base/<component>-example?preset=b0`, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: dfaaef289.

## Changed, and the same as Nova now

| Part: property | Where | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| checkbox checked: radius | all | 4px | round | 4px |
| checkbox checked: press area | all | 1209px² | 241px² | 1209px² |
| checkbox checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox checked, focused: radius | all | 4px | round | 4px |
| checkbox checked, focused: press area | all | 1209px² | 241px² | 1209px² |
| checkbox checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox disabled: radius | all | 4px | round | 4px |
| checkbox disabled: cursor | all | default | not-allowed | default |
| checkbox disabled: press area | all | 1209px² | 241px² | 1209px² |
| checkbox disabled: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox disabled, checked: radius | all | 4px | round | 4px |
| checkbox disabled, checked: cursor | all | default | not-allowed | default |
| checkbox disabled, checked: press area | all | 1209px² | 241px² | 1209px² |
| checkbox disabled, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox invalid: radius | all | 4px | round | 4px |
| checkbox invalid: press area | all | 1209px² | 241px² | 1209px² |
| checkbox invalid: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox invalid, checked: radius | all | 4px | round | 4px |
| checkbox invalid, checked: border | desktop light, mobile light | 1px rgb(23, 23, 23) | 1px rgb(231, 0, 11) | 1px rgb(23, 23, 23) |
| checkbox invalid, checked: press area | all | 1209px² | 241px² | 1209px² |
| checkbox invalid, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox invalid, checked, focused: radius | all | 4px | round | 4px |
| checkbox invalid, checked, focused: border | desktop light, mobile light | 1px rgb(23, 23, 23) | 1px rgb(231, 0, 11) | 1px rgb(23, 23, 23) |
| checkbox invalid, checked, focused: press area | all | 1209px² | 241px² | 1209px² |
| checkbox invalid, checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox invalid, focused: radius | all | 4px | round | 4px |
| checkbox invalid, focused: press area | all | 1209px² | 241px² | 1209px² |
| checkbox invalid, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox rest: radius | all | 4px | round | 4px |
| checkbox rest: press area | all | 1209px² | 241px² | 1209px² |
| checkbox rest: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| checkbox rest, focused: radius | all | 4px | round | 4px |
| checkbox rest, focused: press area | all | 1209px² | 241px² | 1209px² |
| checkbox rest, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group checked: press area | all | 1209px² | 241px² | 1209px² |
| radio-group checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group checked, focused: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(23, 23, 23) | 1px rgb(161, 161, 161) |
| radio-group checked, focused: press area | all | 1209px² | 241px² | 1209px² |
| radio-group checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group disabled: press area | all | 1209px² | 241px² | 1209px² |
| radio-group disabled: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group disabled, checked: press area | all | 1209px² | 241px² | 1209px² |
| radio-group disabled, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group invalid: press area | all | 1209px² | 241px² | 1209px² |
| radio-group invalid: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group invalid, checked: border | desktop light, mobile light | 1px rgb(23, 23, 23) | 1px rgb(231, 0, 11) | 1px rgb(23, 23, 23) |
| radio-group invalid, checked: press area | all | 1209px² | 241px² | 1209px² |
| radio-group invalid, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group invalid, checked, focused: border | desktop light, mobile light | 1px rgb(23, 23, 23) | 1px rgb(231, 0, 11) | 1px rgb(23, 23, 23) |
| radio-group invalid, checked, focused: press area | all | 1209px² | 241px² | 1209px² |
| radio-group invalid, checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group invalid, focused: press area | all | 1209px² | 241px² | 1209px² |
| radio-group invalid, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group rest: press area | all | 1209px² | 241px² | 1209px² |
| radio-group rest: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group rest, focused: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px rgb(229, 229, 229) | 1px rgb(161, 161, 161) |
| radio-group rest, focused: press area | all | 1209px² | 241px² | 1209px² |
| radio-group rest, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch checked: press area | all | 1815px² | 557px² | 1815px² |
| switch checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch checked, focused: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px transparent | 1px rgb(161, 161, 161) |
| switch checked, focused: press area | all | 1815px² | 557px² | 1815px² |
| switch checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch disabled: press area | all | 1815px² | 557px² | 1815px² |
| switch disabled: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch disabled, checked: press area | all | 1815px² | 557px² | 1815px² |
| switch disabled, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch invalid: press area | all | 1815px² | 557px² | 1815px² |
| switch invalid: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch invalid, checked: press area | all | 1815px² | 557px² | 1815px² |
| switch invalid, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch invalid, checked, focused: press area | all | 1815px² | 557px² | 1815px² |
| switch invalid, checked, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch invalid, focused: press area | all | 1815px² | 557px² | 1815px² |
| switch invalid, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch rest: press area | all | 1815px² | 557px² | 1815px² |
| switch rest: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch rest, focused: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px transparent | 1px rgb(161, 161, 161) |
| switch rest, focused: press area | all | 1815px² | 557px² | 1815px² |
| switch rest, focused: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch small: press area | all | 1363px² | 335px² | 1363px² |
| switch small: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| switch small, checked: press area | all | 1363px² | 335px² | 1363px² |
| switch small, checked: press reach | all | 12 start, 8 above, 11 end, 7 below | 1 start, 1 above, 0 end, 0 below | 12 start, 8 above, 11 end, 7 below |
| radio-group checked, focused: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(229, 229, 229) | 1px rgb(115, 115, 115) |
| radio-group rest, focused: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) |
| switch checked, focused: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px transparent | 1px rgb(115, 115, 115) |
| switch rest, focused: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px transparent | 1px rgb(115, 115, 115) |

## Still different from Nova

| Part: property | Where | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| checkbox checked, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| checkbox checked, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| checkbox disabled: opacity | all | 1 | 0.5 | 0.5 |
| checkbox disabled, checked: opacity | all | 1 | 0.5 | 0.5 |
| checkbox invalid, checked, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| checkbox invalid, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| checkbox rest, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| checkbox rest, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| radio-group checked, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| radio-group checked, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| radio-group disabled: opacity | all | 1 | 0.5 | 0.5 |
| radio-group disabled, checked: opacity | all | 1 | 0.5 | 0.5 |
| radio-group invalid, checked, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| radio-group invalid, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| radio-group rest, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| radio-group rest, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| switch checked, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| switch checked, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| switch invalid, checked, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| switch invalid, focused: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| switch rest, focused: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| switch rest, focused: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| checkbox checked, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| checkbox checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| checkbox invalid, checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| checkbox invalid, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| checkbox rest, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| checkbox rest, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| radio-group checked, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| radio-group checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| radio-group invalid, checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| radio-group invalid, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| radio-group rest, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| radio-group rest, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| switch checked, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| switch checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| switch invalid, checked, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| switch invalid, focused: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| switch rest, focused: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| switch rest, focused: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Pixels painted differently from Nova, at rest

Each control with 8px around it, at two device pixels per CSS pixel.

| Control | Where | Before | After |
| --- | --- | --- | --- |
| checkbox checked | desktop dark, mobile dark | 254, at most 219 of 255 apart | none |
| checkbox checked | desktop light, mobile light | 256, at most 233 of 255 apart | none |
| checkbox disabled, checked | desktop dark, mobile dark | 988, at most 219 of 255 apart | 984, at most 109 of 255 apart |
| checkbox disabled, checked | desktop light, mobile light | 950, at most 233 of 255 apart | 944, at most 115 of 255 apart |
| checkbox disabled | desktop dark, mobile dark | 945, at most 46 of 255 apart | 985, at most 23 of 255 apart |
| checkbox disabled | desktop light, mobile light | 361, at most 26 of 255 apart | 227, at most 13 of 255 apart |
| checkbox invalid, checked | desktop dark, mobile dark | 738, at most 177 of 255 apart | none |
| checkbox invalid, checked | desktop light, mobile light | 783, at most 228 of 255 apart | none |
| checkbox invalid | desktop dark, mobile dark | 713, at most 118 of 255 apart | none |
| checkbox invalid | desktop light, mobile light | 741, at most 255 of 255 apart | none |
| checkbox rest | desktop dark, mobile dark | 347, at most 46 of 255 apart | none |
| checkbox rest | desktop light, mobile light | 317, at most 26 of 255 apart | none |
| radio-group checked | all | none | none |
| radio-group disabled, checked | desktop dark, mobile dark | 844, at most 109 of 255 apart | 844, at most 109 of 255 apart |
| radio-group disabled, checked | desktop light, mobile light | 674, at most 115 of 255 apart | 674, at most 115 of 255 apart |
| radio-group disabled | desktop dark, mobile dark | 823, at most 23 of 255 apart | 823, at most 23 of 255 apart |
| radio-group disabled | desktop light, mobile light | 208, at most 13 of 255 apart | 208, at most 13 of 255 apart |
| radio-group invalid, checked | desktop dark, mobile dark | none | none |
| radio-group invalid, checked | desktop light, mobile light | 292, at most 208 of 255 apart | none |
| radio-group invalid | all | none | none |
| radio-group rest | all | none | none |
| switch checked | all | none | none |
| switch disabled, checked | all | none | none |
| switch disabled | all | none | none |
| switch invalid, checked | all | none | none |
| switch invalid | all | none | none |
| switch rest | all | none | none |
| switch small, checked | all | none | none |
| switch small | all | none | none |

## Presses and keys on the docs pages

Clicks and taps land a pixel inside each side of shadcn's area, 10px beside the control and 6px above and below it, and a pixel or two past it, 13px and 9px away. The label beside a control answers one press past it, and Chromium moves a tap that misses to a target close by.

| Control: input | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| checkbox, disabled: Clicks around it | desktop | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| checkbox, disabled: Taps around it | mobile | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| checkbox: Clicks around it | desktop | 4 of 4 inside, 1 of 4 past it | 0 of 4 inside, 1 of 4 past it | 4 of 4 inside, 1 of 4 past it |
| checkbox: Space | desktop, mobile | changes it | changes it | changes it |
| checkbox: Taps around it | mobile | 4 of 4 inside, 4 of 4 past it | 3 of 4 inside, 3 of 4 past it | 4 of 4 inside, 4 of 4 past it |
| radio-group, disabled: Clicks around it | desktop | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| radio-group, disabled: Taps around it | mobile | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| radio-group: Arrow down | desktop, mobile | selects the next | selects the next | selects the next |
| radio-group: Clicks around it | desktop | 4 of 4 inside, 1 of 4 past it | 0 of 4 inside, 1 of 4 past it | 3 of 4 inside, 1 of 4 past it |
| radio-group: Pixels between two rows | desktop, mobile | 0 to the upper, 8 to the lower, 0 to neither | 0 to the upper, 1 to the lower, 11 to neither | 4 to the upper, 4 to the lower, 0 to neither |
| radio-group: Taps around it | mobile | 4 of 4 inside, 3 of 4 past it | 2 of 4 inside, 2 of 4 past it | 3 of 4 inside, 3 of 4 past it |
| switch, disabled: Clicks around it | desktop | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| switch, disabled: Taps around it | mobile | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it | 0 of 4 inside, 0 of 4 past it |
| switch: Clicks around it | desktop | 4 of 4 inside, 1 of 4 past it | 1 of 4 inside, 1 of 4 past it | 4 of 4 inside, 1 of 4 past it |
| switch: Space | desktop, mobile | changes it | changes it | changes it |
| switch: Taps around it | mobile | 4 of 4 inside, 4 of 4 past it | 3 of 4 inside, 3 of 4 past it | 4 of 4 inside, 4 of 4 past it |

## Which control a press changes

Real clicks at 1280×800 and taps at 390×844, on shadcn's docs pages and RemixCN's. Each entry says how many presses changed which control: the one named, the upper or lower of two, another one, or none. On its own, a control's label is hidden, so only its own area can take the press.

| Control and place | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| checkbox disabled, in the middle and at four sides | clicks, taps | none 5 | none 5 | none 5 |
| checkbox group, each pixel between two rows | clicks | upper 7, lower 8 | none 14, lower 1 | upper 7, lower 8 |
| checkbox group, each pixel between two rows | taps | upper 7, lower 8 | upper 8, lower 7 | upper 8, lower 7 |
| checkbox group | pixels in two areas at once | 0 of 15 | 0 of 15 | 0 of 15 |
| checkbox in a table, without a visible label, in the middle and at four sides | clicks | it 4, none 1 | it 1, none 4 | it 4, none 1 |
| checkbox in a table, without a visible label, in the middle and at four sides | taps | it 4, none 1 | it 2, none 3 | it 4, none 1 |
| checkbox label | clicks, taps | it 1 | it 1 | it 1 |
| checkbox on its own, in the middle and at four sides | clicks | it 5 | it 1, none 4 | it 5 |
| checkbox on its own, in the middle and at four sides | taps | it 5 | it 3, none 2 | it 5 |
| checkbox table, each pixel between two rows | clicks | upper 7, none 6, lower 8 | none 20, lower 1 | upper 7, none 6, lower 8 |
| checkbox table, each pixel between two rows | taps | upper 10, lower 11 | upper 5, none 9, lower 7 | upper 10, lower 11 |
| checkbox table | pixels in two areas at once | 0 of 21 | 0 of 21 | 0 of 21 |
| radio-group basic, each pixel between two rows | clicks | lower 8 | none 11, lower 1 | upper 4, lower 4 |
| radio-group basic, each pixel between two rows | taps | lower 8 | upper 6, lower 6 | upper 4, lower 4 |
| radio-group basic | pixels in two areas at once | 7 of 8 | 0 of 12 | 0 of 8 |
| radio-group disabled, each pixel between two rows | clicks | none 3, lower 8 | none 14, lower 1 | none 6, lower 5 |
| radio-group disabled, each pixel between two rows | taps | none 3, lower 8 | none 5, lower 10 | lower 10, none 1 |
| radio-group disabled, in the middle and at four sides | clicks, taps | none 5 | none 5 | none 5 |
| radio-group disabled | pixels in two areas at once | 4 of 11 | 0 of 15 | 0 of 11 |
| radio-group fieldset, each pixel between two rows | clicks | upper 3, lower 8 | none 15 | upper 6, lower 5 |
| radio-group fieldset, each pixel between two rows | taps | upper 3, lower 8 | upper 8, lower 7 | upper 6, lower 5 |
| radio-group fieldset | pixels in two areas at once | 4 of 11 | 0 of 15 | 0 of 11 |
| radio-group label | clicks, taps | it 1 | it 1 | it 1 |
| radio-group on its own, in the middle and at four sides | clicks | it 5 | it 1, none 4 | it 4, another control 1 |
| radio-group on its own, in the middle and at four sides | taps | it 5 | it 2, none 2, another control 1 | it 4, another control 1 |
| switch disabled, in the middle and at four sides | clicks, taps | none 5 | none 5 | none 5 |
| switch label | clicks, taps | it 1 | it 1 | it 1 |
| switch on its own, in the middle and at four sides | clicks | it 5 | it 1, none 4 | it 5 |
| switch on its own, in the middle and at four sides | taps | it 5 | it 3, none 2 | it 5 |
| switch sizes, each pixel between two rows | clicks | upper 7, none 8, lower 8 | none 30, lower 1 | upper 7, none 16, lower 8 |
| switch sizes, each pixel between two rows | taps | upper 11, lower 12 | upper 10, none 12, lower 9 | upper 16, lower 15 |
| switch sizes | pixels in two areas at once | 0 of 23 | 0 of 31 | 0 of 31 |

## Other targets a press area covers (row 153)

Every checkbox, radio and switch the examples of a page show, also in the popups they open, and the pairs of them whose areas take the same pixel.

| Page | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| checkbox | desktop, mobile | 21 shown, none covers another, no pairs of areas overlap | 23 shown, none covers another, no pairs of areas overlap | 23 shown, none covers another, no pairs of areas overlap |
| data-table | desktop, mobile | 12 shown, none covers another, no pairs of areas overlap | 22 shown, none covers another, no pairs of areas overlap | 22 shown, none covers another, no pairs of areas overlap |
| drawer | desktop, mobile | 5 shown, none covers another, no pairs of areas overlap | 5 shown, none covers another, no pairs of areas overlap | 5 shown, none covers another, no pairs of areas overlap |
| field | desktop, mobile | 16 shown, none covers another, 2 pairs of areas overlap | 17 shown, none covers another, no pairs of areas overlap | 17 shown, none covers another, no pairs of areas overlap |
| label | desktop, mobile | 3 shown, none covers another, no pairs of areas overlap | 3 shown, none covers another, no pairs of areas overlap | 3 shown, none covers another, no pairs of areas overlap |
| questionnaire | desktop, mobile | 0 shown, none covers another, no pairs of areas overlap | 52 shown, none covers another, no pairs of areas overlap | 52 shown, none covers another, no pairs of areas overlap |
| radio-group | desktop, mobile | 21 shown, none covers another, 8 pairs of areas overlap | 27 shown, none covers another, no pairs of areas overlap | 27 shown, none covers another, no pairs of areas overlap |
| select | desktop, mobile | 1 shown, none covers another, no pairs of areas overlap | 1 shown, none covers another, no pairs of areas overlap | 1 shown, none covers another, no pairs of areas overlap |
| sidebar | desktop, mobile | 0 shown, none covers another, no pairs of areas overlap | 1 shown, none covers another, no pairs of areas overlap | 1 shown, none covers another, no pairs of areas overlap |
| switch | desktop, mobile | 9 shown, none covers another, no pairs of areas overlap | 11 shown, none covers another, no pairs of areas overlap | 11 shown, none covers another, no pairs of areas overlap |

## Controls close together without rows of their own (row 153)

The two radios, the checkbox and the switch side by side on each site's home page, by a real press on each pixel between two neighbors, and two copied radios in a radio group's own column, by the control on top at each pixel. shadcn's home page hides the row on a phone. Its gaps there are 12px, 8px and 8px, against 12px each on RemixCN's.

| Place | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| home page row | taps | the page shows no such row at this width |  |  |
| home page, Apple and Banana | clicks | 12px apart: Banana 12, 6 of 12 the nearer one, 11 in two areas | 12px apart: none 11, Banana 1, 1 of 12 the nearer one, 0 in two areas | 12px apart: Apple 6, Banana 6, 12 of 12 the nearer one, 0 in two areas |
| home page, Apple and Banana | taps |  | 12px apart: Apple 6, Banana 6, 12 of 12 the nearer one, 0 in two areas | 12px apart: Apple 6, Banana 6, 12 of 12 the nearer one, 0 in two areas |
| home page, Banana and Checkbox | clicks | 8px apart: Checkbox 8, 4 of 8 the nearer one, 8 in two areas | 12px apart: none 11, Checkbox 1, 1 of 12 the nearer one, 0 in two areas | 12px apart: Banana 6, Checkbox 6, 12 of 12 the nearer one, 0 in two areas |
| home page, Banana and Checkbox | taps |  | 12px apart: Banana 6, Checkbox 6, 12 of 12 the nearer one, 0 in two areas | 12px apart: Banana 6, Checkbox 6, 12 of 12 the nearer one, 0 in two areas |
| home page, Checkbox and Switch | clicks | 8px apart: Switch 8, 4 of 8 the nearer one, 8 in two areas | 12px apart: none 11, Switch 1, 1 of 12 the nearer one, 0 in two areas | 12px apart: Checkbox 6, Switch 6, 12 of 12 the nearer one, 0 in two areas |
| home page, Checkbox and Switch | taps |  | 12px apart: Checkbox 6, Switch 6, 12 of 12 the nearer one, 0 in two areas | 12px apart: Checkbox 6, Switch 6, 12 of 12 the nearer one, 0 in two areas |
| radio column without rows | desktop, mobile | 8px apart: upper 0, lower 8, neither 0, 7 in two areas; reach 8px above, 7px below, 11px beside | 12px apart: upper 0, lower 1, neither 11, 0 in two areas; reach 1px above, 0px below, 0px beside | 8px apart: upper 4, lower 4, neither 0, 0 in two areas; reach 8px above, 7px below, 11px beside |

## Starting choices of radio groups on hydration (row 112)

| Page | Before | After |
| --- | --- | --- |
| drawer | 1 from the server, 0 lost | 1 from the server, 0 lost |
| field | 2 from the server, 0 lost | 2 from the server, 0 lost |
| questionnaire | 3 from the server, 0 lost | 3 from the server, 0 lost |
| radio-group | 9 from the server, 0 lost | 9 from the server, 0 lost |

## In forced colors

| Control | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| checkbox checked | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| checkbox checked | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| checkbox disabled | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| checkbox disabled | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| checkbox rest | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| checkbox rest | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border none, outline none, press area 289px² | border none, outline none, press area 1353px² |
| radio-group checked | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border 1px rgb(255, 255, 255), outline none, press area 241px² | border 1px rgb(255, 255, 255), outline none, press area 1209px² |
| radio-group checked | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border 1px rgb(0, 0, 0), outline none, press area 241px² | border 1px rgb(0, 0, 0), outline none, press area 1209px² |
| radio-group disabled | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border 1px rgb(63, 242, 63), outline none, press area 241px² | border 1px rgb(63, 242, 63), outline none, press area 1209px² |
| radio-group disabled | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border 1px rgb(96, 0, 0), outline none, press area 241px² | border 1px rgb(96, 0, 0), outline none, press area 1209px² |
| radio-group rest | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1209px² | border 1px rgb(255, 255, 255), outline none, press area 241px² | border 1px rgb(255, 255, 255), outline none, press area 1209px² |
| radio-group rest | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1209px² | border 1px rgb(0, 0, 0), outline none, press area 241px² | border 1px rgb(0, 0, 0), outline none, press area 1209px² |
| switch checked | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1815px² | border 1px rgb(0, 230, 255) at 80%, outline none, press area 557px² | border 1px rgb(0, 230, 255) at 80%, outline none, press area 1815px² |
| switch checked | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1815px² | border 1px rgb(5, 0, 73) at 80%, outline none, press area 557px² | border 1px rgb(5, 0, 73) at 80%, outline none, press area 1815px² |
| switch disabled | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1815px² | border 1px rgb(255, 255, 255), outline none, press area 557px² | border 1px rgb(255, 255, 255), outline none, press area 1815px² |
| switch disabled | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1815px² | border 1px rgb(0, 0, 0), outline none, press area 557px² | border 1px rgb(0, 0, 0), outline none, press area 1815px² |
| switch rest | desktop dark | border 1px rgb(255, 255, 255), outline none, press area 1815px² | border 1px rgb(255, 255, 255), outline none, press area 557px² | border 1px rgb(255, 255, 255), outline none, press area 1815px² |
| switch rest | desktop light | border 1px rgb(0, 0, 0), outline none, press area 1815px² | border 1px rgb(0, 0, 0), outline none, press area 557px² | border 1px rgb(0, 0, 0), outline none, press area 1815px² |

## The docs pages' examples

| Example: part | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| checkbox disabled: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| checkbox group: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| checkbox invalid: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| checkbox lead: A card's padding | all | 10px | 12px | 10px |
| checkbox lead: A card's width | desktop dark, desktop light | 384px | 384px | 384px |
| checkbox lead: A card's width | mobile dark, mobile light | 260px | 308px | 308px |
| checkbox lead: A control's place in its card | all | 12px down, 11px in | 14px down, 13px in | 12px down, 11px in |
| checkbox lead: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| checkbox table: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| radio-group choice card: A card's padding | all | 10px | 12px | 10px |
| radio-group choice card: A card's width | desktop dark, desktop light | 384px | 256px | 384px |
| radio-group choice card: A card's width | mobile dark, mobile light | 260px | 256px | 308px |
| radio-group choice card: A control's place in its card | all | 12px down, 11px in | 14px down, 13px in | 12px down, 11px in |
| radio-group choice card: Gap between choices | all | 8px | 12px | 8px |
| radio-group choice card: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| radio-group disabled: Gap between choices | all | 8px | 12px | 8px |
| radio-group disabled: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| radio-group fieldset: Gap between choices | all | 8px | 12px | 8px |
| radio-group fieldset: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| radio-group invalid: Gap between choices | all | 8px | 12px | 8px |
| radio-group invalid: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| radio-group lead: Gap between choices | all | 8px | 12px | 8px |
| radio-group lead: Sizes | all | 16px × 16px | 16px × 16px | 16px × 16px |
| switch choice card: A card's padding | all | 10px | 12px | 10px |
| switch choice card: A card's width | desktop dark, desktop light | 384px | 512px | 384px |
| switch choice card: A card's width | mobile dark, mobile light | 260px | 308px | 308px |
| switch choice card: A control's place in its card | all | 11px down, 11px in | 14px down, 13px in | 11px down, 11px in |
| switch choice card: Sizes | all | 32px × 18.39px | 32px × 18.39px | 32px × 18.39px |
| switch disabled: Sizes | all | 32px × 18.39px | 32px × 18.39px | 32px × 18.39px |
| switch invalid: Sizes | all | 32px × 18.39px | 32px × 18.39px | 32px × 18.39px |
| switch lead: Sizes | all | 32px × 18.39px | 32px × 18.39px | 32px × 18.39px |
| switch sizes: Sizes | all | 24px × 14px and 32px × 18.39px | 24px × 14px and 32px × 18.39px | 24px × 14px and 32px × 18.39px |
