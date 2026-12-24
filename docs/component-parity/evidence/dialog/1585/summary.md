# Dialog's and Alert Dialog's motion beside shadcn's Nova, before and after #1585

Captured 2026-12-24T16:38:29.080Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/dialog and https://ui.shadcn.com/docs/components/base/alert-dialog, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a14838045. After: b373b2e5b.

## Motion

"Opens" and "closes" read the real animations, paused at each time. "Style" is the computed style of the open dialog.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Alert Dialog closes, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog closes, backdrop at 0ms | all | opacity 1 | opacity 1 | opacity 1 | unchanged, same as shadcn |
| Alert Dialog closes, backdrop at 25ms | all | opacity 0.59 | opacity 0.42 | opacity 0.59 | changed, same as shadcn |
| Alert Dialog closes, backdrop at 50ms | all | opacity 0.2 | opacity 0.16 | opacity 0.2 | changed, same as shadcn |
| Alert Dialog closes, backdrop at 75ms | all | opacity 0.04 | opacity 0.04 | opacity 0.04 | unchanged, same as shadcn |
| Alert Dialog closes, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog closes, panel at 0ms | all | opacity 1, scale 1 | opacity 1, scale 1 | opacity 1, scale 1 | unchanged, same as shadcn |
| Alert Dialog closes, panel at 25ms | all | opacity 0.59, scale 0.98 | opacity 0.42, scale 0.97 | opacity 0.59, scale 0.98 | changed, same as shadcn |
| Alert Dialog closes, panel at 50ms | all | opacity 0.2, scale 0.96 | opacity 0.16, scale 0.96 | opacity 0.2, scale 0.96 | changed, same as shadcn |
| Alert Dialog closes, panel at 75ms | all | opacity 0.04, scale 0.95 | opacity 0.04, scale 0.95 | opacity 0.04, scale 0.95 | unchanged, same as shadcn |
| Alert Dialog opens, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog opens, backdrop at 0ms | all | opacity 0 | opacity 0 | opacity 0 | unchanged, same as shadcn |
| Alert Dialog opens, backdrop at 25ms | all | opacity 0.41 | opacity 0.58 | opacity 0.41 | changed, same as shadcn |
| Alert Dialog opens, backdrop at 50ms | all | opacity 0.8 | opacity 0.84 | opacity 0.8 | changed, same as shadcn |
| Alert Dialog opens, backdrop at 75ms | all | opacity 0.96 | opacity 0.96 | opacity 0.96 | unchanged, same as shadcn |
| Alert Dialog opens, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog opens, panel at 0ms | all | opacity 0, scale 0.95 | opacity 0, scale 0.95 | opacity 0, scale 0.95 | unchanged, same as shadcn |
| Alert Dialog opens, panel at 25ms | all | opacity 0.41, scale 0.97 | opacity 0.58, scale 0.98 | opacity 0.41, scale 0.97 | changed, same as shadcn |
| Alert Dialog opens, panel at 50ms | all | opacity 0.8, scale 0.99 | opacity 0.84, scale 0.99 | opacity 0.8, scale 0.99 | changed, same as shadcn |
| Alert Dialog opens, panel at 75ms | all | opacity 0.96, scale 1 | opacity 0.96, scale 1 | opacity 0.96, scale 1 | unchanged, same as shadcn |
| Alert Dialog style in forced colors, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog style with reduced motion, backdrop | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Alert Dialog style with reduced motion, panel | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Alert Dialog style, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Alert Dialog style, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog closes, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog closes, backdrop at 0ms | all | opacity 1 | opacity 1 | opacity 1 | unchanged, same as shadcn |
| Dialog closes, backdrop at 25ms | all | opacity 0.59 | opacity 0.42 | opacity 0.59 | changed, same as shadcn |
| Dialog closes, backdrop at 50ms | all | opacity 0.2 | opacity 0.16 | opacity 0.2 | changed, same as shadcn |
| Dialog closes, backdrop at 75ms | all | opacity 0.04 | opacity 0.04 | opacity 0.04 | unchanged, same as shadcn |
| Dialog closes, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog closes, panel at 0ms | all | opacity 1, scale 1 | opacity 1, scale 1 | opacity 1, scale 1 | unchanged, same as shadcn |
| Dialog closes, panel at 25ms | all | opacity 0.59, scale 0.98 | opacity 0.42, scale 0.97 | opacity 0.59, scale 0.98 | changed, same as shadcn |
| Dialog closes, panel at 50ms | all | opacity 0.2, scale 0.96 | opacity 0.16, scale 0.96 | opacity 0.2, scale 0.96 | changed, same as shadcn |
| Dialog closes, panel at 75ms | all | opacity 0.04, scale 0.95 | opacity 0.04, scale 0.95 | opacity 0.04, scale 0.95 | unchanged, same as shadcn |
| Dialog opens, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog opens, backdrop at 0ms | all | opacity 0 | opacity 0 | opacity 0 | unchanged, same as shadcn |
| Dialog opens, backdrop at 25ms | all | opacity 0.41 | opacity 0.58 | opacity 0.41 | changed, same as shadcn |
| Dialog opens, backdrop at 50ms | all | opacity 0.8 | opacity 0.84 | opacity 0.8 | changed, same as shadcn |
| Dialog opens, backdrop at 75ms | all | opacity 0.96 | opacity 0.96 | opacity 0.96 | unchanged, same as shadcn |
| Dialog opens, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog opens, panel at 0ms | all | opacity 0, scale 0.95 | opacity 0, scale 0.95 | opacity 0, scale 0.95 | unchanged, same as shadcn |
| Dialog opens, panel at 25ms | all | opacity 0.41, scale 0.97 | opacity 0.58, scale 0.98 | opacity 0.41, scale 0.97 | changed, same as shadcn |
| Dialog opens, panel at 50ms | all | opacity 0.8, scale 0.99 | opacity 0.84, scale 0.99 | opacity 0.8, scale 0.99 | changed, same as shadcn |
| Dialog opens, panel at 75ms | all | opacity 0.96, scale 1 | opacity 0.96, scale 1 | opacity 0.96, scale 1 | unchanged, same as shadcn |
| Dialog style in forced colors, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog style with reduced motion, backdrop | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Dialog style with reduced motion, panel | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Dialog style, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Dialog style, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |

## Turned around halfway

The panel's look as one motion takes over from the other, 50ms in.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Alert Dialog, Escape halfway open: the panel | all | from opacity 0.8, scale 0.99 to opacity 1, scale 1 | from opacity 0.84, scale 0.99 to opacity 0.84, scale 0.99 | from opacity 0.8, scale 0.99 to opacity 0.8, scale 0.99 | changed, differs from shadcn |
| Alert Dialog, Escape halfway open: then | all | closed, focus on Show Dialog | closed, focus on Show Dialog | closed, focus on Show Dialog | unchanged, same as shadcn |
| Alert Dialog, opened again halfway closed: the panel | all | from opacity 0.2, scale 0.96 to opacity 0, scale 0.95 | from opacity 0.16, scale 0.96 to opacity 0.16, scale 0.96 | from opacity 0.2, scale 0.96 to opacity 0.2, scale 0.96 | changed, differs from shadcn |
| Alert Dialog, opened again halfway closed: then | all | open | open | open | unchanged, same as shadcn |
| Dialog, Escape halfway open: the panel | all | from opacity 0.8, scale 0.99 to opacity 1, scale 1 | from opacity 0.84, scale 0.99 to opacity 0.84, scale 0.99 | from opacity 0.8, scale 0.99 to opacity 0.8, scale 0.99 | changed, differs from shadcn |
| Dialog, Escape halfway open: then | all | closed, focus on Open Dialog | closed, focus on Open Dialog | closed, focus on Open Dialog | unchanged, same as shadcn |
| Dialog, opened again halfway closed: the panel | all | from opacity 0.2, scale 0.96 to opacity 0, scale 0.95 | from opacity 0.16, scale 0.96 to opacity 0.16, scale 0.96 | from opacity 0.2, scale 0.96 to opacity 0.2, scale 0.96 | changed, differs from shadcn |
| Dialog, opened again halfway closed: then | all | open | open | open | unchanged, same as shadcn |

