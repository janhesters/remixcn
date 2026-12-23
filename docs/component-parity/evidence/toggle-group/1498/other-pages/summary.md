# Toggle and Toggle Group beside shadcn, before and after #1498

Captured 2026-12-23T10:03:27.148Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: c5eb52ceb. After: 5bc2cc37b.

Widths differ with the font, so only heights compare. `toggle.json` has every value.

## Changed, and the same as shadcn now

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, group; Spacing, 16px; Spacing, 20px; and 2 more | height | 28px | 32px | 28px | all |
| card: Spacing, group | radius | 8px | 10px | 8px | all |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | padding | 0px 10px | 1px 10px | 0px 10px | all |
| card: Spacing, 16px | shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| card: Spacing, 20px; Spacing, 24px; Spacing, 32px | shadow | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | all |
| card: Spacing, 16px | shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, group; Anchoring Turns, User; Anchoring Turns, Assistant | height | 32px | 36px | 32px | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | side padding and border | 10px 10px | 11px 11px | 10px 10px | all |
| message-scroller: Anchoring Turns, User | shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset | none | desktop light, mobile light |
| message-scroller: Anchoring Turns, User | shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset | none | desktop dark, mobile dark |

## Still different from shadcn at rest

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, group | font size | 15px | 16px | 16px | desktop light, desktop dark |
| card: Spacing, group | line height | 26.25px | 24px | 24px | desktop light, desktop dark |
| card: Spacing, group; Spacing, 16px; Spacing, 20px; and 2 more | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | line height | 22.4px | 18.29px | 19.2px | all |
| card: Spacing, group | font size | 18.9px | 16px | 16px | mobile light, mobile dark |
| card: Spacing, group | line height | 33.08px | 24px | 24px | mobile light, mobile dark |
| message-scroller: Anchoring Turns, group | radius | 0px | 10px | 10px | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | padding | 0px 10px | 1px 10px | 0px 9px | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | border width | 0px 0px 0px 0px | 1px 1px 1px 1px | 1px 1px 1px 1px | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | radius | 18px | 10px | 10px | all |

## Heights and icons

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, group; Spacing, 16px; Spacing, 20px; and 2 more | height | 28px | 32px | 28px | all |
| card: Spacing, group; Spacing, 16px; Spacing, 20px; and 2 more | icon | none | none | none | all |
| message-scroller: Anchoring Turns, group; Anchoring Turns, User; Anchoring Turns, Assistant | height | 32px | 36px | 32px | all |
| message-scroller: Anchoring Turns, group; Anchoring Turns, User; Anchoring Turns, Assistant | icon | none | none | none | all |

## Pressed

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, 32px | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) | desktop light, mobile light |
| card: Spacing, 32px | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| card: Spacing, 32px | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) | desktop light, mobile light |
| card: Spacing, 32px | shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| card: Spacing, 32px | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark, mobile dark |
| card: Spacing, 32px | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) | desktop dark, mobile dark |
| card: Spacing, 32px | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| card: Spacing, 32px | shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | text | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | border | none | none | none | all |
| message-scroller: Anchoring Turns, Assistant | shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset | none | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | fill | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | text | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset | none | desktop dark, mobile dark |

## Under the pointer

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, 16px | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light |

## Keyboard focus

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | border | rgb(161, 161, 161) | rgb(229, 229, 229) | rgb(161, 161, 161) | desktop light, mobile light |
| card: Spacing, 16px | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(10, 10, 10) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light, mobile light |
| card: Spacing, 20px; Spacing, 24px; Spacing, 32px | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop light, mobile light |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | border | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | desktop dark, mobile dark |
| card: Spacing, 16px | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(250, 250, 250) 0px -2px 0px 0px inset and rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark, mobile dark |
| card: Spacing, 20px; Spacing, 24px; Spacing, 32px | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | none | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | border | none | none | none | all |
| message-scroller: Anchoring Turns, User | shadow | rgb(162, 162, 162) at 30% 0px 0px 0px 3px | rgb(10, 10, 10) 0px -2px 0px 0px inset | none | desktop light, mobile light |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | shadow | rgb(162, 162, 162) at 30% 0px 0px 0px 3px | none | none | desktop light, mobile light |
| message-scroller: Anchoring Turns, User | shadow | rgb(116, 116, 116) at 30% 0px 0px 0px 3px | rgb(250, 250, 250) 0px -2px 0px 0px inset | none | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | shadow | rgb(116, 116, 116) at 30% 0px 0px 0px 3px | none | none | desktop dark, mobile dark |

