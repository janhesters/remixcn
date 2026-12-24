# Sidebar 11's current file, beside shadcn's Nova, before and after #1588

Captured 2026-12-24T16:54:02.967Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/sidebar-11?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 991027fe7. After: 46adb52b0.

## How the rows look

`button.tsx` is the current file, `card.tsx` the file below it and `ui` their folder. Desktop is 1280×800, mobile 390×844 with the drawer open. Boxes are in the window. A fill names its style, then the bytes Chromium paints. "Mark" is an outline or a ring.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| button.tsx, --sidebar-accent set to rgb(190, 227, 248): fill | rgb(190, 227, 248), rgb(190, 227, 248) | none | rgb(190, 227, 248), rgb(190, 227, 248) |
| button.tsx, desktop dark, at rest: box | 141×32px at 60, 284; padding 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px |
| button.tsx, desktop dark, at rest: cursor | default | default | default |
| button.tsx, desktop dark, at rest: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, desktop dark, at rest: mark | none | none | none |
| button.tsx, desktop dark, at rest: state | not said | true | true |
| button.tsx, desktop dark, at rest: text | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) |
| button.tsx, desktop dark, hovered: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, desktop dark, keyboard focus: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, desktop dark, keyboard focus: mark | 2px shadow | 2px outline rgb(115, 115, 115), 2px away | 2px outline rgb(115, 115, 115), 2px away |
| button.tsx, desktop dark, pressed: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, desktop light, at rest: box | 141×32px at 60, 284; padding 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px |
| button.tsx, desktop light, at rest: cursor | default | default | default |
| button.tsx, desktop light, at rest: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, desktop light, at rest: mark | none | none | none |
| button.tsx, desktop light, at rest: state | not said | true | true |
| button.tsx, desktop light, at rest: text | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) |
| button.tsx, desktop light, hovered: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, desktop light, keyboard focus: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, desktop light, keyboard focus: mark | 2px shadow | 2px outline rgb(161, 161, 161), 2px away | 2px outline rgb(161, 161, 161), 2px away |
| button.tsx, desktop light, pressed: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, forced colors, dark, keyboard focus: mark | 2px outline rgb(0, 230, 255 / 80%), 2px away | 2px outline rgb(0, 230, 255 / 80%), 2px away | 2px outline rgb(0, 230, 255 / 80%), 2px away |
| button.tsx, forced colors, dark: fill | rgb(0, 0, 0), rgb(0, 0, 0) | none | rgb(0, 0, 0), rgb(0, 0, 0) |
| button.tsx, forced colors, dark: mark | 2px outline rgb(255, 255, 255), 2px away | 1px outline rgb(255, 255, 255), -1px away | 1px outline rgb(255, 255, 255), -1px away |
| button.tsx, forced colors, light, keyboard focus: mark | 2px outline rgb(5, 0, 72 / 80%), 2px away | 2px outline rgb(5, 0, 72 / 80%), 2px away | 2px outline rgb(5, 0, 72 / 80%), 2px away |
| button.tsx, forced colors, light: fill | rgb(255, 255, 255), rgb(255, 255, 255) | none | rgb(255, 255, 255), rgb(255, 255, 255) |
| button.tsx, forced colors, light: mark | 2px outline rgb(0, 0, 0), 2px away | 1px outline rgb(0, 0, 0), -1px away | 1px outline rgb(0, 0, 0), -1px away |
| button.tsx, mobile dark, at rest: box | 173×32px at 60, 284; padding 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px |
| button.tsx, mobile dark, at rest: cursor | default | default | default |
| button.tsx, mobile dark, at rest: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, mobile dark, at rest: mark | none | none | none |
| button.tsx, mobile dark, at rest: state | not said | true | true |
| button.tsx, mobile dark, at rest: text | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) |
| button.tsx, mobile dark, keyboard focus: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, mobile dark, keyboard focus: mark | 2px shadow | 2px outline rgb(115, 115, 115), 2px away | 2px outline rgb(115, 115, 115), 2px away |
| button.tsx, mobile light, at rest: box | 173×32px at 60, 284; padding 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 284; padding 6px 8px; gap 8px; border 0px; radius 8px |
| button.tsx, mobile light, at rest: cursor | default | default | default |
| button.tsx, mobile light, at rest: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, mobile light, at rest: mark | none | none | none |
| button.tsx, mobile light, at rest: state | not said | true | true |
| button.tsx, mobile light, at rest: text | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) |
| button.tsx, mobile light, keyboard focus: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, mobile light, keyboard focus: mark | 2px shadow | 2px outline rgb(161, 161, 161), 2px away | 2px outline rgb(161, 161, 161), 2px away |
| button.tsx, more contrast, dark: fill | oklch(0.269 0 0), rgb(38, 38, 38) | none | oklch(0.269 0 0), rgb(38, 38, 38) |
| button.tsx, more contrast, dark: text | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) | 14px/20px 500 rgb(250, 250, 250) |
| button.tsx, more contrast, light: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, more contrast, light: text | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) |
| button.tsx, motion on: fill | oklch(0.97 0 0), rgb(245, 245, 245) | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, motion on: motion | 0.15s | 0.15s | 0.15s |
| button.tsx, no script: fill | no page | none | oklch(0.97 0 0), rgb(245, 245, 245) |
| button.tsx, no script: state | no page | true | true |
| button.tsx, no script: text | no page | 14px/20px 500 rgb(23, 23, 23) | 14px/20px 500 rgb(23, 23, 23) |
| button.tsx, reduced motion: motion | 0.15s | 0s | 0s |
| card.tsx, desktop dark, at rest: box | 141×32px at 60, 320; padding 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px |
| card.tsx, desktop dark, at rest: fill | none | none | none |
| card.tsx, desktop dark, at rest: state | not said | not said | not said |
| card.tsx, desktop dark, at rest: text | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) |
| card.tsx, desktop dark, hovered: fill | oklch(0.269 0 0), rgb(38, 38, 38) | oklch(0.269 0 0), rgb(38, 38, 38) | oklch(0.269 0 0), rgb(38, 38, 38) |
| card.tsx, desktop dark, keyboard focus: fill | none | none | none |
| card.tsx, desktop dark, keyboard focus: mark | 2px shadow | 2px outline rgb(115, 115, 115), 2px away | 2px outline rgb(115, 115, 115), 2px away |
| card.tsx, desktop dark, pressed: fill | oklch(0.269 0 0), rgb(38, 38, 38) | oklch(0.269 0 0), rgb(38, 38, 38) | oklch(0.269 0 0), rgb(38, 38, 38) |
| card.tsx, desktop light, at rest: box | 141×32px at 60, 320; padding 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px | 141×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px |
| card.tsx, desktop light, at rest: fill | none | none | none |
| card.tsx, desktop light, at rest: state | not said | not said | not said |
| card.tsx, desktop light, at rest: text | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) |
| card.tsx, desktop light, hovered: fill | oklch(0.97 0 0), rgb(245, 245, 245) | oklch(0.97 0 0), rgb(245, 245, 245) | oklch(0.97 0 0), rgb(245, 245, 245) |
| card.tsx, desktop light, keyboard focus: fill | none | none | none |
| card.tsx, desktop light, keyboard focus: mark | 2px shadow | 2px outline rgb(161, 161, 161), 2px away | 2px outline rgb(161, 161, 161), 2px away |
| card.tsx, desktop light, pressed: fill | oklch(0.97 0 0), rgb(245, 245, 245) | oklch(0.97 0 0), rgb(245, 245, 245) | oklch(0.97 0 0), rgb(245, 245, 245) |
| card.tsx, forced colors, dark: fill | none | none | none |
| card.tsx, forced colors, dark: mark | 2px outline rgb(255, 255, 255), 2px away | none | none |
| card.tsx, forced colors, light: fill | none | none | none |
| card.tsx, forced colors, light: mark | 2px outline rgb(0, 0, 0), 2px away | none | none |
| card.tsx, mobile dark, at rest: box | 173×32px at 60, 320; padding 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px |
| card.tsx, mobile dark, at rest: fill | none | none | none |
| card.tsx, mobile dark, at rest: state | not said | not said | not said |
| card.tsx, mobile dark, at rest: text | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) |
| card.tsx, mobile dark, keyboard focus: fill | none | none | none |
| card.tsx, mobile dark, keyboard focus: mark | 2px shadow | 2px outline rgb(115, 115, 115), 2px away | 2px outline rgb(115, 115, 115), 2px away |
| card.tsx, mobile light, at rest: box | 173×32px at 60, 320; padding 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px | 173×32px at 60, 320; padding 6px 8px; gap 8px; border 0px; radius 8px |
| card.tsx, mobile light, at rest: fill | none | none | none |
| card.tsx, mobile light, at rest: state | not said | not said | not said |
| card.tsx, mobile light, at rest: text | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) |
| card.tsx, mobile light, keyboard focus: fill | none | none | none |
| card.tsx, mobile light, keyboard focus: mark | 2px shadow | 2px outline rgb(161, 161, 161), 2px away | 2px outline rgb(161, 161, 161), 2px away |
| ui, desktop dark, at rest: fill | none | none | none |
| ui, desktop dark, at rest: text | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) |
| ui, desktop light, at rest: fill | none | none | none |
| ui, desktop light, at rest: text | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) |
| ui, mobile dark, at rest: fill | none | none | none |
| ui, mobile dark, at rest: text | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) | 14px/20px 400 rgb(250, 250, 250) |
| ui, mobile light, at rest: fill | none | none | none |
| ui, mobile light, at rest: text | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) | 14px/20px 400 rgb(10, 10, 10) |

