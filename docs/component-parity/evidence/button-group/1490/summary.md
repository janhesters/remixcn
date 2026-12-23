# Button and Button Group beside shadcn, before and after #1490

Captured 2026-12-23T06:28:37.374Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: 0855fbd81.

## Changed, and the same as shadcn now

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button-group: Lead preview, Go Back; RTL, رجوع | cursor | default | pointer | default | desktop light, desktop dark |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | cursor | default | pointer | default | all |
| button-group: Popover, Open Popover | radius | 0px 10px 10px 0px | 0px | 0px 10px 10px 0px | all |

## Still different from shadcn at rest

Widths and the text's position differ with the font, so only their heights compare. `sizes.json` has every value.

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button-group: Lead preview, Go Back; RTL, رجوع | padding | 0px | 4px 0px | 4px 0px | desktop light, desktop dark |
| button-group: Lead preview, Go Back; RTL, رجوع | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 11 more | padding | 0px 10px | 4px 10px | 4px 10px | all |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 21 more | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| button-group: Lead preview, More Options; Orientation, Volume up; Orientation, Volume down; and 7 more | padding | 0px | 4px 0px | 4px 0px | all |
| button-group: Size, Small; Size, Button; Size, Group; and 2 more | padding | 0px 10px | 2px 10px | 1px 10px | all |
| button-group: Size, Small; Size, Button; Size, Group; and 2 more | line height | 22.4px | 18.29px | 19.2px | all |
| button-group: Separator, button-group-separator; Split, button-group-separator | font size | 15px | 16px | 16px | desktop light, desktop dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | line height | 26.25px | 24px | 24px | desktop light, desktop dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | border width | 0px 0px 0px 0px | 0px 0px 0px 1px | 0px 0px 0px 1px | all |
| button-group: Separator, button-group-separator; Split, button-group-separator | border | none | rgb(229, 229, 229) | rgb(229, 229, 229) | desktop light, mobile light |
| button-group: Separator, button-group-separator; Split, button-group-separator | fill | rgb(229, 229, 229) | transparent | transparent | desktop light, mobile light |
| button-group: Separator, button-group-separator; Split, button-group-separator | text | rgb(0, 0, 0) | rgb(128, 128, 128) | rgb(128, 128, 128) | desktop light, mobile light |
| button-group: Dropdown Menu, More options | padding | 0px 10px 0px 8px | 4px 10px 4px 8px | 4px 10px 4px 8px | all |
| button-group: Separator, button-group-separator; Split, button-group-separator | border | none | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | fill | rgb(255, 255, 255) at 15% | transparent | transparent | desktop dark, mobile dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | text | rgb(250, 250, 250) | rgb(128, 128, 128) | rgb(128, 128, 128) | desktop dark, mobile dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | font size | 18.9px | 16px | 16px | mobile light, mobile dark |
| button-group: Separator, button-group-separator; Split, button-group-separator | line height | 33.08px | 24px | 24px | mobile light, mobile dark |

## Heights

| shadcn | Before | After | Parts |
| --- | --- | --- | --- |
| 32px | 32px | 32px | 96 |
| 28px | 28px | 28px | 24 |
| 36px | 36px | 36px | 16 |
| 26px | 26px | 26px | 4 |
| 30px | 30px | 30px | 4 |
| 32px | 36px | 36px | 4 |
| 24px | 24px | 24px | 4 |

## Keyboard focus

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button-group: Lead preview, Go Back; RTL, رجوع | border | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) | desktop light |
| button-group: Lead preview, Go Back; RTL, رجوع | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light |
| button-group: Lead preview, Go Back; RTL, رجوع | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | border | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) | desktop light, mobile light |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light, mobile light |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light, mobile light |
| button-group: Lead preview, Go Back; RTL, رجوع | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark |
| button-group: Lead preview, Go Back; RTL, رجوع | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark |
| button-group: Lead preview, Go Back; RTL, رجوع | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 21 more | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark, mobile dark |
| button-group: Lead preview, Archive; Lead preview, Report; Lead preview, Snooze; and 26 more | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark, mobile dark |
| button-group: Separator, Copy; Separator, Paste; Split, Button; and 2 more | border | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) | desktop dark, mobile dark |

## A pointer press

How far each button moves while a pointer holds it, at 1280×800.

| shadcn | Before | After | Buttons |
| --- | --- | --- | --- |
| 1px down | 1px down | 1px down | 33 |
| 0px down | 0px down | 0px down | 4 |

