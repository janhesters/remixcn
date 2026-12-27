# Controls with Button's hover look in rules of their own, beside shadcn’s Nova, before and after #1653

Captured 2026-12-27T05:20:11.928Z in headless Chromium 156.0.8078.4. Reference: https://ui.shadcn.com, build dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov. Before: 77bbf33b8. After: 68cefa951.

## By touch, at 390×844

What the control keeps of a pointer left on it, before a tap and after it, against the same control without the pointer. A pick, an open state and the focus don’t count. A control that its tap takes away also lists the fill it reached on its way out.

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| pagination: the current page | nothing | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | nothing |
| collapsible: a closed folder | nothing | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| collapsible: an open folder | nothing | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| combobox: the Popup trigger | nothing | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | nothing |
| combobox: a chip's remove button | nothing | opacity 1 | nothing |
| calendar: a day | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| calendar: a range's middle day | nothing | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing |
| calendar: Previous at the first month | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| calendar: Next at the last month | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| date-picker: a day | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| date-picker: a range's middle day | nothing | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing |
| date-picker: Previous at the first month | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| date-picker: Next at the last month | nothing | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | nothing |
| sheet: the close button | nothing | fill rgb(245, 245, 245); dark: fill rgb(30, 30, 30) | nothing |
| trace: the sheet's close button | nothing | fill rgb(245, 245, 245); on its way out, up to rgb(247, 247, 247); dark: fill rgb(30, 30, 30) | nothing |
| trace: a row that opens | nothing | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | nothing |
| trace: a linked line | text rgb(0, 0, 0); dark: text rgb(250, 250, 250) | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | nothing |
| message-scroller: the jump button | nothing | fill rgb(245, 245, 245); on its way out, up to rgb(254, 254, 254); dark: fill rgb(38, 38, 38) | nothing |
| message-scroller: a question of the outline | nothing | fill rgb(245, 245, 245), text rgb(23, 23, 23); on its way out, up to rgb(245, 245, 245); dark: fill rgb(38, 38, 38); on its way out, up to rgb(38, 38, 38) | nothing |

What the tap did:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| collapsible: a closed folder | expanded: false to expanded: true | expanded: false to expanded: true | expanded: false to expanded: true |
| collapsible: an open folder | expanded: true to expanded: false | expanded: true to expanded: false | expanded: true to expanded: false |
| combobox: the Popup trigger | expanded: false to expanded: true | expanded: false to expanded: true | expanded: false to expanded: true |
| combobox: a chip's remove button | chips: 1 to chips: 0 | chips: 1 to chips: 0 | chips: 1 to chips: 0 |
| calendar: a day | picked: false to picked: true | picked: false to picked: true | picked: false to picked: true |
| calendar: a range's middle day | picked days: 31 to picked days: 5 | picked days: 31 to picked days: 5 | picked days: 31 to picked days: 5 |
| date-picker: a day | picked: false to picked: true | picked: false to picked: true | picked: false to picked: true |
| date-picker: a range's middle day | picked days: 21 to picked days: 5 | picked days: 21 to picked days: 5 | picked days: 21 to picked days: 5 |
| sheet: the close button | shown to gone | shown to gone | shown to gone |
| trace: the sheet's close button | shown to gone | shown to gone | shown to gone |
| trace: a row that opens | expanded: false to expanded: true | expanded: false to expanded: true | expanded: false to expanded: true |
| message-scroller: the jump button | active: true to active: false | active: true to active: false | active: true to active: false |

## With the mouse and the keyboard, at 1280×800

What the mouse changes, and whether hover, press, focus and Enter read the same before and after.

| Control | shadcn | Before | After | Before and after |
| --- | --- | --- | --- | --- |
| pagination: the current page | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | the same |
| collapsible: a closed folder | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgba(38, 38, 38, 0.5) | the same |
| collapsible: an open folder | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | the same |
| combobox: the Popup trigger | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | fill rgb(245, 245, 245); dark: fill rgba(255, 255, 255, 0.07) | the same |
| combobox: a chip's remove button | fill rgb(245, 245, 245), opacity 1; dark: fill rgba(38, 38, 38, 0.5), opacity 1 | fill rgb(245, 245, 245), opacity 1; dark: fill rgba(38, 38, 38, 0.5), opacity 1 | fill rgb(245, 245, 245), opacity 1; dark: fill rgba(38, 38, 38, 0.5), opacity 1 | the same |
| calendar: a day | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| calendar: a range's middle day | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | the same |
| calendar: Previous at the first month | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| calendar: Next at the last month | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| date-picker: a day | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| date-picker: a range's middle day | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | nothing; dark: fill rgba(38, 38, 38, 0.5) | the same |
| date-picker: Previous at the first month | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| date-picker: Next at the last month | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | the same |
| sheet: the close button | fill rgb(245, 245, 245); dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgb(30, 30, 30) | fill rgb(245, 245, 245); dark: fill rgb(30, 30, 30) | the same |
| trace: the sheet's close button | nothing; dark: fill rgba(38, 38, 38, 0.5) | fill rgb(245, 245, 245); dark: fill rgb(30, 30, 30) | fill rgb(245, 245, 245); dark: fill rgb(30, 30, 30) | the same |
| trace: a row that opens | text rgb(0, 0, 0); dark: text rgb(250, 250, 250) | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | the same |
| trace: a linked line | text rgb(0, 0, 0); dark: text rgb(250, 250, 250) | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | text rgb(10, 10, 10), border rgb(10, 10, 10); dark: text rgb(250, 250, 250), border rgb(250, 250, 250) | the same |
| message-scroller: the jump button | fill rgb(245, 245, 245); dark: fill rgb(38, 38, 38) | fill rgb(245, 245, 245); dark: fill rgb(38, 38, 38) | fill rgb(245, 245, 245); dark: fill rgb(38, 38, 38) | the same |
| message-scroller: a question of the outline | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgb(64, 64, 64) | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgb(38, 38, 38) | fill rgb(245, 245, 245), text rgb(23, 23, 23); dark: fill rgb(38, 38, 38) | the same |
