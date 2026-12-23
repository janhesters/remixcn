# Input Group beside shadcn's Nova, before and after #1492

Captured 2026-12-23T15:21:30.596Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/input-group-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 92e122601. After: 3e2053415.

## Changed, and the same as Nova now

| Group, state: part: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| input alone, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| input alone, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| input alone, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| input alone, rest: group: press on the field and addons, inside the border box | all | 10464 px² | 11445 px² | 10464 px² |
| input alone, rest: group: press on the field and addons, past the border box | all | 327 px² | 0 px² | 327 px² |
| input alone, rest: control: size | all | 326px × 32px | 326px × 34px | 326px × 32px |
| input alone, rest: control: place | all | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| input alone, rest: control: press | all | 10791 px² | 11445 px² | 10791 px² |
| icon at the start, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| icon at the start, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon at the start, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| icon at the start, rest: group: press on the field and addons, inside the border box | all | 10392 px² | 11013 px² | 10392 px² |
| icon at the start, rest: group: press on the field and addons, past the border box | all | 303 px² | 0 px² | 303 px² |
| icon at the start, rest: control: size | all | 302px × 32px | 302px × 34px | 302px × 32px |
| icon at the start, rest: control: place | all | 25px in, 0px down | 25px in, 1px down | 25px in, 0px down |
| icon at the start, rest: control: press | all | 9999 px² | 10605 px² | 9999 px² |
| icon at the start, rest: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| icon at the start, rest: inline-start addon: place | all | 1px in, 2px down | 1px in, 10px down | 1px in, 2px down |
| icon at the start, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| icon at the start, rest: inline-start addon: press | all | 696 px² | 408 px² | 696 px² |
| icon at the start, rest: inline-start icon: place | all | 9px in, 8px down | 9px in, 10px down | 9px in, 8px down |
| text at both ends, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| text at both ends, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text at both ends, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text at both ends, rest: group: press on the field and addons, inside the border box | all | 10464 px² | 10059 px² | 10464 px² |
| text at both ends, rest: group: press on the field and addons, past the border box | all | 327 px² | 0 px² | 327 px² |
| text at both ends, rest: control: size | all | 227.28px × 32px | 227.28px × 34px | 227.28px × 32px |
| text at both ends, rest: control: place | all | 37.78px in, 0px down | 37.78px in, 1px down | 37.78px in, 0px down |
| text at both ends, rest: control: press | all | 7491 px² | 7959 px² | 7491 px² |
| text at both ends, rest: inline-start addon: size | all | 36.78px × 32px | 36.78px × 20px | 36.78px × 32px |
| text at both ends, rest: inline-start addon: place | all | 1px in, 0px down | 1px in, 8px down | 1px in, 0px down |
| text at both ends, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| text at both ends, rest: inline-start addon: press | all | 1221 px² | 777 px² | 1221 px² |
| text at both ends, rest: inline-start text: place | all | 9px in, 6px down | 9px in, 8px down | 9px in, 6px down |
| text at both ends, rest: inline-end addon: size | all | 61.94px × 32px | 61.94px × 20px | 61.94px × 32px |
| text at both ends, rest: inline-end addon: place | all | 265.06px in, 0px down | 265.06px in, 8px down | 265.06px in, 0px down |
| text at both ends, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 8px 0px 0px | 6px 8px 6px 0px |
| text at both ends, rest: inline-end addon: press | all | 2079 px² | 1323 px² | 2079 px² |
| text at both ends, rest: inline-end text: place | all | 265.06px in, 6px down | 265.06px in, 8px down | 265.06px in, 6px down |
| icon button, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| icon button, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon button, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| icon button, rest: control: place | all | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| icon button, rest: control: press | all | 9867 px² | 10440 px² | 9867 px² |
| text button, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| text button, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text button, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text button, rest: control: place | all | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| text button, rest: control: press | all | 8712 px² | 9248 px² | 8712 px² |
| text button, rest: inline-end button: size | all | 58.36px × 24px | 58.36px × 26px | 58.36px × 24px |
| text button, rest: inline-end button: press | all | 1460 px² | 1553 px² | 1460 px² |
| button at the start, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| button at the start, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| button at the start, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| button at the start, rest: group: press on the field and addons, inside the border box | all | 9021 px² | 9415 px² | 9021 px² |
| button at the start, rest: control: press | all | 8745 px² | 9275 px² | 8745 px² |
| button at the start, rest: inline-start button: size | all | 58.36px × 24px | 58.36px × 26px | 58.36px × 24px |
| button at the start, rest: inline-start button: press | all | 1443 px² | 1534 px² | 1443 px² |
| key, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| key, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| key, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| key, rest: control: place | all | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| key, rest: control: press | all | 9900 px² | 10514 px² | 9900 px² |
| text above an input, rest: group: size | desktop light, desktop dark | 328px × 68px | 328px × 72px | 328px × 68px |
| text above an input, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text above an input, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text above an input, rest: group: press on the field and addons, inside the border box | desktop light, desktop dark | 21909 px² | 23217 px² | 21909 px² |
| text above an input, rest: control: size | desktop light, desktop dark | 326px × 32px | 326px × 36px | 326px × 32px |
| text above an input, rest: control: press | desktop light, desktop dark | 10791 px² | 12099 px² | 10791 px² |
| text below an input, rest: group: size | desktop light, desktop dark | 328px × 68px | 328px × 72px | 328px × 68px |
| text below an input, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text below an input, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text below an input, rest: group: press on the field and addons, inside the border box | desktop light, desktop dark | 21909 px² | 23217 px² | 21909 px² |
| text below an input, rest: control: size | desktop light, desktop dark | 326px × 32px | 326px × 36px | 326px × 32px |
| text below an input, rest: control: press | desktop light, desktop dark | 10464 px² | 11772 px² | 10464 px² |
| text below an input, rest: block-end addon: place | desktop light, desktop dark | 1px in, 33px down | 1px in, 37px down | 1px in, 33px down |
| text below an input, rest: block-end text: place | desktop light, desktop dark | 11px in, 39px down | 11px in, 43px down | 11px in, 39px down |
| button below a textarea, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| button below a textarea, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| invalid, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, rest: group: press on the field and addons, inside the border box | all | 10392 px² | 11013 px² | 10392 px² |
| invalid, rest: group: press on the field and addons, past the border box | all | 303 px² | 0 px² | 303 px² |
| invalid, rest: control: size | all | 302px × 32px | 302px × 34px | 302px × 32px |
| invalid, rest: control: place | all | 25px in, 0px down | 25px in, 1px down | 25px in, 0px down |
| invalid, rest: control: press | all | 9999 px² | 10605 px² | 9999 px² |
| invalid, rest: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| invalid, rest: inline-start addon: place | all | 1px in, 2px down | 1px in, 10px down | 1px in, 2px down |
| invalid, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| invalid, rest: inline-start addon: press | all | 696 px² | 408 px² | 696 px² |
| invalid, rest: inline-start icon: place | all | 9px in, 8px down | 9px in, 10px down | 9px in, 8px down |
| disabled, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| disabled, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| disabled, rest: control: size | all | 302px × 32px | 302px × 34px | 302px × 32px |
| disabled, rest: control: place | all | 25px in, 0px down | 25px in, 1px down | 25px in, 0px down |
| disabled, rest: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| disabled, rest: inline-start addon: place | all | 1px in, 2px down | 1px in, 10px down | 1px in, 2px down |
| disabled, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| disabled, rest: inline-start icon: place | all | 9px in, 8px down | 9px in, 10px down | 9px in, 8px down |
| disabled button, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| disabled button, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled button, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| disabled button, rest: control: place | all | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| disabled button, rest: control: press | all | 9867 px² | 10440 px² | 9867 px² |
| right to left, rest: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| right to left, rest: group: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| right to left, rest: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| right to left, rest: group: press on the field and addons, inside the border box | all | 10392 px² | 10733 px² | 10392 px² |
| right to left, rest: group: press on the field and addons, past the border box | all | 303 px² | 0 px² | 303 px² |
| right to left, rest: control: size | all | 282px × 32px | 282px × 34px | 282px × 32px |
| right to left, rest: control: place | all | 21px in, 0px down | 21px in, 1px down | 21px in, 0px down |
| right to left, rest: control: press | all | 9306 px² | 9884 px² | 9306 px² |
| right to left, rest: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| right to left, rest: inline-start addon: place | all | 303px in, 2px down | 303px in, 10px down | 303px in, 2px down |
| right to left, rest: inline-start addon: press | all | 696 px² | 408 px² | 696 px² |
| right to left, rest: inline-end addon: size | all | 20px × 32px | 20px × 20px | 20px × 32px |
| right to left, rest: inline-end addon: place | all | 1px in, 0px down | 1px in, 8px down | 1px in, 0px down |
| right to left, rest: inline-end addon: press | all | 693 px² | 441 px² | 693 px² |
| icon at the start, focus: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| icon at the start, focus: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| icon at the start, focus: group: press on the field and addons, inside the border box | all | 10392 px² | 11013 px² | 10392 px² |
| icon at the start, focus: group: press on the field and addons, past the border box | all | 303 px² | 0 px² | 303 px² |
| icon at the start, focus: control: size | all | 302px × 32px | 302px × 34px | 302px × 32px |
| icon at the start, focus: control: place | all | 25px in, 0px down | 25px in, 1px down | 25px in, 0px down |
| icon at the start, focus: control: press | all | 9999 px² | 10605 px² | 9999 px² |
| icon at the start, focus: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| icon at the start, focus: inline-start addon: place | all | 1px in, 2px down | 1px in, 10px down | 1px in, 2px down |
| icon at the start, focus: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| icon at the start, focus: inline-start addon: press | all | 696 px² | 408 px² | 696 px² |
| icon at the start, focus: inline-start icon: place | all | 9px in, 8px down | 9px in, 10px down | 9px in, 8px down |
| button below a textarea, focus: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, focus: group: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| invalid, focus: group: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, focus: group: press on the field and addons, inside the border box | all | 10392 px² | 11013 px² | 10392 px² |
| invalid, focus: group: press on the field and addons, past the border box | all | 303 px² | 0 px² | 303 px² |
| invalid, focus: control: size | all | 302px × 32px | 302px × 34px | 302px × 32px |
| invalid, focus: control: place | all | 25px in, 0px down | 25px in, 1px down | 25px in, 0px down |
| invalid, focus: control: press | all | 9999 px² | 10605 px² | 9999 px² |
| invalid, focus: inline-start addon: size | all | 24px × 28px | 24px × 16px | 24px × 28px |
| invalid, focus: inline-start addon: place | all | 1px in, 2px down | 1px in, 10px down | 1px in, 2px down |
| invalid, focus: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| invalid, focus: inline-start addon: press | all | 696 px² | 408 px² | 696 px² |
| invalid, focus: inline-start icon: place | all | 9px in, 8px down | 9px in, 10px down | 9px in, 8px down |
| icon button, hover: group: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| icon button, hover: group: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon button, hover: group: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| icon button, hover: control: place | desktop light, desktop dark | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| icon button, hover: control: press | desktop light, desktop dark | 9867 px² | 10440 px² | 9867 px² |
| icon button, pressed: group: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| icon button, pressed: group: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon button, pressed: group: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| icon button, pressed: control: place | desktop light, desktop dark | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| icon button, pressed: control: press | desktop light, desktop dark | 9867 px² | 10440 px² | 9867 px² |
| text button, hover: group: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| text button, hover: group: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text button, hover: group: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text button, hover: control: place | desktop light, desktop dark | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| text button, hover: control: press | desktop light, desktop dark | 8712 px² | 9248 px² | 8712 px² |
| text button, hover: inline-end button: size | desktop light, desktop dark | 58.36px × 24px | 58.36px × 26px | 58.36px × 24px |
| text button, hover: inline-end button: press | desktop light, desktop dark | 1460 px² | 1553 px² | 1460 px² |
| text button, pressed: group: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| text button, pressed: group: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| text button, pressed: group: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| text button, pressed: control: place | desktop light, desktop dark | 1px in, 0px down | 1px in, 1px down | 1px in, 0px down |
| text button, pressed: control: press | desktop light, desktop dark | 8712 px² | 9248 px² | 8712 px² |
| text button, pressed: inline-end button: size | desktop light, desktop dark | 58.36px × 24px | 58.36px × 26px | 58.36px × 24px |
| text above an input, rest: group: size | mobile light, mobile dark | 328px × 70px | 328px × 76px | 328px × 70px |
| text above an input, rest: group: press on the field and addons, inside the border box | mobile light, mobile dark | 22563 px² | 24525 px² | 22563 px² |
| text above an input, rest: control: size | mobile light, mobile dark | 326px × 34px | 326px × 40px | 326px × 34px |
| text above an input, rest: control: press | mobile light, mobile dark | 11445 px² | 13407 px² | 11445 px² |
| text below an input, rest: group: size | mobile light, mobile dark | 328px × 70px | 328px × 76px | 328px × 70px |
| text below an input, rest: group: press on the field and addons, inside the border box | mobile light, mobile dark | 22563 px² | 24525 px² | 22563 px² |
| text below an input, rest: control: size | mobile light, mobile dark | 326px × 34px | 326px × 40px | 326px × 34px |
| text below an input, rest: control: press | mobile light, mobile dark | 11118 px² | 13080 px² | 11118 px² |
| text below an input, rest: block-end addon: place | mobile light, mobile dark | 1px in, 35px down | 1px in, 41px down | 1px in, 35px down |
| text below an input, rest: block-end text: place | mobile light, mobile dark | 11px in, 41px down | 11px in, 47px down | 11px in, 41px down |

