# Pagination's rows per page and phone links beside shadcn's Nova, before and after #1545

Captured 2026-12-23T19:00:41.649Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/pagination, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 7c7b2af16. After: 723823cc5. Each row says what shows once a step is done: whether the list is open, the value the control shows, and what has focus or, in the open list, the active option.

## At rest

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | control, size | 80 × 32px | 80 × 28px | 80 × 32px |
| all | control, padding | 8px 8px 8px 10px | 2px 32px 2px 10px | 4px 30px 4px 10px |
| all | control, corners | 10px | 8px | 10px |
| desktop light, phone light | control, border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| desktop light, phone light | control, fill | transparent | transparent | transparent |
| desktop light, phone light | control, text | 14px / 20px, 400, rgb(0, 0, 0) | 14px / 20px, 400, rgb(10, 10, 10) | 14px / 20px, 400, rgb(10, 10, 10) |
| all | label to control | 8px | 8px | 8px |
| all | tallest control in the row | 32px, shortest 32px | 32px, shortest 28px | 32px, shortest 32px |
| desktop dark, phone dark | control, border | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) | 1px rgb(255, 255, 255, 0.15) |
| desktop dark, phone dark | control, fill | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) | rgb(255, 255, 255, 0.04) |
| desktop dark, phone dark | control, text | 14px / 20px, 400, rgb(250, 250, 250) | 14px / 20px, 400, rgb(250, 250, 250) | 14px / 20px, 400, rgb(250, 250, 250) |
| phone light, phone dark | control, size | 73.75 × 32px | 80 × 28px | 80 × 32px |

## Links

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | Lead, line of the first shown text (pagination-9c958) | 20px | 20px | 20px |
| desktop light, desktop dark | Lead, Previous and Next | 100 × 32px, 72 × 32px | 94 × 32px, 69 × 32px | 94 × 32px, 69 × 32px |
| desktop light, desktop dark | RTL, line of the first shown text (pagination-9c958) | 20px | 20px | 20px |
| desktop light, desktop dark | RTL, Previous and Next | 79 × 32px, 71 × 32px | 72 × 32px, 68 × 32px | 72 × 32px, 68 × 32px |
| phone light, phone dark | Lead, line of the first shown text (pagination-9c958) | 20px | 0px | 20px |
| phone light, phone dark | Lead, Previous and Next | 34 × 32px, 34 × 32px | 34 × 32px, 34 × 32px | 34 × 32px, 34 × 32px |
| phone light, phone dark | RTL, line of the first shown text (pagination-9c958) | 20px | 0px | 20px |
| phone light, phone dark | RTL, Previous and Next | 34 × 32px, 34 × 32px | 34 × 32px, 34 × 32px | 34 × 32px, 34 × 32px |

## Pressed

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light | hover fill | transparent | transparent | transparent |
| desktop light | a press changes (pagination-9a36f, 49954) | nothing | border 1px rgb(161, 161, 161); outline 2px rgb(161, 161, 161) | nothing |
| desktop dark | hover fill | rgb(255, 255, 255, 0.07) | rgb(255, 255, 255, 0.07) | rgb(255, 255, 255, 0.07) |
| desktop dark | a press changes (pagination-9a36f, 49954) | fill rgb(255, 255, 255, 0.04) | border 1px rgb(115, 115, 115); outline 2px rgb(115, 115, 115) | fill rgb(255, 255, 255, 0.04) |

## Keyboard focus

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, phone light | control, border | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) | 1px rgb(161, 161, 161) |
| desktop light, phone light | control, outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| all | Tab order (pagination-7a959) | Rows per page → Go to previous page → Go to next page | Rows per page → Show → Go to next page | Rows per page → Show → Go to next page |
| desktop dark, phone dark | control, border | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) | 1px rgb(115, 115, 115) |
| desktop dark, phone dark | control, outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Pointer and touch

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | click (pagination-274eb) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |
| desktop light, desktop dark | then a click beside the article (pagination-b5369) | closed, shows 25, focus on the control | closed, shows 25, focus on nothing | closed, shows 25, focus on the control |
| desktop light, desktop dark | then a click on the article | closed, shows 25, focus on the control | closed, shows 25, focus on nothing | closed, shows 25, focus on nothing |
| desktop light, desktop dark | edge click (pagination-af486) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |
| all | choosing 10, 50, 100 and 25 shows | 10, 50, 100, 25 | 10, 50, 100, 25 | 10, 50, 100, 25 |
| phone light, phone dark | tap (pagination-97d0c) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |
| phone light, phone dark | then a tap on the article | closed, shows 25, focus on the control | closed, shows 25, focus on nothing | closed, shows 25, focus on the control |
| phone light, phone dark | edge tap (pagination-e3301) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |

## Keys

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | Space (pagination-ff1ad) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |
| all | Escape after Space (pagination-66ca2) | closed, shows 25, focus on the control | closed, shows 25, focus on the control | closed, shows 25, focus on the control |
| all | Enter (pagination-427f7) | open, shows 25, option 25 active | open, shows 25, focus on the control | open, shows 25, option 25 active |
| all | Escape after Enter (pagination-f2cc1) | closed, shows 25, focus on the control | closed, shows 25, focus on the control | closed, shows 25, focus on the control |
| all | ArrowDown (pagination-5ab2e) | open, shows 25, option 25 active | closed, shows 50, focus on the control | open, shows 25, option 25 active |
| all | Escape after ArrowDown (pagination-95230) | closed, shows 25, focus on the control | closed, shows 50, focus on the control | closed, shows 25, focus on the control |
| all | ArrowRight (pagination-815f1) | closed, shows 25, focus on the control | closed, shows 50, focus on the control | closed, shows 25, focus on the control |

## Reader settings

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | more contrast | - | border 1px rgb(115, 115, 115), outline 2px rgb(115, 115, 115), color change 0.15s | border 1px rgb(115, 115, 115), outline 2px rgb(115, 115, 115), color change 0.15s |
| desktop light, phone light | forced colors | - | border 1px rgb(5, 0, 72, 0.80), outline 2px rgb(5, 0, 72, 0.80), color change 0.15s | border 1px rgb(5, 0, 72, 0.80), outline 2px rgb(5, 0, 72, 0.80), color change 0.15s |
| desktop light, phone light | reduced motion | - | border 1px rgb(161, 161, 161), outline 2px rgb(161, 161, 161), color change 0s | border 1px rgb(161, 161, 161), outline 2px rgb(161, 161, 161), color change 0s |
| all | without a script | - | native select 80 × 28px, 10, 25, 50, 100; get form; 1 button | native select 80 × 32px, 10, 25, 50, 100; get form; 1 button |
| desktop dark, phone dark | forced colors | - | border 1px rgb(0, 230, 255, 0.80), outline 2px rgb(0, 230, 255, 0.80), color change 0.15s | border 1px rgb(0, 230, 255, 0.80), outline 2px rgb(0, 230, 255, 0.80), color change 0.15s |
| desktop dark, phone dark | reduced motion | - | border 1px rgb(115, 115, 115), outline 2px rgb(115, 115, 115), color change 0s | border 1px rgb(115, 115, 115), outline 2px rgb(115, 115, 115), color change 0s |