## Where a press lands

The box in which a press lands on the button, then real presses on the first whole pixel inside each edge, by pointer at 1280×800 and by touch at 390×844.

| Part | What | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button-group desktop: Size, Small | press area | 55×28.5px | 54×28.5px | 54×28.5px |
| button-group desktop: Size, Small | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Small | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Small | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Button | press area | 61×28.5px | 58×28.5px | 58×28.5px |
| button-group desktop: Size, Button | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Group | press area | 58×28.5px | 57×28.5px | 57×28.5px |
| button-group desktop: Size, Group | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Add | press area | 28.5×28.5px | 28.5×28.5px | 28.5×28.5px |
| button-group desktop: Size, Add | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Add | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Default | press area | 72×32.5px | 66.5×32.5px | 66.5×32.5px |
| button-group desktop: Size, Default | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Default | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Default | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Button | press area | 65×32.5px | 61.5×32.5px | 61.5×32.5px |
| button-group desktop: Size, Button | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Group | press area | 63×32.5px | 60×32.5px | 60×32.5px |
| button-group desktop: Size, Group | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Add | press area | 32.5×32.5px | 32.5×32.5px | 32.5×32.5px |
| button-group desktop: Size, Add | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Add | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Large | press area | 61×36.5px | 57.5×36.5px | 57.5×36.5px |
| button-group desktop: Size, Large | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Large | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Large | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Button | press area | 65×36.5px | 61.5×36.5px | 61.5×36.5px |
| button-group desktop: Size, Button | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Group | press area | 63×36.5px | 59.5×36.5px | 59.5×36.5px |
| button-group desktop: Size, Group | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group desktop: Size, Add | press area | 36.5×36.5px | 36.5×36.5px | 36.5×36.5px |
| button-group desktop: Size, Add | clicks from its 4 edges | 4 | 4 | 4 |
| button-group desktop: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group desktop: Size, Add | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Small | press area | 55×28.5px | 54×28.5px | 54×28.5px |
| button-group mobile: Size, Small | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Small | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Small | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Button | press area | 61×28.5px | 58×28.5px | 58×28.5px |
| button-group mobile: Size, Button | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Group | press area | 58×28.5px | 57×28.5px | 57×28.5px |
| button-group mobile: Size, Group | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Add | press area | 28.5×28.5px | 28.5×28.5px | 28.5×28.5px |
| button-group mobile: Size, Add | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Add | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Default | press area | 72×32.5px | 66.5×32.5px | 66.5×32.5px |
| button-group mobile: Size, Default | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Default | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Default | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Button | press area | 65×32.5px | 61.5×32.5px | 61.5×32.5px |
| button-group mobile: Size, Button | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Group | press area | 63×32.5px | 60×32.5px | 60×32.5px |
| button-group mobile: Size, Group | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Add | press area | 32.5×32.5px | 32.5×32.5px | 32.5×32.5px |
| button-group mobile: Size, Add | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Add | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Large | press area | 61×36.5px | 57.5×36.5px | 57.5×36.5px |
| button-group mobile: Size, Large | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Large | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Large | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Button | press area | 65×36.5px | 61.5×36.5px | 61.5×36.5px |
| button-group mobile: Size, Button | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Button | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Button | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Group | press area | 63×36.5px | 59.5×36.5px | 59.5×36.5px |
| button-group mobile: Size, Group | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Group | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Group | clicks from Space | 1 | 1 | 1 |
| button-group mobile: Size, Add | press area | 36.5×36.5px | 36.5×36.5px | 36.5×36.5px |
| button-group mobile: Size, Add | taps from its 4 edges | 4 | 4 | 4 |
| button-group mobile: Size, Add | clicks from Enter | 1 | 1 | 1 |
| button-group mobile: Size, Add | clicks from Space | 1 | 1 | 1 |

## The menu button while its menu is open

| Page | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button-group desktop light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| button-group desktop light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| button-group desktop light | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button-group desktop light | cursor | default | pointer | default |
| button-group desktop dark | fill | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% |
| button-group desktop dark | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% |
| button-group desktop dark | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button-group desktop dark | cursor | default | pointer | default |
| button-group mobile light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| button-group mobile light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| button-group mobile light | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button-group mobile light | cursor | default | pointer | default |
| button-group mobile dark | fill | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% |
| button-group mobile dark | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% |
| button-group mobile dark | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button-group mobile dark | cursor | default | pointer | default |
