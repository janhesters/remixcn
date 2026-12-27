# Card

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a border that adds 2px (row 10), and a named scroll area (row 69).

**Its own batch.** Since [#1536](#nova-comparison), Card's examples have shadcn's Nova spacing and inputs, and the card's edge has shadcn's color in light and dark. The card stays 2px taller, since its edge is a border that forced colors keep. The row stayed Pending then for the differences other issues own, such as the focus outline.

*Settled since:* [#1498](toggle-group.md#nova-measures-1498) gave Spacing's toggle group shadcn's 28px and pressed fill, without the bar.

The first comparison, from [PR #306](https://github.com/janhesters/remixcn/pull/306), follows. [Nova comparison](#nova-comparison) replaces its findings about the input's height, the phone's narrower preview and Image's footer.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the card's text and controls shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about muted text and the controls' darker borders.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-02 23:07 Europe/Zurich (`2026-12-02T22:07:38Z`) | 2026-12-03 20:59 Europe/Zurich (`2026-12-03T19:59:43Z`), steps at 21:03 (`2026-12-03T20:03:57Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/card, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, style `base-nova` | The same page and style, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/card/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's Pages build at `86f0456`, on main with #260's shared styles, served by `bun run preview:site`; the steps ran on the same build |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, read back from each preview | The same |
| Reproduce | [`batches/244/README.md`](batches/244/README.md) | The same |

Evidence: [before](evidence/card/baseline/summary.md) and [after](evidence/card/summary.md) summaries, each with its `capture.json`, the scripted steps in [`interactions.json`](evidence/card/interactions.json), and every preview footer's markup and look in [`footers.json`](evidence/card/footers.json).

## Example inventory

Before, RemixCN showed four examples of its own under the reference's names and had no RTL example. After, each reference example has its port, and RemixCN's earlier examples follow them with their links unchanged.

| Reference | Before | After | Before: pairs | After: pairs |
| --- | --- | --- | --- | --- |
| Lead preview | CardWithForm | CardDemo | [1280 light](evidence/card/baseline/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/lead-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/card/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/card/pairs/lead-mobile-dark-rest.webp) |
| Size | CardSizes | CardSmall | [1280 light](evidence/card/baseline/pairs/size-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/size-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/size-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/size-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/size-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/size-desktop-dark-rest.webp), [390 light](evidence/card/pairs/size-mobile-light-rest.webp), [390 dark](evidence/card/pairs/size-mobile-dark-rest.webp) |
| Spacing | CardCustomSpacing | CardSpacing | [1280 light](evidence/card/baseline/pairs/spacing-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/spacing-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/spacing-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/spacing-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/spacing-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/spacing-desktop-dark-rest.webp), [390 light](evidence/card/pairs/spacing-mobile-light-rest.webp), [390 dark](evidence/card/pairs/spacing-mobile-dark-rest.webp) |
| Edge to edge | CardEdgeToEdge | CardEdgeToEdge | [1280 light](evidence/card/baseline/pairs/edge-to-edge-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/edge-to-edge-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/edge-to-edge-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/edge-to-edge-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/edge-to-edge-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/edge-to-edge-desktop-dark-rest.webp), [390 light](evidence/card/pairs/edge-to-edge-mobile-light-rest.webp), [390 dark](evidence/card/pairs/edge-to-edge-mobile-dark-rest.webp) |
| Image | CardWithImage | CardImage | [1280 light](evidence/card/baseline/pairs/image-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/image-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/image-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/image-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/image-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/image-desktop-dark-rest.webp), [390 light](evidence/card/pairs/image-mobile-light-rest.webp), [390 dark](evidence/card/pairs/image-mobile-dark-rest.webp) |
| RTL | **Missing** | CardRtl | [1280 light](evidence/card/baseline/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/card/baseline/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/card/baseline/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/card/baseline/pairs/rtl-mobile-dark-rest.webp) | [1280 light](evidence/card/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/card/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/card/pairs/rtl-mobile-dark-rest.webp) |
| None | - | CardWithForm (RemixCN only) | n/a | [1280 light](evidence/card/pairs/with-form-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/with-form-desktop-dark-rest.webp), [390 light](evidence/card/pairs/with-form-mobile-light-rest.webp), [390 dark](evidence/card/pairs/with-form-mobile-dark-rest.webp) |
| None | - | CardSizes (RemixCN only) | n/a | [1280 light](evidence/card/pairs/sizes-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/sizes-desktop-dark-rest.webp), [390 light](evidence/card/pairs/sizes-mobile-light-rest.webp), [390 dark](evidence/card/pairs/sizes-mobile-dark-rest.webp) |
| None | - | CardWithImage (RemixCN only) | n/a | [1280 light](evidence/card/pairs/with-image-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/with-image-desktop-dark-rest.webp), [390 light](evidence/card/pairs/with-image-mobile-light-rest.webp), [390 dark](evidence/card/pairs/with-image-mobile-dark-rest.webp) |
| None | - | CardCustomSpacing (RemixCN only) | n/a | [1280 light](evidence/card/pairs/custom-spacing-desktop-light-rest.webp), [1280 dark](evidence/card/pairs/custom-spacing-desktop-dark-rest.webp), [390 light](evidence/card/pairs/custom-spacing-mobile-light-rest.webp), [390 dark](evidence/card/pairs/custom-spacing-mobile-dark-rest.webp) |

## Fixed

1. **Examples.** The lead preview is the login card, followed by Size, Spacing, Edge to edge, Image and RTL, in shadcn's order. The text, controls and layout follow shadcn's Base demos.
2. **Spacing.** Parts were 24px apart and 24px from the edge, and are now 16px, or 12px in a small card, as Nova's `--card-spacing` is. In the Spacing example, picking 16, 20, 24 or 32px sets the card's padding, its gap and the header's side padding to that value on both sites, and the picked item is the only one pressed. [The 32px pair, 390 wide](evidence/card/interaction-pairs/spacing-mobile-32px.webp), [1280 wide](evidence/card/interaction-pairs/spacing-desktop-32px.webp). By keyboard, from just before the preview, Tab reaches the same seven stops in the same order on both sites, from the 16px item through Login with Google. Tab lands on 16px, ArrowRight moves to 20px, and Space presses it, so 20px is the only pressed item and the card's padding is 20px, at 1280 and at 390. [The keyboard pair](evidence/card/interaction-pairs/spacing-keyboard-desktop.webp). The capture's own focus record starts at the card, so it leaves out the picker; this step covers the whole preview.
3. **Footer.** The footer now runs along the card's bottom edge, with a top border and a muted background, and the card drops its bottom padding, as Nova's does. Its `border` prop stays, so source written for the earlier footer keeps working, and changes nothing, since every footer draws the line.
4. **Shadow, corner and title.** The card had a small shadow and has none now. Its corner is 14px, Nova's `rounded-xl`, and the header's top corners follow it, as Nova's `rounded-t-xl` does. The title's size and line height match, also in a small card, where the line is 19.25px on both sites.
5. **Edge to edge.** RemixCN's example showed a table and now shows shadcn's terms of service in a box that scrolls. A 200px wheel scroll over the terms scrolls the box, and the card and the page stay where they are on both sites. [The scrolled pair](evidence/card/interaction-pairs/edge-scroll-desktop.webp).
6. **The login link.** "Forgot your password?" gets an underline on hover on both sites. [The hover pair](evidence/card/interaction-pairs/link-hover-desktop.webp).

## Kept for accessibility, Remix or compatibility

7. **Border, not a ring.** The reference draws its outline as a 1px `box-shadow` ring. RemixCN draws a 1px border in the same color, since forced colors drops box shadows, as the contributor guide says. So each part is 2px narrower inside the card.
8. **The terms box takes focus.** The reference's scrolling box isn't focusable. RemixCN's is a region named by the card's title, with `tabindex="0"`, so a keyboard can scroll it. WCAG 2.1.1 asks that a scrolling region be reachable by keyboard.
9. **Decorative icons.** The chevrons in Size are images in the reference's accessibility tree. RemixCN hides them, since the text says it all.
10. **Arabic marked as Arabic.** The reference's RTL example sets only `dir="rtl"`, so its Arabic text inherits the page's English. RemixCN's sets `lang="ar"` beside it, so a screen reader reads it with an Arabic voice. WCAG 3.1.2 asks that a passage in another language be marked.

11. **Every footer carries `data-border`.** The reference's footers carry only `data-slot="card-footer"`. RemixCN's also carry `data-border=""`, since every footer draws its line now and a bordered footer carried that attribute before. So styles written for a bordered footer keep matching, such as the Message Scroller examples' rule that keeps a footer's top padding only when it has the attribute. The attribute changes nothing in the footer's look. [The footer comparison](evidence/card/footers.json), read at 1280 and 390 from this branch's Pages build at `226238f` on 3 December at 22:51 Europe/Zurich (`2026-12-03T21:51:45Z`), lists the reference's six preview footers and RemixCN's ten. Each pair of the six ported examples has the same padding, 16px or 12px when small, the same 1px top line in `#e5e5e5`, the same muted band at half opacity and the same 8px gap. The one exception is Image's footer, where the reference sets no gap and RemixCN keeps 8px, as the Card's source map says. So the screenshots above stay the visual evidence.

## Open: the shared theme and controls

These are measured on every example at 1280 and 390, in the light theme, and the dark theme agrees apart from the colors. None comes from Card's own styles. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies them across the site.

12. **Text colors.** In the light theme, the text is `rgb(10, 10, 10)` on RemixCN against black, and the description `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. Both come from the theme's tokens.
13. **Fonts.** The reference renders Geist. RemixCN loads no font and names Inter before the system's fonts, so it shows the system's font where Inter isn't installed, as the contributor guide says. The sizes and line heights match.
14. **Input height.** The login card's inputs are 36px tall on RemixCN against 32px, which is Input's own style. With the fonts, that makes the login card 10px taller at 1280: 367px against 357px. At 390, the reference's preview is narrower, so its card is 260px wide against 308px, and its text wraps more: 399px against 367px. The Spacing steps keep that 10px at every spacing: 357 to 437px on the reference, 367 to 447px on RemixCN. In Edge to edge at 1280, the 200px wheel scroll reaches the end of the terms at 162px on RemixCN and 184px on the reference, since the same text takes fewer lines there. At 390, both scroll the full 200px.

## Nova comparison

[#1536](https://github.com/janhesters/remixcn/issues/1536) compared Card with shadcn's page again, before and after its fix.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23 |
| Reference | https://ui.shadcn.com/docs/components/base/card, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `5d3a65003`, before, and `f3983a426`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1536/`](batches/1536/README.md) |

[`summary.md`](evidence/card/1536/summary.md) lists every value, and [the batch's page](batches/1536/README.md#the-measured-differences) gives the result of each recorded ID.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The six shared examples | [picture](evidence/card/1536/pairs/desktop-light.webp) | [picture](evidence/card/1536/pairs/desktop-dark.webp) | [picture](evidence/card/1536/pairs/mobile-light.webp) | [picture](evidence/card/1536/pairs/mobile-dark.webp) |
| RemixCN's own four | [picture](evidence/card/1536/pairs/own-desktop-light.webp) | [picture](evidence/card/1536/pairs/own-desktop-dark.webp) | [picture](evidence/card/1536/pairs/own-mobile-light.webp) | [picture](evidence/card/1536/pairs/own-mobile-dark.webp) |

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 23 | Image: gap in the footer | 0px | 8px | 0px |
| 10 | Edge in dark, as painted | `rgb(33, 33, 33)` | `rgb(45, 45, 45)` | `rgb(33, 33, 33)` |
| 24 | With form, only RemixCN's: the field | Its Input is 32px tall with 10px corners | 36px, 8px corners | 32px, 10px corners |
| 24 | Login card: input and content | 32px and 138px | The same, since [#1491](https://github.com/janhesters/remixcn/issues/1491) | The same |
| 10 | Login card's height, at 1280 and 390 | 357px and 399px, with a 1px ring outside | 359px and 401px, with the border inside | As before |
| 10 | Edge in forced colors | None | 1px | 1px |

What still differs, all kept: the edge is a border (row 10), focus shows as an outline (row 5), and the fonts and the docs' text colors are the theme's (rows 8 and 9), all [#1479](https://github.com/janhesters/remixcn/issues/1479)'s.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
