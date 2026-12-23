# Date Picker beside shadcn's Nova

Captured 2026-12-23T13:22:21.040Z in Chromium 156.0.8078.4, headless, with 2026-12-15 as every page's today.

- shadcn: https://ui.shadcn.com/docs/components/base/date-picker, deployment dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2
- RemixCN before: main at f7cdc154f
- RemixCN after: this change on it

Sizes are CSS pixels, and colors are sRGB. [date-picker.json](date-picker.json) holds the same readings.

## Same as shadcn now

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · demo: example | shown | shown | shown |
| desktop light · demo: trigger's text | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default |
| desktop light · demo: trigger's words | Pick a date | Pick a date | Pick a date |
| desktop light · demo: calendar button, hover | fill rgb(245, 245, 245); color rgb(115, 115, 115) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(115, 115, 115) |
| desktop light · demo: open popup | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · demo: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · demo: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| desktop light · demo: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · demo: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · demo: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · basic: example | shown | shown | shown |
| desktop light · basic: trigger's words | Pick a date | Pick a date | Pick a date |
| desktop light · basic: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · basic: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · basic: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · basic: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · range: example | shown | shown | shown |
| desktop light · range: open calendar | size 424px × 258.28px; padding 8px | size 424px × 258.28px; padding 8px | size 424px × 258.28px; padding 8px |
| desktop light · range: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · range: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · range: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · date of birth: example | shown | shown | shown |
| desktop light · date of birth: trigger's words | Select date | Select date | Select date |
| desktop light · date of birth: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · date of birth: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · date of birth: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · date of birth: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · input: example | shown | shown | shown |
| desktop light · input: value | June 01, 2025; placeholder June 01, 2025 | 2025-06-01; placeholder YYYY-MM-DD | June 01, 2025; placeholder June 01, 2025 |
| desktop light · input: calendar button | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default |
| desktop light · input: calendar button's name | Select date | Choose a date | Select date |
| desktop light · input: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · input: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · input: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · input: typed "June 1, 2026" | 2026-06-01 | no day, with an error | 2026-06-01 |
| desktop light · input: typed "1 June 2026" | 2026-06-01 | no day, with an error | 2026-06-01 |
| desktop light · input: typed "Jun 1, 2026" | 2026-06-01 | no day, with an error | 2026-06-01 |
| desktop light · input: typed "2026-06-01" | 2026-06-01 | 2026-06-01 | 2026-06-01 |
| desktop light · time: example | shown | shown | shown |
| desktop light · time: trigger's words | Select date | Select date | Select date |
| desktop light · time: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · time: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · time: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · time: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · natural language: example | shown | missing | shown |
| desktop light · rtl: example | shown | shown | shown |
| desktop light · rtl: trigger's text | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default |
| desktop light · rtl: trigger's words | اختر تاريخًا | اختر تاريخًا | اختر تاريخًا |
| desktop light · rtl: calendar button, hover | fill rgb(245, 245, 245); color rgb(115, 115, 115) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(115, 115, 115) |
| desktop light · natural language: value | In 2 days; placeholder Tomorrow or next week | — | In 2 days; placeholder Tomorrow or next week |
| desktop light · rtl: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · rtl: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| desktop light · rtl: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop light · rtl: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop light · natural language: calendar button | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | — | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default |
| desktop light · natural language: calendar button's name | Select date | — | Select date |
| desktop light · rtl: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop light · natural language: line below | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px | — | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px |
| desktop light · natural language: open calendar | size 212px × 258.28px; padding 8px | — | size 212px × 258.28px; padding 8px |
| desktop light · natural language: previous, open | size 28px × 28px; gap 6px; radius 10px | — | size 28px × 28px; gap 6px; radius 10px |
| desktop light · natural language: day, open | size 28px × 28px; radius 10px; cursor default | — | size 28px × 28px; radius 10px; cursor default |
| desktop light · natural language: typed "today" | December 15, 2026 | — | December 15, 2026 |
| desktop light · natural language: typed "tomorrow" | December 16, 2026 | — | December 16, 2026 |
| desktop light · natural language: typed "yesterday" | December 14, 2026 | — | December 14, 2026 |
| desktop light · natural language: typed "in 2 days" | December 17, 2026 | — | December 17, 2026 |
| desktop light · natural language: typed "in two days" | December 17, 2026 | — | December 17, 2026 |
| desktop light · natural language: typed "2 days ago" | December 13, 2026 | — | December 13, 2026 |
| desktop light · natural language: typed "next week" | December 22, 2026 | — | December 22, 2026 |
| desktop light · natural language: typed "last week" | December 08, 2026 | — | December 08, 2026 |
| desktop light · natural language: typed "in 3 weeks" | January 05, 2027 | — | January 05, 2027 |
| desktop light · natural language: typed "June 1, 2026" | June 01, 2026 | — | June 01, 2026 |
| desktop light · natural language: typed "2026-06-01" | June 01, 2026 | — | June 01, 2026 |
| desktop dark · demo: example | shown | shown | shown |
| desktop dark · demo: trigger's text | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · demo: trigger's words | Pick a date | Pick a date | Pick a date |
| desktop dark · demo: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(161, 161, 161) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(161, 161, 161) |
| desktop dark · demo: open popup | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · demo: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · demo: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| desktop dark · demo: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · demo: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · demo: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · basic: example | shown | shown | shown |
| desktop dark · basic: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · basic: trigger's words | Pick a date | Pick a date | Pick a date |
| desktop dark · basic: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) |
| desktop dark · basic: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · basic: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · basic: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · basic: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · range: example | shown | shown | shown |
| desktop dark · range: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · range: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) |
| desktop dark · range: open calendar | size 424px × 258.28px; padding 8px | size 424px × 258.28px; padding 8px | size 424px × 258.28px; padding 8px |
| desktop dark · range: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · range: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · range: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · date of birth: example | shown | shown | shown |
| desktop dark · date of birth: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · date of birth: trigger's words | Select date | Select date | Select date |
| desktop dark · date of birth: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) |
| desktop dark · date of birth: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · date of birth: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · date of birth: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · date of birth: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · input: example | shown | shown | shown |
| desktop dark · input: text | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text |
| desktop dark · input: value | June 01, 2025; placeholder June 01, 2025 | 2025-06-01; placeholder YYYY-MM-DD | June 01, 2025; placeholder June 01, 2025 |
| desktop dark · input: calendar button | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default |
| desktop dark · input: calendar button's name | Select date | Choose a date | Select date |
| desktop dark · input: calendar button, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) |
| desktop dark · input: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · input: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · input: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · time: example | shown | shown | shown |
| desktop dark · time: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · time: trigger's words | Select date | Select date | Select date |
| desktop dark · time: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) |
| desktop dark · time: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · time: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · time: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · time: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · natural language: example | shown | missing | shown |
| desktop dark · rtl: example | shown | shown | shown |
| desktop dark · rtl: trigger's text | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default |
| desktop dark · rtl: trigger's words | اختر تاريخًا | اختر تاريخًا | اختر تاريخًا |
| desktop dark · rtl: calendar button, hover | fill rgb(255, 255, 255) at 7%; color rgb(161, 161, 161) | fill rgb(255, 255, 255) at 7%; color rgb(250, 250, 250) | fill rgb(255, 255, 255) at 7%; color rgb(161, 161, 161) |
| desktop dark · rtl: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · rtl: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| desktop dark · rtl: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · natural language: text | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | — | text 14px / 20px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text |
| desktop dark · rtl: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| desktop dark · natural language: value | In 2 days; placeholder Tomorrow or next week | — | In 2 days; placeholder Tomorrow or next week |
| desktop dark · rtl: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| desktop dark · natural language: calendar button | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | — | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default |
| desktop dark · natural language: calendar button's name | Select date | — | Select date |
| desktop dark · natural language: line below | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px | — | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px |
| desktop dark · natural language: calendar button, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | — | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) |
| desktop dark · natural language: open calendar | size 212px × 258.28px; padding 8px | — | size 212px × 258.28px; padding 8px |
| desktop dark · natural language: previous, open | size 28px × 28px; gap 6px; radius 10px | — | size 28px × 28px; gap 6px; radius 10px |
| desktop dark · natural language: day, open | size 28px × 28px; radius 10px; cursor default | — | size 28px × 28px; radius 10px; cursor default |
| phone light · demo: example | shown | shown | shown |
| phone light · demo: trigger's text | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default |
| phone light · demo: trigger's words | Pick a date | Pick a date | Pick a date |
| phone light · demo: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · demo: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| phone light · demo: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · demo: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · demo: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · basic: example | shown | shown | shown |
| phone light · basic: trigger's words | Pick a date | Pick a date | Pick a date |
| phone light · basic: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · basic: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · basic: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · basic: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · range: example | shown | shown | shown |
| phone light · range: open calendar | size 212px × 480.56px; padding 8px | size 212px × 480.56px; padding 8px | size 212px × 480.56px; padding 8px |
| phone light · range: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · range: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · range: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · date of birth: example | shown | shown | shown |
| phone light · date of birth: trigger's words | Select date | Select date | Select date |
| phone light · date of birth: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · date of birth: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · date of birth: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · date of birth: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · input: example | shown | shown | shown |
| phone light · input: value | June 01, 2025; placeholder June 01, 2025 | 2025-06-01; placeholder YYYY-MM-DD | June 01, 2025; placeholder June 01, 2025 |
| phone light · input: calendar button | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default |
| phone light · input: calendar button's name | Select date | Choose a date | Select date |
| phone light · input: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · input: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · input: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · time: example | shown | shown | shown |
| phone light · time: trigger's words | Select date | Select date | Select date |
| phone light · time: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · time: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · time: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · time: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · natural language: example | shown | missing | shown |
| phone light · rtl: example | shown | shown | shown |
| phone light · rtl: trigger's text | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(115, 115, 115); fill rgb(255, 255, 255); cursor default |
| phone light · rtl: trigger's words | اختر تاريخًا | اختر تاريخًا | اختر تاريخًا |
| phone light · rtl: open popup | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · rtl: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · rtl: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| phone light · rtl: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone light · rtl: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone light · rtl: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone light · natural language: value | In 2 days; placeholder Tomorrow or next week | — | In 2 days; placeholder Tomorrow or next week |
| phone light · natural language: calendar button | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default | — | size 24px × 24px; radius 7px; color rgb(115, 115, 115); cursor default |
| phone light · natural language: calendar button's name | Select date | — | Select date |
| phone light · natural language: line below | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px | — | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(115, 115, 115); padding 0px 4px |
| phone light · natural language: open calendar | size 212px × 258.28px; padding 8px | — | size 212px × 258.28px; padding 8px |
| phone light · natural language: previous, open | size 28px × 28px; gap 6px; radius 10px | — | size 28px × 28px; gap 6px; radius 10px |
| phone light · natural language: day, open | size 28px × 28px; radius 10px; cursor default | — | size 28px × 28px; radius 10px; cursor default |
| phone dark · demo: example | shown | shown | shown |
| phone dark · demo: trigger's text | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · demo: trigger's words | Pick a date | Pick a date | Pick a date |
| phone dark · demo: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · demo: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| phone dark · demo: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · demo: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · demo: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · basic: example | shown | shown | shown |
| phone dark · basic: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · basic: trigger's words | Pick a date | Pick a date | Pick a date |
| phone dark · basic: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · basic: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · basic: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · basic: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · range: example | shown | shown | shown |
| phone dark · range: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · range: open calendar | size 212px × 480.56px; padding 8px | size 212px × 480.56px; padding 8px | size 212px × 480.56px; padding 8px |
| phone dark · range: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · range: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · range: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · date of birth: example | shown | shown | shown |
| phone dark · date of birth: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · date of birth: trigger's words | Select date | Select date | Select date |
| phone dark · date of birth: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · date of birth: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · date of birth: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · date of birth: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · input: example | shown | shown | shown |
| phone dark · input: text | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text |
| phone dark · input: value | June 01, 2025; placeholder June 01, 2025 | 2025-06-01; placeholder YYYY-MM-DD | June 01, 2025; placeholder June 01, 2025 |
| phone dark · input: calendar button | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default |
| phone dark · input: calendar button's name | Select date | Choose a date | Select date |
| phone dark · input: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · input: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · input: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · time: example | shown | shown | shown |
| phone dark · time: trigger's text | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(250, 250, 250); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · time: trigger's words | Select date | Select date | Select date |
| phone dark · time: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · time: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · time: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · time: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · natural language: example | shown | missing | shown |
| phone dark · rtl: example | shown | shown | shown |
| phone dark · rtl: trigger's text | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default | text 14px / 20px, 400; color rgb(161, 161, 161); fill rgb(255, 255, 255) at 4%; cursor default |
| phone dark · rtl: trigger's words | اختر تاريخًا | اختر تاريخًا | اختر تاريخًا |
| phone dark · natural language: text | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text | — | text 16px / 24px, 400; color rgb(250, 250, 250); padding 4px 6px 4px 10px; cursor text |
| phone dark · natural language: value | In 2 days; placeholder Tomorrow or next week | — | In 2 days; placeholder Tomorrow or next week |
| phone dark · natural language: calendar button | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default | — | size 24px × 24px; radius 7px; color rgb(161, 161, 161); cursor default |
| phone dark · natural language: calendar button's name | Select date | — | Select date |
| phone dark · natural language: line below | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px | — | Your post will be published on December 17, 2026.; text 14px / 20px, 400; color rgb(161, 161, 161); padding 0px 4px |
| phone dark · rtl: open popup | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · rtl: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · rtl: button while open | aria-expanded true | aria-expanded true | aria-expanded true |
| phone dark · rtl: previous, open | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px | size 28px × 28px; gap 6px; radius 10px |
| phone dark · rtl: day, open | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 10px; cursor default |
| phone dark · rtl: focus after Escape | the button that opens the calendar | the button that opens the calendar | the button that opens the calendar |
| phone dark · natural language: open calendar | size 212px × 258.28px; padding 8px | — | size 212px × 258.28px; padding 8px |
| phone dark · natural language: previous, open | size 28px × 28px; gap 6px; radius 10px | — | size 28px × 28px; gap 6px; radius 10px |
| phone dark · natural language: day, open | size 28px × 28px; radius 10px; cursor default | — | size 28px × 28px; radius 10px; cursor default |