## Still different from Nova

| Group, state: part: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| input alone, rest: control: padding | all | 4px 10px | 4px 10px | 0px 10px |
| icon at the start, rest: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| text at both ends, rest: control: padding | all | 4px 6px | 4px 6px | 0px 6px |
| icon button, rest: group: press on the field and addons, inside the border box | all | 9911 px² | 10580 px² | 9879 px² |
| icon button, rest: group: press on the field and addons, past the border box | all | 592 px² | 0 px² | 439 px² |
| icon button, rest: control: size | all | 298.8px × 32px | 298px × 34px | 298.81px × 32px |
| icon button, rest: control: padding | all | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| icon button, rest: inline-end addon: size | all | 32px × 36px | 28px × 24px | 27.19px × 36px |
| icon button, rest: inline-end addon: place | all | 299.8px in, -2px down | 299px in, 6px down | 299.81px in, -2px down |
| icon button, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| icon button, rest: inline-end addon: press | all | 636 px² | 140 px² | 451 px² |
| icon button, rest: inline-end button: place | all | 299.8px in, 4px down | 299px in, 6px down | 299.81px in, 4px down |
| text button, rest: group: press on the field and addons, inside the border box | all | 9036 px² | 9396 px² | 9004 px² |
| text button, rest: group: press on the field and addons, past the border box | all | 732 px² | 0 px² | 579 px² |
| text button, rest: control: size | all | 264.44px × 32px | 263.64px × 34px | 264.45px × 32px |
| text button, rest: control: padding | all | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| text button, rest: inline-end addon: size | all | 66.36px × 36px | 62.36px × 26px | 61.55px × 36px |
| text button, rest: inline-end addon: place | all | 265.44px in, -2px down | 264.64px in, 5px down | 265.45px in, -2px down |
| text button, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| text button, rest: inline-end addon: press | all | 1056 px² | 148 px² | 871 px² |
| text button, rest: inline-end button: place | all | 265.44px in, 4px down | 264.64px in, 5px down | 265.45px in, 4px down |
| text button, rest: inline-end button: padding | all | 0px 6px | 2px 6px | 1px 6px |
| button at the start, rest: group: press on the field and addons, past the border box | all | 764 px² | 0 px² | 579 px² |
| button at the start, rest: control: size | all | 264.44px × 32px | 263.64px × 34px | 264.45px × 32px |
| button at the start, rest: control: place | all | 62.56px in, 0px down | 63.36px in, 1px down | 62.55px in, 0px down |
| button at the start, rest: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| button at the start, rest: inline-start addon: size | all | 66.36px × 36px | 62.36px × 26px | 61.55px × 36px |
| button at the start, rest: inline-start addon: place | all | -3.8px in, -2px down | 1px in, 5px down | 1px in, -2px down |
| button at the start, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 0px 0px 4px | 6px 0px 6px 3.2px |
| button at the start, rest: inline-start addon: press | all | 1040 px² | 140 px² | 855 px² |
| button at the start, rest: inline-start button: place | all | 4.2px in, 4px down | 5px in, 5px down | 4.19px in, 4px down |
| button at the start, rest: inline-start button: padding | all | 0px 6px | 2px 6px | 1px 6px |
| key, rest: group: press on the field and addons, inside the border box | all | 10496 px² | 11081 px² | 10464 px² |
| key, rest: group: press on the field and addons, past the border box | all | 361 px² | 0 px² | 327 px² |
| key, rest: control: size | all | 300.39px × 32px | 300.41px × 34px | 300.41px × 32px |
| key, rest: control: padding | all | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| key, rest: inline-end addon: size | all | 28px × 32px | 25.59px × 20px | 25.59px × 32px |
| key, rest: inline-end addon: place | all | 301.39px in, 0px down | 301.41px in, 8px down | 301.41px in, 0px down |
| key, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 5.6px 0px 0px | 6px 5.6px 6px 0px |
| key, rest: inline-end addon: press | all | 957 px² | 567 px² | 891 px² |
| key, rest: inline-end key: place | all | 301.39px in, 6px down | 301.41px in, 8px down | 301.41px in, 6px down |
| button below a textarea, rest: block-end button: padding | all | 0px 10px | 4px 10px | 4px 10px |
| invalid, rest: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| disabled, rest: group: press on the field and addons, inside the border box | all | 725 px² | 11013 px² | 10392 px² |
| disabled, rest: group: press on the field and addons, past the border box | all | 0 px² | 0 px² | 303 px² |
| disabled, rest: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| disabled, rest: control: cursor | all | of the group behind it | default | default |
| disabled, rest: control: press | all | 0 px² | 10605 px² | 9999 px² |
| disabled, rest: inline-start addon: press | all | 725 px² | 408 px² | 696 px² |
| disabled button, rest: group: fill | desktop light, mobile light | rgb(229, 229, 229) at 50% | transparent | transparent |
| disabled button, rest: group: opacity | all | 0.5 | 1 | 1 |
| disabled button, rest: group: press on the field and addons, inside the border box | all | 10496 px² | 10580 px² | 9879 px² |
| disabled button, rest: group: press on the field and addons, past the border box | all | 592 px² | 0 px² | 439 px² |
| disabled button, rest: control: size | all | 298.8px × 32px | 298px × 34px | 298.81px × 32px |
| disabled button, rest: control: padding | all | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| disabled button, rest: inline-end addon: size | all | 32px × 36px | 28px × 24px | 27.19px × 36px |
| disabled button, rest: inline-end addon: place | all | 299.8px in, -2px down | 299px in, 6px down | 299.81px in, -2px down |
| disabled button, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| disabled button, rest: inline-end addon: press | all | 1221 px² | 140 px² | 451 px² |
| disabled button, rest: inline-end button: place | all | 299.8px in, 4px down | 299px in, 6px down | 299.81px in, 4px down |
| disabled button, rest: inline-end button: press | all | 0 px² | 585 px² | 585 px² |
| right to left, rest: control: padding | all | 4px 6px | 4px 6px | 0px 6px |
| right to left, rest: inline-start addon: padding | all | 6px 0px 6px 8px | 0px 8px 0px 0px | 6px 8px 6px 0px |
| right to left, rest: inline-start icon: place | all | 311px in, 8px down | 303px in, 10px down | 303px in, 8px down |
| right to left, rest: inline-end addon: padding | all | 6px 8px 6px 0px | 0px 0px 0px 8px | 6px 0px 6px 8px |
| right to left, rest: inline-end text: place | all | 1px in, 6px down | 9px in, 8px down | 9px in, 6px down |
| icon at the start, focus: group: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon at the start, focus: group: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| icon at the start, focus: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| button below a textarea, focus: group: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| button below a textarea, focus: group: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| button below a textarea, focus: block-end button: padding | all | 0px 10px | 4px 10px | 4px 10px |
| invalid, focus: group: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| invalid, focus: control: padding | all | 4px 10px 4px 6px | 4px 10px 4px 6px | 0px 10px 0px 6px |
| icon button, hover: group: press on the field and addons, inside the border box | desktop light, desktop dark | 9911 px² | 10580 px² | 9879 px² |
| icon button, hover: group: press on the field and addons, past the border box | desktop light, desktop dark | 592 px² | 0 px² | 439 px² |
| icon button, hover: control: size | desktop light, desktop dark | 298.8px × 32px | 298px × 34px | 298.81px × 32px |
| icon button, hover: control: padding | desktop light, desktop dark | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| icon button, hover: inline-end addon: size | desktop light, desktop dark | 32px × 36px | 28px × 24px | 27.19px × 36px |
| icon button, hover: inline-end addon: place | desktop light, desktop dark | 299.8px in, -2px down | 299px in, 6px down | 299.81px in, -2px down |
| icon button, hover: inline-end addon: padding | desktop light, desktop dark | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| icon button, hover: inline-end addon: press | desktop light, desktop dark | 636 px² | 140 px² | 451 px² |
| icon button, hover: inline-end button: place | desktop light, desktop dark | 299.8px in, 4px down | 299px in, 6px down | 299.81px in, 4px down |
| icon button, pressed: group: press on the field and addons, inside the border box | desktop light, desktop dark | 9911 px² | 10597 px² | 9879 px² |
| icon button, pressed: group: press on the field and addons, past the border box | desktop light, desktop dark | 592 px² | 0 px² | 439 px² |
| icon button, pressed: control: size | desktop light, desktop dark | 298.8px × 32px | 298px × 34px | 298.81px × 32px |
| icon button, pressed: control: padding | desktop light, desktop dark | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| icon button, pressed: inline-end addon: size | desktop light, desktop dark | 32px × 36px | 28px × 24px | 27.19px × 36px |
| icon button, pressed: inline-end addon: place | desktop light, desktop dark | 299.8px in, -2px down | 299px in, 6px down | 299.81px in, -2px down |
| icon button, pressed: inline-end addon: padding | desktop light, desktop dark | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| icon button, pressed: inline-end addon: press | desktop light, desktop dark | 636 px² | 157 px² | 451 px² |
| icon button, pressed: inline-end button: place | desktop light, desktop dark | 299.8px in, 5px down | 299px in, 7px down | 299.81px in, 5px down |
| text button, hover: group: press on the field and addons, inside the border box | desktop light, desktop dark | 9036 px² | 9396 px² | 9004 px² |
| text button, hover: group: press on the field and addons, past the border box | desktop light, desktop dark | 732 px² | 0 px² | 579 px² |
| text button, hover: control: size | desktop light, desktop dark | 264.44px × 32px | 263.64px × 34px | 264.45px × 32px |
| text button, hover: control: padding | desktop light, desktop dark | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| text button, hover: inline-end addon: size | desktop light, desktop dark | 66.36px × 36px | 62.36px × 26px | 61.55px × 36px |
| text button, hover: inline-end addon: place | desktop light, desktop dark | 265.44px in, -2px down | 264.64px in, 5px down | 265.45px in, -2px down |
| text button, hover: inline-end addon: padding | desktop light, desktop dark | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| text button, hover: inline-end addon: press | desktop light, desktop dark | 1056 px² | 148 px² | 871 px² |
| text button, hover: inline-end button: place | desktop light, desktop dark | 265.44px in, 4px down | 264.64px in, 5px down | 265.45px in, 4px down |
| text button, hover: inline-end button: padding | desktop light, desktop dark | 0px 6px | 2px 6px | 1px 6px |
| text button, pressed: group: press on the field and addons, inside the border box | desktop light, desktop dark | 9063 px² | 9448 px² | 9029 px² |
| text button, pressed: group: press on the field and addons, past the border box | desktop light, desktop dark | 732 px² | 0 px² | 579 px² |
| text button, pressed: control: size | desktop light, desktop dark | 264.44px × 32px | 263.64px × 34px | 264.45px × 32px |
| text button, pressed: control: padding | desktop light, desktop dark | 4px 6px 4px 10px | 4px 6px 4px 10px | 0px 6px 0px 10px |
| text button, pressed: inline-end addon: size | desktop light, desktop dark | 66.36px × 36px | 62.36px × 26px | 61.55px × 36px |
| text button, pressed: inline-end addon: place | desktop light, desktop dark | 265.44px in, -2px down | 264.64px in, 5px down | 265.45px in, -2px down |
| text button, pressed: inline-end addon: padding | desktop light, desktop dark | 6px 8px 6px 0px | 0px 4px 0px 0px | 6px 3.2px 6px 0px |
| text button, pressed: inline-end addon: press | desktop light, desktop dark | 1083 px² | 200 px² | 896 px² |
| text button, pressed: inline-end button: place | desktop light, desktop dark | 265.44px in, 5px down | 264.64px in, 6px down | 265.45px in, 5px down |
| text button, pressed: inline-end button: padding | desktop light, desktop dark | 0px 6px | 2px 6px | 1px 6px |
| text button, pressed: inline-end button: press | desktop light, desktop dark | 1433 px² | 1551 px² | 1435 px² |
| disabled button, rest: group: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| icon at the start, focus: group: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| icon at the start, focus: group: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| button below a textarea, focus: group: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| button below a textarea, focus: group: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| invalid, focus: group: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |

## Pixels painted differently from Nova, at rest

The same words in the same font, at two device pixels per CSS pixel.

| Group | Size and theme | Before | After |
| --- | --- | --- | --- |
| button at the start | desktop dark | another size: 328 × 36px against 328 × 32px | 163 of 41984 |
| button at the start | desktop light | another size: 328 × 36px against 328 × 32px | 161 of 41984 |
| button at the start | mobile dark | another size: 328 × 36px against 328 × 32px | 351 of 41984 |
| button at the start | mobile light | another size: 328 × 36px against 328 × 32px | 339 of 41984 |
| button below a textarea | desktop dark | 0 of 146944 | 0 of 146944 |
| button below a textarea | desktop light | 84 of 146944 | 0 of 146944 |
| button below a textarea | mobile dark | 1 of 146944 | 0 of 146944 |
| button below a textarea | mobile light | 85 of 146944 | 0 of 146944 |
| disabled button | desktop dark | another size: 328 × 36px against 328 × 32px | 41579 of 41984 |
| disabled button | desktop light | another size: 328 × 36px against 328 × 32px | 41604 of 41984 |
| disabled button | mobile dark | another size: 328 × 36px against 328 × 32px | 41560 of 41984 |
| disabled button | mobile light | another size: 328 × 36px against 328 × 32px | 41586 of 41984 |
| disabled | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| icon at the start | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| icon button | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| input alone | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| invalid | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| key | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| right to left | desktop dark | another size: 328 × 36px against 328 × 32px | 1514 of 41984 |
| right to left | desktop light | another size: 328 × 36px against 328 × 32px | 1507 of 41984 |
| right to left | mobile dark | another size: 328 × 36px against 328 × 32px | 734 of 41984 |
| right to left | mobile light | another size: 328 × 36px against 328 × 32px | 733 of 41984 |
| text above an input | desktop dark, desktop light | another size: 328 × 72px against 328 × 68px | 0 of 89216 |
| text above an input | mobile dark, mobile light | another size: 328 × 76px against 328 × 70px | 0 of 91840 |
| text at both ends | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| text below an input | desktop dark, desktop light | another size: 328 × 72px against 328 × 68px | 0 of 89216 |
| text below an input | mobile dark, mobile light | another size: 328 × 76px against 328 × 70px | 0 of 91840 |
| text button | desktop dark, mobile dark | another size: 328 × 36px against 328 × 32px | 105 of 41984 |
| text button | desktop light, mobile light | another size: 328 × 36px against 328 × 32px | 108 of 41984 |

