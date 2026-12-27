# Item

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Since [#1657](batches/1657/README.md#results), its links keep none either. The row stays Pending until the [combined update](README.md#batches-and-shared-records) records that. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: text wraps where shadcn's is cut off (row 88), so three examples are taller on a phone.

**Its own batch.** Every reference example has its counterpart, in the reference's order, with the same content, layout and menu, and since [#1509](https://github.com/janhesters/remixcn/issues/1509) Item has Nova's padding, gap, small text and focused border. [Nova measures](#nova-measures-1509) has that comparison. What still differs belongs to shared parts: the focus outline, the text color, the font and wrapping text, which [#1479](https://github.com/janhesters/remixcn/issues/1479) records. The menu's motion matches since [#1489](https://github.com/janhesters/remixcn/issues/1489). The row stayed Pending then until those shared parts are settled.

## Nova measures (#1509)

[#1509](https://github.com/janhesters/remixcn/issues/1509) settles row 29 of the [earlier decisions](prior-decisions.md#decisions), and replaces the sizes in findings 3 and 10 below.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1509/item.ts`](batches/1509/item.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/item, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `9866f9564`, main's commit this change starts from |
| After | [#1546](https://github.com/janhesters/remixcn/pull/1546) before its rebase onto Spinner's new icon, `520571c5f` in the record. `43091f290` is the same change after it |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark |

Each example has the same width and the same Inter on all three pages: shadcn's own width at 1280, and 260px, the room shadcn's preview has, at 390. [`summary.md`](evidence/item/1509/summary.md) lists every value that changed or still differs, and [`item.json`](evidence/item/1509/item.json) has them all.

Pictures of shadcn, before and after at one scale: [desktop light](evidence/item/1509/pairs/item-desktop-light.webp), [desktop dark](evidence/item/1509/pairs/item-desktop-dark.webp), [phone light](evidence/item/1509/pairs/item-phone-light.webp), [phone dark](evidence/item/1509/pairs/item-phone-dark.webp). In the phone pictures, Image's third title shows no ellipsis in RemixCN's columns. That's the capture: the page itself, at the same width and font, draws it.

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Padding of a default item | 10px 12px | 14px 16px | 10px 12px |
| Gap of a default item | 10px | 14px | 10px |
| Height of a default item, at 1280 | 66.25px | 74.25px | 66.25px |
| Height of a default item, at 390 | 87.25px | 95.25px | 87.25px |
| Padding and gap of `sm` | 10px 12px, 10px | the same | the same |
| Padding and gap of `xs` | 8px 10px, 8px | the same | the same |
| Description of `xs` | 12px on an 18px line | 12px on a 16px line | 12px on an 18px line |
| Height of an `xs` item | 55.25px | 53.25px | 55.25px |
| Height of Image's and Group's lists, at 1280 | 230.75px | 254.75px | 230.75px |
| Height of Header's cards, at 1280 | 252.58px | 256.58px | 252.58px |
| Corners | 10px | the same | the same |
| Outline border, light | rgb(229, 229, 229) | the same | the same |
| Outline border, dark | rgb(245, 255, 255) at 10% | the same | the same |
| Border of a focused link, light | rgb(161, 161, 161) | rgb(229, 229, 229), or none on `default` | rgb(161, 161, 161) |
| Border of a focused link, dark | rgb(115, 115, 115) | rgb(245, 255, 255) at 10%, or none on `default` | rgb(115, 115, 115) |
| Area of an Image or Link row that takes a press, at 1280 | 449×67px | 449×75px | 449×67px |
| Area of a Link row that takes a press, at 390 | 261×88px | 261×96px | 261×88px |

- **Every variant and size.** All nine match shadcn's own page of them in Nova, `/preview/base/item-example?preset=b0`, in padding, gap, border, corners, fill and text.
- **Pointer, touch and keyboard.** Each link row follows a click, or on the phone a tap, on the first whole pixel inside each of its four edges, on all three pages. Enter follows it once, and Space doesn't, as on any link. The fill under the pointer was the same already.
- **More contrast, forced colors, reduced motion.** With more contrast, a focused border and the outline are rgb(115, 115, 115). Forced colors keep the border and the 2px outline, and reduced motion takes 0s.
- **A phone's stack of avatars.** Avatar's second row shows one avatar on a phone, and RemixCN drew it 8px too far left. It now sits where shadcn's does.
- **Other components' items.** Select's and Combobox's are 39.25px tall, against 37.25px before, and Spinner's 42px, against 50px, as shadcn's are. Progress's file list has shadcn's 8px 0px padding, against 8px 10px before.

What still differs:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Long text (row 88) | Cut after one line, or two for a description | Wraps, so Icon's item is 108.25px tall at 390 against 87.25px, and Header's cards 269.75px against 166.5px | Better: no text is lost | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A crowded row | Squeezes the text | Moves the button below once the text has under 8rem, as in Avatar's second item in a 260px column: 125.25px tall against 87.25px | Better: the text stays readable. RemixCN's own page has 308px there, enough for one row | [#1479](https://github.com/janhesters/remixcn/issues/1479), with row 88 |
| Focus (row 5) | A 3px ring at 50% | A 2px outline, 2px away | The shared focus style | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Text, light (row 8) | rgb(0, 0, 0) | rgb(10, 10, 10) | The theme's Neutral tokens | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Font (row 9) | Geist | Inter, where it's installed | RemixCN loads no font | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Width of the preview at 390 | 260px | 308px | The docs page's own margins | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| Corners of Spinner's demo item | 16px | 10px | shadcn's demo sets its own radius, and RemixCN's doesn't | [#1477](https://github.com/janhesters/remixcn/issues/1477), with Spinner |

These differences of the [catalog comparison](style-differences.md) are settled: `item-511e8`, `item-48c48`, `item-4baa9`, `item-6c332`, `item-4ac42`, `item-d80a6`, `item-dc703`, `item-d67e8`, `item-f0f89`, `item-39cdb`, `item-b805f`, `item-6049f` and `item-44d51`. What's left of `item-476ea`, Header's height on a phone, is the wrapping text above.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 04:50 Europe/Zurich (`2026-12-03T03:50:01Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/item, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `8e579a4` of #241's branch, on main at `bf38388`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture item --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/popups.ts item --remixcn http://localhost:4441 --ref <commit>` for the menus; [`specs.ts`](specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/item/`](evidence/item/): [`summary.md`](evidence/item/summary.md) has a table per example and combination with links to every pair, and [`capture.json`](evidence/item/capture.json) every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`popups.json`](evidence/item/popups.json) has each scripted menu step on both sites: pointer open, the box and its gap to the trigger, the items, ArrowDown, Escape and the focus it gives back, Enter, and the trigger's shift, and its motion from the press that opens it and the Escape that closes it until it settles: its opacity and transform on every frame and every 8ms, and each animation and transition with when it started and ended. A record that couldn't see the whole motion, because the page left a gap over 50ms between samples or the popup hadn't settled within 3 seconds, says why in `incomplete`.

A baseline of the deployed site, taken the same evening before the change, found the missing examples and the style differences this batch fixed. It stays in scratch; the numbers below quote it.

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `ItemDemo` | [desktop-light](evidence/item/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/lead-mobile-dark-rest.webp) | Fixed: example; Item padding: [#1509](#nova-measures-1509) |
| Variant | `ItemVariantExample` | [desktop-light](evidence/item/pairs/variant-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/variant-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/variant-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/variant-mobile-dark-rest.webp) | Fixed: missing |
| Size | `ItemSizeExample` | [desktop-light](evidence/item/pairs/size-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/size-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/size-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/size-mobile-dark-rest.webp) | Fixed: missing |
| Icon | `ItemIcon` | [desktop-light](evidence/item/pairs/icon-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/icon-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/icon-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/icon-mobile-dark-rest.webp) | Fixed: missing |
| Avatar | `ItemAvatar` | [desktop-light](evidence/item/pairs/avatar-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/avatar-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/avatar-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/avatar-mobile-dark-rest.webp) | Fixed: missing |
| Image | `ItemImage` | [desktop-light](evidence/item/pairs/image-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/image-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/image-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/image-mobile-dark-rest.webp) | Fixed: missing |
| Group | `ItemGroupWithActions` | [desktop-light](evidence/item/pairs/group-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/group-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/group-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/group-mobile-dark-rest.webp) | Fixed: round buttons; buttons named |
| Header | `ItemHeaderExample` | [desktop-light](evidence/item/pairs/header-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/header-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/header-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/header-mobile-dark-rest.webp) | Fixed: missing; text not clamped on a phone |
| Link | `ItemLink` | [desktop-light](evidence/item/pairs/link-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/link-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/link-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/link-mobile-dark-rest.webp) | Fixed: missing |
| Dropdown | `ItemDropdown` | [desktop-light](evidence/item/pairs/dropdown-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/dropdown-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/dropdown-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/dropdown-mobile-dark-rest.webp) | Fixed: missing, rows; menu behavior same, motion differs |
| RTL | `ItemRtl` | [desktop-light](evidence/item/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/rtl-mobile-dark-rest.webp) | Fixed: missing |
| None | `ItemVariantsAndSizes` (RemixCN only) | [desktop-light](evidence/item/pairs/variants-and-sizes-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/variants-and-sizes-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/variants-and-sizes-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/variants-and-sizes-mobile-dark-rest.webp) |  |
| None | `ItemWithMedia` (RemixCN only) | [desktop-light](evidence/item/pairs/with-media-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/with-media-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/with-media-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/with-media-mobile-dark-rest.webp) |  |
| None | `ItemGroupOfLinks` (RemixCN only) | [desktop-light](evidence/item/pairs/group-of-links-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/group-of-links-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/group-of-links-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/group-of-links-mobile-dark-rest.webp) |  |
| None | `ItemWithHeaderAndFooter` (RemixCN only) | [desktop-light](evidence/item/pairs/with-header-and-footer-desktop-light-rest.webp), [desktop-dark](evidence/item/pairs/with-header-and-footer-desktop-dark-rest.webp), [mobile-light](evidence/item/pairs/with-header-and-footer-mobile-light-rest.webp), [mobile-dark](evidence/item/pairs/with-header-and-footer-mobile-dark-rest.webp) |  |

The Dropdown's menu was opened on both sites in all four combinations: [1280 in light](evidence/item/pairs/dropdown-desktop-light-popup.webp), [390 in dark](evidence/item/pairs/dropdown-mobile-dark-popup.webp); [`popups.json`](evidence/item/popups.json) has every step.

## Findings

1. **Fixed: examples.** The deployed page had no Variant, Size, Icon, Avatar, Image, Header, Link, Dropdown or RTL example. It now leads with the reference's demo, an item with an action and a link item, and Variant, Size, Icon, Avatar, Image, Group, Header, Link, Dropdown and RTL follow in the reference's order, at the reference's widths. Variants and sizes, With media, Group of links and With header and footer stay last, as RemixCN's own.
2. **Fixed: the Group's buttons.** The first captures of this branch found the Group's add buttons with 4px corners against the reference's full circle. Their round rule was the same rule as an earlier example's, since `css()` names a rule by its declarations, so it rendered before the ghost button's rule and lost. The buttons now take `button()` first and a round rule of their own, Tailwind's `calc(infinity * 1px)`, after it, and measure the reference's radius exactly.
3. **Fixed: the Dropdown's rows.** The first captures of this branch found each person's avatar above their name and the menu 295.8px tall against the reference's 131.8px. The example gave each Item 8px of padding, as the reference's `p-2` reads, but in the reference that class loses to Item's own `in-data-[slot=dropdown-menu-content]:p-0`, so a menu's Item has none. RemixCN's Item has the same rule, and the example's padding beat it. The example now leaves Item's padding alone and lets the text shrink beside the avatar. It takes shadcn's `w-48` as the menu's least width rather than its width, so a wider system font, such as CI's DejaVu Sans, widens the menu rather than wrapping an email, within the room the window has; here it measures 192px, as the reference's does. Each row keeps its avatar, name and email on one line at both widths, and the menu is 145.8px tall: each row is 45px against 41px, the 2px more padding above and below of Dropdown Menu's items. `test/site-display-parity.test.e2e.ts` checks the rows at 1280 and 390, and again with the menu's letters spaced 0.1em apart, wider than DejaVu Sans sets them.
4. **Same: focus order and menu.** Every shared example tabs through the same controls and links in the same order, counted from the tab stop before each preview; the Group's buttons have names, as finding 8 says. On both sites, a pointer press on Select opens the three people 4px below it without moving it, ArrowDown and Enter move focus to the first one, and Escape closes the menu and gives focus back to Select.
5. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** In all four opening records, the reference's menu runs its 100ms `enter` animation: it fades in from 0, grows from 95% and slides 8px toward Select. In all four closing records, its 100ms `exit` animation fades it out, and the menu is gone 221–432ms after Escape. RemixCN's menu fades in with a 100ms opacity transition on the theme's ease-out and doesn't grow or slide, as the repo keeps a popup's box still for its anchor positioning. On Escape it's gone within 27ms, with nothing running. Every RemixCN record is complete. The reference's page left gaps of 195–370ms between samples while the menu mounted, so its four opening records are marked incomplete, and three closing records too, with gaps of 70–199ms; only the 390 dark close is complete. The animation records still show `enter` and `exit` in each. That's Dropdown Menu's own motion, which this batch doesn't change. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the menu grows and slides in and shrinks out, as the reference's does ([Popups](popups.md#what-changed)).
6. **Differs for reading: Header's text on a phone.** The reference clamps an item's title to one line and its description to two, with an ellipsis, so in the three narrow cards at 390px it shows "Everyday tasks an…". RemixCN's Item doesn't clamp, as [its docs](../components/item.md) decide, so no text is lost on a narrow screen or with large text: every word shows, the cards grow taller, and in a column about 60px wide a word longer than the line, such as "Everyday", breaks inside it ([390 in light](evidence/item/pairs/header-mobile-light-rest.webp)). Nova's smaller padding has widened that column since. At 1280 the text fits on both sites without clamping.
7. **Differs for public data.** The reference shows real GitHub accounts and their email addresses. This public repository uses invented people at `example.com` with drawn portraits, and drawn covers and landscapes instead of photos.
8. **Differs for accessibility.** The Group's icon buttons are named "Add clara" and so on, and its list "People", where the reference's are unnamed. Image's songs are links whose names hold the title, artist and length, in a list named "Songs", and their covers are decorative. Decorative icons are hidden.
9. **Differs for Remix: links.** The examples link to fragments on the page, such as `#verified`, where the reference links to `#` or other pages, so a static docs page keeps the reader where they are.
10. **Differed for the default look ([#232](https://github.com/janhesters/remixcn/issues/232)).** This is the look of 3 December 2026; [Nova measures](#nova-measures-1509) has Item's sizes since. The font and colors differ as on every page. A default item is 74px tall with 14px and 16px padding and a 14px gap, against the reference's 66px, 10px and 12px, and 10px; its radius is 4px against 10px. The icon and ghost buttons are 32px against 28px. The Dropdown's menu text is 12px against 14px. These are Item's, Button's and Dropdown Menu's sizes, which #260 changes.
