# Button and Button Group beside shadcn, before and after #1490

Captured 2026-12-23T06:28:32.281Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: 0855fbd81.

## Changed, and the same as shadcn now

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 23 more | cursor | default | pointer | default | all |
| button: Button Group, Go Back | cursor | default | pointer | default | desktop light, desktop dark |
| button: As Link, Login | radius | 10px | 8px | 10px | all |

## Still different from shadcn at rest

Widths and the text's position differ with the font, so only their heights compare. `sizes.json` has every value.

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button: Lead preview, Button; Size, Default; Size, Large; and 12 more | padding | 0px 10px | 4px 10px | 4px 10px | all |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 18 more | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, mobile light |
| button: Lead preview, Submit; Size, Submit; Icon, Upgrade; and 3 more | padding | 0px | 4px 0px | 4px 0px | all |
| button: Size, Extra Small | padding | 0px 8px | 2px 8px | 2px 8px | all |
| button: Size, Small; As Link, Login | padding | 0px 10px | 2px 10px | 1px 10px | all |
| button: Size, Small | line height | 22.4px | 18.29px | 19.2px | all |
| button: Default, Button; Rounded, Get Started | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) | desktop light, mobile light |
| button: Link, Link | text | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) | desktop light, mobile light |
| button: With Icon, New Branch; Spinner, Generating; RTL, إرسال | padding | 0px 10px 0px 8px | 4px 10px 4px 8px | 4px 10px 4px 8px | all |
| button: With Icon, Fork; RTL, جاري التحميل | padding | 0px 8px 0px 10px | 4px 8px 4px 10px | 4px 8px 4px 10px | all |
| button: Spinner, Generating; Spinner, Downloading; RTL, جاري التحميل | cursor | covered | default | default | all |
| button: Spinner, Downloading | padding | 0px 10px 0px 8px | 4px 8px 4px 10px | 4px 8px 4px 10px | all |
| button: Button Group, Go Back | padding | 0px | 4px 0px | 4px 0px | desktop light, desktop dark |
| button: Button Group, Go Back | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light |

## Heights

| shadcn | Before | After | Parts |
| --- | --- | --- | --- |
| 32px | 32px | 32px | 106 |
| 24px | 24px | 24px | 8 |
| 28px | 28px | 28px | 12 |
| 36px | 36px | 36px | 8 |

## A small button's line height

Its line height follows the page around it. The last rows give all three previews one line height, as in one app's page.

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| as its docs page | 22.4px | 18.29px | 19.2px |
| in a page at 1.5 | 22.4px, button 28px | 18.29px, button 28px | 19.2px, button 28px |
| in a page at 1.75 | 22.4px, button 28px | 18.29px, button 28px | 22.4px, button 28px |
| in a page at 1.2 | 22.4px, button 28px | 18.29px, button 28px | 15.36px, button 28px |

## Keyboard focus

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 22 more | border | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) | desktop light, mobile light |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 22 more | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light, mobile light |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 22 more | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light, mobile light |
| button: Destructive, Destructive; RTL, حذف | border | rgb(230, 0, 10) at 40% | rgb(230, 0, 10) at 40% | rgb(230, 0, 10) at 40% | desktop light, mobile light |
| button: Destructive, Destructive; RTL, حذف | shadow | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | none | desktop light, mobile light |
| button: Destructive, Destructive; RTL, حذف | outline | none | 2px rgb(231, 0, 11) 2px away | 2px rgb(231, 0, 11) 2px away | desktop light, mobile light |
| button: Button Group, Go Back | border | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) | desktop light |
| button: Button Group, Go Back | shadow | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none | desktop light |
| button: Button Group, Go Back | outline | none | 2px rgb(161, 161, 161) 2px away | 2px rgb(161, 161, 161) 2px away | desktop light |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 16 more | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark, mobile dark |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 22 more | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark, mobile dark |
| button: Lead preview, Button; Lead preview, Submit; Size, Extra Small; and 22 more | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark, mobile dark |
| button: Default, Button; Secondary, Secondary; Ghost, Ghost; and 3 more | border | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) | desktop dark, mobile dark |
| button: Destructive, Destructive; RTL, حذف | border | rgb(255, 100, 103) at 40% | rgb(255, 100, 103) at 40% | rgb(255, 100, 103) at 40% | desktop dark, mobile dark |
| button: Destructive, Destructive; RTL, حذف | shadow | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | none | desktop dark, mobile dark |
| button: Destructive, Destructive; RTL, حذف | outline | none | 2px rgb(255, 100, 103) 2px away | 2px rgb(255, 100, 103) 2px away | desktop dark, mobile dark |
| button: Button Group, Go Back | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | desktop dark |
| button: Button Group, Go Back | shadow | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none | desktop dark |
| button: Button Group, Go Back | outline | none | 2px rgb(115, 115, 115) 2px away | 2px rgb(115, 115, 115) 2px away | desktop dark |

