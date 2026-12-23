# Select's sizes, states and presses

Captured 2026-12-23T10:50:04.117Z in chromium 156.0.8078.4, headless, by [`select.ts`](../../../batches/1494/select.ts). shadcn is deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, before is `36cbe1784` and after is `efdd7586b`. [`looks.json`](looks.json) has every reading.

The names in parentheses are the examples of the Select page, and `small` the trigger with `size: "sm"`. shadcn draws that one only in [its example file](https://ui.shadcn.com/preview/base/select-example?preset=b0).

Pictures: [desktop light](pairs/desktop-light.webp), [desktop dark](pairs/desktop-dark.webp), [mobile light](pairs/mobile-light.webp), [mobile dark](pairs/mobile-dark.webp).

## What matches now and did not before

| Part | Property | shadcn | Before | After | Window and theme |
| --- | --- | --- | --- | --- | --- |
| trigger at rest (lead, groups, scrollable, disabled, invalid, rtl); trigger with keyboard focus (lead, groups, invalid); trigger of an open list (lead, groups, scrollable, rtl); trigger of a list Enter opened (lead); trigger with a choice (lead) | height | 32px | 36px | 32px | all |
| trigger at rest (lead, groups, scrollable, disabled, rtl, small); trigger of an open list (lead, groups, scrollable, rtl); trigger of a list Enter opened (lead); trigger with a choice (lead) | shadow | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | all |
| trigger under the pointer (lead, groups, scrollable, disabled, invalid, rtl) | height | 32px | 36px | 32px | desktop light, desktop dark |
| trigger under the pointer (lead, groups, scrollable, disabled, rtl) | shadow | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, desktop dark |
| trigger of an open list (lead, groups, scrollable, rtl) | border | rgb(229, 229, 229) | rgb(161, 161, 161) | rgb(229, 229, 229) | desktop light |
| trigger of an open list (lead, groups, scrollable, rtl) | ring | none | 2px rgb(161, 161, 161) | none | desktop light |
| list (lead, groups) | width | 192px | 194px | 192px | desktop light, desktop dark |
| label (lead, groups, scrollable, rtl) | height | 24px | 28px | 24px | all |
| label (lead, groups, scrollable, rtl) | padding | 4px 6px | 6px 8px | 4px 6px | all |
| item (lead, groups, scrollable, rtl, small); highlighted item (lead, small); trigger at rest (small) | height | 28px | 32px | 28px | all |
| item (lead, groups, scrollable, small); highlighted item (lead, small) | padding | 4px 32px 4px 6px | 6px 32px 6px 8px | 4px 32px 4px 6px | all |
| trigger of a list Enter opened (lead) | border | rgb(229, 229, 229) | rgb(161, 161, 161) | rgb(229, 229, 229) | desktop light, mobile light |
| trigger of a list Enter opened (lead) | ring | none | 2px rgb(161, 161, 161) | none | desktop light, mobile light |
| highlighted item (groups, scrollable, rtl) | height | 28px | 32px | 28px | desktop light, desktop dark |
| highlighted item (groups, scrollable) | padding | 4px 32px 4px 6px | 6px 32px 6px 8px | 4px 32px 4px 6px | desktop light, desktop dark |
| separator (groups, rtl) | margin | 4px -4px | 4px 0px | 4px -4px | all |
| item (rtl) | padding | 4px 6px 4px 32px | 6px 8px 6px 32px | 4px 6px 4px 32px | all |
| highlighted item (rtl) | padding | 4px 6px 4px 32px | 6px 8px 6px 32px | 4px 6px 4px 32px | desktop light, desktop dark |
| trigger of an open list (lead, groups, scrollable, rtl) | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | desktop dark |
| trigger of an open list (lead, groups, scrollable, rtl) | ring | none | 2px rgb(115, 115, 115) | none | desktop dark |
| trigger of a list Enter opened (lead) | border | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| trigger of a list Enter opened (lead) | ring | none | 2px rgb(115, 115, 115) | none | desktop dark, mobile dark |
| trigger under the pointer (disabled) | fill | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 7% | desktop dark |
| trigger of an open list (lead, groups, scrollable, rtl) | fill | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 7% | rgb(255, 255, 255) at 4% | mobile dark |

## What still differs

| Part | Property | shadcn | Before | After | Window and theme |
| --- | --- | --- | --- | --- | --- |
| trigger at rest (lead, groups, scrollable, disabled, invalid); trigger with keyboard focus (lead, groups, invalid); trigger of an open list (lead, groups, scrollable); trigger of a list Enter opened (lead); trigger with a choice (lead) | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px | all |
| trigger under the pointer (lead, groups, scrollable, disabled, invalid) | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px | desktop light, desktop dark |
| trigger with keyboard focus (lead, groups) | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| trigger with keyboard focus (lead, groups) | ring | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) | desktop light, mobile light |
| list (lead) | height | 200px | 230px | 202px | all |
| list (lead, groups, scrollable, rtl, small) | border width | 0px | 1px | 1px | all |
| list (lead, groups, scrollable, rtl, small) | border | none | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | desktop light, mobile light |
| list (lead, groups, scrollable, rtl) | shadow | rgb(0, 0, 0) at 10% 0px 0px 0px 1px and rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | desktop light, mobile light |
| label (lead, groups); item (lead, groups); highlighted item (lead, groups) | width | 184px | 184px | 182px | desktop light, desktop dark |
| item (lead, groups, scrollable, rtl, small); highlighted item (lead, small) | gap | 6px | 8px | 8px | all |
| item (lead, groups, scrollable, rtl); trigger with a choice (lead) | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| list (groups) | height | 241px | 275px | 243px | all |
| highlighted item (groups, scrollable, rtl) | gap | 6px | 8px | 8px | desktop light, desktop dark |
| separator (groups, rtl) | border width | 0px | 1px 0px | 1px 0px | all |
| separator (groups, rtl) | border | none | rgb(229, 229, 229) | rgb(229, 229, 229) | desktop light, mobile light |
| separator (groups, rtl) | fill | rgb(229, 229, 229) | transparent | transparent | desktop light, mobile light |
| list (scrollable) | width | 256px | 262.95px | 260.95px | all |
| list (scrollable) | height | 399.64px | 403.84px | 397.84px | desktop light, desktop dark |
| label (scrollable); item (scrollable) | width | 248px | 252.95px | 250.95px | all |
| highlighted item (scrollable) | width | 248px | 252.95px | 250.95px | desktop light, desktop dark |
| trigger with keyboard focus (invalid) | ring | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) | desktop light, mobile light |
| trigger at rest (rtl); trigger of an open list (rtl) | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | 4px 10px 4px 30px | all |
| trigger under the pointer (rtl) | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | 4px 10px 4px 30px | desktop light, desktop dark |
| list (rtl) | height | 297px | 339px | 299px | all |
| label (rtl); item (rtl, small); highlighted item (small) | width | 136px | 134px | 134px | all |
| highlighted item (rtl) | width | 136px | 134px | 134px | desktop light, desktop dark |
| trigger at rest (small) | width | 125px | 119.83px | 119.83px | all |
| trigger at rest (small) | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 2px 30px 2px 10px | all |
| list (small) | height | 120px | 202px | 178px | all |
| list (small) | shadow | rgb(10, 10, 10) at 10% 0px 0px 0px 1px and rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | desktop light, mobile light |
| trigger with keyboard focus (lead, groups) | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| trigger with keyboard focus (lead, groups) | ring | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) | desktop dark, mobile dark |
| list (lead, groups, scrollable, rtl, small) | border | none | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | desktop dark, mobile dark |
| list (lead, groups, scrollable, rtl, small) | shadow | rgb(245, 245, 245) at 10% 0px 0px 0px 1px and rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | rgb(0, 0, 0) at 10% 0px 4px 6px -1px and rgb(0, 0, 0) at 10% 0px 2px 4px -2px | desktop dark, mobile dark |
| highlighted item (lead) | fill | rgb(64, 64, 64) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark, mobile dark |
| highlighted item (groups, scrollable, rtl) | fill | rgb(64, 64, 64) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark |
| separator (groups, rtl) | border | none | rgb(245, 255, 255) at 10% | rgb(245, 255, 255) at 10% | desktop dark, mobile dark |
| separator (groups, rtl) | fill | rgb(245, 255, 255) at 10% | transparent | transparent | desktop dark, mobile dark |
| trigger with keyboard focus (invalid) | ring | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) | desktop dark, mobile dark |
| list (lead, groups, scrollable, rtl, small) | margin | 0px | 4px 5px 5px | 4px 5px 5px | mobile light, mobile dark |
| label (lead, groups); item (lead, groups); highlighted item (lead) | width | 184px | 182px | 182px | mobile light, mobile dark |
| list (scrollable) | height | 424.28px | 354.77px | 356.77px | mobile light, mobile dark |

