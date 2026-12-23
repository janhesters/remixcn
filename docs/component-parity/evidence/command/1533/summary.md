# Command beside shadcn's Nova, before and after #1533

Captured 2026-12-23T12:25:28.401Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/command, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 22aa0ef44. After: e27b663ca.

## Styles

Each page's own width and font.

### Changed, and the same as Nova now

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | input height | 20px | 30px | 20px |
| all | lead, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | input padding | 0px 0px 0px 6px | 0px 8px 0px 6px | 0px 0px 0px 6px |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | input from the field’s top and end | 6px, 1px | 1px, 1px | 6px, 1px |
| all | lead, rtl, groups dialog | icons drawn as shadcn’s | 6 of 6 | 0 of 6 | 6 of 6 |
| all | rtl | input padding | 0px 6px 0px 0px | 0px 6px 0px 8px | 0px 6px 0px 0px |
| all | shortcuts dialog | icons drawn as shadcn’s | 3 of 3 | 0 of 3 | 3 of 3 |
| all | scrollable dialog | icons drawn as shadcn’s | 23 of 23 | 1 of 23 | 23 of 23 |

### The same before and after

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field height | 32px | 32px | 32px |
| desktop light, phone light | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field border | 1px rgb(229, 229, 229, 0.30) | 1px rgb(229, 229, 229, 0.30) | 1px rgb(229, 229, 229, 0.30) |
| desktop light, phone light | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field fill | rgb(229, 229, 229, 0.30) | rgb(229, 229, 229, 0.30) | rgb(229, 229, 229, 0.30) |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field corners | 10px | 10px | 10px |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | search icon | 16px, 9px from the start, opacity 0.5 | 16px, 9px from the start, opacity 0.5 | 16px, 9px from the start, opacity 0.5 |
| all | lead, basic dialog, groups dialog | heading text | Suggestions | Suggestions | Suggestions |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | heading height | 28px | 28px | 28px |
| desktop light, phone light | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | heading style | 12px / 16px 500, padding 6px 8px, rgb(115, 115, 115) | 12px / 16px 500, padding 6px 8px, rgb(115, 115, 115) | 12px / 16px 500, padding 6px 8px, rgb(115, 115, 115) |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | item height | 32px | 32px | 32px |
| all | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | item padding and gap | 6px 8px, 8px | 6px 8px, 8px | 6px 8px, 8px |
| all | lead, rtl | item corners | 6px | 6px | 6px |
| desktop light, phone light | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | highlighted item | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| all | lead, rtl, groups dialog | icons that show | 6 | 6 | 6 |
| desktop light, phone light | lead, rtl, groups dialog | shortcut | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) | 12px rgb(115, 115, 115) |
| desktop light, phone light | lead, rtl, groups dialog, scrollable dialog | separator | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| all | rtl | heading text | اقتراحات | اقتراحات | اقتراحات |
| all | basic dialog, shortcuts dialog, groups dialog, scrollable dialog | item corners | 10px | 10px | 10px |
| all | basic dialog | icons that show | 0 | 0 | 0 |
| all | basic dialog | icons drawn as shadcn’s | 0 of 0 | 0 of 0 | 0 of 0 |
| all | shortcuts dialog | heading text | Settings | Settings | Settings |
| all | shortcuts dialog | icons that show | 3 | 3 | 3 |
| all | scrollable dialog | heading text | Navigation | Navigation | Navigation |
| all | scrollable dialog | icons that show | 23 | 23 | 23 |
| desktop dark, phone dark | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | input text | 14px / 20px rgb(250, 250, 250) | 14px / 20px rgb(250, 250, 250) | 14px / 20px rgb(250, 250, 250) |
| desktop dark, phone dark | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field border | 1px rgb(255, 255, 255, 0.04) | 1px rgb(255, 255, 255, 0.04) | 1px rgb(255, 255, 255, 0.04) |
| desktop dark, phone dark | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | field fill | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) |
| desktop dark, phone dark | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | heading style | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) |
| desktop dark, phone dark | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | highlighted item | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| desktop dark, phone dark | lead, rtl, groups dialog | shortcut | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| desktop dark, phone dark | lead, rtl, groups dialog, scrollable dialog | separator | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | shortcuts dialog, scrollable dialog | shortcut | 12px rgb(250, 250, 250) | 12px rgb(250, 250, 250) | 12px rgb(250, 250, 250) |

### Still different from Nova

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, phone light | lead, rtl, basic dialog, shortcuts dialog, groups dialog, scrollable dialog | input text | 14px / 20px rgb(0, 0, 0) | 14px / 20px rgb(10, 10, 10) | 14px / 20px rgb(10, 10, 10) |
| all | lead, rtl, groups dialog | icons that never show | 6 | 0 | 0 |
| all | basic dialog, shortcuts dialog | icons that never show | 3 | 0 | 0 |
| desktop light, phone light | shortcuts dialog, scrollable dialog | shortcut | 12px rgb(0, 0, 0) | 12px rgb(10, 10, 10) | 12px rgb(10, 10, 10) |
| all | scrollable dialog | icons that never show | 23 | 0 | 0 |

