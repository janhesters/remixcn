# Calendar beside shadcn's Nova

Captured 2026-12-23T08:15:22.510Z in Chromium 156.0.8078.4, headless, with 2026-12-15 as every page's today.

- shadcn: https://ui.shadcn.com/docs/components/base/calendar, deployment dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2
- RemixCN before: main at 9866f9564, bun run build:site
- RemixCN after: this change on main at 9866f9564, bun run build:site

Sizes are CSS pixels, and colors are sRGB. [calendar.json](calendar.json) holds the same readings.

## Same as shadcn now

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · date picker: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · date picker: weekday | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| desktop light · date picker: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| desktop light · date picker: day | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 8px; cursor pointer | size 28px × 28px; radius 10px; cursor default |
| desktop light · date picker: previous | size 28px × 28px; cursor default | size 28px × 28px; cursor default | size 28px × 28px; cursor default |
| desktop light · presets: calendar | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px |
| desktop light · time: calendar | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px |
| desktop light · booked: calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop light · custom: calendar | size 352px × 378.28px; padding 8px | size 352px × 378.28px; padding 8px | size 352px × 378.28px; padding 8px |
| desktop light · weeks: calendar | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px |
| desktop light · demo: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| desktop light · demo: weekday, 14px text on 20px lines around it | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| desktop light · demo: day | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default | size 28px × 28px; radius 8px; text 14px / 20px, 400; cursor pointer | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default |
| desktop light · demo: cell of picked today | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill none | radius 0px; fill rgb(245, 245, 245) |
| desktop light · demo: previous | size 28px × 28px; radius 10px; gap 6px; cursor default | size 28px × 28px; radius 10px; gap normal; cursor default | size 28px × 28px; radius 10px; gap 6px; cursor default |
| desktop light · demo: next at the last month | size 28px × 28px; opacity 50%; cursor default | size 28px × 28px; opacity 50%; cursor not-allowed | size 28px × 28px; opacity 50%; cursor default |
| desktop light · demo: select | cursor default | cursor pointer | cursor default |
| desktop light · basic: cell of today | radius 8px; fill rgb(245, 245, 245) | radius 0px; fill none | radius 8px; fill rgb(245, 245, 245) |
| desktop light · range: middle at the start of a row | radius 8px 0px 0px 8px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 8px 0px 0px 8px; fill rgb(245, 245, 245) |
| desktop light · range: middle | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) |
| desktop light · range: middle at the end of a row | radius 0px 8px 8px 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 0px 8px 8px 0px; fill rgb(245, 245, 245) |
| desktop light · booked: booked day | opacity 50%; color rgb(115, 115, 115) | opacity 100%; color rgb(115, 115, 115) | opacity 50%; color rgb(115, 115, 115) |
| desktop light · booked: disabled day that isn’t booked | opacity 25% | opacity 100% | opacity 25% |
| desktop light · basic: presses on a day’s middle and edges | 5 of 5 pick it | 5 of 5 pick it | 5 of 5 pick it |
| desktop light · basic: Enter on the picked day | unpicks it | unpicks it | unpicks it |
| desktop light · demo: a press on next at the last month | December 2026, focus on the button | December 2026, focus elsewhere | December 2026, focus on the button |
| desktop light · demo: a press on previous | November 2026 | November 2026 | November 2026 |
| desktop light · demo: March and 2024 from the selects | March 2024 | March 2024 | March 2024 |
| desktop light · persian: walk | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 | no such example | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 |
| desktop light · weeks: numbers | 01 02 03 04 05 | 1 2 3 4 5 | 01 02 03 04 05 |
| desktop dark · presets: calendar | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px |
| desktop dark · time: calendar | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px |
| desktop dark · date picker: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · date picker: weekday | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| desktop dark · date picker: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| desktop dark · date picker: day | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 8px; cursor pointer | size 28px × 28px; radius 10px; cursor default |
| desktop dark · date picker: previous | size 28px × 28px; cursor default | size 28px × 28px; cursor default | size 28px × 28px; cursor default |
| desktop dark · booked: calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| desktop dark · custom: calendar | size 352px × 378.28px; padding 8px | size 352px × 378.28px; padding 8px | size 352px × 378.28px; padding 8px |
| desktop dark · weeks: calendar | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px |
| desktop dark · demo: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| desktop dark · demo: weekday, 14px text on 20px lines around it | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| desktop dark · demo: day | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default | size 28px × 28px; radius 8px; text 14px / 20px, 400; cursor pointer | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default |
| desktop dark · demo: cell of picked today | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill none | radius 0px; fill rgb(38, 38, 38) |
| desktop dark · demo: previous | size 28px × 28px; radius 10px; gap 6px; cursor default | size 28px × 28px; radius 10px; gap normal; cursor default | size 28px × 28px; radius 10px; gap 6px; cursor default |
| desktop dark · demo: next at the last month | size 28px × 28px; opacity 50%; cursor default | size 28px × 28px; opacity 50%; cursor not-allowed | size 28px × 28px; opacity 50%; cursor default |
| desktop dark · demo: select | cursor default | cursor pointer | cursor default |
| desktop dark · basic: cell of today | radius 8px; fill rgb(38, 38, 38) | radius 0px; fill none | radius 8px; fill rgb(38, 38, 38) |
| desktop dark · range: start | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) |
| desktop dark · range: middle at the start of a row | radius 8px 0px 0px 8px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 8px 0px 0px 8px; fill rgb(38, 38, 38) |
| desktop dark · range: middle | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) |
| desktop dark · range: middle at the end of a row | radius 0px 8px 8px 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 0px 8px 8px 0px; fill rgb(38, 38, 38) |
| desktop dark · range: end | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) |
| desktop dark · booked: booked day | opacity 50%; color rgb(161, 161, 161) | opacity 100%; color rgb(161, 161, 161) | opacity 50%; color rgb(161, 161, 161) |
| desktop dark · basic: day, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) |
| desktop dark · basic: today, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) |
| desktop dark · demo: next at the last month, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill none; color rgb(250, 250, 250) | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) |
| desktop dark · booked: disabled day that isn’t booked | opacity 25% | opacity 100% | opacity 25% |
| desktop dark · basic: presses on a day’s middle and edges | 5 of 5 pick it | 5 of 5 pick it | 5 of 5 pick it |
| desktop dark · basic: Enter on the picked day | unpicks it | unpicks it | unpicks it |
| desktop dark · demo: a press on next at the last month | December 2026, focus on the button | December 2026, focus elsewhere | December 2026, focus on the button |
| desktop dark · demo: a press on previous | November 2026 | November 2026 | November 2026 |
| desktop dark · demo: March and 2024 from the selects | March 2024 | March 2024 | March 2024 |
| desktop dark · persian: walk | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 | no such example | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 |
| desktop dark · weeks: numbers | 01 02 03 04 05 | 1 2 3 4 5 | 01 02 03 04 05 |
| phone light · date picker: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · date picker: weekday | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| phone light · date picker: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| phone light · date picker: day | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 8px; cursor pointer | size 28px × 28px; radius 10px; cursor default |
| phone light · date picker: previous | size 28px × 28px; cursor default | size 28px × 28px; cursor default | size 28px × 28px; cursor default |
| phone light · presets: calendar | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px |
| phone light · time: calendar | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px |
| phone light · booked: calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone light · custom: calendar | size 296px × 330.28px; padding 8px | size 296px × 335.98px; padding 8px | size 296px × 330.28px; padding 8px |
| phone light · weeks: calendar | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px |
| phone light · demo: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| phone light · demo: weekday, 14px text on 20px lines around it | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| phone light · demo: day | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default | size 28px × 28px; radius 8px; text 14px / 20px, 400; cursor pointer | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default |
| phone light · demo: cell of picked today | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill none | radius 0px; fill rgb(245, 245, 245) |
| phone light · demo: previous | size 28px × 28px; radius 10px; gap 6px; cursor default | size 28px × 28px; radius 10px; gap normal; cursor default | size 28px × 28px; radius 10px; gap 6px; cursor default |
| phone light · demo: next at the last month | size 28px × 28px; opacity 50%; cursor default | size 28px × 28px; opacity 50%; cursor not-allowed | size 28px × 28px; opacity 50%; cursor default |
| phone light · demo: select | cursor default | cursor pointer | cursor default |
| phone light · basic: cell of today | radius 8px; fill rgb(245, 245, 245) | radius 0px; fill none | radius 8px; fill rgb(245, 245, 245) |
| phone light · range: middle at the start of a row | radius 8px 0px 0px 8px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 8px 0px 0px 8px; fill rgb(245, 245, 245) |
| phone light · range: middle | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) |
| phone light · range: middle at the end of a row | radius 0px 8px 8px 0px; fill rgb(245, 245, 245) | radius 0px; fill rgb(245, 245, 245) | radius 0px 8px 8px 0px; fill rgb(245, 245, 245) |
| phone light · booked: booked day | opacity 50%; color rgb(115, 115, 115) | opacity 100%; color rgb(115, 115, 115) | opacity 50%; color rgb(115, 115, 115) |
| phone light · booked: disabled day that isn’t booked | opacity 25% | opacity 100% | opacity 25% |
| phone light · basic: presses on a day’s middle and edges | 5 of 5 pick it | 5 of 5 pick it | 5 of 5 pick it |
| phone light · basic: Enter on the picked day | unpicks it | unpicks it | unpicks it |
| phone light · demo: a press on next at the last month | December 2026, focus on the button | December 2026, focus elsewhere | December 2026, focus on the button |
| phone light · demo: a press on previous | November 2026 | November 2026 | November 2026 |
| phone light · demo: March and 2024 from the selects | March 2024 | March 2024 | March 2024 |
| phone light · persian: walk | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 | no such example | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 |
| phone light · weeks: numbers | 01 02 03 04 05 | 1 2 3 4 5 | 01 02 03 04 05 |
| phone dark · date picker: open calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · date picker: weekday | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| phone dark · date picker: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| phone dark · date picker: day | size 28px × 28px; radius 10px; cursor default | size 28px × 28px; radius 8px; cursor pointer | size 28px × 28px; radius 10px; cursor default |
| phone dark · date picker: previous | size 28px × 28px; cursor default | size 28px × 28px; cursor default | size 28px × 28px; cursor default |
| phone dark · presets: calendar | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px | size 266px × 348.28px; padding 0px |
| phone dark · time: calendar | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px | size 196px × 242.28px; padding 0px |
| phone dark · booked: calendar | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px | size 212px × 258.28px; padding 8px |
| phone dark · custom: calendar | size 296px × 330.28px; padding 8px | size 296px × 335.98px; padding 8px | size 296px × 330.28px; padding 8px |
| phone dark · weeks: calendar | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px | size 240px × 258.28px; padding 8px |
| phone dark · demo: weekdays | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa |
| phone dark · demo: weekday, 14px text on 20px lines around it | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 | size 28px × 18.28px; text 12.8px / 18.2857px, 400 |
| phone dark · demo: day | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default | size 28px × 28px; radius 8px; text 14px / 20px, 400; cursor pointer | size 28px × 28px; radius 10px; text 14px / 14px, 400; cursor default |
| phone dark · demo: cell of picked today | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill none | radius 0px; fill rgb(38, 38, 38) |
| phone dark · demo: previous | size 28px × 28px; radius 10px; gap 6px; cursor default | size 28px × 28px; radius 10px; gap normal; cursor default | size 28px × 28px; radius 10px; gap 6px; cursor default |
| phone dark · demo: next at the last month | size 28px × 28px; opacity 50%; cursor default | size 28px × 28px; opacity 50%; cursor not-allowed | size 28px × 28px; opacity 50%; cursor default |
| phone dark · demo: select | cursor default | cursor pointer | cursor default |
| phone dark · basic: cell of today | radius 8px; fill rgb(38, 38, 38) | radius 0px; fill none | radius 8px; fill rgb(38, 38, 38) |
| phone dark · range: start | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) |
| phone dark · range: middle at the start of a row | radius 8px 0px 0px 8px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 8px 0px 0px 8px; fill rgb(38, 38, 38) |
| phone dark · range: middle | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) |
| phone dark · range: middle at the end of a row | radius 0px 8px 8px 0px; fill rgb(38, 38, 38) | radius 0px; fill rgb(38, 38, 38) | radius 0px 8px 8px 0px; fill rgb(38, 38, 38) |
| phone dark · range: end | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) | radius 8px; fill rgb(229, 229, 229) |
| phone dark · booked: booked day | opacity 50%; color rgb(161, 161, 161) | opacity 100%; color rgb(161, 161, 161) | opacity 50%; color rgb(161, 161, 161) |
| phone dark · booked: disabled day that isn’t booked | opacity 25% | opacity 100% | opacity 25% |
| phone dark · basic: presses on a day’s middle and edges | 5 of 5 pick it | 5 of 5 pick it | 5 of 5 pick it |
| phone dark · basic: Enter on the picked day | unpicks it | unpicks it | unpicks it |
| phone dark · demo: a press on next at the last month | December 2026, focus on the button | December 2026, focus elsewhere | December 2026, focus on the button |
| phone dark · demo: a press on previous | November 2026 | November 2026 | November 2026 |
| phone dark · demo: March and 2024 from the selects | March 2024 | March 2024 | March 2024 |
| phone dark · persian: walk | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 | no such example | خرداد ۱۴۰۴ → 2025-06-12 picked → اسفند ۱۴۰۳ → 30 days → its last day picks 2025-03-20, ۳۰ → فروردین ۱۴۰۴ → starts 2025-03-21 |
| phone dark · weeks: numbers | 01 02 03 04 05 | 1 2 3 4 5 | 01 02 03 04 05 |

