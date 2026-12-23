# The popups on every page the rows list, after #1489

Captured 2026-12-23T08:31:03.063Z in Chromium 156.0.8078.4, headless, in light, at 1280×800 and 390×844. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. After: 754f307aa.

Up to five popups of each kind opened on each page. Each motion reads how strong and how large the popup shows at its first and last moment.

| Page | Opened on RemixCN | Motion | Padding | Corner | Side |
| --- | --- | --- | --- | --- | --- |
| avatar | dropdown-menu | The same | The same | The same | The same |
| breadcrumb | dropdown-menu | The same | The same | The same | The same |
| bubble | popover, tooltip | The same | Differs, below | Differs, below | The same |
| button | dropdown-menu | The same | The same | The same | The same |
| button-group | popover, tooltip, dropdown-menu, select | The same | The same | The same | The same |
| calendar | popover | Not on both | Not on both | Not on both | Not on both |
| chart | None | Not on both | Not on both | Not on both | Not on both |
| combobox | select, combobox | The same | The same | The same | Differs, below |
| context-menu | context-menu | The same | The same | The same | The same |
| data-table | dropdown-menu | The same | The same | The same | The same |
| date-picker | popover | The same | The same | The same | The same |
| dropdown-menu | dropdown-menu | The same | The same | The same | The same |
| field | select | The same | The same | The same | The same |
| hover-card | hover-card | The same | The same | The same | The same |
| input | select | The same | The same | The same | The same |
| input-group | popover, dropdown-menu | The same | The same | The same | The same |
| item | dropdown-menu | The same | The same | The same | The same |
| kbd | tooltip | The same | The same | The same | The same |
| label | select | The same | The same | The same | The same |
| menubar | menubar | The same | The same | The same | The same |
| message-scroller | hover-card, tooltip, dropdown-menu, select | The same | The same | Differs, below | Differs, below |
| navigation-menu | navigation-menu | The same | The same | The same | The same |
| popover | popover | The same | The same | The same | The same |
| select | select | The same | The same | The same | The same |
| sidebar | popover, tooltip, dropdown-menu | The same | The same | The same | The same |
| table | dropdown-menu | The same | The same | The same | The same |
| tooltip | tooltip | The same | The same | The same | The same |

## Differences

| Page | Window | Popup | Property | shadcn | After |
| --- | --- | --- | --- | --- | --- |
| bubble | desktop | popover | padding | 16px | 10px |
| bubble | desktop | popover | corner | 22px | 10px |
| bubble | desktop | tooltip | corner | 14px | 8px |
| bubble | phone | popover | padding | 16px | 10px |
| bubble | phone | popover | corner | 22px | 10px |
| bubble | phone | tooltip | corner | 14px | 8px |
| calendar | desktop | popover | opens | None opened | 100ms, 0% to 100% strong, 95% to 100% large |
| calendar | desktop | popover | closes | None opened | 100ms, 100% to 0% strong, 100% to 95% large |
| calendar | desktop | popover | padding | None opened | 0px |
| calendar | desktop | popover | corner | None opened | 10px |
| calendar | desktop | popover | side | None opened | bottom |
| calendar | phone | popover | opens | None opened | 100ms, 0% to 100% strong, 95% to 100% large |
| calendar | phone | popover | closes | None opened | 100ms, 100% to 0% strong, 100% to 95% large |
| calendar | phone | popover | padding | None opened | 0px |
| calendar | phone | popover | corner | None opened | 10px |
| calendar | phone | popover | side | None opened | bottom |
| combobox | desktop | select | opens | None opened | at once |
| combobox | desktop | select | closes | None opened | at once |
| combobox | desktop | select | padding | None opened | 0px |
| combobox | desktop | select | corner | None opened | 10px |
| combobox | desktop | select | side | None opened | none |
| combobox | desktop | combobox | side | top | bottom |
| combobox | phone | select | opens | None opened | at once |
| combobox | phone | select | closes | None opened | at once |
| combobox | phone | select | padding | None opened | 0px |
| combobox | phone | select | corner | None opened | 10px |
| combobox | phone | select | side | None opened | none |
| combobox | phone | combobox | side | top | bottom |
| message-scroller | desktop | tooltip | corner | 14px | 8px |
| message-scroller | desktop | dropdown-menu | corner | 18px | 10px |
| message-scroller | desktop | dropdown-menu | side | top | bottom or top |
| message-scroller | desktop | select | corner | 18px | 10px |
| message-scroller | phone | tooltip | corner | 14px | 8px |
| message-scroller | phone | dropdown-menu | corner | 18px | 10px |
| message-scroller | phone | select | corner | 18px | 10px |
| sidebar | desktop | popover | opens | None opened | 100ms, 0% to 100% strong, 95% to 100% large |
| sidebar | desktop | popover | closes | None opened | 100ms, 100% to 0% strong, 100% to 95% large |
| sidebar | desktop | popover | padding | None opened | 4px |
| sidebar | desktop | popover | corner | None opened | 10px |
| sidebar | desktop | popover | side | None opened | bottom |
