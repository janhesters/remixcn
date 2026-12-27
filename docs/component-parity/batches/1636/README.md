# Batch #1636: A pressed day beside Nova

[#1636](https://github.com/janhesters/remixcn/issues/1636) moves an enabled day of Calendar and Date Picker down 1px while it's pressed, as shadcn's does. Before, a pressed day stayed in place.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`press.ts`](press.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/calendar and [`/date-picker`](https://ui.shadcn.com/docs/components/base/date-picker), deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `c24d72074`, main without this change |
| After | A static build of `717a08cfc`, this change's code |
| Windows | 1280×800 with the mouse, and 390×844 with touch |
| Today | 25 December 2026 on every page, the day shadcn's server rendered |

[`summary.md`](../../evidence/calendar/1636/summary.md) lists every reading, and [`press.json`](../../evidence/calendar/1636/press.json) holds them as data.

## Results

How far a day sits below its resting place while it's pressed. These read the same in both windows and both themes, and every day is back at 0px once it's released.

| Pressed | shadcn | Before | After |
| --- | --- | --- | --- |
| Calendar: a picked day | 1px | 0px | **1px** |
| Calendar: a range's start, middle and end | 1px | 0px | **1px** |
| Calendar: a day in the last row, without padding below it | 1px | 0px | **1px** |
| Calendar: a day, held with Space | 1px | 0px | **1px** |
| Calendar: a day, with Enter | 0px | 0px | 0px |
| Calendar: a disabled day | 0px | 0px | 0px |
| Calendar: a day with reduced motion, and one in forced colors | 1px | 0px | **1px** |
| Date Picker: a day, and a range's middle | 1px | 0px | **1px** |

A plain day moves 1px by mouse on both sites. By touch, it reads 0.8px on shadcn's page and 1px here. The difference comes with the pick: a tap that picks nothing moves shadcn's day the whole 1px too. Its page likely draws the days anew before the move ends, as [#1477's comparison](../../evidence/form-controls/1477/records.md#calendar) found it does on a pick.

- **The grid stays.** The calendar, the rows and the day's cell keep their place and size in every press, on all three.
- **Picks stay.** The mouse, a tap, Space and Enter each pick the day they pressed, before and after. A disabled day picks nothing.
- **The focus mark stays** on a day that Space holds, and moves with it.
- **The motion** takes 150ms on `cubic-bezier(0.4, 0, 0.2, 1)`, as shadcn's does.

### No scrolling in the last row

Calendar scrolls sideways where a month doesn't fit, and a browser then lets it scroll down too. Without padding below the last row, as in Date and Time Picker, a day that moved 1px down made the calendar 1px taller inside, so it took the page's wheel. Calendar now never scrolls down.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| With reduced motion, a day moves at once. shadcn's still takes 150ms | The reader asked for less motion | Kept |
| In a calendar without padding below it, the last pixel row of a pressed day in the last row is cut off | Calendar cuts off what leaves it, since it scrolls sideways. shadcn's doesn't scroll, so it shows the pixel | Kept |
| shadcn's day shows its focus ring on a mouse press too | RemixCN shows focus for the keyboard, as a 2px outline (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| In dark, a picked day keeps its fill under the pointer. shadcn's loses it | Row 102 | Kept |
| On a phone, shadcn's pressed day fades to 60% | Its docs site fades every pressed button and link below 48rem. It isn't part of Calendar | Kept |

**A press on a day's top pixel.** A mouse press there may pick nothing, since the day moves out from under the pointer before the release. shadcn's days do the same. It depends on where the day falls between screen pixels: on both sites, the light reading picked nothing and the dark one picked the day. Before, the day stayed under the pointer.

## Pictures

Each picture shows shadcn, before and after, at rest and pressed, at three times its size. The red ticks mark the resting day's top edge. On the phone, the browser's inspector holds the pressed state, since a tap's ends too soon for a screenshot. The readings come from real taps.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](../../evidence/calendar/1636/pairs/pressed-desktop-light.webp) | [picture](../../evidence/calendar/1636/pairs/pressed-desktop-dark.webp) | [picture](../../evidence/calendar/1636/pairs/pressed-phone-light.webp) | [picture](../../evidence/calendar/1636/pairs/pressed-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1636/press.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1636.json`](../../resolved/1636.json) settles `1477-pressed-day`. This batch leaves the shared records to a later combined update and proposes:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| `outstanding.json` | `1477-pressed-day`, for Calendar and Date Picker | Fixed | [Results](#results) | None |
| `rows/243-calendar-date-picker-direction.json` and the page beside it | A pressed day doesn't move down 1px | Take it out of what holds Calendar and Date Picker back | The same | The hover fill after a tap, with [#1633](https://github.com/janhesters/remixcn/issues/1633) |

Calendar and Date Picker stay Pending until #1633.
