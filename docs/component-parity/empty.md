# Empty

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: initials for photos (row 21), and the search field's type.

**Its own batch.** This branch gives Empty shadcn's seven examples, in its order and under its names, lets them fill their preview as shadcn's do, and gives the Empty component Nova's measures on current main, with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles: its padding, corner, icon tile, icon, gap and title. What still differed then came from the shared theme, the docs preview and the shared controls, which the [#410](https://github.com/janhesters/remixcn/issues/410) sweep verifies, plus two differences kept for accessibility. The row stayed Pending then until that sweep verifies the shared differences.

*Settled since:* [#1518](https://github.com/janhesters/remixcn/issues/1518) gave the page shadcn's text, 15px on a 26.25px line at 1280 and 18.9px on 33.075px at 390, so an example no longer differs by the text it inherits.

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
8. **The preview's size.** The reference's previews are wider at 1280, 638px against 590px, and some narrower, 558px. So a description wraps differently in a few examples, and Outline is 215.5px tall on the reference against 192.75px at 1280, and the same 215.5px at 390. Background's `h-full` fills the reference's 384px preview, and RemixCN's 217.5px, since the docs preview centers its example in a padded frame. The docs renderer owns the preview frame, so that one goes to its owner. [#1538](#nova-comparison) fixed it since.
9. **Input height.** In InputGroup, the search field is 36px tall on RemixCN against 32px, which is Input Group's own style, so the example is 206.25px tall against 202.25px.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.

## Nova comparison

[#1538](https://github.com/janhesters/remixcn/issues/1538) compared the seven examples with shadcn's page again, before and after its fix.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T16:55:34.626Z` |
| Reference | https://ui.shadcn.com/docs/components/base/empty, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `5d3a65003`, before, and `9ceddec8b`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1538/`](batches/1538/README.md) |

[`summary.md`](evidence/empty/1538/summary.md) lists every value, and [`empty.json`](evidence/empty/1538/empty.json) every reading. Each picture shows the reference, before and after side by side at one scale and in one font.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Lead preview | [picture](evidence/empty/1538/pairs/lead-desktop-light.webp) | [picture](evidence/empty/1538/pairs/lead-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/lead-phone-light.webp) | [picture](evidence/empty/1538/pairs/lead-phone-dark.webp) |
| Outline | [picture](evidence/empty/1538/pairs/outline-desktop-light.webp) | [picture](evidence/empty/1538/pairs/outline-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/outline-phone-light.webp) | [picture](evidence/empty/1538/pairs/outline-phone-dark.webp) |
| Background | [picture](evidence/empty/1538/pairs/background-desktop-light.webp) | [picture](evidence/empty/1538/pairs/background-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/background-phone-light.webp) | [picture](evidence/empty/1538/pairs/background-phone-dark.webp) |
| Avatar | [picture](evidence/empty/1538/pairs/avatar-desktop-light.webp) | [picture](evidence/empty/1538/pairs/avatar-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/avatar-phone-light.webp) | [picture](evidence/empty/1538/pairs/avatar-phone-dark.webp) |
| Avatar Group | [picture](evidence/empty/1538/pairs/avatar-group-desktop-light.webp) | [picture](evidence/empty/1538/pairs/avatar-group-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/avatar-group-phone-light.webp) | [picture](evidence/empty/1538/pairs/avatar-group-phone-dark.webp) |
| InputGroup | [picture](evidence/empty/1538/pairs/input-group-desktop-light.webp) | [picture](evidence/empty/1538/pairs/input-group-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/input-group-phone-light.webp) | [picture](evidence/empty/1538/pairs/input-group-phone-dark.webp) |
| RTL | [picture](evidence/empty/1538/pairs/rtl-desktop-light.webp) | [picture](evidence/empty/1538/pairs/rtl-desktop-dark.webp) | [picture](evidence/empty/1538/pairs/rtl-phone-light.webp) | [picture](evidence/empty/1538/pairs/rtl-phone-dark.webp) |

### What it measured

Each page has its own font here. The values are the same in light and dark, apart from the colors.

| ID | Part | Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| `empty-e6de3` | Learn More's inline padding, lead preview | 10px, 10px | 10px, 6px | 10px, 10px | Fixed |
| `empty-06c1e` | Learn More's line height, lead preview and RTL | 22.4px | 19.2px | 19.2px | Keep |
| `empty-c8a01` | Background's height | 384px | 217.5px | 384px | Fixed |
| `empty-9f214` | First words' weight, Avatar and Avatar Group | 500, the title | 400, the initials | 400, the initials | Keep |
| `empty-462da`, `empty-329a3` | First words' color, the same examples | The title's | The initials' | The initials' | Keep |
| `empty-efe19`, `empty-cd8d4` | InputGroup's height, desktop and phone | 202.25px | 206.25px | 206.25px | Open, [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| `empty-eda88` | InputGroup's content height | 64.75px | 68.75px | 68.75px | Open, #1492 |
| `empty-4ac40` | Contact support's target height, desktop | 20px | 16px | 20px | Fixed |
| The same | On a phone | 18px | 18px | 22px | Fixed |
| `empty-de021` | Contact support's target beyond its box, desktop | 2px above | None | None: the box itself grew by 2px above and below | Fixed |
| `empty-ff5a6` | Learn More's target height, RTL | 30px | 28px | 35px | Fixed |
| `empty-f79b6` | Learn More's target beyond its box, RTL | 2px above | None | 4px above, 3px below | Fixed |
| `empty-d60aa` | Search field's target width, phone | 240.39px | 240.41px | 240.41px | Matched before this change |

Targets are counted in whole pixels, so one can read a pixel more than its style sets: Learn More's reaches 3px past the button on both sides. The button moves down 1px while it's pressed, and Firefox rounds that edge, so the room above keeps a press that starts there: in Firefox, one 1px above the button follows the link, also with reduced motion.

Clicks and taps reach Learn More and the search field from the middle and all four edges, and Contact support from its top, middle and bottom. Enter follows each link, and Tab goes from the field to Contact support. shadcn's search field takes 3 of the 5 taps on a phone. The larger targets move nothing: every text, line and gap stays where it was. The same sizes hold with more contrast and in forced colors.

The icons are now Lucide's, as in RemixCN's other examples, in place of ones drawn by hand. shadcn's page draws a few of them from another library, so the folder and the bell differ in shape.

### What stays different

- **Learn More's line height (`empty-06c1e`).** Neither link sets one. shadcn's inherits 1.75 from its docs page and RemixCN's 1.5, as in an app. The link is 28px tall with its text in the middle on both.
- **The first words of the avatar examples (`empty-9f214`, `empty-462da`, `empty-329a3`).** The record takes a part's style from its first words. shadcn's avatars show photos, so those are the title's, and RemixCN's show invented people's initials, so those are the initials. The titles match in size, line and weight. With shadcn's photos blocked, its initials match RemixCN's in size, weight and colors.
- **InputGroup's height.** The input group is 36px tall against 32px. That's Input Group's own style, which #1492 changes.
- **Text at 200%.** RemixCN's words break and its buttons wrap in a narrow frame, so the examples are taller. shadcn's run out sideways in Outline, Background and Avatar at 1280px.
- **Black in light, the font and its line breaks, and the frame.** Black is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and RemixCN's RTL frame grows to 293.5px on a phone against 288px. They're shared, and [#1479](https://github.com/janhesters/remixcn/issues/1479) and [#1482](https://github.com/janhesters/remixcn/issues/1482) own them.