## Presses and keys

On each site's own docs page, whose examples run. Clicks and taps land on the middle and one pixel inside the top and bottom edge.

| What | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Button example: Tab stops | desktop dark, desktop light | input https://x.com/shadcn → button Copy → div without a name → button without a name → input without a name → button without a name → input Type to search... → button Search | input Profile link → button Copy → button Connection → input Website → button Favorite → input Search → button Search | input Profile link → button Copy → button Connection → input Website → button Favorite → input Search → button Search |
| Custom Input with five typed lines | desktop dark, desktop light | 64px to 120px tall | 64px to 125px tall | 64px to 120px tall |
| Custom Input with five typed lines | mobile dark, mobile light | 64px to 140px tall | 64px to 140px tall | 64px to 140px tall |
| the footer below an input | desktop dark, desktop light | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field |
| the footer below an input | mobile dark, mobile light | 3 of 3 taps focus the field | 3 of 3 taps focus the field | 3 of 3 taps focus the field |
| the icon's addon, middle, top and bottom edge | desktop dark, desktop light | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field |
| the icon's addon, middle, top and bottom edge | mobile dark, mobile light | 3 of 3 taps focus the field | 3 of 3 taps focus the field | 3 of 3 taps focus the field |
| the info button | all | opens its popover in the window; Escape closes it, focus back on its trigger | opens its popover in the window; Escape closes it, focus back on its trigger | opens its popover in the window; Escape closes it, focus back on its trigger |
| the info popover's place | desktop dark, desktop light | 5.2px below the group, 5px out from its start, 4px between its lines | -2px below the group, -5px out from its start, 14px between its lines | 5px below the group, 4.8px out from its start, 4px between its lines |
| the info popover's place | mobile dark, mobile light | 4.9px below the group, 5px out from its start, 4px between its lines | -2px below the group, -5px out from its start, 14px between its lines | 5px below the group, 4.8px out from its start, 4px between its lines |
| the input's middle, top and bottom edge | desktop dark, desktop light | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field |
| the input's middle, top and bottom edge | mobile dark, mobile light | 3 of 3 taps focus the field | 3 of 3 taps focus the field | 3 of 3 taps focus the field |
| the text's addon, middle, top and bottom edge | desktop dark, desktop light | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field | 3 of 3 clicks focus the field |
| the text's addon, middle, top and bottom edge | mobile dark, mobile light | 3 of 3 taps focus the field | 3 of 3 taps focus the field | 3 of 3 taps focus the field |

