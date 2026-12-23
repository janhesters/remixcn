# Attachment beside shadcn's Nova, before and after #1528

Captured 2026-12-23T09:16:38.005Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/attachment-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 350627548. After: 4216e7510.

A size is width × height, a place is measured from the card or, for a card in a group, from the group, and text is size / line height / weight.

## Changed, and the same as Nova now

| Part, state | Property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| idle, rest<br>uploading, rest<br>processing, rest<br>error, rest<br>done, rest<br>uploading image, rest<br>done image, rest<br>long name, rest<br>vertical, rest<br>vertical image, rest<br>vertical error, rest<br>vertical uploading image, rest<br>group card, rest<br>group card b, rest<br>group card c, rest<br>group card d, rest<br>button card, rest<br>link card, rest<br>vertical button card, rest<br>button card, focus<br>link card, focus<br>vertical button card, focus<br>group card, focus | padding | all | 8px | 8px 10px | 8px |
| idle: media, rest<br>uploading: media, rest<br>processing: media, rest<br>error: media, rest<br>done: media, rest<br>uploading image: media, rest<br>done image: media, rest<br>vertical: media, rest<br>vertical image: media, rest<br>vertical error: media, rest<br>vertical uploading image: media, rest<br>group card: media, rest<br>group card b: media, rest<br>group card c: media, rest<br>group card d: media, rest<br>button card: media, rest<br>link card: media, rest<br>vertical button card: media, rest | place | all | 9px, 9px | 11px, 9px | 9px, 9px |
| idle: icon, rest<br>uploading: icon, rest<br>processing: icon, rest<br>error: icon, rest<br>done: icon, rest<br>button card: icon, rest<br>link card: icon, rest | place | all | 21px, 21px | 23px, 21px | 21px, 21px |
| idle: content, rest<br>uploading: content, rest<br>processing: content, rest<br>error: content, rest<br>done: content, rest<br>uploading image: content, rest<br>done image: content, rest<br>button card: content, rest<br>link card: content, rest | size | desktop light, desktop dark | 286px × 35.5px | 282px × 35.5px | 286px × 35.5px |
| idle: content, rest<br>idle: title, rest<br>uploading: content, rest<br>uploading: title, rest<br>processing: content, rest<br>processing: title, rest<br>error: content, rest<br>error: title, rest<br>done: content, rest<br>done: title, rest<br>uploading image: content, rest<br>uploading image: title, rest<br>done image: content, rest<br>done image: title, rest<br>button card: content, rest<br>button card: title, rest<br>link card: content, rest<br>link card: title, rest | place | all | 57px, 11.25px | 59px, 11.25px | 57px, 11.25px |
| idle: title, rest<br>uploading: title, rest<br>processing: title, rest<br>error: title, rest<br>done: title, rest<br>uploading image: title, rest<br>done image: title, rest<br>button card: title, rest<br>link card: title, rest | size | desktop light, desktop dark | 286px × 17.5px | 282px × 17.5px | 286px × 17.5px |
| idle: description, rest<br>uploading: description, rest<br>processing: description, rest<br>error: description, rest<br>done: description, rest<br>uploading image: description, rest<br>done image: description, rest<br>long name: description, rest<br>button card: description, rest<br>link card: description, rest | size | desktop light, desktop dark | 286px × 16px | 282px × 16px | 286px × 16px |
| idle: description, rest<br>uploading: description, rest<br>processing: description, rest<br>error: description, rest<br>done: description, rest<br>uploading image: description, rest<br>done image: description, rest<br>button card: description, rest<br>link card: description, rest | place | all | 57px, 30.75px | 59px, 30.75px | 57px, 30.75px |
| idle: actions, rest<br>idle: action, rest<br>uploading: actions, rest<br>uploading: action, rest<br>processing: actions, rest<br>processing: action, rest<br>error: actions, rest<br>error: action, rest<br>done: actions, rest<br>done: action, rest<br>uploading image: actions, rest<br>uploading image: action, rest<br>done image: actions, rest<br>done image: action, rest<br>button card: actions, rest<br>button card: action, rest<br>link card: actions, rest<br>link card: action, rest | place | desktop light, desktop dark | 351px, 17px | 349px, 17px | 351px, 17px |
| sm, rest | padding | all | 6px | 6px 8px | 6px |
| sm: media, rest | place | all | 7px, 7.5px | 9px, 7.5px | 7px, 7.5px |
| sm: icon, rest | place | all | 15px, 15.5px | 17px, 15.5px | 15px, 15.5px |
| sm: content, rest | size | desktop light, desktop dark | 294px × 33px | 290px × 33px | 294px × 33px |
| sm: content, rest<br>sm: title, rest | place | all | 49px, 7px | 51px, 7px | 49px, 7px |
| sm: title, rest | size | desktop light, desktop dark | 294px × 15px | 290px × 15px | 294px × 15px |
| sm: description, rest | size | desktop light, desktop dark | 294px × 16px | 290px × 16px | 294px × 16px |
| sm: description, rest | place | all | 49px, 24px | 51px, 24px | 49px, 24px |
| sm: actions, rest<br>sm: action, rest | place | desktop light, desktop dark | 353px, 11.5px | 351px, 11.5px | 353px, 11.5px |
| xs, rest | padding | all | 4px | 4px 6px | 4px |
| xs: media, rest | place | all | 5px, 7.5px | 7px, 7.5px | 5px, 7.5px |
| xs: icon, rest | place | all | 12px, 14.5px | 14px, 14.5px | 12px, 14.5px |
| xs: content, rest | size | desktop light, desktop dark | 310px × 33px | 306px × 33px | 310px × 33px |
| xs: content, rest<br>xs: title, rest | place | all | 39px, 5px | 41px, 5px | 39px, 5px |
| xs: title, rest | size | desktop light, desktop dark | 310px × 15px | 306px × 15px | 310px × 15px |
| xs: description, rest | size | desktop light, desktop dark | 310px × 16px | 306px × 16px | 310px × 16px |
| xs: description, rest | place | all | 39px, 22px | 41px, 22px | 39px, 22px |
| xs: actions, rest<br>xs: action, rest | place | desktop light, desktop dark | 355px, 9.5px | 353px, 9.5px | 355px, 9.5px |
| vertical, rest<br>vertical image, rest<br>vertical error, rest<br>vertical uploading image, rest<br>group card, rest<br>group card b, rest<br>group card c, rest<br>group card d, rest<br>vertical button card, rest<br>vertical button card, focus<br>group card, focus | size | all | 120px × 163.5px | 120px × 159.5px | 120px × 163.5px |
| vertical: media, rest<br>vertical image: media, rest<br>vertical error: media, rest<br>vertical uploading image: media, rest<br>group card: media, rest<br>group card b: media, rest<br>group card c: media, rest<br>group card d: media, rest<br>vertical button card: media, rest | size | all | 102px × 102px | 98px × 98px | 102px × 102px |
| vertical: icon, rest<br>vertical error: icon, rest<br>group card b: icon, rest<br>group card c: icon, rest<br>group card d: icon, rest | place | all | 48px, 48px | 48px, 46px | 48px, 48px |
| vertical: content, rest<br>vertical image: content, rest<br>vertical error: content, rest<br>vertical uploading image: content, rest<br>group card: content, rest<br>group card b: content, rest<br>group card c: content, rest<br>group card d: content, rest<br>vertical button card: content, rest | size | all | 102px × 35.5px | 98px × 35.5px | 102px × 35.5px |
| vertical: content, rest<br>vertical image: content, rest<br>vertical error: content, rest<br>vertical uploading image: content, rest<br>group card: content, rest<br>group card b: content, rest<br>group card c: content, rest<br>group card d: content, rest<br>vertical button card: content, rest | place | all | 9px, 119px | 11px, 115px | 9px, 119px |
| vertical: title, rest<br>vertical image: title, rest<br>vertical error: title, rest<br>vertical uploading image: title, rest<br>group card: title, rest<br>group card b: title, rest<br>group card c: title, rest<br>group card d: title, rest<br>vertical button card: title, rest | size | all | 94px × 17.5px | 90px × 17.5px | 94px × 17.5px |
| vertical: title, rest<br>vertical image: title, rest<br>vertical error: title, rest<br>vertical uploading image: title, rest<br>group card: title, rest<br>group card b: title, rest<br>group card c: title, rest<br>group card d: title, rest<br>vertical button card: title, rest | place | all | 13px, 119px | 15px, 115px | 13px, 119px |
| vertical: description, rest<br>vertical image: description, rest<br>vertical error: description, rest<br>vertical uploading image: description, rest<br>group card: description, rest<br>group card b: description, rest<br>group card c: description, rest<br>group card d: description, rest<br>vertical button card: description, rest | size | all | 94px × 16px | 90px × 16px | 94px × 16px |
| vertical: description, rest<br>vertical image: description, rest<br>vertical error: description, rest<br>vertical uploading image: description, rest<br>group card: description, rest<br>group card b: description, rest<br>group card c: description, rest<br>group card d: description, rest<br>vertical button card: description, rest | place | all | 13px, 138.5px | 15px, 134.5px | 13px, 138.5px |
| vertical: actions, rest<br>vertical error: actions, rest<br>group card b: actions, rest<br>group card c: actions, rest<br>group card d: actions, rest | radius | all | 0px | 8px | 0px |
| vertical: actions, rest<br>vertical error: actions, rest<br>group card b: actions, rest<br>group card c: actions, rest<br>group card d: actions, rest | fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | transparent |
| group, rest | size | desktop light, desktop dark | 384px × 171.5px | 384px × 167.5px | 384px × 171.5px |
| group, rest | padding | all | 4px 0px | 4px | 4px 0px |
| group card, rest<br>group card, focus | place | all | 0px, 4px | 4px, 4px | 0px, 4px |
| group card: trigger, rest<br>group card b: trigger, rest<br>group card c: trigger, rest<br>group card d: trigger, rest<br>vertical button card: trigger, rest | size | all | 118px × 161.5px | 118px × 157.5px | 118px × 161.5px |
| group card: trigger, rest<br>group card b: trigger, rest<br>group card c: trigger, rest<br>group card d: trigger, rest<br>button card: trigger, rest<br>link card: trigger, rest<br>vertical button card: trigger, rest | radius | all | 0px | 14px | 0px |
| group card: trigger, rest<br>group card b: trigger, rest<br>group card c: trigger, rest<br>group card d: trigger, rest<br>button card: trigger, rest<br>vertical button card: trigger, rest | cursor | all | default | pointer | default |
| group card b, rest | place | all | 132px, 4px | 136px, 4px | 132px, 4px |
| group card b: trigger, rest | press | all | 18678 px² | 18072 px² | 18678 px² |
| group card c, rest | place | all | 264px, 4px | 268px, 4px | 264px, 4px |
| group card c: trigger, rest | press | desktop light, desktop dark | 18678 px² | 17646 px² | 18678 px² |
| group card d, rest | place | all | 396px, 4px | 400px, 4px | 396px, 4px |
| button card: trigger, rest<br>link card: trigger, rest | press | desktop light, desktop dark | 21206 px² | 21038 px² | 21206 px² |
| button card, hover<br>link card, hover<br>vertical button card, hover<br>group card, hover | padding | desktop light, desktop dark | 8px | 8px 10px | 8px |
| vertical button card, hover<br>group card, hover | size | desktop light, desktop dark | 120px × 163.5px | 120px × 159.5px | 120px × 163.5px |
| group card, hover | place | desktop light, desktop dark | 0px, 4px | 4px, 4px | 0px, 4px |
| vertical: actions, rest<br>vertical error: actions, rest<br>group card b: actions, rest<br>group card c: actions, rest<br>group card d: actions, rest | fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | transparent |
| idle: content, rest<br>uploading: content, rest<br>processing: content, rest<br>error: content, rest<br>done: content, rest<br>uploading image: content, rest<br>done image: content, rest<br>button card: content, rest<br>link card: content, rest | size | mobile light, mobile dark | 260px × 35.5px | 256px × 35.5px | 260px × 35.5px |
| idle: title, rest<br>uploading: title, rest<br>processing: title, rest<br>error: title, rest<br>done: title, rest<br>uploading image: title, rest<br>done image: title, rest<br>button card: title, rest<br>link card: title, rest | size | mobile light, mobile dark | 260px × 17.5px | 256px × 17.5px | 260px × 17.5px |
| idle: description, rest<br>uploading: description, rest<br>processing: description, rest<br>error: description, rest<br>done: description, rest<br>uploading image: description, rest<br>done image: description, rest<br>long name: description, rest<br>button card: description, rest<br>link card: description, rest | size | mobile light, mobile dark | 260px × 16px | 256px × 16px | 260px × 16px |
| idle: actions, rest<br>idle: action, rest<br>uploading: actions, rest<br>uploading: action, rest<br>processing: actions, rest<br>processing: action, rest<br>error: actions, rest<br>error: action, rest<br>done: actions, rest<br>done: action, rest<br>uploading image: actions, rest<br>uploading image: action, rest<br>done image: actions, rest<br>done image: action, rest<br>button card: actions, rest<br>button card: action, rest<br>link card: actions, rest<br>link card: action, rest | place | mobile light, mobile dark | 325px, 17px | 323px, 17px | 325px, 17px |
| sm: content, rest | size | mobile light, mobile dark | 268px × 33px | 264px × 33px | 268px × 33px |
| sm: title, rest | size | mobile light, mobile dark | 268px × 15px | 264px × 15px | 268px × 15px |
| sm: description, rest | size | mobile light, mobile dark | 268px × 16px | 264px × 16px | 268px × 16px |
| sm: actions, rest<br>sm: action, rest | place | mobile light, mobile dark | 327px, 11.5px | 325px, 11.5px | 327px, 11.5px |
| xs: content, rest | size | mobile light, mobile dark | 284px × 33px | 280px × 33px | 284px × 33px |
| xs: title, rest | size | mobile light, mobile dark | 284px × 15px | 280px × 15px | 284px × 15px |
| xs: description, rest | size | mobile light, mobile dark | 284px × 16px | 280px × 16px | 284px × 16px |
| xs: actions, rest<br>xs: action, rest | place | mobile light, mobile dark | 329px, 9.5px | 327px, 9.5px | 329px, 9.5px |
| group, rest | size | mobile light, mobile dark | 358px × 171.5px | 358px × 167.5px | 358px × 171.5px |
| group card c: trigger, rest | press | mobile light, mobile dark | 14940 px² | 13963 px² | 14940 px² |
| button card: trigger, rest<br>link card: trigger, rest | press | mobile light, mobile dark | 19724 px² | 19556 px² | 19724 px² |

