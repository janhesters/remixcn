# Sidebar beside shadcn's Nova, before and after #1507

Captured 2026-12-23T09:18:55.650Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/ with the preset `b0`, and /view/base-nova/sidebar-demo for the demo. Before: 606910411. After: c06b9740e.

Desktop is 1280×800, drawer 718×817, with a mouse and by touch, and phone 390×844 by touch.

## Changed, and the same as Nova now

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Demo, account, m@example.com | desktop light, desktop dark, phone light, phone dark | 12px / 16px, 400 | 12px / 15px, 400 | 12px / 16px, 400 |
| Demo, teams: words | desktop light, desktop dark, phone light, phone dark | Acme Inc ⌘1 / Acme Corp. ⌘2 / Evil Corp. ⌘3 / Add team | Acme Inc / Acme Corp. / Evil Corp. / Add team | Acme Inc ⌘1 / Acme Corp. ⌘2 / Evil Corp. ⌘3 / Add team |
| Sidebar 01, field: fill | phone dark | rgb(255, 255, 255) at 4% | rgb(10, 10, 10) | rgb(255, 255, 255) at 4% |
| Sidebar 01, pixels between rows that reach no row | phone light, phone dark | 0px | 36px | 0px |
| Sidebar 02, field: fill | phone dark | rgb(255, 255, 255) at 4% | rgb(10, 10, 10) | rgb(255, 255, 255) at 4% |
| Sidebar 02, pixels between rows that reach no row | phone light, phone dark | 0px | 36px | 0px |
| Sidebar 06, pixels between rows that reach no row | phone light, phone dark | 0px | 9px | 0px |
| Sidebar 07, content: gap | desktop light, desktop dark | 0px | 8px | 0px |
| Sidebar 07, group label: gap | desktop light, desktop dark | 0px | 8px | 0px |
| Sidebar 07, group: size | desktop light, desktop dark | 255px × 272px | 255px × 284px | 255px × 272px |
| Sidebar 07, menu: gap | desktop light, desktop dark | 0px | 4px | 0px |
| Sidebar 07, pixels between rows that reach no row | desktop light, desktop dark | 1px | 20px | 1px |
| Sidebar 07, project action: cursor | desktop light, desktop dark | default | pointer | default |
| Sidebar 07, rail: hovered line | desktop light, desktop dark | 8px into the rail, 2px wide | 7px into the rail, 2px wide | 8px into the rail, 2px wide |
| Sidebar 07, rail: motion | desktop light, desktop dark | all, 0.15s, linear | translate, background-color, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | all, 0.15s, linear |
| Sidebar 07, second group: place | desktop light, desktop dark | 0px, 336px | 0px, 356px | 0px, 336px |
| Sidebar 07, second group: size | desktop light, desktop dark | 255px × 176px | 255px × 188px | 255px × 176px |
| Sidebar 07, section row: cursor | desktop light, desktop dark | default | pointer | default |
| Sidebar 07, section row: motion | desktop light, desktop dark | width, height, padding, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | width, height, padding, background-color, color, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | width, height, padding, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) |
| Sidebar 07, sub-list link: motion | desktop light, desktop dark | at once | background-color, color, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | at once |
| Sidebar 07, sub-list: place | desktop light, desktop dark | 23px, 136px | 22px, 136px | 23px, 136px |
| Sidebar 08, pixels between rows that reach no row | phone light, phone dark | 1px | 20px | 1px |
| Sidebar 10, first tile: size | phone light, phone dark | 358px × 82.63px | 358px × 96px | 358px × 82.63px |
| Sidebar 10, second tile: size | phone light, phone dark | 358px × 609.38px | 358px × 596px | 358px × 609.38px |
| Sidebar 10, workspace: Tab from its link | desktop light, desktop dark | open its pages, then add a page | add a page, then open its pages | open its pages, then add a page |
| Sidebar 14, drawer: a press 1px inside its inner edge | drawer light, drawer dark, drawer touch light, drawer touch dark | closes it (the rail) | leaves it open (no control) | closes it (the rail) |
| Sidebar 14, drawer: a press 4px outside its inner edge | drawer light, drawer dark, drawer touch light, drawer touch dark | closes it (the rail) | closes it (no control) | closes it (the rail) |
| Sidebar 14, drawer: a press 8px inside its inner edge | drawer light, drawer dark | closes it (the rail) | leaves it open (no control) | closes it (the rail) |
| Sidebar 14, drawer: a press 8px inside its inner edge | drawer touch light, drawer touch dark | closes it (the rail) | closes it (no control) | closes it (the rail) |
| Sidebar 14, drawer: rail | drawer light, drawer dark, drawer touch light, drawer touch dark | 423px to 439px, the drawer 430px to 718px | none | 423px to 439px, the drawer 430px to 718px |

## Still different from Nova

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Demo, teams: menu: size | desktop light, desktop dark, phone light, phone dark | 224px × 201px | 224px × 203px | 224px × 203px |
| Demo, teams: say which is picked | desktop light, desktop dark, phone light, phone dark | false | true | true |
| Sidebar 06, field: size | phone light, phone dark | 231px × 32px | 237px × 32px | 237px × 32px |
| Sidebar 07, project action: motion | desktop light, desktop dark | transform, translate, scale, rotate, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | transform, background-color, color, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) | transform, 0.15s, cubic-bezier(0.4, 0, 0.2, 1) |
| Sidebar 07, project link: padding | desktop light, desktop dark | 8px 32px 8px 8px | 6px 32px 6px 8px | 6px 32px 6px 8px |
| Sidebar 07, section row: padding | desktop light, desktop dark | 8px | 6px 8px | 6px 8px |
| Sidebar 11, drawer: a press 1px inside its inner edge | drawer light, drawer dark, drawer touch light, drawer touch dark | leaves it open (no control) | leaves it open (no control) | closes it (the rail) |
| Sidebar 11, drawer: a press 4px outside its inner edge | drawer light, drawer dark | closes it (no control) | closes it (no control) | closes it (the rail) |
| Sidebar 11, drawer: a press 4px outside its inner edge | drawer touch light, drawer touch dark | leaves it open (no control) | closes it (no control) | closes it (the rail) |
| Sidebar 11, drawer: a press 8px inside its inner edge | drawer light, drawer dark, drawer touch light, drawer touch dark | leaves it open (no control) | leaves it open (no control) | closes it (the rail) |
| Sidebar 11, drawer: rail | drawer light, drawer dark, drawer touch light, drawer touch dark | -8px to 8px, the drawer 0px to 288px | none | 279px to 295px, the drawer 0px to 288px |

