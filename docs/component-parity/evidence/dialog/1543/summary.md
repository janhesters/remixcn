# Dialog beside shadcn's Nova, before and after #1543

Captured 2026-12-23T10:32:18.758Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/dialog, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 36cbe1784. After: 048b97710.

Places are from the corner of the panel. Every value of Dialog's examples not listed under the first two headings is the same at shadcn and after; `dialog.json` holds them all.

## Changed, and the same as Nova now

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| custom close, close: place | desktop light, desktop dark | 412px, 8px | 411px, 9px | 412px, 8px |
| custom close, close: place | phone light, phone dark | 322px, 8px | 321px, 9px | 322px, 8px |
| custom close, description: place | all | 16px, 40px | 17px, 41px | 16px, 40px |
| custom close, description: size | desktop light, desktop dark | 416px × 20px | 390px × 20px | 416px × 20px |
| custom close, description: size | phone light, phone dark | 326px × 20px | 300px × 40px | 326px × 20px |
| custom close, first input: place | desktop light, desktop dark | 16px, 76px | 17px, 77px | 16px, 76px |
| custom close, first input: place | phone light, phone dark | 16px, 76px | 17px, 97px | 16px, 76px |
| custom close, first input: size | desktop light, desktop dark | 416px × 32px | 414px × 32px | 416px × 32px |
| custom close, first input: size | phone light, phone dark | 326px × 32px | 324px × 32px | 326px × 32px |
| custom close, footer: place | desktop light, desktop dark | 0px, 124px | 1px, 125px | 0px, 124px |
| custom close, footer: place | phone light, phone dark | 0px, 124px | 1px, 145px | 0px, 124px |
| custom close, footer: size | desktop light, desktop dark | 448px × 65px | 446px × 65px | 448px × 65px |
| custom close, footer: size | phone light, phone dark | 358px × 65px | 356px × 65px | 358px × 65px |
| custom close, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| custom close, header: size | desktop light, desktop dark | 416px × 44px | 414px × 44px | 416px × 44px |
| custom close, header: size | phone light, phone dark | 326px × 44px | 324px × 64px | 326px × 44px |
| custom close, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| custom close, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| custom close, panel: place in the window | desktop light, desktop dark | 416px, 305.5px | 416px, 304.5px | 416px, 305.5px |
| custom close, panel: place in the window | phone light, phone dark | 16px, 327.5px | 16px, 316.5px | 16px, 327.5px |
| custom close, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| custom close, panel: size | desktop light, desktop dark | 448px × 189px | 448px × 191px | 448px × 189px |
| custom close, panel: size | phone light, phone dark | 358px × 189px | 358px × 211px | 358px × 189px |
| custom close, title: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| form, close: place | desktop light, desktop dark | 348px, 8px | 347px, 9px | 348px, 8px |
| form, close: place | phone light, phone dark | 322px, 8px | 321px, 9px | 322px, 8px |
| form, description: place | all | 16px, 40px | 17px, 41px | 16px, 40px |
| form, description: size | desktop light, desktop dark | 352px × 40px | 326px × 40px | 352px × 40px |
| form, description: size | phone light, phone dark | 326px × 40px | 300px × 40px | 326px × 40px |
| form, field group: place | all | 16px, 96px | 17px, 97px | 16px, 96px |
| form, first field: place | all | 16px, 96px | 17px, 97px | 16px, 96px |
| form, first input: size | desktop light, desktop dark | 352px × 32px | 350px × 32px | 352px × 32px |
| form, first input: size | phone light, phone dark | 326px × 32px | 324px × 32px | 326px × 32px |
| form, footer: size | desktop light, desktop dark | 384px × 65px | 382px × 65px | 384px × 65px |
| form, footer: size | phone light, phone dark | 358px × 105px | 356px × 105px | 358px × 105px |
| form, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| form, header: size | desktop light, desktop dark | 352px × 64px | 350px × 64px | 352px × 64px |
| form, header: size | phone light, phone dark | 326px × 64px | 324px × 64px | 326px × 64px |
| form, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| form, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| form, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| form, title: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| no close button, description: place | all | 16px, 40px | 17px, 41px | 16px, 40px |
| no close button, description: size | desktop light, desktop dark | 352px × 40px | 350px × 40px | 352px × 40px |
| no close button, description: size | phone light, phone dark | 326px × 40px | 324px × 40px | 326px × 40px |
| no close button, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| no close button, header: size | desktop light, desktop dark | 352px × 64px | 350px × 64px | 352px × 64px |
| no close button, header: size | phone light, phone dark | 326px × 64px | 324px × 64px | 326px × 64px |
| no close button, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| no close button, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| no close button, panel: place in the window | desktop light, desktop dark | 448px, 352px | 448px, 351px | 448px, 352px |
| no close button, panel: place in the window | phone light, phone dark | 16px, 374px | 16px, 373px | 16px, 374px |
| no close button, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| no close button, panel: size | desktop light, desktop dark | 384px × 96px | 384px × 98px | 384px × 96px |
| no close button, panel: size | phone light, phone dark | 358px × 96px | 358px × 98px | 358px × 96px |
| no close button, title: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| no close button, title: size | desktop light, desktop dark | 352px × 16px | 350px × 16px | 352px × 16px |
| no close button, title: size | phone light, phone dark | 326px × 16px | 324px × 16px | 326px × 16px |
| right to left, close: place | all | 8px, 8px | 9px, 9px | 8px, 8px |
| right to left, description: place | all | 16px, 40px | 41px, 41px | 16px, 40px |
| right to left, description: size | desktop light, desktop dark | 352px × 40px | 326px × 40px | 352px × 40px |
| right to left, description: size | phone light, phone dark | 326px × 40px | 300px × 40px | 326px × 40px |
| right to left, field group: place | all | 16px, 96px | 17px, 97px | 16px, 96px |
| right to left, first field: place | all | 16px, 96px | 17px, 97px | 16px, 96px |
| right to left, first input: size | desktop light, desktop dark | 352px × 32px | 350px × 32px | 352px × 32px |
| right to left, first input: size | phone light, phone dark | 326px × 32px | 324px × 32px | 326px × 32px |
| right to left, footer: size | desktop light, desktop dark | 384px × 65px | 382px × 65px | 384px × 65px |
| right to left, footer: size | phone light, phone dark | 358px × 105px | 356px × 105px | 358px × 105px |
| right to left, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| right to left, header: size | desktop light, desktop dark | 352px × 64px | 350px × 64px | 352px × 64px |
| right to left, header: size | phone light, phone dark | 326px × 64px | 324px × 64px | 326px × 64px |
| right to left, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| right to left, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| right to left, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| scrollable content, close: place | desktop light, desktop dark | 348px, 8px | 347px, 9px | 348px, 8px |
| scrollable content, close: place | phone light, phone dark | 322px, 8px | 321px, 9px | 322px, 8px |
| scrollable content, description: place | all | 16px, 40px | 17px, 41px | 16px, 40px |
| scrollable content, description: size | desktop light, desktop dark | 352px × 20px | 326px × 20px | 352px × 20px |
| scrollable content, description: size | phone light, phone dark | 326px × 20px | 300px × 20px | 326px × 20px |
| scrollable content, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| scrollable content, header: size | desktop light, desktop dark | 352px × 44px | 350px × 44px | 352px × 44px |
| scrollable content, header: size | phone light, phone dark | 326px × 44px | 324px × 44px | 326px × 44px |
| scrollable content, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| scrollable content, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| scrollable content, panel: place in the window | desktop light, desktop dark | 448px, 154px | 448px, 153px | 448px, 154px |
| scrollable content, panel: place in the window | phone light, phone dark | 16px, 165px | 16px, 164px | 16px, 165px |
| scrollable content, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| scrollable content, panel: size | desktop light, desktop dark | 384px × 492px | 384px × 494px | 384px × 492px |
| scrollable content, panel: size | phone light, phone dark | 358px × 514px | 358px × 516px | 358px × 514px |
| scrollable content, title: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| sticky footer, close: place | desktop light, desktop dark | 348px, 8px | 347px, 9px | 348px, 8px |
| sticky footer, close: place | phone light, phone dark | 322px, 8px | 321px, 9px | 322px, 8px |
| sticky footer, description: place | all | 16px, 40px | 17px, 41px | 16px, 40px |
| sticky footer, description: size | desktop light, desktop dark | 352px × 40px | 326px × 40px | 352px × 40px |
| sticky footer, description: size | phone light, phone dark | 326px × 40px | 300px × 40px | 326px × 40px |
| sticky footer, footer: place | desktop light, desktop dark | 0px, 512px | 1px, 513px | 0px, 512px |
| sticky footer, footer: place | phone light, phone dark | 0px, 534px | 1px, 535px | 0px, 534px |
| sticky footer, footer: size | desktop light, desktop dark | 384px × 65px | 382px × 65px | 384px × 65px |
| sticky footer, footer: size | phone light, phone dark | 358px × 65px | 356px × 65px | 358px × 65px |
| sticky footer, header: place | all | 16px, 16px | 17px, 17px | 16px, 16px |
| sticky footer, header: size | desktop light, desktop dark | 352px × 64px | 350px × 64px | 352px × 64px |
| sticky footer, header: size | phone light, phone dark | 326px × 64px | 324px × 64px | 326px × 64px |
| sticky footer, panel: border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| sticky footer, panel: border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| sticky footer, panel: place in the window | desktop light, desktop dark | 448px, 111.5px | 448px, 110.5px | 448px, 111.5px |
| sticky footer, panel: place in the window | phone light, phone dark | 16px, 122.5px | 16px, 121.5px | 16px, 122.5px |
| sticky footer, panel: ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| sticky footer, panel: size | desktop light, desktop dark | 384px × 577px | 384px × 579px | 384px × 577px |
| sticky footer, panel: size | phone light, phone dark | 358px × 599px | 358px × 601px | 358px × 599px |
| sticky footer, title: place | all | 16px, 16px | 17px, 17px | 16px, 16px |