## Where a press lands, and what presses do

Real presses on the first whole pixel inside each edge, by pointer at 1280×800 and by touch at 390×844, then Enter and Space.

| Parts | What | shadcn | Before | After | Width |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | press area, height | 28.5px | 32.5px | 28.5px | all |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | clicks at its 4 edges that reach it | 4 | 4 | 4 | desktop |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | Enter | keeps it | keeps it | keeps it | all |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | Space | keeps it | keeps it | keeps it | all |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | taps at its 4 edges that reach it | 4 | 4 | 4 | mobile |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | press area, height | 32.5px | 36.5px | 32.5px | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | clicks at its 4 edges that reach it | 4 | 4 | 4 | desktop |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | Enter | keeps it | keeps it | keeps it | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | Space | keeps it | keeps it | keeps it | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | taps at its 4 edges that reach it | 4 | 4 | 4 | mobile |

## Keys in a group

The item that has focus after the key, counted from 1: pressed on the first item, then on the last.

| Group | Key | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| card: Spacing | ArrowRight | 2, 1 | 2, 1 | 2, 1 |
| card: Spacing | ArrowLeft | 4, 3 | 4, 3 | 4, 3 |
| card: Spacing | ArrowDown | 1, 4 | 1, 4 | 1, 4 |
| card: Spacing | ArrowUp | 1, 4 | 1, 4 | 1, 4 |
| card: Spacing | Home | 1, 1 | 1, 1 | 1, 1 |
| card: Spacing | End | 4, 4 | 4, 4 | 4, 4 |
| message-scroller: Anchoring Turns | ArrowRight | 2, 1 | 2, 1 | 2, 1 |
| message-scroller: Anchoring Turns | ArrowLeft | 2, 1 | 2, 1 | 2, 1 |
| message-scroller: Anchoring Turns | ArrowDown | 1, 2 | 1, 2 | 1, 2 |
| message-scroller: Anchoring Turns | ArrowUp | 1, 2 | 1, 2 | 1, 2 |
| message-scroller: Anchoring Turns | Home | 1, 1 | 1, 1 | 1, 1 |
| message-scroller: Anchoring Turns | End | 2, 2 | 2, 2 | 2, 2 |

## Pressed, with more contrast, after

| Parts | fill | text | border | shadow | Width and theme |
| --- | --- | --- | --- | --- | --- |
| card: Spacing, 32px | rgb(245, 245, 245) | rgb(10, 10, 10) | rgb(134, 134, 134) | rgb(10, 10, 10) 0px -2px 0px 0px inset | desktop light, mobile light |
| card: Spacing, 32px | rgb(38, 38, 38) | rgb(250, 250, 250) | rgb(115, 115, 115) | rgb(250, 250, 250) 0px -2px 0px 0px inset | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | rgb(245, 245, 245) | rgb(10, 10, 10) | none | rgb(10, 10, 10) 0px -2px 0px 0px inset | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | rgb(38, 38, 38) | rgb(250, 250, 250) | none | rgb(250, 250, 250) 0px -2px 0px 0px inset | desktop dark, mobile dark |

## Pressed, in forced colors, after

| Parts | border | border width | shadow | Width and theme |
| --- | --- | --- | --- | --- |
| card: Spacing, 32px | rgb(5, 0, 73) at 80% | 1px 1px 3px 1px | none | desktop light, mobile light |
| card: Spacing, 32px | rgb(0, 230, 255) at 80% | 1px 1px 3px 1px | none | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, Assistant | rgb(5, 0, 73) at 80% | 1px 1px 3px 1px | none | desktop light, mobile light |
| message-scroller: Anchoring Turns, Assistant | rgb(0, 230, 255) at 80% | 1px 1px 3px 1px | none | desktop dark, mobile dark |

## Keyboard focus in forced colors, after

| Parts | border | outline | Width and theme |
| --- | --- | --- | --- |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | desktop light, mobile light |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | desktop dark, mobile dark |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | desktop light, mobile light |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | desktop dark, mobile dark |

## With reduced motion, after

| Parts | transition length | Width and theme |
| --- | --- | --- |
| card: Spacing, 16px; Spacing, 20px; Spacing, 24px; Spacing, 32px | 0s | all |
| message-scroller: Anchoring Turns, User; Anchoring Turns, Assistant | 0s | all |
