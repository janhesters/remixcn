# Drawer's headers beside shadcn's Nova, before and after #1638

Captured 2026-12-27T01:56:01.440Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/drawer-example?preset=b0, build dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov. Before: e4e493acd. After: 64c582f08.

## Where the title and description sit

Read from the drawn text of the custom size example, on each edge. "Desktop" is the mouse at 800px high and "phone" is touch at 844px, each resized to all four widths.

| What | Window and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| bottom, ltr, 390px | all read | centered | centered | centered | unchanged, same as shadcn |
| bottom, ltr, 767px | all read | centered | centered | centered | unchanged, same as shadcn |
| bottom, ltr, 768px | all read | centered | left, 0px in | centered | changed, same as shadcn |
| bottom, ltr, 1280px | all read | centered | left, 0px in | centered | changed, same as shadcn |
| bottom, rtl, 390px | all read | centered | centered | centered | unchanged, same as shadcn |
| bottom, rtl, 767px | all read | centered | centered | centered | unchanged, same as shadcn |
| bottom, rtl, 768px | all read | centered | right, 0px in | centered | changed, same as shadcn |
| bottom, rtl, 1280px | all read | centered | right, 0px in | centered | changed, same as shadcn |
| left, ltr, 390px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| left, ltr, 767px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| left, ltr, 768px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| left, ltr, 1280px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| left, rtl, 390px | all read | right, 0px in | right, 0px in | right, 0px in | unchanged, same as shadcn |
| left, rtl, 767px | all read | right, 0px in | right, 0px in | right, 0px in | unchanged, same as shadcn |
| left, rtl, 768px | all read | left, 0px in | right, 0px in | right, 0px in | unchanged, differs from shadcn |
| left, rtl, 1280px | all read | left, 0px in | right, 0px in | right, 0px in | unchanged, differs from shadcn |
| right, ltr, 390px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| right, ltr, 767px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| right, ltr, 768px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| right, ltr, 1280px | all read | left, 0px in | left, 0px in | left, 0px in | unchanged, same as shadcn |
| right, rtl, 390px | all read | right, 0px in | right, 0px in | right, 0px in | unchanged, same as shadcn |
| right, rtl, 767px | all read | right, 0px in | right, 0px in | right, 0px in | unchanged, same as shadcn |
| right, rtl, 768px | all read | left, 0px in | right, 0px in | right, 0px in | unchanged, differs from shadcn |
| right, rtl, 1280px | all read | left, 0px in | right, 0px in | right, 0px in | unchanged, differs from shadcn |
| top, ltr, 390px | all read | centered | centered | centered | unchanged, same as shadcn |
| top, ltr, 767px | all read | centered | centered | centered | unchanged, same as shadcn |
| top, ltr, 768px | all read | centered | left, 0px in | centered | changed, same as shadcn |
| top, ltr, 1280px | all read | centered | left, 0px in | centered | changed, same as shadcn |
| top, rtl, 390px | all read | centered | centered | centered | unchanged, same as shadcn |
| top, rtl, 767px | all read | centered | centered | centered | unchanged, same as shadcn |
| top, rtl, 768px | all read | centered | right, 0px in | centered | changed, same as shadcn |
| top, rtl, 1280px | all read | centered | right, 0px in | centered | changed, same as shadcn |

## The header's box

At 1280 and 390px.

| What | Window and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| bottom, gap | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| bottom, padding | all read | 16px 16px 0px | 16px 16px 0px | 16px 16px 0px | unchanged, same as shadcn |
| left, gap | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| left, padding | all read | 16px 16px 0px | 16px 16px 0px | 16px 16px 0px | unchanged, same as shadcn |
| right, gap | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| right, padding | all read | 16px 16px 0px | 16px 16px 0px | 16px 16px 0px | unchanged, same as shadcn |
| top, gap | all read | 2px | 2px | 2px | unchanged, same as shadcn |
| top, padding | all read | 16px 16px 0px | 16px 16px 0px | 16px 16px 0px | unchanged, same as shadcn |

## Focus and swipes

The bottom drawer with a swipe handle.

| What | Window and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| A slow 60px drag, let go | desktop light, desktop dark | open, header centered | open, header left, 0px in | open, header centered | changed, same as shadcn |
| A slow 60px drag, let go | phone light, phone dark | open, header centered | open, header centered | open, header centered | unchanged, same as shadcn |
| A slow drag past half | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| Escape | all read | closed, focus on its trigger | closed, focus on its trigger | closed, focus on its trigger | unchanged, same as shadcn |
| First focus | all read | the drawer | the drawer | the drawer | unchanged, same as shadcn |
| While a 60px drag moves it, header | desktop light, desktop dark | centered | left, 0px in | centered | changed, same as shadcn |
| While a 60px drag moves it, header | phone light, phone dark | centered | centered | centered | unchanged, same as shadcn |

## System settings and an app’s own style

The bottom drawer of the custom size example.

| What | Window and theme | shadcn Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| An app's text-align: end in @layer app, bottom | all read | — | right, 0px in | right, 0px in | unchanged |
| Forced colors, bottom | desktop light, desktop dark | centered | left, 0px in | centered | changed, same as shadcn |
| Forced colors, bottom | phone light, phone dark | centered | centered | centered | unchanged, same as shadcn |
| Reduced motion, bottom | desktop light, desktop dark | centered | left, 0px in | centered | changed, same as shadcn |
| Reduced motion, bottom | phone light, phone dark | centered | centered | centered | unchanged, same as shadcn |