## Still different

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · demo: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop light · persian: calendar | size 250px × 336.39px; padding 12px | no such example | size 250px × 333.19px; padding 12px |
| desktop light · basic: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop light · range: calendar | size 426px × 264.39px; padding 8px | size 426px × 260.28px; padding 8px | size 426px × 261.19px; padding 8px |
| desktop light · caption: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop light · rtl: calendar | size 270px × 312.39px; padding 8px | size 270px × 308.28px; padding 8px | size 270px × 309.19px; padding 8px |
| desktop light · demo: weekday | size 28px × 22.39px; text 12.8px / 22.4px, 400; color rgb(115, 115, 115) | size 28px × 18.28px; text 12.8px / 18.2857px, 400; color rgb(115, 115, 115) | size 28px × 19.19px; text 12.8px / 19.2px, 400; color rgb(115, 115, 115) |
| desktop light · demo: picked today | radius 10px; text 14px / 14px, 400; color rgb(250, 250, 250); fill rgb(0, 0, 0) | radius 8px; text 14px / 20px, 600; color rgb(250, 250, 250); fill rgb(23, 23, 23) | radius 10px; text 14px / 14px, 600; color rgb(250, 250, 250); fill rgb(23, 23, 23) |
| desktop light · basic: today | text 14px / 14px, 400; color rgb(0, 0, 0) | text 14px / 20px, 600; color rgb(10, 10, 10) | text 14px / 14px, 600; color rgb(10, 10, 10) |
| desktop light · range: start | radius 8px; fill rgb(0, 0, 0) | radius 8px; fill rgb(23, 23, 23) | radius 8px; fill rgb(23, 23, 23) |
| desktop light · range: end | radius 8px; fill rgb(0, 0, 0) | radius 8px; fill rgb(23, 23, 23) | radius 8px; fill rgb(23, 23, 23) |
| desktop light · presets: button widths | 87 87 87 134 134 | 73 95 91 130 136 | 86 86 86 133 133 |
| desktop light · basic: day, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · basic: today, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill rgb(245, 245, 245); color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · booked: picked day, hover | fill rgb(0, 0, 0); color rgb(250, 250, 250) | fill rgb(23, 23, 23); color rgb(250, 250, 250) | fill rgb(23, 23, 23); color rgb(250, 250, 250) |
| desktop light · demo: next at the last month, hover | fill rgb(245, 245, 245); color rgb(0, 0, 0) | fill none; color rgb(10, 10, 10) | fill rgb(245, 245, 245); color rgb(10, 10, 10) |
| desktop light · demo: next at the last month, pressed | moved none 0px 1px | moved no | moved matrix(1, 0, 0, 1, 0, 1) none |
| desktop light · basic: day, focus | outline none; border 0px solid | outline 2px rgb(161, 161, 161); border none | outline 2px rgb(161, 161, 161); border none |
| desktop light · persian: weekdays | ش ۱ش ۲ش ۳ش ۴ش ۵ش ج | — | ش ی د س چ پ ج |
| desktop light · caption: month select in one font | 42.91px × 20px, 924 px² | 42.91px × 24px, 1100 px² | 48.91px × 24px, 1225 px² |
| desktop light · caption: year select in one font | 49.16px × 20px, 1050 px² | 49.16px × 24px, 1250 px² | 55.16px × 24px, 1400 px² |
| desktop light · presets: button widths in one font and a card of 260px | 68 78 74 114 114 | 59 81 77 110 116 | 66 78 74 113 113 |
| desktop light · range: start in forced colors | border 0px solid | border 2px solid | border 2px solid |
| desktop light · caption: select in forced colors | border 0px solid | border 1px solid | border 1px solid |
| desktop dark · demo: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop dark · persian: calendar | size 250px × 336.39px; padding 12px | no such example | size 250px × 333.19px; padding 12px |
| desktop dark · basic: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop dark · range: calendar | size 426px × 264.39px; padding 8px | size 426px × 260.28px; padding 8px | size 426px × 261.19px; padding 8px |
| desktop dark · caption: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| desktop dark · rtl: calendar | size 270px × 312.39px; padding 8px | size 270px × 308.28px; padding 8px | size 270px × 309.19px; padding 8px |
| desktop dark · demo: weekday | size 28px × 22.39px; text 12.8px / 22.4px, 400; color rgb(161, 161, 161) | size 28px × 18.28px; text 12.8px / 18.2857px, 400; color rgb(161, 161, 161) | size 28px × 19.19px; text 12.8px / 19.2px, 400; color rgb(161, 161, 161) |
| desktop dark · demo: picked today | radius 10px; text 14px / 14px, 400; color rgb(23, 23, 23); fill rgb(229, 229, 229) | radius 8px; text 14px / 20px, 600; color rgb(23, 23, 23); fill rgb(229, 229, 229) | radius 10px; text 14px / 14px, 600; color rgb(23, 23, 23); fill rgb(229, 229, 229) |
| desktop dark · basic: today | text 14px / 14px, 400; color rgb(250, 250, 250) | text 14px / 20px, 600; color rgb(250, 250, 250) | text 14px / 14px, 600; color rgb(250, 250, 250) |
| desktop dark · presets: button widths | 87 87 87 134 134 | 73 95 91 130 136 | 86 86 86 133 133 |
| desktop dark · booked: picked day, hover | fill rgb(38, 38, 38) at 50%; color rgb(250, 250, 250) | fill rgb(229, 229, 229); color rgb(23, 23, 23) | fill rgb(229, 229, 229); color rgb(23, 23, 23) |
| desktop dark · demo: next at the last month, pressed | moved none 0px 1px | moved no | moved matrix(1, 0, 0, 1, 0, 1) none |
| desktop dark · basic: day, focus | outline none; border 0px solid | outline 2px rgb(115, 115, 115); border none | outline 2px rgb(115, 115, 115); border none |
| desktop dark · caption: month select in one font | 42.91px × 20px, 924 px² | 42.91px × 24px, 1100 px² | 48.91px × 24px, 1225 px² |
| desktop dark · caption: year select in one font | 49.16px × 20px, 1050 px² | 49.16px × 24px, 1250 px² | 55.16px × 24px, 1400 px² |
| desktop dark · presets: button widths in one font and a card of 260px | 68 78 74 114 114 | 59 81 77 110 116 | 66 78 74 113 113 |
| desktop dark · persian: weekdays | ش ۱ش ۲ش ۳ش ۴ش ۵ش ج | — | ش ی د س چ پ ج |
| desktop dark · range: start in forced colors | border 0px solid | border 2px solid | border 2px solid |
| desktop dark · caption: select in forced colors | border 0px solid | border 1px solid | border 1px solid |
| phone light · demo: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone light · persian: calendar | size 250px × 336.39px; padding 12px | no such example | size 250px × 333.19px; padding 12px |
| phone light · basic: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone light · range: calendar | size 214px × 490.78px; padding 8px | size 214px × 482.56px; padding 8px | size 214px × 484.38px; padding 8px |
| phone light · caption: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone light · rtl: calendar | size 270px × 312.39px; padding 8px | size 270px × 308.28px; padding 8px | size 270px × 309.19px; padding 8px |
| phone light · demo: weekday | size 28px × 22.39px; text 12.8px / 22.4px, 400; color rgb(115, 115, 115) | size 28px × 18.28px; text 12.8px / 18.2857px, 400; color rgb(115, 115, 115) | size 28px × 19.19px; text 12.8px / 19.2px, 400; color rgb(115, 115, 115) |
| phone light · demo: picked today | radius 10px; text 14px / 14px, 400; color rgb(250, 250, 250); fill rgb(0, 0, 0) | radius 8px; text 14px / 20px, 600; color rgb(250, 250, 250); fill rgb(23, 23, 23) | radius 10px; text 14px / 14px, 600; color rgb(250, 250, 250); fill rgb(23, 23, 23) |
| phone light · basic: today | text 14px / 14px, 400; color rgb(0, 0, 0) | text 14px / 20px, 600; color rgb(10, 10, 10) | text 14px / 14px, 600; color rgb(10, 10, 10) |
| phone light · range: start | radius 8px; fill rgb(0, 0, 0) | radius 8px; fill rgb(23, 23, 23) | radius 8px; fill rgb(23, 23, 23) |
| phone light · range: end | radius 8px; fill rgb(0, 0, 0) | radius 8px; fill rgb(23, 23, 23) | radius 8px; fill rgb(23, 23, 23) |
| phone light · presets: button widths | 114 114 114 114 236 | 73 95 91 130 136 | 86 86 86 133 133 |
| phone light · basic: day, focus | outline none; border 0px solid | outline 2px rgb(161, 161, 161); border none | outline 2px rgb(161, 161, 161); border none |
| phone light · caption: month select in one font | 42.91px × 20px, 924 px² | 42.91px × 24px, 1100 px² | 48.91px × 24px, 1225 px² |
| phone light · persian: weekdays | ش ۱ش ۲ش ۳ش ۴ش ۵ش ج | — | ش ی د س چ پ ج |
| phone light · caption: year select in one font | 49.16px × 20px, 1050 px² | 49.16px × 24px, 1250 px² | 55.16px × 24px, 1400 px² |
| phone light · presets: button widths in one font and a card of 260px | 68 78 74 114 114 | 59 81 77 110 116 | 66 78 74 113 113 |
| phone light · range: start in forced colors | border 0px solid | border 2px solid | border 2px solid |
| phone light · caption: select in forced colors | border 0px solid | border 1px solid | border 1px solid |
| phone dark · demo: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone dark · persian: calendar | size 250px × 336.39px; padding 12px | no such example | size 250px × 333.19px; padding 12px |
| phone dark · basic: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone dark · range: calendar | size 214px × 490.78px; padding 8px | size 214px × 482.56px; padding 8px | size 214px × 484.38px; padding 8px |
| phone dark · caption: calendar | size 214px × 264.39px; padding 8px | size 214px × 260.28px; padding 8px | size 214px × 261.19px; padding 8px |
| phone dark · rtl: calendar | size 270px × 312.39px; padding 8px | size 270px × 308.28px; padding 8px | size 270px × 309.19px; padding 8px |
| phone dark · demo: weekday | size 28px × 22.39px; text 12.8px / 22.4px, 400; color rgb(161, 161, 161) | size 28px × 18.28px; text 12.8px / 18.2857px, 400; color rgb(161, 161, 161) | size 28px × 19.19px; text 12.8px / 19.2px, 400; color rgb(161, 161, 161) |
| phone dark · demo: picked today | radius 10px; text 14px / 14px, 400; color rgb(23, 23, 23); fill rgb(229, 229, 229) | radius 8px; text 14px / 20px, 600; color rgb(23, 23, 23); fill rgb(229, 229, 229) | radius 10px; text 14px / 14px, 600; color rgb(23, 23, 23); fill rgb(229, 229, 229) |
| phone dark · basic: today | text 14px / 14px, 400; color rgb(250, 250, 250) | text 14px / 20px, 600; color rgb(250, 250, 250) | text 14px / 14px, 600; color rgb(250, 250, 250) |
| phone dark · presets: button widths | 114 114 114 114 236 | 73 95 91 130 136 | 86 86 86 133 133 |
| phone dark · basic: day, focus | outline none; border 0px solid | outline 2px rgb(115, 115, 115); border none | outline 2px rgb(115, 115, 115); border none |
| phone dark · caption: month select in one font | 42.91px × 20px, 924 px² | 42.91px × 24px, 1100 px² | 48.91px × 24px, 1225 px² |
| phone dark · persian: weekdays | ش ۱ش ۲ش ۳ش ۴ش ۵ش ج | — | ش ی د س چ پ ج |
| phone dark · caption: year select in one font | 49.16px × 20px, 1050 px² | 49.16px × 24px, 1250 px² | 55.16px × 24px, 1400 px² |
| phone dark · presets: button widths in one font and a card of 260px | 68 78 74 114 114 | 59 81 77 110 116 | 66 78 74 113 113 |
| phone dark · range: start in forced colors | border 0px solid | border 2px solid | border 2px solid |
| phone dark · caption: select in forced colors | border 0px solid | border 1px solid | border 1px solid |

## Pictures

- desktop light: [first examples](pairs/first-examples-desktop-light.webp) · [second examples](pairs/second-examples-desktop-light.webp) · [third examples](pairs/third-examples-desktop-light.webp) · [states](pairs/states-desktop-light.webp) · [open picker](pairs/open-picker-desktop-light.webp)
- desktop dark: [first examples](pairs/first-examples-desktop-dark.webp) · [second examples](pairs/second-examples-desktop-dark.webp) · [third examples](pairs/third-examples-desktop-dark.webp) · [states](pairs/states-desktop-dark.webp) · [open picker](pairs/open-picker-desktop-dark.webp)
- phone light: [first examples](pairs/first-examples-phone-light.webp) · [second examples](pairs/second-examples-phone-light.webp) · [third examples](pairs/third-examples-phone-light.webp) · [states](pairs/states-phone-light.webp) · [open picker](pairs/open-picker-phone-light.webp)
- phone dark: [first examples](pairs/first-examples-phone-dark.webp) · [second examples](pairs/second-examples-phone-dark.webp) · [third examples](pairs/third-examples-phone-dark.webp) · [states](pairs/states-phone-dark.webp) · [open picker](pairs/open-picker-phone-dark.webp)
