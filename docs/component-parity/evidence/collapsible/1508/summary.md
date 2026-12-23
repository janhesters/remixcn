# Collapsible and File Tree beside shadcn's, before and after #1508

Captured 2026-12-23T16:18:09.583Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/collapsible and /docs/ai-elements/base/file-tree, and the pages of Trace, Code Block and Sidebar 11. Before: e5aedfb51. After: 1a624e16f.

Desktop is 1280×800 with a mouse, and phone 390×844 by touch. shadcn's Collapsible page is drawn in Nova. Its File Tree page is drawn in Rhea: "File Tree page" compares it as it is, and "File Tree in Nova" gives its rows the measures of Nova's small Button, read from the File Tree on its Collapsible page (28px tall, padding 0px 10px, gap 4px, radius 8px, text 12.8px / 18.2857px, icons 14px).

## Changed, and the same as shadcn's now

| What | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Basic, icon: turns | desktop light, desktop dark, phone light, phone dark | at once | over 0.2s | at once |
| Basic, panel: closes | desktop light, phone light | at once | moves over 200ms | at once |
| Basic, panel: opens | desktop light, phone light | at once | moves over 200ms | at once |
| Collapsible's File Tree, chevron: turns | desktop light, desktop dark, phone light, phone dark | over 0.15s | over 0.2s | over 0.15s |
| Collapsible's File Tree, closed folder, hovered: color | desktop light | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Collapsible's File Tree, file icon: drawing | desktop light, desktop dark, phone light, phone dark | `M15 2H6a2 2 0 0 0-2 2v16…` | `M6 3.5h8l4.5 4.5v12.5H6Z…` | `M15 2H6a2 2 0 0 0-2 2v16…` |
| Collapsible's File Tree, folder icon: drawing | desktop light, desktop dark, phone light, phone dark | `M20 20a2 2 0 0 0 2-2V8a2…` | `M3.5 6.5a2 2 0 0 1 2-2h4…` | `M20 20a2 2 0 0 0 2-2V8a2…` |
| Collapsible's File Tree, panel: closes | desktop light, phone light | at once | moves over 200ms | at once |
| Collapsible's File Tree, panel: opens | desktop light, phone light | at once | moves over 200ms | at once |
| Demo, icon, open: drawing | desktop light, desktop dark, phone light, phone dark | `m7 15 5 5 5-5 m7 9 5-5 5…` | `M7.5 15 12 19.5 16.5 15M…` | `m7 15 5 5 5-5 m7 9 5-5 5…` |
| Demo, panel: closes | desktop light, phone light | at once | moves over 200ms | at once |
| Demo, panel: opens | desktop light, phone light | at once | moves over 200ms | at once |
| File Tree in Nova, chevron: size | desktop light, desktop dark, phone light, phone dark | 14px | 16px | 14px |
| File Tree in Nova, chevron: turns | desktop light, desktop dark, phone light, phone dark | over 0.15s | over 0.2s | over 0.15s |
| File Tree in Nova, file icon: drawing | desktop light, desktop dark, phone light, phone dark | `M15 2H6a2 2 0 0 0-2 2v16…` | `M14 3.5H7a2 2 0 0 0-2 2v…` | `M15 2H6a2 2 0 0 0-2 2v16…` |
| File Tree in Nova, file icon: size | desktop light, desktop dark, phone light, phone dark | 14px | 16px | 14px |
| File Tree in Nova, file row, pressed: moves down | desktop light, desktop dark | 1px | 0px | 1px |
| File Tree in Nova, file row: border | desktop light, desktop dark, phone light, phone dark | 1px transparent | none | 1px transparent |
| File Tree in Nova, file row: cursor | desktop light, desktop dark, phone light, phone dark | default | pointer | default |
| File Tree in Nova, file row: gap | desktop light, desktop dark, phone light, phone dark | 4px | 6px | 4px |
| File Tree in Nova, file row: size | desktop light, desktop dark | 304px × 28px | 304px × 32px | 304px × 28px |
| File Tree in Nova, file row: size | phone light, phone dark | 244px × 28px | 244px × 32px | 244px × 28px |
| File Tree in Nova, file row: text | desktop light, desktop dark, phone light, phone dark | 12.8px / 18.2857px, 400 | 14px / 20px, 400 | 12.8px / 18.2857px, 400 |
| File Tree in Nova, file, second level: icon starts at | desktop light, desktop dark, phone light, phone dark | 27px | 46px | 27px |
| File Tree in Nova, file, third level: icon starts at | desktop light, desktop dark, phone light, phone dark | 43px | 62px | 43px |
| File Tree in Nova, folder icon: drawing | desktop light, desktop dark, phone light, phone dark | `M20 20a2 2 0 0 0 2-2V8a2…` | `M4 19.5h16a1.5 1.5 0 0 0…` | `M20 20a2 2 0 0 0 2-2V8a2…` |
| File Tree in Nova, folder row: border | desktop light, desktop dark, phone light, phone dark | 1px transparent | none | 1px transparent |
| File Tree in Nova, folder row: cursor | desktop light, desktop dark, phone light, phone dark | default | pointer | default |
| File Tree in Nova, folder row: gap | desktop light, desktop dark, phone light, phone dark | 4px | 6px | 4px |
| File Tree in Nova, folder row: size | desktop light, desktop dark | 320px × 28px | 320px × 32px | 320px × 28px |
| File Tree in Nova, folder row: size | phone light, phone dark | 260px × 28px | 260px × 32px | 260px × 28px |
| File Tree in Nova, folder row: text | desktop light, desktop dark, phone light, phone dark | 12.8px / 18.2857px, 400 | 14px / 20px, 400 | 12.8px / 18.2857px, 400 |
| File Tree in Nova, folder, first level: icons start at | desktop light, desktop dark, phone light, phone dark | 11px, 29px | 8px, 30px | 11px, 29px |
| File Tree in Nova, folder, second level: icons start at | desktop light, desktop dark, phone light, phone dark | 27px, 45px | 24px, 46px | 27px, 45px |
| File Tree in Nova, folder: closes | desktop light, desktop dark, phone light, phone dark | at once | moves over several frames | at once |
| File Tree in Nova, folder: opens | desktop light, desktop dark, phone light, phone dark | at once | moves over several frames | at once |
| File Tree in Nova, rows: pixels that reach no row | phone light, phone dark | 0px | 3px | 0px |
| File Tree in Nova, selected row: text | desktop light, desktop dark, phone light, phone dark | 12.8px / 18.2857px, 400 | 14px / 20px, 500 | 12.8px / 18.2857px, 400 |
| File Tree in Nova, seven rows: height | desktop light, desktop dark, phone light, phone dark | 196px | 227px | 196px |
| File Tree page, chevron: turns | desktop light, desktop dark, phone light, phone dark | over 0.15s | over 0.2s | over 0.15s |
| File Tree page, file icon: drawing | desktop light, desktop dark, phone light, phone dark | `M15 2H6a2 2 0 0 0-2 2v16…` | `M14 3.5H7a2 2 0 0 0-2 2v…` | `M15 2H6a2 2 0 0 0-2 2v16…` |
| File Tree page, file row, pressed: moves down | desktop light, desktop dark | 1px | 0px | 1px |
| File Tree page, file row: border | desktop light, desktop dark, phone light, phone dark | 1px transparent | none | 1px transparent |
| File Tree page, file row: cursor | desktop light, desktop dark, phone light, phone dark | default | pointer | default |
| File Tree page, file row: gap | desktop light, desktop dark, phone light, phone dark | 4px | 6px | 4px |
| File Tree page, file row: size | desktop light, desktop dark | 304px × 28px | 304px × 32px | 304px × 28px |
| File Tree page, file row: size | phone light, phone dark | 244px × 28px | 244px × 32px | 244px × 28px |
| File Tree page, folder icon: drawing | desktop light, desktop dark, phone light, phone dark | `M20 20a2 2 0 0 0 2-2V8a2…` | `M4 19.5h16a1.5 1.5 0 0 0…` | `M20 20a2 2 0 0 0 2-2V8a2…` |
| File Tree page, folder row: border | desktop light, desktop dark, phone light, phone dark | 1px transparent | none | 1px transparent |
| File Tree page, folder row: cursor | desktop light, desktop dark, phone light, phone dark | default | pointer | default |
| File Tree page, folder row: gap | desktop light, desktop dark, phone light, phone dark | 4px | 6px | 4px |
| File Tree page, folder row: size | desktop light, desktop dark | 320px × 28px | 320px × 32px | 320px × 28px |
| File Tree page, folder row: size | phone light, phone dark | 260px × 28px | 260px × 32px | 260px × 28px |
| File Tree page, folder: closes | desktop light, desktop dark, phone light, phone dark | at once | moves over several frames | at once |
| File Tree page, folder: opens | desktop light, desktop dark, phone light, phone dark | at once | moves over several frames | at once |
| File Tree page, rows: pixels that reach no row | phone light, phone dark | 0px | 3px | 0px |
| File Tree page, seven rows: height | desktop light, desktop dark, phone light, phone dark | 196px | 227px | 196px |
| RTL, icon, open: drawing | desktop light, desktop dark, phone light, phone dark | `m7 15 5 5 5-5 m7 9 5-5 5…` | `M7.5 15 12 19.5 16.5 15M…` | `m7 15 5 5 5-5 m7 9 5-5 5…` |
| RTL, panel: closes | desktop light, phone light | at once | moves over 200ms | at once |
| RTL, panel: opens | desktop light, phone light | at once | moves over 200ms | at once |
| Settings, icon, open: drawing | desktop light, desktop dark, phone light, phone dark | `M8 3v3a2 2 0 0 1-2 2H3 M…` | `M9 4v5H4M20 9h-5V4M15 20…` | `M8 3v3a2 2 0 0 1-2 2H3 M…` |
| Settings, panel: closes | desktop light, phone light | at once | moves over 200ms | at once |
| Settings, panel: opens | desktop light, phone light | at once | moves over 200ms | at once |
| Sidebar 11, panel: closes | desktop light | at once | moves over 200ms | at once |
| Sidebar 11, panel: opens | desktop light | at once | moves over 200ms | at once |

