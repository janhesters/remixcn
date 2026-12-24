# Marker beside shadcn's Nova, before and after #1515

Captured 2026-12-24T16:19:34.179Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/marker-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a14838045. After: 0792968ea.

Each part reads in one font on all three. Places are left, top, then width × height, from the part’s own corner. Opacity lists the icon, the title and the count.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| button, rest: cursor | all | default | pointer | default |
| button, hover: cursor | desktop light, desktop dark | default | pointer | default |
| button, focus: cursor | all | default | pointer | default |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| link, focus: outline | desktop light, mobile light | 1px rgb(161, 161, 161) at 50% | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| button, focus: outline | desktop light, mobile light | 1px rgb(161, 161, 161) at 50% | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| link, focus: outline | desktop dark, mobile dark | 1px rgb(116, 116, 116) at 50% | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| button, focus: outline | desktop dark, mobile dark | 1px rgb(116, 116, 116) at 50% | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |

## Pixels that differ from Nova

At two pixels per CSS pixel, by more than 8 of 255 in a channel.

| Picture | Before | After |
| --- | --- | --- |
| forced desktop dark | 2248 of 366400 | 1128 of 366400 |
| forced desktop light | 2248 of 366400 | 1128 of 366400 |
| forced mobile dark | 2208 of 357240 | 1088 of 357240 |
| forced mobile light | 2208 of 357240 | 1088 of 357240 |
| rest desktop dark | 1036 of 366400 | 0 of 366400 |
| rest desktop light | 1028 of 366400 | 0 of 366400 |
| rest mobile dark | 1036 of 357240 | 0 of 357240 |
| rest mobile light | 1028 of 357240 | 0 of 357240 |
| states desktop dark | 15992 of 148480 | 14924 of 148480 |
| states desktop light | 15996 of 148480 | 14922 of 148480 |
| states mobile dark | 15442 of 74240 | 14924 of 74240 |
| states mobile light | 15436 of 74240 | 14922 of 74240 |

## Presses

Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| link, desktop dark | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| link, desktop light | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| link, mobile dark | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |
| link, mobile light | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |

## Icons of the examples

The icons each docs page shows at rest, named after the icon on shadcn's pages with exactly the same shapes. RemixCN draws a trigger's chevron and Copy's icon without an element of their own, so they aren't in its lists.

| Example | shadcn docs | Before | After |
| --- | --- | --- | --- |
| MarkerBorder | git-branch, search, file-text | own drawing, search, own drawing | git-branch, search, file-text |
| MarkerDemo | git-branch, loader-circle, search | own drawing, loader-circle, search | git-branch, loader-circle, search |
| MarkerLinksAndButtons | git-branch, rotate-ccw | own drawing, own drawing | git-branch, rotate-ccw |
| MarkerStatus | loader-circle, loader-circle | loader-circle, loader-circle | loader-circle, loader-circle |
| MarkerWithIcon | git-branch, search, book-open-check | own drawing, search, own drawing | git-branch, search, book-open-check |

## Links

| Link, size and input | shadcn docs | Before | After |
| --- | --- | --- | --- |
| attachment #example-content-only, desktop, click | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-content-only." | goes to #example-content-only, heading 96px below the header, next Tab stop after the heading |
| attachment #example-content-only, desktop, Enter | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-content-only." | goes to #example-content-only, heading 96px below the header, next Tab stop after the heading |
| attachment #example-content-only, mobile, tap | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-content-only." | goes to #example-content-only, heading 96px below the header, next Tab stop after the heading |
| bubble #example-right-to-left, desktop, click | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-right-to-left." | goes to #example-right-to-left, heading 96px below the header, next Tab stop after the heading |
| bubble #example-right-to-left, desktop, Enter | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-right-to-left." | goes to #example-right-to-left, heading 96px below the header, next Tab stop after the heading |
| bubble #example-right-to-left, mobile, tap | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-right-to-left." | goes to #example-right-to-left, heading 96px below the header, next Tab stop after the heading |
| marker MarkerLinksAndButtons, desktop, click | goes to #links-and-buttons, heading 24px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-links-and-buttons." | goes to #example-links-and-buttons, heading 96px below the header, next Tab stop after the heading |
| marker MarkerLinksAndButtons, desktop, Enter | goes to #links-and-buttons, heading 24px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-links-and-buttons." | goes to #example-links-and-buttons, heading 96px below the header, next Tab stop after the heading |
| marker MarkerLinksAndButtons, mobile, tap | goes to #links-and-buttons, heading 29px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #example-links-and-buttons." | goes to #example-links-and-buttons, heading 96px below the header, next Tab stop after the heading |
| navigation-menu #docs, desktop, click | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." |
| navigation-menu #docs, desktop, Enter | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." |
| navigation-menu #docs, mobile, tap | Not there | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #docs." |