## Still different from Nova

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| custom close, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| custom close, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| custom close, title: size | desktop light, desktop dark | 416px × 16px | 390px × 16px | 392px × 16px |
| custom close, title: size | phone light, phone dark | 326px × 16px | 300px × 16px | 302px × 16px |
| form, field group: size | desktop light, desktop dark | 352px × 128px | 350px × 144px | 352px × 144px |
| form, field group: size | phone light, phone dark | 326px × 128px | 324px × 144px | 326px × 144px |
| form, first field: size | desktop light, desktop dark | 352px × 54px | 350px × 58px | 352px × 58px |
| form, first field: size | phone light, phone dark | 326px × 54px | 324px × 58px | 326px × 58px |
| form, first input: place | all | 16px, 118px | 17px, 123px | 16px, 122px |
| form, footer: place | all | 0px, 240px | 1px, 257px | 0px, 256px |
| form, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| form, panel: place in the window | desktop light, desktop dark | 448px, 247.5px | 448px, 238.5px | 448px, 239.5px |
| form, panel: place in the window | phone light, phone dark | 16px, 249.5px | 16px, 240.5px | 16px, 241.5px |
| form, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| form, panel: size | desktop light, desktop dark | 384px × 305px | 384px × 323px | 384px × 321px |
| form, panel: size | phone light, phone dark | 358px × 345px | 358px × 363px | 358px × 361px |
| form, title: size | desktop light, desktop dark | 352px × 16px | 326px × 16px | 328px × 16px |
| form, title: size | phone light, phone dark | 326px × 16px | 300px × 16px | 302px × 16px |
| no close button, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| no close button, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| right to left, field group: size | desktop light, desktop dark | 352px × 128px | 350px × 144px | 352px × 144px |
| right to left, field group: size | phone light, phone dark | 326px × 128px | 324px × 144px | 326px × 144px |
| right to left, first field: size | desktop light, desktop dark | 352px × 54px | 350px × 58px | 352px × 58px |
| right to left, first field: size | phone light, phone dark | 326px × 54px | 324px × 58px | 326px × 58px |
| right to left, first input: place | all | 16px, 118px | 17px, 123px | 16px, 122px |
| right to left, footer: place | all | 0px, 240px | 1px, 257px | 0px, 256px |
| right to left, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| right to left, panel: place in the window | desktop light, desktop dark | 448px, 247.5px | 448px, 238.5px | 448px, 239.5px |
| right to left, panel: place in the window | phone light, phone dark | 16px, 249.5px | 16px, 240.5px | 16px, 241.5px |
| right to left, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| right to left, panel: size | desktop light, desktop dark | 384px × 305px | 384px × 323px | 384px × 321px |
| right to left, panel: size | phone light, phone dark | 358px × 345px | 358px × 363px | 358px × 361px |
| right to left, title: place | all | 16px, 16px | 41px, 17px | 40px, 16px |
| right to left, title: size | desktop light, desktop dark | 352px × 16px | 326px × 16px | 328px × 16px |
| right to left, title: size | phone light, phone dark | 326px × 16px | 300px × 16px | 302px × 16px |
| scrollable content, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| scrollable content, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| scrollable content, title: size | desktop light, desktop dark | 352px × 16px | 326px × 16px | 328px × 16px |
| scrollable content, title: size | phone light, phone dark | 326px × 16px | 300px × 16px | 302px × 16px |
| sticky footer, panel: color | desktop light, phone light | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| sticky footer, panel: ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| sticky footer, title: size | desktop light, desktop dark | 352px × 16px | 326px × 16px | 328px × 16px |
| sticky footer, title: size | phone light, phone dark | 326px × 16px | 300px × 16px | 302px × 16px |

