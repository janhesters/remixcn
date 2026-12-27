# Carousel

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a stop button and keys (row 105), focus stays on the button (row 85), and the arrows go below where shadcn's are cut off.

**Its own batch.** Carousel has shadcn's seven examples, in its order. Since [#1512](#nova-comparison), Vertical and Autoplay are as tall as shadcn's, and autoplay stays stopped after a hover or a touch. The row stayed Pending then for the differences other issues own, such as the Card's border.

The first comparison is in [the batch's page](rows/245-carousel-resizable-scroll-area.md#carousel).

## Nova comparison

[#1512](https://github.com/janhesters/remixcn/issues/1512) compared Carousel with shadcn's page before and after its fix ([PR #1548](https://github.com/janhesters/remixcn/pull/1548)).

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T08:52:56.976Z` |
| Reference | https://ui.shadcn.com/docs/components/base/carousel, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `d80445680`, before, and `6a4717690`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1512/`](batches/1512/README.md) |

[`summary.md`](evidence/carousel/1512/summary.md) lists every value, and [`carousel.json`](evidence/carousel/1512/carousel.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Vertical | [picture](evidence/carousel/1512/pairs/orientation-desktop-light.webp) | [picture](evidence/carousel/1512/pairs/orientation-desktop-dark.webp) | [picture](evidence/carousel/1512/pairs/orientation-mobile-light.webp) | [picture](evidence/carousel/1512/pairs/orientation-mobile-dark.webp) |
| Autoplay | [picture](evidence/carousel/1512/pairs/plugins-desktop-light.webp) | [picture](evidence/carousel/1512/pairs/plugins-desktop-dark.webp) | [picture](evidence/carousel/1512/pairs/plugins-mobile-light.webp) | [picture](evidence/carousel/1512/pairs/plugins-mobile-dark.webp) |
| The other five examples | [picture](evidence/carousel/1512/pairs/others-desktop-light.webp) | [picture](evidence/carousel/1512/pairs/others-desktop-dark.webp) | [picture](evidence/carousel/1512/pairs/others-mobile-light.webp) | [picture](evidence/carousel/1512/pairs/others-mobile-dark.webp) |
| With the keyboard's focus on Next, Vertical and Autoplay | [picture](evidence/carousel/1512/pairs/focused-desktop-light.webp) | [picture](evidence/carousel/1512/pairs/focused-desktop-dark.webp) | [picture](evidence/carousel/1512/pairs/focused-mobile-light.webp) | [picture](evidence/carousel/1512/pairs/focused-mobile-dark.webp) |

### What changed

Every value reads the same in both themes.

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 106 | Vertical: height of the view | 266px | 270px | 266px |
| 36 | Vertical: a card with its hairline | 118px tall | 125px tall | 118px tall |
| 36 | Vertical: from one card to the next | 135px | 137px | 135px |
| 36 | Vertical: padding around the number | 24px | 0px above and below, 24px beside | 24px |
| 23 | Vertical: Next while the mouse presses it | Moves 1px down | Moves 1px left | Moves 1px down |
| 105 | Vertical: Left and Right | Move it | Do nothing | Move it |
| 23 | Autoplay: height, 1280 and 390 wide | 352px, 192px | 392px, 232px | 352px, 192px |
| 23 | Autoplay: Previous and Next, from the top, 1280 and 390 wide | 162px, 82px | 182px, 102px | 162px, 82px |
| 156 | Autoplay after the mouse left | Stays stopped | Starts again | Stays stopped |
| 156 | Autoplay after a tap on Next and one on the page | Stays stopped | Starts again | Stays stopped |
| 156 | Autoplay after a swipe on a slide that scrolls the page | Stays stopped | Goes on | Stays stopped |

- **Vertical's height.** shadcn's list is 270px tall and starts 4px above its view, which shows the other 266px. RemixCN's view had the 270px.
- **The stop button.** It stood in a row of its own under the slides, which made the carousel 40px taller and moved Previous and Next off the slide's middle. Now it sits in the slide's lower corner.

### What stayed the same

| Row | Part | Nova | Before and after |
| --- | --- | --- | --- |
| 23 | Previous and Next | 28×28px | 28×28px |
| 23 | Pixels of Next that take a press, 1280 wide | 673px² | 673px² |
| 23 | Border of Next | 1px, `rgb(229, 229, 229)`, dark white at 15% | The same |
| 23 | Card corners and padding | 14px, 16px above and below | The same |
| 23 | Card fill | `rgb(255, 255, 255)`, dark `rgb(23, 23, 23)` | The same |
| 23 | Room between the slides | 16px, 4px in Spacing and Vertical | The same |
| 85 | Focus after Enter on Next up to the last slide | Falls to the page | Stays on Next |
| 105 | Left and Right in right-to-left text | Right always goes forward | Left goes forward, as the text reads |

### Pointer, keyboard and touch

- **Presses.** A click on the wide window works in the middle and one pixel inside the top, right and bottom edge of Next, in the four examples tested. So does a tap at the phone's size. Before, Vertical's button moved sideways under the finger, and the tap at its right edge did nothing.
- **Focus.** While the keyboard's focus is inside, RemixCN's slides wait, and they go on once it leaves. shadcn's keep moving under a focused button. Waiting lets a keyboard user read the slide, and nothing is missing afterwards.
- **Reduced motion.** RemixCN's slides stand still. shadcn's keep moving.
- **The stop button.** It stops and starts the slides by click and by tap. Started again, they go on after the mouse left or the page was tapped.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| A card's hairline is a 1px border inside its box, against a 1px shadow around it. So a card is drawn 2px smaller where its box has a set size, and its box is 2px taller where the number sets it: in Vertical, and in Sizes on a phone | Forced colors keep borders and drop shadows (row 10) | [#1536](https://github.com/janhesters/remixcn/issues/1536) for the size, [#1479](https://github.com/janhesters/remixcn/issues/1479) for the border |
| Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus stays on Next at the last slide | A keyboard user keeps their place (row 85) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The stop button, the slides as a Tab stop, the announcements, Up and Down, and keys that follow the text's direction | Moving content needs a stop, and the keys match what the reader sees (row 105) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Slides that wait for focus and for reduced motion | As above. Nothing else moves under a reader (row 105) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| At 390px, Vertical is 276px wide, against 260px | The docs pad their previews differently | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| The number and the hairline are `rgb(10, 10, 10)` in light, against `rgb(0, 0, 0)` | shadcn's docs page sets its own black. RemixCN's is the Neutral theme's (row 8) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

### The recorded catalog comparison

[The comparison of 23 December](style-differences.md) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) gives each difference an ID. These are Carousel's Fix rows. [The Keep rows](style-differences-keep.md) stay as they are, apart from `carousel-5d077`, the stop button, which is still there in its new place.

| ID | Measured difference | Disposition |
| --- | --- | --- |
| `carousel-ea5e9` | Vertical is 270px tall, against 266px | Fixed here |
| `carousel-6a63e` | Vertical's item is 133px tall, against 135px | Fixed here in effect: cards come 135px apart on both. shadcn's item holds the 4px between them as padding, RemixCN's list as a gap |
| `carousel-87ed8` | Vertical's card is 125px tall, against 116px | Fixed here: 118px with the hairline on both. The box is still 2px taller, for the border above |
| `carousel-799c9` | Vertical's pressed button moves sideways | Fixed here |
| `carousel-7df83`, `carousel-a8336` | Autoplay is 392px and 232px tall, against 352px and 192px | Fixed here |
| `carousel-180bb`, `carousel-c81f7` | RTL's height wasn't read on shadcn's page | Read here: 352px and 224px on both, before and after |
| `carousel-04b90` | The hand over Next | Fixed by [#1490](https://github.com/janhesters/remixcn/issues/1490): the arrow on both |
| `carousel-b2df1`, `carousel-e53a4` | On a phone, Sizes is 126px tall, against 124px, and its card 118px, against 116px | The card's border again, not the page's width: the view is 192px wide on both. [#1482](https://github.com/janhesters/remixcn/issues/1482) owns the rows |

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
