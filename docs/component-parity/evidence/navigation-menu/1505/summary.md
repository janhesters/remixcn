# Navigation Menu beside shadcn's Nova

Captured 2026-12-23T16:20:16.366Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 92ce8d3ba. After: 2ccabca0a.

Each keyboard step gives what holds focus, and where it matters the button whose panel is open.

## Keyboard, in the list

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Enter on Getting started | Introduction; open: Getting started | Getting started; open: Getting started | Introduction; open: Getting started |
| Space on Getting started | Introduction; open: Getting started | Getting started; open: Getting started | Introduction; open: Getting started |
| ArrowDown on Getting started | Introduction; open: Getting started | Introduction; open: Getting started | Introduction; open: Getting started |
| Then Shift+Tab | Getting started; open: Getting started | Getting started; open: Getting started | Getting started; open: Getting started |
| Then Enter | Getting started; open: none | Getting started; open: none | Getting started; open: none |
| Arrow Right four times from Getting started | Components, With Icon, Docs, Docs | Components, With Icon, Docs, Getting started | Components, With Icon, Docs, Docs |
| Arrow Left from Getting started | Getting started | Docs | Getting started |
| End, then Home | Getting started, Getting started | Docs, Getting started | Docs, Getting started |
| Arabic: Arrow Right from the first button | البدء | الوثائق | البدء |
| Arabic: Arrow Left four times | المكونات, مع أيقونة, الوثائق, الوثائق | المكونات, مع أيقونة, الوثائق, البدء | المكونات, مع أيقونة, الوثائق, الوثائق |

## Keyboard, in a panel

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| In a panel: Arrow Down three times | Installation, Typography, Introduction | Installation, Typography, Typography | Installation, Typography, Introduction |
| Escape in a panel | Getting started; open: none | Getting started; open: none | Getting started; open: none |
| In a panel: Tab three times | Installation, Typography, Components | Installation, Typography, Components | Installation, Typography, Components |
| The open panel after that | Getting started | none | Getting started |
| Panel open, Arrow Right to the next button | Components; open: Getting started | Components; open: none | Components; open: Getting started |

## Mouse, at 1280×800

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| The pointer rests on Getting started | Getting started | Getting started | Getting started |
| Then a click | Getting started; open: none | Getting started; open: Getting started | Getting started; open: Getting started |
| The pointer moves on to Components | Components | Components | Components |
| The pointer leaves | none | none | none |
| Pixels of Components that take a press | 124 by 37px | 127 by 37px | 115 by 37px |

## Touch, at 390×844

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| A tap on Getting started | Getting started | Getting started | Getting started |
| A second tap | none | none | none |
| A tap 2px inside its corner | Getting started | Getting started | Getting started |
| Then a tap on With Icon | With Icon | With Icon | With Icon |

## A switch from Getting started to Components

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| The panel’s way | 141px across, 392px to 608px wide | 140px across, 404px to 620px wide | 128px across, 392px to 608px wide |
| Until it rests, within a frame or two | 271ms | 156ms | 294ms |
| Frames drawn on the way across | yes, it glides | none, it jumps | yes, it glides |
| One panel fades into the next | yes | no, the first goes at once | yes |

## One font on every site, 1280×800, light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| List: size | 389.5 by 36px | 437.5 by 36px | 389.5 by 36px |
| Getting started: size | 127.8 by 36px | 139.8 by 36px | 127.8 by 36px |
| Components: size | 115.4 by 36px | 127.4 by 36px | 115.4 by 36px |
| With Icon: size | 94.4 by 36px | 106.4 by 36px | 94.4 by 36px |
| Docs link: size | 51.9 by 36px | 63.9 by 36px | 51.9 by 36px |

