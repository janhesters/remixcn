# Pagination's list beside shadcn's Nova, before and after #1590

Captured 2026-12-24T17:24:18.312Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/pagination, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 2041ad015. After: 0d2e2f601. A dash means that page wasn't measured there.

## At rest

| Where | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | Lead, list height | 32.25px | 32px | 32px |
| desktop light, desktop dark | Lead, list width | 310px | 308px | 308px |
| desktop light, desktop dark | Lead, text around the links | 15px / 26.25px | 15px / 26.25px | 15px / 26.25px |
| all | Lead, space between items | 2px | 2px | 2px |
| desktop light, desktop dark | Lead, first and last link | 100px × 32px, 72px × 32px | 98px × 32px, 72px × 32px | 98px × 32px, 72px × 32px |
| desktop light | Lead, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| desktop light | Lead, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| all | Lead, first arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| all | Lead, last arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| desktop light, phone light | Lead, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(0, 0, 0) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) |
| desktop light, desktop dark | RTL, list height | 32.25px | 32px | 32px |
| desktop light, desktop dark | RTL, list width | 288px | 278px | 278px |
| desktop light, desktop dark | RTL, text around the links | 15px / 26.25px | 15px / 26.25px | 15px / 26.25px |
| all | RTL, space between items | 2px | 2px | 2px |
| desktop light, desktop dark | RTL, first and last link | 79px × 32px, 71px × 32px | 72px × 32px, 68px × 32px | 72px × 32px, 68px × 32px |
| desktop light | RTL, first link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| desktop light | RTL, last link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| all | RTL, first arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| all | RTL, last arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| desktop light, phone light | RTL, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(0, 0, 0) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) |
| desktop light, desktop dark | Simple, list height | 32px | 32px | 32px |
| all | Simple, list width | 168px | 168px | 168px |
| desktop light, desktop dark | Simple, text around the links | 15px / 26.25px | 15px / 26.25px | 15px / 26.25px |
| all | Simple, space between items | 2px | 2px | 2px |
| all | Simple, first and last link | 32px × 32px, 32px × 32px | 32px × 32px, 32px × 32px | 32px × 32px, 32px × 32px |
| desktop light, phone light | Simple, first link | padding 0px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| desktop light, phone light | Simple, last link | padding 0px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| desktop light, phone light | Simple, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(0, 0, 0) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(229, 229, 229); fill rgb(255, 255, 255); text rgb(10, 10, 10) |
| desktop light, desktop dark | With rows, list height | 32.25px | 32px | 32px |
| desktop light, desktop dark | With rows, list width | 174px | 172px | 172px |
| desktop light, desktop dark | With rows, text around the links | 15px / 26.25px | 15px / 26.25px | 15px / 26.25px |
| all | With rows, space between items | 2px | 2px | 2px |
| desktop light, desktop dark | With rows, first and last link | 100px × 32px, 72px × 32px | 98px × 32px, 72px × 32px | 98px × 32px, 72px × 32px |
| desktop light | With rows, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| desktop light | With rows, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| all | With rows, first arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| all | With rows, last arrow | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top | 16px, 7px from its side, 8px from the top |
| desktop dark | Lead, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark | Lead, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark, phone dark | Lead, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) |
| desktop dark | RTL, first link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark | RTL, last link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark, phone dark | RTL, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) |
| desktop dark, phone dark | Simple, first link | padding 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark, phone dark | Simple, last link | padding 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 0px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark, phone dark | Simple, current link | 32px × 32px; padding 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) | 32px × 32px; padding 4px 0px; corners 10px; border 1px rgb(255, 255, 255, 0.15); fill rgb(255, 255, 255, 0.04); text rgb(250, 250, 250) |
| desktop dark | With rows, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| desktop dark | With rows, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone light, phone dark | Lead, list height | 34.08px | 39px | 34.08px |
| phone light, phone dark | Lead, list width | 206px | 206px | 206px |
| phone light, phone dark | Lead, text around the links | 18.9px / 33.075px | 18.9px / 33.075px | 18.9px / 33.075px |
| phone light, phone dark | Lead, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| phone light | Lead, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone light | Lead, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone light, phone dark | RTL, list height | 35.08px | 39px | 34.08px |
| phone light, phone dark | RTL, list width | 206px | 206px | 206px |
| phone light, phone dark | RTL, text around the links | 18.9px / 33.075px | 18.9px / 33.075px | 18.9px / 33.075px |
| phone light, phone dark | RTL, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| phone light | RTL, first link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone light | RTL, last link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone light, phone dark | Simple, list height | 34px | 34px | 34px |
| phone light, phone dark | Simple, text around the links | 18.9px / 33.075px | 18.9px / 33.075px | 18.9px / 33.075px |
| phone light, phone dark | With rows, list height | 34.08px | 39px | 34.08px |
| phone light, phone dark | With rows, list width | 70px | 70px | 70px |
| phone light, phone dark | With rows, text around the links | 18.9px / 33.075px | 18.9px / 33.075px | 18.9px / 33.075px |
| phone light, phone dark | With rows, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| phone light | With rows, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone light | With rows, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(0, 0, 0) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(10, 10, 10) |
| phone dark | Lead, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone dark | Lead, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone dark | RTL, first link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone dark | RTL, last link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone dark | With rows, first link | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 10px 4px 22px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |
| phone dark | With rows, last link | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) | padding 4px 22px 4px 10px; corners 10px; border 1px transparent; fill transparent; text rgb(250, 250, 250) |

