# Input beside shadcn's Nova, before and after #1491

Captured 2026-12-23T06:30:00.184Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/input-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: 2304c34d4.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| placeholder, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| placeholder, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| placeholder, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| placeholder, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| value, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| value, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| disabled, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| disabled, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| disabled, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| invalid, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| file, empty, rest: size | all | 328px × 32px | 328px × 38px | 328px × 32px |
| file, empty, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, empty, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, empty, rest: file button | all | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, empty, rest: press | all | 10773 px² | 12747 px² | 10773 px² |
| file, chosen, rest: size | all | 328px × 32px | 328px × 38px | 328px × 32px |
| file, chosen, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, chosen, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, chosen, rest: file button | all | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, chosen, rest: press | all | 10773 px² | 12747 px² | 10773 px² |
| file, disabled, rest: size | all | 328px × 32px | 328px × 38px | 328px × 32px |
| file, disabled, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, disabled, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, disabled, rest: file button | all | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, invalid, rest: size | all | 328px × 32px | 328px × 38px | 328px × 32px |
| file, invalid, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, invalid, rest: file button | all | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, invalid, rest: press | all | 10773 px² | 12747 px² | 10773 px² |
| password, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| password, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| password, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| password, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| number, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| number, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| number, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| number, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| search, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| search, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| search, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| search, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| date, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| date, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| date, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| date, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| time, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| time, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| time, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| time, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| datetime-local, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| datetime-local, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| datetime-local, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| datetime-local, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| month, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| month, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| month, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| month, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| week, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| week, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| week, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| week, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| color, rest: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| color, rest: shadow | all | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| color, rest: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| color, rest: press | all | 10773 px² | 12089 px² | 10773 px² |
| value, hover: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| value, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, hover: press | desktop light, desktop dark | 10773 px² | 12089 px² | 10773 px² |
| value, focus: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| value, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| value, focus: press | all | 10773 px² | 12089 px² | 10773 px² |
| invalid, hover: size | desktop light, desktop dark | 328px × 32px | 328px × 36px | 328px × 32px |
| invalid, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, hover: press | desktop light, desktop dark | 10773 px² | 12089 px² | 10773 px² |
| invalid, focus: size | all | 328px × 32px | 328px × 36px | 328px × 32px |
| invalid, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| invalid, focus: press | all | 10773 px² | 12089 px² | 10773 px² |
| file, chosen, hover: size | desktop light, desktop dark | 328px × 32px | 328px × 38px | 328px × 32px |
| file, chosen, hover: shadow | desktop light, desktop dark | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, chosen, hover: transition | desktop light, desktop dark | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, chosen, hover: file button | desktop light, desktop dark | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, chosen, hover: press | desktop light, desktop dark | 10773 px² | 12747 px² | 10773 px² |
| file, chosen, focus: size | all | 328px × 32px | 328px × 38px | 328px × 32px |
| file, chosen, focus: transition | all | color, background-color, border-color | color, border-color, box-shadow | color, background-color, border-color |
| file, chosen, focus: file button | all | 24px tall, 4px after it | 28px tall, 8px after it | 24px tall, 4px after it |
| file, chosen, focus: press | all | 10773 px² | 12747 px² | 10773 px² |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| placeholder, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| value, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| disabled, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| disabled, rest: press | all | 0 px² | 12089 px² | 10773 px² |
| invalid, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| file, empty, rest: padding | all | 4px 10px | 4px 10px | 4px 10px 0px |
| file, chosen, rest: padding | all | 4px 10px | 4px 10px | 4px 10px 0px |
| file, disabled, rest: padding | all | 4px 10px | 4px 10px | 4px 10px 0px |
| file, disabled, rest: press | all | 0 px² | 12747 px² | 10773 px² |
| file, invalid, rest: padding | all | 4px 10px | 4px 10px | 4px 10px 0px |
| password, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| number, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| search, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| date, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| time, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| datetime-local, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| month, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| week, rest: padding | all | 4px 10px | 4px 10px | 0px 10px |
| value, hover: padding | desktop light, desktop dark | 4px 10px | 4px 10px | 0px 10px |
| value, focus: padding | all | 4px 10px | 4px 10px | 0px 10px |
| value, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| invalid, hover: padding | desktop light, desktop dark | 4px 10px | 4px 10px | 0px 10px |
| invalid, focus: padding | all | 4px 10px | 4px 10px | 0px 10px |
| invalid, focus: outline | desktop light, mobile light | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| file, chosen, hover: padding | desktop light, desktop dark | 4px 10px | 4px 10px | 4px 10px 0px |
| file, chosen, focus: padding | all | 4px 10px | 4px 10px | 4px 10px 0px |
| file, chosen, focus: shadow | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, chosen, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| value, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| value, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| invalid, focus: outline | desktop dark, mobile dark | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| file, chosen, focus: shadow | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none |
| file, chosen, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Pixels painted differently from Nova, at rest

The same words in the same font, at two device pixels per CSS pixel.

