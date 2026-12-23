# Menus and tab lists on every page #1488's rows list

Captured 2026-12-23T13:51:09.402Z in Chromium 156.0.8078.4, headless, at 1280×800 in light. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 50ad1aae5. After: 45665fb9b.

Up to five menus on each page, in the order of its examples. A page shows every different value it has.

## Popup width

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| avatar | 128px | 128px | 128px |
| breadcrumb | 128px | 128px | 128px |
| button | 160px | 160px | 160px |
| button-group | 160px, 176px | 160px, 176px | 160px, 176px |
| context-menu | 144px, 192px | 128px, 192px | 144px, 192px |
| data-table | 176px | 176px | 176px |
| dropdown-menu | 128px, 160px | 128px, 160px | 128px, 160px |
| input-group | 128px | 128px | 128px |
| item | 192px | 192px | 192px |
| menubar | 144px, 176px, 256px | 128px, 164px, 176px, 256px | 144px, 176px, 256px |
| message-scroller | 176px, 256px | 176px, 256px | 176px, 256px |
| sidebar | 192px, 224px | 192px, 224px | 192px, 224px |
| table | 128px | 128px | 128px |

## Popup minimum width

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| avatar | 128px | 128px | 128px |
| breadcrumb | 128px | 128px | 128px |
| button | 128px | 128px | 128px |
| button-group | 128px | 128px | 128px |
| context-menu | 144px | 128px | 144px |
| data-table | 128px | 176px | 176px |
| dropdown-menu | 128px | 128px | 128px |
| input-group | 128px | 128px | 128px |
| item | 128px | 192px | 192px |
| menubar | 144px | 128px | 144px |
| message-scroller | 128px | 128px | 128px |
| sidebar | 128px, 224px | 128px, 224px | 128px, 224px |
| table | 128px | 128px | 128px |

## Shortcut padding

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| context-menu | 0px | 8px | 0px |
| dropdown-menu | 0px | 8px | 0px |
| menubar | 0px | 8px | 0px |
| sidebar | 0px | 8px | 0px |

## Disabled items by Arrow Down

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| context-menu | reached | skipped | reached |
| dropdown-menu | reached | skipped | reached |
| menubar | reached | skipped | reached |
| table | none here | skipped | reached |

## Choosing a radio item

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| button | keeps the menu open | closes the menu | keeps the menu open |
| button-group | keeps the menu open | closes the menu | keeps the menu open |
| context-menu | keeps the menu open | keeps the menu open | keeps the menu open |
| menubar | keeps the menu open | keeps the menu open | keeps the menu open |
| sidebar | none here | closes the menu | closes the menu |

## Submenu after Arrow Left, pointer resting

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| button | stays closed | opens again | stays closed |
| button-group | opens again, stays closed | opens again | opens again, stays closed |
| context-menu | stays closed | opens again | stays closed |
| dropdown-menu | stays closed | opens again | stays closed |
| menubar | stays closed | opens again | stays closed |

## Tab height

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| code-block | 25px | 26px | 25px |
| collapsible | 25px | 26px | 25px |
| message-scroller | 25px | 26px | 25px |
| tabs | 25px, 26px | 22px, 26px | 22px, 25px, 26px |

## Tab cursor

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| code-block | default | pointer | default |
| collapsible | default | pointer | default |
| message-scroller | default | pointer | default |
| tabs | default | pointer | default |
