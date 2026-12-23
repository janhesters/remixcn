# Accordion, Tabs and the menus beside shadcn's Nova

Captured 2026-12-23T13:24:58.496Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 50ad1aae5. After: bb8444bd2.

## Accordion steps

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Disabled: Tab twice from the first question | Premium feature information (disabled), How do I update my email address? | How do I update my email address?, View Code | Premium feature information (disabled), How do I update my email address? |
| Disabled: Enter, Space and a click on the disabled question | stays closed | stays closed | stays closed |
| Disabled, without JavaScript | aria-disabled only | natively disabled | natively disabled |

## Tabs steps

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Disabled: Arrow Right from Home | Disabled (disabled) | Home | Disabled (disabled) |
| Disabled: Enter and a click on the disabled tab | Home stays selected | Home stays selected | Home stays selected |
| Vertical: Arrow Right from Account | Password | Account | Password |
| Vertical: Arrow Down from Account | Account | Password | Password |
| Lead: a click 1px inside the list's top edge | does nothing | does nothing | selects the tab |
| Lead: a click 1px inside the list's bottom edge | selects the tab | does nothing | selects the tab |
| Lead: a tap 1px inside the list's top edge | selects the tab | selects the tab | selects the tab |
| Lead: a tap 1px inside the list's bottom edge | selects the tab | selects the tab | selects the tab |
| Disabled, without JavaScript | aria-disabled only | natively disabled | natively disabled |

## Menubar steps

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| File open: Arrow Down three times | New Window, New Incognito Window (disabled), Share | New Window, Share, Print... | New Window, New Incognito Window (disabled), Share |
| File open: Arrow Right | the menu itself | Undo | the menu itself |
| Then Arrow Down | Undo | Redo | Undo |
| Lead: the disabled item, by Arrow Down | New Incognito Window (disabled), Enter does nothing | never reached | New Incognito Window (disabled), Enter does nothing |
| Lead: a submenu closed by Arrow Left, the pointer still on its trigger | stays closed | stays open | stays closed |
| Radio: a click on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Radio: Enter on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Radio: a tap on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |

## Dropdown Menu steps

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead: the disabled item, by Arrow Down | API (disabled), Enter does nothing | never reached | API (disabled), Enter does nothing |
| Lead: a submenu closed by Arrow Left, the pointer still on its trigger | stays closed | stays open | stays closed |
| Radio: a click on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Radio: Enter on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Radio: a tap on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |

## Context Menu steps

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead: the disabled item, by Arrow Down | Forward (disabled), Enter does nothing | never reached | Forward (disabled), Enter does nothing |
| Lead: a submenu closed by Arrow Left, the pointer still on its trigger | stays closed | stays open | stays closed |
| Radio: a click on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Radio: Enter on another choice | the menu stays, the choice is checked | the menu stays, the choice is checked | the menu stays, the choice is checked |
| Shift+F10 on the focused area: the menu’s corner from its middle | 0px right, 4px down | -160px right, -190px down | 0px right, 4px down |
| A held touch: the menu’s corner from the finger | 10px right, 4px down | 0px right, 4px down | 10px right, 4px down |

## Accordion, desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Borders, its frame, size | 384 × 220px | 384 × 220px | 384 × 220px |
| Borders, its frame, padding | 0px | 0px 16px | 0px |
| Borders, its frame, border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Borders, its frame, corner | 10px | 10px | 10px |
| Borders, trigger, height | 42px | 42px | 42px |
| Borders, trigger, padding | 10px 0px | 10px 32px 10px 0px | 10px 32px 10px 0px |
| Borders, trigger, color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Borders, trigger, cursor | default | pointer | default |
| Borders, trigger, motion | 0.15s | none | 0.15s |
| Borders, open panel, height | 90px | 90px | 90px |
| RTL, chevron, height | 16px | 16px | 16px |
| Disabled, after one Tab: the disabled trigger, ring | 3px shadow | none | outline |
| Disabled, after one Tab: the disabled trigger, cursor | default | default | default |

