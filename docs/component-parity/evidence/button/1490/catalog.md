# Buttons on every component page after #1490

Captured 2026-12-23T06:30:53.940Z in Chromium 156.0.8078.4, headless, at 1280×800 in light. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: 0855fbd81.

The counts are buttons with Button's look that show in a preview at rest. 47 of 66 pages have one that works. The pointer shows over 654 of them before and 4 after, and over 0 on shadcn's pages. Every link with that look keeps it: 109 after.

## The cursor over a button that works

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| accordion | None | pointer ×1 | default ×1 |
| alert | default ×1 | pointer ×2 | default ×2 |
| alert-dialog | default ×8 | pointer ×10 | default ×10 |
| attachment | default ×17 | pointer ×30 | default ×30 |
| avatar | default ×1 | pointer ×4 | default ×4 |
| breadcrumb | default ×1 | pointer ×2 | default ×2 |
| bubble | default ×4 | pointer ×5 | default ×5 |
| button | default ×30 | pointer ×77 | default ×77 |
| button-group | default ×37 | pointer ×69 | default ×69 |
| calendar | default ×427 | pointer ×30 | default ×30 |
| card | default ×14 | pointer ×17 | default ×17 |
| carousel | default ×7 | pointer ×11 | default ×11 |
| code-block | default ×29 | pointer ×33 | default ×33 |
| collapsible | default ×16 | pointer ×10 | default ×10 |
| combobox | default ×11 | pointer ×31 | default ×31 |
| command | default ×4 | pointer ×4 | default ×4 |
| context-menu | None | pointer ×2 | default ×2 |
| data-table | default ×14 | pointer ×27 | default ×27 |
| date-picker | default ×8 | pointer ×8 | default ×8 |
| dialog | default ×6 | pointer ×10 | default ×10 |
| direction | default ×3 | pointer ×4 | default ×4 |
| drawer | default ×7 | pointer ×17 | default ×17 |
| dropdown-menu | default ×13 | pointer ×14 | default ×14 |
| empty | default ×8 | pointer ×11 | default ×11 |
| field | default ×6 | pointer ×12 | default ×12 |
| hover-card | default ×12 | pointer ×11 | default ×11 |
| input | default ×6 | pointer ×7 | default ×7 |
| input-group | default ×13 | pointer ×30 | default ×30 |
| input-otp | default ×2 | pointer ×2 | default ×2 |
| item | default ×9 | pointer ×20 | default ×20 |
| kbd | default ×3 | pointer ×4 | default ×4 |
| label | default ×2 | pointer ×2 | default ×2 |
| message | default ×5 | pointer ×6 | default ×6 |
| message-scroller | default ×15 | pointer ×16 | default ×16 |
| pagination | None | pointer ×1 | default ×1 |
| popover | default ×12 | pointer ×23 | default ×23 |
| questionnaire | default ×15 | pointer ×22 | default ×22 |
| select | None | pointer ×6 | default ×6 |
| sheet | default ×7 | pointer ×8 | default ×8 |
| sidebar | default ×1 | pointer ×10 | pointer ×4; default ×6 |
| skeleton | None | pointer ×1 | default ×1 |
| spinner | default ×2 | pointer ×2 | default ×2 |
| table | default ×3 | pointer ×3 | default ×3 |
| textarea | default ×1 | pointer ×1 | default ×1 |
| toast | default ×7 | pointer ×13 | default ×13 |
| tooltip | default ×12 | pointer ×21 | default ×21 |
| trace | default ×4 | pointer ×4 | default ×4 |

## A small button's line height

"As around it" is the line height of the text around the button, which shadcn's small button takes. "Its own" doesn't follow it.

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| accordion | None | 18.29px, as around it, 28px tall ×1 | 18.29px, as around it, 28px tall ×1 |
| attachment | None | 18.29px, its own, 28px tall ×3 | 19.2px, as around it, 28px tall ×3 |
| avatar | None | 18.29px, its own, 28px tall ×3 | 19.2px, as around it, 28px tall ×3 |
| button | 22.4px, as around it, 28px tall ×1; 18.29px, its own, 28px tall ×1 | 18.29px, its own, 28px tall ×9 | 19.2px, as around it, 28px tall ×8; 18.29px, its own, 28px tall ×1 |
| button-group | 22.4px, as around it, 28px tall ×5 | 18.29px, its own, 28px tall ×17 | 19.2px, as around it, 28px tall ×17 |
| calendar | 18.29px, as around it, 28px tall ×5 | 18.29px, as around it, 28px tall ×5 | 18.29px, as around it, 28px tall ×5 |
| card | 18.29px, as around it, 28px tall ×2 | 18.29px, as around it, 28px tall ×4 | 18.29px, as around it, 28px tall ×4 |
| code-block | None | 18.29px, its own, 28px tall ×1; 18.29px, as around it, 28px tall ×1 | 19.2px, as around it, 28px tall ×1; 18.29px, as around it, 28px tall ×1 |
| collapsible | 18.29px, as around it, 28px tall ×12 | 18.29px, as around it, 28px tall ×12; 18.29px, its own, 28px tall ×1 | 18.29px, as around it, 28px tall ×12; 19.2px, as around it, 28px tall ×1 |
| data-table | 22.4px, as around it, 28px tall ×4 | 18.29px, its own, 28px tall ×5; 18.29px, as around it, 28px tall ×12 | 19.2px, as around it, 28px tall ×5; 18.29px, as around it, 28px tall ×12 |
| direction | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| empty | 22.4px, as around it, 28px tall ×2; 18.29px, as around it, 28px tall ×3 | 18.29px, its own, 28px tall ×2; 18.29px, as around it, 28px tall ×5 | 19.2px, as around it, 28px tall ×2; 18.29px, as around it, 28px tall ×5 |
| item | 18.29px, as around it, 28px tall ×4 | 18.29px, as around it, 28px tall ×15 | 18.29px, as around it, 28px tall ×15 |
| kbd | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| message | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| pagination | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| popover | 22.4px, as around it, 28px tall ×3 | 18.29px, its own, 28px tall ×3 | 19.2px, as around it, 28px tall ×3 |
| select | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| skeleton | None | 18.29px, its own, 28px tall ×1 | 19.2px, as around it, 28px tall ×1 |
| spinner | 22.4px, as around it, 28px tall ×3; 18.29px, as around it, 28px tall ×1 | 18.29px, its own, 28px tall ×3; 18.29px, as around it, 28px tall ×1 | 19.2px, as around it, 28px tall ×3; 18.29px, as around it, 28px tall ×1 |
| trace | None | 18.29px, as around it, 28px tall ×3; 18.29px, its own, 28px tall ×1 | 18.29px, as around it, 28px tall ×3; 19.2px, as around it, 28px tall ×1 |