## Presses and keys

A mouse on the desktop and taps on the phone. A star marks the highlighted item.

### Changed, and the same as Nova now

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead, groups button | Space shows | Search Emoji* | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings | Search Emoji* |
| desktop light, desktop dark | basic button, shortcuts button, groups button, scrollable button | moves while pressed | 1px down | 0px down | 1px down |
| all | basic button | Space shows | Search Emoji* | Calendar*, Search Emoji, Calculator | Search Emoji* |
| all | shortcuts button | Space shows | No results found. | Profile*, Billing, Settings | No results found. |
| phone light, phone dark | lead, rtl | a press 3px above its bottom focuses | the input | nothing | the input |
| phone light, phone dark | basic button, shortcuts button, groups button, scrollable button | focus once open | the input | dialog-content | the input |

### The same before and after

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead, rtl | a press on the icon focuses | the input | the input | the input |
| all | lead, rtl | a press on the text focuses | the input | the input | the input |
| all | lead, rtl | a press at the far end focuses | the input | the input | the input |
| all | lead | at rest | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings |
| all | lead, rtl | Space leaves | “ ” in the input, focus on the input | “ ” in the input, focus on the input | “ ” in the input, focus on the input |
| all | lead | typing on shows | Search Emoji* | Search Emoji* | Search Emoji* |
| all | lead | Arrow Down twice | Calendar, Search Emoji, Calculator, Profile*, Billing, Settings | Calendar, Search Emoji, Calculator, Profile*, Billing, Settings | Calendar, Search Emoji, Calculator, Profile*, Billing, Settings |
| all | lead | Home | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings | Calendar*, Search Emoji, Calculator, Profile, Billing, Settings |
| all | rtl | at rest | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات |
| all | rtl | typing on shows | الملف الشخصي* | الملف الشخصي* | الملف الشخصي* |
| all | rtl | Arrow Down twice | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي*, الفوترة, الإعدادات | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي*, الفوترة, الإعدادات | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي*, الفوترة, الإعدادات |
| all | rtl | Home | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات |
| all | basic button, shortcuts button, groups button, scrollable button | cursor | default | default | default |
| desktop light, desktop dark | basic button, shortcuts button, groups button, scrollable button | focus once open | the input | the input | the input |
| all | basic button, shortcuts button, groups button, scrollable button | Escape closes it, focus | on the button | on the button | on the button |
| phone light, phone dark | lead, rtl | a press 3px below the field’s top focuses | the input | the input | the input |

### Still different from Nova

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | lead, rtl | a press 3px below the field’s top focuses | command | the input | the input |
| desktop light, desktop dark | lead, rtl | a press 3px above its bottom focuses | command | the input | the input |
| all | lead | a word and a space shows | No results found. | Calendar*, Calculator | Calendar*, Calculator |
| all | lead | a pick | Calendar, Search Emoji, Calculator, Profile, Billing*, Settings; focus on command-list | Calendar, Search Emoji, Calculator, Profile, Billing*, Settings; focus on the input | Calendar, Search Emoji, Calculator, Profile, Billing*, Settings; focus on the input |
| all | rtl | Space shows | الآلة الحاسبة, البحث عن الرموز التعبيرية*, الملف الشخصي | التقويم*, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة, الإعدادات | البحث عن الرموز التعبيرية*, الآلة الحاسبة, الملف الشخصي |
| all | rtl | a word and a space shows | لم يتم العثور على نتائج. | التقويم* | التقويم* |
| all | rtl | a pick | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة*, الإعدادات; focus on command-list | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة*, الإعدادات; focus on the input | التقويم, البحث عن الرموز التعبيرية, الآلة الحاسبة, الملف الشخصي, الفوترة*, الإعدادات; focus on the input |
| all | scrollable button | Space shows | New File*, New Folder, Zoom Out, Grid View, List View, Zoom In, Help & Support, Image Editor, Code Editor | Home*, Inbox, Documents, Folders, New File, New Folder, Copy, Cut, Paste, Delete, Grid View, List View, Zoom In, Zoom Out, Profile, Billing, Settings, Notifications, Help & Support, Calculator, Calendar, Image Editor, Code Editor | New File*, New Folder, Grid View, List View, Zoom In, Zoom Out, Help & Support, Image Editor, Code Editor |

## More contrast and forced colors

The lead again, under each setting.

### Changed, and the same as Nova now

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead | input height | 20px | 30px | 20px |
| all | lead | input padding | 0px 0px 0px 6px | 0px 8px 0px 6px | 0px 0px 0px 6px |
| all | lead | input from the field’s top and end | 6px, 1px | 1px, 1px | 6px, 1px |

