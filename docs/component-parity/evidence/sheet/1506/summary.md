# Sheet beside shadcn's Nova, before and after #1506

Captured 2026-12-23T07:09:16.635Z in Chromium 156.0.8078.4, headless, and Firefox 157.0 where a row says so. Reference: https://ui.shadcn.com/docs/components/base/sheet, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 2cc648d39. After: 0e415cecc.

Places are from the corner of the panel. Every value not listed under the first two headings is the same on all three; `sheet.json` holds them all.

## Changed, and the same as Nova now

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| bottom edge, backdrop: motion | all | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| bottom edge, close: insets | all | 13px from the top, 12px from the side | 17px from the top, 16px from the side | 13px from the top, 12px from the side |
| bottom edge, close: place | desktop light, desktop dark | 1240px, 13px | 1236px, 17px | 1240px, 13px |
| bottom edge, close: place | mobile light, mobile dark | 350px, 13px | 346px, 17px | 350px, 13px |
| bottom edge, description: size | desktop light, desktop dark | 1248px × 20px | 1216px × 20px | 1248px × 20px |
| bottom edge, description: size | mobile light, mobile dark | 358px × 40px | 326px × 40px | 358px × 40px |
| bottom edge, header: gap | all | 2px | 6px | 2px |
| bottom edge, header: padding | all | 16px | 16px 48px 16px 16px | 16px |
| bottom edge, header: place | all | 0px, 1px | 0px, -3px | 0px, 1px |
| bottom edge, header: size | desktop light, desktop dark | 1280px × 78px | 1280px × 82px | 1280px × 78px |
| bottom edge, header: size | mobile light, mobile dark | 390px × 98px | 390px × 102px | 390px × 98px |
| bottom edge, title: place | all | 16px, 17px | 16px, 13px | 16px, 17px |
| form, backdrop: motion | all | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| form, close: insets | all | 12px from the top, 12px from the side | 16px from the top, 16px from the side | 12px from the top, 12px from the side |
| form, close: place | desktop light, desktop dark | 344px, 12px | 340px, 16px | 344px, 12px |
| form, close: place | mobile light, mobile dark | 252.5px, 12px | 248.5px, 16px | 252.5px, 12px |
| form, description: size | desktop light, desktop dark | 351px × 40px | 319px × 40px | 351px × 40px |
| form, description: size | mobile light, mobile dark | 259.5px × 40px | 227.5px × 40px | 259.5px × 40px |
| form, header: gap | all | 2px | 6px | 2px |
| form, header: padding | all | 16px | 16px 48px 16px 16px | 16px |
| form, header: place | all | 1px, 0px | 1px, -4px | 1px, 0px |
| form, header: size | desktop light, desktop dark | 383px × 98px | 383px × 102px | 383px × 98px |
| form, header: size | mobile light, mobile dark | 291.5px × 98px | 291.5px × 102px | 291.5px × 98px |
| form, title: place | all | 17px, 16px | 17px, 12px | 17px, 16px |
| right edge, backdrop: motion | all | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| right edge, close: insets | all | 12px from the top, 12px from the side | 16px from the top, 16px from the side | 12px from the top, 12px from the side |
| right edge, close: place | desktop light, desktop dark | 344px, 12px | 340px, 16px | 344px, 12px |
| right edge, close: place | mobile light, mobile dark | 252.5px, 12px | 248.5px, 16px | 252.5px, 12px |
| right edge, description: size | desktop light, desktop dark | 351px × 40px | 319px × 40px | 351px × 40px |
| right edge, description: size | mobile light, mobile dark | 259.5px × 40px | 227.5px × 40px | 259.5px × 40px |
| right edge, header: gap | all | 2px | 6px | 2px |
| right edge, header: padding | all | 16px | 16px 48px 16px 16px | 16px |
| right edge, header: place | all | 1px, 0px | 1px, -4px | 1px, 0px |
| right edge, header: size | desktop light, desktop dark | 383px × 98px | 383px × 102px | 383px × 98px |
| right edge, header: size | mobile light, mobile dark | 291.5px × 98px | 291.5px × 102px | 291.5px × 98px |
| right edge, title: place | all | 17px, 16px | 17px, 12px | 17px, 16px |
| right to left, backdrop: motion | all | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| right to left, description: size | mobile light, mobile dark | 259.5px × 40px | 227.5px × 40px | 259.5px × 40px |
| right to left, header: gap | all | 2px | 6px | 2px |
| right to left, header: padding | all | 16px | 16px 16px 16px 48px | 16px |
| right to left, header: size | mobile light, mobile dark | 291.5px × 98px | 291.5px × 102px | 291.5px × 98px |

