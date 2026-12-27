# A press in Command’s list

Captured 2026-12-27T01:36:54.361Z in Chromium 156.0.8078.4, headless. Reference: dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov. Before: `e4e493acd`. After: `f1d4f67b6`.

Desktop is 1280×800 with a mouse, mobile 390×844 with touch.

## Press

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| A press on Profile | All four | Focus on the list, Profile highlighted | Focus on nothing, Profile highlighted | Focus on the list, Profile highlighted |
| Then Arrow Up | All four | Focus on the list, Search Emoji highlighted | Focus on nothing, Profile highlighted | Focus on the list, Search Emoji highlighted |
| Then Arrow Down twice | All four | Focus on the list, Billing highlighted | Focus on nothing, Profile highlighted | Focus on the list, Billing highlighted |
| Then Space | desktop light, desktop dark | Focus on the list, Billing highlighted; the page scrolls | Focus on nothing, Profile highlighted; the page stays | Focus on the list, Billing highlighted; the page stays |
| Then Space | mobile light, mobile dark | Focus on the list, Billing highlighted; the page scrolls | Focus on nothing, Profile highlighted; the page scrolls | Focus on the list, Billing highlighted; the page stays |
| Then Escape | All four | Focus on the list, Billing highlighted | Focus on nothing, Profile highlighted | Focus on the list, Billing highlighted |
| Then a letter | All four | Focus on the list, Billing highlighted; the search holds nothing | Focus on nothing, Profile highlighted; the search holds nothing | Focus on the list, Billing highlighted; the search holds nothing |
| Then End | All four | Focus on the list, Settings highlighted | Focus on nothing, Profile highlighted | Focus on the list, Settings highlighted |
| Then Home | All four | Focus on the list, Calendar highlighted | Focus on nothing, Profile highlighted | Focus on the list, Calendar highlighted |

## Disabled

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| A press on Calculator, which is disabled | All four | Focus on the list, Calendar highlighted | Focus on nothing, Calendar highlighted | Focus on the list, Calendar highlighted |
| Then Arrow Down twice | All four | Focus on the list, Profile highlighted | Focus on nothing, Calendar highlighted | Focus on the list, Profile highlighted |

## Filtered

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| A search for "s", then a press on Search Emoji | All four | Focus on the list, Search Emoji highlighted | Focus on nothing, Search Emoji highlighted | Focus on the list, Search Emoji highlighted |
| Then Arrow Down | All four | Focus on the list, Settings highlighted, of 2 commands | Focus on nothing, Search Emoji highlighted, of 3 commands | Focus on the list, Settings highlighted, of 3 commands |

## Field

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| A press on Profile from the search (row 72) | All four | Focus on the list, Profile highlighted | Focus on the search, Profile highlighted | Focus on the search, Profile highlighted |
| Then Arrow Down | All four | Focus on the list, Billing highlighted | Focus on the search, Billing highlighted | Focus on the search, Billing highlighted |

## Edge

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| A press on Profile, then one 3px above the field's bottom | desktop light, desktop dark | Focus on command, Profile highlighted | Focus on the search, Profile highlighted | Focus on the search, Profile highlighted |
| A press on Profile, then one 3px above the field's bottom | mobile light, mobile dark | Focus on the search, Profile highlighted | Focus on the search, Profile highlighted | Focus on the search, Profile highlighted |

## Dialog

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Basic's dialog without focus in its search, then a press on Search Emoji | All four | Focus on the list, Search Emoji highlighted | Focus on nothing, Search Emoji highlighted | Focus on the list, Search Emoji highlighted |
| Then Arrow Up | All four | Focus on the list, Calendar highlighted | Focus on nothing, Search Emoji highlighted | Focus on the list, Calendar highlighted |
| Then Escape | All four | The dialog closes, focus on the button Open Menu | The dialog closes, focus on the button Open Menu | The dialog closes, focus on the button Open Menu |

## Look

| Step | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Outline of the pressed command | All four | none | none | 2px solid |
| Outline of the list | All four | none | none | none |
| Fill of the pressed command | desktop light, mobile light | lab(96.52 -0.0000298023 0.0000119209) | oklch(0.97 0 0) | oklch(0.97 0 0) |
| Fill of the pressed command | desktop dark, mobile dark | lab(15.204 0 -0.00000596046) | oklch(0.269 0 0) | oklch(0.269 0 0) |
| Size of the pressed command | desktop light, desktop dark | 366×32px | 366×32px | 366×32px |
| Size of the pressed command | mobile light, mobile dark | 242×32px | 242×32px | 242×32px |
| Size of the list | desktop light, desktop dark | 374×265px | 374×266px | 374×266px |
| Size of the list | mobile light, mobile dark | 250×265px | 250×266px | 250×266px |
| Outline of the pressed command, forced colors | All four | 2px solid | 1px solid | 2px solid |
| Outline of the list, forced colors | All four | none | none | none |
