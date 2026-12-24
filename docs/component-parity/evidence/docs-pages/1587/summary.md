# Focus after a press outside, beside shadcn’s Nova, before and after #1587

Captured 2026-12-24T16:14:08.866Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a14838045. After: 2c74af3ee. Each press row says whether the popup is open after the press, what has focus, and what the next Tab reaches. The desktop presses with a mouse and the phone with a tap.

## select

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on another control | closed, focus on the control | closed, focus on main | closed, focus on the control |
| desktop light, desktop dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, button. Tab: button “More page options” | closed, focus on the pressed control, button. Tab: button “More page options” |
| phone light, phone dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on another control | closed, focus on the control | closed, focus on the control | closed, focus on the control |
| phone light, phone dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, summary. Tab: button “Copy the SelectBasic source” | closed, focus on the pressed control, summary. Tab: button “Copy the SelectBasic source” |

## pagination

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on another control | closed, focus on the control | closed, focus on main | closed, focus on the control |
| all | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, summary. Tab: button “Copy the PaginationWithRows so” | closed, focus on the pressed control, summary. Tab: button “Copy the PaginationWithRows so” |
| phone light, phone dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on another control | closed, focus on the control | closed, focus on the control | closed, focus on the control |

## popover

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on another control | closed, focus on the control | closed, focus on the pressed control, button | closed, focus on the pressed control, button |
| desktop light, desktop dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, button. Tab: button “More page options” | closed, focus on the pressed control, button. Tab: button “More page options” |
| phone light, phone dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: button “Copy Page” | closed, focus on the page. Tab: the control |
| phone light, phone dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: button “Copy Page” | closed, focus on the page. Tab: the control |
| phone light, phone dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: button “Copy Page” | closed, focus on the page. Tab: button “Copy Page” |
| phone light, phone dark | a press on another control | closed, focus on button “Command” | none in view beside the popup | none in view beside the popup |
| phone light, phone dark | a second press on that control | closed, focus on button “Command”. Tab: div “pnpmnpmyarnbunpnpm dlx shadcn@” | - | - |

## dropdown-menu

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on another control | closed, focus on the control | closed, focus on main | closed, focus on the control |
| desktop light, desktop dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, button. Tab: button “More page options” | closed, focus on the pressed control, button. Tab: button “More page options” |
| phone light, phone dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on another control | closed, focus on the control | closed, focus on the control | closed, focus on the control |
| phone light, phone dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, summary. Tab: button “Copy the DropdownMenuDemo sour” | closed, focus on the pressed control, summary. Tab: button “Copy the DropdownMenuDemo sour” |

## menubar

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on main. Tab: a “Docs” | closed, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| desktop light, desktop dark | a press on another control | closed, focus on the control | closed, focus on main | closed, focus on the control |
| desktop light, desktop dark | a second press on that control | closed, focus on the page. Tab: button “View Code” | closed, focus on the pressed control, button. Tab: button “More page options” | closed, focus on the pressed control, button. Tab: button “More page options” |
| phone light, phone dark | a press on the article’s text | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the preview around the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on the space beside the article | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control | closed, focus on the control. Tab: the stop after the control |
| phone light, phone dark | a press on another control | closed, focus on button “Command” | none in view beside the popup | none in view beside the popup |
| phone light, phone dark | a second press on that control | closed, focus on button “Command”. Tab: div “pnpmnpmyarnbunpnpm dlx shadcn@” | - | - |

## Skip link

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | from the top | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” |
| desktop light, desktop dark | from halfway down | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” |
| phone light, phone dark | from the top | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “Copy Page” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “Copy Page” |
| phone light, phone dark | from halfway down | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “Copy Page” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “Copy Page” |

## Skip link without JavaScript

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | from the top | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” |
| desktop light, desktop dark | from halfway down | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: a “Docs” |
| phone light, phone dark | from the top | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “” |
| phone light, phone dark | from halfway down | - | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “” | a “Skip to content” → main-content, scrolled to 0px, the title in view. Tab: button “” |

## The page’s boxes: x, y, width, height

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | main | - | 288, 64, 992, 18926 | 288, 64, 992, 18926 |
| desktop light, desktop dark | heading | - | 320, 124, 424, 36 | 320, 124, 424, 36 |
| desktop light, desktop dark | article | - | 320, 312, 640, 18558 | 320, 312, 640, 18558 |
| phone light, phone dark | main | - | 0, 56, 390, 27850.45 | 0, 56, 390, 27850.45 |
| phone light, phone dark | heading | - | 24, 80, 342, 36 | 24, 80, 342, 36 |
| phone light, phone dark | article | - | 24, 368.31, 342, 27474.14 | 24, 368.31, 342, 27474.14 |