## Closing and focus

Opened with Enter on the desktop and a tap on the phone.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Alert Dialog with reduced motion, a press outside | all | leaves it open | leaves it open | leaves it open | unchanged, same as shadcn |
| Alert Dialog with reduced motion, Cancel | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Alert Dialog with reduced motion, Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Alert Dialog with reduced motion, first focus | desktop light, desktop dark | Cancel | Cancel | Cancel | unchanged, same as shadcn |
| Alert Dialog with reduced motion, first focus | phone light, phone dark | the panel | Cancel | Cancel | unchanged, differs from shadcn |
| Alert Dialog, a press outside | all | leaves it open | leaves it open | leaves it open | unchanged, same as shadcn |
| Alert Dialog, Cancel | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Alert Dialog, Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Alert Dialog, first focus | desktop light, desktop dark | Cancel | Cancel | Cancel | unchanged, same as shadcn |
| Alert Dialog, first focus | phone light, phone dark | the panel | Cancel | Cancel | unchanged, differs from shadcn |
| Dialog with reduced motion, a press outside | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog with reduced motion, Cancel | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog with reduced motion, Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog with reduced motion, first focus | desktop light, desktop dark | the field "name" | the field "name" | the field "name" | unchanged, same as shadcn |
| Dialog with reduced motion, first focus | phone light, phone dark | the panel | the panel | the panel | unchanged, same as shadcn |
| Dialog, a press outside | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog, Cancel | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog, Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger | unchanged, same as shadcn |
| Dialog, first focus | desktop light, desktop dark | the field "name" | the field "name" | the field "name" | unchanged, same as shadcn |
| Dialog, first focus | phone light, phone dark | the panel | the panel | the panel | unchanged, same as shadcn |

## Sizes, spacing, borders and colors

