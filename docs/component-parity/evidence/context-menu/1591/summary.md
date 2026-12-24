# Where Context Menu opens, beside shadcn's Nova, before and after #1591

Captured 2026-12-24T17:34:16.497Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/context-menu, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 2041ad015. After: c27b82f30.

shadcn's docs page draws menu: padding 4px, radius 10px, least width 144px, text 16px; item: padding 4px 6px, radius 8px, least width 0px, text 14px. Its Nova preview, `?preset=b0`, draws menu: padding 4px, radius 10px, least width 144px, text 16px; item: padding 4px 6px, radius 8px, least width 0px, text 14px.

## Where a right click opens the menu

Each cell says where the menu lies from the pointer. The example's area covers the window, so every page opens it at the same points. Desktop is 1280×800, phone 390×844, short 320×256.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| desktop: 10px from the bottom | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| desktop: 10px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| desktop: 10px from the right | over it, 187px to its left; 4px below | 0px left of it; 4px below | over it, 187px to its left; 4px below |
| desktop: 150px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| desktop: 150px from the right | over it, 47px to its left; 4px below | 0px left of it; 4px below | over it, 47px to its left; 4px below |
| desktop: bottom left corner | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| desktop: bottom right corner | over it, 187px to its left; 4px above | 0px left of it; 4px above | over it, 187px to its left; 4px above |
| desktop: middle | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| desktop: top right corner | over it, 187px to its left; 4px below | 0px left of it; 4px below | over it, 187px to its left; 4px below |
| phone, right to left: 10px from the bottom | over it, 55px to its left; 4px above | 0px right of it; 4px above | over it, 55px to its left; 4px above |
| phone, right to left: 10px from the left | over it, 5px to its left; 4px below | 0px right of it; 4px below | over it, 5px to its left; 4px below |
| phone, right to left: 10px from the right | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, right to left: 150px from the left | over it, 145px to its left; 4px below | 0px right of it; 4px below | over it, 145px to its left; 4px below |
| phone, right to left: 150px from the right | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, right to left: bottom left corner | over it, 5px to its left; 4px above | 0px right of it; 4px above | over it, 5px to its left; 4px above |
| phone, right to left: bottom right corner | 0px left of it; 4px above | 0px left of it; 4px above | 0px left of it; 4px above |
| phone, right to left: middle | over it, 75px to its left; 4px below | 0px right of it; 4px below | over it, 75px to its left; 4px below |
| phone, right to left: top right corner | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, side bottom: 10px from the bottom | 4px right of it; over it, 87px up | 4px right of it; 0px above | 4px right of it; over it, 89px up |
| phone, side bottom: 10px from the left | 4px right of it; 0px below | 4px right of it; 0px below | 4px right of it; 0px below |
| phone, side bottom: 10px from the right | 4px left of it; 0px below | 4px left of it; 0px below | 4px left of it; 0px below |
| phone, side bottom: 150px from the left | 4px right of it; 0px below | 4px right of it; 0px below | 4px right of it; 0px below |
| phone, side bottom: 150px from the right | 4px left of it; 0px below | 4px left of it; 0px below | 4px left of it; 0px below |
| phone, side bottom: bottom left corner | 4px right of it; over it, 87px up | 4px right of it; 0px above | 4px right of it; over it, 89px up |
| phone, side bottom: bottom right corner | 4px left of it; over it, 87px up | 4px left of it; 0px above | 4px left of it; over it, 89px up |
| phone, side bottom: middle | 4px right of it; 0px below | 4px right of it; 0px below | 4px right of it; 0px below |
| phone, side bottom: top right corner | 4px left of it; 0px below | 4px left of it; 0px below | 4px left of it; 0px below |
| phone, side left: 10px from the bottom | over it, 55px to its left; 4px above | 0px right of it; 4px above | over it, 55px to its left; 4px above |
| phone, side left: 10px from the left | over it, 5px to its left; 4px below | 0px right of it; 4px below | over it, 5px to its left; 4px below |
| phone, side left: 10px from the right | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, side left: 150px from the left | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, side left: 150px from the right | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, side left: bottom left corner | over it, 5px to its left; 4px above | 0px right of it; 4px above | over it, 5px to its left; 4px above |
| phone, side left: bottom right corner | 0px left of it; 4px above | 0px left of it; 4px above | 0px left of it; 4px above |
| phone, side left: middle | over it, 75px to its left; 4px below | 0px right of it; 4px below | over it, 75px to its left; 4px below |
| phone, side left: top right corner | 0px left of it; 4px below | 0px left of it; 4px below | 0px left of it; 4px below |
| phone, side right: 10px from the bottom | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| phone, side right: 10px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone, side right: 10px from the right | over it, 139px to its left; 4px below | 0px left of it; 4px below | over it, 139px to its left; 4px below |
| phone, side right: 150px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone, side right: 150px from the right | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone, side right: bottom left corner | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| phone, side right: bottom right corner | over it, 139px to its left; 4px above | 0px left of it; 4px above | over it, 139px to its left; 4px above |
| phone, side right: middle | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone, side right: top right corner | over it, 139px to its left; 4px below | 0px left of it; 4px below | over it, 139px to its left; 4px below |
| phone, side top: 10px from the bottom | 4px right of it; 0px above | 4px right of it; 0px above | 4px right of it; 0px above |
| phone, side top: 10px from the left | 4px right of it; 0px above | 4px right of it; 0px above | 4px right of it; 0px above |
| phone, side top: 10px from the right | 4px left of it; 0px above | 4px left of it; 0px above | 4px left of it; 0px above |
| phone, side top: 150px from the left | 4px right of it; 0px above | 4px right of it; 0px above | 4px right of it; 0px above |
| phone, side top: 150px from the right | 4px left of it; 0px above | 4px left of it; 0px above | 4px left of it; 0px above |
| phone, side top: bottom left corner | 4px right of it; 0px above | 4px right of it; 0px above | 4px right of it; 0px above |
| phone, side top: bottom right corner | 4px left of it; 0px above | 4px left of it; 0px above | 4px left of it; 0px above |
| phone, side top: middle | 4px right of it; 0px above | 4px right of it; 0px above | 4px right of it; 0px above |
| phone, side top: top right corner | 4px left of it; over it, 5px up | 4px left of it; 0px below | 4px left of it; over it, 5px up |
| phone: 10px from the bottom | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| phone: 10px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone: 10px from the right | over it, 187px to its left; 4px below | 0px left of it; 4px below | over it, 187px to its left; 4px below |
| phone: 150px from the left | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone: 150px from the right | over it, 47px to its left; 4px below | 0px left of it; 4px below | over it, 47px to its left; 4px below |
| phone: bottom left corner | 0px right of it; 4px above | 0px right of it; 4px above | 0px right of it; 4px above |
| phone: bottom right corner | over it, 187px to its left; 4px above | 0px left of it; 4px above | over it, 187px to its left; 4px above |
| phone: middle | 0px right of it; 4px below | 0px right of it; 4px below | 0px right of it; 4px below |
| phone: top right corner | over it, 187px to its left; 4px below | 0px left of it; 4px below | over it, 187px to its left; 4px below |
| short: 10px from the bottom | 0px right of it; over it, 241px up | 0px right of it; over it, 241px up | 0px right of it; over it, 241px up |
| short: 10px from the left | 0px right of it; over it, 95px up | 0px right of it; over it, 95px up | 0px right of it; over it, 95px up |
| short: 10px from the right | over it, 187px to its left; over it, 95px up | 0px left of it; over it, 95px up | over it, 187px to its left; over it, 95px up |
| short: 150px from the left | over it, 27px to its left; over it, 95px up | 0px right of it; over it, 95px up | over it, 27px to its left; over it, 95px up |
| short: 150px from the right | over it, 47px to its left; over it, 95px up | 0px left of it; over it, 95px up | over it, 47px to its left; over it, 95px up |
| short: bottom left corner | 0px right of it; over it, 241px up | 0px right of it; over it, 241px up | 0px right of it; over it, 241px up |
| short: bottom right corner | over it, 187px to its left; over it, 241px up | 0px left of it; over it, 241px up | over it, 187px to its left; over it, 241px up |
| short: middle | 0px right of it; over it, 95px up | 0px right of it; over it, 95px up | 0px right of it; over it, 95px up |
| short: top right corner | over it, 187px to its left; over it, 5px up | 0px left of it; over it, 5px up | over it, 187px to its left; over it, 5px up |

## Touch, keys, submenus and settings

The first menu of the page, as above.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| phone, forced colors: place at 150px | over it, 47px to its left; 4px below; 100ms of motion | 0px left of it; 4px below; 0ms of motion | over it, 47px to its left; 4px below; 0ms of motion |
| phone, held touch: after a tap on an item | the menu had closed | the menu is closed, 1 items ran | the menu is closed, 1 items ran |
| phone, held touch: after letting go | the menu is closed, 0 items ran | the menu is open, 0 items ran | the menu is open, 0 items ran |
| phone, held touch: place | over it, 47px to its left; 4px below | 0px left of it; 4px below | over it, 47px to its left; 4px below |
| phone, motion on: place at 150px | over it, 47px to its left; 4px below; 100ms of motion | 0px left of it; 4px below; 100ms of motion | over it, 47px to its left; 4px below; 100ms of motion |
| phone, right click: Escape | the menu is closed, the area has focus | the menu is closed, the area has focus | the menu is closed, the area has focus |
| phone, Shift+F10 80px from the right: place | over it, 117px to its left; 4px below | 0px left of it; 4px below | over it, 117px to its left; 4px below |
| phone, Shift+F10: Escape | the menu is closed, the area has focus | the menu is closed, the area has focus | the menu is closed, the area has focus |
| phone, submenu of the menu at 150px: place | beside its item, 21px to 197px of 390px | below its item, 57px to 233px of 390px | beside its item, 22px to 198px of 390px |
| phone, submenu: Arrow Left | More Tools has focus | More Tools has focus | More Tools has focus |
| phone, theme overrides: place at 150px | over it, 47px to its left; 4px below; 100ms of motion | 0px left of it; 4px below; 0ms of motion | over it, 47px to its left; 4px below; 0ms of motion |
| phone, without a script: right click | - | the menu is closed | the menu is closed |
| short, held touch: after a tap on an item | the menu is closed, 2 items ran | the menu is closed, 1 items ran | the menu is closed, 1 items ran |
| short, held touch: after letting go | the menu is open, 1 items ran | the menu is open, 0 items ran | the menu is open, 0 items ran |
| short, held touch: place | over it, 47px to its left; over it, 95px up | 0px left of it; over it, 95px up | over it, 47px to its left; over it, 95px up |
| short, right button held 700ms over the menu, let go | the menu is open, 0 items ran | the menu is open, 0 items ran | the menu is open, 0 items ran |

