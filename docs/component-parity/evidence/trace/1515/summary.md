# Trace beside shadcn's Nova, before and after #1515

Captured 2026-12-24T16:19:36.002Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/trace-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a14838045. After: 0792968ea.

Each part reads in one font on all three. Places are left, top, then width × height, from the part’s own corner. Opacity lists the icon, the title and the count.

## Changed, and the same as Nova now

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| line not started, rest: opacity | all | 0.6, 0.6, 0.6 | 0.6, 1, 1 | 0.6, 0.6, 0.6 |

## Still different from Nova

| Part, state: property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| closed trigger, rest: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| closed trigger, rest: press | all | 2672 px² | 2664 px² | 2664 px² |
| failed trigger, rest: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| failed trigger, rest: press | all | 3449 px² | 3441 px² | 3441 px² |
| open trigger, rest: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| open trigger, rest: press | all | 2549 px² | 2664 px² | 2664 px² |
| link, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| link, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| button, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| button, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| closed trigger, hover: padding | desktop light, desktop dark | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| closed trigger, hover: press | desktop light, desktop dark | 2672 px² | 2664 px² | 2664 px² |
| closed trigger, focus: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| closed trigger, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| closed trigger, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| closed trigger, focus: press | all | 2672 px² | 2664 px² | 2664 px² |
| failed trigger, hover: padding | desktop light, desktop dark | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| failed trigger, hover: press | desktop light, desktop dark | 3449 px² | 3441 px² | 3441 px² |
| failed trigger, focus: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| failed trigger, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| failed trigger, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| failed trigger, focus: press | all | 3449 px² | 3441 px² | 3441 px² |
| open trigger, hover: padding | desktop light, desktop dark | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| open trigger, hover: press | desktop light, desktop dark | 2549 px² | 2664 px² | 2664 px² |
| open trigger, focus: padding | all | 0px | 0px 20px 0px 0px | 0px 20px 0px 0px |
| open trigger, focus: outline | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| open trigger, focus: ring | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| open trigger, focus: press | all | 2549 px² | 2664 px² | 2664 px² |
| link, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| link, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| button, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| button, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| closed trigger, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| closed trigger, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| failed trigger, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| failed trigger, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| open trigger, focus: outline | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| open trigger, focus: ring | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |

## Pixels that differ from Nova

At two pixels per CSS pixel, by more than 8 of 255 in a channel.

| Picture | Before | After |
| --- | --- | --- |
| forced desktop dark | 4835 of 700800 | 282 of 700800 |
| forced desktop light | 4762 of 700800 | 282 of 700800 |
| forced mobile dark | 4835 of 683280 | 282 of 683280 |
| forced mobile light | 4762 of 683280 | 282 of 683280 |
| rest desktop dark | 4022 of 700800 | 1 of 700800 |
| rest desktop light | 3959 of 700800 | 1 of 700800 |
| rest mobile dark | 4022 of 683280 | 1 of 683280 |
| rest mobile light | 3959 of 683280 | 1 of 683280 |
| states desktop dark | 29146 of 371200 | 27397 of 371200 |
| states desktop light | 29105 of 371200 | 27357 of 371200 |
| states mobile dark | 28269 of 185600 | 27397 of 185600 |
| states mobile light | 28228 of 185600 | 27357 of 185600 |

## Presses

Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.

| Part, size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| button, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| button, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| button, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| button, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| closed trigger, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| closed trigger, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| closed trigger, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| closed trigger, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| failed trigger, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| failed trigger, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| failed trigger, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| failed trigger, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| link, desktop dark | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| link, desktop light | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys | 5 of 5 clicks, 1 of 1 keys |
| link, mobile dark | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |
| link, mobile light | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys | 5 of 5 taps, 1 of 1 keys |
| open trigger, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| open trigger, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| open trigger, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| open trigger, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |

## Icons of the examples

The icons each docs page shows at rest, named after the icon on shadcn's pages with exactly the same shapes. RemixCN draws a trigger's chevron and Copy's icon without an element of their own, so they aren't in its lists.