## Accordion, desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Borders, its frame, size | 384 × 220px | 384 × 220px | 384 × 220px |
| Borders, its frame, padding | 0px | 0px 16px | 0px |
| Borders, its frame, border | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) |
| Borders, its frame, corner | 10px | 10px | 10px |
| Borders, trigger, height | 42px | 42px | 42px |
| Borders, trigger, padding | 10px 0px | 10px 32px 10px 0px | 10px 32px 10px 0px |
| Borders, trigger, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Borders, trigger, cursor | default | pointer | default |
| Borders, trigger, motion | 0.15s | none | 0.15s |
| Borders, open panel, height | 90px | 90px | 90px |
| RTL, chevron, height | 16px | 16px | 16px |
| Disabled, after one Tab: the disabled trigger, ring | 3px shadow | none | outline |
| Disabled, after one Tab: the disabled trigger, cursor | default | default | default |

## Accordion, phone light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Borders, its frame, size | 260 × 300px | 308 × 240px | 308 × 240px |
| Borders, its frame, padding | 0px | 0px 16px | 0px |
| Borders, its frame, border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Borders, its frame, corner | 10px | 10px | 10px |
| Borders, trigger, height | 42px | 42px | 42px |
| Borders, trigger, padding | 10px 0px | 10px 32px 10px 0px | 10px 32px 10px 0px |
| Borders, trigger, color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Borders, trigger, cursor | default | pointer | default |
| Borders, trigger, motion | 0.15s | none | 0.15s |
| Borders, open panel, height | 150px | 110px | 110px |
| RTL, chevron, height | 16px | 16px | 16px |
| Disabled, after one Tab: the disabled trigger, ring | 3px shadow | none | outline |
| Disabled, after one Tab: the disabled trigger, cursor | default | default | default |

## Accordion, phone dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Borders, its frame, size | 260 × 300px | 308 × 240px | 308 × 240px |
| Borders, its frame, padding | 0px | 0px 16px | 0px |
| Borders, its frame, border | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) |
| Borders, its frame, corner | 10px | 10px | 10px |
| Borders, trigger, height | 42px | 42px | 42px |
| Borders, trigger, padding | 10px 0px | 10px 32px 10px 0px | 10px 32px 10px 0px |
| Borders, trigger, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Borders, trigger, cursor | default | pointer | default |
| Borders, trigger, motion | 0.15s | none | 0.15s |
| Borders, open panel, height | 150px | 110px | 110px |
| RTL, chevron, height | 16px | 16px | 16px |
| Disabled, after one Tab: the disabled trigger, ring | 3px shadow | none | outline |
| Disabled, after one Tab: the disabled trigger, cursor | default | default | default |

## Tabs, desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead, list, height | 32px | 32px | 32px |
| Lead, list, padding | 3px | 3px | 3px |
| Lead, list, background | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Lead, selected tab, height | 25px | 26px | 25px |
| Lead, selected tab, padding | 2px 6px | 2px 6px | 2px 6px |
| Lead, selected tab, corner | 8px | 8px | 8px |
| Lead, selected tab, color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Lead, other tab, height | 25px | 26px | 25px |
| Lead, other tab, color | rgb(0, 0, 0, 0.6) | rgb(10, 10, 10, 0.6) | rgb(10, 10, 10, 0.6) |
| Lead, other tab, cursor | default | pointer | default |
| Lead, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Lead, open panel, height | 134px | 136px | 136px |
| Vertical, tab, size | 101 × 26px | 90.3 × 26px | 90.3 × 26px |
| Vertical, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 1px 3px 0px 4px |
| RTL, other tab, target past its box | 4px 0px 4px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Disabled, after Arrow Right: the disabled tab, ring | outline | none | outline |
| Disabled, after Arrow Right: the disabled tab, cursor | default | default | default |

## Tabs, desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead, list, height | 32px | 32px | 32px |
| Lead, list, padding | 3px | 3px | 3px |
| Lead, list, background | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Lead, selected tab, height | 25px | 26px | 25px |
| Lead, selected tab, padding | 2px 6px | 2px 6px | 2px 6px |
| Lead, selected tab, corner | 8px | 8px | 8px |
| Lead, selected tab, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Lead, other tab, height | 25px | 26px | 25px |
| Lead, other tab, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Lead, other tab, cursor | default | pointer | default |
| Lead, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Lead, open panel, height | 134px | 136px | 136px |
| Vertical, tab, size | 101 × 26px | 90.3 × 26px | 90.3 × 26px |
| Vertical, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 1px 3px 0px 4px |
| RTL, other tab, target past its box | 4px 0px 4px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Disabled, after Arrow Right: the disabled tab, ring | outline | none | outline |
| Disabled, after Arrow Right: the disabled tab, cursor | default | default | default |