## Still different from Nova

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| bottom edge, close: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| bottom edge, close: fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | rgb(23, 23, 23) |
| bottom edge, close: fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| bottom edge, close: padding | all | 0px | 4px 0px | 4px 0px |
| bottom edge, footer: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| bottom edge, header: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| bottom edge, panel: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| bottom edge, title: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| bottom edge, title: size | desktop light, desktop dark | 1248px × 24px | 1216px × 24px | 1216px × 24px |
| bottom edge, title: size | mobile light, mobile dark | 358px × 24px | 326px × 24px | 326px × 24px |
| form, close hovered: fill | desktop dark | rgb(38, 38, 38) at 50% | rgb(30, 30, 30) | rgb(30, 30, 30) |
| form, close: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, close: fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | rgb(23, 23, 23) |
| form, close: fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| form, close: padding | all | 0px | 4px 0px | 4px 0px |
| form, footer: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, header: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, panel: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, title: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, title: size | desktop light, desktop dark | 351px × 24px | 319px × 24px | 319px × 24px |
| form, title: size | mobile light, mobile dark | 259.5px × 24px | 227.5px × 24px | 227.5px × 24px |
| right edge, close: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right edge, close: fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | rgb(23, 23, 23) |
| right edge, close: fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| right edge, close: padding | all | 0px | 4px 0px | 4px 0px |
| right edge, footer: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right edge, header: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right edge, panel: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right edge, title: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right edge, title: size | desktop light, desktop dark | 351px × 24px | 319px × 24px | 319px × 24px |
| right edge, title: size | mobile light, mobile dark | 259.5px × 24px | 227.5px × 24px | 227.5px × 24px |
| right to left, close: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, close: fill | desktop dark, mobile dark | transparent | rgb(23, 23, 23) | rgb(23, 23, 23) |
| right to left, close: fill | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| right to left, close: insets | all | 12px from the top, 13px from the side | 16px from the top, 16px from the side | 12px from the top, 12px from the side |
| right to left, close: padding | all | 0px | 4px 0px | 4px 0px |
| right to left, close: place | all | 13px, 12px | 16px, 16px | 12px, 12px |
| right to left, description: place | all | 17px, 42px | 48px, 42px | 16px, 42px |
| right to left, description: size | desktop light, desktop dark | 351px × 40px | 319px × 40px | 351px × 20px |
| right to left, footer: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, footer: place | desktop light, desktop dark | 1px, 696px | 0px, 696px | 0px, 696px |
| right to left, footer: place | mobile light, mobile dark | 1px, 740px | 0px, 740px | 0px, 740px |
| right to left, header: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, header: place | all | 1px, 0px | 0px, -4px | 0px, 0px |
| right to left, header: size | desktop light, desktop dark | 383px × 98px | 383px × 102px | 383px × 78px |
| right to left, panel: border | desktop dark, mobile dark | left 1px rgb(245, 255, 255) at 10% | right 1px rgb(245, 255, 255) at 10% | right 1px rgb(245, 255, 255) at 10% |
| right to left, panel: border | desktop light, mobile light | left 1px rgb(229, 229, 229) | right 1px rgb(229, 229, 229) | right 1px rgb(229, 229, 229) |
| right to left, panel: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, title: color | desktop light, mobile light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, title: place | all | 17px, 16px | 48px, 12px | 48px, 16px |
| right to left, title: size | desktop light, desktop dark | 351px × 24px | 319px × 24px | 319px × 24px |
| right to left, title: size | mobile light, mobile dark | 259.5px × 24px | 227.5px × 24px | 227.5px × 24px |

## Presses on the close button

Clicks and taps land on the example's own button, in its middle and one pixel inside each edge, on a sheet opened anew for each.

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| close: press area | all | 793 px² | 793 px² | 793 px² |
| close: presses that close it | desktop light, desktop dark | 5 of 5 clicks, focus back on the trigger after 5 | 5 of 5 clicks, focus back on the trigger after 5 | 5 of 5 clicks, focus back on the trigger after 5 |
| close: presses that close it | mobile light, mobile dark | 5 of 5 taps, focus back on the trigger after 5 | 5 of 5 taps, focus back on the trigger after 5 | 5 of 5 taps, focus back on the trigger after 5 |

