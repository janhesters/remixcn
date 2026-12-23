# Spinner beside shadcn's Nova, before and after #1502

Captured 2026-12-23T07:21:48.078Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/spinner, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 2cc648d39. After: 07b205281.

## Changed, and the same as Nova now

| Spinners | Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Lead preview 1, Size 1, Size 2, Size 3, Size 4, Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | drawing | M21 12a9 9 0 1 1-6.219-8.56 | M12 3a9 9 0 1 0 9 9 | M21 12a9 9 0 1 1-6.219-8.56 |
| Customization 1 | all | drawing | M12 2v4 m16.2 7.8 2.9-2.9 M18 12h4 m16.2 16.2 2.9 2.9 M12 18v4 m4.9 19.1 2.9-2.9 M2 12h4 m4.9 4.9 2.9 2.9 | M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M5.3 18.7l2.8-2.8M15.9 8.1l2.8-2.8 | M12 2v4 m16.2 7.8 2.9-2.9 M18 12h4 m16.2 16.2 2.9 2.9 M12 18v4 m4.9 19.1 2.9-2.9 M2 12h4 m4.9 4.9 2.9 2.9 |

## The same before and after

| Spinners | Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Lead preview 1, Customization 1, Size 2, Button 1, Button 2, Button 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | size | 16px × 16px | 16px × 16px | 16px × 16px |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | stroke | 2px of 0 0 24 24, round ends, the text color | 2px of 0 0 24 24, round ends, the text color | 2px of 0 0 24 24, round ends, the text color |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | border | 0px | 0px | 0px |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | spacing | margin 0px, padding 0px | margin 0px, padding 0px | margin 0px, padding 0px |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 1, Input Group 2, Empty 1, RTL 1 | all | turn | 1s linear infinite | 1s linear infinite | 1s linear infinite |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Badge 1, Badge 2, Badge 3, Empty 1, RTL 1 | all | cursor | auto | auto | auto |
| Lead preview 1, Customization 1, Input Group 1, Empty 1 | all | name | status "Loading" | status "Loading" | status "Loading" |
| Size 1, Badge 1, Badge 2, Badge 3 | all | size | 12px × 12px | 12px × 12px | 12px × 12px |
| Size 3 | all | size | 24px × 24px | 24px × 24px | 24px × 24px |
| Size 4 | all | size | 32px × 32px | 32px × 32px | 32px × 32px |
| Button 1, Badge 1, Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 2, Button 3, Badge 2, Badge 3, Empty 1, RTL 1 | all | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Button 1, Button 2, Button 3 | all | cursor | default | default | default |
| Button 3, Badge 2, Button 1, Badge 1 | all | color | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Input Group 1, Input Group 2 | desktop light, mobile light | color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| Input Group 1, Input Group 2 | all | cursor | text | text | text |
| Input Group 1, Input Group 2 | desktop dark, mobile dark | color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |

## Still different from Nova

| Spinners | Size and theme | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Lead preview 1, Customization 1, Size 1, Size 2, Size 3, Size 4, Button 2, Badge 3, Empty 1, RTL 1 | desktop light, mobile light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Size 1 | all | name | status "Loading" | status "Loading, small" | status "Loading, small" |
| Size 2 | all | name | status "Loading" | status "Loading, default" | status "Loading, default" |
| Size 3 | all | name | status "Loading" | status "Loading, large" | status "Loading, large" |
| Size 4 | all | name | status "Loading" | status "Loading, extra large" | status "Loading, extra large" |
| Button 1, Button 2, Button 3, Badge 1, Badge 2, Badge 3, Input Group 2 | all | name | status "Loading" | hidden | hidden |
| RTL 1 | all | name | status "Loading" | status "جارٍ التحميل" | status "جارٍ التحميل" |

## The drawing, pixel by pixel

A 32px spinner in one color, eight times as large: the pixels in which it differs from shadcn's.

| Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| desktop light | - | 1811 of 11218 drawn pixels | 0 of 11218 drawn pixels |
| desktop dark | - | 1800 of 11209 drawn pixels | 0 of 11209 drawn pixels |
| mobile light | - | 1811 of 11218 drawn pixels | 0 of 11218 drawn pixels |
| mobile dark | - | 1800 of 11209 drawn pixels | 0 of 11209 drawn pixels |

## The turn

| Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| desktop light | default: 90° after 250ms; reduced motion: 90° after 250ms | default: 90° after 250ms; reduced motion: still | default: 90° after 250ms; reduced motion: still |
| desktop dark | default: 90° after 250ms; reduced motion: 90° after 250ms | default: 90° after 250ms; reduced motion: still | default: 90° after 250ms; reduced motion: still |
| mobile light | default: 90° after 250ms; reduced motion: 90° after 250ms | default: 90° after 250ms; reduced motion: still | default: 90° after 250ms; reduced motion: still |
| mobile dark | default: 90° after 250ms; reduced motion: 90° after 250ms | default: 90° after 250ms; reduced motion: still | default: 90° after 250ms; reduced motion: still |

## A click, or a tap on the phone, on the spinner

| Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| desktop light | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 |
| desktop dark | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 |
| mobile light | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 |
| mobile dark | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 | nothing happens, no focus, tabindex -1 |

## Spinners on the other pages, 1280×800, light

| Page | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| attachment | 2 of 16px M21 12a9 9 0 1 1-6.219-8.56 | 2 of 16px M12 3a9 9 0 1 0 9 9 | 2 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| badge | 2 of 12px M21 12a9 9 0 1 1-6.219-8.56 | 2 of 12px M12 3a9 9 0 1 0 9 9 | 2 of 12px M21 12a9 9 0 1 1-6.219-8.56 |
| button | 3 of 16px M21 12a9 9 0 1 1-6.219-8.56 | 3 of 16px M12 3a9 9 0 1 0 9 9 | 3 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| data-table | none at rest | 1 of 16px M12 3a9 9 0 1 0 9 9 | 1 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| empty | none at rest | 1 of 16px M12 3a9 9 0 1 0 9 9 | 1 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| input-group | 5 of 16px M21 12a9 9 0 1 1-6.219-8.56 | 7 of 16px M12 3a9 9 0 1 0 9 9 | 7 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| marker | 3 of 16px M21 12a9 9 0 1 1-6.219-8.56 | 3 of 16px M12 3a9 9 0 1 0 9 9 | 3 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
| message | none at rest | none at rest | none at rest |
| questionnaire | none at rest | none at rest | none at rest |
| trace | none at rest | 1 of 16px M12 3a9 9 0 1 0 9 9 | 1 of 16px M21 12a9 9 0 1 1-6.219-8.56 |
