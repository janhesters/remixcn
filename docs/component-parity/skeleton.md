# Skeleton

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the pulse stops with reduced motion (row 59), loading is announced (row 96), and the shapes keep an edge in forced colors (row 95).

**Its own batch.** This branch gives Skeleton shadcn's seven examples, in its order, under its names and at its sizes. The pulse runs the same, and stops only under reduced motion on RemixCN. On current main, with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles, the shapes' corners match too. What still differed then was three choices kept for accessibility and the shared type and colors of the text around the shapes, which the [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies. The row stayed Pending then until that sweep verifies the shared differences.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-02 23:13 Europe/Zurich (`2026-12-02T22:13:40Z`), steps at 23:18 | 2026-12-03 21:02 Europe/Zurich (`2026-12-03T20:02:36Z`), steps at 21:03 (`2026-12-03T20:03:57Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/skeleton, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, style `base-nova` | The same page and style, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/skeleton/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's Pages build at `86f0456`, on main with #260's shared styles, served by `bun run preview:site`; the steps ran on the same build |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, read back from each preview | The same |
| Reproduce | [`batches/244/README.md`](batches/244/README.md) | The same |

Evidence: [before](evidence/skeleton/baseline/summary.md) and [after](evidence/skeleton/summary.md) summaries, each with its `capture.json`, and the motion steps in [`interactions.json`](evidence/skeleton/interactions.json).

## Example inventory

Before, RemixCN's Avatar example was also its lead preview, and there was no RTL example. After, each reference example has its port, and RemixCN's Reload example follows them.

| Reference | Before | After | Before: pairs | After: pairs |
| --- | --- | --- | --- | --- |
| Lead preview | SkeletonAvatar | SkeletonDemo | [1280 light](evidence/skeleton/baseline/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/lead-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/lead-mobile-dark-rest.webp) |
| Avatar | SkeletonAvatar | SkeletonAvatar | [1280 light](evidence/skeleton/baseline/pairs/avatar-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/avatar-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/avatar-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/avatar-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/avatar-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/avatar-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/avatar-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/avatar-mobile-dark-rest.webp) |
| Card | SkeletonCard | SkeletonCard | [1280 light](evidence/skeleton/baseline/pairs/card-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/card-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/card-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/card-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/card-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/card-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/card-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/card-mobile-dark-rest.webp) |
| Text | SkeletonText | SkeletonText | [1280 light](evidence/skeleton/baseline/pairs/text-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/text-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/text-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/text-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/text-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/text-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/text-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/text-mobile-dark-rest.webp) |
| Form | SkeletonForm | SkeletonForm | [1280 light](evidence/skeleton/baseline/pairs/form-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/form-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/form-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/form-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/form-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/form-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/form-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/form-mobile-dark-rest.webp) |
| Table | SkeletonTable | SkeletonTable | [1280 light](evidence/skeleton/baseline/pairs/table-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/table-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/table-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/table-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/table-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/table-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/table-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/table-mobile-dark-rest.webp) |
| RTL | **Missing** | SkeletonRtl | [1280 light](evidence/skeleton/baseline/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/rtl-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/rtl-mobile-dark-rest.webp) |
| Reload | SkeletonReload | SkeletonReload | [1280 light](evidence/skeleton/baseline/pairs/reload-desktop-light-rest.webp), [1280 dark](evidence/skeleton/baseline/pairs/reload-desktop-dark-rest.webp), [390 light](evidence/skeleton/baseline/pairs/reload-mobile-light-rest.webp), [390 dark](evidence/skeleton/baseline/pairs/reload-mobile-dark-rest.webp) | [1280 light](evidence/skeleton/pairs/reload-desktop-light-rest.webp), [1280 dark](evidence/skeleton/pairs/reload-desktop-dark-rest.webp), [390 light](evidence/skeleton/pairs/reload-mobile-light-rest.webp), [390 dark](evidence/skeleton/pairs/reload-mobile-dark-rest.webp) |

## Fixed

1. **Examples.** The lead preview is a 48px circle beside two lines of 250px and 200px, followed by Avatar, Card, Text, Form, Table and RTL, with the reference's shapes and sizes. The first shape of each example, which the capture measures, has the reference's width and height at 1280. The text bars beside a circle keep theirs too: 250px and 200px in the lead preview and RTL, 150px and 100px in Avatar, at 1280. At 390 they shrink to fit the preview, to 244px and 195px in the lead preview, and at 320px with text at 200% the page still doesn't scroll sideways. The one exception is the Card example's, which is 1.3px narrower because the card's border takes 2px of its width (see [Card's finding 7](card.md#kept-for-accessibility-remix-or-compatibility)).
2. **Pulse.** Both sites pulse the shapes over 2s, `cubic-bezier(0.4, 0, 0.6, 1)`, without end.

## Kept for accessibility

3. **Reduced motion.** With `prefers-reduced-motion: reduce`, the reference keeps pulsing, and RemixCN stops, as the contributor guide asks of every animation.
4. **Hidden shapes.** RemixCN marks each shape `aria-hidden="true"` and puts the example in a busy region with a status that says what loads, so a screen reader hears "Loading the profile" instead of nothing. The reference's shapes are plain `div`s.
5. **A transparent border.** RemixCN gives each shape a 1px transparent border, which turns `CanvasText` in forced colors, so a shape stays visible there. The display test checks it.
6. **Arabic marked as Arabic.** The reference's RTL example sets only `dir="rtl"`. RemixCN's sets `lang="ar"` on the wrapper that holds the shapes and their hidden Arabic status, so a screen reader reads the status with an Arabic voice. WCAG 3.1.2 asks that a passage in another language be marked.

## Open: the shared theme

These are measured on every example at 1280 and 390, in the light theme, and the dark theme agrees apart from the colors. None comes from Skeleton's own styles. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies them across the site.

7. **Type and colors.** The reference renders Geist, and the text that sets no size of its own inherits 15px on a 26.25px line from its page. RemixCN loads no font, as the contributor guide says, and its page gives 16px on a 24px line. In the light theme, the text is `rgb(10, 10, 10)` on RemixCN against black, and muted text `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. Both come from the theme's tokens. The shapes' color, sizes and corners match: `rounded-md` is 8px on both sites now, and round shapes are fully round on both.

The capture finds no Skeleton in RemixCN's own Reload example at rest, which shows its loaded content and a Reload button, so it reads "no root" there and keeps only its rest screenshots. It has no reference to compare with. The display test checks its shapes while it reloads.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
