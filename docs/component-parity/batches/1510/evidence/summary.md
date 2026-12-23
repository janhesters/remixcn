# Kbd and Typography beside shadcn, before and after #1510

Captured 2026-12-23T11:32:47.619Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 3e8edf63f. After: b08f98395.

Every side has the same Inter and Geist Mono, 16px text on a 24px line around Kbd's examples, and the same words and width for Typography, 590px on a wide window and 260px on the phone. 4558 values are the same as shadcn's after the change and 202 differ. `text.json` has every value.

## Changed, and the same as shadcn now

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Input Group, kbd 1; Input Group, kbd 2 | corners | 5px | 6px | 5px | all |
| Inline code | corners | 4px | 6px | 4px | all |

## Changed otherwise

None.

## Still different from shadcn

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Demo, h1 1; Demo, h2 1; Demo, p 2; Demo, blockquote 1; and 42 more | text | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | desktop light, phone light |
| Demo, h1 1; Demo, h2 1; Demo, p 2; Demo, blockquote 1; and 38 more | text | rgb(255, 255, 255) | rgb(250, 250, 250) | rgb(250, 250, 250) | desktop dark, phone dark |
| Demo, a 1 | text | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) | desktop light, phone light |
| h1 | align | center | left | left | all |
| h2 | margin | 0px | 40px 0px 0px | 40px 0px 0px | all |
| h3 | margin | 0px | 32px 0px 0px | 32px 0px 0px | all |
| p; Large; Muted | margin | 0px | 24px 0px 0px | 24px 0px 0px | all |

## Kbd with each docs page's own text around it

A group sets no text size on either site, so it takes the page’s. These are the heights and sizes that differ only for that.

| Parts | Property | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- | --- |
| Lead preview, kbd-group 1; Lead preview, kbd-group 2; RTL, kbd-group 1; RTL, kbd-group 2 | font size | 15px | 16px | 16px | desktop light, desktop dark |
| Lead preview, kbd-group 1; Lead preview, kbd-group 2; RTL, kbd-group 1; RTL, kbd-group 2 | line height | 26.25px | 24px | 24px | desktop light, desktop dark |
| Lead preview, kbd-group 1; Lead preview, kbd-group 2; RTL, kbd-group 1; RTL, kbd-group 2 | font size | 18.9px | 16px | 16px | phone light, phone dark |
| Lead preview, kbd-group 1; Lead preview, kbd-group 2; RTL, kbd-group 1; RTL, kbd-group 2 | line height | 33.08px | 24px | 24px | phone light, phone dark |
| Lead preview, kbd-group 2; RTL, kbd-group 2 | height | 26.25px | 24px | 24px | desktop light, desktop dark |
| Lead preview, kbd-group 2; RTL, kbd-group 2 | height | 33.08px | 24px | 24px | phone light, phone dark |

## What a press on a key does

With the mouse on the wide window and by touch on the phone, in the middle of the key.

| What | shadcn | Before | After | Width and theme |
| --- | --- | --- | --- | --- |
| A press on the K key | focuses the field | focuses the field | focuses the field | all |
| Clicks of Button's button from a press on its key, Enter and Space | 3 | 3 | 3 | all |

## Keys in other components' examples

Corners and fill at 1280×800, light.

| Part | shadcn | Before | After |
| --- | --- | --- | --- |
| Input Group, a key | 5px on rgb(245, 245, 245) | 6px on rgb(245, 245, 245) | 5px on rgb(245, 245, 245) |
| Input Group, a key in a group | not there | 6px on rgb(245, 245, 245) | 6px on rgb(245, 245, 245) |
| Empty, the / key | 5px on rgb(245, 245, 245) | 6px on rgb(245, 245, 245) | 5px on rgb(245, 245, 245) |
| Command, a key | not there | 6px on rgb(245, 245, 245) | 6px on rgb(245, 245, 245) |
| Tooltip, the S key | 6px on rgb(255, 255, 255) at 20% | 6px on rgb(255, 255, 255) at 20% | 6px on rgb(255, 255, 255) at 20% |
| Code Block, inline code in text | 0px on transparent | 6px on rgb(245, 245, 245) | 4px on rgb(245, 245, 245) |

## Typeset's inline code

The page shadcn’s Typography leads to, as it is, with its own text.

| Theme | Font size | Line height | Weight | Padding | Corners | Fill | Text |
| --- | --- | --- | --- | --- | --- | --- | --- |
| light | 12.75px | 22.31px | 400 | 1.59375px 3.825px | 4.4625px | rgb(245, 245, 245) | rgb(0, 0, 0) |
| dark | 12.75px | 22.31px | 400 | 1.59375px 3.825px | 4.4625px | rgb(38, 38, 38) | rgb(250, 250, 250) |

## For readers who ask for it, after

| Part and mode | Corners | Border | Fill | Text |
| --- | --- | --- | --- | --- |
| Input Group's K key, more contrast, light | 5px | none | rgb(245, 245, 245) | rgb(110, 111, 111) |
| Input Group's K key, forced colors, light | 5px | 1px rgb(0, 0, 0) | rgb(255, 255, 255) | rgb(0, 0, 0) |
| Input Group's K key, reduced motion, light | 5px | none | rgb(245, 245, 245) | rgb(115, 115, 115) |
| Input Group's K key, more contrast, dark | 5px | none | rgb(38, 38, 38) | rgb(161, 161, 161) |
| Input Group's K key, forced colors, dark | 5px | 1px rgb(255, 255, 255) | rgb(0, 0, 0) | rgb(255, 255, 255) |
| Input Group's K key, reduced motion, dark | 5px | none | rgb(38, 38, 38) | rgb(161, 161, 161) |
| Inline code, more contrast, light | 4px | none | rgb(245, 245, 245) | rgb(10, 10, 10) |
| Inline code, forced colors, light | 4px | none | rgb(255, 255, 255) | rgb(0, 0, 0) |
| Inline code, reduced motion, light | 4px | none | rgb(245, 245, 245) | rgb(10, 10, 10) |
| Inline code, more contrast, dark | 4px | none | rgb(38, 38, 38) | rgb(250, 250, 250) |
| Inline code, forced colors, dark | 4px | none | rgb(0, 0, 0) | rgb(255, 255, 255) |
| Inline code, reduced motion, dark | 4px | none | rgb(38, 38, 38) | rgb(250, 250, 250) |