## A pointer press

How far each button moves while a pointer holds it, at 1280×800.

| shadcn | Before | After | Buttons |
| --- | --- | --- | --- |
| 1px down | 1px down | 1px down | 30 |
| 0px down | 0px down | 0px down | 1 |

## Where a press lands

The box in which a press lands on the button, then real presses on the first whole pixel inside each edge, by pointer at 1280×800 and by touch at 390×844.

| Part | What | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button desktop: Size, Extra Small | press area | 83.5×24.5px | 80.5×24.5px | 80.5×24.5px |
| button desktop: Size, Extra Small | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Extra Small | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Extra Small | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Submit | press area | 24.5×24.5px | 24.5×24.5px | 24.5×24.5px |
| button desktop: Size, Submit | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Small | press area | 55.5×28.5px | 54.5×28.5px | 54.5×28.5px |
| button desktop: Size, Small | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Small | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Small | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Submit | press area | 28.5×28.5px | 28.5×28.5px | 28.5×28.5px |
| button desktop: Size, Submit | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Default | press area | 72.5×32.5px | 67×32.5px | 67×32.5px |
| button desktop: Size, Default | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Default | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Default | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Submit | press area | 32.5×32.5px | 32.5×32.5px | 32.5×32.5px |
| button desktop: Size, Submit | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Large | press area | 61.5×36.5px | 58.5×36.5px | 58.5×36.5px |
| button desktop: Size, Large | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Large | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Large | clicks from Space | 1 | 1 | 1 |
| button desktop: Size, Submit | press area | 36.5×36.5px | 36.5×36.5px | 36.5×36.5px |
| button desktop: Size, Submit | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button desktop: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button desktop: As Link, Login | press area | 55.5×28.5px | 54×28.5px | 54×28.5px |
| button desktop: As Link, Login | clicks from its 4 edges | 4 | 4 | 4 |
| button desktop: As Link, Login | clicks from Enter | 1 | 1 | 1 |
| button desktop: As Link, Login | clicks from Space | 0 | 0 | 0 |
| button mobile: Size, Extra Small | press area | 83.5×24.5px | 80.5×24.5px | 80.5×24.5px |
| button mobile: Size, Extra Small | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Extra Small | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Extra Small | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Submit | press area | 24.5×24.5px | 24.5×24.5px | 24.5×24.5px |
| button mobile: Size, Submit | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Small | press area | 55.5×28.5px | 54.5×28.5px | 54.5×28.5px |
| button mobile: Size, Small | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Small | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Small | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Submit | press area | 28.5×28.5px | 28.5×28.5px | 28.5×28.5px |
| button mobile: Size, Submit | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Default | press area | 72.5×32.5px | 67.5×32.5px | 67.5×32.5px |
| button mobile: Size, Default | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Default | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Default | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Submit | press area | 32.5×32.5px | 32.5×32.5px | 32.5×32.5px |
| button mobile: Size, Submit | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Large | press area | 61.5×36.5px | 58.5×36.5px | 58.5×36.5px |
| button mobile: Size, Large | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Large | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Large | clicks from Space | 1 | 1 | 1 |
| button mobile: Size, Submit | press area | 36.5×36.5px | 36.5×36.5px | 36.5×36.5px |
| button mobile: Size, Submit | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: Size, Submit | clicks from Enter | 1 | 1 | 1 |
| button mobile: Size, Submit | clicks from Space | 1 | 1 | 1 |
| button mobile: As Link, Login | press area | 55.5×28.5px | 54.5×28.5px | 54.5×28.5px |
| button mobile: As Link, Login | taps from its 4 edges | 4 | 4 | 4 |
| button mobile: As Link, Login | clicks from Enter | 1 | 1 | 1 |
| button mobile: As Link, Login | clicks from Space | 0 | 0 | 0 |

