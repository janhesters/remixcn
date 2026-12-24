# Date Picker's Natural Language beside shadcn's

The shared comparison doesn't look up `DatePickerNaturalLanguage` yet. So [#1504's script](../../../batches/1504/date-picker.ts) read this example on 2026-12-24, on shadcn's live page and on a build of `cc7b3a12b`, with a mouse at 1280×800 and touch at 390×844, in light and dark.

Both pages got 2026-12-15 as their clock. RemixCN counts from the day its page was rendered, here 2026-12-24, so each typed text names a day nine days later than shadcn's. [Date Picker's record](../../../date-picker.md#what-still-differs) gives the reason of every other difference.

| Part | Window and theme | shadcn | RemixCN | Result |
| --- | --- | --- | --- | --- |
| text | Desktop light | text 14px / 20px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(10, 10, 10); padding 0px 6px 0px 10px; cursor text | Differs |
| pixels that take a press for the calendar button | Desktop | 24.6px × 24.6px | 24.8px × 24.4px | Differs |
| line below | Desktop light, Phone light | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px | Your post will be published on December 26, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px | Differs |
| calendar button, hover | Desktop light | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | Differs |
| open popup | Desktop | radius 10px; padding 0px; gap 10px; 8.17px below its button | radius 10px; padding 0px; gap 10px; 8px below its button | Differs |
| open popup's left and right against the field | Desktop | 104px, -4px | 102px, -4px | Differs |
| button while open | All four | aria-expanded false | aria-expanded true | Differs |
| focus once open | Desktop | Go to the Previous Month | the day 2026-12-26 | Differs |
| focus after Escape | All four | the button that opens the calendar | the text field | Differs |
| group, focused | Desktop light, Phone light | border 1px rgb(161, 161, 161); outline none | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) | Differs |
| value after picking the 20th | All four | December 20, 2026; focus on the button that opens the calendar | December 20, 2026; focus on the text field | Differs |
| Arrow Down in the field | All four | focus on Go to the Previous Month; 3 Tabs to a day; ArrowRight and Enter write  | focus on the day 2026-12-20; 0 Tabs to a day; ArrowRight and Enter write December 21, 2026 | Differs |
| typed "today" | Desktop light | December 15, 2026 | December 24, 2026 | Differs |
| typed "tomorrow" | Desktop light | December 16, 2026 | December 25, 2026 | Differs |
| typed "yesterday" | Desktop light | December 14, 2026 | December 23, 2026 | Differs |
| typed "in 2 days" | Desktop light | December 17, 2026 | December 26, 2026 | Differs |
| typed "in two days" | Desktop light | December 17, 2026 | December 26, 2026 | Differs |
| typed "2 days ago" | Desktop light | December 13, 2026 | December 22, 2026 | Differs |
| typed "next week" | Desktop light | December 22, 2026 | December 31, 2026 | Differs |
| typed "last week" | Desktop light | December 08, 2026 | December 17, 2026 | Differs |
| typed "in 3 weeks" | Desktop light | January 05, 2027 | January 14, 2027 | Differs |
| typed "03/04/2026" | Desktop light | March 04, 2026 | no day, with an error | Differs |
| typed "June 1" | Desktop light | June 01, 2027 | no day, with an error | Differs |
| typed "February 30, 2026" | Desktop light | June 01, 2027 | no day, with an error | Differs |
| typed "next friday" | Desktop light | December 25, 2026 | no day, with an error | Differs |
| typed "next month" | Desktop light | January 15, 2027 | no day, with an error | Differs |
| typed "soon" | Desktop light | January 15, 2027 | no day, with an error | Differs |
| group with 03/04/2026 | Desktop light, Phone light | border 1px rgb(229, 229, 229) | border 1px rgb(231, 0, 11) | Differs |
| text | Desktop dark | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(250, 250, 250); padding 0px 6px 0px 10px; cursor text | Differs |
| line below | Desktop dark, Phone dark | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px | Your post will be published on December 26, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px | Differs |
| group, focused | Desktop dark, Phone dark | border 1px rgb(115, 115, 115); outline none | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) | Differs |
| group with 03/04/2026 | Desktop dark, Phone dark | border 1px rgb(255, 255, 255) at 15% | border 1px rgb(255, 100, 103) | Differs |
| text | Phone light | text 16px / 24px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(10, 10, 10); padding 0px 6px 0px 10px; cursor text | Differs |
| pixels that take a press for the calendar button | Phone | 24.6px × 24.4px | 24.8px × 24.6px | Differs |
| open popup | Phone | radius 10px; padding 0px; gap 10px; 7.98px below its button | radius 10px; padding 0px; gap 10px; 8px below its button | Differs |
| open popup's left and right against the field | Phone | 44px, -4px | 42px, -4px | Differs |
| focus once open | Phone | div | the day 2026-12-26 | Differs |
| text | Phone dark | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(250, 250, 250); padding 0px 6px 0px 10px; cursor text | Differs |
| example | All four | shown | shown | Same |
| group | Desktop light | size 320px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 320px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | Same |
| value | All four | In 2 days; placeholder Tomorrow or next week | In 2 days; placeholder Tomorrow or next week | Same |
| pixels that take a press for the text | Desktop | 290.8px × 32.8px | 290.8px × 32.8px | Same |
| calendar button | Desktop light, Phone light | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | Same |
| calendar button's name | All four | Select date | Select date | Same |
| open calendar | All four | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | Same |
| previous, open | All four | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | Same |
| day, open | All four | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | Same |
| typed "June 1, 2026" | Desktop light | June 01, 2026 | June 01, 2026 | Same |
| typed "2026-06-01" | Desktop light | June 01, 2026 | June 01, 2026 | Same |
| group | Desktop dark | size 320px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 320px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | Same |
| calendar button | Desktop dark, Phone dark | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | Same |
| calendar button, hover | Desktop dark | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | Same |
| group | Phone light | size 260px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 260px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | Same |
| pixels that take a press for the text | Phone | 230.8px × 32.8px | 230.8px × 32.8px | Same |
| group | Phone dark | size 260px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 260px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | Same |
