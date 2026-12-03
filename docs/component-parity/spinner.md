# Spinner

**Result: Pending.** This branch gives Spinner shadcn's eight examples, in its order and under its names. The spinner has the reference's role, name, size and turn in each one, also on current main with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles. What remains is RemixCN's own ring icon, choices kept for accessibility, and the shared look of the Button and Input Group around the spinners and of the theme, which the [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies. The row stays Pending until that sweep verifies the shared differences.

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

4. **The ring.** The reference draws Lucide's `loader-circle`. The contributor guide forbids copying icons from an icon library, so RemixCN draws its own ring, with a slightly shorter arc. Size, color and turn match.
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

## What completes this row

The #410 sweep reruns this comparison once the shared theme and controls settle, as [the batch README](batches/244/README.md) says, and sets the result: Fixed when only the kept differences above remain, each with its reason.
