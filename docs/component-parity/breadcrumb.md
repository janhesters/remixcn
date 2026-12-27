# Breadcrumb

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the dots open the hidden level (row 92), and links stay on the page (row 45).

**Its own batch.** Every reference example now has its counterpart, in the reference's order, with the reference's spacing and menus. What still differed then was the default look, which [#232](https://github.com/janhesters/remixcn/issues/232) owns ([#260](https://github.com/janhesters/remixcn/pull/260)): the font, the colors, and the size and radius of the lead's ghost button. Under R-1302 this batch's comparison is finished on these base styles, and [#410](https://github.com/janhesters/remixcn/issues/410) verifies the default look after #260 lands; the menus' motion is Dropdown Menu's own, compared in its row ([#250](https://github.com/janhesters/remixcn/issues/250)). The row stayed Pending then until then.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 03:38 Europe/Zurich (`2026-12-03T02:38:38Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/breadcrumb, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `28d3012` of #241's branch, on main at `bf38388`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture breadcrumb --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/popups.ts breadcrumb --remixcn http://localhost:4441 --ref <commit>` for the menus and the Collapsed example's dots; [`specs.ts`](specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/breadcrumb/`](evidence/breadcrumb/): [`summary.md`](evidence/breadcrumb/summary.md) has a table per example and combination with links to every pair, and [`capture.json`](evidence/breadcrumb/capture.json) every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`popups.json`](evidence/breadcrumb/popups.json) has each scripted menu step on both sites: pointer open, the box and its gap to the trigger, the items, ArrowDown, Escape and the focus it gives back, Enter, and the trigger's shift, and its motion from the press that opens it and the Escape that closes it until it settles: its opacity and transform on every frame and every 8ms, and each animation and transition with when it started and ended. A record that couldn't see the whole motion, because the page left a gap over 50ms between samples or the popup hadn't settled within 3 seconds, says why in `incomplete`.

A baseline of the deployed site, taken the same evening before the change, found the missing examples and the style differences this batch fixed. It stays in scratch; the numbers below quote it.

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `BreadcrumbDemo` | [desktop-light](evidence/breadcrumb/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/lead-mobile-dark-rest.webp) | Fixed: example and gaps; button size: #260 |
| Basic | `BreadcrumbBasic` | [desktop-light](evidence/breadcrumb/pairs/basic-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/basic-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/basic-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/basic-mobile-dark-rest.webp) | Fixed: gaps |
| Custom separator | `BreadcrumbCustomSeparator` | [desktop-light](evidence/breadcrumb/pairs/custom-separator-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/custom-separator-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/custom-separator-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/custom-separator-mobile-dark-rest.webp) | Fixed: gaps |
| Dropdown | `BreadcrumbDropdown` | [desktop-light](evidence/breadcrumb/pairs/dropdown-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/dropdown-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/dropdown-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/dropdown-mobile-dark-rest.webp) | Fixed: missing |
| Collapsed | `BreadcrumbCollapsed` | [desktop-light](evidence/breadcrumb/pairs/collapsed-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/collapsed-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/collapsed-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/collapsed-mobile-dark-rest.webp) | Differs: a real 24px button |
| Link component | `BreadcrumbWithLinkVariants` | [desktop-light](evidence/breadcrumb/pairs/link-component-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/link-component-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/link-component-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/link-component-mobile-dark-rest.webp) | Same structure and focus order |
| RTL | `BreadcrumbRtl` | [desktop-light](evidence/breadcrumb/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/breadcrumb/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/breadcrumb/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/breadcrumb/pairs/rtl-mobile-dark-rest.webp) | Fixed: missing; landmark named in Arabic |

The menus of the lead, Dropdown and RTL were opened on both sites in all four combinations: [lead](evidence/breadcrumb/pairs/lead-desktop-light-popup.webp), [Dropdown](evidence/breadcrumb/pairs/dropdown-desktop-light-popup.webp), [RTL](evidence/breadcrumb/pairs/rtl-desktop-light-popup.webp) at 1280 in light; [`popups.json`](evidence/breadcrumb/popups.json) has every step. The Collapsed example's dots were pressed on both sites in all four combinations, by pointer and, where something takes focus, by Enter: [after pressing them](evidence/breadcrumb/pairs/collapsed-desktop-light-popup.webp) at 1280 in light, and the levels shown and the focus after each press in [`popups.json`](evidence/breadcrumb/popups.json) under `collapsed`.

## Findings

1. **Fixed: examples.** The deployed page had no Dropdown or RTL example and its Collapsed example had no menu. It now leads with the reference's demo, Home, a menu behind the dots, Components and Breadcrumb, and Basic, Custom separator, Dropdown, Collapsed, Link component and RTL follow in the reference's order, with the same levels and menu items.
2. **Fixed: spacing and hover.** The baseline list had a 10px gap from 40rem and its items 6px, against the reference's 6px and 4px. Its links underlined on hover. The list and items now measure 6px and 4px at both widths, and a link only takes the foreground color on hover, as the reference's does.
3. **Same: menus.** On both sites, a pointer press opens a menu 4px below its trigger without moving the trigger, ArrowDown and Enter move focus to the first item, and Escape closes it and gives focus back to the trigger, which then reads `aria-expanded="false"`. The items and their order match.
4. **Same: Link component.** The structure and focus order match. Remix has no `render` prop, so RemixCN gives a native link the breadcrumb link's look with `breadcrumbLinkVariants()`.
5. **Differs for accessibility: Collapsed.** The reference shows the dots in an empty list item that no one can reach or hear: pressing them changes nothing, it keeps Home, Components and Breadcrumb with focus on the page, and Tab passes from Home to Components, so the reference has no expanded state to compare and no key that opens one. RemixCN's dots are a 24px button named "Show 1 hidden level", a tab stop between Home and Components. A pointer press or Enter shows Home, Docs, Components and Breadcrumb and moves focus to Docs. 24px is WCAG 2.2's minimum target size, so this row was 24px tall against the reference's 20px. [#1544](#nova-comparison) changed that since: the row is 20px tall and the button still 24px.
6. **Differs for accessibility: names and icons.** RTL's landmark is named in Arabic, "مسار التنقل", where the reference keeps the English "breadcrumb". The reference's chevrons stay in the accessibility tree as unnamed images; RemixCN hides them.
7. **Same focus order.** Each example's controls come in the same order on both sites, from the tab stop before the preview: in the lead Home, the dots' menu button and Components, in Dropdown Home and Components' menu button. Collapsed adds its one button, as finding 5 says.
8. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** In all 12 opening records of the lead, Dropdown and RTL, the reference's menu runs its 100ms `enter` animation: it fades in from 0, grows from 95% and slides 8px toward its trigger. In all 12 closing records, its 100ms `exit` animation fades it out, and the menu is gone 147–222ms after Escape. RemixCN's menu fades in with a 100ms opacity transition on the theme's ease-out and doesn't grow or slide, as the repo keeps a popup's box still for its anchor positioning. On Escape it's gone within 12ms, with nothing running. Every RemixCN record and every closing record is complete. The reference's opening records are marked incomplete, since its page left gaps of 61–137ms between samples while the menu mounted. The animation events still show `enter` in each: in the lead it ran 81–83ms between its start and end events, but in Dropdown and RTL only 0–55ms, so most of it passed while the page couldn't draw, and the first sample there reads up to 0.92 opacity. That's Dropdown Menu's own motion, which this batch doesn't change. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the menu grows and slides in and shrinks out, as the reference's does ([Popups](popups.md#what-changed)).
9. **Differs for Remix: links.** The examples link to fragments on the page, such as `#home`, where the reference links to `/` and `/components`. A static docs page has no routes to follow, so a fragment keeps the reader on the page.
10. **Differs for the default look ([#232](https://github.com/janhesters/remixcn/issues/232)).** The font and colors differ as on every page. The lead's ghost `icon-sm` button is 32px with a 4px radius against the reference's 28px with 8px: those are Button's sizes and radius, which #260 changes. The menus' item text is 12px against 14px, Dropdown Menu's own size, which #260 changes too.

## Nova comparison

[#1544](https://github.com/janhesters/remixcn/issues/1544) compared the Collapsed example with shadcn's page before and after its fix.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T14:13:49.257Z` |
| Reference | https://ui.shadcn.com/docs/components/base/breadcrumb, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `f4c943193`, before, and `5c606693a`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1544/`](batches/1544/README.md) |

[`summary.md`](evidence/breadcrumb/1544/summary.md) lists every value, and [`breadcrumb.json`](evidence/breadcrumb/1544/breadcrumb.json) every reading. Each picture shows the reference, before and after side by side at one scale and in one font: at rest, with the pointer on the dots, with keyboard focus one Tab after Home, and after a press. The phone has no pointer, so its second state is the first.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](evidence/breadcrumb/1544/pairs/collapsed-desktop-light.webp) | [picture](evidence/breadcrumb/1544/pairs/collapsed-desktop-dark.webp) | [picture](evidence/breadcrumb/1544/pairs/collapsed-phone-light.webp) | [picture](evidence/breadcrumb/1544/pairs/collapsed-phone-dark.webp) |

### What it measured

The values are the same at both sizes in both themes.

| ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| `breadcrumb-e7cde` | Row and the dots' item | 20px tall | 24px tall | 20px tall |
| - | Room the dots take in the row | 20×20px | 24×24px | 20×20px |
| - | Dots from the chevrons beside them | 6px, 6px | 8px, 8px | 6px, 6px |
| - | Components starts, from the list's start | 110px | 114px | 110px |
| - | Button | None, the dots do nothing | 24×24px | 24×24px |
| - | Button from the nearest link | - | 26px | 24px |
| - | A list of 110px, wrapped | 72px tall | 76px tall | 72px tall, no targets overlap |

- **Presses.** A click or tap 1px inside each of the button's four edges reaches it, before and after. A click, a tap, Enter and Space each show Home, Docs, Components and Breadcrumb and move focus to Docs, a link. On a phone that trail wraps to two lines, as it did before.
- **Text at 200%.** On the wide page, the row's lack of room used to squeeze the button to 2×48px. It's 48×48px now. The trail runs past the narrow preview there on all three pages.
- **Reader settings.** With more contrast, forced colors and reduced motion, the 2px focus outline stays, and the color change takes 0s with reduced motion. Without a script, the row is 20px too and its two links work; the dots need the script, as before.

### What stays different

- **The dots are a button** with a tab stop, a name and a fill under the pointer (finding 5). shadcn's are a picture, and its hidden level can't be reached. [#1478](https://github.com/janhesters/remixcn/issues/1478) records it.
- **The Dropdown row on a phone** is 20px against 46px (`breadcrumb-cf9bf`), since shadcn's narrower preview wraps it. [#1482](https://github.com/janhesters/remixcn/issues/1482) owns the preview.
- **The focus outline, text color and font** are the shared theme's, which #1478 records for this family.

The lead button's cursor (`breadcrumb-80857`) matches since [#1490](https://github.com/janhesters/remixcn/issues/1490).