## Still different

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · demo: trigger | size 212px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) |
| desktop light · demo: open popup's left and right against the field | 0px, 0px | 0px, 2px | 0px, 2px |
| desktop light · demo: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop light · basic: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) |
| desktop light · basic: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| desktop light · basic: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · basic: open popup | radius 10px; padding 0px; gap 10px; 3.92px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · basic: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| desktop light · basic: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop light · basic: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop light · range: trigger | size 240px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(229, 229, 229) | size 240px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 240px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) |
| desktop light · range: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| desktop light · range: trigger's words | Jan 20, 2026 - Feb 09, 2026 | Jan 20 – Feb 9, 2026 | Jan 20 – Feb 9, 2026 |
| desktop light · range: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · range: open popup | radius 10px; padding 0px; gap 10px; 3.92px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · range: open popup's left and right against the field | 0px, 184px | 0px, 186px | 0px, 186px |
| desktop light · range: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop light · range: focus once open | Go to the Previous Month | the day 2026-01-20 | the day 2026-01-20 |
| desktop light · date of birth: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) |
| desktop light · date of birth: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| desktop light · date of birth: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · date of birth: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · date of birth: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| desktop light · date of birth: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop light · date of birth: focus once open | Go to the Previous Month | the day 2026-12-23 | the day 2026-12-23 |
| desktop light · input: group | size 192px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 192px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 192px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) |
| desktop light · input: text | text 14px / 20px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text | text 14px / 20px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text |
| desktop light · input: pixels that take a press for the text | 162.8px × 32.8px | 130px × 34.8px | 162px × 34.8px |
| desktop light · input: pixels that take a press for the calendar button | 24.6px × 24.6px | 24.8px × 24.4px | 24.8px × 24.8px |
| desktop light · input: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · input: open popup | radius 10px; padding 0px; gap 10px; 10.17px below its button | radius 10px; padding 0px; gap 10px; 10px below its button | radius 10px; padding 0px; gap 10px; 10px below its button |
| desktop light · input: open popup's left and right against the field | -16px, 4px | -19px, 3px | -19px, 3px |
| desktop light · input: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop light · input: focus once open | Go to the Previous Month | the day 2025-06-01 | the day 2025-06-01 |
| desktop light · input: focus after Escape | the button that opens the calendar | the text field | the text field |
| desktop light · input: group, focused | border 1px rgb(161, 161, 161); outline none | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) |
| desktop light · input: value after picking the 20th | June 20, 2025; focus on the button that opens the calendar | 2025-06-20; focus on the text field | June 20, 2025; focus on the text field |
| desktop light · input: Arrow Down in the field | focus on Go to the Previous Month; 2 Tabs to a day; ArrowRight and Enter write  | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write 2025-06-21 | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write June 21, 2025 |
| desktop light · input: typed "03/04/2026" | 2026-03-04 | no day, with an error | no day, with an error |
| desktop light · input: typed "June 1" | 2001-06-01 | no day, with an error | no day, with an error |
| desktop light · input: typed "February 30, 2026" | 2026-03-02 | no day, with an error | no day, with an error |
| desktop light · input: typed "2026-02-30" | 2026-03-02 | no day, with an error | no day, with an error |
| desktop light · input: typed "soon" | 2026-03-02 | no day, with an error | no day, with an error |
| desktop light · input: group with 03/04/2026 | border 1px rgb(229, 229, 229) | border 1px rgb(231, 0, 11) | border 1px rgb(231, 0, 11) |
| desktop light · time: trigger | size 180px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(229, 229, 229) | size 188px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) | size 188px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) |
| desktop light · time: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| desktop light · time: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · time: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · time: open popup's left and right against the field | 0px, 32px | 0px, 26px | 0px, 26px |
| desktop light · time: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop light · time: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop light · rtl: trigger | size 212px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) |
| desktop light · natural language: group | size 320px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | — | size 320px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) |
| desktop light · natural language: text | text 14px / 20px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | — | text 14px / 20px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text |
| desktop light · rtl: open popup | radius 10px; padding 0px; gap 10px; 3.8px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop light · rtl: open popup's left and right against the field | 0px, 0px | -2px, 0px | -2px, 0px |
| desktop light · rtl: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop light · natural language: pixels that take a press for the text | 290.8px × 32.8px | — | 290px × 34.8px |
| desktop light · natural language: pixels that take a press for the calendar button | 24.6px × 24.6px | — | 24.8px × 24.4px |
| desktop light · natural language: calendar button, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | — | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · natural language: open popup | radius 10px; padding 0px; gap 10px; 8.17px below its button | — | radius 10px; padding 0px; gap 10px; 8px below its button |
| desktop light · natural language: open popup's left and right against the field | 104px, -4px | — | 101px, -5px |
| desktop light · natural language: button while open | aria-expanded false | — | aria-expanded true |
| desktop light · natural language: focus once open | Go to the Previous Month | — | the day 2026-12-17 |
| desktop light · natural language: focus after Escape | the button that opens the calendar | — | the text field |
| desktop light · natural language: group, focused | border 1px rgb(161, 161, 161); outline none | — | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) |
| desktop light · natural language: value after picking the 20th | December 20, 2026; focus on the button that opens the calendar | — | December 20, 2026; focus on the text field |
| desktop light · natural language: Arrow Down in the field | focus on Go to the Previous Month; 3 Tabs to a day; ArrowRight and Enter write  | — | focus on the day 2026-12-20; 0 Tabs to a day; ArrowRight and Enter write December 21, 2026 |
| desktop light · natural language: typed "03/04/2026" | March 04, 2026 | — | no day, with an error |
| desktop light · natural language: typed "June 1" | June 01, 2027 | — | no day, with an error |
| desktop light · natural language: typed "February 30, 2026" | June 01, 2027 | — | no day, with an error |
| desktop light · natural language: typed "next friday" | December 25, 2026 | — | no day, with an error |
| desktop light · natural language: typed "next month" | January 15, 2027 | — | no day, with an error |
| desktop light · natural language: typed "soon" | January 15, 2027 | — | no day, with an error |
| desktop light · natural language: group with 03/04/2026 | border 1px rgb(229, 229, 229) | — | border 1px rgb(231, 0, 11) |
| desktop dark · demo: trigger | size 212px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · demo: open popup's left and right against the field | 0px, 0px | 0px, 2px | 0px, 2px |
| desktop dark · demo: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop dark · basic: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · basic: open popup | radius 10px; padding 0px; gap 10px; 3.92px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · basic: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| desktop dark · basic: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop dark · basic: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop dark · range: trigger | size 240px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(255, 255, 255) at 15% | size 240px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 240px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · range: trigger's words | Jan 20, 2026 - Feb 09, 2026 | Jan 20 – Feb 9, 2026 | Jan 20 – Feb 9, 2026 |
| desktop dark · range: open popup | radius 10px; padding 0px; gap 10px; 3.92px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · range: open popup's left and right against the field | 0px, 184px | 0px, 186px | 0px, 186px |
| desktop dark · range: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop dark · range: focus once open | Go to the Previous Month | the day 2026-01-20 | the day 2026-01-20 |
| desktop dark · date of birth: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · date of birth: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · date of birth: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| desktop dark · date of birth: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop dark · date of birth: focus once open | Go to the Previous Month | the day 2026-12-23 | the day 2026-12-23 |
| desktop dark · input: group | size 192px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 192px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 192px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · input: pixels that take a press for the text | 162.8px × 32.8px | 130px × 34.8px | 162px × 34.8px |
| desktop dark · input: pixels that take a press for the calendar button | 24.6px × 24.6px | 24.8px × 24.4px | 24.8px × 24.8px |
| desktop dark · input: open popup | radius 10px; padding 0px; gap 10px; 10.17px below its button | radius 10px; padding 0px; gap 10px; 10px below its button | radius 10px; padding 0px; gap 10px; 10px below its button |
| desktop dark · input: open popup's left and right against the field | -16px, 4px | -19px, 3px | -19px, 3px |
| desktop dark · input: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop dark · input: focus once open | Go to the Previous Month | the day 2025-06-01 | the day 2025-06-01 |
| desktop dark · input: focus after Escape | the button that opens the calendar | the text field | the text field |
| desktop dark · input: group, focused | border 1px rgb(115, 115, 115); outline none | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) |
| desktop dark · input: value after picking the 20th | June 20, 2025; focus on the button that opens the calendar | 2025-06-20; focus on the text field | June 20, 2025; focus on the text field |
| desktop dark · input: Arrow Down in the field | focus on Go to the Previous Month; 2 Tabs to a day; ArrowRight and Enter write  | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write 2025-06-21 | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write June 21, 2025 |
| desktop dark · input: group with 03/04/2026 | border 1px rgb(255, 255, 255) at 15% | border 1px rgb(255, 100, 103) | border 1px rgb(255, 100, 103) |
| desktop dark · time: trigger | size 180px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 188px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 188px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · time: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · time: open popup's left and right against the field | 0px, 32px | 0px, 26px | 0px, 26px |
| desktop dark · time: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| desktop dark · time: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop dark · rtl: trigger | size 212px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · rtl: open popup | radius 10px; padding 0px; gap 10px; 3.8px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| desktop dark · rtl: open popup's left and right against the field | 0px, 0px | -2px, 0px | -2px, 0px |
| desktop dark · rtl: focus once open | Go to the Previous Month | the day 2026-12-15 | the day 2026-12-15 |
| desktop dark · natural language: group | size 320px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | — | size 320px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% |
| desktop dark · natural language: pixels that take a press for the text | 290.8px × 32.8px | — | 290px × 34.8px |
| desktop dark · natural language: pixels that take a press for the calendar button | 24.6px × 24.6px | — | 24.8px × 24.4px |
| desktop dark · natural language: open popup | radius 10px; padding 0px; gap 10px; 8.17px below its button | — | radius 10px; padding 0px; gap 10px; 8px below its button |
| desktop dark · natural language: open popup's left and right against the field | 104px, -4px | — | 101px, -5px |
| desktop dark · natural language: button while open | aria-expanded false | — | aria-expanded true |
| desktop dark · natural language: focus once open | Go to the Previous Month | — | the day 2026-12-17 |
| desktop dark · natural language: focus after Escape | the button that opens the calendar | — | the text field |
| desktop dark · natural language: group, focused | border 1px rgb(115, 115, 115); outline none | — | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) |
| desktop dark · natural language: value after picking the 20th | December 20, 2026; focus on the button that opens the calendar | — | December 20, 2026; focus on the text field |
| desktop dark · natural language: Arrow Down in the field | focus on Go to the Previous Month; 3 Tabs to a day; ArrowRight and Enter write  | — | focus on the day 2026-12-20; 0 Tabs to a day; ArrowRight and Enter write December 21, 2026 |
| desktop dark · natural language: group with 03/04/2026 | border 1px rgb(255, 255, 255) at 15% | — | border 1px rgb(255, 100, 103) |
| phone light · demo: trigger | size 212px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) |
| phone light · demo: open popup | radius 10px; padding 0px; gap 10px; 4.13px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · demo: open popup's left and right against the field | 0px, 0px | 0px, 2px | 0px, 2px |
| phone light · demo: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone light · basic: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) |
| phone light · basic: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| phone light · basic: open popup | radius 10px; padding 0px; gap 10px; 3.84px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · basic: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| phone light · basic: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone light · basic: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone light · range: trigger | size 240px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(229, 229, 229) | size 240px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 240px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) |
| phone light · range: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| phone light · range: trigger's words | Jan 20, 2026 - Feb 09, 2026 | Jan 20 – Feb 9, 2026 | Jan 20 – Feb 9, 2026 |
| phone light · range: open popup | radius 10px; padding 0px; gap 10px; 4.23px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · range: open popup's left and right against the field | 0px, -28px | 0px, -26px | 0px, -26px |
| phone light · range: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone light · range: focus once open | div | the day 2026-01-20 | the day 2026-01-20 |
| phone light · date of birth: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(229, 229, 229) |
| phone light · date of birth: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| phone light · date of birth: open popup | radius 10px; padding 0px; gap 10px; 3.89px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · date of birth: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| phone light · date of birth: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone light · date of birth: focus once open | div | the day 2026-12-23 | the day 2026-12-23 |
| phone light · input: group | size 192px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 192px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) | size 192px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) |
| phone light · input: text | text 16px / 24px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text | text 16px / 24px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text |
| phone light · input: pixels that take a press for the text | 162.8px × 32.8px | 130px × 34.8px | 162px × 34.8px |
| phone light · input: pixels that take a press for the calendar button | 24.6px × 24.6px | 24.8px × 24.6px | 24.8px × 24.4px |
| phone light · input: open popup | radius 10px; padding 0px; gap 10px; 9.78px below its button | radius 10px; padding 0px; gap 10px; 10px below its button | radius 10px; padding 0px; gap 10px; 10px below its button |
| phone light · input: open popup's left and right against the field | -16px, 4px | -19px, 3px | -19px, 3px |
| phone light · input: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone light · input: focus once open | div | the day 2025-06-01 | the day 2025-06-01 |
| phone light · input: focus after Escape | the button that opens the calendar | the text field | the text field |
| phone light · input: group, focused | border 1px rgb(161, 161, 161); outline none | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) |
| phone light · input: value after picking the 20th | June 20, 2025; focus on the button that opens the calendar | 2025-06-20; focus on the text field | June 20, 2025; focus on the text field |
| phone light · input: Arrow Down in the field | focus on Go to the Previous Month; 2 Tabs to a day; ArrowRight and Enter write  | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write 2025-06-21 | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write June 21, 2025 |
| phone light · input: group with 03/04/2026 | border 1px rgb(229, 229, 229) | border 1px rgb(231, 0, 11) | border 1px rgb(231, 0, 11) |
| phone light · time: trigger | size 115px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(229, 229, 229) | size 160px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) | size 160px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(229, 229, 229) |
| phone light · time: trigger's text | text 14px / 20px, 400; color rgb(0, 0, 0); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default | text 14px / 20px, 400; color rgb(10, 10, 10); fill rgb(255, 255, 255); cursor default |
| phone light · time: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone light · time: open popup's left and right against the field | 0px, 97px | 0px, 54px | 0px, 54px |
| phone light · time: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone light · time: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone light · rtl: trigger | size 212px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(229, 229, 229) |
| phone light · rtl: open popup's left and right against the field | 0px, 0px | -2px, 0px | -2px, 0px |
| phone light · rtl: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone light · natural language: group | size 260px × 32px; radius 10px; fill none; border 1px rgb(229, 229, 229) | — | size 308px × 36px; radius 10px; fill none; border 1px rgb(229, 229, 229) |
| phone light · natural language: text | text 16px / 24px, 400; color rgb(0, 0, 0); padding 4px 6px 4px 10px; cursor text | — | text 16px / 24px, 400; color rgb(10, 10, 10); padding 4px 6px 4px 10px; cursor text |
| phone light · natural language: pixels that take a press for the text | 230.8px × 32.8px | — | 278px × 34.8px |
| phone light · natural language: pixels that take a press for the calendar button | 24.6px × 24.4px | — | 24.8px × 24.6px |
| phone light · natural language: open popup | radius 10px; padding 0px; gap 10px; 7.98px below its button | — | radius 10px; padding 0px; gap 10px; 8px below its button |
| phone light · natural language: open popup's left and right against the field | 44px, -4px | — | 89px, -5px |
| phone light · natural language: button while open | aria-expanded false | — | aria-expanded true |
| phone light · natural language: focus once open | div | — | the day 2026-12-17 |
| phone light · natural language: focus after Escape | the button that opens the calendar | — | the text field |
| phone light · natural language: group, focused | border 1px rgb(161, 161, 161); outline none | — | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) |
| phone light · natural language: value after picking the 20th | December 20, 2026; focus on the button that opens the calendar | — | December 20, 2026; focus on the text field |
| phone light · natural language: Arrow Down in the field | focus on Go to the Previous Month; 3 Tabs to a day; ArrowRight and Enter write  | — | focus on the day 2026-12-20; 0 Tabs to a day; ArrowRight and Enter write December 21, 2026 |
| phone light · natural language: group with 03/04/2026 | border 1px rgb(229, 229, 229) | — | border 1px rgb(231, 0, 11) |
| phone dark · demo: trigger | size 212px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · demo: open popup | radius 10px; padding 0px; gap 10px; 4.13px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · demo: open popup's left and right against the field | 0px, 0px | 0px, 2px | 0px, 2px |
| phone dark · demo: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone dark · basic: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · basic: open popup | radius 10px; padding 0px; gap 10px; 3.84px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · basic: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| phone dark · basic: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone dark · basic: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone dark · range: trigger | size 240px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(255, 255, 255) at 15% | size 240px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 240px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · range: trigger's words | Jan 20, 2026 - Feb 09, 2026 | Jan 20 – Feb 9, 2026 | Jan 20 – Feb 9, 2026 |
| phone dark · range: open popup | radius 10px; padding 0px; gap 10px; 4.23px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · range: open popup's left and right against the field | 0px, -28px | 0px, -26px | 0px, -26px |
| phone dark · range: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone dark · range: focus once open | div | the day 2026-01-20 | the day 2026-01-20 |
| phone dark · date of birth: trigger | size 176px × 32px; radius 10px; padding 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 176px × 32px; radius 10px; padding 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · date of birth: open popup | radius 10px; padding 0px; gap 10px; 3.89px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · date of birth: open popup's left and right against the field | 0px, 36px | 0px, 38px | 0px, 38px |
| phone dark · date of birth: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone dark · date of birth: focus once open | div | the day 2026-12-23 | the day 2026-12-23 |
| phone dark · input: group | size 192px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 192px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | size 192px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% |
| phone dark · input: pixels that take a press for the text | 162.8px × 32.8px | 130px × 34.8px | 162px × 34.8px |
| phone dark · input: pixels that take a press for the calendar button | 24.6px × 24.6px | 24.8px × 24.6px | 24.8px × 24.4px |
| phone dark · input: open popup | radius 10px; padding 0px; gap 10px; 9.78px below its button | radius 10px; padding 0px; gap 10px; 10px below its button | radius 10px; padding 0px; gap 10px; 10px below its button |
| phone dark · input: open popup's left and right against the field | -16px, 4px | -19px, 3px | -19px, 3px |
| phone dark · input: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone dark · input: focus once open | div | the day 2025-06-01 | the day 2025-06-01 |
| phone dark · input: focus after Escape | the button that opens the calendar | the text field | the text field |
| phone dark · input: group, focused | border 1px rgb(115, 115, 115); outline none | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) |
| phone dark · input: value after picking the 20th | June 20, 2025; focus on the button that opens the calendar | 2025-06-20; focus on the text field | June 20, 2025; focus on the text field |
| phone dark · input: Arrow Down in the field | focus on Go to the Previous Month; 2 Tabs to a day; ArrowRight and Enter write  | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write 2025-06-21 | focus on the day 2025-06-20; 0 Tabs to a day; ArrowRight and Enter write June 21, 2025 |
| phone dark · input: group with 03/04/2026 | border 1px rgb(255, 255, 255) at 15% | border 1px rgb(255, 100, 103) | border 1px rgb(255, 100, 103) |
| phone dark · time: trigger | size 115px × 32px; radius 10px; padding 0px 8px 0px 10px; border 1px rgb(255, 255, 255) at 15% | size 160px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% | size 160px × 32px; radius 10px; padding 4px 8px 4px 10px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · time: open popup | radius 10px; padding 0px; gap 10px; 4.17px below its button | radius 10px; padding 0px; gap 10px; 4px below its button | radius 10px; padding 0px; gap 10px; 4px below its button |
| phone dark · time: open popup's left and right against the field | 0px, 97px | 0px, 54px | 0px, 54px |
| phone dark · time: button while open | aria-expanded false | aria-expanded true | aria-expanded true |
| phone dark · time: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone dark · rtl: trigger | size 212px × 32px; radius 10px; padding 0px 10px 0px 8px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% | size 212px × 32px; radius 10px; padding 4px 10px 4px 8px; border 1px rgb(255, 255, 255) at 15% |
| phone dark · natural language: group | size 260px × 32px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% | — | size 308px × 36px; radius 10px; fill rgb(255, 255, 255) at 4%; border 1px rgb(255, 255, 255) at 15% |
| phone dark · natural language: pixels that take a press for the text | 230.8px × 32.8px | — | 278px × 34.8px |
| phone dark · natural language: pixels that take a press for the calendar button | 24.6px × 24.4px | — | 24.8px × 24.6px |
| phone dark · rtl: open popup's left and right against the field | 0px, 0px | -2px, 0px | -2px, 0px |
| phone dark · rtl: focus once open | div | the day 2026-12-15 | the day 2026-12-15 |
| phone dark · natural language: open popup | radius 10px; padding 0px; gap 10px; 7.98px below its button | — | radius 10px; padding 0px; gap 10px; 8px below its button |
| phone dark · natural language: open popup's left and right against the field | 44px, -4px | — | 89px, -5px |
| phone dark · natural language: button while open | aria-expanded false | — | aria-expanded true |
| phone dark · natural language: focus once open | div | — | the day 2026-12-17 |
| phone dark · natural language: focus after Escape | the button that opens the calendar | — | the text field |
| phone dark · natural language: group, focused | border 1px rgb(115, 115, 115); outline none | — | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) |
| phone dark · natural language: value after picking the 20th | December 20, 2026; focus on the button that opens the calendar | — | December 20, 2026; focus on the text field |
| phone dark · natural language: Arrow Down in the field | focus on Go to the Previous Month; 3 Tabs to a day; ArrowRight and Enter write  | — | focus on the day 2026-12-20; 0 Tabs to a day; ArrowRight and Enter write December 21, 2026 |
| phone dark · natural language: group with 03/04/2026 | border 1px rgb(255, 255, 255) at 15% | — | border 1px rgb(255, 100, 103) |

## Pictures

- desktop light: [examples](pairs/examples-desktop-light.webp) · [typed fields](pairs/typed-fields-desktop-light.webp) · [open calendars](pairs/open-calendars-desktop-light.webp)
- desktop dark: [examples](pairs/examples-desktop-dark.webp) · [typed fields](pairs/typed-fields-desktop-dark.webp) · [open calendars](pairs/open-calendars-desktop-dark.webp)
- phone light: [examples](pairs/examples-phone-light.webp) · [typed fields](pairs/typed-fields-phone-light.webp) · [open calendars](pairs/open-calendars-phone-light.webp)
- phone dark: [examples](pairs/examples-phone-dark.webp) · [typed fields](pairs/typed-fields-phone-dark.webp) · [open calendars](pairs/open-calendars-phone-dark.webp)
