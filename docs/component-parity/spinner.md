# Spinner

**Result: Pending.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova, and [#1640](#the-payment-items-corners) gave the demo's item shadcn's 16px corners since. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: it stops with reduced motion (row 59), and the search field's type.

**Its own batch.** Spinner has shadcn's eight examples, in its order and under its names, and draws the same icon, pixel for pixel, since [#1502](#nova-comparison). Its role, size, stroke, color and turn match too. It stops for reduced motion and names what it waits for, on purpose. The row stayed Pending then for the differences that other issues own, such as Item's padding and Button's cursor around the spinners.

The sections from the capture inputs to the open differences date from the first batch, before #1502.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-02 23:14 Europe/Zurich (`2026-12-02T22:14:57Z`), steps at 23:18 | 2026-12-03 21:03 Europe/Zurich (`2026-12-03T20:03:15Z`), steps at 21:03 (`2026-12-03T20:03:57Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/spinner, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, style `base-nova` | The same page and style, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/spinner/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's Pages build at `86f0456`, on main with #260's shared styles, served by `bun run preview:site`; the steps ran on the same build |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, read back from each preview | The same |
| Reproduce | [`batches/244/README.md`](batches/244/README.md) | The same |

Evidence: [before](evidence/spinner/baseline/summary.md) and [after](evidence/spinner/summary.md) summaries, each with its `capture.json`, and the motion steps in [`interactions.json`](evidence/spinner/interactions.json).

## Example inventory

Before, RemixCN's Sizes example was also its lead preview, its field example stood for Input Group, and Customization, Empty and RTL had no counterpart. After, each reference example has its port, and RemixCN's field example follows them.

| Reference | Before | After | Before: pairs | After: pairs |
| --- | --- | --- | --- | --- |
| Lead preview | SpinnerSizes | SpinnerDemo | [1280 light](evidence/spinner/baseline/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/lead-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/lead-mobile-dark-rest.webp) |
| Customization | **Missing** | SpinnerCustom | [1280 light](evidence/spinner/baseline/pairs/customization-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/customization-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/customization-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/customization-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/customization-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/customization-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/customization-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/customization-mobile-dark-rest.webp) |
| Size | SpinnerSizes | SpinnerSizes | [1280 light](evidence/spinner/baseline/pairs/size-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/size-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/size-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/size-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/size-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/size-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/size-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/size-mobile-dark-rest.webp) |
| Button | SpinnerInButtons | SpinnerInButtons | [1280 light](evidence/spinner/baseline/pairs/button-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/button-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/button-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/button-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/button-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/button-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/button-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/button-mobile-dark-rest.webp) |
| Badge | SpinnerInBadges | SpinnerInBadges | [1280 light](evidence/spinner/baseline/pairs/badge-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/badge-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/badge-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/badge-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/badge-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/badge-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/badge-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/badge-mobile-dark-rest.webp) |
| Input Group | SpinnerInField | SpinnerInputGroup | [1280 light](evidence/spinner/baseline/pairs/input-group-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/input-group-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/input-group-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/input-group-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/input-group-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/input-group-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/input-group-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/input-group-mobile-dark-rest.webp) |
| Empty | **Missing** | SpinnerEmpty | [1280 light](evidence/spinner/baseline/pairs/empty-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/empty-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/empty-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/empty-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/empty-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/empty-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/empty-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/empty-mobile-dark-rest.webp) |
| RTL | **Missing** | SpinnerRtl | [1280 light](evidence/spinner/baseline/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/spinner/baseline/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/spinner/baseline/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/spinner/baseline/pairs/rtl-mobile-dark-rest.webp) | [1280 light](evidence/spinner/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/rtl-mobile-dark-rest.webp) |
| None | - | SpinnerInField (RemixCN only) | n/a | [1280 light](evidence/spinner/pairs/in-field-desktop-light-rest.webp), [1280 dark](evidence/spinner/pairs/in-field-desktop-dark-rest.webp), [390 light](evidence/spinner/pairs/in-field-mobile-light-rest.webp), [390 dark](evidence/spinner/pairs/in-field-mobile-dark-rest.webp) |

## Fixed

1. **Examples.** The lead preview is the payment row with its spinner, followed by Customization, Size, Button, Badge, Input Group, Empty and RTL, with the reference's text and layout.
2. **The spinner.** In the lead preview, Customization and Input Group, both sites expose one `status` named "Loading", and in RTL one `status` (see finding 8 for its name), 16px square, in the text color. Both turn it once a second, linearly and without end.
3. **Sizes.** Size shows 12, 16, 24 and 32px spinners on both sites. The row wraps at 320px with text at 200%, which the display fixture's reflow test checks.

## Kept for accessibility or the contributor guide

4. **The ring.** The reference draws Lucide's `loader-circle`. The contributor guide forbids copying icons from an icon library, so RemixCN drew its own ring, with a slightly shorter arc. R-1228 replaced that rule, and [#1502](#nova-comparison) draws Lucide's.
5. **Reduced motion.** With `prefers-reduced-motion: reduce`, the reference keeps turning, and RemixCN stops, as the contributor guide asks of every animation.
6. **Names.** In Size, each RemixCN spinner says which one it is, such as "Loading, small", where every reference spinner says "Loading". In Button and Badge, the text beside the spinner already says what happens, so RemixCN hides the spinner, where the reference announces a "Loading" status next to the text.
7. **The send button's name.** In Input Group, both send buttons are named "Send": the reference by hidden text, RemixCN by its icon's label. The capture's focus record reads only a button's own text and label, so it lists RemixCN's without a name. An accessibility snapshot of the built page shows `button "Send"`.
8. **Arabic marked as Arabic.** The reference's RTL example sets only `dir="rtl"`, and its spinner says "Loading" in English. RemixCN's sets `lang="ar"` beside it and names its status "جارٍ التحميل", so a screen reader announces it in the example's language. So the RTL accessibility tree differs. WCAG 3.1.2 asks that a passage in another language be marked.

## Open: the shared theme and controls

These are measured on every example at 1280 and 390, in the light theme. None comes from Spinner's own styles. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies them across the site.

9. **Button.** The small buttons' text is 12.8px on both sites now, but its line is 18.29px on RemixCN against 22.4px, and a disabled button shows a `not-allowed` cursor on RemixCN. Both are Button's own styles.
10. **Input Group.** The reference dims a disabled Input Group and gives it a muted background; RemixCN's keeps its border and white background, which is Input Group's own style. [The pair](evidence/spinner/pairs/input-group-desktop-light-rest.webp).
11. **Type and colors.** The reference renders Geist, and the text that sets no size of its own inherits 15px on a 26.25px line from its page. RemixCN loads no font, as the contributor guide says, and its page gives 16px on a 24px line. In the light theme, the text is `rgb(10, 10, 10)` on RemixCN against black, and muted text `rgb(110, 111, 111)` against `rgb(115, 115, 115)`, from the theme's tokens. In Empty, the media icon now matches: 16px on a 32px tile, as [Empty's finding 3](empty.md#fixed) says.

The summary's "Dark too" column, which says whether the dark theme rendered the same structure as the light one on both sites, changes from run to run on both sites, as it did before the fix. The light theme's structure, accessibility tree and focus order are the same in every run.

## Nova comparison

[#1502](https://github.com/janhesters/remixcn/issues/1502) compared Spinner with shadcn's page before and after its fix ([PR #1531](https://github.com/janhesters/remixcn/pull/1531)).

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T07:21:48.078Z` |
| Reference | https://ui.shadcn.com/docs/components/base/spinner, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `2cc648d39`, before, and `07b205281`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1502/`](batches/1502/README.md) |

[`summary.md`](evidence/spinner/1502/summary.md) lists every value, and [`spinner.json`](evidence/spinner/1502/spinner.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The eight examples | [picture](evidence/spinner/1502/pairs/examples-desktop-light.webp) | [picture](evidence/spinner/1502/pairs/examples-desktop-dark.webp) | [picture](evidence/spinner/1502/pairs/examples-mobile-light.webp) | [picture](evidence/spinner/1502/pairs/examples-mobile-dark.webp) |
| One 32px spinner, eight times as large | [picture](evidence/spinner/1502/pairs/large-desktop-light.webp) | [picture](evidence/spinner/1502/pairs/large-desktop-dark.webp) | [picture](evidence/spinner/1502/pairs/large-mobile-light.webp) | [picture](evidence/spinner/1502/pairs/large-mobile-dark.webp) |

### What it measured

Every value reads the same at both sizes in both themes, unless the table says otherwise.

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 60 | Drawing | Lucide's `loader-circle` | A ring with a shorter arc | Lucide's `loader-circle` |
| 60 | Drawn pixels that differ from Nova's, light | - | 1,811 of 11,218 | 0 of 11,218 |
| 60 | The same, dark | - | 1,800 of 11,209 | 0 of 11,209 |
| 22 | Customization's icon | Lucide's `loader` | Rays drawn for RemixCN | Lucide's `loader` |
| 23 | Size at rest and in a small Button | 16×16px | 16×16px | 16×16px |
| 23 | Size in a Badge | 12×12px | 12×12px | 12×12px |
| 23 | The Size example | 12, 16, 24 and 32px | The same | The same |
| 23 | Stroke | 2 of 24, round ends, the text color | The same | The same |
| 23 | Border, margin and padding | 0px | 0px | 0px |
| 23 | Color in an Input Group | `rgb(115, 115, 115)`, dark `rgb(161, 161, 161)` | The same | The same |
| 15 | Cursor | `auto`, `default` in a disabled Button, `text` in an Input Group | The same | The same |
| 59 | Turn | Once a second, linear, endless | The same | The same |
| 59 | Turn with reduced motion | Keeps turning | Still | Still |

- **Pointer, keyboard and touch.** A spinner isn't a control. On all three, a click or a tap on it does nothing, and it takes no focus.
- **The other pages.** Attachment, Badge, Button, Data Table, Empty, Input Group, Marker and Trace show the new ring at rest. Message and Questionnaire show theirs only after an action. No file of the built site holds the old ring any more, where 32 did before.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| It stops for reduced motion, and shadcn's keeps turning | It follows the reader's setting ([row 59](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Spinners beside text that says the same are hidden, the Size example names each one, and the Arabic one has an Arabic name | A screen reader hears what's pending once, in its language (rows 18 to 20) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| The text color is `rgb(10, 10, 10)` in light, against `rgb(0, 0, 0)` | shadcn's docs page sets its own black. RemixCN's is the Neutral theme's (row 8) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| The Item, Button, Input Group and fonts around the spinners | Those parts own them (rows 9, 15, 24 and 29) | [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1490](https://github.com/janhesters/remixcn/issues/1490), [#1492](https://github.com/janhesters/remixcn/issues/1492), [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| A preset with another icon library keeps Lucide's ring, and shadcn's Spinner takes the library's own loader | An installed icon library replaces `icons.tsx`, and Spinner draws its own icon. Create's preview shows the same ring as the installed app. The default preset is Lucide | None yet. #1502 asks its PM to route it |

### The recorded catalog comparison

[Its record of Spinner](https://github.com/janhesters/remixcn/blob/468b60685fe7eb2910e45434be3235a17811a03e/docs/component-parity/styles/spinner.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) measured no difference in a spinner's size, spacing or border. It didn't read the drawing. What it lists:

| Measured difference | Disposition |
| --- | --- |
| `rest` / `root` / `font-family` | A spinner has no text |
| `root` / `color`, light | shadcn's docs page, as above |
| `Customization` / `root` / `color`, not read on RemixCN | Read here: the same as the lead's, `rgb(10, 10, 10)` in light and `rgb(250, 250, 250)` in dark, where shadcn's are `rgb(0, 0, 0)` and `rgb(250, 250, 250)` |
| `control` / `target`, `hover`, `pressed`, `click`, `tap`, `cursor`, `focus ring` and `label` | About the buttons and fields around the spinners, which their own issues own |
| `In field` / `presence` | RemixCN's own example |

## The payment item's corners

[#1640](https://github.com/janhesters/remixcn/issues/1640) compared the item in the demo and in the right-to-left example with shadcn's page on 27 December 2026, before and after its fix. Its corners are 16px now, as shadcn's, where they were 10px. Its size, padding, fill, status and turn are as before, and every other item keeps its 10px. Where shadcn's corners stay 16px whatever radius an app sets, RemixCN's follow the app's radius tokens. [The batch's page](batches/1640/README.md) has the inputs, every value, the pictures and how to run it again.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