## Still different from shadcn's

| What | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Basic, trigger: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Basic, trigger: padding | desktop light, desktop dark, phone light, phone dark | 0px 10px | 4px 10px | 4px 10px |
| Basic, trigger: size | desktop light, desktop dark | 352px × 32px | 350px × 32px | 350px × 32px |
| Basic, trigger: size | phone light, phone dark | 228px × 32px | 226px × 32px | 226px × 32px |
| Collapsible's File Tree, chevron, open: turned | desktop light, desktop dark, phone light, phone dark | 0° | 90° | 90° |
| Collapsible's File Tree, file: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Collapsible's File Tree, file: cursor | desktop light, desktop dark, phone light, phone dark | default | pointer | pointer |
| Collapsible's File Tree, file: padding | desktop light, desktop dark, phone light, phone dark | 0px 10px | 1px 10px | 1px 10px |
| Collapsible's File Tree, file: size | desktop light, desktop dark, phone light, phone dark | 212px × 28px | 210px × 28px | 210px × 28px |
| Collapsible's File Tree, folder: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Collapsible's File Tree, folder: padding | desktop light, desktop dark, phone light, phone dark | 0px 10px | 1px 10px | 1px 10px |
| Collapsible's File Tree, folder: size | desktop light, desktop dark, phone light, phone dark | 232px × 28px | 230px × 28px | 230px × 28px |
| Collapsible's File Tree, open folder, hovered: color | desktop light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Demo, trigger: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Demo, trigger: padding | desktop light, desktop dark, phone light, phone dark | 0px | 4px 0px | 4px 0px |
| File Tree in Nova, file row, hovered: color | desktop light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree in Nova, file row: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree in Nova, file row: padding | desktop light, desktop dark, phone light, phone dark | 0px 10px | 6px 8px 6px 30px | 3.85938px 10px |
| File Tree in Nova, folder row, hovered: color | desktop light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree in Nova, folder row: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree in Nova, folder row: padding | desktop light, desktop dark, phone light, phone dark | 0px 10px | 6px 8px | 3.85938px 10px |
| File Tree in Nova, folder: keys | desktop light, desktop dark, phone light, phone dark | Enter toggles, Space toggles, ArrowLeft does nothing, ArrowRight does nothing | Enter toggles, Space toggles, ArrowLeft toggles, ArrowRight toggles | Enter toggles, Space toggles, ArrowLeft toggles, ArrowRight toggles |
| File Tree in Nova, selected row: fill | desktop dark, phone dark | rgb(64, 64, 64) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| File Tree page, chevron: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 14px |
| File Tree page, file icon: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 14px |
| File Tree page, file row, hovered: color | desktop light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree page, file row: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree page, file row: padding | desktop light, desktop dark, phone light, phone dark | 0px 12px | 6px 8px 6px 30px | 3.85938px 10px |
| File Tree page, file row: radius | desktop light, desktop dark, phone light, phone dark | 18px | 8px | 8px |
| File Tree page, file row: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 400 | 14px / 20px, 400 | 12.8px / 18.2857px, 400 |
| File Tree page, file, second level: icon starts at | desktop light, desktop dark, phone light, phone dark | 29px | 46px | 27px |
| File Tree page, file, third level: icon starts at | desktop light, desktop dark, phone light, phone dark | 45px | 62px | 43px |
| File Tree page, folder row, hovered: color | desktop light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree page, folder row: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| File Tree page, folder row: padding | desktop light, desktop dark, phone light, phone dark | 0px 12px | 6px 8px | 3.85938px 10px |
| File Tree page, folder row: radius | desktop light, desktop dark, phone light, phone dark | 18px | 8px | 8px |
| File Tree page, folder row: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 400 | 14px / 20px, 400 | 12.8px / 18.2857px, 400 |
| File Tree page, folder, first level: icons start at | desktop light, desktop dark, phone light, phone dark | 13px, 33px | 8px, 30px | 11px, 29px |
| File Tree page, folder, second level: icons start at | desktop light, desktop dark, phone light, phone dark | 29px, 49px | 24px, 46px | 27px, 45px |
| File Tree page, folder: keys | desktop light, desktop dark, phone light, phone dark | Enter toggles, Space toggles, ArrowLeft does nothing, ArrowRight does nothing | Enter toggles, Space toggles, ArrowLeft toggles, ArrowRight toggles | Enter toggles, Space toggles, ArrowLeft toggles, ArrowRight toggles |
| File Tree page, selected row: fill | desktop dark, phone dark | rgb(64, 64, 64) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| File Tree page, selected row: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 400 | 14px / 20px, 500 | 12.8px / 18.2857px, 400 |
| Reduced motion, Trace, panel: closes | desktop light | moves over 200ms | at once | at once |
| Reduced motion, Trace, panel: opens | desktop light | moves over 200ms | at once | at once |
| RTL, trigger: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| RTL, trigger: padding | desktop light, desktop dark, phone light, phone dark | 0px | 4px 0px | 4px 0px |
| Settings, field: padding | desktop light, desktop dark, phone light, phone dark | 4px 10px | 0px 10px | 0px 10px |
| Settings, field: size | desktop light, desktop dark | 124px × 32px | 123px × 32px | 123px × 32px |
| Settings, field: size | phone light, phone dark | 94px × 32px | 93px × 32px | 93px × 32px |
| Settings, trigger: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Settings, trigger: padding | desktop light, desktop dark, phone light, phone dark | 0px | 4px 0px | 4px 0px |