| Input | Size and theme | Before | After |
| --- | --- | --- | --- |
| color | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| date | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| datetime-local | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| disabled | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| file, chosen | all | another size: 328 × 38px against 328 × 32px | 0 of 41984 |
| file, disabled | all | another size: 328 × 38px against 328 × 32px | 0 of 41984 |
| file, empty | all | another size: 328 × 38px against 328 × 32px | 0 of 41984 |
| file, invalid | all | another size: 328 × 38px against 328 × 32px | 0 of 41984 |
| invalid | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| month | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| number | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| password | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| placeholder | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| search | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| time | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| value | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |
| week | all | another size: 328 × 36px against 328 × 32px | 0 of 41984 |

## Presses and keys

Clicks and taps land on the middle and one pixel inside each edge. A click on a file input opens its picker.

| Input | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled: clicks that reach it | desktop light, desktop dark | 0 of 5, 0 focus it | 0 of 5, 0 focus it | 0 of 5, 0 focus it |
| disabled: taps that reach it | mobile light, mobile dark | 0 of 5, 0 focus it | 0 of 5, 0 focus it | 0 of 5, 0 focus it |
| file, disabled: clicks that reach it | desktop light, desktop dark | 0 of 5, 0 focus it | 0 of 5, 0 focus it | 0 of 5, 0 focus it |
| file, disabled: taps that reach it | mobile light, mobile dark | 0 of 5, 0 focus it | 0 of 5, 0 focus it | 0 of 5, 0 focus it |
| file, empty: clicks from Enter | all | 1 | 1 | 1 |
| file, empty: clicks from Space | all | 1 | 1 | 1 |
| file, empty: clicks that reach it | desktop light, desktop dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |
| file, empty: taps that reach it | mobile light, mobile dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |
| invalid: clicks that reach it | desktop light, desktop dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |
| invalid: taps that reach it | mobile light, mobile dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |
| placeholder: typed text | all | Hello 123 | Hello 123 | Hello 123 |
| value: clicks that reach it | desktop light, desktop dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |
| value: taps that reach it | mobile light, mobile dark | 5 of 5, 5 focus it | 5 of 5, 5 focus it | 5 of 5, 5 focus it |

## Larger text

| Input | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Text at 32px | all | 32px box around a 48px line | 58px box around a 48px line | 50px box around a 48px line |

## In forced colors

| Input | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| disabled | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| disabled | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |
| invalid | desktop dark, mobile dark | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none | border 1px rgb(255, 255, 255), outline none |
| invalid | desktop light, mobile light | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none | border 1px rgb(0, 0, 0), outline none |
| value, focused | desktop dark, mobile dark | border 1px rgb(0, 230, 255) at 80%, outline none | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% | border 1px rgb(0, 230, 255) at 80%, outline 2px rgb(0, 230, 255) at 80% |
| value, focused | desktop light, mobile light | border 1px rgb(5, 0, 73) at 80%, outline none | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% | border 1px rgb(5, 0, 73) at 80%, outline 2px rgb(5, 0, 73) at 80% |

## The docs page's examples

| Example: part | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| badge: A field's gap | all | 8px | 12px | 12px |
| badge: Buttons | all | none | none | none |
| badge: Inputs | all | 32px | 36px | 32px |
| button-group: A field's gap | all | 8px | 12px | 12px |
| button-group: Buttons | all | 32px | 36px | 32px |
| button-group: Inputs | all | 32px | 36px | 32px |
| disabled: A field's gap | all | 8px | 12px | 12px |
| disabled: Buttons | all | none | none | none |
| disabled: Inputs | all | 32px | 36px | 32px |
| field-group: A field's gap | all | 8px | 12px | 12px |
| field-group: Buttons | all | 32px | 32px | 32px |
| field-group: Inputs | all | 32px | 36px | 32px |
| field: A field's gap | all | 8px | 12px | 12px |
| field: Buttons | all | none | none | none |
| field: Inputs | all | 32px | 36px | 32px |
| file: A field's gap | all | 8px | 12px | 12px |
| file: Buttons | all | none | none | none |
| file: Inputs | all | 32px | 38px | 32px |
| form: A field's gap | all | 8px | 12px | 12px |
| form: Buttons | all | 32px | 32px | 32px |
| form: Inputs | all | 32px | 36px | 32px |
| grid: A field's gap | all | 8px | 12px | 12px |
| grid: Buttons | all | none | none | none |
| grid: Inputs | all | 32px | 36px | 32px |
| inline: A field's gap | all | 8px | 12px | 12px |
| inline: Buttons | all | 32px | 32px | 32px |
| inline: Inputs | all | 32px | 36px | 32px |
| invalid: A field's gap | all | 8px | 12px | 12px |
| invalid: Buttons | all | none | none | none |
| invalid: Inputs | all | 32px | 36px | 32px |
| lead: A field's gap | all | 8px | 12px | 12px |
| lead: Buttons | all | none | none | none |
| lead: Inputs | all | 32px | 36px | 32px |
| required: A field's gap | all | 8px | 12px | 12px |
| required: Buttons | all | none | none | none |
| required: Inputs | all | 32px | 36px | 32px |
| rtl: A field's gap | all | 8px | 12px | 12px |
| rtl: Buttons | all | none | none | none |
| rtl: Inputs | all | 32px | 36px | 32px |

