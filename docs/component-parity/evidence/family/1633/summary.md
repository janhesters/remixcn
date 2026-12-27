# Buttons after a tap, beside shadcn’s Nova, before and after #1633

Captured 2026-12-27T02:31:35.585Z in headless Chromium 156.0.8078.4 and 2026-12-27T02:35:44.096Z in headless Chromium 156.0.8078.4 and 2026-12-27T03:17:57.686Z in headless Chromium 156.0.8078.4. Reference: https://ui.shadcn.com, build dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov. Before: e4e493acd. After: 174e90a2b. Each cell counts the buttons whose fill, text color or underline isn’t back to rest, in light and dark together, at 390×844: after a tap, and with the pointer the browser may leave on the button. The last column says whether the mouse’s hover and press and the keyboard’s focus read the same before and after at 1280×800.

| Page | shadcn, tap | Before, tap | After, tap | shadcn, pointer left | Before, pointer left | After, pointer left | Desktop |
| --- | --- | --- | --- | --- | --- | --- | --- |
| alert | 0 of 2 | 2 of 2 | 0 of 2 | 0 of 2 | 2 of 2 | 0 of 2 | the same |
| alert-dialog | 0 of 16 | 0 of 16 | 0 of 16 | 0 of 16 | 16 of 16 | 0 of 16 | the same |
| attachment | 0 of 34 | 23 of 28 | 0 of 28 | 0 of 34 | 28 of 28 | 0 of 28 | the same |
| avatar | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 | 2 of 2 | 0 of 2 | the same |
| breadcrumb | 0 of 2 | 0 of 2 | 0 of 2 | 0 of 2 | 2 of 2 | 0 of 2 | the same |
| bubble | 0 of 8 | 6 of 8 | 0 of 8 | 0 of 8 | 8 of 8 | 0 of 8 | the same |
| button | 0 of 56 | 54 of 56 | 0 of 56 | 0 of 56 | 56 of 56 | 0 of 56 | the same |
| button-group | 2 of 58 | 48 of 56 | 0 of 56 | 2 of 58 | 56 of 56 | 0 of 56 | the same |
| calendar | 16 of 52 | 32 of 40 | 0 of 40 | 16 of 52 | 40 of 40 | 0 of 40 | the same |
| card | 0 of 28 | 28 of 28 | 0 of 28 | 0 of 28 | 28 of 28 | 0 of 28 | the same |
| carousel | 0 of 16 | 2 of 18 | 0 of 18 | 0 of 16 | 18 of 18 | 0 of 18 | the same |
| code-block | 4 of 46 | 8 of 46 | 0 of 46 | 4 of 46 | 44 of 46 | 0 of 46 | the same |
| collapsible | 0 of 20 | 10 of 20 | 0 of 20 | 0 of 20 | 20 of 20 | 10 of 20 | the same |
| combobox | 0 of 16 | 0 of 16 | 0 of 16 | 0 of 16 | 16 of 16 | 2 of 16 | the same |
| command | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 8 of 8 | 0 of 8 | the same |
| data-table | 0 of 24 | 8 of 24 | 0 of 24 | 0 of 24 | 24 of 24 | 0 of 24 | the same |
| date-picker | 0 of 14 | 0 of 14 | 0 of 14 | 0 of 14 | 14 of 14 | 0 of 14 | the same |
| dialog | 0 of 12 | 0 of 12 | 0 of 12 | 0 of 12 | 12 of 12 | 0 of 12 | the same |
| direction | 0 of 6 | 6 of 6 | 0 of 6 | 0 of 6 | 6 of 6 | 0 of 6 | the same |
| drawer | 0 of 14 | 0 of 14 | 0 of 14 | 0 of 14 | 14 of 14 | 0 of 14 | the same |
| dropdown-menu | 0 of 26 | 0 of 26 | 0 of 26 | 0 of 26 | 26 of 26 | 0 of 26 | the same |
| empty | 0 of 20 | 20 of 20 | 0 of 20 | 0 of 20 | 20 of 20 | 0 of 20 | the same |
| field | 0 of 12 | 12 of 12 | 0 of 12 | 0 of 12 | 12 of 12 | 0 of 12 | the same |
| hover-card | 0 of 24 | 24 of 24 | 0 of 24 | 0 of 24 | 24 of 24 | 0 of 24 | the same |
| input | 0 of 12 | 12 of 12 | 0 of 12 | 0 of 12 | 12 of 12 | 0 of 12 | the same |
| input-group | 0 of 26 | 18 of 24 | 0 of 24 | 0 of 26 | 24 of 24 | 0 of 24 | the same |
| input-otp | 0 of 4 | 4 of 4 | 0 of 4 | 0 of 4 | 4 of 4 | 0 of 4 | the same |
| item | 0 of 18 | 30 of 32 | 14 of 32 | 0 of 18 | 32 of 32 | 14 of 32 | the same |
| kbd | 0 of 6 | 6 of 6 | 0 of 6 | 0 of 6 | 6 of 6 | 0 of 6 | the same |
| label | 0 of 4 | 4 of 4 | 0 of 4 | 0 of 4 | 4 of 4 | 0 of 4 | the same |
| message | 0 of 10 | 4 of 4 | 0 of 4 | 0 of 10 | 4 of 4 | 0 of 4 | the same |
| message-scroller | 0 of 30 | 5 of 30 | 0 of 30 | 0 of 30 | 17 of 30 | 0 of 30 | the same |
| pagination | 0 of 34 | 34 of 34 | 6 of 34 | 0 of 34 | 34 of 34 | 6 of 34 | the same |
| popover | 0 of 24 | 0 of 24 | 0 of 24 | 0 of 24 | 24 of 24 | 0 of 24 | the same |
| questionnaire | 0 of 22 | 22 of 22 | 0 of 22 | 0 of 22 | 22 of 22 | 0 of 22 | the same |
| sheet | 0 of 14 | 0 of 14 | 0 of 14 | 0 of 14 | 14 of 14 | 0 of 14 | the same |
| spinner | 0 of 4 | 4 of 4 | 0 of 4 | 0 of 4 | 4 of 4 | 0 of 4 | the same |
| table | 0 of 6 | 0 of 6 | 0 of 6 | 0 of 6 | 6 of 6 | 0 of 6 | the same |
| textarea | 0 of 2 | 2 of 2 | 0 of 2 | 0 of 2 | 2 of 2 | 0 of 2 | the same |
| toast | 0 of 14 | 14 of 14 | 0 of 14 | 0 of 14 | 14 of 14 | 0 of 14 | the same |
| tooltip | 0 of 24 | 24 of 24 | 0 of 24 | 0 of 24 | 24 of 24 | 0 of 24 | the same |
| trace | 0 of 2 | 0 of 8 | 0 of 8 | 0 of 2 | 2 of 8 | 0 of 8 | the same |