## Tabs, phone light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead, list, height | 32px | 32px | 32px |
| Lead, list, padding | 3px | 3px | 3px |
| Lead, list, background | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Lead, selected tab, height | 25px | 26px | 25px |
| Lead, selected tab, padding | 2px 6px | 2px 6px | 2px 6px |
| Lead, selected tab, corner | 8px | 8px | 8px |
| Lead, selected tab, color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Lead, other tab, height | 25px | 26px | 25px |
| Lead, other tab, color | rgb(0, 0, 0, 0.6) | rgb(10, 10, 10, 0.6) | rgb(10, 10, 10, 0.6) |
| Lead, other tab, cursor | default | pointer | default |
| Lead, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Lead, open panel, height | 174px | 176px | 176px |
| Vertical, tab, size | 101 × 26px | 90.3 × 26px | 90.3 × 26px |
| Vertical, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 1px 3px 0px 4px |
| RTL, other tab, target past its box | 4px 0px 4px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Disabled, after Arrow Right: the disabled tab, ring | outline | none | outline |
| Disabled, after Arrow Right: the disabled tab, cursor | default | default | default |

## Tabs, phone dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Lead, list, height | 32px | 32px | 32px |
| Lead, list, padding | 3px | 3px | 3px |
| Lead, list, background | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Lead, selected tab, height | 25px | 26px | 25px |
| Lead, selected tab, padding | 2px 6px | 2px 6px | 2px 6px |
| Lead, selected tab, corner | 8px | 8px | 8px |
| Lead, selected tab, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Lead, other tab, height | 25px | 26px | 25px |
| Lead, other tab, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Lead, other tab, cursor | default | pointer | default |
| Lead, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Lead, open panel, height | 174px | 176px | 176px |
| Vertical, tab, size | 101 × 26px | 90.3 × 26px | 90.3 × 26px |
| Vertical, other tab, target past its box | 1px 0px 0px 1px | 1px 0px 0px 1px | 1px 3px 0px 4px |
| RTL, other tab, target past its box | 4px 0px 4px 1px | 1px 0px 0px 1px | 4px 0px 4px 1px |
| Disabled, after Arrow Right: the disabled tab, ring | outline | none | outline |
| Disabled, after Arrow Right: the disabled tab, cursor | default | default | default |

## Menubar, desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| RTL, trigger, height | 24px | 28px | 24px |
| Bar, height | 32px | 38px | 32px |
| Bar, padding | 3px | 4px | 3px |
| Bar, gap | 2px | 4px | 2px |
| Bar, background | none | rgb(255, 255, 255) | none |
| Bar, border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Bar, corner | 10px | 10px | 10px |
| Bar, shadow | none | drawn | none |
| Trigger, height | 24px | 28px | 24px |
| Trigger, padding | 2px 6px | 4px 8px | 2px 6px |
| Trigger, corner | 6px | 8px | 6px |
| Popup, size | 144 × 186px | 164.4 × 168px | 144 × 188px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 128 × 92px | 96 × 94px | 128 × 94px |

## Menubar, desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| RTL, trigger, height | 24px | 28px | 24px |
| Bar, height | 32px | 38px | 32px |
| Bar, padding | 3px | 4px | 3px |
| Bar, gap | 2px | 4px | 2px |
| Bar, background | none | rgb(10, 10, 10) | none |
| Bar, border | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) |
| Bar, corner | 10px | 10px | 10px |
| Bar, shadow | none | drawn | none |
| Trigger, height | 24px | 28px | 24px |
| Trigger, padding | 2px 6px | 4px 8px | 2px 6px |
| Trigger, corner | 6px | 8px | 6px |
| Popup, size | 144 × 186px | 164.4 × 168px | 144 × 188px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 128 × 92px | 96 × 94px | 128 × 94px |

## Menubar, phone light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| RTL, trigger, height | 24px | 28px | 24px |
| Bar, height | 32px | 38px | 32px |
| Bar, padding | 3px | 4px | 3px |
| Bar, gap | 2px | 4px | 2px |
| Bar, background | none | rgb(255, 255, 255) | none |
| Bar, border | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Bar, corner | 10px | 10px | 10px |
| Bar, shadow | none | drawn | none |
| Trigger, height | 24px | 28px | 24px |
| Trigger, padding | 2px 6px | 4px 8px | 2px 6px |
| Trigger, corner | 6px | 8px | 6px |
| Popup, size | 144 × 186px | 164.4 × 168px | 144 × 188px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 128 × 92px | 96 × 94px | 128 × 94px |