## What makes up the form's height

`edge` is the panel's border, `inputs` both inputs, and `gaps` the space Field leaves between its parts.

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| edge | all | 0px | 2px | 0px |
| gaps | all | 36px | 52px | 52px |
| inputs | all | 64px | 64px | 64px |
| panel | desktop light, desktop dark | 305px | 323px | 321px |
| panel | phone light, phone dark | 345px | 363px | 361px |

## The pixels at the panel's left edge

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| 1px outside the panel | desktop dark, phone dark | rgb(32, 32, 32) | rgb(8, 8, 8) | rgb(32, 32, 32) |
| 1px outside the panel | desktop light, phone light | rgb(205, 205, 205) | rgb(229, 229, 229) | rgb(206, 206, 206) |
| first pixel of the panel | desktop dark, phone dark | rgb(23, 23, 23) | rgb(45, 45, 45) | rgb(23, 23, 23) |
| first pixel of the panel | desktop light, phone light | rgb(255, 255, 255) | rgb(230, 230, 230) | rgb(255, 255, 255) |
| second pixel of the panel | desktop dark, phone dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| second pixel of the panel | desktop light, phone light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| the page, 2px outside | desktop dark, phone dark | rgb(8, 8, 8) | rgb(8, 8, 8) | rgb(8, 8, 8) |
| the page, 2px outside | desktop light, phone light | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |

## Closing, focus and short windows

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| a click on Cancel | desktop light, desktop dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| a click on Close | desktop light, desktop dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| a long title | desktop light, desktop dark | runs under the close button | wraps before the close button | wraps before the close button |
| a long title | phone light, phone dark | wraps before the close button | wraps before the close button | wraps before the close button |
| a press on the panel's first pixel | all | leaves it open | leaves it open | leaves it open |
| a press outside | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| a tap on Cancel | phone light, phone dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| a tap on Close | phone light, phone dark | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| Escape | all | closes it, focus on the trigger | closes it, focus on the trigger | closes it, focus on the trigger |
| first focus | desktop light, desktop dark | the first field | the first field | the first field |
| first focus | phone light, phone dark | the panel | the panel | the panel |
| on a window 260px tall | all | cut off by the window, doesn't scroll, not sideways | inside the window, scrolls, not sideways | inside the window, scrolls, not sideways |
| Save changes belongs to a form | all | false | true | true |
| Tab twice from Save changes | all | the close button, then the first field | the close button, then the first field | the close button, then the first field |

## In forced colors

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| a field focused, border | desktop dark, phone dark | none | top 1px rgb(255, 255, 255), right 1px rgb(255, 255, 255), bottom 1px rgb(255, 255, 255), left 1px rgb(255, 255, 255) | none |
| a field focused, border | desktop light, phone light | none | top 1px rgb(0, 0, 0), right 1px rgb(0, 0, 0), bottom 1px rgb(0, 0, 0), left 1px rgb(0, 0, 0) | none |
| a field focused, outline | desktop dark, phone dark | none | none | 1px rgb(255, 255, 255) |
| a field focused, outline | desktop light, phone light | none | none | 1px rgb(0, 0, 0) |
| a field focused, ring | all | none | none | none |
| a field focused, size | desktop light, desktop dark | 384px × 305px | 384px × 323px | 384px × 321px |
| a field focused, size | phone light, phone dark | 358px × 345px | 358px × 363px | 358px × 361px |
| the panel focused, border | desktop dark, phone dark | none | top 1px rgb(255, 255, 255), right 1px rgb(255, 255, 255), bottom 1px rgb(255, 255, 255), left 1px rgb(255, 255, 255) | none |
| the panel focused, border | desktop light, phone light | none | top 1px rgb(0, 0, 0), right 1px rgb(0, 0, 0), bottom 1px rgb(0, 0, 0), left 1px rgb(0, 0, 0) | none |
| the panel focused, outline | desktop dark, phone dark | none | none | 1px rgb(255, 255, 255) |
| the panel focused, outline | desktop light, phone light | none | none | 1px rgb(0, 0, 0) |
| the panel focused, ring | all | none | none | none |
| the panel focused, size | desktop light, desktop dark | 384px × 305px | 384px × 323px | 384px × 321px |
| the panel focused, size | phone light, phone dark | 358px × 345px | 358px × 363px | 358px × 361px |

