# Separator

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the line is a border, which paints the same as shadcn's fill (row 10).

**Its own batch.** This branch gives Separator shadcn's five examples, in its order and under its names. On every example, the separator has the same role, orientation, attributes, size and color as the reference's, also on current main with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles. What still differed then was RemixCN's border, which forced colors keeps, and the shared type and colors of the text beside the lines, which the [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies. The row stayed Pending then until that sweep verifies the shared differences.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-02 23:09 Europe/Zurich (`2026-12-02T22:09:15Z`) | 2026-12-03 21:01 Europe/Zurich (`2026-12-03T20:01:49Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/separator, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, style `base-nova` | The same page and style, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/separator/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's Pages build at `86f0456`, on main with #260's shared styles, served by `bun run preview:site` |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, read back from each preview | The same |
| Reproduce | [`batches/244/README.md`](batches/244/README.md) | The same |

Evidence: [before](evidence/separator/baseline/summary.md) and [after](evidence/separator/summary.md) summaries, each with its `capture.json`.

## Example inventory

Before, RemixCN's own examples stood for the reference's, and there was no RTL example. After, each reference example has its port, and RemixCN's earlier examples follow them with their links unchanged.

| Reference | Before | After | Before: pairs | After: pairs |
| --- | --- | --- | --- | --- |
| Lead preview | SeparatorHorizontal | SeparatorDemo | [1280 light](evidence/separator/baseline/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/separator/baseline/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/separator/baseline/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/separator/baseline/pairs/lead-mobile-dark-rest.webp) | [1280 light](evidence/separator/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/lead-mobile-dark-rest.webp) |
| Vertical | SeparatorVertical | SeparatorVertical | [1280 light](evidence/separator/baseline/pairs/vertical-desktop-light-rest.webp), [1280 dark](evidence/separator/baseline/pairs/vertical-desktop-dark-rest.webp), [390 light](evidence/separator/baseline/pairs/vertical-mobile-light-rest.webp), [390 dark](evidence/separator/baseline/pairs/vertical-mobile-dark-rest.webp) | [1280 light](evidence/separator/pairs/vertical-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/vertical-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/vertical-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/vertical-mobile-dark-rest.webp) |
| Menu | SeparatorVerticalMenu | SeparatorMenu | [1280 light](evidence/separator/baseline/pairs/menu-desktop-light-rest.webp), [1280 dark](evidence/separator/baseline/pairs/menu-desktop-dark-rest.webp), [390 light](evidence/separator/baseline/pairs/menu-mobile-light-rest.webp), [390 dark](evidence/separator/baseline/pairs/menu-mobile-dark-rest.webp) | [1280 light](evidence/separator/pairs/menu-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/menu-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/menu-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/menu-mobile-dark-rest.webp) |
| List | SeparatorInList | SeparatorList | [1280 light](evidence/separator/baseline/pairs/list-desktop-light-rest.webp), [1280 dark](evidence/separator/baseline/pairs/list-desktop-dark-rest.webp), [390 light](evidence/separator/baseline/pairs/list-mobile-light-rest.webp), [390 dark](evidence/separator/baseline/pairs/list-mobile-dark-rest.webp) | [1280 light](evidence/separator/pairs/list-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/list-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/list-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/list-mobile-dark-rest.webp) |
| RTL | **Missing** | SeparatorRtl | [1280 light](evidence/separator/baseline/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/separator/baseline/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/separator/baseline/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/separator/baseline/pairs/rtl-mobile-dark-rest.webp) | [1280 light](evidence/separator/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/rtl-mobile-dark-rest.webp) |
| None | - | SeparatorHorizontal (RemixCN only) | n/a | [1280 light](evidence/separator/pairs/horizontal-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/horizontal-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/horizontal-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/horizontal-mobile-dark-rest.webp) |
| None | - | SeparatorVerticalMenu (RemixCN only) | n/a | [1280 light](evidence/separator/pairs/vertical-menu-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/vertical-menu-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/vertical-menu-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/vertical-menu-mobile-dark-rest.webp) |
| None | - | SeparatorInList (RemixCN only) | n/a | [1280 light](evidence/separator/pairs/in-list-desktop-light-rest.webp), [1280 dark](evidence/separator/pairs/in-list-desktop-dark-rest.webp), [390 light](evidence/separator/pairs/in-list-mobile-light-rest.webp), [390 dark](evidence/separator/pairs/in-list-mobile-dark-rest.webp) |

## Fixed

1. **Examples.** The lead preview is the shadcn/ui title over a line and a sentence, followed by Vertical (Blog, Docs and Source), Menu, List and RTL. As in the reference, Menu shows its third entry and separator only from 48rem, so the 390-wide pairs show two entries on both sites.
2. **The separator itself.** On every example, both sites render a `div` with `role="separator"`, `aria-orientation`, `data-orientation` and `data-slot="separator"`. Only the order of the attributes differs. The accessibility tree and the focus order match. The line is 1px in `rgb(229, 229, 229)` in the light theme on both sites.
3. **Reflow.** The Vertical row wraps at 320px with text at 200%, which the display fixture's reflow test checks.

## Kept for accessibility

4. **A border, not a background.** The reference paints the line as its background. RemixCN draws it as a 1px border in the same color, since forced colors drops backgrounds and keeps borders, as the contributor guide says. The display test checks that the separator stays visible in forced colors.
5. **Arabic marked as Arabic.** The reference's RTL example sets only `dir="rtl"`, so its Arabic text inherits the page's English. RemixCN's sets `lang="ar"` beside it, so a screen reader reads it with an Arabic voice. WCAG 3.1.2 asks that a passage in another language be marked.

## Open: the shared theme

These are measured on every example at 1280 and 390, in the light theme, and the dark theme agrees apart from the colors. None comes from Separator's own styles. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies them across the site.

6. **Fonts.** The reference renders Geist. RemixCN loads no font and names Inter before the system's fonts, so it shows the system's font where Inter isn't installed, as the contributor guide says. The text's sizes and line heights match.
7. **Text colors.** In the light theme, the text is `rgb(10, 10, 10)` on RemixCN against black, and muted text `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. Both come from the theme's tokens. The lines themselves match.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
