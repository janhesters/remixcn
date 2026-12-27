# The payment item's corners beside shadcn's Nova, before and after #1640

Captured 2026-12-27T02:58:57.337Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/spinner, build dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov. Before: c24d72074. After: 5d5fff066.

## How the item looks

| Example | Property | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| Demo | border width | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 1px | 1px | 1px |
| Demo | corners | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 16px | 10px | 16px |
| Demo | fill over white and black | 1280×800, dark; 390×844, dark | 146, 146, 146 and 19, 19, 19 | 146, 146, 146 and 19, 19, 19 | 146, 146, 146 and 19, 19, 19 |
| Demo | fill over white and black | 1280×800, light; 390×844, light | 250, 250, 250 and 123, 123, 123 | 250, 250, 250 and 123, 123, 123 | 250, 250, 250 and 123, 123, 123 |
| Demo | gap | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 10px | 10px | 10px |
| Demo | padding | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 10px 12px | 10px 12px | 10px 12px |
| Demo | size | 1280×800, dark; 1280×800, light | 320×42px | 320×42px | 320×42px |
| Demo | size | 390×844, dark; 390×844, light | 260×42px | 260×42px | 260×42px |
| RTL | border width | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 1px | 1px | 1px |
| RTL | corners | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 16px | 10px | 16px |
| RTL | fill over white and black | 1280×800, dark; 390×844, dark | 146, 146, 146 and 19, 19, 19 | 146, 146, 146 and 19, 19, 19 | 146, 146, 146 and 19, 19, 19 |
| RTL | fill over white and black | 1280×800, light; 390×844, light | 250, 250, 250 and 123, 123, 123 | 250, 250, 250 and 123, 123, 123 | 250, 250, 250 and 123, 123, 123 |
| RTL | gap | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 10px | 10px | 10px |
| RTL | padding | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 10px 12px | 10px 12px | 10px 12px |
| RTL | size | 1280×800, dark; 1280×800, light | 320×42px | 320×42px | 320×42px |
| RTL | size | 390×844, dark; 390×844, light | 260×42px | 260×42px | 260×42px |

## Status, motion and forced colors

| Example | What | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| Demo | Forced colors | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 16px corners, 1px solid border | 10px corners, 1px solid border | 16px corners, 1px solid border |
| Demo | Status | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | status "Loading" | status "Loading" | status "Loading" |
| Demo | Turns | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | yes | yes | yes |
| Demo | Turns with reduced motion | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | yes | no | no |
| RTL | Forced colors | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | 16px corners, 1px solid border | 10px corners, 1px solid border | 16px corners, 1px solid border |
| RTL | Status | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | status "Loading" | status "جارٍ التحميل" | status "جارٍ التحميل" |
| RTL | Turns | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | yes | yes | yes |
| RTL | Turns with reduced motion | 1280×800, dark; 1280×800, light; 390×844, dark; 390×844, light | yes | no | no |

## An app's radius tokens, set on the root

| Example | Token | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| Demo | --radius-lg: 20px | 1280×800; 390×844 | 16px | 20px | 32px |
| Demo | --radius-md: 3px | 1280×800; 390×844 | 16px | 3px | 3px |
| Demo | --radius: 0 | 1280×800; 390×844 | 16px | 0px | 0px |
| Demo | --radius: 0.3125rem | 1280×800; 390×844 | 16px | 5px | 8px |
| RTL | --radius-lg: 20px | 1280×800; 390×844 | 16px | 20px | 32px |
| RTL | --radius-md: 3px | 1280×800; 390×844 | 16px | 3px | 3px |
| RTL | --radius: 0 | 1280×800; 390×844 | 16px | 0px | 0px |
| RTL | --radius: 0.3125rem | 1280×800; 390×844 | 16px | 5px | 8px |

## Every item on the Item page

| Variant and size | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| default default | 1280×800; 390×844 | 2 with 10px | 3 with 10px | 3 with 10px |
| default sm | 1280×800; 390×844 | not there | 4 with 10px | 4 with 10px |
| default xs | 1280×800; 390×844 | not there | 1 with 10px | 1 with 10px |
| muted default | 1280×800; 390×844 | 1 with 10px | 3 with 10px | 3 with 10px |
| muted sm | 1280×800; 390×844 | not there | 1 with 10px | 1 with 10px |
| muted xs | 1280×800; 390×844 | not there | 1 with 10px | 1 with 10px |
| outline default | 1280×800; 390×844 | 17 with 10px | 21 with 10px | 21 with 10px |
| outline sm | 1280×800; 390×844 | 3 with 10px | 4 with 10px | 4 with 10px |
| outline xs | 1280×800; 390×844 | 1 with 10px | 2 with 10px | 2 with 10px |