Places are from the corner of the panel.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Alert Dialog, backdrop fill | all | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | unchanged, same as shadcn |
| Alert Dialog, backdrop filter | all | blur(4px) | blur(4px) | blur(4px) | unchanged, same as shadcn |
| Alert Dialog, description size and place | desktop light, desktop dark | 352px × 40px at 16px, 46px | 350px × 40px at 17px, 47px | 350px × 40px at 17px, 47px | unchanged, differs from shadcn |
| Alert Dialog, description size and place | phone light, phone dark | 288px × 60px at 16px, 46px | 286px × 60px at 17px, 47px | 286px × 60px at 17px, 47px | unchanged, differs from shadcn |
| Alert Dialog, focused button outline | all | no outline, 3px ring | 2px outline, no ring | 2px outline, no ring | unchanged, differs from shadcn |
| Alert Dialog, footer size and place | desktop light, desktop dark | 384px × 65px at 0px, 102px | 382px × 65px at 1px, 103px | 382px × 65px at 1px, 103px | unchanged, differs from shadcn |
| Alert Dialog, footer size and place | phone light, phone dark | 320px × 105px at 0px, 122px | 318px × 105px at 1px, 123px | 318px × 105px at 1px, 123px | unchanged, differs from shadcn |
| Alert Dialog, header size and place | desktop light, desktop dark | 352px × 70px at 16px, 16px | 350px × 70px at 17px, 17px | 350px × 70px at 17px, 17px | unchanged, differs from shadcn |
| Alert Dialog, header size and place | phone light, phone dark | 288px × 90px at 16px, 16px | 286px × 90px at 17px, 17px | 286px × 90px at 17px, 17px | unchanged, differs from shadcn |
| Alert Dialog, panel border | desktop dark, phone dark | none | 1px rgb(245, 245, 245) at 10% | 1px rgb(245, 245, 245) at 10% | unchanged, differs from shadcn |
| Alert Dialog, panel border | desktop light, phone light | none | 1px rgb(10, 10, 10) at 10% | 1px rgb(10, 10, 10) at 10% | unchanged, differs from shadcn |
| Alert Dialog, panel fill | desktop dark, phone dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) | unchanged, same as shadcn |
| Alert Dialog, panel fill | desktop light, phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) | unchanged, same as shadcn |
| Alert Dialog, panel gap | all | 16px | 16px | 16px | unchanged, same as shadcn |
| Alert Dialog, panel padding | all | 16px | 16px | 16px | unchanged, same as shadcn |
| Alert Dialog, panel radius | all | 14px | 14px | 14px | unchanged, same as shadcn |
| Alert Dialog, panel ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | none | unchanged, differs from shadcn |
| Alert Dialog, panel ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | none | unchanged, differs from shadcn |
| Alert Dialog, panel size | desktop light, desktop dark | 384px × 167px | 384px × 169px | 384px × 169px | unchanged, differs from shadcn |
| Alert Dialog, panel size | phone light, phone dark | 320px × 227px | 320px × 229px | 320px × 229px | unchanged, differs from shadcn |
| Alert Dialog, panel text | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) | unchanged, same as shadcn |
| Alert Dialog, panel text | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | unchanged, differs from shadcn |
| Alert Dialog, title size and place | desktop light, desktop dark | 184px × 24px at 16px, 16px | 188px × 24px at 17px, 17px | 188px × 24px at 17px, 17px | unchanged, differs from shadcn |
| Alert Dialog, title size and place | phone light, phone dark | 184px × 24px at 68px, 16px | 188px × 24px at 66px, 17px | 188px × 24px at 66px, 17px | unchanged, differs from shadcn |
| Dialog, backdrop fill | all | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | rgb(0, 0, 0) at 10% | unchanged, same as shadcn |
| Dialog, backdrop filter | all | blur(4px) | blur(4px) | blur(4px) | unchanged, same as shadcn |
| Dialog, description size and place | desktop light, desktop dark | 352px × 40px at 16px, 40px | 352px × 40px at 16px, 40px | 352px × 40px at 16px, 40px | unchanged, same as shadcn |
| Dialog, description size and place | phone light, phone dark | 326px × 40px at 16px, 40px | 326px × 40px at 16px, 40px | 326px × 40px at 16px, 40px | unchanged, same as shadcn |
| Dialog, focused button outline | all | no outline, 3px ring | 2px outline, no ring | 2px outline, no ring | unchanged, differs from shadcn |
| Dialog, footer size and place | desktop light, desktop dark | 384px × 65px at 0px, 240px | 384px × 65px at 0px, 240px | 384px × 65px at 0px, 240px | unchanged, same as shadcn |
| Dialog, footer size and place | phone light, phone dark | 358px × 105px at 0px, 240px | 358px × 105px at 0px, 240px | 358px × 105px at 0px, 240px | unchanged, same as shadcn |
| Dialog, header size and place | desktop light, desktop dark | 352px × 64px at 16px, 16px | 352px × 64px at 16px, 16px | 352px × 64px at 16px, 16px | unchanged, same as shadcn |
| Dialog, header size and place | phone light, phone dark | 326px × 64px at 16px, 16px | 326px × 64px at 16px, 16px | 326px × 64px at 16px, 16px | unchanged, same as shadcn |
| Dialog, panel border | all | none | none | none | unchanged, same as shadcn |
| Dialog, panel fill | desktop dark, phone dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) | unchanged, same as shadcn |
| Dialog, panel fill | desktop light, phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) | unchanged, same as shadcn |
| Dialog, panel gap | all | 16px | 16px | 16px | unchanged, same as shadcn |
| Dialog, panel padding | all | 16px | 16px | 16px | unchanged, same as shadcn |
| Dialog, panel radius | all | 14px | 14px | 14px | unchanged, same as shadcn |
| Dialog, panel ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | unchanged, same as shadcn |
| Dialog, panel ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | rgb(10, 10, 10) at 10% 0px 0px 0px 1px | rgb(10, 10, 10) at 10% 0px 0px 0px 1px | unchanged, differs from shadcn |
| Dialog, panel size | desktop light, desktop dark | 384px × 305px | 384px × 305px | 384px × 305px | unchanged, same as shadcn |
| Dialog, panel size | phone light, phone dark | 358px × 345px | 358px × 345px | 358px × 345px | unchanged, same as shadcn |
| Dialog, panel text | desktop dark, phone dark | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) | unchanged, same as shadcn |
| Dialog, panel text | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) | unchanged, differs from shadcn |
| Dialog, title size and place | desktop light, desktop dark | 352px × 16px at 16px, 16px | 328px × 16px at 16px, 16px | 328px × 16px at 16px, 16px | unchanged, differs from shadcn |
| Dialog, title size and place | phone light, phone dark | 326px × 16px at 16px, 16px | 302px × 16px at 16px, 16px | 302px × 16px at 16px, 16px | unchanged, differs from shadcn |