### The same before and after

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | lead | field height | 32px | 32px | 32px |
| all | lead | field corners | 10px | 10px | 10px |
| all | lead | search icon | 16px, 9px from the start, opacity 0.5 | 16px, 9px from the start, opacity 0.5 | 16px, 9px from the start, opacity 0.5 |
| all | lead | heading text | Suggestions | Suggestions | Suggestions |
| all | lead | heading height | 28px | 28px | 28px |
| all | lead | item height | 32px | 32px | 32px |
| all | lead | item padding and gap | 6px 8px, 8px | 6px 8px, 8px | 6px 8px, 8px |
| all | lead | item corners | 6px | 6px | 6px |
| all | lead | highlighted item | rgb(0, 0, 0, 0.00) | rgb(0, 0, 0, 0.00) | rgb(0, 0, 0, 0.00) |
| all | lead | icons that show | 6 | 6 | 6 |
| more contrast, desktop light, more contrast, phone light | lead | separator | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| more contrast, desktop dark, more contrast, phone dark | lead | input text | 14px / 20px rgb(250, 250, 250) | 14px / 20px rgb(250, 250, 250) | 14px / 20px rgb(250, 250, 250) |
| more contrast, desktop dark, more contrast, phone dark | lead | heading style | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) | 12px / 16px 500, padding 6px 8px, rgb(161, 161, 161) |
| more contrast, desktop dark, more contrast, phone dark | lead | shortcut | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) | 12px rgb(161, 161, 161) |
| more contrast, desktop dark, more contrast, phone dark | lead | separator | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) | 1px rgb(245, 255, 255, 0.10) |
| forced colors, desktop light, forced colors, phone light | lead | input text | 14px / 20px rgb(0, 0, 0) | 14px / 20px rgb(0, 0, 0) | 14px / 20px rgb(0, 0, 0) |
| forced colors, desktop light, forced colors, phone light | lead | field border | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| forced colors, desktop light, forced colors, phone light | lead | field fill | rgb(255, 255, 255, 0.30) | rgb(255, 255, 255, 0.30) | rgb(255, 255, 255, 0.30) |
| forced colors, desktop light, forced colors, phone light | lead | heading style | 12px / 16px 500, padding 6px 8px, rgb(0, 0, 0) | 12px / 16px 500, padding 6px 8px, rgb(0, 0, 0) | 12px / 16px 500, padding 6px 8px, rgb(0, 0, 0) |
| forced colors, desktop light, forced colors, phone light | lead | shortcut | 12px rgb(0, 0, 0) | 12px rgb(0, 0, 0) | 12px rgb(0, 0, 0) |
| forced colors, desktop dark, forced colors, phone dark | lead | input text | 14px / 20px rgb(255, 255, 255) | 14px / 20px rgb(255, 255, 255) | 14px / 20px rgb(255, 255, 255) |
| forced colors, desktop dark, forced colors, phone dark | lead | field border | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
| forced colors, desktop dark, forced colors, phone dark | lead | field fill | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) | rgb(0, 0, 0, 0.04) |
| forced colors, desktop dark, forced colors, phone dark | lead | heading style | 12px / 16px 500, padding 6px 8px, rgb(255, 255, 255) | 12px / 16px 500, padding 6px 8px, rgb(255, 255, 255) | 12px / 16px 500, padding 6px 8px, rgb(255, 255, 255) |
| forced colors, desktop dark, forced colors, phone dark | lead | shortcut | 12px rgb(255, 255, 255) | 12px rgb(255, 255, 255) | 12px rgb(255, 255, 255) |

### Still different from Nova

| Size and theme | Example | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| more contrast, desktop light, more contrast, phone light | lead | input text | 14px / 20px rgb(0, 0, 0) | 14px / 20px rgb(10, 10, 10) | 14px / 20px rgb(10, 10, 10) |
| more contrast, desktop light, more contrast, phone light | lead | field border | 1px rgb(229, 229, 229, 0.30) | 1px rgb(245, 245, 245) | 1px rgb(245, 245, 245) |
| more contrast, desktop light, more contrast, phone light | lead | field fill | rgb(229, 229, 229, 0.30) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| more contrast, desktop light, more contrast, phone light | lead | heading style | 12px / 16px 500, padding 6px 8px, rgb(115, 115, 115) | 12px / 16px 500, padding 6px 8px, rgb(110, 111, 111) | 12px / 16px 500, padding 6px 8px, rgb(110, 111, 111) |
| all | lead | icons that never show | 6 | 0 | 0 |
| more contrast, desktop light, more contrast, phone light | lead | shortcut | 12px rgb(115, 115, 115) | 12px rgb(110, 111, 111) | 12px rgb(110, 111, 111) |
| more contrast, desktop dark, more contrast, phone dark | lead | field border | 1px rgb(255, 255, 255, 0.04) | 1px rgb(116, 116, 116, 0.30) | 1px rgb(116, 116, 116, 0.30) |
| more contrast, desktop dark, more contrast, phone dark | lead | field fill | rgb(255, 255, 255, 0.04) | rgb(116, 116, 116, 0.30) | rgb(116, 116, 116, 0.30) |
| forced colors, desktop light, forced colors, phone light | lead | separator | 1px rgb(255, 255, 255) | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| forced colors, desktop dark, forced colors, phone dark | lead | separator | 1px rgb(0, 0, 0, 0.10) | 1px rgb(255, 255, 255) | 1px rgb(255, 255, 255) |