## Still different from Nova

| Part, state | Property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| idle: action, rest<br>uploading: action, rest<br>processing: action, rest<br>error: action, rest<br>done: action, rest<br>uploading image: action, rest<br>done image: action, rest<br>sm: action, rest<br>xs: action, rest<br>default content only: action, rest<br>sm content only: action, rest<br>xs content only: action, rest<br>long name: action, rest<br>vertical: action, rest<br>vertical image: action, rest<br>vertical error: action, rest<br>vertical uploading image: action, rest<br>group card: action, rest<br>group card b: action, rest<br>group card c: action, rest<br>group card d: action, rest<br>button card: action, rest<br>link card: action, rest<br>vertical button card: action, rest | padding | all | 0px | 4px 0px | 4px 0px |
| long name, rest | size | desktop light, desktop dark | 384px × 58px | 384px × 71px | 384px × 71px |
| long name: media, rest | place | all | 9px, 9px | 11px, 15.5px | 9px, 15.5px |
| long name: icon, rest | place | all | 21px, 21px | 23px, 27.5px | 21px, 27.5px |
| long name: content, rest | size | desktop light, desktop dark | 286px × 35.5px | 282px × 53px | 286px × 53px |
| long name: content, rest<br>long name: title, rest | place | all | 57px, 11.25px | 59px, 9px | 57px, 9px |
| long name: title, rest | size | desktop light, desktop dark | 286px × 17.5px | 282px × 35px | 286px × 35px |
| long name: description, rest | place | all | 57px, 30.75px | 59px, 46px | 57px, 46px |
| long name: actions, rest<br>long name: action, rest | place | desktop light, desktop dark | 351px, 17px | 349px, 23.5px | 351px, 23.5px |
| vertical image: actions, rest<br>vertical uploading image: actions, rest<br>group card: actions, rest<br>vertical button card: actions, rest | radius | all | 0px | 8px | 8px |
| vertical image: actions, rest<br>vertical uploading image: actions, rest<br>group card: actions, rest<br>vertical button card: actions, rest | fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| group card: trigger, rest | press | all | 18678 px² | 18072 px² | 18716 px² |
| link card: trigger, rest | color | desktop light, mobile light | rgb(10, 10, 10) | rgb(0, 0, 238) | rgb(0, 0, 238) |
| vertical button card: trigger, rest | press | all | 18653 px² | 18077 px² | 18701 px² |
| button card, focus<br>link card, focus<br>vertical button card, focus<br>group card, focus | ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 1px | none | none |
| button card, focus<br>link card, focus<br>vertical button card, focus | outline | desktop light, mobile light | none | 2px solid rgb(161, 161, 161), offset 2px | 2px solid rgb(161, 161, 161), offset 2px |
| group card, focus | outline | desktop light, mobile light | none | 2px solid rgb(161, 161, 161), offset 2px | 2px solid rgb(161, 161, 161), offset -2px |
| vertical image: actions, rest<br>vertical uploading image: actions, rest<br>group card: actions, rest<br>vertical button card: actions, rest | fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | rgb(23, 23, 23) |
| link card: trigger, rest | color | desktop dark, mobile dark | rgb(250, 250, 250) | rgb(158, 158, 255) | rgb(158, 158, 255) |
| button card, focus<br>link card, focus<br>vertical button card, focus<br>group card, focus | ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 1px | none | none |
| button card, focus<br>link card, focus<br>vertical button card, focus | outline | desktop dark, mobile dark | none | 2px solid rgb(115, 115, 115), offset 2px | 2px solid rgb(115, 115, 115), offset 2px |
| group card, focus | outline | desktop dark, mobile dark | none | 2px solid rgb(115, 115, 115), offset 2px | 2px solid rgb(115, 115, 115), offset -2px |
| long name, rest | size | mobile light, mobile dark | 358px × 58px | 358px × 71px | 358px × 71px |
| long name: content, rest | size | mobile light, mobile dark | 260px × 35.5px | 256px × 53px | 260px × 53px |
| long name: title, rest | size | mobile light, mobile dark | 260px × 17.5px | 256px × 35px | 260px × 35px |
| long name: actions, rest<br>long name: action, rest | place | mobile light, mobile dark | 325px, 17px | 323px, 23.5px | 325px, 23.5px |

## Presses on the copied cards

Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.

| Card, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| button card, desktop dark | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| button card, desktop light | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| button card, mobile dark | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |
| button card, mobile light | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |
| group card, desktop dark | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| group card, desktop light | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| group card, mobile dark | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |
| group card, mobile light | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |
| link card, desktop dark | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action |
| link card, desktop light | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 clicks, 5 of 5 keys, a press on the action reaches only the action |
| link card, mobile dark | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action |
| link card, mobile light | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action | 5 of 5 taps, 5 of 5 keys, a press on the action reaches only the action |
| vertical button card, desktop dark | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| vertical button card, desktop light | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 clicks, 10 of 10 keys, a press on the action reaches only the action |
| vertical button card, mobile dark | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |
| vertical button card, mobile light | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action | 5 of 5 taps, 10 of 10 keys, a press on the action reaches only the action |

## The docs page's Trigger example

shadcn's docs page draws Rhea. These are presses on the real example.

| Step, size and theme | shadcn docs | Before | After |
| --- | --- | --- | --- |
| Cursor, desktop dark | button, default | button, pointer | button, default |
| Cursor, desktop light | button, default | button, pointer | button, default |
| Cursor, mobile dark | button, default | button, pointer | button, default |
| Cursor, mobile light | button, default | button, pointer | button, default |
| Enter, desktop dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Enter, desktop light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Enter, mobile dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Enter, mobile light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press 2px inside the start edge, desktop dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press 2px inside the start edge, desktop light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press 2px inside the start edge, mobile dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press 2px inside the start edge, mobile light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press in the middle, desktop dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press in the middle, desktop light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press in the middle, mobile dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press in the middle, mobile light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Press on Copy link, desktop dark | the dialog stays closed | the dialog stays closed | the dialog stays closed |
| Press on Copy link, desktop light | the dialog stays closed | the dialog stays closed | the dialog stays closed |
| Press on Copy link, mobile dark | the dialog stays closed | the dialog stays closed | the dialog stays closed |
| Press on Copy link, mobile light | the dialog stays closed | the dialog stays closed | the dialog stays closed |
| Space, desktop dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Space, desktop light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Space, mobile dark | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |
| Space, mobile light | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card | opens the dialog, Escape returns focus to the card |

