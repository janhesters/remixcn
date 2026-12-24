# Carousel's arrows beside shadcn's Nova, before and after #1621

Captured 2026-12-24T22:23:15.857Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/carousel, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ccdd03589. After: c7869d32b.

A negative distance to the frame means the focus mark crosses the frame's edge. The arrows' own distance is 4px more, or 3px on shadcn's page. Presses on Previous count from the first slide, where shadcn turns its button off and RemixCN keeps it focusable. Loop and Invoices have no counterpart on shadcn's page.

## Where the arrows move beside the slides

The first window width, from 300px up, with both arrows beside the slides.

| Example | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Lead preview | at every width from 300px: 170px for the example, -11px left beside the focus mark | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |
| Sizes | at every width from 300px: 170px for the example, -11px left beside the focus mark | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |
| Spacing | at every width from 300px: 170px for the example, -11px left beside the focus mark | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |
| API | at every width from 300px: 170px for the example, -6px left beside the focus mark | 419px: 289px for the example, 52.5px left beside the focus mark | 318px: 188.5px for the example, 2px left beside the focus mark |
| Plugins | at every width from 300px: 170px for the example, -6px left beside the focus mark | 419px: 289px for the example, 52.5px left beside the focus mark | 318px: 188.5px for the example, 2px left beside the focus mark |
| RTL | at every width from 300px: 170px for the example, -11px left beside the focus mark | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |
| Loop | - | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |
| Invoices | - | 419px: 289px for the example, 36.5px left beside the focus mark | 350px: 220px for the example, 2px left beside the focus mark |

## 320px

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, RTL | arrows | beside | below | below |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 28×28px | 28×28px | 28×28px |
| Lead preview, Sizes, Spacing, RTL | between arrow and slides | 20px | - | - |
| Lead preview, Sizes, Spacing, RTL | from the focus mark to the frame | -11px | 95px | 95px |
| Lead preview, RTL | view | 190×222px | 190×222px | 190×222px |
| Lead preview, RTL | card | 182×214px | 182×214px | 182×214px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | no | no | no |
| Sizes | view | 190×124px | 190×126px | 190×126px |
| Sizes | card | 79×116px | 79×118px | 79×118px |
| Spacing | view | 190×125px | 190×125px | 190×125px |
| Spacing | card | 85×117px | 85×117px | 85×117px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation, Loop, Invoices | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 118px | 117px | 117px |
| Orientation | view | 190×266px | 158×266px | 158×266px |
| Orientation | card | 182×116px | 150×118px | 150×118px |
| API, Plugins | arrows | beside | below | beside |
| API, Plugins | between arrow and slides | 20px | - | 20px |
| API, Plugins | from the focus mark to the frame | 4px | 95px | 3px |
| API, Plugins | view | 160×192px | 160×192px | 160×192px |
| API | card | 158×190px | 158×190px | 158×190px |
| Plugins | card | 152×184px | 152×184px | 152×184px |
| Loop, Invoices | arrows | - | below | below |
| Loop, Invoices | arrow size | - | 28×28px | 28×28px |
| Loop, Invoices | from the focus mark to the frame | - | 95px | 95px |
| Loop | view | - | 190×222px | 190×222px |
| Loop | card | - | 182×214px | 182×214px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 190×248px | 190×248px |
| Invoices | card | - | - | - |

## 360px

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | below | beside |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 28×28px | 28×28px | 28×28px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 20px | - | 20px |
| Lead preview, Sizes, Spacing, RTL | from the focus mark to the frame | 8px | 115px | 7px |
| Lead preview, RTL | view | 192×224px | 192×224px | 192×224px |
| Lead preview, RTL | card | 184×216px | 184×216px | 184×216px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | no | no | no |
| Sizes | view | 192×124px | 192×126px | 192×126px |
| Sizes | card | 80×116px | 80×118px | 80×118px |
| Spacing | view | 192×126px | 192×126px | 192×126px |
| Spacing | card | 86×118px | 86×118px | 86×118px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 138px | 137px | 137px |
| Orientation | view | 230×266px | 198×266px | 198×266px |
| Orientation | card | 222×116px | 190×118px | 190×118px |
| API, Plugins | from the focus mark to the frame | 24px | 115px | 23px |
| API, Plugins | view | 160×192px | 160×192px | 160×192px |
| API | card | 158×190px | 158×190px | 158×190px |
| Plugins | card | 152×184px | 152×184px | 152×184px |
| Loop, Invoices | arrows | - | below | beside |
| Loop, Invoices | arrow size | - | 28×28px | 28×28px |
| Loop, Invoices | between arrow and slides | - | - | 20px |
| Loop, Invoices | from the focus mark to the frame | - | 115px | 7px |
| Loop | view | - | 192×224px | 192×224px |
| Loop | card | - | 184×216px | 184×216px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 192×248px | 192×248px |
| Invoices | card | - | - | - |

## 390px

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | below | beside |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 28×28px | 28×28px | 28×28px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 20px | - | 20px |
| Lead preview, Sizes, Spacing, RTL | from the focus mark to the frame | 23px | 130px | 22px |
| Lead preview, RTL | view | 192×224px | 192×224px | 192×224px |
| Lead preview, RTL | card | 184×216px | 184×216px | 184×216px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | no | no | no |
| Sizes | view | 192×124px | 192×126px | 192×126px |
| Sizes | card | 80×116px | 80×118px | 80×118px |
| Spacing | view | 192×126px | 192×126px | 192×126px |
| Spacing | card | 86×118px | 86×118px | 86×118px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 153px | 152px | 152px |
| Orientation | view | 260×266px | 228×266px | 228×266px |
| Orientation | card | 252×116px | 220×118px | 220×118px |
| API, Plugins | from the focus mark to the frame | 39px | 130px | 38px |
| API, Plugins | view | 160×192px | 160×192px | 160×192px |
| API | card | 158×190px | 158×190px | 158×190px |
| Plugins | card | 152×184px | 152×184px | 152×184px |
| Loop, Invoices | arrows | - | below | beside |
| Loop, Invoices | arrow size | - | 28×28px | 28×28px |
| Loop, Invoices | between arrow and slides | - | - | 20px |
| Loop, Invoices | from the focus mark to the frame | - | 130px | 22px |
| Loop | view | - | 192×224px | 192×224px |
| Loop | card | - | 184×216px | 184×216px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 192×248px | 192×248px |
| Invoices | card | - | - | - |

## 414px

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | below | beside |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 28×28px | 28×28px | 28×28px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 20px | - | 20px |
| Lead preview, Sizes, Spacing, RTL | from the focus mark to the frame | 35px | 142px | 34px |
| Lead preview, RTL | view | 192×224px | 192×224px | 192×224px |
| Lead preview, RTL | card | 184×216px | 184×216px | 184×216px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | no | no | no |
| Sizes | view | 192×124px | 192×126px | 192×126px |
| Sizes | card | 80×116px | 80×118px | 80×118px |
| Spacing | view | 192×126px | 192×126px | 192×126px |
| Spacing | card | 86×118px | 86×118px | 86×118px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 165px | 164px | 164px |
| Orientation | view | 284×266px | 252×266px | 252×266px |
| Orientation | card | 276×116px | 244×118px | 244×118px |
| API, Plugins | from the focus mark to the frame | 51px | 142px | 50px |
| API, Plugins | view | 160×192px | 160×192px | 160×192px |
| API | card | 158×190px | 158×190px | 158×190px |
| Plugins | card | 152×184px | 152×184px | 152×184px |
| Loop, Invoices | arrows | - | below | beside |
| Loop, Invoices | arrow size | - | 28×28px | 28×28px |
| Loop, Invoices | between arrow and slides | - | - | 20px |
| Loop, Invoices | from the focus mark to the frame | - | 142px | 34px |
| Loop | view | - | 192×224px | 192×224px |
| Loop | card | - | 184×216px | 184×216px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 192×248px | 192×248px |
| Invoices | card | - | - | - |

## 1280px

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | beside | beside |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 28×28px | 28×28px | 28×28px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 20px | 20px | 20px |
| Lead preview, API, Plugins, RTL | from the focus mark to the frame | 108px | 107px | 107px |
| Lead preview, API, Plugins, RTL | view | 320×352px | 320×352px | 320×352px |
| Lead preview, Plugins, RTL | card | 312×344px | 312×344px | 312×344px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | no | no | no |
| Sizes, Spacing | from the focus mark to the frame | 76px | 75px | 75px |
| Sizes | view | 384×149.33px | 384×149.33px | 384×149.33px |
| Sizes | card | 109.33×141.33px | 109.33×141.33px | 109.33×141.33px |
| Spacing | view | 384×157.33px | 384×157.33px | 384×157.33px |
| Spacing | card | 117.33×149.33px | 117.33×149.33px | 117.33×149.33px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 302px | 301px | 301px |
| Orientation | view | 320×266px | 320×266px | 320×266px |
| Orientation | card | 312×116px | 312×118px | 312×118px |
| API | card | 318×350px | 318×350px | 318×350px |
| Loop, Invoices | arrows | - | beside | beside |
| Loop, Invoices | arrow size | - | 28×28px | 28×28px |
| Loop, Invoices | between arrow and slides | - | 20px | 20px |
| Loop | from the focus mark to the frame | - | 107px | 107px |
| Loop | view | - | 320×352px | 320×352px |
| Loop | card | - | 312×344px | 312×344px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | from the focus mark to the frame | - | 75px | 75px |
| Invoices | view | - | 384×208px | 384×208px |
| Invoices | card | - | - | - |

## 390px, text at 200%

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | below | below |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 56×56px | 56×56px | 56×56px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 40px | - | - |
| Lead preview, Sizes, Spacing, Plugins, RTL | from the focus mark to the frame | -19px | 70px | 70px |
| Lead preview, Plugins, RTL | view | 132×256px | 194.5×258.5px | 194.5×258.5px |
| Lead preview, Plugins, RTL | card | 116×240px | 178.5×242.5px | 178.5×242.5px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | yes | no | no |
| Sizes | view | 132×248px | 194.5×250px | 194.5×250px |
| Sizes | card | 34×232px | 65.25×234px | 65.25×234px |
| Spacing | view | 132×240px | 194.5×242px | 194.5×242px |
| Spacing | card | 46×224px | 77.25×226px | 77.25×226px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation, Loop, Invoices | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 115px | 114px | 114px |
| Orientation | view | 132×262px | 130.5×532px | 130.5×532px |
| Orientation | card | 116×232px | 114.5×234px | 114.5×234px |
| API | from the focus mark to the frame | -113px | 70px | 70px |
| API | view | 320×384px | 194.5×258.5px | 194.5×258.5px |
| API | card | 318×382px | 192.5×256.5px | 192.5×256.5px |
| Loop, Invoices | arrows | - | below | below |
| Loop, Invoices | arrow size | - | 56×56px | 56×56px |
| Loop, Invoices | from the focus mark to the frame | - | 70px | 70px |
| Loop | view | - | 194.5×258.5px | 194.5×258.5px |
| Loop | card | - | 178.5×242.5px | 178.5×242.5px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 194.5×694px | 194.5×694px |
| Invoices | card | - | - | - |

## 320px, text at 200%

| Examples | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | arrows | beside | below | below |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow size | 56×56px | 56×56px | 56×56px |
| Lead preview, Sizes, Spacing, API, Plugins, RTL | between arrow and slides | 40px | - | - |
| Lead preview, Sizes, Spacing, Plugins, RTL | from the focus mark to the frame | -19px | 35px | 35px |
| Lead preview, Plugins, RTL | view | 62×256px | 142×258px | 142×258px |
| Lead preview, Plugins, RTL | card | 46×240px | 126×242px | 126×242px |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | arrow border | 1px solid, round | 1px solid, round | 1px solid, round |
| Lead preview, Sizes, Spacing, Orientation, API, Plugins, RTL | page scrolls sideways | yes | no | no |
| Sizes | view | 62×248px | 142×250px | 142×250px |
| Sizes | card | 0×232px | 39×234px | 39×234px |
| Spacing | view | 62×240px | 142×242px | 142×242px |
| Spacing | card | 11×224px | 51×226px | 51×226px |
| Orientation | arrows | above and below | above and below | above and below |
| Orientation, Loop, Invoices | between arrow and slides | - | - | - |
| Orientation | from the focus mark to the frame | 80px | 79px | 79px |
| Orientation | view | 62×262px | 78×532px | 78×532px |
| Orientation | card | 46×232px | 62×234px | 62×234px |
| API | from the focus mark to the frame | -148px | 35px | 35px |
| API | view | 320×384px | 142×244px | 142×244px |
| API | card | 318×382px | 140×242px | 140×242px |
| Loop, Invoices | arrows | - | below | below |
| Loop, Invoices | arrow size | - | 56×56px | 56×56px |
| Loop, Invoices | from the focus mark to the frame | - | 35px | 35px |
| Loop | view | - | 142×258px | 142×258px |
| Loop | card | - | 126×242px | 126×242px |
| Loop, Invoices | arrow border | - | 1px solid, round | 1px solid, round |
| Loop, Invoices | page scrolls sideways | - | no | no |
| Invoices | view | - | 142×694px | 142×694px |
| Invoices | card | - | - | - |

## Presses, keys, focus and colors

| Window | Example | What is measured | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| 1280px | API | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | API | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 1280px | Invoices | Clicks in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 1280px | Invoices | Pixels of Previous and Next that take a press | - | 673px², 673px² | 673px², 673px² |
| 1280px | Lead preview | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | Lead preview | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 1280px | Loop | Clicks in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 1280px | Loop | Pixels of Previous and Next that take a press | - | 673px², 673px² | 673px², 673px² |
| 1280px | Plugins | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | Plugins | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 1280px | RTL | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | RTL | Pixels of Previous and Next that take a press | 0px², 673px² | 675px², 675px² | 675px², 675px² |
| 1280px | Sizes | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | Sizes | Pixels of Previous and Next that take a press | 0px², 673px² | 671px², 671px² | 671px², 671px² |
| 1280px | Spacing | Clicks in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 1280px | Spacing | Pixels of Previous and Next that take a press | 0px², 673px² | 675px², 675px² | 675px², 675px² |
| 1280px, dark | Lead preview | Next's colors | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) |
| 1280px, light | Lead preview | Next's colors | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(0, 0, 0) | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(10, 10, 10) | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(10, 10, 10) |
| 360px | API | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 675px², 675px² |
| 360px | API | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 360px | Invoices | Pixels of Previous and Next that take a press | - | 673px², 673px² | 677px², 677px² |
| 360px | Invoices | Taps in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 360px | Lead preview | Pixels of Previous and Next that take a press | 0px², 673px² | 664px², 664px² | 668px², 668px² |
| 360px | Lead preview | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 360px | Loop | Pixels of Previous and Next that take a press | - | 673px², 673px² | 673px², 673px² |
| 360px | Loop | Taps in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 360px | Plugins | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 671px², 671px² |
| 360px | Plugins | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 360px | RTL | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 675px², 675px² |
| 360px | RTL | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 360px | Sizes | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 360px | Sizes | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 360px | Spacing | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 675px², 675px² |
| 360px | Spacing | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | API | Arrow keys on Previous from the last slide | ArrowLeft 5 to 4, ArrowRight 4 to 5 | ArrowLeft 5 to 4, ArrowRight 4 to 5 | ArrowLeft 5 to 4, ArrowRight 4 to 5 |
| 390px | API | Enter on Next up to the end | slide 5, focus on the page, the count says Slide 5 of 5 | slide 5, focus on Next, the count says Slide 5 of 5 | slide 5, focus on Next, the count says Slide 5 of 5 |
| 390px | API | Next while held | moves 0px across, 1px down | moves 0px across, 1px down | moves 0px across, 1px down |
| 390px | API | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 675px², 675px² |
| 390px | API | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | Invoices | Pixels of Previous and Next that take a press | - | 673px², 673px² | 673px², 673px² |
| 390px | Invoices | Taps in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 390px | Lead preview | Arrow keys on Previous from the last slide | ArrowLeft 5 to 4, ArrowRight 4 to 5 | ArrowLeft 5 to 4, ArrowRight 4 to 5 | ArrowLeft 5 to 4, ArrowRight 4 to 5 |
| 390px | Lead preview | Enter on Next up to the end | slide 5, focus on the page | slide 5, focus on Next | slide 5, focus on Next |
| 390px | Lead preview | Next while held | moves 0px across, 1px down | moves 0px across, 1px down | moves 0px across, 1px down |
| 390px | Lead preview | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 677px², 677px² |
| 390px | Lead preview | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | Loop | Pixels of Previous and Next that take a press | - | 673px², 673px² | 673px², 673px² |
| 390px | Loop | Taps in the middle and 1px inside each edge that move one slide | - | 10 of 10 | 10 of 10 |
| 390px | Plugins | Pixels of Previous and Next that take a press | 0px², 673px² | 664px², 664px² | 668px², 668px² |
| 390px | Plugins | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | RTL | Arrow keys on Previous from the last slide | ArrowLeft 5 to 4, ArrowRight 4 to 5 | ArrowLeft nothing, ArrowRight 5 to 4 | ArrowLeft nothing, ArrowRight 5 to 4 |
| 390px | RTL | Enter on Next up to the end | slide 5, focus on the page | slide 5, focus on Next | slide 5, focus on Next |
| 390px | RTL | Next while held | moves 0px across, 1px down | moves 0px across, 1px down | moves 0px across, 1px down |
| 390px | RTL | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 675px², 675px² |
| 390px | RTL | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | Sizes | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 390px | Sizes | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px | Spacing | Pixels of Previous and Next that take a press | 0px², 673px² | 673px², 673px² | 673px², 673px² |
| 390px | Spacing | Taps in the middle and 1px inside each edge that move one slide | 10 of 10 | 10 of 10 | 10 of 10 |
| 390px, dark | Lead preview | Next's colors | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) | border rgb(255, 255, 255) at 15%, fill rgb(255, 255, 255) at 4%, chevron rgb(250, 250, 250) |
| 390px, light | Lead preview | Next's colors | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(0, 0, 0) | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(10, 10, 10) | border rgb(229, 229, 229), fill rgb(255, 255, 255), chevron rgb(10, 10, 10) |