## The menu button while its menu is open

| Page | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| button desktop light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| button desktop light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| button desktop light | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button desktop light | cursor | default | pointer | default |
| button desktop dark | fill | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% |
| button desktop dark | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% |
| button desktop dark | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button desktop dark | cursor | default | pointer | default |
| button mobile light | fill | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| button mobile light | border | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| button mobile light | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button mobile light | cursor | default | pointer | default |
| button mobile dark | fill | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% |
| button mobile dark | border | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% |
| button mobile dark | radius | 0px 10px 10px 0px | 0px 10px 10px 0px | 0px 10px 10px 0px |
| button mobile dark | cursor | default | pointer | default |

## With more contrast, after

| Part | Theme | border | fill | text |
| --- | --- | --- | --- | --- |
| Size, Extra Small | light | rgb(229, 229, 229) | rgb(255, 255, 255) | rgb(10, 10, 10) |
| Default, Button | light | transparent | rgb(23, 23, 23) | rgb(250, 250, 250) |
| Outline, Outline | light | rgb(229, 229, 229) | rgb(255, 255, 255) | rgb(10, 10, 10) |
| Destructive, Destructive | light | transparent | rgb(216, 0, 0) at 10% | rgb(165, 5, 15) |
| As Link, Login | light | transparent | rgb(245, 245, 245) | rgb(23, 23, 23) |
| Size, Extra Small | dark | rgb(115, 115, 115) | rgb(116, 116, 116) at 30% | rgb(250, 250, 250) |
| Default, Button | dark | transparent | rgb(229, 229, 229) | rgb(23, 23, 23) |
| Outline, Outline | dark | rgb(115, 115, 115) | rgb(116, 116, 116) at 30% | rgb(250, 250, 250) |
| Destructive, Destructive | dark | transparent | rgb(255, 100, 105) at 20% | rgb(255, 142, 139) |
| As Link, Login | dark | transparent | rgb(38, 38, 38) | rgb(250, 250, 250) |

## In forced colors with keyboard focus, after

| Part | Theme | border | outline | shadow |
| --- | --- | --- | --- | --- |
| Size, Extra Small | light | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | none |
| Default, Button | light | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | none |
| Outline, Outline | light | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | none |
| Destructive, Destructive | light | rgb(5, 0, 73) at 80% | 2px rgb(5, 0, 73) at 80% 2px away | none |
| As Link, Login | light | rgb(0, 0, 159) | 2px rgb(5, 0, 73) at 80% 2px away | none |
| Size, Extra Small | dark | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | none |
| Default, Button | dark | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | none |
| Outline, Outline | dark | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | none |
| Destructive, Destructive | dark | rgb(0, 230, 255) at 80% | 2px rgb(0, 230, 255) at 80% 2px away | none |
| As Link, Login | dark | rgb(255, 255, 0) | 2px rgb(0, 230, 255) at 80% 2px away | none |

## With reduced motion, after

| Part | Theme | transition length |
| --- | --- | --- |
| Size, Extra Small | light | 0s |
| Default, Button | light | 0s |
| Outline, Outline | light | 0s |
| Destructive, Destructive | light | 0s |
| As Link, Login | light | 0s |
| Size, Extra Small | dark | 0s |
| Default, Button | dark | 0s |
| Outline, Outline | dark | 0s |
| Destructive, Destructive | dark | 0s |
| As Link, Login | dark | 0s |