## An enabled field beside a disabled button

The contrast of its text and placeholder against its fill, as painted.

| Field | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| beside a disabled button | desktop dark, mobile dark | text 5.03:1, placeholder 2.67:1 | text 17.50:1, placeholder 7.07:1 | text 17.50:1, placeholder 7.07:1 |
| beside a disabled button | desktop light, mobile light | text 3.67:1, placeholder 1.91:1 | text 19.80:1, placeholder 4.74:1 | text 19.80:1, placeholder 4.74:1 |

## Larger text

| Group | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Text at 32px | all | 32px tall, its text reaches past the box | 58px tall, its text fits | 56px tall, its text fits |

## In forced colors

| Group | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| disabled | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |
| focused | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline 2px rgb(255, 255, 255) | border 1px rgb(255, 255, 255), outline 2px rgb(255, 255, 255) |
| focused | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline 2px rgb(0, 0, 0) | border 1px rgb(0, 0, 0), outline 2px rgb(0, 0, 0) |
| invalid | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| invalid | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |

## With more contrast

| Group | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| disabled: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| input alone: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| input alone: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(134, 134, 134) | 1px rgb(134, 134, 134) |
| invalid: border | desktop dark, mobile dark | 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) | 1px rgb(255, 100, 103) |
| invalid: border | desktop light, mobile light | 1px rgb(231, 0, 11) | 1px rgb(225, 0, 0) | 1px rgb(225, 0, 0) |