## select, look

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | size | 192 × 32px | 192 × 32px | 192 × 32px |
| all | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px |
| all | corners | 10px | 10px | 10px |
| desktop light, phone light | border | 1px lab(90.952 0 -0.0000119209) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| desktop light, phone light | colors | lab(48.496 0 0) on rgba(0, 0, 0, 0) | oklch(0.556 0 0) on rgba(0, 0, 0, 0) | oklch(0.556 0 0) on rgba(0, 0, 0, 0) |
| all | outline | none | none | none |
| desktop light, phone light | outline after Escape | none | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, phone dark | border | 1px lab(100 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) |
| desktop dark, phone dark | colors | lab(66.128 -0.0000298023 0.0000119209) on oklab(0.999998 -0.00000980496 0.0000234246 / 0.045) | oklch(0.708 0 0) on oklab(1 0 0 / 0.045) | oklch(0.708 0 0) on oklab(1 0 0 / 0.045) |
| desktop dark, phone dark | outline after Escape | none | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |

## pagination, look

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | size | 80 × 32px | 80 × 32px | 80 × 32px |
| all | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px |
| all | corners | 10px | 10px | 10px |
| desktop light, phone light | border | 1px lab(90.952 0 -0.0000119209) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| desktop light, phone light | colors | lab(0 0 0) on rgba(0, 0, 0, 0) | oklch(0.145 0 0) on rgba(0, 0, 0, 0) | oklch(0.145 0 0) on rgba(0, 0, 0, 0) |
| all | outline | none | none | none |
| desktop light, phone light | outline after Escape | none | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, phone dark | border | 1px lab(100 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) |
| desktop dark, phone dark | colors | lab(98.26 0 0) on oklab(0.999998 -0.00000980496 0.0000234246 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| desktop dark, phone dark | outline after Escape | none | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |
| phone light, phone dark | size | 73.75 × 32px | 80 × 32px | 80 × 32px |

## popover, look

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | size | 121 × 32px | 117 × 32px | 117 × 32px |
| all | padding | 0px 10px | 4px 10px | 4px 10px |
| all | corners | 10px | 10px | 10px |
| desktop light, phone light | border | 1px lab(90.952 0 -0.0000119209) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| desktop light, phone light | colors | lab(0 0 0) on lab(100 0 0) | oklch(0.145 0 0) on oklch(1 0 0) | oklch(0.145 0 0) on oklch(1 0 0) |
| all | outline | none | none | none |
| desktop light, phone light | outline after Escape | none | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, phone dark | border | 1px lab(100 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) |
| desktop dark, phone dark | colors | lab(98.26 0 0) on oklab(0.999998 -0.00000980496 0.0000234246 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| desktop dark, phone dark | outline after Escape | none | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |

## dropdown-menu, look

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | size | 59 × 32px | 58 × 32px | 58 × 32px |
| all | padding | 0px 10px | 4px 10px | 4px 10px |
| all | corners | 10px | 10px | 10px |
| desktop light, phone light | border | 1px lab(90.952 0 -0.0000119209) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| desktop light, phone light | colors | lab(0 0 0) on lab(100 0 0) | oklch(0.145 0 0) on oklch(1 0 0) | oklch(0.145 0 0) on oklch(1 0 0) |
| all | outline | none | none | none |
| desktop light, phone light | outline after Escape | none | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, phone dark | border | 1px lab(100 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) |
| desktop dark, phone dark | colors | lab(98.26 0 0) on oklab(0.999998 -0.00000980496 0.0000234246 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| desktop dark, phone dark | outline after Escape | none | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |

## menubar, look

| Size and theme | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | size | 37 × 24px | 36 × 24px | 36 × 24px |
| all | padding | 2px 6px | 2px 6px | 2px 6px |
| all | corners | 6px | 6px | 6px |
| all | border | none | none | none |
| desktop light, phone light | colors | lab(0 0 0) on rgba(0, 0, 0, 0) | oklch(0.145 0 0) on rgba(0, 0, 0, 0) | oklch(0.145 0 0) on rgba(0, 0, 0, 0) |
| all | outline | none | none | none |
| desktop light, phone light | outline after Escape | none | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, phone dark | colors | lab(98.26 0 0) on rgba(0, 0, 0, 0) | oklch(0.985 0 0) on rgba(0, 0, 0, 0) | oklch(0.985 0 0) on rgba(0, 0, 0, 0) |
| desktop dark, phone dark | outline after Escape | none | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |
