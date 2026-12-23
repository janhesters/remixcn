# Field's gaps and controls beside shadcn's Nova, before and after #1499

Captured 2026-12-23T18:58:43.200Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/field, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 240986e79. After: e0795bee9.

## Gaps on every page with fields

The row gap of each part in the examples both pages have, at 1280×800.

| Page and part | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| button-group · field | 8px | 12px | 8px |
| calendar · field-group | 20px | 28px | 20px |
| calendar · field | 8px | 12px | 8px |
| checkbox · field-set | 16px | 24px | 16px |
| checkbox · field-group | 12px and 20px | 12px and 28px | 12px and 20px |
| checkbox · field | 8px and 8px, card padding 10px | 12px and 12px, card padding 10px | 8px and 8px, card padding 10px |
| checkbox · field-content | 2px | 4px | 2px |
| collapsible · field-group | 8px | 8px | 8px |
| collapsible · field | 8px | 12px | 8px |
| combobox · field | 8px | 12px | 8px |
| date-picker · field-group | 20px | 20px | 20px |
| date-picker · field | 8px | 12px | 8px |
| dialog · field-group | 20px | 28px | 20px |
| dialog · field | 8px | 12px | 8px |
| drawer · field | 12px, card padding 16px | 12px, card padding 10px | 8px, card padding 10px |
| drawer · field-content | 4px | 4px | 2px |
| field · field-set | 12px and 16px | 12px and 24px | 12px and 16px |
| field · field-group | 12px and 20px | 12px and 28px | 12px and 20px |
| field · field | 8px and 8px, card padding 10px | 12px and 12px, card padding 10px | 8px and 8px, card padding 10px |
| field · field-content | 2px | 4px | 2px |
| input · field-group | 20px | 16px and 28px | 16px and 20px |
| input · field | 8px | 12px | 8px |
| input-group · field-group | 20px | 28px | 20px |
| input-group · field | 8px | 12px | 8px |
| input-otp · field | 8px | 12px | 8px |
| label · field-set | 16px | 24px | 16px |
| label · field-group | 20px | 28px | 20px |
| label · field | 8px | 12px | 8px |
| native-select · field | not there | 12px | 8px |
| popover · field-group | 16px | 16px | 16px |
| popover · field | 8px | 12px | 8px |
| radio-group · field-set | 12px | 12px | 12px |
| radio-group · field | 8px and 8px, card padding 10px | 12px and 12px, card padding 10px | 8px and 8px, card padding 10px |
| radio-group · field-content | 2px | 4px | 2px |
| select · field-group | 20px | 28px | 20px |
| select · field | 8px | 12px | 8px |
| select · field-content | 2px | 4px | 2px |
| sheet · field-group | 20px | 28px | 20px |
| sheet · field | 8px | 12px | 8px |
| switch · field-group | 20px | 28px | 20px |
| switch · field | 8px and 8px, card padding 10px | 12px and 12px, card padding 10px | 8px and 8px, card padding 10px |
| switch · field-content | 2px | 4px | 2px |
| textarea · field | 8px | 12px | 8px |
| toggle-group · field | 8px | 8px | 8px |

## Presses, taps and keys

Real mouse clicks at 1280×800 and touches at 390×844, at coordinates on the page.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| desktop · Checkbox: Click beside it | 296px label: its label's far end toggles it, the gap toggles it | 292px label: its label's far end toggles it, the gap toggles it | 296px label: its label's far end toggles it, the gap toggles it |
| desktop · Choice card: ArrowDown | Virtual Machine | Virtual Machine | Virtual Machine |
| desktop · Choice card: ArrowUp | Kubernetes | Kubernetes | Kubernetes |
| desktop · Choice card: Click 2px above the second | Kubernetes | Kubernetes | Kubernetes |
| desktop · Choice card: Click 3px inside the second's edge | Virtual Machine | Virtual Machine | Virtual Machine |
| desktop · Choice card: Click 4px inside the first's far edge | Kubernetes | Kubernetes | Kubernetes |
| desktop · Choice card: at rest | Kubernetes | Kubernetes | Kubernetes |
| desktop · Choice card: room between | 8px | 8px | 8px |
| desktop · Choice card: size | 320 by 65px and 320 by 65px | 320 by 66.25px and 320 by 66.25px | 320 by 65px and 320 by 65px |
| desktop · Description's link: its line | 42px | 42px | 42px |
| desktop · Description's link: room a press reaches | 91 by 18.5px | 93 by 17.5px | 93 by 21.5px |
| desktop · Select: Click 2px inside the bottom edge | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| desktop · Select: Click 2px inside the left edge | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| desktop · Select: Click Design in the list | Design, closed | the system's list | Design, closed |
| desktop · Select: Click the label | focus on the control: false | focus on the control: true | focus on the control: true |
| desktop · Select: Click the middle | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| desktop · Select: Enter, ArrowDown, Enter | opens, then Marketing | opens, then Engineering | opens, then Marketing |
| desktop · Select: Tab reaches | combobox "", described by "" | combobox "Department", described by "Select your department or area of work." | combobox "Department", described by "Select your department or area of work." |
| desktop · Select: element | button, role combobox | native select | button, role combobox |
| desktop · Select: room a press reaches | 320 by 32px | 262 by 32px | 320 by 32px |
| desktop · Select: typing "fin" while closed | Finance | Finance | Finance |
| mobile · Checkbox: Tap beside it | 236px label: its label's far end toggles it, the gap toggles it | 232px label: its label's far end toggles it, the gap toggles it | 236px label: its label's far end toggles it, the gap toggles it |
| mobile · Choice card: Tap 2px above the second | Virtual Machine | Virtual Machine | Virtual Machine |
| mobile · Choice card: Tap 3px inside the second's edge | Virtual Machine | Virtual Machine | Virtual Machine |
| mobile · Choice card: Tap 4px inside the first's far edge | Kubernetes | Kubernetes | Kubernetes |
| mobile · Choice card: at rest | Kubernetes | Kubernetes | Kubernetes |
| mobile · Choice card: room between | 8px | 8px | 8px |
| mobile · Choice card: size | 260 by 86px and 260 by 86px | 260 by 87.25px and 260 by 87.25px | 260 by 86px and 260 by 86px |
| mobile · Description's link: its line | 42px | 42px | 42px |
| mobile · Description's link: room a press reaches | 91 by 18.5px | 93 by 17.5px | 93 by 21px |
| mobile · Select: Tab reaches | combobox "", described by "" | combobox "Department", described by "Select your department or area of work." | combobox "Department", described by "Select your department or area of work." |
| mobile · Select: Tap 2px inside the bottom edge | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| mobile · Select: Tap 2px inside the left edge | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| mobile · Select: Tap Design in the list | Design, closed | the system's list | Design, closed |
| mobile · Select: Tap the label | focus on the control: false | focus on the control: true | focus on the control: true |
| mobile · Select: Tap the middle | opens, Escape closes it | opens, Escape closes it | opens, Escape closes it |
| mobile · Select: element | button, role combobox | native select | button, role combobox |
| mobile · Select: room a press reaches | 260 by 32px | 260 by 32px | 260 by 32px |
