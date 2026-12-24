# Popover after a press outside, beside shadcn’s Nova, before and after #1599

Captured 2026-12-24T18:42:04.009Z in headless chromium 156.0.8078.4, webkit 27.2, firefox 157.0. Reference: https://ui.shadcn.com/docs/components/base/popover, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: b345d9fc2. After: ee98a9aad. The desktop (1280×800) presses with a mouse and the phone (390×844) with a tap. Each press row says how often the popover closed, what has focus 350 ms later, and what the next Tab reaches.

## Presses

| Where | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, chromium; desktop dark, chromium; phone light, webkit; phone dark, webkit; phone light, firefox; phone dark, firefox | a press on the article’s text | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control |
| desktop light, chromium; desktop dark, chromium; phone light, firefox; phone dark, firefox | a press on the preview around the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control |
| desktop light, chromium; desktop dark, chromium; phone light, firefox; phone dark, firefox | a press on the space beside the article | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control |
| all | Enter, then Escape | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on the control. Tab: the stop after the control |
| all | a press on the header’s theme button | closed once, focus on the pressed control | closed once, focus on the pressed control | closed once, focus on the pressed control |
| phone light, chromium; phone dark, chromium | a press on the article’s text | closed once, focus on the control. Tab: the stop after the control | closed once, focus on nothing. Tab: the control | closed once, focus on the control. Tab: the stop after the control |
| phone light, chromium; phone dark, chromium; phone light, webkit; phone dark, webkit | a press on the preview around the control | closed once, focus on the control. Tab: the stop after the control | closed once, focus on nothing. Tab: the control | closed once, focus on the control. Tab: the stop after the control |
| phone light, chromium; phone dark, chromium | a press on the space beside the article | closed once, focus on the control. Tab: the stop after the control | closed once, focus on nothing. Tab: button “Copy Page” | closed once, focus on the control. Tab: the stop after the control |
| phone light, chromium; phone dark, chromium | a touch that scrolls | scrolled, closed once, focus on the control | scrolled, open, focus on the popover | scrolled, open, focus on the popover |
| phone light, chromium; phone dark, chromium | a canceled touch | closed once, focus on the control | open, focus on the popover | open, focus on the popover |
| phone light, webkit; phone dark, webkit | a press on the space beside the article | closed once, focus on the control. Tab: the stop after the control | closed once, focus on nothing. Tab: the control | closed once, focus on the control. Tab: the stop after the control |

## The trigger

| Where | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, chromium; desktop dark, chromium; phone light, chromium; phone dark, chromium | size | 121 × 32px | 117 × 32px | 117 × 32px |
| all | padding | 0px 10px | 4px 10px | 4px 10px |
| all | gap | 6px | 6px | 6px |
| all | corners | 10px | 10px | 10px |
| desktop light, chromium; phone light, chromium; phone light, firefox | border | 1px lab(90.952 0 -0.0000119209) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| all | shadow | none | none | none |
| desktop light, chromium; phone light, chromium; phone light, webkit; phone light, firefox | colors | lab(0 0 0) on lab(100 0 0) | oklch(0.145 0 0) on oklch(1 0 0) | oklch(0.145 0 0) on oklch(1 0 0) |
| all | text | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |
| all | focus ring after the press | none | none | none |
| desktop light, chromium; phone light, chromium | focus ring after Escape | oklab(0.707999 -0.00000712276 0.0000166297 / 0.5) 0px 0px 0px 3px | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| desktop dark, chromium; phone dark, chromium; phone dark, webkit; phone dark, firefox | border | 1px lab(100 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) | 1px oklch(1 0 0 / 0.15) |
| desktop dark, chromium; phone dark, chromium | colors | lab(98.26 0 0) on oklab(0.999998 -0.00000980496 0.0000234246 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| desktop dark, chromium; phone dark, chromium | focus ring after Escape | oklab(0.555999 -0.00000530481 0.000012964 / 0.5) 0px 0px 0px 3px | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |
| phone light, webkit; phone dark, webkit | size | 114.09 × 32px | 117.14 × 32px | 117.14 × 32px |
| phone light, webkit | border | 1px lab(90.952003 0 -0.000012) | 1px oklch(0.922 0 0) | 1px oklch(0.922 0 0) |
| phone light, webkit | focus ring after Escape | oklab(0.708 0 0 / 0.5) 0px 0px 0px 3px | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| phone dark, webkit | colors | lab(98.260002 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| phone dark, webkit | focus ring after Escape | oklab(0.556 0 0 / 0.5) 0px 0px 0px 3px | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |
| phone light, firefox; phone dark, firefox | size | 114.07 × 32px | 117.1 × 32px | 117.1 × 32px |
| phone light, firefox | focus ring after Escape | oklab(0.708 -1.78814e-7 1.19209e-7 / 0.5) 0px 0px 0px 3px | 2px oklch(0.708 0 0) | 2px oklch(0.708 0 0) |
| phone dark, firefox | colors | lab(98.26 0 0) on oklab(1 0 5.96046e-8 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) | oklch(0.985 0 0) on oklab(1 0 0 / 0.045) |
| phone dark, firefox | focus ring after Escape | oklab(0.556 8.9407e-8 2.98023e-8 / 0.5) 0px 0px 0px 3px | 2px oklch(0.556 0 0) | 2px oklch(0.556 0 0) |

## The popover

| Where | Step | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | size | 320 × 230px | 320 × 232px | 320 × 232px |
| all | padding | 10px | 10px | 10px |
| all | gap | 10px | 10px | 10px |
| all | corners | 10px | 10px | 10px |
| desktop light, chromium; phone light, chromium; phone light, webkit; phone light, firefox | border | none | 1px oklab(0.145 0 0 / 0.1) | 1px oklab(0.145 0 0 / 0.1) |
| desktop light, chromium; phone light, chromium; phone light, webkit; phone light, firefox | shadow | oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| desktop light, chromium; phone light, chromium; phone light, webkit; phone light, firefox | colors | lab(0 0 0) on lab(100 0 0) | oklch(0.145 0 0) on oklch(1 0 0) | oklch(0.145 0 0) on oklch(1 0 0) |
| all | text | 14px / 20px, 400 | 14px / 20px, 400 | 14px / 20px, 400 |
| desktop light, chromium; desktop dark, chromium; phone light, firefox; phone dark, firefox | space under the trigger | 4px | 4px | 4px |
| desktop dark, chromium; phone dark, chromium; phone dark, webkit; phone dark, firefox | border | none | 1px oklab(0.985 0 0 / 0.1) | 1px oklab(0.985 0 0 / 0.1) |
| desktop dark, chromium; phone dark, chromium | shadow | oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| desktop dark, chromium; phone dark, chromium; phone dark, firefox | colors | lab(98.26 0 0) on lab(7.78201 -0.0000149012 0) | oklch(0.985 0 0) on oklch(0.205 0 0) | oklch(0.985 0 0) on oklch(0.205 0 0) |
| phone light, chromium; phone dark, chromium | space under the trigger | 3.6px | 4px | 4px |
| phone light, webkit; phone dark, webkit | space under the trigger | 4.1px | 4px | 4px |
| phone dark, webkit | shadow | oklab(0.985 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| phone dark, webkit | colors | lab(98.260002 0 0) on lab(7.78201 -0.000015 0) | oklch(0.985 0 0) on oklch(0.205 0 0) | oklch(0.985 0 0) on oklch(0.205 0 0) |
| phone dark, firefox | shadow | oklab(0.985 -1.49012e-7 5.96046e-8 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