## What still keeps a look after a tap

| Where | Part | What stays, in light and dark |
| --- | --- | --- |
| collapsible, file-tree: components | button | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245), text rgb(10, 10, 10) to rgb(23, 23, 23); fill rgba(0, 0, 0, 0) to rgba(38, 38, 38, 0.5) |
| collapsible, file-tree: lib | button | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245), text rgb(10, 10, 10) to rgb(23, 23, 23); fill rgba(0, 0, 0, 0) to rgba(38, 38, 38, 0.5) |
| collapsible, file-tree: hooks | button | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245), text rgb(10, 10, 10) to rgb(23, 23, 23); fill rgba(0, 0, 0, 0) to rgba(38, 38, 38, 0.5) |
| collapsible, file-tree: types | button | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245), text rgb(10, 10, 10) to rgb(23, 23, 23); fill rgba(0, 0, 0, 0) to rgba(38, 38, 38, 0.5) |
| collapsible, file-tree: public | button | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245), text rgb(10, 10, 10) to rgb(23, 23, 23); fill rgba(0, 0, 0, 0) to rgba(38, 38, 38, 0.5) |
| combobox, popup: Country | combobox-trigger | fill rgb(255, 255, 255) to rgb(245, 245, 245); fill rgba(255, 255, 255, 0.04) to rgba(255, 255, 255, 0.07) |
| item, lead: Your profile has been verified. | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, image: Midnight City Lights - Electric NightsNe | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, image: Coffee Shop Conversations - Urban Storie | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, image: Digital Rain - Binary BeatsCyber Symphon | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, link: Visit our documentationLearn how to get  | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, link: External resourceOpens in a new tab with | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| item, rtl: تم التحقق من ملفك الشخصي. | item | fill rgba(0, 0, 0, 0) to rgb(245, 245, 245); fill rgba(0, 0, 0, 0) to rgb(38, 38, 38) |
| pagination, lead: 2 | pagination-link | fill rgb(255, 255, 255) to rgb(245, 245, 245); fill rgba(255, 255, 255, 0.04) to rgba(255, 255, 255, 0.07) |
| pagination, simple: 2 | pagination-link | fill rgb(255, 255, 255) to rgb(245, 245, 245); fill rgba(255, 255, 255, 0.04) to rgba(255, 255, 255, 0.07) |
| pagination, rtl: ٢ | pagination-link | fill rgb(255, 255, 255) to rgb(245, 245, 245); fill rgba(255, 255, 255, 0.04) to rgba(255, 255, 255, 0.07) |
