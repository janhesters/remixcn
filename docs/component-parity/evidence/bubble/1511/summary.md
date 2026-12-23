# Bubble beside shadcn's Nova, before and after #1511

Captured 2026-12-23T06:05:57.830Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/bubble-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: eb7bd461a.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| ghost bubble, rest: size | all | 163.09px × 24.75px | 161.09px × 22.75px | 163.09px × 24.75px |
| reactions, bottom end, rest: size | all | 29px × 24px | 31px × 26px | 29px × 24px |
| reactions, bottom end, rest: place | all | 158.27px, 34.75px | 156.27px, 34.25px | 158.27px, 34.75px |
| reactions, bottom end, rest: border | all | none | 1px transparent | none |
| reactions, bottom start, rest: size | all | 90.97px × 24px | 92.97px × 26px | 90.97px × 24px |
| reactions, bottom start, rest: place | all | 12px, 34.75px | 12px, 34.25px | 12px, 34.75px |
| reactions, bottom start, rest: border | all | none | 1px transparent | none |
| reactions, top start, rest: size | all | 50px × 24px | 52px × 26px | 50px × 24px |
| reactions, top start, rest: place | all | 12px, -18px | 12px, -19.5px | 12px, -18px |
| reactions, top start, rest: border | all | none | 1px transparent | none |
| reactions, top end, rest: size | all | 29px × 24px | 31px × 26px | 29px × 24px |
| reactions, top end, rest: place | all | 158.27px, -18px | 156.27px, -19.5px | 158.27px, -18px |
| reactions, top end, rest: border | all | none | 1px transparent | none |
| reactions with a button, rest: size | all | 24px × 24px | 26px × 26px | 24px × 24px |
| reactions with a button, rest: place | all | 163.27px, 34.75px | 161.27px, 34.25px | 163.27px, 34.75px |
| reactions with a button, rest: border | all | none | 1px transparent | none |
| reaction button, rest: place | all | 163.27px, 34.75px | 162.27px, 35.25px | 163.27px, 34.75px |
| reaction button, rest: press | desktop light, desktop dark | 560 px² | 571 px² | 560 px² |
| secondary button, rest: cursor | all | default | pointer | default |
| tinted button, rest: cursor | all | default | pointer | default |
| ghost button, rest: size | all | 131.94px × 24.75px | 129.94px × 22.75px | 131.94px × 24.75px |
| ghost button, rest: cursor | all | default | pointer | default |
| ghost button, rest: press | desktop light, desktop dark | 3458 px² | 3144 px² | 3458 px² |
| reaction button, hover: place | desktop light, desktop dark | 163.27px, 34.75px | 162.27px, 35.25px | 163.27px, 34.75px |
| reaction button, hover: press | desktop light, desktop dark | 560 px² | 571 px² | 560 px² |
| reaction button, focus: place | all | 163.27px, 34.75px | 162.27px, 35.25px | 163.27px, 34.75px |
| reaction button, focus: press | desktop light, desktop dark | 560 px² | 571 px² | 560 px² |
| secondary button, hover: cursor | desktop light, desktop dark | default | pointer | default |
| secondary button, focus: cursor | all | default | pointer | default |
| tinted button, hover: cursor | desktop light, desktop dark | default | pointer | default |
| tinted button, focus: cursor | all | default | pointer | default |
| ghost button, hover: size | desktop light, desktop dark | 131.94px × 24.75px | 129.94px × 22.75px | 131.94px × 24.75px |
| ghost button, hover: cursor | desktop light, desktop dark | default | pointer | default |
| ghost button, hover: press | desktop light, desktop dark | 3458 px² | 3144 px² | 3458 px² |
| ghost button, focus: size | all | 131.94px × 24.75px | 129.94px × 22.75px | 131.94px × 24.75px |
| ghost button, focus: cursor | all | default | pointer | default |
| ghost button, focus: press | desktop light, desktop dark | 3458 px² | 3144 px² | 3458 px² |
| ghost button, rest: press | mobile light, mobile dark | 3325 px² | 3013 px² | 3325 px² |
| ghost button, focus: press | mobile light, mobile dark | 3325 px² | 3013 px² | 3325 px² |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| ghost bubble, rest: padding | all | 0px | 0px | 1px |
| ghost bubble, rest: border | all | 1px transparent | none | none |
| reactions, bottom end, rest: outline | all | none | none | 1px transparent |
| reactions, bottom start, rest: outline | all | none | none | 1px transparent |
| reactions, top start, rest: outline | all | none | none | 1px transparent |
| reactions, top end, rest: outline | all | none | none | 1px transparent |
| reactions with a button, rest: outline | all | none | none | 1px transparent |
| reactions with a button, rest: cursor | all | default | pointer | pointer |
| reaction button, rest: padding | all | 0px | 4px 0px | 4px 0px |
| reaction button, rest: cursor | all | default | pointer | pointer |
| ghost button, rest: padding | all | 0px | 0px | 1px |
| ghost button, rest: border | all | 1px transparent | none | none |
| reaction button, hover: padding | desktop light, desktop dark | 0px | 4px 0px | 4px 0px |
| reaction button, hover: cursor | desktop light, desktop dark | default | pointer | pointer |
| reaction button, focus: padding | all | 0px | 4px 0px | 4px 0px |
| reaction button, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| reaction button, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| reaction button, focus: cursor | all | default | pointer | pointer |
| secondary button, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px transparent | 1px transparent |
| secondary button, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| secondary button, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| tinted button, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px transparent | 1px transparent |
| tinted button, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| tinted button, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| ghost button, hover: padding | desktop light, desktop dark | 0px | 0px | 1px |
| ghost button, hover: border | desktop light, desktop dark | 1px transparent | none | none |
| ghost button, focus: padding | all | 0px | 0px | 1px |
| ghost button, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | none | none |
| ghost button, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| ghost button, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| default link, focus: border | desktop light, mobile light | 1px rgb(161, 161, 161) | 1px transparent | 1px transparent |
| default link, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| default link, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| reaction button, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| reaction button, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| secondary button, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px transparent | 1px transparent |
| secondary button, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| secondary button, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| tinted button, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px transparent | 1px transparent |
| tinted button, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| tinted button, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| ghost button, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | none | none |
| ghost button, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| ghost button, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| default link, focus: border | desktop dark, mobile dark | 1px rgb(115, 115, 115) | 1px transparent | 1px transparent |
| default link, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| default link, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Presses

Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| default link, desktop dark | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| default link, desktop light | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| default link, mobile dark | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |
| default link, mobile light | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |
| ghost button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| ghost button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| ghost button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| ghost button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| reaction button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| reaction button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| reaction button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| reaction button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| secondary button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| secondary button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| secondary button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| secondary button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| tinted button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| tinted button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| tinted button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| tinted button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |

## Reaction rows on the component pages

shadcn's docs pages draw Rhea, whose row has Nova's height.

| Page, size and theme | shadcn docs | Before | After |
| --- | --- | --- | --- |
| bubble, desktop dark | 11 rows, 24px | 13 rows, 26px | 13 rows, 24px |
| bubble, desktop light | 11 rows, 24px | 13 rows, 26px | 13 rows, 24px |
| bubble, mobile dark | 11 rows, 24px | 13 rows, 26px | 13 rows, 24px |
| bubble, mobile light | 11 rows, 24px | 13 rows, 26px | 13 rows, 24px |
| code-block, desktop dark | no row | no row | no row |
| code-block, desktop light | no row | no row | no row |
| code-block, mobile dark | no row | no row | no row |
| code-block, mobile light | no row | no row | no row |
| message-scroller, desktop dark | no row | no row | no row |
| message-scroller, desktop light | no row | no row | no row |
| message-scroller, mobile dark | no row | no row | no row |
| message-scroller, mobile light | no row | no row | no row |
| message, desktop dark | 1 rows, 24px | 2 rows, 26px | 2 rows, 24px |
| message, desktop light | 1 rows, 24px | 2 rows, 26px | 2 rows, 24px |
| message, mobile dark | 1 rows, 24px | 2 rows, 26px | 2 rows, 24px |
| message, mobile light | 1 rows, 24px | 2 rows, 26px | 2 rows, 24px |
| trace, desktop dark | no row | no row | no row |
| trace, desktop light | no row | no row | no row |
| trace, mobile dark | no row | no row | no row |
| trace, mobile light | no row | no row | no row |

## In forced colors

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| reactions, bottom end, desktop light | 29px × 24px, border none, outline none | 31px × 26px, border 1px rgb(0, 0, 0), outline none | 29px × 24px, border none, outline 1px rgb(0, 0, 0) |
| reactions with a button, desktop light | 24px × 24px, border none, outline none | 26px × 26px, border 1px rgb(0, 0, 0), outline none | 24px × 24px, border none, outline 1px rgb(0, 0, 0) |
| secondary bubble, desktop light | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none |
| ghost bubble, desktop light | 163.09px × 24.75px, border 1px rgb(0, 0, 0), outline none | 161.09px × 22.75px, border none, outline none | 163.09px × 24.75px, border none, outline none |
| reactions, bottom end, desktop dark | 29px × 24px, border none, outline none | 31px × 26px, border 1px rgb(255, 255, 255), outline none | 29px × 24px, border none, outline 1px rgb(255, 255, 255) |
| reactions with a button, desktop dark | 24px × 24px, border none, outline none | 26px × 26px, border 1px rgb(255, 255, 255), outline none | 24px × 24px, border none, outline 1px rgb(255, 255, 255) |
| secondary bubble, desktop dark | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none |
| ghost bubble, desktop dark | 163.09px × 24.75px, border 1px rgb(255, 255, 255), outline none | 161.09px × 22.75px, border none, outline none | 163.09px × 24.75px, border none, outline none |
| reactions, bottom end, mobile light | 29px × 24px, border none, outline none | 31px × 26px, border 1px rgb(0, 0, 0), outline none | 29px × 24px, border none, outline 1px rgb(0, 0, 0) |
| reactions with a button, mobile light | 24px × 24px, border none, outline none | 26px × 26px, border 1px rgb(0, 0, 0), outline none | 24px × 24px, border none, outline 1px rgb(0, 0, 0) |
| secondary bubble, mobile light | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none | 187.09px × 40.75px, border 1px rgb(0, 0, 0), outline none |
| ghost bubble, mobile light | 163.09px × 24.75px, border 1px rgb(0, 0, 0), outline none | 161.09px × 22.75px, border none, outline none | 163.09px × 24.75px, border none, outline none |
| reactions, bottom end, mobile dark | 29px × 24px, border none, outline none | 31px × 26px, border 1px rgb(255, 255, 255), outline none | 29px × 24px, border none, outline 1px rgb(255, 255, 255) |
| reactions with a button, mobile dark | 24px × 24px, border none, outline none | 26px × 26px, border 1px rgb(255, 255, 255), outline none | 24px × 24px, border none, outline 1px rgb(255, 255, 255) |
| secondary bubble, mobile dark | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none | 187.09px × 40.75px, border 1px rgb(255, 255, 255), outline none |
| ghost bubble, mobile dark | 163.09px × 24.75px, border 1px rgb(255, 255, 255), outline none | 161.09px × 22.75px, border none, outline none | 163.09px × 24.75px, border none, outline none |