## Presses

| What | shadcn | Before | After |
| --- | --- | --- | --- |
| desktop: trigger, height that takes a press | 32.5px | 36.5px | 32.5px |
| mobile: trigger, height that takes a press | 32.5px | 36.5px | 32.5px |
| desktop: clicks just inside the trigger's 4 edges that open it | 4 | 4 | 4 |
| desktop: item, height that takes a press | 28px | 32px | 28px |
| mobile: taps just inside the trigger's 4 edges that open it | 4 | 4 | 4 |
| mobile: item, height that takes a press | 28px | 32px | 28px |
| mobile: taps just inside an item's 4 edges that choose it | 4 | 4 | 4 |
| desktop: clicks just inside an item's 4 edges that choose it | 4 | 4 | 4 |

## The build after, by what the reader asks for

On the desktop in light, where a setting changes something.

| Part | Property | Default | More contrast | Forced colors | Reduced motion |
| --- | --- | --- | --- | --- | --- |
| groups, trigger at rest | border | rgb(229, 229, 229) | rgb(134, 134, 134) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| groups, trigger at rest | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| groups, trigger with keyboard focus | border | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(5, 0, 73) at 80% | rgb(161, 161, 161) |
| groups, trigger with keyboard focus | ring | 2px rgb(161, 161, 161) | 2px rgb(115, 115, 115) | 2px rgb(5, 0, 73) at 80% | 2px rgb(161, 161, 161) |
| groups, trigger with keyboard focus | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| groups, trigger of an open list | border | rgb(229, 229, 229) | rgb(115, 115, 115) | rgb(5, 0, 73) at 80% | rgb(229, 229, 229) |
| groups, trigger of an open list | ring | none | 2px rgb(115, 115, 115) | 2px rgb(5, 0, 73) at 80% | none |
| groups, trigger of an open list | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| groups, list | border | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% | rgb(0, 0, 0) | rgb(10, 10, 10) at 10% |
| groups, list | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| groups, label | text | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(0, 0, 0) | rgb(115, 115, 115) |
| groups, item | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
| groups, highlighted item | ring | none | none | 2px rgb(5, 0, 73) at 80% | none |
| groups, highlighted item | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) |
| groups, highlighted item | text | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(0, 0, 0) | rgb(23, 23, 23) |
| groups, separator | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(0, 0, 0) | rgb(229, 229, 229) |
| groups, separator | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(0, 0, 0) | rgb(10, 10, 10) |
