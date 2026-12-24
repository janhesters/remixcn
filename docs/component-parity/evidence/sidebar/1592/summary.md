# Following Sidebar 01's current link, beside shadcn's Nova, before and after #1592

Captured 2026-12-24T15:30:52.044Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/sidebar-01?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a14838045. After: 77350180e.

## What a press does

The link is Data Fetching, the current page, whose `href` is `#`. Each cell names what has focus once the press has settled.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Back after them | the address without #; Data Fetching has focus | the address without #; Data Fetching has focus | the address without #; Data Fetching has focus |
| click: focus after the first press | Data Fetching | Data Fetching | Data Fetching |
| click: focus after the second press | Data Fetching | the page | Data Fetching |
| click: focus after the third press | Data Fetching | the page | Data Fetching |
| click: Tab after that | Rendering | Documentationv1.0.1 | Rendering |
| Ctrl and click after them | opens a tab; Data Fetching has focus here | opens a tab; Data Fetching has focus here | opens a tab; Data Fetching has focus here |
| Enter, forced colors: mark on the link after the second press | a 2px outline, 2px away | none: focus is elsewhere | a 2px outline, 2px away |
| Enter, motion on: focus after the first press | Data Fetching | Data Fetching | Data Fetching |
| Enter, motion on: focus after the second press | Data Fetching | the page | Data Fetching |
| Enter, motion on: focus after the third press | Data Fetching | the page | Data Fetching |
| Enter, motion on: Tab after that | Rendering | Documentationv1.0.1 | Rendering |
| Enter, no script: focus after the first press | no page | Data Fetching | Data Fetching |
| Enter, no script: focus after the second press | - | Data Fetching | Data Fetching |
| Enter, no script: focus after the third press | - | Data Fetching | Data Fetching |
| Enter, no script: Tab after that | - | Rendering | Rendering |
| Enter: focus after the first press | Data Fetching | Data Fetching | Data Fetching |
| Enter: focus after the second press | Data Fetching | the page | Data Fetching |
| Enter: focus after the third press | Data Fetching | the page | Data Fetching |
| Enter: Tab after that | Rendering | Documentationv1.0.1 | Rendering |
| Phone, Enter: the first press | the drawer stays open; Data Fetching has focus | the drawer closes; Toggle Sidebar has focus | the drawer closes; Toggle Sidebar has focus |
| Phone, Enter: the second press | the drawer stays open; Data Fetching has focus | the drawer closes; the page has focus | the drawer closes; Toggle Sidebar has focus |
| Phone, tap: the first press | the drawer stays open; Data Fetching has focus | the drawer closes; Toggle Sidebar has focus | the drawer closes; Toggle Sidebar has focus |
| Phone, tap: the second press | the drawer stays open; Data Fetching has focus | the drawer closes; the page has focus | the drawer closes; Toggle Sidebar has focus |
| Two presses: history entries added | 1 | 1 | 1 |

## Sizes, edges and colors

Boxes are in the window. Desktop is 1280×800, mobile 390×844 with the drawer open. Colors are the bytes Chromium paints.

| What | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Data Fetching (desktop dark) | 239×32px at 8, 288; padding 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) | 239×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) | 239×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) |
| Data Fetching (desktop light) | 239×32px at 8, 288; padding 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) | 239×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) | 239×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) |
| Data Fetching (mobile dark) | 271×32px at 8, 288; padding 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) | 271×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) | 271×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(250, 250, 250); fill rgb(38, 38, 38) |
| Data Fetching (mobile light) | 271×32px at 8, 288; padding 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) | 271×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) | 271×32px at 8, 288; padding 6px 8px; border 0px; radius 8px; text 14px/20px 500 rgb(23, 23, 23); fill rgb(245, 245, 245) |
| Mark on the link after the second Enter (desktop dark) | a 2px shadow | none: focus is elsewhere | a 2px outline, 2px away |
| Mark on the link after the second Enter (desktop light) | a 2px shadow | none: focus is elsewhere | a 2px outline, 2px away |
| Rendering (desktop dark) | 239×32px at 8, 320; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 239×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 239×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none |
| Rendering (desktop light) | 239×32px at 8, 320; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 239×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 239×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none |
| Rendering (mobile dark) | 271×32px at 8, 320; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 271×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 271×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none |
| Rendering (mobile light) | 271×32px at 8, 320; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 271×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 271×32px at 8, 320; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none |
| Search field (desktop dark) | 223×32px at 16, 64; padding 4px 10px 4px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 14px/20px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) | 223×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 14px/20px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) | 223×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 14px/20px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) |
| Search field (desktop light) | 223×32px at 16, 64; padding 4px 10px 4px 32px; border 1px rgb(229, 229, 229); radius 10px; text 14px/20px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) | 223×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(229, 229, 229); radius 10px; text 14px/20px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) | 223×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(229, 229, 229); radius 10px; text 14px/20px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) |
| Search field (mobile dark) | 255×32px at 16, 64; padding 4px 10px 4px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 16px/24px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) | 255×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 16px/24px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) | 255×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(255, 255, 255 / 15%); radius 10px; text 16px/24px 400 rgb(250, 250, 250); fill rgb(255, 255, 255 / 4%) |
| Search field (mobile light) | 255×32px at 16, 64; padding 4px 10px 4px 32px; border 1px rgb(229, 229, 229); radius 10px; text 16px/24px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) | 255×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(229, 229, 229); radius 10px; text 16px/24px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) | 255×32px at 16, 64; padding 0px 10px 0px 32px; border 1px rgb(229, 229, 229); radius 10px; text 16px/24px 400 rgb(10, 10, 10); fill rgb(255, 255, 255) |
| Section (desktop dark) | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(250, 250, 250); fill none | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(250, 250, 250); fill none | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(250, 250, 250); fill none |
| Section (desktop light) | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(10, 10, 10); fill none | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(10, 10, 10); fill none | 255×432px at 0, 216; padding 8px; border 0px; radius 0px; text 16px/24px 400 rgb(10, 10, 10); fill none |
| Section (mobile dark) | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(250, 250, 250); fill none | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(250, 250, 250); fill none | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(250, 250, 250); fill none |
| Section (mobile light) | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(10, 10, 10); fill none | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(10, 10, 10); fill none | 287×432px at 0, 216; padding 8px; border 0px; radius 0px; text 14px/20px 400 rgb(10, 10, 10); fill none |
| Version switcher (desktop dark) | 239×48px at 8, 8; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 239×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 239×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none |
| Version switcher (desktop light) | 239×48px at 8, 8; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 239×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 239×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none |
| Version switcher (mobile dark) | 271×48px at 8, 8; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill none | 271×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill rgb(38, 38, 38) | 271×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(250, 250, 250); fill rgb(38, 38, 38) |
| Version switcher (mobile light) | 271×48px at 8, 8; padding 8px; border 0px; radius 8px; text 14px/20px 400 rgb(10, 10, 10); fill none | 271×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(23, 23, 23); fill rgb(245, 245, 245) | 271×48px at 8, 8; padding 6px 8px; border 0px; radius 8px; text 14px/20px 400 rgb(23, 23, 23); fill rgb(245, 245, 245) |

## The page's HTML, before and after

Each tag of the server's page that differs between the builds, without scripts, comments, file hashes and generated ids:

- `25 × <a>: added data-rmx-reset-focus="manual", removed nothing`