## The same on all three

| What | Size and theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Basic, icon, open: drawing | desktop light, desktop dark, phone light, phone dark | `m6 9 6 6 6-6…` | `m6 9 6 6 6-6…` | `m6 9 6 6 6-6…` |
| Basic, icon, open: turned | desktop light, desktop dark, phone light, phone dark | 180° | 180° | 180° |
| Basic, icon: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 16px |
| Basic, keys | desktop light, phone light | Enter toggles, Space toggles | Enter toggles, Space toggles | Enter toggles, Space toggles |
| Basic, presses 1px inside its four edges that toggle it | desktop light | 4 of 4 | 4 of 4 | 4 of 4 |
| Basic, presses 1px inside its four edges that toggle it | phone light | 3 of 4, not the bottom while open | 3 of 4, not the bottom while open | 3 of 4, not the bottom while open |
| Basic, trigger: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Basic, trigger: cursor | desktop light, desktop dark, phone light, phone dark | default | default | default |
| Basic, trigger: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| Basic, trigger: radius | desktop light, desktop dark, phone light, phone dark | 10px | 10px | 10px |
| Basic, trigger: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |
| Code Block, chevron: turns | desktop light, desktop dark | at once | at once | at once |
| Code Block, panel: closes | desktop light | moves over 200ms | moves over 200ms | moves over 200ms |
| Code Block, panel: opens | desktop light | moves over 200ms | moves over 200ms | moves over 200ms |
| Collapsible's File Tree, chevron: size | desktop light, desktop dark, phone light, phone dark | 14px | 14px | 14px |
| Collapsible's File Tree, closed folder, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Collapsible's File Tree, closed folder, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| Collapsible's File Tree, closed folder, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Collapsible's File Tree, file icon: size | desktop light, desktop dark, phone light, phone dark | 14px | 14px | 14px |
| Collapsible's File Tree, file: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Collapsible's File Tree, file: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| Collapsible's File Tree, file: gap | desktop light, desktop dark, phone light, phone dark | 8px | 8px | 8px |
| Collapsible's File Tree, file: radius | desktop light, desktop dark, phone light, phone dark | 8px | 8px | 8px |
| Collapsible's File Tree, file: text | desktop light, desktop dark, phone light, phone dark | 12.8px / 18.2857px, 500 | 12.8px / 18.2857px, 500 | 12.8px / 18.2857px, 500 |
| Collapsible's File Tree, folder: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Collapsible's File Tree, folder: cursor | desktop light, desktop dark, phone light, phone dark | default | default | default |
| Collapsible's File Tree, folder: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| Collapsible's File Tree, folder: radius | desktop light, desktop dark, phone light, phone dark | 8px | 8px | 8px |
| Collapsible's File Tree, folder: text | desktop light, desktop dark, phone light, phone dark | 12.8px / 18.2857px, 500 | 12.8px / 18.2857px, 500 | 12.8px / 18.2857px, 500 |
| Collapsible's File Tree, keys | desktop light, phone light | Enter toggles, Space toggles | Enter toggles, Space toggles | Enter toggles, Space toggles |
| Collapsible's File Tree, open folder, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Collapsible's File Tree, open folder, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| Collapsible's File Tree, open folder, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Collapsible's File Tree, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| Demo, icon, open: turned | desktop light, desktop dark, phone light, phone dark | 0° | 0° | 0° |
| Demo, icon: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 16px |
| Demo, keys | desktop light, phone light | Enter toggles, Space toggles | Enter toggles, Space toggles | Enter toggles, Space toggles |
| Demo, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| Demo, trigger: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Demo, trigger: cursor | desktop light, desktop dark, phone light, phone dark | default | default | default |
| Demo, trigger: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| Demo, trigger: radius | desktop light, desktop dark, phone light, phone dark | 10px | 10px | 10px |
| Demo, trigger: size | desktop light, desktop dark, phone light, phone dark | 32px × 32px | 32px × 32px | 32px × 32px |
| Demo, trigger: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |
| File Tree in Nova, a press on layout.tsx selects | desktop light, desktop dark, phone light, phone dark | layout.tsx | layout.tsx | layout.tsx |
| File Tree in Nova, chevron, open: turned | desktop light, desktop dark, phone light, phone dark | 90° | 90° | 90° |
| File Tree in Nova, file row, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree in Nova, file row, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| File Tree in Nova, file row, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree in Nova, file row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree in Nova, file row: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| File Tree in Nova, file row: radius | desktop light, desktop dark, phone light, phone dark | 8px | 8px | 8px |
| File Tree in Nova, folder row, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree in Nova, folder row, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| File Tree in Nova, folder row, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree in Nova, folder row, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| File Tree in Nova, folder row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree in Nova, folder row: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| File Tree in Nova, folder row: radius | desktop light, desktop dark, phone light, phone dark | 8px | 8px | 8px |
| File Tree in Nova, rows: pixels that reach no row | desktop light, desktop dark | 0px | 0px | 0px |
| File Tree in Nova, selected row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree in Nova, selected row: color | desktop light, phone light | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| File Tree in Nova, selected row: fill | desktop light, phone light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree in Nova, tree: width | desktop light, desktop dark | 320px | 320px | 320px |
| File Tree in Nova, tree: width | phone light, phone dark | 260px | 260px | 260px |
| File Tree page, a press on layout.tsx selects | desktop light, desktop dark, phone light, phone dark | layout.tsx | layout.tsx | layout.tsx |
| File Tree page, chevron, open: turned | desktop light, desktop dark, phone light, phone dark | 90° | 90° | 90° |
| File Tree page, file row, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree page, file row, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| File Tree page, file row, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree page, file row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree page, file row: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| File Tree page, folder row, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree page, folder row, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| File Tree page, folder row, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree page, folder row, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| File Tree page, folder row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree page, folder row: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| File Tree page, rows: pixels that reach no row | desktop light, desktop dark | 0px | 0px | 0px |
| File Tree page, selected row: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| File Tree page, selected row: color | desktop light, phone light | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| File Tree page, selected row: fill | desktop light, phone light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| File Tree page, tree: width | desktop light, desktop dark | 320px | 320px | 320px |
| File Tree page, tree: width | phone light, phone dark | 260px | 260px | 260px |
| Reduced motion, Basic, chevron: turns | desktop light, desktop dark | at once | at once | at once |
| Reduced motion, Basic, panel: closes | desktop light | at once | at once | at once |
| Reduced motion, Basic, panel: opens | desktop light | at once | at once | at once |
| Reduced motion, Trace, chevron: turns | desktop light, desktop dark | at once | at once | at once |
| RTL, icon, open: turned | desktop light, desktop dark, phone light, phone dark | 0° | 0° | 0° |
| RTL, icon: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 16px |
| RTL, keys | desktop light, phone light | Enter toggles, Space toggles | Enter toggles, Space toggles | Enter toggles, Space toggles |
| RTL, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| RTL, trigger: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| RTL, trigger: cursor | desktop light, desktop dark, phone light, phone dark | default | default | default |
| RTL, trigger: fill | desktop light, desktop dark, phone light, phone dark | transparent | transparent | transparent |
| RTL, trigger: radius | desktop light, desktop dark, phone light, phone dark | 10px | 10px | 10px |
| RTL, trigger: size | desktop light, desktop dark, phone light, phone dark | 32px × 32px | 32px × 32px | 32px × 32px |
| RTL, trigger: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |
| Settings, field: radius | desktop light, desktop dark, phone light, phone dark | 10px | 10px | 10px |
| Settings, icon, open: turned | desktop light, desktop dark, phone light, phone dark | 0° | 0° | 0° |
| Settings, icon: size | desktop light, desktop dark, phone light, phone dark | 16px | 16px | 16px |
| Settings, keys | desktop light, phone light | Enter toggles, Space toggles | Enter toggles, Space toggles | Enter toggles, Space toggles |
| Settings, presses 1px inside its four edges that toggle it | desktop light, phone light | 4 of 4 | 4 of 4 | 4 of 4 |
| Settings, trigger: color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Settings, trigger: cursor | desktop light, desktop dark, phone light, phone dark | default | default | default |
| Settings, trigger: fill | desktop dark, phone dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| Settings, trigger: fill | desktop light, phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Settings, trigger: radius | desktop light, desktop dark, phone light, phone dark | 10px | 10px | 10px |
| Settings, trigger: size | desktop light, desktop dark, phone light, phone dark | 32px × 32px | 32px × 32px | 32px × 32px |
| Settings, trigger: text | desktop light, desktop dark, phone light, phone dark | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |
| Sidebar 11, chevron: turns | desktop light, desktop dark | over 0.15s | over 0.15s | over 0.15s |
| Trace, chevron: turns | desktop light, desktop dark | at once | at once | at once |
| Trace, panel: closes | desktop light | moves over 200ms | moves over 200ms | moves over 200ms |
| Trace, panel: opens | desktop light | moves over 200ms | moves over 200ms | moves over 200ms |
