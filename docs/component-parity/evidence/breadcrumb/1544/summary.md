# Breadcrumb's Collapsed example beside shadcn's Nova, before and after #1544

Captured 2026-12-23T14:13:49.257Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/breadcrumb, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: f4c943193. After: 5c606693a. Every trail is set in Inter.

## At rest

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | row height | 20px | 24px | 20px |
| all | item with the dots | 20px × 20px | 24px × 24px | 20px × 20px |
| all | dots | 20px × 20px | 20px × 20px | 20px × 20px |
| desktop light, phone light | dots icon | 16px × 16px, rgb(115, 115, 115) | 16px × 16px, rgb(115, 115, 115) | 16px × 16px, rgb(115, 115, 115) |
| all | gap between items | 6px | 6px | 6px |
| all | dots from the chevrons beside them | 6px, 6px | 8px, 8px | 6px, 6px |
| all | levels start at | Home 0px, Components 110px, Breadcrumb 219px | Home 0px, Components 114px, Breadcrumb 223px | Home 0px, Components 110px, Breadcrumb 219px |
| all | border | 0px none | 1px transparent | 1px transparent |
| all | fill | transparent | transparent | transparent |
| all | cursor | auto | default | default |
| desktop light, desktop dark | takes a press | no | 25 × 25px button "Show 1 hidden level" | 25 × 25px button "Show 1 hidden level" |
| all | button to the nearest link | - | 26px | 24px |
| desktop dark, phone dark | dots icon | 16px × 16px, rgb(161, 161, 161) | 16px × 16px, rgb(161, 161, 161) | 16px × 16px, rgb(161, 161, 161) |
| phone light, phone dark | takes a press | no | 25 × 24px button "Show 1 hidden level" | 25 × 24px button "Show 1 hidden level" |

## Room

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | in a 110px list | 72px tall, wrapped, targets apart, inside the preview | 76px tall, wrapped, targets apart, inside the preview, button 24 × 24px | 72px tall, wrapped, targets apart, inside the preview, button 24 × 24px |
| desktop light, desktop dark | text at 200% | 236px tall, wrapped, targets apart, past the preview | 324px tall, wrapped, targets apart, past the preview, button 2 × 48px | 316px tall, wrapped, targets apart, past the preview, button 48 × 48px |
| phone light, phone dark | text at 200% | 144px tall, wrapped, targets apart, inside the preview | 152px tall, wrapped, targets apart, inside the preview, button 48 × 48px | 144px tall, wrapped, targets apart, inside the preview, button 48 × 48px |

## Presses

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop light, desktop dark | clicks 1px inside each edge | 0 of 4 reach a button | 4 of 4 reach a button | 4 of 4 reach a button |
| desktop light, desktop dark | click in the middle | Home › Components › Breadcrumb, focus elsewhere, 20px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall |
| phone light, phone dark | taps 1px inside each edge | 0 of 4 reach a button | 4 of 4 reach a button | 4 of 4 reach a button |
| phone light, phone dark | tap in the middle | Home › Components › Breadcrumb, focus elsewhere, 20px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall |

## Keyboard

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | Tab from Home | Components | Show 1 hidden level, outline 2px solid, 2px away | Show 1 hidden level, outline 2px solid, 2px away |
| desktop light, desktop dark | or Space | - | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall |
| desktop light, desktop dark | then Enter | - | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 20px tall |
| all | the level it shows | - | Docs, a link to #docs | Docs, a link to #docs |
| phone light, phone dark | or Space | - | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall |
| phone light, phone dark | then Enter | - | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall | Home › Docs › Components › Breadcrumb, focus on Docs, 46px tall |

## Reader settings

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | without a script | - | row 24px, button 24 × 24px, 2 links | row 20px, button 24 × 24px, 2 links |
| all | more contrast | - | row 24px, focus outline 2px solid, color change 0.15s | row 20px, focus outline 2px solid, color change 0.15s |
| all | forced colors | - | row 24px, focus outline 2px solid, color change 0.15s | row 20px, focus outline 2px solid, color change 0.15s |
| all | reduced motion | - | row 24px, focus outline 2px solid, color change 0s | row 20px, focus outline 2px solid, color change 0s |

## Other issues' rows

| Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| all | lead button cursor (breadcrumb-80857) | default | default | default |
| desktop light, desktop dark | Dropdown row height (breadcrumb-cf9bf) | 20px | 20px | 20px |
| phone light, phone dark | Dropdown row height (breadcrumb-cf9bf) | 46px | 20px | 20px |
