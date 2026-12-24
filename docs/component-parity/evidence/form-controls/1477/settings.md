# The main demos with more contrast and in forced colors

[`settings.ts`](../../../batches/1477/settings.ts) read each main demo at rest, focused and open, on shadcn's live page and on a build of `cc7b3a12b`, in the four windows and themes. The tables list only what differs in the setting and doesn't in the default look. Every value is in [settings.json](settings.json).

## More contrast

| Why | Differences | Components | For example, shadcn → RemixCN |
| --- | --- | --- | --- |
| RemixCN takes its stronger colors for readers who ask for more contrast: 3:1 for borders and focus, 4.5:1 for text. shadcn’s stay as they are. | 74 | button, button-group, calendar, checkbox, combobox, command, date-picker, field, input, input-group, input-otp, label, native-select, questionnaire, radio-group, select, slider, switch, textarea, toggle, toggle-group | button, focus · button, border-color: rgb(161, 161, 161) → rgb(115, 115, 115) |
| Focus is an outline in RemixCN. It stays in forced colors, where shadcn’s shadow is dropped, and gets stronger with more contrast. | 18 | button, button-group, calendar, checkbox, combobox, date-picker, field, input, input-group, label, native-select, radio-group, select, slider, switch, textarea, toggle, toggle-group | button, focus · button, outline: none → 2px solid rgb(115, 115, 115) offset 2px |

| Component | Compared values | Equal | Differ only here |
| --- | --- | --- | --- |
| button | 152 | 122 | 4 |
| button-group | 444 | 341 | 4 |
| calendar | 432 | 354 | 3 |
| checkbox | 624 | 544 | 5 |
| combobox | 568 | 452 | 6 |
| command | 792 | 712 | 4 |
| date-picker | 448 | 378 | 4 |
| field | 888 | 744 | 5 |
| input | 216 | 182 | 5 |
| input-group | 304 | 266 | 5 |
| input-otp | 152 | 132 | 3 |
| label | 152 | 126 | 5 |
| native-select | 152 | 66 | 6 |
| questionnaire | 448 | 414 | 3 |
| radio-group | 340 | 298 | 5 |
| select | 456 | 366 | 6 |
| slider | 280 | 250 | 2 |
| spinner | 64 | 60 | 0 |
| switch | 216 | 186 | 4 |
| textarea | 88 | 66 | 5 |
| toggle | 152 | 130 | 4 |
| toggle-group | 216 | 190 | 4 |

## Forced colors

| Why | Differences | Components | For example, shadcn → RemixCN |
| --- | --- | --- | --- |
| Focus is an outline in RemixCN. It stays in forced colors, where shadcn’s shadow is dropped, and gets stronger with more contrast. | 36 | button, button-group, calendar, checkbox, combobox, date-picker, field, input, input-group, label, native-select, radio-group, select, slider, switch, textarea, toggle, toggle-group | button, focus · button, outline: none → 2px solid rgba(5, 0, 72, 0.8) offset 2px |
| RemixCN draws the edge as a border, which takes the reader’s own color. shadcn’s shadow edge is dropped, and its filled line fades into the page. | 16 | button-group, combobox, command, date-picker, select | button-group, open · popup, border-color: none → rgb(0, 0, 0) |
| In forced colors, shadcn outlines every item of a list. RemixCN outlines only the current one, inside its edge. | 12 | button-group, combobox, command, select | button-group, open · item, outline: 2px solid rgb(0, 0, 0) offset 2px → none |
| The month and year selects are native selects over the visible label. In forced colors, RemixCN’s have a border and its own focus outline, where shadcn’s show no edge at rest and the browser’s thin outline (row 148). | 6 | calendar | calendar, rest · dropdown, border-color: none → rgb(0, 0, 0) |
| In forced colors, RemixCN hands the checkbox back to the browser, which draws its box and its mark in the reader’s own colors. | 37 | checkbox, field, label, radio-group | checkbox, rest · control, border-radius: 4px → 0px |
| In forced colors, RemixCN draws its chevrons as border lines, which take the reader’s own color. | 10 | combobox, select | combobox, rest · icon, height: 16px → 7.19px |
| Combobox’s chevron takes no focus of its own (decision 71), so it has no focused look to compare. | 3 | combobox | combobox, focus · trigger, border-color: rgba(5, 0, 72, 0.8) → not there |
| shadcn hides this outline with a clear color, which forced colors turn solid, so it shows at rest and focused alike. RemixCN draws the focus around the whole search field, and a popup’s edge as its border. | 6 | command, date-picker | command, rest · input, outline: 2px solid rgb(0, 0, 0) offset 2px → none |
| Opening a calendar focuses the picked day or today in RemixCN, and the previous arrow at shadcn (decision 104). | 2 | date-picker | date-picker, open · previous, border-color: rgba(5, 0, 72, 0.8) → rgb(0, 0, 0) |
| Forced colors drop RemixCN’s drawn chevron, so the browser shows its own arrow in the reader’s own colors. | 1 | native-select | native-select, rest · select, background-image: none → none, none |
| Forced colors replace fills. RemixCN draws the slider’s track and the switch’s thumb as borders and the slider’s range in the highlight color, so the value and the state still show. | 13 | slider, switch | slider, rest · track, border-width: 0px → 1px |

| Component | Compared values | Equal | Differ only here |
| --- | --- | --- | --- |
| button | 152 | 136 | 2 |
| button-group | 444 | 362 | 10 |
| calendar | 432 | 360 | 8 |
| checkbox | 624 | 452 | 23 |
| combobox | 568 | 452 | 16 |
| command | 792 | 704 | 10 |
| date-picker | 448 | 388 | 8 |
| field | 888 | 780 | 7 |
| input | 216 | 196 | 2 |
| input-group | 304 | 280 | 2 |
| input-otp | 152 | 144 | 0 |
| label | 152 | 112 | 7 |
| native-select | 152 | 80 | 3 |
| questionnaire | 448 | 420 | 0 |
| radio-group | 340 | 300 | 8 |
| select | 456 | 368 | 13 |
| slider | 280 | 236 | 9 |
| spinner | 64 | 60 | 0 |
| switch | 216 | 184 | 8 |
| textarea | 88 | 80 | 2 |
| toggle | 152 | 140 | 2 |
| toggle-group | 216 | 200 | 2 |
