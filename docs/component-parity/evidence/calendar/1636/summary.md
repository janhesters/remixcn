# A pressed day beside shadcn's Nova

Captured 2026-12-27T02:57:32.404Z in Chromium 156.0.8078.4, headless, with 2026-12-25 as every page's today.

- shadcn: https://ui.shadcn.com/docs/components/base/calendar and /date-picker, deployment dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov
- RemixCN before: c24d72074
- RemixCN after: 717a08cfc

Desktop presses with the mouse, and phone taps with a finger, where the reading is the farthest the day went, to a tenth of a pixel. Each reading says how far the day sits below its resting place. The phone pictures hold the pressed state through the browser's inspector, since a tap's ends too soon for a screenshot. [press.json](press.json) holds the same readings.

## Same as shadcn now

| Press | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · calendar, a day | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| desktop light · calendar, a day by Space | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| desktop light · calendar, focus mark while Space is held | shown | shown | shown |
| desktop light · calendar, a day by Enter | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked |
| desktop light · calendar, the picked day | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, a range's start | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, a range's middle | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, a range's end | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, the last row, without padding | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, a disabled day | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick |
| desktop light · calendar, its top pixel | 1px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; no change of the pick |
| desktop light · calendar, transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| desktop light · calendar, a day with reduced motion | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · calendar, a day in forced colors | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · date-picker, a day, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop light · date-picker, a range's middle, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a day | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| desktop dark · calendar, a day by Space | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| desktop dark · calendar, focus mark while Space is held | shown | shown | shown |
| desktop dark · calendar, a day by Enter | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked |
| desktop dark · calendar, the picked day | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a range's start | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a range's middle | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a range's end | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, the last row, without padding | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a disabled day | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick |
| desktop dark · calendar, its top pixel | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| desktop dark · calendar, transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| desktop dark · calendar, a day with reduced motion | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · calendar, a day in forced colors | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · date-picker, a day, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| desktop dark · date-picker, a range's middle, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a day by Space | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone light · calendar, focus mark while Space is held | shown | shown | shown |
| phone light · calendar, a day by Enter | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked |
| phone light · calendar, the picked day | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a range's start | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a range's middle | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a range's end | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, the last row, without padding | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a disabled day | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick |
| phone light · calendar, transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| phone light · calendar, a day with reduced motion | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · calendar, a day in forced colors | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · date-picker, a day, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone light · date-picker, a range's middle, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a day by Space | 1px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone dark · calendar, focus mark while Space is held | shown | shown | shown |
| phone dark · calendar, a day by Enter | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked |
| phone dark · calendar, the picked day | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a range's start | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a range's middle | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a range's end | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, the last row, without padding | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a disabled day | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick | 0px while pressed, 0px after; the grid stays; no change of the pick |
| phone dark · calendar, transition | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| phone dark · calendar, a day with reduced motion | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · calendar, a day in forced colors | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · date-picker, a day, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |
| phone dark · date-picker, a range's middle, opened | 1px while pressed, 0px after; the grid stays | 0px while pressed, 0px after; the grid stays | 1px while pressed, 0px after; the grid stays |

## Still different

| Press | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop light · calendar, transition with reduced motion | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) |
| desktop dark · calendar, transition with reduced motion | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) |
| phone light · calendar, a day | 0.8px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone light · calendar, its top pixel | 0.8px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone light · calendar, transition with reduced motion | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) |
| phone dark · calendar, a day | 0.8px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone dark · calendar, its top pixel | 0.7px while pressed, 0px after; the grid stays; picked | 0px while pressed, 0px after; the grid stays; picked | 1px while pressed, 0px after; the grid stays; picked |
| phone dark · calendar, transition with reduced motion | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) | 0s cubic-bezier(0.4, 0, 0.2, 1) |

## Pictures

- [desktop light](pairs/pressed-desktop-light.webp)
- [desktop dark](pairs/pressed-desktop-dark.webp)
- [phone light](pairs/pressed-phone-light.webp)
- [phone dark](pairs/pressed-phone-dark.webp)