## Closing, focus and scrolling

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Firefox, right edge: first focus | desktop light | Save changes | the scroll area | Save changes |
| Firefox, right edge: Page Down on the scroll area | desktop light | scrolls the text | scrolls the text | scrolls the text |
| Firefox, right edge: Shift+Tab after opening | desktop light | the scroll area | the close button, Cancel, Save changes, the scroll area | the scroll area |
| Firefox, right edge: Tab, eight times | desktop light | Cancel, the close button, Save changes, Cancel, the close button, Save changes, Cancel, the close button | Save changes, Cancel, the close button, the scroll area, Save changes, Cancel, the close button, the scroll area | Cancel, the close button, the scroll area, Save changes, Cancel, the close button, the scroll area, Save changes |
| form: a long title | all | runs under the close button | wraps before the close button | wraps before the close button |
| form: a press outside | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| form: Enter | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| form: Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| form: first focus | desktop light, desktop dark | the first field | the first field | the first field |
| form: first focus | mobile light, mobile dark | the panel | the panel | the panel |
| form: Space | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| form: submit button belongs to a form | all | false | true | true |
| right edge: first focus | desktop light, desktop dark | Save changes | the scroll area | Save changes |
| right edge: first focus | mobile light, mobile dark | the panel | the panel | the panel |
| right edge: Page Down on the scroll area | all | scrolls the text | scrolls the text | scrolls the text |
| right edge: Shift+Tab after opening | desktop light, desktop dark | the scroll area | the close button, Cancel, Save changes, the scroll area | the scroll area |
| right edge: Shift+Tab after opening | mobile light, mobile dark | the close button, Cancel, Save changes, the scroll area | the close button, Cancel, Save changes, the scroll area | the close button, Cancel, Save changes, the scroll area |
| right edge: Tab, eight times | desktop light, desktop dark | Cancel, the close button, Save changes, Cancel, the close button, Save changes, Cancel, the close button | Save changes, Cancel, the close button, the scroll area, Save changes, Cancel, the close button, the scroll area | Cancel, the close button, the scroll area, Save changes, Cancel, the close button, the scroll area, Save changes |
| right edge: Tab, eight times | mobile light, mobile dark | the scroll area, Save changes, Cancel, the close button, Save changes, Cancel, the close button, Save changes | the scroll area, Save changes, Cancel, the close button, the scroll area, Save changes, Cancel, the close button | the scroll area, Save changes, Cancel, the close button, the scroll area, Save changes, Cancel, the close button |

## In forced colors

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| close: insets | all | 12px from the top, 12px from the side | 16px from the top, 16px from the side | 12px from the top, 12px from the side |
| panel: border | desktop dark, mobile dark | left 1px rgb(255, 255, 255) | left 1px rgb(255, 255, 255) | left 1px rgb(255, 255, 255) |
| panel: border | desktop light, mobile light | left 1px rgb(0, 0, 0) | left 1px rgb(0, 0, 0) | left 1px rgb(0, 0, 0) |

## Trace's sheet

shadcn's Trace page draws Rhea, whose close button and header have measures of their own.

| What | Size and theme | shadcn docs (Rhea) | Before | After |
| --- | --- | --- | --- | --- |
| backdrop: motion | all | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| close: insets | all | 16px from the top, 16px from the side | 16px from the top, 16px from the side | 12px from the top, 12px from the side |
| header: gap | all | 6px | 6px | 2px |
| header: size | desktop light, desktop dark | 383px × 98px | 383px × 82px | 383px × 78px |
| header: size | mobile light, mobile dark | 291.5px × 118px | 291.5px × 102px | 291.5px × 78px |

## The Sidebar's sheet on a phone

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| backdrop: motion | mobile light, mobile dark | 0.15s cubic-bezier(0.4, 0, 0.2, 1) | 0.1s cubic-bezier(0, 0, 0.2, 1) | 0.15s cubic-bezier(0.4, 0, 0.2, 1) |
| close button | mobile light, mobile dark | none | none | none |
