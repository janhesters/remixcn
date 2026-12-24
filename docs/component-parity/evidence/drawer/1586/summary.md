# Drawer's motion and sizes beside shadcn's Nova, before and after #1586

Captured 2026-12-24T17:02:43.288Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/drawer-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: cca11c7b2. After: 5b74b7396.

## Motion

The bottom drawer with a swipe handle. "Opens" and "Closes" read the real animations, paused at each time, with how far the panel still is from its open place. The rest is the computed style of the open drawer. Read in light, apart from the computed styles.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Closes, backdrop | all read | 400ms cubic-bezier(0.32, 0.72, 0, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0.32, 0.72, 0, 1) | changed, same as shadcn |
| Closes, backdrop at 0ms | all read | opacity 1 | opacity 1 | opacity 1 | unchanged, same as shadcn |
| Closes, backdrop at 50ms | all read | opacity 0.64 | opacity 0.64 | opacity 0.64 | unchanged, same as shadcn |
| Closes, backdrop at 100ms | all read | opacity 0.22 | opacity 0.42 | opacity 0.22 | changed, same as shadcn |
| Closes, backdrop at 200ms | all read | opacity 0.05 | opacity 0.16 | opacity 0.05 | changed, same as shadcn |
| Closes, backdrop at 300ms | all read | opacity 0.01 | opacity 0.04 | opacity 0.01 | changed, same as shadcn |
| Closes, panel | all read | 400ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Closes, panel at 0ms | all read | 0% away | 0% away | 0% away | unchanged, same as shadcn |
| Closes, panel at 50ms | all read | 48.4% away | 36.1% away | 48.4% away | changed, same as shadcn |
| Closes, panel at 100ms | all read | 76.8% away | 58% away | 76.8% away | changed, same as shadcn |
| Closes, panel at 200ms | all read | 96.6% away | 84.3% away | 96.5% away | changed, differs from shadcn |
| Closes, panel at 300ms | all read | 100.2% away | 96.8% away | 100.1% away | changed, differs from shadcn |
| Forced colors, backdrop | all read | 450ms cubic-bezier(0.32, 0.72, 0, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.32, 0.72, 0, 1) | changed, same as shadcn |
| Forced colors, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Opens, backdrop | all read | 450ms cubic-bezier(0.32, 0.72, 0, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.32, 0.72, 0, 1) | changed, same as shadcn |
| Opens, backdrop at 0ms | all read | opacity 0 | opacity 0 | opacity 0 | unchanged, same as shadcn |
| Opens, backdrop at 50ms | all read | opacity 0.31 | opacity 0.36 | opacity 0.31 | changed, same as shadcn |
| Opens, backdrop at 100ms | all read | opacity 0.72 | opacity 0.58 | opacity 0.72 | changed, same as shadcn |
| Opens, backdrop at 200ms | all read | opacity 0.94 | opacity 0.84 | opacity 0.94 | changed, same as shadcn |
| Opens, backdrop at 300ms | all read | opacity 0.98 | opacity 0.96 | opacity 0.98 | changed, same as shadcn |
| Opens, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Opens, panel at 0ms | all read | 100.5% away | 100.4% away | 100.4% away | unchanged, differs from shadcn |
| Opens, panel at 50ms | all read | 56.5% away | 64.3% away | 56.4% away | changed, differs from shadcn |
| Opens, panel at 100ms | all read | 28.4% away | 42.4% away | 28.4% away | changed, same as shadcn |
| Opens, panel at 200ms | all read | 6% away | 16.1% away | 6% away | changed, same as shadcn |
| Opens, panel at 300ms | all read | 0.8% away | 3.6% away | 0.8% away | changed, same as shadcn |
| Reduced motion, backdrop | all read | 450ms cubic-bezier(0.32, 0.72, 0, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms cubic-bezier(0.32, 0.72, 0, 1) | changed, differs from shadcn |
| Reduced motion, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms cubic-bezier(0.22, 1, 0.36, 1) | changed, differs from shadcn |

## Turned around partway

What the panel does as one motion takes over from the other.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Escape 50ms into opening, panel | all read | from 56.5% away to 56.5% away, 175ms cubic-bezier(0.22, 1, 0.36, 1) | from 64.3% away to 64.3% away, 144ms cubic-bezier(0, 0, 0.2, 1) | from 56.4% away to 56.4% away, 175ms cubic-bezier(0.22, 1, 0.36, 1) | changed, differs from shadcn |
| Escape 50ms into opening, then | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| Opened again 50ms into closing, panel | all read | from 48.4% away to 48.4% away, 217ms cubic-bezier(0.22, 1, 0.36, 1) | from 36.1% away to 36.1% away, 144ms cubic-bezier(0, 0, 0.2, 1) | from 48.4% away to 48.4% away, 217ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Opened again 50ms into closing, then | all read | open | open | open | unchanged, same as shadcn |

## Swipes and snap points

With the mouse on the desktop and by touch on the phone.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| A fast 160px flick, backdrop | desktop light | 400ms cubic-bezier(0.32, 0.72, 0, 1) | 161ms cubic-bezier(0, 0, 0.2, 1) | 159ms cubic-bezier(0.32, 0.72, 0, 1) | changed, differs from shadcn |
| A fast 160px flick, backdrop | phone light | 400ms cubic-bezier(0.32, 0.72, 0, 1) | 160ms cubic-bezier(0, 0, 0.2, 1) | 162ms cubic-bezier(0.32, 0.72, 0, 1) | changed, differs from shadcn |
| A fast 160px flick, panel | desktop light | 129ms cubic-bezier(0.22, 1, 0.36, 1) | 161ms cubic-bezier(0, 0, 0.2, 1) | 159ms cubic-bezier(0.22, 1, 0.36, 1) | changed, differs from shadcn |
| A fast 160px flick, panel | phone light | 129ms cubic-bezier(0.22, 1, 0.36, 1) | 160ms cubic-bezier(0, 0, 0.2, 1) | 162ms cubic-bezier(0.22, 1, 0.36, 1) | changed, differs from shadcn |
| A fast 160px flick, then | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| A slow 60px drag, let go, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| A slow 60px drag, then | all read | open | open | open | unchanged, same as shadcn |
| A slow drag past half, backdrop | all read | 400ms cubic-bezier(0.32, 0.72, 0, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0.32, 0.72, 0, 1) | changed, same as shadcn |
| A slow drag past half, panel | all read | 400ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| A slow drag past half, then | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| Snap points, dragged back down, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Snap points, dragged back down, then | all read | 496px of it shows | 496px of it shows | 496px of it shows | unchanged, same as shadcn |
| Snap points, dragged up, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| Snap points, dragged up, then | all read | at the full height | at the full height | at the full height | unchanged, same as shadcn |
| Snap points, flicked down, then | all read | closed | closed | closed | unchanged, same as shadcn |
| Snap points, opens | all read | 496px of it shows | 496px of it shows | 496px of it shows | unchanged, same as shadcn |
| While a slow 60px drag moves it, panel | desktop light | 55px down, transitions 0s | 55px down, transitions 0s | 55px down, transitions 0s | unchanged, same as shadcn |
| While a slow 60px drag moves it, panel | phone light | 40px down, transitions 0s | 50px down, transitions 0s | 45px down, transitions 0s | changed, differs from shadcn |

## Nested drawers

Two drawers on the right on the desktop and at the bottom on the phone. "Behind" is the first one.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Escape, then | all read | 1 open, focus on its trigger | 1 open, focus on its trigger | 1 open, focus on its trigger | unchanged, same as shadcn |
| One in front, the drawer behind | all read | scale 0.95, content opacity 0 | scale 0.95, content opacity 0 | scale 0.95, content opacity 0 | unchanged, same as shadcn |
| One opens in front, behind | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| One opens in front, behind content | all read | 300ms cubic-bezier(0.45, 1.005, 0, 1.005) | 400ms cubic-bezier(0, 0, 0.2, 1) | 300ms cubic-bezier(0.45, 1.005, 0, 1.005) | changed, same as shadcn |
| One opens in front, behind handle | all read | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 200ms ease | 200ms cubic-bezier(0.4, 0, 0.2, 1) | changed, same as shadcn |
| One opens in front, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| The front one dragged 60px, the drawer behind | all read | transitions 0s, its content fades in 0.3s | transitions 0s, its content fades in 0.4s | transitions 0s, its content fades in 0.3s | changed, same as shadcn |
| The front one let go, behind | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| The front one let go, panel | all read | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 450ms cubic-bezier(0.22, 1, 0.36, 1) | changed, same as shadcn |
| The front one let go, then | all read | 2 open | 2 open | 2 open | unchanged, same as shadcn |

## Closing and focus

Opened with Enter on the desktop and a tap on the phone.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| A press outside | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| Escape | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| First focus | all read | the drawer | the drawer | the drawer | unchanged, same as shadcn |

## Sizes, spacing, borders and colors

The bottom drawer with a swipe handle.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Focused Close button | all read | no outline, 3px ring | 2px outline, no ring | 2px outline, no ring | unchanged, differs from shadcn |
| Open at 767px, handle bar | all read | 96px × 4px | 100px × 6px | 96px × 4px | changed, same as shadcn |
| Open at 767px, header gap | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| Open at 767px, title to description | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| Open at 768px, handle bar | all read | 96px × 4px | 100px × 6px | 96px × 4px | changed, same as shadcn |
| Open at 768px, header gap | all read | 2px | 6px | 2px | changed, same as shadcn |
| Open at 768px, title to description | all read | 2px | 6px | 2px | changed, same as shadcn |
| Open, backdrop blur | all read | blur(4px) | blur(4px) | blur(4px) | unchanged, same as shadcn |
| Open, backdrop fill | all read | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | unchanged, same as shadcn |
| Open, border | all read | 1px 0px 0px 0px | 1px 0px 0px 0px | 1px 0px 0px 0px | unchanged, same as shadcn |
| Open, border color | desktop dark, phone dark | rgb(245, 255, 255) at 10% | rgb(245, 255, 255) at 10% | rgb(245, 255, 255) at 10% | unchanged, same as shadcn |
| Open, border color | desktop light, phone light | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) | unchanged, same as shadcn |
| Open, corners | all read | 14px 14px 0px 0px | 14px 14px 0px 0px | 14px 14px 0px 0px | unchanged, same as shadcn |
| Open, description | desktop dark | 14px/20px 400 rgb(161, 161, 161), center | 14px/20px 400 rgb(161, 161, 161), left | 14px/20px 400 rgb(161, 161, 161), left | unchanged, differs from shadcn |
| Open, description | desktop light | 14px/20px 400 rgb(115, 115, 115), center | 14px/20px 400 rgb(115, 115, 115), left | 14px/20px 400 rgb(115, 115, 115), left | unchanged, differs from shadcn |
| Open, description | phone dark | 14px/20px 400 rgb(161, 161, 161), center | 14px/20px 400 rgb(161, 161, 161), center | 14px/20px 400 rgb(161, 161, 161), center | unchanged, same as shadcn |
| Open, description | phone light | 14px/20px 400 rgb(115, 115, 115), center | 14px/20px 400 rgb(115, 115, 115), center | 14px/20px 400 rgb(115, 115, 115), center | unchanged, same as shadcn |
| Open, fill | desktop dark, phone dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) | unchanged, same as shadcn |
| Open, fill | desktop light, phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) | unchanged, same as shadcn |
| Open, handle area | desktop light, desktop dark | 1280px × 12px | 1280px × 12px | 1280px × 12px | unchanged, same as shadcn |
| Open, handle area | phone light, phone dark | 390px × 12px | 390px × 12px | 390px × 12px | unchanged, same as shadcn |
| Open, handle bar | all read | 96px × 4px | 100px × 6px | 96px × 4px | changed, same as shadcn |
| Open, handle bar color | desktop dark, phone dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) | unchanged, same as shadcn |
| Open, handle bar color | desktop light, phone light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) | unchanged, same as shadcn |
| Open, header gap | desktop light, desktop dark | 2px | 6px | 2px | changed, same as shadcn |
| Open, header gap | phone light, phone dark | 2px | 2px | 2px | unchanged, same as shadcn |
| Open, header padding | all read | 16px 16px 0px | 16px 16px 0px | 16px 16px 0px | unchanged, same as shadcn |
| Open, shadow | all read | none | none | none | unchanged, same as shadcn |
| Open, text color | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) | unchanged, same as shadcn |
| Open, text color | desktop light, phone light | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) | unchanged, same as shadcn |
| Open, title | desktop dark | 16px/24px 500 rgb(250, 250, 250), center | 16px/24px 500 rgb(250, 250, 250), left | 16px/24px 500 rgb(250, 250, 250), left | unchanged, differs from shadcn |
| Open, title | desktop light | 16px/24px 500 rgb(10, 10, 10), center | 16px/24px 500 rgb(10, 10, 10), left | 16px/24px 500 rgb(10, 10, 10), left | unchanged, differs from shadcn |
| Open, title | phone dark | 16px/24px 500 rgb(250, 250, 250), center | 16px/24px 500 rgb(250, 250, 250), center | 16px/24px 500 rgb(250, 250, 250), center | unchanged, same as shadcn |
| Open, title | phone light | 16px/24px 500 rgb(10, 10, 10), center | 16px/24px 500 rgb(10, 10, 10), center | 16px/24px 500 rgb(10, 10, 10), center | unchanged, same as shadcn |
| Open, title to description | desktop light, desktop dark | 2px | 6px | 2px | changed, same as shadcn |
| Open, title to description | phone light, phone dark | 2px | 2px | 2px | unchanged, same as shadcn |
| Open, width | desktop light, desktop dark | 1280px | 1280px | 1280px | unchanged, same as shadcn |
| Open, width | phone light, phone dark | 390px | 390px | 390px | unchanged, same as shadcn |

## An app's own values

Set on the page while the drawer is open.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| --duration-normal: 300ms, backdrop | all read | — | 600ms cubic-bezier(0, 0, 0.2, 1) | 675ms cubic-bezier(0.32, 0.72, 0, 1) | changed |
| --duration-normal: 300ms, panel | all read | — | 600ms cubic-bezier(0, 0, 0.2, 1) | 675ms cubic-bezier(0.22, 1, 0.36, 1) | changed |
| --ease-out: linear, backdrop | all read | — | 400ms linear | 450ms linear | changed |
| --ease-out: linear, panel | all read | — | 400ms linear | 450ms linear | changed |
| A curve in @layer app, backdrop | all read | — | 400ms linear | 450ms linear | changed |
| A curve in @layer app, panel | all read | — | 400ms linear | 450ms linear | changed |