## Menubar, phone dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| RTL, trigger, height | 24px | 28px | 24px |
| Bar, height | 32px | 38px | 32px |
| Bar, padding | 3px | 4px | 3px |
| Bar, gap | 2px | 4px | 2px |
| Bar, background | none | rgb(10, 10, 10) | none |
| Bar, border | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) | 1px rgb(245, 255, 255, 0.1) |
| Bar, corner | 10px | 10px | 10px |
| Bar, shadow | none | drawn | none |
| Trigger, height | 24px | 28px | 24px |
| Trigger, padding | 2px 6px | 4px 8px | 2px 6px |
| Trigger, corner | 6px | 8px | 6px |
| Popup, size | 144 × 186px | 164.4 × 168px | 144 × 188px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 128 × 92px | 96 × 94px | 128 × 94px |

## Dropdown Menu, desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 160 × 339px | 160 × 341px | 160 × 341px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 96 × 101px | 96 × 103px | 96 × 103px |

## Dropdown Menu, desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 160 × 339px | 160 × 341px | 160 × 341px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 96 × 101px | 96 × 103px | 96 × 103px |

## Dropdown Menu, phone light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 160 × 339px | 160 × 341px | 160 × 341px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 96 × 101px | 96 × 103px | 96 × 103px |

## Dropdown Menu, phone dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 160 × 339px | 160 × 341px | 160 × 341px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 96 × 101px | 96 × 103px | 96 × 103px |

## Context Menu, desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 192 × 274px | 192 × 276px | 192 × 276px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 176 × 166px | 176 × 168px | 176 × 168px |

## Context Menu, desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 192 × 274px | 192 × 276px | 192 × 276px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 176 × 166px | 176 × 168px | 176 × 168px |

## Context Menu, phone light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 192 × 274px | 192 × 276px | 192 × 276px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(245, 245, 245) | none | rgb(245, 245, 245) |
| Disabled item, after the arrows, color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| Submenu, size | 176 × 166px | 176 × 168px | 176 × 168px |

## Context Menu, phone dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Popup, size | 192 × 274px | 192 × 276px | 192 × 276px |
| Popup, padding | 4px | 4px | 4px |
| Popup, corner | 10px | 10px | 10px |
| Popup, background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Shortcut, padding | 0px | 0px 0px 0px 8px | 0px |
| Shortcut, color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| Submenu trigger, height | 28px | 28px | 28px |
| Submenu trigger, padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Submenu trigger, chevron from the row’s end | 6px | 6px | 6px |
| Disabled item, after the arrows, background | rgb(64, 64, 64) | none | rgb(38, 38, 38) |
| Disabled item, after the arrows, color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Submenu, size | 176 × 166px | 176 × 168px | 176 × 168px |

## Forced colors

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Accordion, the disabled trigger after one Tab, ring | outline | none | outline |
| Accordion, the disabled trigger after one Tab, motion | none | none | 0.15s |
| Accordion, the disabled trigger after one Tab, color | rgb(0, 0, 0) | rgb(96, 0, 0) | rgb(96, 0, 0) |
| Tabs, the disabled tab after Arrow Right, ring | outline | none | outline |
| Tabs, the disabled tab after Arrow Right, motion | 0.15s | 0.15s | 0.15s |
| Tabs, the disabled tab after Arrow Right, color | rgb(0, 0, 0) | rgb(96, 0, 0) | rgb(96, 0, 0) |

## Reduced motion

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Accordion, the disabled trigger after one Tab, ring | 3px shadow | none | outline |
| Accordion, the disabled trigger after one Tab, motion | 0.15s | none | none |
| Accordion, the disabled trigger after one Tab, color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Tabs, the disabled tab after Arrow Right, ring | outline | none | outline |
| Tabs, the disabled tab after Arrow Right, motion | 0.15s | none | none |
| Tabs, the disabled tab after Arrow Right, color | rgb(0, 0, 0, 0.6) | rgb(10, 10, 10, 0.6) | rgb(10, 10, 10, 0.6) |