## Red text for readers who ask for more contrast

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| error: description, desktop dark | rgb(255, 100, 103) at 80% | rgb(255, 142, 139) | rgb(255, 142, 139) |
| error: description, desktop light | rgb(231, 0, 11) at 80% | rgb(165, 5, 15) | rgb(165, 5, 15) |
| error: description, mobile dark | rgb(255, 100, 103) at 80% | rgb(255, 142, 139) | rgb(255, 142, 139) |
| error: description, mobile light | rgb(231, 0, 11) at 80% | rgb(165, 5, 15) | rgb(165, 5, 15) |
| error: icon, desktop dark | rgb(255, 100, 103) | rgb(255, 142, 139) | rgb(255, 142, 139) |
| error: icon, desktop light | rgb(231, 0, 11) | rgb(165, 5, 15) | rgb(165, 5, 15) |
| error: icon, mobile dark | rgb(255, 100, 103) | rgb(255, 142, 139) | rgb(255, 142, 139) |
| error: icon, mobile light | rgb(231, 0, 11) | rgb(165, 5, 15) | rgb(165, 5, 15) |

## In forced colors

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| button card with focus, desktop dark | outline none | outline 2px solid rgb(255, 255, 255), offset 2px | outline 2px solid rgb(255, 255, 255), offset 2px |
| button card with focus, desktop light | outline none | outline 2px solid rgb(0, 0, 0), offset 2px | outline 2px solid rgb(0, 0, 0), offset 2px |
| button card with focus, mobile dark | outline none | outline 2px solid rgb(255, 255, 255), offset 2px | outline 2px solid rgb(255, 255, 255), offset 2px |
| button card with focus, mobile light | outline none | outline 2px solid rgb(0, 0, 0), offset 2px | outline 2px solid rgb(0, 0, 0), offset 2px |
| done, desktop dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| done, desktop light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
| done, mobile dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| done, mobile light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
| error, desktop dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| error, desktop light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
| error, mobile dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| error, mobile light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
| group card with focus, desktop dark | outline none | outline 2px solid rgb(255, 255, 255), offset 2px | outline 2px solid rgb(255, 255, 255), offset -2px |
| group card with focus, desktop light | outline none | outline 2px solid rgb(0, 0, 0), offset 2px | outline 2px solid rgb(0, 0, 0), offset -2px |
| group card with focus, mobile dark | outline none | outline 2px solid rgb(255, 255, 255), offset 2px | outline 2px solid rgb(255, 255, 255), offset -2px |
| group card with focus, mobile light | outline none | outline 2px solid rgb(0, 0, 0), offset 2px | outline 2px solid rgb(0, 0, 0), offset -2px |
| idle, desktop dark | border 1px dashed rgb(255, 255, 255) | border 1px dashed rgb(255, 255, 255) | border 1px dashed rgb(255, 255, 255) |
| idle, desktop light | border 1px dashed rgb(0, 0, 0) | border 1px dashed rgb(0, 0, 0) | border 1px dashed rgb(0, 0, 0) |
| idle, mobile dark | border 1px dashed rgb(255, 255, 255) | border 1px dashed rgb(255, 255, 255) | border 1px dashed rgb(255, 255, 255) |
| idle, mobile light | border 1px dashed rgb(0, 0, 0) | border 1px dashed rgb(0, 0, 0) | border 1px dashed rgb(0, 0, 0) |
| xs, desktop dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| xs, desktop light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
| xs, mobile dark | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) | border 1px solid rgb(255, 255, 255) |
| xs, mobile light | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) | border 1px solid rgb(0, 0, 0) |
