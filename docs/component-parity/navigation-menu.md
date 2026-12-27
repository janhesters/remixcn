# Navigation Menu

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the panel keeps an edge in forced colors (row 10).

**Its own batch.** RemixCN now shows the reference's demo and its right-to-left menu, with the same buttons, panels, links and texts, and keeps its indicator and vertical examples. The panels open under the same button, at the same place, on hover, click and Enter. At 390, Arrow Right now skips the hidden Components button, as the reference's does (finding 5). On the current base, after the shared styles of [#232](https://github.com/janhesters/remixcn/issues/232) landed in [#260](https://github.com/janhesters/remixcn/pull/260), the buttons and links have the reference's radius. Since [#1505](#nova-comparison), the buttons' and the panel's sizes, Enter, the arrow keys and the switch between panels match shadcn's Nova too. The row stayed Pending then while other issues own its open findings.

## Nova comparison

[#1505](https://github.com/janhesters/remixcn/issues/1505) compared Navigation Menu with shadcn's Nova again, for its sizes, its panel, its keys and its motion. [`summary.md`](evidence/navigation-menu/1505/summary.md) has every reading, on shadcn's live page (`dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`), and in the RemixCN builds of `92ce8d3ba`, before, and `2ccabca0a`, after. [`batches/1505/`](batches/1505/README.md) reproduces it. Each picture shows shadcn's page, before and after side by side at one scale: the menu at rest, Getting started with focus, and its panel opened with Enter.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark | A switch, 120ms in | Forced colors |
| --- | --- | --- | --- | --- | --- |
| [picture](evidence/navigation-menu/1505/pairs/desktop-light.webp) | [picture](evidence/navigation-menu/1505/pairs/desktop-dark.webp) | [picture](evidence/navigation-menu/1505/pairs/phone-light.webp) | [picture](evidence/navigation-menu/1505/pairs/phone-dark.webp) | [picture](evidence/navigation-menu/1505/pairs/switch.webp) | [picture](evidence/navigation-menu/1505/pairs/forced-colors.webp) |

### What changed

| Recorded as | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Row 31, `navigation-menu-1829f` | A button's padding | 6px 10px | 8px 32px 8px 16px | 6px 10px |
| Row 31, `navigation-menu-e10aa` | Its gap | 0 | 6px | 0 |
| `navigation-menu-2a27a`, `navigation-menu-0318e` | The Docs link's padding and gap | 6px 10px, 8px | 8px 16px, 6px | 6px 10px, 8px |
| Row 31 | Getting started, with one font on every site | 127.8 by 36px | 139.8 by 36px | 127.8 by 36px |
| `navigation-menu-8f230` | The list at 390 | One row, 36px | Two rows, 72px | One row, 36px |
| Row 31 | The first panel | 392 by 170px | 404 by 180px | 392 by 170px |
| Row 31 | Its padding | 4px | 8px, 10px at its end | 4px |
| Row 31, `navigation-menu-6cfec`, `navigation-menu-5509a` | Its edge and shadow | A 1px ring and `shadow` | A 1px border and `shadow-md` | A 1px ring and `shadow` |
| Row 73 | Enter or Space on a button | Opens the panel, focus on its first link | Opens it, focus stays | Opens the panel, focus on its first link |
| Row 74 | Arrow Right on the last item, Arrow Left on the first | Stay | Go to the other end | Stay |
| | The arrows past a panel's last link | Go to its first | Stay | Go to its first |
| | Focus moves from an open panel's button or last link to the next button | The panel stays | It closes | The panel stays |
| `1489-panel-switch` | A switch between two panels | The panel glides across over 350ms, and one fades into the next | It jumps, and fades in over 100ms | The panel glides across over 350ms, and one fades into the next |

The buttons' cursor (row 15) is the default one on all three pages: [#1487](https://github.com/janhesters/remixcn/issues/1487) changed it for every button, and this comparison confirms it here. The panel's place, 8px below its button, its 10px corner, and the menu's colors at rest, under the pointer, with focus and open matched before and still do.

The whole box of a button takes a press on every site, up to its edges. That's 115px across for Components, 127px before, and 124px on shadcn's page, whose font is wider. A tap 2px inside a corner opens its panel, and a tap on the next button switches to its panel.

On a phone, shadcn's list is wider than the room inside its frame, 295px in 260px. It never wraps, so it spills over the frame's padding. RemixCN's list wraps, so it can't run past a narrow screen. The page's frames therefore have 16px beside the example below 640px, not 40px, and the demo's list fits one row there ([`example-frames.ts`](../../apps/docs/app/example-frames.ts)). The frame looks the same.

### What still differs

| Difference | Decision | Why | Owner |
| --- | --- | --- | --- |
| Words are narrower, so Getting started is 128px wide, against 141px | Keep | RemixCN loads no font ([row 9](prior-decisions.md#decisions)). With one font on every site, each button is as wide as shadcn's | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Focus shows as a 2px outline, against a 3px ring on a button and only a background on a panel's link | Keep | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| A click on a button whose panel the pointer just opened keeps it open, against closing it | Keep | A reader who points at a button and clicks it gets the panel, however long they take. On shadcn's page the click takes away what the pointer showed. The next click closes it on both | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| End and Home go to the last and first item of the list, against nothing | Keep | One key reaches either end, and no key does less than on shadcn's page | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| In less room than it needs, the list wraps, against running past its box | Keep | Every button stays on the screen, also at 320px and with larger text | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| At 390 a panel's links are 372px wide and end inside the panel, against 384px, cut off at its edge | Keep | The highlighted link shows whole ([dark picture](evidence/navigation-menu/1505/pairs/phone-dark.webp)) | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| Focus on a button the open panel covers closes the panel, in a list that wrapped onto a second row | Keep | Focus never hides under the panel. The demo's list doesn't wrap at 390, so this shows only in longer menus | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| With reduced motion, panels open and switch at once, against 350ms | Keep | Readers who ask for less motion get none, as in every RemixCN component | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| In forced colors, the panel has a line around it and the open button is underlined, against neither | Keep | shadcn's panel has no visible edge there ([picture](evidence/navigation-menu/1505/pairs/forced-colors.webp)) | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| Text is `rgb(10, 10, 10)` in light, against `rgb(0, 0, 0)` | Keep | shadcn's docs site overrides Neutral's own `--foreground`, which RemixCN draws | [#1478](https://github.com/janhesters/remixcn/issues/1478) |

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
3. **Panel size (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** At 1280 the first panel is 404px by 180px on RemixCN against 392px by 170px. RemixCN draws the panel itself with a 1px border, 8px padding, 10px at its end, and a 10px radius; the reference pads it 4px, with no border or radius on the panel itself. The links measure the same, 384px by 54px with 8px padding and an 8px radius, fixed by #260. At 390 both panels are 380px wide. **Fixed since by [#1505](#nova-comparison):** 392px by 170px, with 4px padding.
4. **Opening by key (differs).** Enter opens the panel on both sites. The reference also moves focus to its first link; RemixCN leaves focus on the button, and Arrow Down then moves it to the first link. **Fixed since by [#1505](#nova-comparison):** Enter and Space move to the first link.
5. **Arrow keys in the list (fixed at 390; wrapping differs).** Arrow Right moves from Getting started to Components on both sites at 1280. At 390, where both hide Components, it moves from Getting started to With Icon on both: the list's keys now skip a button the layout hides (`registry/ui/navigation-menu.tsx`, kept by `test/site-menu-links.test.e2e.ts`). Before, RemixCN stayed on Getting started. In the right-to-left example, Arrow Right on the first button stays there on the reference, and RemixCN wraps to the last item, the Docs link. **Fixed since by [#1505](#nova-comparison):** the arrows stop at both ends.
6. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference's panel moves and fades over 350ms (`opacity, transform, translate`). RemixCN's fades its opacity over 100ms, with no transform, since it sits in the top layer with CSS anchor positioning, and a transform would move the box it measures. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the panel fades in and grows from 90% in 350ms, and fades and shrinks out in 150ms, as the reference's does ([Popups](popups.md#what-changed)). A switch between two panels still took 100ms, against 350ms. **Fixed since by [#1505](#nova-comparison):** it takes 350ms.
7. **Default look (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** Fixed by #260: the buttons and the Docs link have a 10px radius on both. Still differing, in the shared styles that #410 checks: they have 8px by 16px padding and a 6px gap on RemixCN, against 6px by 10px and none, so the list is 437px wide at 1280 against 419px. At 390 the wider list wraps onto a second line, 72px tall against 36px, and is 308px wide against 295px. The font family differs throughout. **Fixed since by [#1505](#nova-comparison):** the buttons have 6px by 10px padding and the list keeps to one row at 390. The font still differs.
8. **Structure and names (differs for accessibility).** Both render a `navigation` landmark with a list of buttons with `aria-expanded` and links, the same `data-slot` names, and panels of links. The reference's panels are `div`s in its viewport; RemixCN's are native popovers in the top layer. RemixCN names its landmark Main, since a page may hold several navigations, and the reference leaves it unnamed. The examples' links point at `#` fragments on RemixCN, so a preview never leaves the page, and at the reference's own pages on shadcn.

## Follow-ups

These come from the shared component, `registry/ui/navigation-menu.tsx`, whose arrow keys this batch changes only to skip hidden buttons. They go to the PM to route:

- The list's arrow keys wrap at both ends, while Base UI's stop. Fixed by [#1505](#nova-comparison).

## Checks that don't apply

- Basic, With indicator and Vertical have no reference counterpart, so they're measured on RemixCN only, at rest.
- The scripted steps use a mouse. `test/menus.test.e2e.ts` covers touch.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