## 1280×800, light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| List: size | 419 by 36px | 437.5 by 36px | 389.5 by 36px |
| Getting started: size | 141 by 36px | 139.8 by 36px | 127.8 by 36px |
| Getting started: padding | 6px 10px | 8px 32px 8px 16px | 6px 10px |
| Getting started: gap | 0px | 6px | 0px |
| Getting started: corner | 10px | 10px | 10px |
| Getting started: background | none | none | none |
| Getting started: text | 14px, 500, rgb(0, 0, 0) | 14px, 500, rgb(10, 10, 10) | 14px, 500, rgb(10, 10, 10) |
| Getting started: cursor | default | default | default |
| Docs link: size | 55 by 36px | 63.9 by 36px | 51.9 by 36px |
| Docs link: padding | 6px 10px | 8px 16px | 6px 10px |
| Docs link: gap | 8px | 6px | 8px |
| Docs link: corner | 10px | 10px | 10px |
| Docs link: cursor | pointer | pointer | pointer |
| Docs link under the pointer: background | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Getting started with focus: background | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Getting started with focus: outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| Getting started with focus: shadow | 0px 0px 0px 3px rgb(161, 161, 161 / 50%) | none | none |
| Getting started, open: background | rgb(245, 245, 245 / 50%) | rgb(245, 245, 245 / 50%) | rgb(245, 245, 245 / 50%) |
| Panel: size | 392 by 170px | 404 by 180px | 392 by 170px |
| Panel: corner | 10px | 10px | 10px |
| Panel: border | none | 1px rgb(10, 10, 10 / 10%) | none |
| Panel: shadow | 0px 0px 0px 1px rgb(0, 0, 0 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(10, 10, 10 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Panel: padding | 4px | 8px 10px 8px 8px | 4px |
| Panel: from its button | 0px across, 8px below | 0px across, 8px below | 0px across, 8px below |
| First link: size | 384 by 54px | 384 by 54px | 384 by 54px |
| First link: padding | 8px | 8px | 8px |
| First link: gap | 8px | 6px | 8px |
| First link: corner | 8px | 8px | 8px |
| With Icon’s first link: size | 200 by 36px | 200 by 36px | 200 by 36px |
| With Icon’s first link: gap | 8px | 8px | 8px |

## 1280×800, dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| List: size | 419 by 36px | 437.5 by 36px | 389.5 by 36px |
| Getting started: size | 141 by 36px | 139.8 by 36px | 127.8 by 36px |
| Getting started: padding | 6px 10px | 8px 32px 8px 16px | 6px 10px |
| Getting started: gap | 0px | 6px | 0px |
| Getting started: corner | 10px | 10px | 10px |
| Getting started: background | none | none | none |
| Getting started: text | 14px, 500, rgb(250, 250, 250) | 14px, 500, rgb(250, 250, 250) | 14px, 500, rgb(250, 250, 250) |
| Getting started: cursor | default | default | default |
| Docs link: size | 55 by 36px | 63.9 by 36px | 51.9 by 36px |
| Docs link: padding | 6px 10px | 8px 16px | 6px 10px |
| Docs link: gap | 8px | 6px | 8px |
| Docs link: corner | 10px | 10px | 10px |
| Docs link: cursor | pointer | pointer | pointer |
| Docs link under the pointer: background | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Getting started with focus: background | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Getting started with focus: outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| Getting started with focus: shadow | 0px 0px 0px 3px rgb(116, 116, 116 / 50%) | none | none |
| Getting started, open: background | rgb(38, 38, 38 / 50%) | rgb(38, 38, 38 / 50%) | rgb(38, 38, 38 / 50%) |
| Panel: size | 392 by 170px | 404 by 180px | 392 by 170px |
| Panel: corner | 10px | 10px | 10px |
| Panel: border | none | 1px rgb(245, 245, 245 / 10%) | none |
| Panel: shadow | 0px 0px 0px 1px rgb(245, 245, 245 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(245, 245, 245 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Panel: padding | 4px | 8px 10px 8px 8px | 4px |
| Panel: from its button | 0px across, 8px below | 0px across, 8px below | 0px across, 8px below |
| First link: size | 384 by 54px | 384 by 54px | 384 by 54px |
| First link: padding | 8px | 8px | 8px |
| First link: gap | 8px | 6px | 8px |
| First link: corner | 8px | 8px | 8px |
| With Icon’s first link: size | 200 by 36px | 200 by 36px | 200 by 36px |
| With Icon’s first link: gap | 8px | 8px | 8px |

## 390×844, light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| List: size | 295 by 36px | 260 by 72px | 274.1 by 36px |
| Getting started: size | 141 by 36px | 139.8 by 36px | 127.8 by 36px |
| Getting started: padding | 6px 10px | 8px 32px 8px 16px | 6px 10px |
| Getting started: gap | 0px | 6px | 0px |
| Getting started: corner | 10px | 10px | 10px |
| Getting started: background | none | none | none |
| Getting started: text | 14px, 500, rgb(0, 0, 0) | 14px, 500, rgb(10, 10, 10) | 14px, 500, rgb(10, 10, 10) |
| Getting started: cursor | default | default | default |
| Docs link: size | 55 by 36px | 63.9 by 36px | 51.9 by 36px |
| Docs link: padding | 6px 10px | 8px 16px | 6px 10px |
| Docs link: gap | 8px | 6px | 8px |
| Docs link: corner | 10px | 10px | 10px |
| Docs link: cursor | pointer | pointer | pointer |
| Getting started with focus: background | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| Getting started with focus: outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| Getting started with focus: shadow | 0px 0px 0px 3px rgb(161, 161, 161 / 50%) | none | none |
| Getting started, open: background | rgb(245, 245, 245 / 50%) | rgb(245, 245, 245 / 50%) | rgb(245, 245, 245 / 50%) |
| Panel: size | 380 by 170px | 380 by 180px | 380 by 170px |
| Panel: corner | 10px | 10px | 10px |
| Panel: border | none | 1px rgb(10, 10, 10 / 10%) | none |
| Panel: shadow | 0px 0px 0px 1px rgb(0, 0, 0 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(10, 10, 10 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: background | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Panel: padding | 4px | 8px 10px 8px 8px | 4px |
| Panel: from its button | -42px across, 8px below | -67px across, 8px below | -53px across, 8px below |
| First link: size | 384 by 54px | 360 by 54px | 372 by 54px |
| First link: padding | 8px | 8px | 8px |
| First link: gap | 8px | 6px | 8px |
| First link: corner | 8px | 8px | 8px |

## 390×844, dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| List: size | 295 by 36px | 260 by 72px | 274.1 by 36px |
| Getting started: size | 141 by 36px | 139.8 by 36px | 127.8 by 36px |
| Getting started: padding | 6px 10px | 8px 32px 8px 16px | 6px 10px |
| Getting started: gap | 0px | 6px | 0px |
| Getting started: corner | 10px | 10px | 10px |
| Getting started: background | none | none | none |
| Getting started: text | 14px, 500, rgb(250, 250, 250) | 14px, 500, rgb(250, 250, 250) | 14px, 500, rgb(250, 250, 250) |
| Getting started: cursor | default | default | default |
| Docs link: size | 55 by 36px | 63.9 by 36px | 51.9 by 36px |
| Docs link: padding | 6px 10px | 8px 16px | 6px 10px |
| Docs link: gap | 8px | 6px | 8px |
| Docs link: corner | 10px | 10px | 10px |
| Docs link: cursor | pointer | pointer | pointer |
| Getting started with focus: background | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| Getting started with focus: outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| Getting started with focus: shadow | 0px 0px 0px 3px rgb(116, 116, 116 / 50%) | none | none |
| Getting started, open: background | rgb(38, 38, 38 / 50%) | rgb(38, 38, 38 / 50%) | rgb(38, 38, 38 / 50%) |
| Panel: size | 380 by 170px | 380 by 180px | 380 by 170px |
| Panel: corner | 10px | 10px | 10px |
| Panel: border | none | 1px rgb(245, 245, 245 / 10%) | none |
| Panel: shadow | 0px 0px 0px 1px rgb(245, 245, 245 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(245, 245, 245 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: background | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Panel: padding | 4px | 8px 10px 8px 8px | 4px |
| Panel: from its button | -42px across, 8px below | -67px across, 8px below | -53px across, 8px below |
| First link: size | 384 by 54px | 360 by 54px | 372 by 54px |
| First link: padding | 8px | 8px | 8px |
| First link: gap | 8px | 6px | 8px |
| First link: corner | 8px | 8px | 8px |

## Forced colors

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Getting started with focus: outline | none | 2px rgb(5, 0, 72 / 80%) | 2px rgb(5, 0, 72 / 80%) |
| Panel: border | none | 1px rgb(0, 0, 0) | none |
| Panel: outline | none | none | 1px rgb(0, 0, 0) |
| Panel: shadow | none | none | none |
| Panel: motion | 0.35s | 0.1s | 0.35s |
| Getting started, open: line | none | underline | underline |

## Reduced motion

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Getting started with focus: outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| Panel: border | none | 1px rgb(10, 10, 10 / 10%) | none |
| Panel: outline | none | none | none |
| Panel: shadow | 0px 0px 0px 1px rgb(0, 0, 0 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(10, 10, 10 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: motion | 0.35s | 0s | 0s |
| Getting started, open: line | none | none | none |

## More contrast

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Getting started with focus: outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| Panel: border | none | 1px rgb(10, 10, 10 / 10%) | none |
| Panel: outline | none | none | none |
| Panel: shadow | 0px 0px 0px 1px rgb(0, 0, 0 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) | 0px 4px 6px -1px rgb(0, 0, 0 / 10%), 0px 2px 4px -2px rgb(0, 0, 0 / 10%) | 0px 0px 0px 1px rgb(10, 10, 10 / 10%), 0px 1px 3px 0px rgb(0, 0, 0 / 10%), 0px 1px 2px -1px rgb(0, 0, 0 / 10%) |
| Panel: motion | 0.35s | 0.1s | 0.35s |
| Getting started, open: line | none | none | none |
