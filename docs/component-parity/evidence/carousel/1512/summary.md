# Carousel beside shadcn's Nova, before and after #1512

Captured 2026-12-23T08:52:56.976Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/carousel, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: d80445680. After: 6a4717690.

## Changed

A place is the distance in pixels from the top left corner of the carousel, across and down.

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Orientation | desktop light, desktop dark | carousel size | 320×266px | 320×270px | 320×266px |
| Orientation | desktop light, desktop dark | view size | 320×266px | 320×270px | 320×266px |
| Orientation | desktop light, desktop dark | card size | 312×116px | 312×125px | 312×118px |
| Orientation | desktop light, desktop dark | card size with its hairline | 314×118px | 312×125px | 312×118px |
| Orientation | all | from one card to the next | 0, 135 | 0, 137 | 0, 135 |
| Orientation | all | card content padding | 24px | 0px 24px | 24px |
| Orientation | desktop light, desktop dark | Next at | 146, 286 | 146, 290 | 146, 286 |
| Plugins | desktop light, desktop dark | carousel size | 320×352px | 320×392px | 320×352px |
| Plugins | desktop light, desktop dark | Previous at | -48, 162 | -48, 182 | -48, 162 |
| Plugins | desktop light, desktop dark | Next at | 340, 162 | 340, 182 | 340, 162 |
| Plugins | desktop light, desktop dark | stop button | none | 28×28px at 146, 364 | 28×28px at 280, 312 |
| Orientation | mobile light, mobile dark | carousel size | 260×266px | 276×270px | 276×266px |
| Orientation | mobile light, mobile dark | view size | 260×266px | 276×270px | 276×266px |
| Orientation | mobile light, mobile dark | card size | 252×116px | 268×125px | 268×118px |
| Orientation | mobile light, mobile dark | card size with its hairline | 254×118px | 268×125px | 268×118px |
| Orientation | mobile light, mobile dark | Next at | 116, 286 | 124, 290 | 124, 286 |
| Plugins | mobile light, mobile dark | carousel size | 160×192px | 160×232px | 160×192px |
| Plugins | mobile light, mobile dark | Previous at | -48, 82 | -48, 102 | -48, 82 |
| Plugins | mobile light, mobile dark | Next at | 180, 82 | 180, 102 | 180, 82 |
| Plugins | mobile light, mobile dark | stop button | none | 28×28px at 66, 204 | 28×28px at 120, 152 |

## The same before and after, and different from Nova

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Lead preview, Plugins, RTL | desktop light, desktop dark | card size with its hairline | 314×346px | 312×344px | 312×344px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop light, mobile light | card hairline | rgb(0, 0, 0) at 10% | rgb(10, 10, 10) at 10% | rgb(10, 10, 10) at 10% |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop light, mobile light | number color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Sizes | desktop light, desktop dark | card size with its hairline | 111.33×143.33px | 109.33×141.33px | 109.33×141.33px |
| Spacing | desktop light, desktop dark | card size with its hairline | 119.33×151.33px | 117.33×149.33px | 117.33×149.33px |
| API | desktop light, desktop dark | card size with its hairline | 320×352px | 318×350px | 318×350px |
| Lead preview, RTL | mobile light, mobile dark | card size with its hairline | 186×218px | 184×216px | 184×216px |
| Sizes | mobile light, mobile dark | carousel size | 192×124px | 192×126px | 192×126px |
| Sizes | mobile light, mobile dark | view size | 192×124px | 192×126px | 192×126px |
| Sizes | mobile light, mobile dark | card size | 80×116px | 80×118px | 80×118px |
| Sizes | mobile light, mobile dark | card size with its hairline | 82×118px | 80×118px | 80×118px |
| Sizes | mobile light, mobile dark | Previous at | -48, 48 | -48, 49 | -48, 49 |
| Sizes | mobile light, mobile dark | Next at | 212, 48 | 212, 49 | 212, 49 |
| Spacing | mobile light, mobile dark | card size with its hairline | 88×120px | 86×118px | 86×118px |
| Orientation | mobile light, mobile dark | Previous at | 116, -48 | 124, -48 | 124, -48 |
| API | mobile light, mobile dark | card size with its hairline | 160×192px | 158×190px | 158×190px |
| Plugins | mobile light, mobile dark | card size with its hairline | 154×186px | 152×184px | 152×184px |