## Breakpoint

| Where | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| 320px wide | Lead, list height | 34.08px | 80px | 70.16px |
| 320px wide, 639px wide | Lead, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| 320px wide, 639px wide | Lead, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| 320px wide | RTL, list height | 35.08px | 80px | 70.16px |
| 320px wide, 639px wide | RTL, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| 320px wide, 639px wide | RTL, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| 320px wide, 639px wide | With rows, list height | 34.08px | 39px | 34.08px |
| 320px wide, 639px wide | With rows, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| 320px wide, 639px wide | With rows, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| 639px wide | Lead, list height | 34.08px | 39px | 34.08px |
| 639px wide | RTL, list height | 35.08px | 39px | 34.08px |
| 640px wide | Lead, list height | 33.53px | 32px | 32px |
| 640px wide | Lead, first and last link | 100px × 32px, 72px × 32px | 98px × 32px, 72px × 32px | 98px × 32px, 72px × 32px |
| 640px wide | Lead, words shown | 2 of 2 | 2 of 2 | 2 of 2 |
| 640px wide | RTL, list height | 33.53px | 32px | 32px |
| 640px wide | RTL, first and last link | 79px × 32px, 71px × 32px | 72px × 32px, 68px × 32px | 72px × 32px, 68px × 32px |
| 640px wide | RTL, words shown | 2 of 2 | 2 of 2 | 2 of 2 |
| 640px wide | With rows, list height | 33.53px | 32px | 32px |
| 640px wide | With rows, first and last link | 100px × 32px, 72px × 32px | 98px × 32px, 72px × 32px | 98px × 32px, 72px × 32px |
| 640px wide | With rows, words shown | 2 of 2 | 2 of 2 | 2 of 2 |

## Other settings on a phone

| Where | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Inter on every page, forced colors, more contrast, reduced motion | Lead, list height | 34.08px | 39px | 34.08px |
| Inter on every page, Inter, 16px / 24px around the links, forced colors, more contrast, reduced motion | Lead, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| Inter on every page, Inter, --spacing 5px, Inter, --text-sm 20px, Inter, 16px / 24px around the links, Inter, text at 200%, forced colors, more contrast, reduced motion | Lead, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| Inter on every page | RTL, list height | 34.08px | 39px | 34.08px |
| Inter on every page, Inter, 16px / 24px around the links, forced colors, more contrast, reduced motion | RTL, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| Inter on every page, Inter, --spacing 5px, Inter, --text-sm 20px, Inter, 16px / 24px around the links, Inter, text at 200%, forced colors, more contrast, reduced motion | RTL, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| Inter on every page, forced colors, more contrast, reduced motion | With rows, list height | 34.08px | 39px | 34.08px |
| Inter on every page, Inter, 16px / 24px around the links, forced colors, more contrast, reduced motion | With rows, first and last link | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| Inter on every page, Inter, --spacing 5px, Inter, --text-sm 20px, Inter, 16px / 24px around the links, Inter, text at 200%, forced colors, more contrast, reduced motion | With rows, words shown | 0 of 2 | 0 of 2 | 0 of 2 |
| Inter, --spacing 5px | Lead, list height | 40.08px | 43px | 40px |
| Inter, --spacing 5px | Lead, first and last link | 42px × 40px, 42px × 40px | 38px × 40px, 38px × 40px | 38px × 40px, 38px × 40px |
| Inter, --spacing 5px | RTL, list height | 40.08px | 43px | 40px |
| Inter, --spacing 5px | RTL, first and last link | 42px × 40px, 42px × 40px | 38px × 40px, 38px × 40px | 38px × 40px, 38px × 40px |
| Inter, --spacing 5px | With rows, list height | 40.08px | 43px | 40px |
| Inter, --spacing 5px | With rows, first and last link | 42px × 40px, 42px × 40px | 38px × 40px, 38px × 40px | 38px × 40px, 38px × 40px |
| Inter, --text-sm 20px | Lead, list height | 34.08px | 42.58px | 38.58px |
| Inter, --text-sm 20px | Lead, first and last link | 34px × 32px, 34px × 32px | 34px × 38.58px, 34px × 38.58px | 34px × 38.58px, 34px × 38.58px |
| Inter, --text-sm 20px | RTL, list height | 34.08px | 42.58px | 38.58px |
| Inter, --text-sm 20px | RTL, first and last link | 34px × 32px, 34px × 32px | 34px × 38.58px, 34px × 38.58px | 34px × 38.58px, 34px × 38.58px |
| Inter, --text-sm 20px | With rows, list height | 34.08px | 42.58px | 38.58px |
| Inter, --text-sm 20px | With rows, first and last link | 34px × 32px, 34px × 32px | 34px × 38.58px, 34px × 38.58px | 34px × 38.58px, 34px × 38.58px |
| Inter, 16px / 24px around the links | Lead, list height | 32px | 34px | 32px |
| Inter, 16px / 24px around the links | RTL, list height | 32px | 34px | 32px |
| Inter, 16px / 24px around the links | With rows, list height | 32px | 34px | 32px |
| Inter, text at 200% | Lead, list height | 69px | 235px | 213.14px |
| Inter, text at 200% | Lead, first and last link | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px |
| Inter, text at 200% | RTL, list height | 69px | 235px | 213.14px |
| Inter, text at 200% | RTL, first and last link | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px |
| Inter, text at 200% | With rows, list height | 67.14px | 79px | 67.14px |
| Inter, text at 200% | With rows, first and last link | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px | 66px × 64px, 66px × 64px |
| forced colors, more contrast, reduced motion | RTL, list height | 35.08px | 39px | 34.08px |
| without a script | Lead, list height | - | 39px | 34.08px |
| without a script | Lead, first and last link | - | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| without a script | Lead, words shown | - | 0 of 2 | 0 of 2 |
| without a script | RTL, list height | - | 39px | 34.08px |
| without a script | RTL, first and last link | - | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| without a script | RTL, words shown | - | 0 of 2 | 0 of 2 |
| without a script | With rows, list height | - | 39px | 34.08px |
| without a script | With rows, first and last link | - | 34px × 32px, 34px × 32px | 34px × 32px, 34px × 32px |
| without a script | With rows, words shown | - | 0 of 2 | 0 of 2 |

