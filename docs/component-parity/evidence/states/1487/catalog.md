# Color changes and cursors on every component page after #1487

Captured 2026-12-23T05:20:34.690Z in Chromium 156.0.8078.4, headless, at 1280×800 in light. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 332eb139f. After: 9c9585619.

The counts are elements of the previews at rest whose color, background, border or shadow changes over that time. Each part is named by its `data-slot`, or its tag without one.

| Page | 100ms, before | 100ms, after | Other lengths than 150ms, after | Pointer where shadcn's part has none, after (links left out) | Cursor of disabled controls, shadcn | Cursor of disabled controls, after |
| --- | --- | --- | --- | --- | --- | --- |
| accordion | 1 | 0 | None | accordion-trigger pointer ×31, button pointer ×1 | accordion-trigger default ×1 | accordion-trigger default ×1 |
| alert | 2 | 0 | None | button pointer ×2 | None | None |
| alert-dialog | 10 | 0 | None | button pointer ×10 | None | None |
| aspect-ratio | 0 | 0 | None | None | None | None |
| attachment | 64 | 0 | None | attachment-action pointer ×25, attachment-trigger pointer ×4, button pointer ×5 | None | None |
| avatar | 4 | 0 | None | button pointer ×4 | None | None |
| badge | 27 | 0 | None | None | None | None |
| breadcrumb | 14 | 0 | None | button pointer ×2 | None | None |
| bubble | 45 | 0 | None | bubble-content pointer ×3, button pointer ×5 | None | None |
| button | 88 | 0 | None | button pointer ×77 | button default ×3 | button default ×6 |
| button-group | 85 | 0 | None | button pointer ×69 | None | button default ×1 |
| calendar | 648 | 0 | None | calendar-previous pointer ×14, calendar-dropdown pointer ×10, calendar-day-button pointer ×593, calendar-next pointer ×10, button pointer ×6 | button default ×19 | calendar-next not-allowed ×4, calendar-day-button default ×15 |
| card | 28 | 0 | None | button pointer ×17 | None | None |
| carousel | 19 | 0 | None | button pointer ×11 | carousel-previous default ×7 | button default ×8 |
| chart | 0 | 0 | None | button pointer ×2 | None | None |
| checkbox | 44 | 0 | None | None | checkbox default ×3, input default ×3 | checkbox not-allowed ×4 |
| code-block | 42 | 0 | None | button pointer ×9, code-block-copy-button pointer ×24, trace-trigger pointer ×2, tabs-trigger pointer ×3 | None | None |
| collapsible | 16 | 0 | None | button pointer ×10, tabs-trigger pointer ×2 | None | None |
| combobox | 89 | 0 | None | combobox-toggle pointer ×18, combobox-chip-remove pointer ×7, combobox-clear pointer ×1, button pointer ×5 | input-group-control default ×1, input-group-button text ×1 | input-group-control default ×1, combobox-toggle default ×1, combobox-native default ×2, combobox-chip-remove default ×2, combobox-input not-allowed ×1 |
| command | 4 | 0 | None | button pointer ×4 | None | None |
| context-menu | 2 | 0 | None | button pointer ×2 | None | None |
| data-table | 97 | 0 | None | button pointer ×27 | button default ×4 | button default ×2, checkbox not-allowed ×1 |
| date-picker | 17 | 0 | None | button pointer ×8 | None | None |
| dialog | 10 | 0 | None | button pointer ×10 | None | None |
| direction | 15 | 0 | None | button pointer ×4 | None | None |
| drawer | 17 | 0 | None | button pointer ×17 | None | None |
| dropdown-menu | 14 | 0 | None | button pointer ×14 | None | None |
| empty | 16 | 0 | None | None | None | None |
| field | 113 | 0 | None | button pointer ×12 | checkbox default ×1, input default ×1 | checkbox not-allowed ×1, input default ×1 |
| hover-card | 13 | 0 | None | button pointer ×11 | None | None |
| input | 76 | 0 | None | button pointer ×7 | input default ×1 | input default ×1 |
| input-group | 217 | 0 | None | button pointer ×30 | None | input-group-control default ×3, input-group-control not-allowed ×1 |
| input-otp | 75 | 0 | None | button pointer ×2 | input-otp not-allowed ×1 | input-otp-input not-allowed ×1 |
| item | 62 | 40 | item 0.1s ×40 | button pointer ×20 | None | None |
| kbd | 6 | 0 | None | button pointer ×4 | None | None |
| label | 21 | 0 | None | button pointer ×2 | None | input default ×1 |
| marker | 25 | 0 | None | marker pointer ×1 | None | None |
| menubar | 0 | 0 | None | None | None | menubar-trigger default ×1 |
| message | 38 | 0 | None | button pointer ×5, attachment-action pointer ×1 | None | None |
| message-scroller | 78 | 0 | message-scroller-button 0.2s ×8 | button pointer ×13, message-scroller-button pointer ×3, tabs-trigger pointer ×3, hover-card-trigger pointer ×1 | button default ×2, tooltip-trigger default ×3 | button default ×5 |
| native-select | 11 | 0 | None | None | native-select default ×1 | native-select default ×1 |
| navigation-menu | 18 | 0 | None | navigation-menu-trigger pointer ×2 | None | None |
| pagination | 19 | 0 | None | None | None | None |
| popover | 23 | 0 | None | button pointer ×23 | None | None |
| progress | 4 | 4 | item 0.1s ×4 | None | None | None |
| questionnaire | 83 | 0 | None | button pointer ×22 | questionnaire-next default ×1 | button default ×1, radio-group-item default ×1 |
| radio-group | 24 | 0 | None | None | radio-group-item default ×1, input default ×1 | radio-group-item default ×1 |
| resizable | 9 | 0 | None | button pointer ×1 | None | None |
| scroll-area | 10 | 0 | None | None | None | None |
| select | 39 | 1 | item 0.1s ×1 | button pointer ×6 | select-trigger not-allowed ×1, input default ×1 | select-trigger not-allowed ×1, select-native default ×1 |
| separator | 0 | 0 | None | None | None | None |
| sheet | 8 | 0 | None | button pointer ×8 | None | None |
| sidebar | 86 | 0 | None | sidebar-menu-button pointer ×9, sidebar-menu-action pointer ×6, button pointer ×6, sidebar-group-action pointer ×1 | None | None |
| skeleton | 1 | 0 | None | button pointer ×1 | None | None |
| slider | 2 | 0 | None | button pointer ×2 | input default ×1 | slider-thumb not-allowed ×1 |
| spinner | 14 | 2 | item 0.1s ×2 | button pointer ×2 | button default ×3, input-group-control default ×1, input-group-control not-allowed ×1 | button default ×3, input-group-control default ×1, input-group-control not-allowed ×1 |
| switch | 21 | 0 | None | None | switch not-allowed ×1, input default ×1 | switch not-allowed ×1 |
| table | 61 | 0 | None | button pointer ×3 | None | None |
| tabs | 24 | 0 | None | tabs-trigger pointer ×23 | tabs-trigger default ×1 | tabs-trigger default ×1 |
| textarea | 15 | 0 | None | button pointer ×1 | textarea not-allowed ×1 | textarea not-allowed ×1 |
| toast | 13 | 0 | None | button pointer ×13 | None | None |
| toggle | 18 | 0 | None | None | toggle default ×2 | toggle default ×2 |
| toggle-group | 40 | 0 | None | None | toggle-group-item default ×3 | toggle-group-item default ×3 |
| tooltip | 23 | 0 | None | button pointer ×21 | button default ×1 | button default ×1 |
| trace | 62 | 0 | None | trace-trigger pointer ×17, button pointer ×4, dialog-trigger pointer ×4 | None | None |
| typography | 0 | 0 | None | None | None | None |