## The same as Nova before and after

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Lead preview, API, RTL | desktop light, desktop dark | carousel size | 320×352px | 320×352px | 320×352px |
| Lead preview, API, Plugins, RTL | desktop light, desktop dark | view size | 320×352px | 320×352px | 320×352px |
| Lead preview, Plugins, RTL | desktop light, desktop dark | card size | 312×344px | 312×344px | 312×344px |
| Lead preview, Sizes, Spacing, Orientation, Plugins, RTL | all | first card at | 4, 4 | 4, 4 | 4, 4 |
| Lead preview, API, Plugins | desktop light, desktop dark | from one card to the next | 336, 0 | 336, 0 | 336, 0 |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | all | card padding | 16px 0px | 16px 0px | 16px 0px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | all | card content padding | 24px | 24px | 24px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | all | card corners | 14px | 14px | 14px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop light, mobile light | card fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Lead preview, API, Plugins, RTL | all | number | 36px / 40px, 600 | 36px / 40px, 600 | 36px / 40px, 600 |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | all | Previous size | 28×28px | 28×28px | 28×28px |
| Lead preview, API | desktop light, desktop dark | Previous at | -48, 162 | -48, 162 | -48, 162 |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | all | Next size | 28×28px | 28×28px | 28×28px |
| Lead preview, API | desktop light, desktop dark | Next at | 340, 162 | 340, 162 | 340, 162 |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop light, mobile light | Next border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop light, mobile light | Next fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | all | Next cursor | default | default | default |
| Lead preview, Sizes, Spacing, Orientation, API, RTL | all | stop button | none | none | none |
| Sizes | desktop light, desktop dark | carousel size | 384×149.33px | 384×149.33px | 384×149.33px |
| Sizes | desktop light, desktop dark | view size | 384×149.33px | 384×149.33px | 384×149.33px |
| Sizes | desktop light, desktop dark | card size | 109.33×141.33px | 109.33×141.33px | 109.33×141.33px |
| Sizes | desktop light, desktop dark | from one card to the next | 133.33, 0 | 133.33, 0 | 133.33, 0 |
| Sizes, Orientation | all | number | 30px / 36px, 600 | 30px / 36px, 600 | 30px / 36px, 600 |
| Sizes | desktop light, desktop dark | Previous at | -48, 60.66 | -48, 60.66 | -48, 60.66 |
| Sizes | desktop light, desktop dark | Next at | 404, 60.66 | 404, 60.66 | 404, 60.66 |
| Spacing | desktop light, desktop dark | carousel size | 384×157.33px | 384×157.33px | 384×157.33px |
| Spacing | desktop light, desktop dark | view size | 384×157.33px | 384×157.33px | 384×157.33px |
| Spacing | desktop light, desktop dark | card size | 117.33×149.33px | 117.33×149.33px | 117.33×149.33px |
| Spacing | desktop light, desktop dark | from one card to the next | 129.33, 0 | 129.33, 0 | 129.33, 0 |
| Spacing | all | number | 24px / 32px, 600 | 24px / 32px, 600 | 24px / 32px, 600 |
| Spacing | desktop light, desktop dark | Previous at | -48, 64.66 | -48, 64.66 | -48, 64.66 |
| Spacing | desktop light, desktop dark | Next at | 404, 64.66 | 404, 64.66 | 404, 64.66 |
| Orientation | desktop light, desktop dark | Previous at | 146, -48 | 146, -48 | 146, -48 |
| API | desktop light, desktop dark | card size | 318×350px | 318×350px | 318×350px |
| API | all | first card at | 1, 1 | 1, 1 | 1, 1 |
| RTL | desktop light, desktop dark | from one card to the next | -336, 0 | -336, 0 | -336, 0 |
| RTL | desktop light, desktop dark | Previous at | 340, 162 | 340, 162 | 340, 162 |
| RTL | desktop light, desktop dark | Next at | -48, 162 | -48, 162 | -48, 162 |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop dark, mobile dark | card fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop dark, mobile dark | card hairline | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% | rgb(245, 245, 245) at 10% |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop dark, mobile dark | number color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop dark, mobile dark | Next border | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | desktop dark, mobile dark | Next fill | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| Lead preview, RTL | mobile light, mobile dark | carousel size | 192×224px | 192×224px | 192×224px |
| Lead preview, RTL | mobile light, mobile dark | view size | 192×224px | 192×224px | 192×224px |
| Lead preview, RTL | mobile light, mobile dark | card size | 184×216px | 184×216px | 184×216px |
| Lead preview | mobile light, mobile dark | from one card to the next | 208, 0 | 208, 0 | 208, 0 |
| Lead preview | mobile light, mobile dark | Previous at | -48, 98 | -48, 98 | -48, 98 |
| Lead preview | mobile light, mobile dark | Next at | 212, 98 | 212, 98 | 212, 98 |
| Sizes | mobile light, mobile dark | from one card to the next | 104, 0 | 104, 0 | 104, 0 |
| Spacing | mobile light, mobile dark | carousel size | 192×126px | 192×126px | 192×126px |
| Spacing | mobile light, mobile dark | view size | 192×126px | 192×126px | 192×126px |
| Spacing | mobile light, mobile dark | card size | 86×118px | 86×118px | 86×118px |
| Spacing | mobile light, mobile dark | from one card to the next | 98, 0 | 98, 0 | 98, 0 |
| Spacing | mobile light, mobile dark | Previous at | -48, 49 | -48, 49 | -48, 49 |
| Spacing | mobile light, mobile dark | Next at | 212, 49 | 212, 49 | 212, 49 |
| API | mobile light, mobile dark | carousel size | 160×192px | 160×192px | 160×192px |
| API, Plugins | mobile light, mobile dark | view size | 160×192px | 160×192px | 160×192px |
| API | mobile light, mobile dark | card size | 158×190px | 158×190px | 158×190px |
| API, Plugins | mobile light, mobile dark | from one card to the next | 176, 0 | 176, 0 | 176, 0 |
| API | mobile light, mobile dark | Previous at | -48, 82 | -48, 82 | -48, 82 |
| API | mobile light, mobile dark | Next at | 180, 82 | 180, 82 | 180, 82 |
| Plugins | mobile light, mobile dark | card size | 152×184px | 152×184px | 152×184px |
| RTL | mobile light, mobile dark | from one card to the next | -208, 0 | -208, 0 | -208, 0 |
| RTL | mobile light, mobile dark | Previous at | 212, 98 | 212, 98 | 212, 98 |
| RTL | mobile light, mobile dark | Next at | -48, 98 | -48, 98 | -48, 98 |

## Autoplay

Each phase is watched for 4.6 seconds, over two delays of 2 seconds.

| What happens | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Nobody touches it | moves on | moves on | moves on |
| Reduced motion | moves on | stands still | stands still |
| The mouse enters, then leaves | inside stands still, after stands still | inside stands still, after moves on | inside stands still, after stands still |
| Tab focuses Next, then leaves | inside moves on, after moves on | inside stands still, after moves on | inside stands still, after moves on |
| A tap on a slide | stands still | stands still | stands still |
| A tap on Next, then one on the page | at first stands still, after stands still | at first stands still, after moves on | at first stands still, after stands still |
| A swipe that starts on a slide and scrolls the page | stands still | moves on | stands still |
| The stop button, clicked twice, then the mouse leaves | - | says Stop slide rotation; then stands still and says Start slide rotation; then moves on and says Stop slide rotation; then moves on | says Stop slide rotation; then stands still and says Start slide rotation; then moves on and says Stop slide rotation; then moves on |
| The stop button, tapped twice, then the page tapped | - | says Stop slide rotation; then stands still and says Start slide rotation; then moves on and says Stop slide rotation; then moves on | says Stop slide rotation; then stands still and says Start slide rotation; then moves on and says Stop slide rotation; then moves on |

## Presses and keys

| Window | Example | What is measured | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop | Lead preview | Next clicked | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| desktop | Lead preview | Next moves while pressed | 0px across, 1px down | 0px across, 1px down | 0px across, 1px down |
| desktop | Lead preview | focus after Enter on Next up to the end | slide 5, focus on the page | slide 5, focus on Next | slide 5, focus on Next |
| desktop | Lead preview | keys on Previous | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing |
| desktop | Lead preview | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 673 px² | 29×29px, 673 px² |
| desktop | Orientation | Next clicked | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 4 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 4 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 4 |
| desktop | Orientation | Next moves while pressed | 0px across, 1px down | -1px across, 0px down | 0px across, 1px down |
| desktop | Orientation | focus after Enter on Next up to the end | slide 4, focus on the page | slide 4, focus on Next | slide 4, focus on Next |
| desktop | Orientation | keys on Previous | ArrowLeft 4 to 3, ArrowRight 3 to 4, ArrowUp nothing, ArrowDown nothing | ArrowLeft nothing, ArrowRight nothing, ArrowUp 4 to 3, ArrowDown 3 to 4 | ArrowLeft 4 to 3, ArrowRight 3 to 4, ArrowUp 4 to 3, ArrowDown 3 to 4 |
| desktop | Orientation | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 673 px² | 29×29px, 673 px² |
| desktop | Plugins | Next clicked | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| desktop | Plugins | Next moves while pressed | 0px across, 1px down | 0px across, 1px down | 0px across, 1px down |
| desktop | Plugins | focus after Enter on Next up to the end | slide 5, focus on the page | slide 5, focus on Next | slide 5, focus on Next |
| desktop | Plugins | keys on Previous | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing |
| desktop | Plugins | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 673 px² | 29×29px, 673 px² |
| desktop | RTL | Next clicked | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| desktop | RTL | Next moves while pressed | 0px across, 1px down | 0px across, 1px down | 0px across, 1px down |
| desktop | RTL | focus after Enter on Next up to the end | slide 5, focus on the page | slide 5, focus on Next | slide 5, focus on Next |
| desktop | RTL | keys on Previous | ArrowLeft 5 to 4, ArrowRight 4 to 5, ArrowUp nothing, ArrowDown nothing | ArrowLeft nothing, ArrowRight 5 to 4, ArrowUp nothing, ArrowDown nothing | ArrowLeft nothing, ArrowRight 5 to 4, ArrowUp nothing, ArrowDown nothing |
| desktop | RTL | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 673 px² | 29×29px, 673 px² |
| mobile | Lead preview | Next tapped | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| mobile | Lead preview | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 677 px² | 29×29px, 677 px² |
| mobile | Orientation | Next tapped | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 4 | middle: slide 2, top edge: slide 3, right edge: slide 3, bottom edge: slide 4 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 4 |
| mobile | Orientation | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 673 px² | 29×29px, 677 px² |
| mobile | Plugins | Next tapped | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| mobile | Plugins | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 671 px² | 29×29px, 671 px² |
| mobile | RTL | Next tapped | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 | middle: slide 2, top edge: slide 3, right edge: slide 4, bottom edge: slide 5 |
| mobile | RTL | pixels of Next that take a press | 29×29px, 673 px² | 29×29px, 671 px² | 29×29px, 671 px² |