## The open Dialog

| Part | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Fields, gap between | all | 20px | 28px | 28px |
| Fields, gap inside | all | 8px | 12px | 12px |
| Fields, height | all | 54px | 62px | 58px |
| Focus on open | all | input | input | input |
| Footer, height | desktop light, desktop dark | 65px | 65px | 65px |
| Footer, height | mobile light, mobile dark | 105px | 105px | 105px |
| Header, height | all | 64px | 64px | 64px |
| Inputs, height | all | 32px | 36px | 32px |
| Panel, border | all | 0px | 1px | 1px |
| Panel, height | desktop light, desktop dark | 305px | 331px | 323px |
| Panel, height | mobile light, mobile dark | 345px | 371px | 363px |
| Panel, padding and gap | all | 16px, 16px | 16px, 16px | 16px, 16px |
| Panel, width | desktop light, desktop dark | 384px | 384px | 384px |
| Panel, width | mobile light, mobile dark | 358px | 358px | 358px |
| Username, pressed at its lower edge | all | focused | focused | focused |

## Every component page with an input (row 24)

The heights of the inputs each docs page shows, also in the popups its examples open, in the light theme.

| Page | Window | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button-group | desktop | 2 at 32px | 3 at 36px with a shadow | 2 at 32px and 1 at 36px |
| button-group | mobile | 2 at 32px | 3 at 36px with a shadow | 2 at 32px and 1 at 36px |
| calendar | desktop | none | none | none |
| calendar | mobile | none | none | none |
| card | desktop | 6 at 32px | 6 at 36px with a shadow | 6 at 32px |
| card | mobile | 6 at 32px | 6 at 36px with a shadow | 6 at 32px |
| collapsible | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| collapsible | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| combobox | desktop | none | 1 at 36px with a shadow | 1 at 32px |
| combobox | mobile | none | 1 at 36px with a shadow | 1 at 32px |
| data-table | desktop | 2 at 32px | 5 at 36px with a shadow | 5 at 32px |
| data-table | mobile | 2 at 32px | 5 at 36px with a shadow | 5 at 32px |
| date-picker | desktop | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| date-picker | mobile | 1 at 32px | 1 at 36px with a shadow | 1 at 32px |
| dialog | desktop | 5 at 32px | 5 at 36px with a shadow | 5 at 32px |
| dialog | mobile | 5 at 32px | 5 at 36px with a shadow | 5 at 32px |
| direction | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| direction | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| drawer | desktop | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| drawer | mobile | 2 at 32px | 2 at 36px with a shadow | 2 at 32px |
| empty | desktop | none | none | none |
| empty | mobile | none | none | none |
| field | desktop | 12 at 32px | 24 at 36px with a shadow | 24 at 32px |
| field | mobile | 12 at 32px | 24 at 36px with a shadow | 24 at 32px |
| input | desktop | 19 at 32px | 1 at 36px and 30 at 36px with a shadow and 2 at 38px with a shadow | 33 at 32px |
| input | mobile | 19 at 32px | 1 at 36px and 30 at 36px with a shadow and 2 at 38px with a shadow | 33 at 32px |
| input-group | desktop | none | 1 at 36px with a shadow | 1 at 32px |
| input-group | mobile | none | 1 at 36px with a shadow | 1 at 32px |
| kbd | desktop | none | none | none |
| kbd | mobile | none | none | none |
| label | desktop | 3 at 32px | 5 at 36px with a shadow | 5 at 32px |
| label | mobile | 3 at 32px | 5 at 36px with a shadow | 5 at 32px |
| message-scroller | desktop | none | none | none |
| message-scroller | mobile | none | none | none |
| popover | desktop | 6 at 32px | 6 at 36px with a shadow | 6 at 32px |
| popover | mobile | 6 at 32px | 6 at 36px with a shadow | 6 at 32px |
| questionnaire | desktop | none | 3 at 36px with a shadow | 3 at 32px |
| questionnaire | mobile | none | 3 at 36px with a shadow | 3 at 32px |
| select | desktop | none | 1 at 36px with a shadow | 1 at 32px |
| select | mobile | none | 1 at 36px with a shadow | 1 at 32px |
| sheet | desktop | 4 at 32px | 4 at 36px with a shadow | 4 at 32px |
| sheet | mobile | 4 at 32px | 4 at 36px with a shadow | 4 at 32px |
| sidebar | desktop | none | none | none |
| sidebar | mobile | none | none | none |
| spinner | desktop | none | none | none |
| spinner | mobile | none | none | none |
| table | desktop | none | 3 at 32px with a shadow | 3 at 32px |
| table | mobile | none | 3 at 34px with a shadow | 3 at 32px |