## The same on all three

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Demo, account, shadcn | desktop light, desktop dark, phone light, phone dark | 14px / 17.5px, 500 | 14px / 17.5px, 500 | 14px / 17.5px, 500 |
| Sidebar 01, field: border | phone dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Sidebar 01, field: border | phone light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Sidebar 01, field: fill | phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Sidebar 01, field: radius | phone light, phone dark | 10px | 10px | 10px |
| Sidebar 01, field: size | phone light, phone dark | 255px × 32px | 255px × 32px | 255px × 32px |
| Sidebar 01, field: text | phone light, phone dark | 16px / 24px, 400 | 16px / 24px, 400 | 16px / 24px, 400 |
| Sidebar 02, field: border | phone dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Sidebar 02, field: border | phone light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Sidebar 02, field: fill | phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Sidebar 02, field: radius | phone light, phone dark | 10px | 10px | 10px |
| Sidebar 02, field: size | phone light, phone dark | 255px × 32px | 255px × 32px | 255px × 32px |
| Sidebar 02, field: text | phone light, phone dark | 16px / 24px, 400 | 16px / 24px, 400 | 16px / 24px, 400 |
| Sidebar 06, field: border | phone dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Sidebar 06, field: border | phone light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Sidebar 06, field: fill | phone dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| Sidebar 06, field: fill | phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Sidebar 06, field: radius | phone light, phone dark | 10px | 10px | 10px |
| Sidebar 06, field: text | phone light, phone dark | 16px / 24px, 400 | 16px / 24px, 400 | 16px / 24px, 400 |
| Sidebar 07, group label: color | desktop dark | rgb(249, 249, 249) at 70% | rgb(249, 249, 249) at 70% | rgb(249, 249, 249) at 70% |
| Sidebar 07, group label: color | desktop light | rgb(10, 10, 10) at 70% | rgb(10, 10, 10) at 70% | rgb(10, 10, 10) at 70% |
| Sidebar 07, group label: size | desktop light, desktop dark | 239px × 32px | 239px × 32px | 239px × 32px |
| Sidebar 07, group label: text | desktop light, desktop dark | 12px / 16px, 500 | 12px / 16px, 500 | 12px / 16px, 500 |
| Sidebar 07, project link: cursor | desktop light, desktop dark | pointer | pointer | pointer |
| Sidebar 07, project link: size | desktop light, desktop dark | 239px × 32px | 239px × 32px | 239px × 32px |
| Sidebar 07, rail: cursor | desktop light, desktop dark | w-resize | w-resize | w-resize |
| Sidebar 07, rail: place | desktop light, desktop dark | 247px, 0px | 247px, 0px | 247px, 0px |
| Sidebar 07, rail: size | desktop light, desktop dark | 16px × 800px | 16px × 800px | 16px × 800px |
| Sidebar 07, section row, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Sidebar 07, section row, hovered: color | desktop light | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Sidebar 07, section row, hovered: fill | desktop dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Sidebar 07, section row, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Sidebar 07, section row: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Sidebar 07, section row: color | desktop light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Sidebar 07, section row: radius | desktop light, desktop dark | 8px | 8px | 8px |
| Sidebar 07, section row: size | desktop light, desktop dark | 239px × 32px | 239px × 32px | 239px × 32px |
| Sidebar 07, section row: text | desktop light, desktop dark | 14px / 20px, 400 | 14px / 20px, 400 | 14px / 20px, 400 |
| Sidebar 07, sub-list link: place | desktop light, desktop dark | 33px, 138px | 33px, 138px | 33px, 138px |
| Sidebar 07, sub-list link: size | desktop light, desktop dark | 190px × 28px | 190px × 28px | 190px × 28px |
| Sidebar 07, sub-list: padding | desktop light, desktop dark | 2px 10px | 2px 10px | 2px 10px |
| Sidebar 07, trigger, hovered: color | desktop dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Sidebar 07, trigger, hovered: color | desktop light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Sidebar 07, trigger, hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| Sidebar 07, trigger, hovered: fill | desktop light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Sidebar 08, taps between two project rows that reach neither | phone light, phone dark | 0 | 0 | 0 |
| Sidebar 11, drawer: a press 12px inside its inner edge | drawer light, drawer dark, drawer touch light, drawer touch dark | leaves it open (a row) | leaves it open (a row) | leaves it open (a row) |
| Sidebar 11, drawer: Escape | drawer light, drawer dark, drawer touch light, drawer touch dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| Sidebar 14, drawer: a press 12px inside its inner edge | drawer light, drawer dark | leaves it open (no control) | leaves it open (no control) | leaves it open (no control) |
| Sidebar 14, drawer: a press 12px inside its inner edge | drawer touch light, drawer touch dark | closes it (no control) | closes it (no control) | closes it (no control) |
| Sidebar 14, drawer: Escape | drawer light, drawer dark, drawer touch light, drawer touch dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