## Dropdown Menu and Menubar

The page's first trigger, moved near the window's right edge.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| dropdown-menu, desktop, trigger 20px from the right | 4px below, ends 20px from the right | 4px below, ends 20px from the right | 4px below, ends 20px from the right |
| dropdown-menu, phone, trigger 20px from the right | 4px below, ends 20px from the right | 4px below, ends 20px from the right | 4px below, ends 20px from the right |
| menubar, desktop, trigger 20px from the right | 8px below, ends 16px from the right | 8px below, ends 16px from the right | 8px below, ends 16px from the right |
| menubar, phone, trigger 20px from the right | 8px below, ends 16px from the right | 8px below, ends 16px from the right | 8px below, ends 16px from the right |

## Sizes, edges and colors

The menu opened 150px from the right edge. Colors are the bytes Chromium paints.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Item (desktop dark) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none |
| Item (desktop light) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(0, 0, 0); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(10, 10, 10); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(10, 10, 10); fill none; outline none |
| Item (phone dark) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill none; outline none |
| Item (phone light) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(0, 0, 0); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(10, 10, 10); fill none; outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(10, 10, 10); fill none; outline none |
| Item with keyboard focus (desktop dark) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(64, 64, 64); outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(38, 38, 38); outline 2px rgb(115, 115, 115) | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(38, 38, 38); outline 2px rgb(115, 115, 115) |
| Item with keyboard focus (desktop light) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline 2px rgb(161, 161, 161) | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline 2px rgb(161, 161, 161) |
| Item with keyboard focus (phone dark) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(64, 64, 64); outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(38, 38, 38); outline 2px rgb(115, 115, 115) | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(250, 250, 250); fill rgb(38, 38, 38); outline 2px rgb(115, 115, 115) |
| Item with keyboard focus (phone light) | 184×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline none | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline 2px rgb(161, 161, 161) | 182×28px; padding 4px 6px; border none; radius 8px; text 14px/20px rgb(23, 23, 23); fill rgb(245, 245, 245); outline 2px rgb(161, 161, 161) |
| Menu (desktop dark) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none | 192×276px; padding 4px; border 1px rgb(245, 245, 245 / 10%); radius 10px; text 14px/20px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none | 192×276px; padding 4px; border 1px rgb(245, 245, 245 / 10%); radius 10px; text 14px/20px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none |
| Menu (desktop light) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none |
| Menu (phone dark) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none | 192×276px; padding 4px; border 1px rgb(245, 245, 245 / 10%); radius 10px; text 14px/20px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none | 192×276px; padding 4px; border 1px rgb(245, 245, 245 / 10%); radius 10px; text 14px/20px rgb(250, 250, 250); fill rgb(23, 23, 23); outline none |
| Menu (phone light) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none |
| Menu (phone, forced colors) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(0, 0, 0); radius 10px; text 14px/20px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(0, 0, 0); radius 10px; text 14px/20px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none |
| Menu (phone, motion on) | 192×274px; padding 4px; border none; radius 10px; text 16px/24px rgb(0, 0, 0); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 10px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 255, 255); outline none |
| Menu (phone, theme overrides) | 192×274px; padding 4px; border none; radius 0px; text 16px/24px rgb(0, 0, 0); fill rgb(255, 240, 200); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 0px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 240, 200); outline none | 192×276px; padding 4px; border 1px rgb(10, 10, 10 / 10%); radius 0px; text 14px/20px rgb(10, 10, 10); fill rgb(255, 240, 200); outline none |

## The page's HTML, before and after

Without scripts, comments, shown source, file hashes and generated ids: 0 of 5292 tags differ.
