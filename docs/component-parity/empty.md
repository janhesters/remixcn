# Empty

**Result: Pending.** This branch gives Empty shadcn's seven examples, in its order and under its names, lets them fill their preview as shadcn's do, and gives the Empty component Nova's measures on current main, with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles: its padding, corner, icon tile, icon, gap and title. What still differs comes from the shared theme, the docs preview and the shared controls, which the [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies, plus two differences kept for accessibility. The row stays Pending until that sweep verifies the shared differences.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-02 23:08 Europe/Zurich (`2026-12-02T22:08:33Z`) | 2026-12-03 21:01 Europe/Zurich (`2026-12-03T20:01:04Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/empty, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, style `base-nova` | The same page and style, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/empty/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's Pages build at `86f0456`, on main with #260's shared styles, served by `bun run preview:site` |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, read back from each preview | The same |
| Reproduce | [`batches/244/README.md`](batches/244/README.md) | The same |

Evidence: [before](evidence/empty/baseline/summary.md) and [after](evidence/empty/summary.md) summaries, each with its `capture.json`.

## Example inventory

Before, one RemixCN example stood for both Outline and Background, and another for both Avatar and Avatar Group, and there was no RTL example. After, each reference example has its own port, and RemixCN's earlier examples follow them with their links unchanged.

| Reference | Before | After | Before: pairs | After: pairs |
| --- | --- | --- | --- | --- |
| Lead preview | EmptyBasic | EmptyDemo | [1280 light](evidence/empty/baseline/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/lead-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/lead-mobile-dark-rest.webp) |
| Outline | EmptyOutlineAndBackground | EmptyOutline | [1280 light](evidence/empty/baseline/pairs/outline-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/outline-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/outline-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/outline-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/outline-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/outline-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/outline-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/outline-mobile-dark-rest.webp) |
| Background | EmptyOutlineAndBackground | EmptyBackground | [1280 light](evidence/empty/baseline/pairs/background-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/background-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/background-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/background-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/background-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/background-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/background-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/background-mobile-dark-rest.webp) |
| Avatar | EmptyWithAvatars | EmptyAvatar | [1280 light](evidence/empty/baseline/pairs/avatar-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/avatar-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/avatar-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/avatar-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/avatar-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/avatar-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/avatar-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/avatar-mobile-dark-rest.webp) |
| Avatar Group | EmptyWithAvatars | EmptyAvatarGroup | [1280 light](evidence/empty/baseline/pairs/avatar-group-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/avatar-group-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/avatar-group-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/avatar-group-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/avatar-group-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/avatar-group-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/avatar-group-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/avatar-group-mobile-dark-rest.webp) |
| InputGroup | EmptyWithSearch | EmptyInputGroup | [1280 light](evidence/empty/baseline/pairs/input-group-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/input-group-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/input-group-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/input-group-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/input-group-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/input-group-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/input-group-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/input-group-mobile-dark-rest.webp) |
| RTL | **Missing** | EmptyRtl | [1280 light](evidence/empty/baseline/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/rtl-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/rtl-mobile-dark-rest.webp) |
| None | - | EmptyBasic (RemixCN only) | n/a | [1280 light](evidence/empty/pairs/basic-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/basic-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/basic-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/basic-mobile-dark-rest.webp) |
| None | - | EmptyOutlineAndBackground (RemixCN only) | n/a | [1280 light](evidence/empty/pairs/outline-and-background-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/outline-and-background-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/outline-and-background-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/outline-and-background-mobile-dark-rest.webp) |
| None | - | EmptyWithAvatars (RemixCN only) | n/a | [1280 light](evidence/empty/pairs/with-avatars-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/with-avatars-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/with-avatars-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/with-avatars-mobile-dark-rest.webp) |
| None | - | EmptyWithSearch (RemixCN only) | n/a | [1280 light](evidence/empty/pairs/with-search-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/with-search-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/with-search-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/with-search-mobile-dark-rest.webp) |
| Loading | EmptyLoading | EmptyLoading | [1280 light](evidence/empty/baseline/pairs/loading-desktop-light-rest.webp), [1280 dark](evidence/empty/baseline/pairs/loading-desktop-dark-rest.webp), [390 light](evidence/empty/baseline/pairs/loading-mobile-light-rest.webp), [390 dark](evidence/empty/baseline/pairs/loading-mobile-dark-rest.webp) | [1280 light](evidence/empty/pairs/loading-desktop-light-rest.webp), [1280 dark](evidence/empty/pairs/loading-desktop-dark-rest.webp), [390 light](evidence/empty/pairs/loading-mobile-light-rest.webp), [390 dark](evidence/empty/pairs/loading-mobile-dark-rest.webp) |

## Fixed

1. **Examples.** The lead preview is the projects demo, with Create Project, Import Project and Learn More, followed by Outline, Background, Avatar, Avatar Group, InputGroup and RTL. The text, avatars, search field and key hint follow shadcn's Base demos.
2. **Width.** The examples now fill their preview's width, as the reference's do. Before, they shrank to their content.
3. **Nova's measures.** Measured on every example at 1280 and 390 in both themes, these now match the reference: the 24px padding (it was `clamp(1rem, 8%, 3rem)`, 47px at 1280), the 14px corner (6px), the 32px icon tile with its 10px corner (40px and 6px), the 16px icon (24px), the 10px gap between the header and the content (16px), and the title's 14px text on a 20px line (18px on 28px). The lead preview is 261.5px tall on both sites at both widths.

## Kept for accessibility

4. **The search field has a name.** In InputGroup, the reference's field is named only by its placeholder, "Try searching for pages...". RemixCN's has the label "Search pages" and keeps the placeholder, since a placeholder disappears once the reader types. The search icon is an image in the reference's accessibility tree, and RemixCN hides it. The focus order is the same: the field, then "Contact support".
5. **Arabic marked as Arabic.** The reference's RTL example sets only `dir="rtl"`, so its Arabic text inherits the page's English. RemixCN's sets `lang="ar"` beside it, so a screen reader reads it with an Arabic voice. WCAG 3.1.2 asks that a passage in another language be marked.

## Open: the shared theme, docs preview and controls

These are measured on every example at 1280 and 390, in the light theme, and the dark theme agrees apart from the colors. None comes from Empty's own styles. The [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies them across the site.

6. **Text colors.** In the light theme, the text is `rgb(10, 10, 10)` on RemixCN against black, and the description `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. Both come from the theme's tokens.
7. **Inherited type.** The parts that set no size of their own inherit 16px on a 24px line on RemixCN, against 15px on a 26.25px line, from the page around the preview. The reference renders Geist; RemixCN loads no font, as the contributor guide says. The title, description and content set their own sizes, which match.
8. **The preview's size.** The reference's previews are wider at 1280, 638px against 590px, and some narrower, 558px. So a description wraps differently in a few examples, and Outline is 215.5px tall on the reference against 192.75px at 1280, and the same 215.5px at 390. Background's `h-full` fills the reference's 384px preview, and RemixCN's 217.5px, since the docs preview centers its example in a padded frame. The docs renderer owns the preview frame, so that one goes to its owner.
9. **Input height.** In InputGroup, the search field is 36px tall on RemixCN against 32px, which is Input Group's own style, so the example is 206.25px tall against 202.25px.

## What completes this row

The #410 sweep reruns this comparison once the shared theme, the docs preview and the controls settle, as [the batch README](batches/244/README.md) says, and sets the result: Fixed when only the kept differences above remain, each with its reason.