## What a press does

Each cell says what has focus once the press has settled.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Click on button.tsx | the address stays; button.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) | the address stays; button.tsx has focus; fill none | the address stays; button.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) |
| Click on card.tsx | the address stays; card.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) | the address stays; card.tsx has focus; fill none | the address stays; card.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) |
| Close and open ui | button.tsx is hidden, then has fill oklch(0.97 0 0), rgb(245, 245, 245) | button.tsx is hidden, then has fill none | button.tsx is hidden, then has fill oklch(0.97 0 0), rgb(245, 245, 245) |
| Collapse and expand the sidebar | button.tsx is outside the window, then has fill oklch(0.97 0 0), rgb(245, 245, 245) | button.tsx is outside the window, then has fill none | button.tsx is outside the window, then has fill oklch(0.97 0 0), rgb(245, 245, 245) |
| Enter on button.tsx | the address stays; button.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) | the address stays; button.tsx has focus; fill none | the address stays; button.tsx has focus; fill oklch(0.97 0 0), rgb(245, 245, 245) |
| Tab from ui (desktop dark) | button.tsx, then card.tsx | button.tsx, then card.tsx | button.tsx, then card.tsx |
| Tab from ui (desktop light) | button.tsx, then card.tsx | button.tsx, then card.tsx | button.tsx, then card.tsx |
| Tab from ui (mobile dark) | button.tsx, then card.tsx | button.tsx, then card.tsx | button.tsx, then card.tsx |
| Tab from ui (mobile light) | button.tsx, then card.tsx | button.tsx, then card.tsx | button.tsx, then card.tsx |
| Tap on button.tsx in the drawer | the drawer stays open; button.tsx has focus | the drawer stays open; button.tsx has focus | the drawer stays open; button.tsx has focus |
| Tap on card.tsx in the drawer | the drawer stays open; card.tsx has focus | the drawer stays open; card.tsx has focus | the drawer stays open; card.tsx has focus |

## What else changed between the builds

The box, colors, border, radius, padding, margin, gap, font and outline of all 652 elements that show, over both windows and themes. These differ:

- desktop dark: button "button.tsx", background-color from rgba(0, 0, 0, 0) to oklch(0.269 0 0)
- desktop light: button "button.tsx", background-color from rgba(0, 0, 0, 0) to oklch(0.97 0 0)
- mobile dark: button "button.tsx", background-color from rgba(0, 0, 0, 0) to oklch(0.269 0 0)
- mobile light: button "button.tsx", background-color from rgba(0, 0, 0, 0) to oklch(0.97 0 0)