## Hover and focus

| Where | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light | Lead, last link hovered | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(0, 0, 0) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) |
| all | Lead, focused link | no outline, a shadow ring | 2px outline | 2px outline |
| desktop light, desktop dark | Lead, list height while focused | 32.25px | 32px | 32px |
| all | Lead, Tab order | Go to previous page → 1 → 2 → 3 → Go to next page | Go to previous page → 1 → 2 → 3 → Go to next page | Go to previous page → 1 → 2 → 3 → Go to next page |
| desktop light | RTL, last link hovered | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(0, 0, 0) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) |
| all | RTL, focused link | no outline, a shadow ring | 2px outline | 2px outline |
| desktop light, desktop dark | RTL, list height while focused | 32.25px | 32px | 32px |
| all | RTL, Tab order | Go to previous page → ١ → ٢ → ٣ → Go to next page | السابق → ١ → ٢ → ٣ → التالي | السابق → ١ → ٢ → ٣ → التالي |
| desktop light | With rows, last link hovered | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(0, 0, 0) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(245, 245, 245); text rgb(10, 10, 10) |
| all | With rows, focused link | no outline, a shadow ring | 2px outline | 2px outline |
| desktop light, desktop dark | With rows, list height while focused | 32.25px | 32px | 32px |
| all | With rows, Tab order | Go to previous page → Go to next page | Go to next page | Go to next page |
| desktop light, desktop dark | With rows, list height while open | 32.25px | 32px | 32px |
| desktop dark | Lead, last link hovered | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) |
| desktop dark | RTL, last link hovered | padding 0px 10px 0px 6px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 10px 4px 28px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) |
| desktop dark | With rows, last link hovered | padding 0px 6px 0px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) | padding 4px 28px 4px 10px; corners 10px; border 1px transparent; fill rgb(38, 38, 38, 0.50); text rgb(250, 250, 250) |
| phone light, phone dark | Lead, list height while focused | 34.08px | 39px | 34.08px |
| phone light, phone dark | RTL, list height while focused | 35.08px | 39px | 34.08px |
| phone light, phone dark | With rows, list height while focused | 34.08px | 39px | 34.08px |
| phone light, phone dark | With rows, list height while open | 34.08px | 39px | 34.08px |

## Presses and names

| Where | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | Lead, first and last link take a press | its whole box, its whole box | its whole box, its whole box | its whole box, its whole box |
| all | Lead, names | Go to previous page, 1, 2, 3, Go to next page | Go to previous page, 1, 2, 3, Go to next page | Go to previous page, 1, 2, 3, Go to next page |
| desktop light, desktop dark | Lead, click 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
| all | RTL, first and last link take a press | its whole box, its whole box | its whole box, its whole box | its whole box, its whole box |
| all | RTL, names | Go to previous page, ١, ٢, ٣, Go to next page | السابق, ١, ٢, ٣, التالي | السابق, ١, ٢, ٣, التالي |
| desktop light, desktop dark | RTL, click 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
| all | With rows, first and last link take a press | its whole box, its whole box | its whole box, its whole box | its whole box, its whole box |
| all | With rows, names | Go to previous page, Go to next page | Go to previous page, Go to next page | Go to previous page, Go to next page |
| desktop light, desktop dark | With rows, click 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
| phone light, phone dark | Lead, tap 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
| phone light, phone dark | RTL, tap 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
| phone light, phone dark | With rows, tap 1px inside the last link | top taken, bottom taken | top taken, bottom taken | top taken, bottom taken |
