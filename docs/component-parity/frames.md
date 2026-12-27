# The examples' frames beside Nova

[#1482](https://github.com/janhesters/remixcn/issues/1482) put each example's preview and code in one frame, as shadcn's docs do. On Button, Input, Select, Checkbox and Card, the frame, the preview and the folded code box match shadcn's in both themes, at 1280×800 and 390×844, apart from View Code's width. Open, they match too, apart from what [What stays different](#what-stays-different) lists.

The reference is shadcn's live docs, build `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. Before is `50ad1aae5`, main when this change was last rebased, and after is `87ff7b192`, the same frames on top of it. The [summary](evidence/frames/1482/summary.md) has every value, and [`batches/1482/`](batches/1482/README.md) says how to take them again.

## Measured values

Button's lead. The other four pages read the same, apart from three heights: Checkbox's preview is 320px and Card's 480px, on shadcn's page too, so their frames are taller, and Card's open code is shorter. Colors are light, then dark, as painted.

| Part | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Frame, folded, at 1280 and 390 | 640×398.5, 342×398.5 | none, two boxes 12px apart | 640×398.5, 342×398.5 |
| Frame, open | 640×579, 342×579 | none | 640×579, 342×579 |
| Frame's border | 1px, `rgb(229, 229, 229)`, white at 10% | 1px around each box, the same colors | the same as Nova |
| Frame's corner | 18px | 10px on each box | 18px |
| Preview's height | 288px | 288px | 288px |
| Preview's padding, at 1280 and 390 | 40px, 40px | 24px, 16px | 40px, 40px |
| Code box's height, folded and open | 108.5px, 289px | 138px, 346.3px | 108.5px, 289px |
| Code box's fill | `rgb(248, 248, 248)`, `rgb(22, 22, 22)` | none | the same as Nova |
| Line above the code | 1px in the border's color | none | 1px in the border's color |
| Code's padding | 14px 0 | 16px folded, 8px 12px 12px open | 14px 0 |
| Code's text | 14px, 24.5px high | 14px, 22.75px high | 14px, 24.5px high |
| A line of code | 26.5px high | 22.8px high | 26.5px high |
| Line numbers, folded | on every line | none | on every line |
| Line numbers, size | 64px wide, 24px before the code | 24px wide | 64px wide, 24px before the code |
| Line numbers, color | `rgb(116, 116, 116)`, `rgb(164, 164, 164)` | `rgb(115, 115, 115)`, `rgb(161, 161, 161)` | the same as Nova |
| View Code | 101×32, 10px corner, no shadow | 93.5×34, 8px corner, a shadow | 93.5×32, 10px corner, no shadow |
| View Code's border | `rgb(229, 229, 229)`, white at 15% | `rgb(229, 229, 229)`, white at 10% | the same as Nova |
| Copy button | 28×28 | 24×24 | 28×28 |

## In the other browsers

The values above are Chromium's. Button's Outline was read in Firefox and WebKit too, folded and open, at 1280 and 390. Its frame, preview, code box, corner, padding and line numbers have shadcn's values there as well. Open, its code box is shorter, 135px against 188px, since its example has 4 lines and shadcn's has 6.

Firefox gives an element's edges as 32-bit floats, so two edges that touch can read a hair apart far down a page. At 390px, the gap between Outline's preview and its folded code read 0.000244px, and shadcn's own page reads up to 0.000488px. Main's Code Block now has 12px of padding, not 16px ([#1556](https://github.com/janhesters/remixcn/pull/1556)), which made the three code panes above Outline 8px shorter each and moved the frame 24px up, to where the two edges round apart. The frame itself stayed the same. So the test takes a gap under 0.01px as none. The smallest step a browser lays out is 1/64px, 0.0156px, so a real gap still fails it.

## Previews on every page

On 64 component pages, in both windows, both sites show 966 previews. 964 have the reference's padding, and 838 its height too. The other two are Chart's lead in each window, which shadcn shows without a frame ([#1516](https://github.com/janhesters/remixcn/issues/1516)). shadcn's Typography page redirects, and its Sidebar page shows the demo in a frame of its own, so those two have nothing to pair.

A height is the least a preview takes, so the frame grows with a longer example or larger text. The [summary](evidence/frames/1482/summary.md#every-shared-preview) lists the 128 that differ. They have two causes:

- **The example itself has another height.** That's so on Accordion, Attachment, Bubble, Carousel, Code Block, Data Table, Direction, Empty, Field, Input, Label, Message, Message Scroller, Questionnaire and Trace, on Chart's five steps and on Card's Edge to edge. Each belongs to its component: rows 23 and 38 of the earlier decisions, or a row of its own.
- **shadcn's preview cuts or squeezes what doesn't fit, and RemixCN's grows.** That's so on Accordion's open panels at 390, Chart's Tooltip and Scroll Area's Horizontal. Growing keeps the whole example in reach, also with larger text.

## Command while filtering

Row 56. Typing "cal" into the lead shortens its list. The menu now keeps its height, so the page below no longer moves.

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| The lead's menu at rest, then with "cal" typed | 312px, then 312px | 311px, then 146px | 312px, then 312px |

## Questionnaire and Chart

Row 41. Their examples now sit in the shared frame, with its padding, border and code box. Where the page places them, such as Chart's lead without a frame, matches since [#1516](https://github.com/janhesters/remixcn/issues/1516) ([its batch](batches/1516/README.md)).

## What stays different

Two differences this comparison found are gone: [#1518](https://github.com/janhesters/remixcn/issues/1518) matched the space above the frame and the size of the page's text ([its batch](batches/1518/README.md)), and [#1517](https://github.com/janhesters/remixcn/issues/1517) put the language picker over the right-to-left examples ([summary](evidence/languages/1517/summary.md)).

| Difference | Why |
| --- | --- |
| View Code is 93.5px wide, not 101px | Its padding is the same. The text is in the reader's own sans font, since RemixCN loads none (row 9) |
| Open code has a Hide Code button beside Copy. shadcn's can't fold again | The code is a native disclosure, which opens and closes by keyboard and without JavaScript |
| An open code box is as tall as its code when that is under 288px, such as 214.5px on Card | Card's example is 7 lines long, and shadcn's is longer. Neither box has empty room below its code |
| The copy button has a transparent border and 4px of padding above and below | It's 28×28 on both sites. The border shows in forced colors |
| Keyboard focus shows a 2px outline | Row 5 |
| The code's text, and the colors of its parts | The code is RemixCN's own, colored by the site's highlighter. The plain text has shadcn's color |

## Pictures

Each picture shows shadcn, before and after at one scale: `page` is the whole window, and `frames` the frame folded and open at twice its size, with Default and Outline on Button.

| Page | 1280×800 light | 1280×800 dark | 390×844 light | 390×844 dark |
| --- | --- | --- | --- | --- |
| Button | [page](evidence/frames/1482/pairs/button-desktop-light-page.webp), [frames](evidence/frames/1482/pairs/button-desktop-light-frames.webp) | [page](evidence/frames/1482/pairs/button-desktop-dark-page.webp), [frames](evidence/frames/1482/pairs/button-desktop-dark-frames.webp) | [page](evidence/frames/1482/pairs/button-mobile-light-page.webp), [frames](evidence/frames/1482/pairs/button-mobile-light-frames.webp) | [page](evidence/frames/1482/pairs/button-mobile-dark-page.webp), [frames](evidence/frames/1482/pairs/button-mobile-dark-frames.webp) |
| Input | [page](evidence/frames/1482/pairs/input-desktop-light-page.webp), [frames](evidence/frames/1482/pairs/input-desktop-light-frames.webp) | [page](evidence/frames/1482/pairs/input-desktop-dark-page.webp), [frames](evidence/frames/1482/pairs/input-desktop-dark-frames.webp) | [page](evidence/frames/1482/pairs/input-mobile-light-page.webp), [frames](evidence/frames/1482/pairs/input-mobile-light-frames.webp) | [page](evidence/frames/1482/pairs/input-mobile-dark-page.webp), [frames](evidence/frames/1482/pairs/input-mobile-dark-frames.webp) |
| Select | [page](evidence/frames/1482/pairs/select-desktop-light-page.webp), [frames](evidence/frames/1482/pairs/select-desktop-light-frames.webp) | [page](evidence/frames/1482/pairs/select-desktop-dark-page.webp), [frames](evidence/frames/1482/pairs/select-desktop-dark-frames.webp) | [page](evidence/frames/1482/pairs/select-mobile-light-page.webp), [frames](evidence/frames/1482/pairs/select-mobile-light-frames.webp) | [page](evidence/frames/1482/pairs/select-mobile-dark-page.webp), [frames](evidence/frames/1482/pairs/select-mobile-dark-frames.webp) |
| Checkbox | [page](evidence/frames/1482/pairs/checkbox-desktop-light-page.webp), [frames](evidence/frames/1482/pairs/checkbox-desktop-light-frames.webp) | [page](evidence/frames/1482/pairs/checkbox-desktop-dark-page.webp), [frames](evidence/frames/1482/pairs/checkbox-desktop-dark-frames.webp) | [page](evidence/frames/1482/pairs/checkbox-mobile-light-page.webp), [frames](evidence/frames/1482/pairs/checkbox-mobile-light-frames.webp) | [page](evidence/frames/1482/pairs/checkbox-mobile-dark-page.webp), [frames](evidence/frames/1482/pairs/checkbox-mobile-dark-frames.webp) |
| Card | [page](evidence/frames/1482/pairs/card-desktop-light-page.webp), [frames](evidence/frames/1482/pairs/card-desktop-light-frames.webp) | [page](evidence/frames/1482/pairs/card-desktop-dark-page.webp), [frames](evidence/frames/1482/pairs/card-desktop-dark-frames.webp) | [page](evidence/frames/1482/pairs/card-mobile-light-page.webp), [frames](evidence/frames/1482/pairs/card-mobile-light-frames.webp) | [page](evidence/frames/1482/pairs/card-mobile-dark-page.webp), [frames](evidence/frames/1482/pairs/card-mobile-dark-frames.webp) |