## The docs page's examples

| Example: part | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| block-end: addons, px tall | all | 34, 46 | 34, 46 | 34, 46 |
| block-end: buttons, px tall | all | 32 | 32 | 32 |
| block-end: corners of groups and buttons | all | 10, 10, 10 | 10, 10, 10 | 10, 10, 10 |
| block-end: groups, px tall | desktop dark, desktop light | 70, 112 | 72, 112 | 68, 112 |
| block-end: groups, px tall | mobile dark, mobile light | 73, 112 | 76, 112 | 70, 112 |
| block-end: icons, wide | all | none | none | none |
| block-end: shadow | all | none | small | none |
| block-start: addons, px tall | all | 34, 38 | 34, 38 | 34, 38 |
| block-start: buttons, px tall | all | 24 | 24 | 24 |
| block-start: corners of groups and buttons | all | 10, 10, 7 | 10, 10, 7 | 10, 10, 7 |
| block-start: groups, px tall | desktop dark, desktop light | 70, 104 | 72, 104 | 68, 104 |
| block-start: groups, px tall | mobile dark, mobile light | 73, 104 | 76, 104 | 70, 104 |
| block-start: icons, wide | all | 16px, 16px | 16px, 16px | 16px, 16px |
| block-start: shadow | all | none | small | none |
| button: addons, px tall | all | 32, 36, 36, 36, 36 | 20, 24, 24, 24, 26 | 32, 36, 36, 36, 36 |
| button: buttons, px tall | all | 24, 24, 24, 24 | 24, 24, 24, 26 | 24, 24, 24, 24 |
| button: corners of groups and buttons | all | 10, 7, 16, 12, 12, 10, 7 | 10, 7, 18, 7, 7, 10, 7 | 10, 7, 16, 12, 12, 10, 7 |
| button: groups, px tall | all | 32, 32, 32 | 36, 36, 36 | 32, 32, 32 |
| button: icons, wide | all | 16px, 16px, 16px | 16px, 16px, 16px | 16px, 16px, 16px |
| button: shadow | all | none | small | none |
| custom-input: addons, px tall | all | 46 | 46 | 46 |
| custom-input: buttons, px tall | all | 32 | 32 | 32 |
| custom-input: corners of groups and buttons | all | 10, 10 | 10, 10 | 10, 10 |
| custom-input: groups, px tall | all | 112 | 112 | 112 |
| custom-input: icons, wide | all | none | none | none |
| custom-input: shadow | all | none | small | none |
| dropdown: addons, px tall | all | 36, 36 | 24, 24 | 36, 36 |
| dropdown: buttons, px tall | all | 24, 24 | 24, 24 | 24, 24 |
| dropdown: corners of groups and buttons | all | 10, 7, 10, 7 | 10, 7, 10, 7 | 10, 7, 10, 7 |
| dropdown: groups, px tall | all | 32, 32 | 36, 36 | 32, 32 |
| dropdown: icons, wide | all | 16px, 12px | 16px, 12px | 16px, 12px |
| dropdown: shadow | all | none | small | none |
| icon: addons, px tall | all | 28, 28, 28, 28, 28 | 16, 16, 16, 16, 16 | 28, 28, 28, 28, 28 |
| icon: buttons, px tall | all | none | none | none |
| icon: corners of groups and buttons | all | 10, 10, 10, 10 | 10, 10, 10, 10 | 10, 10, 10, 10 |
| icon: groups, px tall | all | 32, 32, 32, 32 | 36, 36, 36, 36 | 32, 32, 32, 32 |
| icon: icons, wide | all | 16px, 16px, 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px, 16px, 16px |
| icon: shadow | all | none | small | none |
| inline-end: addons, px tall | all | 28 | 16 | 28 |
| inline-end: buttons, px tall | all | none | none | none |
| inline-end: corners of groups and buttons | all | 10 | 10 | 10 |
| inline-end: groups, px tall | all | 32 | 36 | 32 |
| inline-end: icons, wide | all | 16px | 16px | 16px |
| inline-end: shadow | all | none | small | none |
| inline-start: addons, px tall | all | 28 | 16 | 28 |
| inline-start: buttons, px tall | all | none | none | none |
| inline-start: corners of groups and buttons | all | 10 | 10 | 10 |
| inline-start: groups, px tall | all | 32 | 36 | 32 |
| inline-start: icons, wide | all | 16px | 16px | 16px |
| inline-start: shadow | all | none | small | none |
| kbd: addons, px tall | all | 28, 32 | 16, 20 | 28, 32 |
| kbd: buttons, px tall | all | none | none | none |
| kbd: corners of groups and buttons | all | 10 | 10 | 10 |
| kbd: groups, px tall | all | 32 | 36 | 32 |
| kbd: icons, wide | all | 16px | 16px | 16px |
| kbd: shadow | all | none | small | none |
| lead: addons, px tall | all | 28, 32 | 16, 20 | 28, 32 |
| lead: buttons, px tall | all | none | none | none |
| lead: corners of groups and buttons | all | 10 | 10 | 10 |
| lead: groups, px tall | all | 32 | 36 | 32 |
| lead: icons, wide | all | 16px | 16px | 16px |
| lead: shadow | all | none | small | none |
| rtl: addons, px tall | all | 28, 28, 32, 32, 46 | 16, 16, 20, 20, 46 | 28, 28, 32, 32, 46 |
| rtl: buttons, px tall | all | 32 | 32 | 32 |
| rtl: corners of groups and buttons | all | 10, 10, 10, 10, 10 | 10, 10, 10, 10, 10 | 10, 10, 10, 10, 10 |
| rtl: groups, px tall | all | 32, 32, 32, 112 | 36, 36, 36, 112 | 32, 32, 32, 112 |
| rtl: icons, wide | all | 16px, 16px, 16px | 16px, 16px, 16px | 16px, 16px, 16px |
| rtl: shadow | all | none | small | none |
| spinner: addons, px tall | all | 28, 28, 28, 32, 32 | 16, 16, 16, 20, 20 | 28, 28, 28, 32, 32 |
| spinner: buttons, px tall | all | none | none | none |
| spinner: corners of groups and buttons | all | 10, 10, 10, 10 | 10, 10, 10, 10 | 10, 10, 10, 10 |
| spinner: groups, px tall | all | 32, 32, 32, 32 | 36, 36, 36, 36 | 32, 32, 32, 32 |
| spinner: icons, wide | all | 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px |
| spinner: shadow | all | none | small | none |
| text: addons, px tall | all | 30, 32, 32, 32, 32, 32 | 20, 20, 20, 20, 20, 30 | 30, 32, 32, 32, 32, 32 |
| text: buttons, px tall | all | none | none | none |
| text: corners of groups and buttons | all | 10, 10, 10, 10 | 10, 10, 10, 10 | 10, 10, 10, 10 |
| text: groups, px tall | all | 32, 32, 32, 96 | 36, 36, 36, 96 | 32, 32, 32, 96 |
| text: icons, wide | all | none | none | none |
| text: shadow | all | none | small | none |
| textarea: addons, px tall | all | 41, 49 | 41, 49 | 41, 49 |
| textarea: buttons, px tall | all | 32, 24, 24 | 32, 24, 24 | 32, 24, 24 |
| textarea: corners of groups and buttons | all | 10, 10, 7, 7 | 10, 10, 7, 7 | 10, 10, 7, 7 |
| textarea: groups, px tall | all | 292 | 292 | 292 |
| textarea: icons, wide | all | 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px | 16px, 16px, 16px, 16px |
| textarea: shadow | all | none | small | none |