## Dialogs beside Dialog

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Alert Dialog, demo, border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% |
| Alert Dialog, demo, border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% |
| Alert Dialog, demo, outline | all | none | none | none |
| Alert Dialog, demo, ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | none |
| Alert Dialog, demo, ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | none |
| Alert Dialog, demo, size | desktop light, desktop dark | 384px × 167px | 384px × 169px | 384px × 169px |
| Alert Dialog, demo, size | phone light, phone dark | 320px × 227px | 320px × 229px | 320px × 229px |
| Command, Basic, border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| Command, Basic, border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| Command, Basic, outline | all | none | none | none |
| Command, Basic, ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| Command, Basic, ring | desktop light, phone light | rgb(0, 0, 0) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| Command, Basic, size | desktop light, desktop dark | 384px × 176px | 384px × 178px | 384px × 176px |
| Command, Basic, size | phone light, phone dark | 358px × 176px | 358px × 178px | 358px × 176px |
| Sidebar 13, border | desktop dark, phone dark | none | top 1px rgb(245, 245, 245) at 10%, right 1px rgb(245, 245, 245) at 10%, bottom 1px rgb(245, 245, 245) at 10%, left 1px rgb(245, 245, 245) at 10% | none |
| Sidebar 13, border | desktop light, phone light | none | top 1px rgb(10, 10, 10) at 10%, right 1px rgb(10, 10, 10) at 10%, bottom 1px rgb(10, 10, 10) at 10%, left 1px rgb(10, 10, 10) at 10% | none |
| Sidebar 13, outline | all | none | none | none |
| Sidebar 13, ring | desktop dark, phone dark | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| Sidebar 13, ring | desktop light, phone light | rgb(10, 10, 10) at 10% 0px 0px 0px 1px | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| Sidebar 13, size | desktop light, desktop dark | 800px × 500px | 800px × 500px | 800px × 500px |
| Sidebar 13, size | phone light, phone dark | 358px × 844px | 358px × 812px | 358px × 812px |
