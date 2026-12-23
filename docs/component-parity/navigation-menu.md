# Navigation Menu

**Result: Pending.** RemixCN now shows the reference's demo and its right-to-left menu, with the same buttons, panels, links and texts, and keeps its indicator and vertical examples. The panels open under the same button, at the same place, on hover, click and Enter. At 390, Arrow Right now skips the hidden Components button, as the reference's does (finding 5). On the current base, after the shared styles of [#232](https://github.com/janhesters/remixcn/issues/232) landed in [#260](https://github.com/janhesters/remixcn/pull/260), the buttons and links have the reference's radius. What still differs is in the shared styles: the buttons' padding, which makes the list wrap at 390px, the panel's padding, border and radius, and the font. The list's arrow keys also still wrap at its ends. Under R-1302 this row stays Pending until the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies the shared styles.

## Capture inputs

| Input | Value |
| --- | --- |
| Before | 3 December 2026, 01:44 Europe/Zurich (`2026-12-03T00:44:23Z`): https://remixcn.com/docs/components/navigation-menu/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT |
| After | 3 December 2026, 21:19 Europe/Zurich (`2026-12-03T20:19:04Z`) at rest and 21:19 (`2026-12-03T20:19:37Z`) for the scripted steps: the Pages build of commit `ba802b15`, rebased on main after #260, from `bun run build:site`, served by `bun run preview:site` at http://localhost:4441/ |
| Reference | https://ui.shadcn.com/docs/components/base/navigation-menu, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` (the baseline's scripted steps ran on `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`), the uncustomized Base UI view in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | Light and dark for the captures at rest; light for the scripted steps |
| Motion | `prefers-reduced-motion: no-preference`, so the panels fade in |
| Reproduce | [Batch #250](batches/250/README.md): `bun run parity:capture navigation-menu` and [`interactions.ts`](batches/250/interactions.ts) |

The evidence is in [`evidence/navigation-menu/`](evidence/navigation-menu/): [`summary.md`](evidence/navigation-menu/summary.md) and [`capture.json`](evidence/navigation-menu/capture.json) for the menus at rest after this batch, [`baseline/`](evidence/navigation-menu/baseline/) for before it, and [`interactions.json`](evidence/navigation-menu/interactions.json) for every scripted step on both sites under `baseline` and `fix`, with its pairs in [`interaction-pairs/`](evidence/navigation-menu/interaction-pairs/) and [`baseline/interaction-pairs/`](evidence/navigation-menu/baseline/interaction-pairs/).

## Example inventory

Before this batch, the public page led with Basic, a navigation named Billing with Getting started, Reports, With icon and a Documentation link, and had no right-to-left example. Now the reference's demo leads, its Arabic version follows, and Basic, With indicator and Vertical follow as RemixCN's own, so the public page's `#example-basic` still lands on Basic.

| Reference | Before: public RemixCN | After: this batch | At rest, after: 1280 light, 1280 dark, 390 light, 390 dark | Scripted, after, at 1280 |
| --- | --- | --- | --- | --- |
| Lead preview | `NavigationMenuBasic` | `NavigationMenuDemo` | [1280 light](evidence/navigation-menu/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/navigation-menu/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/navigation-menu/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/navigation-menu/pairs/lead-mobile-dark-rest.webp) | [open](evidence/navigation-menu/interaction-pairs/lead-desktop-open.webp), [keyboard](evidence/navigation-menu/interaction-pairs/lead-desktop-keyboard.webp), [switched](evidence/navigation-menu/interaction-pairs/lead-desktop-switched.webp) |
| RTL | **Missing** | `NavigationMenuRtl` | [1280 light](evidence/navigation-menu/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/navigation-menu/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/navigation-menu/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/navigation-menu/pairs/rtl-mobile-dark-rest.webp) | [open](evidence/navigation-menu/interaction-pairs/rtl-desktop-open.webp), [keyboard](evidence/navigation-menu/interaction-pairs/rtl-desktop-keyboard.webp), [switched](evidence/navigation-menu/interaction-pairs/rtl-desktop-switched.webp) |
| None | `NavigationMenuBasic` | `NavigationMenuBasic` | [1280 light](evidence/navigation-menu/pairs/basic-desktop-light-rest.webp), [1280 dark](evidence/navigation-menu/pairs/basic-desktop-dark-rest.webp), [390 light](evidence/navigation-menu/pairs/basic-mobile-light-rest.webp), [390 dark](evidence/navigation-menu/pairs/basic-mobile-dark-rest.webp) | none: no reference counterpart |
| None | `NavigationMenuWithIndicator` | `NavigationMenuWithIndicator` | [1280 light](evidence/navigation-menu/pairs/with-indicator-desktop-light-rest.webp), [1280 dark](evidence/navigation-menu/pairs/with-indicator-desktop-dark-rest.webp), [390 light](evidence/navigation-menu/pairs/with-indicator-mobile-light-rest.webp), [390 dark](evidence/navigation-menu/pairs/with-indicator-mobile-dark-rest.webp) | none: no reference counterpart |
| None | `NavigationMenuVertical` | `NavigationMenuVertical` | [1280 light](evidence/navigation-menu/pairs/vertical-desktop-light-rest.webp), [1280 dark](evidence/navigation-menu/pairs/vertical-desktop-dark-rest.webp), [390 light](evidence/navigation-menu/pairs/vertical-mobile-light-rest.webp), [390 dark](evidence/navigation-menu/pairs/vertical-mobile-dark-rest.webp) | none: no reference counterpart |

## Findings

Each finding is a measurement in the files above. It held at both window sizes, and in both themes for the captures at rest, unless it says otherwise.

1. **Examples (fixed).** Before: RemixCN's buttons were Getting started, Reports and With icon, then a Documentation link. After: Getting started, Components and With Icon, then the Docs link, with the reference's panels: the introduction, installation and typography links, the grid of components with their descriptions, and the status links with their icons. Below 48rem both hide Components, so both show Getting started, With Icon and Docs at 390. The Arabic example has the reference's texts in right-to-left order.
2. **Opening and placement (same).** A hover opens the button's panel on both sites, a hover on the next button switches to its panel, and the pointer leaving closes it. A click opens it, and Escape closes it with focus on the button. Each panel opens 44px below its button's top: at 1280 aligned with the button's start, also in right-to-left text, and at 390 the first panel fills the window but 5px on each side on both sites.
3. **Panel size (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** At 1280 the first panel is 404px by 180px on RemixCN against 392px by 170px. RemixCN draws the panel itself with a 1px border, 8px padding, 10px at its end, and a 10px radius; the reference pads it 4px, with no border or radius on the panel itself. The links measure the same, 384px by 54px with 8px padding and an 8px radius, fixed by #260. At 390 both panels are 380px wide.
4. **Opening by key (differs).** Enter opens the panel on both sites. The reference also moves focus to its first link; RemixCN leaves focus on the button, and Arrow Down then moves it to the first link.
5. **Arrow keys in the list (fixed at 390; wrapping differs).** Arrow Right moves from Getting started to Components on both sites at 1280. At 390, where both hide Components, it moves from Getting started to With Icon on both: the list's keys now skip a button the layout hides (`registry/ui/navigation-menu.tsx`, kept by `test/site-menu-links.test.e2e.ts`). Before, RemixCN stayed on Getting started. In the right-to-left example, Arrow Right on the first button stays there on the reference, and RemixCN wraps to the last item, the Docs link: see the follow-ups.
6. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference's panel moves and fades over 350ms (`opacity, transform, translate`). RemixCN's fades its opacity over 100ms, with no transform, since it sits in the top layer with CSS anchor positioning, and a transform would move the box it measures. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the panel fades in and grows from 90% in 350ms, and fades and shrinks out in 150ms, as the reference's does ([Popups](popups.md#what-changed)). A switch between two panels still takes 100ms, against 350ms, which [#1505](https://github.com/janhesters/remixcn/issues/1505) owns.
7. **Default look (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** Fixed by #260: the buttons and the Docs link have a 10px radius on both. Still differing, in the shared styles that #410 checks: they have 8px by 16px padding and a 6px gap on RemixCN, against 6px by 10px and none, so the list is 437px wide at 1280 against 419px. At 390 the wider list wraps onto a second line, 72px tall against 36px, and is 308px wide against 295px. The font family differs throughout.
8. **Structure and names (differs for accessibility).** Both render a `navigation` landmark with a list of buttons with `aria-expanded` and links, the same `data-slot` names, and panels of links. The reference's panels are `div`s in its viewport; RemixCN's are native popovers in the top layer. RemixCN names its landmark Main, since a page may hold several navigations, and the reference leaves it unnamed. The examples' links point at `#` fragments on RemixCN, so a preview never leaves the page, and at the reference's own pages on shadcn.

## Follow-ups

These come from the shared component, `registry/ui/navigation-menu.tsx`, whose arrow keys this batch changes only to skip hidden buttons. They go to the PM to route:

- The list's arrow keys wrap at both ends, while Base UI's stop.

## Checks that don't apply

- Basic, With indicator and Vertical have no reference counterpart, so they're measured on RemixCN only, at rest.
- The scripted steps use a mouse. `test/menus.test.e2e.ts` covers touch.

## What completes this row

This branch is rebased on #260's shared styles and its captures and scripted steps ran again on that base. Under R-1302, the single post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks the shared-style differences in findings 3 and 7 and sets the result to Same, Fixed, or Differs for Remix or accessibility reasons.