## Every component page with an Input Group (row 24)

The heights of the groups each docs page shows in its examples, in the light theme.

| Page | Window | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button-group | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| button-group | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| calendar | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| calendar | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| combobox | desktop | 9 at 32px | 1 at 36px with a shadow | 1 at 32px |
| combobox | mobile | 9 at 32px | 1 at 36px with a shadow | 1 at 32px |
| date-picker | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| date-picker | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| empty | desktop | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| empty | mobile | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| input | desktop | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| input | mobile | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| input-group | desktop | 23 at 32px, 2 at 70px, 1 at 96px, 1 at 104px, 3 at 112px, 1 at 292px | 1 at 36px, 53 at 36px with a shadow, 1 at 66px, 2 at 66px with a shadow, 4 at 72px with a shadow, 1 at 96px with a shadow, 2 at 100px with a shadow, 2 at 104px with a shadow, 3 at 112px with a shadow, 1 at 136px with a shadow, 1 at 148px with a shadow, 1 at 272px with a shadow, 1 at 292px with a shadow | 54 at 32px, 3 at 66px, 4 at 68px, 1 at 96px, 2 at 100px, 2 at 104px, 3 at 112px, 1 at 136px, 1 at 148px, 1 at 272px, 1 at 292px |
| input-group | mobile | 23 at 32px, 2 at 73px, 1 at 96px, 1 at 104px, 3 at 112px, 1 at 292px | 1 at 36px, 53 at 36px with a shadow, 1 at 66px, 2 at 66px with a shadow, 4 at 76px with a shadow, 1 at 96px with a shadow, 2 at 100px with a shadow, 2 at 104px with a shadow, 3 at 112px with a shadow, 1 at 136px with a shadow, 1 at 148px with a shadow, 1 at 272px with a shadow, 1 at 292px with a shadow | 54 at 32px, 3 at 66px, 4 at 70px, 1 at 96px, 2 at 100px, 2 at 104px, 3 at 112px, 1 at 136px, 1 at 148px, 1 at 272px, 1 at 292px |
| kbd | desktop | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| kbd | mobile | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| message-scroller | desktop | 3 at 102px | 3 at 102px with a shadow | 3 at 102px |
| message-scroller | mobile | 3 at 102px | 3 at 102px with a shadow | 3 at 102px |
| spinner | desktop | 1 at 32px, 1 at 104px | 1 at 36px with a shadow, 1 at 104px with a shadow | 1 at 32px, 1 at 104px |
| spinner | mobile | 1 at 32px, 1 at 104px | 1 at 36px with a shadow, 1 at 104px with a shadow | 1 at 32px, 1 at 104px |