| Example | shadcn docs | Before | After |
| --- | --- | --- | --- |
| CodeBlockDemo | file-code, wrap-text, download, copy | own drawing, own drawing, own drawing | file-code, wrap-text, download |
| CodeBlockMaxHeight | copy, chevron-down | own drawing | chevron-down |
| CodeBlockShowMore | copy, chevron-down | own drawing | chevron-down |
| CodeBlockSmall | terminal, copy, terminal, copy | own drawing, own drawing | terminal, terminal |
| CodeBlockStreaming | copy, copy, copy, copy, rotate-ccw | own drawing | rotate-ccw |
| CodeBlockTerminalOutput | terminal, copy | own drawing | terminal |
| CodeBlockTrace | terminal, chevron-right, terminal, chevron-right | own drawing, own drawing | terminal, terminal |
| CodeBlockTypeset | file-code, copy | own drawing | file-code |
| CodeBlockWithActions | terminal, wrap-text, download, copy | own drawing, own drawing, own drawing | terminal, wrap-text, download |
| CodeBlockWithHeader | terminal, copy | own drawing | terminal |
| TraceCollapsibleDemo | terminal, chevron-right | own drawing | terminal |
| TraceCommit | git-commit-horizontal, chevron-right, file-pen, chevron-right, file-plus, chevron-right | own drawing, own drawing, chevron-right, own drawing, chevron-right | git-commit-horizontal, file-pen, chevron-right, file-plus, chevron-right |
| TraceDemo | circle-check, chevron-right, circle-check, chevron-right, circle-check, chevron-right, circle-alert, chevron-right, globe, chevron-right | circle-check, circle-check, circle-check, circle-alert, own drawing | circle-check, circle-check, circle-check, circle-alert, globe |
| TraceDescriptionDemo | file-pen, terminal, search | own drawing, own drawing, search | file-pen, terminal, search |
| TraceDialog | globe, chevron-right | own drawing, chevron-right | globe, chevron-right |
| TraceGroupDemo | search, file-text, terminal | search, own drawing, own drawing | search, file-text, terminal |
| TraceLink | file-text, chevron-right, globe, arrow-up-right | own drawing, chevron-right, own drawing, own drawing | file-text, chevron-right, globe, arrow-up-right |
| TraceOpen | terminal, chevron-right, terminal, chevron-right | own drawing, own drawing | terminal, terminal |
| TraceSheet | folder-search, chevron-right | own drawing, chevron-right | folder-search, chevron-right |
| TraceSources | globe, chevron-right, globe, arrow-up-right, globe, arrow-up-right, globe, arrow-up-right | own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing | globe, globe, arrow-up-right, globe, arrow-up-right, globe, arrow-up-right |
| TraceStatic | git-branch | own drawing | git-branch |
| TraceStatus | circle-check, circle-alert, loader-circle, circle | circle-check, circle-alert, loader-circle, own drawing | circle-check, circle-alert, loader-circle, circle |
| TraceSteps | chevron-right, search, chevron-right, file-text, chevron-right, search, chevron-right | search, own drawing, chevron-right, search | search, file-text, chevron-right, search |
| TraceTurn | chevron-right, brain, chevron-right, terminal, chevron-right, terminal, terminal, chevron-right, file-text, chevron-right | own drawing, own drawing, own drawing, own drawing, own drawing, chevron-right | brain, terminal, terminal, terminal, file-text, chevron-right |

## Links

| Link, size and input | shadcn docs | Before | After |
| --- | --- | --- | --- |
| trace TraceLink, desktop, click | goes to #link, heading 23px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-link." | goes to #example-link, heading 96px below the header, next Tab stop after the heading |
| trace TraceLink, desktop, Enter | goes to #link, heading 23px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-link." | goes to #example-link, heading 96px below the header, next Tab stop after the heading |
| trace TraceLink, mobile, tap | goes to #link, heading 30px below the header, next Tab stop after the heading | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-link." | goes to #example-link, heading 96px below the header, next Tab stop after the heading |
| trace TraceSteps, desktop, click | goes to #steps, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-steps." | goes to #example-steps, heading 96px below the header, next Tab stop after the heading |
| trace TraceSteps, desktop, Enter | goes to #steps, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-steps." | goes to #example-steps, heading 96px below the header, next Tab stop after the heading |
| trace TraceSteps, mobile, tap | goes to #steps, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-steps." | goes to #example-steps, heading 96px below the header, next Tab stop after the heading |
| trace TraceTurn, desktop, click | goes to #turn, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-turn." | goes to #example-turn, heading 96px below the header, next Tab stop after the heading |
| trace TraceTurn, desktop, Enter | goes to #turn, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-turn." | goes to #example-turn, heading 96px below the header, next Tab stop after the heading |
| trace TraceTurn, mobile, tap | goes to #turn, which the page doesn't have | stays, moved 0px, focus on the link, says "The example's link stayed on this page. It goes to #trace-turn." | goes to #example-turn, heading 96px below the header, next Tab stop after the heading |

## A line not started, with more contrast

| Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| line not started, desktop dark | opacity 0.6, 0.6, 0.6, rgb(161, 161, 161) and rgb(161, 161, 161) at 70% | opacity 0.6, 1, 1, rgb(161, 161, 161) and rgb(161, 161, 161) | opacity 0.6, 1, 1, rgb(161, 161, 161) and rgb(161, 161, 161) |
| line not started, desktop light | opacity 0.6, 0.6, 0.6, rgb(115, 115, 115) and rgb(115, 115, 115) at 70% | opacity 0.6, 1, 1, rgb(110, 111, 111) and rgb(110, 111, 111) | opacity 0.6, 1, 1, rgb(110, 111, 111) and rgb(110, 111, 111) |
| line not started, mobile dark | opacity 0.6, 0.6, 0.6, rgb(161, 161, 161) and rgb(161, 161, 161) at 70% | opacity 0.6, 1, 1, rgb(161, 161, 161) and rgb(161, 161, 161) | opacity 0.6, 1, 1, rgb(161, 161, 161) and rgb(161, 161, 161) |
| line not started, mobile light | opacity 0.6, 0.6, 0.6, rgb(115, 115, 115) and rgb(115, 115, 115) at 70% | opacity 0.6, 1, 1, rgb(110, 111, 111) and rgb(110, 111, 111) | opacity 0.6, 1, 1, rgb(110, 111, 111) and rgb(110, 111, 111) |

## Buttons beside a trace

| Button | shadcn | Before | After |
| --- | --- | --- | --- |
| Replay as a small outline button in Nova, in one font | 61.84 × 28, padding 10px, cursor default | 61.84 × 28, padding 10px, cursor default | 61.84 × 28, padding 10px, cursor default |
| Replay, on the docs page | 73 × 28, padding 12px, cursor default | 61.84 × 28, padding 10px, cursor default | 61.84 × 28, padding 10px, cursor default |
| Send message, on the docs page | 128 × 28, padding 12px, cursor default | 107.38 × 28, padding 10px, cursor default | 107.38 × 28, padding 10px, cursor default |
| Show the pnpm output, on the docs page | 181 × 28, padding 12px, cursor default | 150.06 × 28, padding 10px, cursor default | 150.06 × 28, padding 10px, cursor default |