## What shares Dialog's styles

Read while open.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Command with reduced motion, backdrop | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Command with reduced motion, panel | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Command, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Command, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Drawer with reduced motion, backdrop | all | 450ms cubic-bezier(0.32, 0.72, 0, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | unchanged, differs from shadcn |
| Drawer with reduced motion, panel | all | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms cubic-bezier(0, 0, 0.2, 1) | unchanged, differs from shadcn |
| Drawer, backdrop | all | 450ms cubic-bezier(0.32, 0.72, 0, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | unchanged, differs from shadcn |
| Drawer, panel | all | 450ms cubic-bezier(0.22, 1, 0.36, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | 400ms cubic-bezier(0, 0, 0.2, 1) | unchanged, differs from shadcn |
| Sheet with reduced motion, backdrop | all | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, differs from shadcn |
| Sheet with reduced motion, panel | all | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, differs from shadcn |
| Sheet, backdrop | all | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 150ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, same as shadcn |
| Sheet, panel | all | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 200ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, same as shadcn |
| Sidebar 07 with reduced motion, backdrop | phone light, phone dark | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, differs from shadcn |
| Sidebar 07 with reduced motion, panel | phone light, phone dark | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | 0ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, differs from shadcn |
| Sidebar 07, backdrop | phone light, phone dark | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 150ms cubic-bezier(0.4, 0, 0.2, 1) | 150ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, same as shadcn |
| Sidebar 07, panel | phone light, phone dark | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 200ms cubic-bezier(0.4, 0, 0.2, 1) | 200ms cubic-bezier(0.4, 0, 0.2, 1) | unchanged, same as shadcn |
| Sidebar 13 with reduced motion, backdrop | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Sidebar 13 with reduced motion, panel | all | 100ms ease | 0ms cubic-bezier(0, 0, 0.2, 1) | 0ms ease | changed, differs from shadcn |
| Sidebar 13, backdrop | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |
| Sidebar 13, panel | all | 100ms ease | 100ms cubic-bezier(0, 0, 0.2, 1) | 100ms ease | changed, same as shadcn |

## An app's own values

Set on the page while the dialog is open.

| What | Size and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Alert Dialog, --duration-fast: 300ms, backdrop | all | — | 200ms cubic-bezier(0, 0, 0.2, 1) | 200ms ease | changed |
| Alert Dialog, --duration-fast: 300ms, panel | all | — | 200ms cubic-bezier(0, 0, 0.2, 1) | 200ms ease | changed |
| Alert Dialog, --ease-out: linear on an ancestor, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Alert Dialog, --ease-out: linear on an ancestor, panel | all | — | 100ms linear | 100ms linear | unchanged |
| Alert Dialog, --ease-out: linear, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Alert Dialog, --ease-out: linear, panel | all | — | 100ms linear | 100ms linear | unchanged |
| Alert Dialog, a rule in @layer app, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Alert Dialog, a rule in @layer app, panel | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, --duration-fast: 300ms, backdrop | all | — | 200ms cubic-bezier(0, 0, 0.2, 1) | 200ms ease | changed |
| Dialog, --duration-fast: 300ms, panel | all | — | 200ms cubic-bezier(0, 0, 0.2, 1) | 200ms ease | changed |
| Dialog, --ease-out: linear on an ancestor, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, --ease-out: linear on an ancestor, panel | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, --ease-out: linear, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, --ease-out: linear, panel | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, a rule in @layer app, backdrop | all | — | 100ms linear | 100ms linear | unchanged |
| Dialog, a rule in @layer app, panel | all | — | 100ms linear | 100ms linear | unchanged |
