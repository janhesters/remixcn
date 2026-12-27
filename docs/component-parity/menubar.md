# Menubar

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a border that adds 2px to its menus (row 10).

**Its own batch.** RemixCN now shows the reference's demo and its five examples in its order, with the same menus, items, shortcuts, checkboxes, radios, submenus and icons. Their menus open under the same trigger, take the same keys, and switch to the next menu by Arrow Right and by hover, as the reference's do. On the current base, after the shared styles of [#232](https://github.com/janhesters/remixcn/issues/232) landed in [#260](https://github.com/janhesters/remixcn/pull/260), the bar has the reference's radius and width at 1280, and the open menus its radius, padding, item height and text size. What still differed then was in the shared styles: the bar's and triggers' height, padding and background, the menus' minimum width, and the font. Under R-1302 this row stays Pending until the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies those. Since then, [#1488](#nova-comparison) matched the bar's and buttons' sizes and background, the menus' width, the focus after a switch, disabled items and submenus.

## Nova comparison

[#1488](https://github.com/janhesters/remixcn/issues/1488) compared Menubar with shadcn's Nova again, for its size, its focus after a switch, its disabled items and its submenus. [`summary.md`](evidence/menus/1488/summary.md#menubar-steps) has every reading, on shadcn's live page (`dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`), and in the RemixCN builds of `50ad1aae5`, before, and `bb8444bd2`, after. [`batches/1488/`](batches/1488/README.md) reproduces it. Each picture shows shadcn's page, before and after side by side at one scale: the bar with a menu and its submenu open, and the disabled item with focus.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](evidence/menus/1488/pairs/menubar-desktop-light.webp) | [picture](evidence/menus/1488/pairs/menubar-desktop-dark.webp) | [picture](evidence/menus/1488/pairs/menubar-phone-light.webp) | [picture](evidence/menus/1488/pairs/menubar-phone-dark.webp) |

### What changed

| Recorded as | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Row 31, `menubar-16a3c` | The bar's height | 32px | 38px | 32px |
| `menubar-8803b`, `menubar-68fd9` | Its padding and gap | 3px, 2px | 4px, 4px | 3px, 2px |
| `menubar-b6edc`, `menubar-47bf0` | Its background | None | `rgb(255, 255, 255)`, dark `rgb(10, 10, 10)` | None |
| `menubar-f88d6` | Its shadow | None | 1px down, 2px soft | None |
| `menubar-627e1`, `menubar-93ade`, `menubar-70dbd` | A button's height | 24px | 28px | 24px |
| `menubar-70aa5` | The Arabic Profiles button at 390 | 24px, on one line | 28px | 24px, on one line |
| `menubar-834ad`, `menubar-c4304` | Its padding and corner | 2px 6px, 6px | 4px 8px, 8px | 2px 6px, 6px |
| Row 32, `menubar-317da` | File's menu | 144 by 186px | 164 by 168px | 144 by 188px |
| Row 32 | Its submenu | 128 by 92px | 96 by 94px | 128 by 94px |
| Row 32, `menubar-2c464` | A shortcut's padding | 0 | 8px at its start | 0 |
| `menubar-39795` | A submenu item's padding | 4px 6px | 4px 28px 4px 6px | 4px 6px |
| Row 77 | Focus after Arrow Right to Edit's menu | The menu itself | Undo, its first item | The menu itself |
| Row 77 | Then Arrow Down | Undo | Redo | Undo |
| Row 17 | Arrow Down to the disabled item | Reaches it, Enter does nothing | Skips it | Reaches it, Enter does nothing |
| Row 76 | A submenu closed by Arrow Left, the pointer still on its item | Stays closed | Opens again | Stays closed |

shadcn's Profiles button was 44px tall when `menubar-70aa5` was recorded. On its page now it's 24px, as RemixCN's.

The bar's border (1px, `rgb(229, 229, 229)`) and its 10px corner, and the menu's 4px padding, 10px corner and colors matched before and still do. A radio choice keeps the menu open on all three pages, since the examples asked for it before (row 75). It's the default now, as [Dropdown Menu's tests](../../registry/ui/dropdown-menu.test.browser.tsx) check.

### What still differs

| Difference | Decision | Why | Owner |
| --- | --- | --- | --- |
| The menus are 2px taller | Open | RemixCN draws the edge as a 1px border, against a 1px ring around the box ([row 10](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Focus shows as a 2px outline, against a 3px ring or none | Keep | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| In forced colors, a disabled item takes the system's gray text color, and shadcn's keeps the usual one | Keep | A reader with forced colors still sees that it's disabled, as before | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| The highlighted item is `rgb(38, 38, 38)` in dark, against `rgb(64, 64, 64)` | Keep | shadcn's docs site overrides Neutral's own `--accent`, which RemixCN draws | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Text is `rgb(10, 10, 10)` in light, against `rgb(0, 0, 0)` | Keep | shadcn's docs site overrides Neutral's own `--foreground`, which RemixCN draws | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

## Capture inputs

| Input | Value |
| --- | --- |
| Before | 3 December 2026, 01:43 Europe/Zurich (`2026-12-03T00:43:27Z`): https://remixcn.com/docs/components/menubar/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT |
| After | 3 December 2026, 21:17 Europe/Zurich (`2026-12-03T20:17:43Z`) at rest and 21:19 (`2026-12-03T20:19:37Z`) for the scripted steps: the Pages build of commit `ba802b15`, rebased on main after #260, from `bun run build:site`, served by `bun run preview:site` at http://localhost:4441/. The baseline's scripted steps ran again on the public site at 04:07 (`2026-12-03T03:07:08Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/menubar, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` (the baseline's scripted steps ran on `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`), the uncustomized Base UI view in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | Light and dark for the captures at rest; light for the scripted steps |
| Motion | `prefers-reduced-motion: no-preference`, so the menus fade in |
| Reproduce | [Batch #250](batches/250/README.md): `bun run parity:capture menubar` and [`interactions.ts`](batches/250/interactions.ts) |

The evidence is in [`evidence/menubar/`](evidence/menubar/): [`summary.md`](evidence/menubar/summary.md) and [`capture.json`](evidence/menubar/capture.json) for the bars at rest after this batch, [`baseline/`](evidence/menubar/baseline/) for before it, and [`interactions.json`](evidence/menubar/interactions.json) for every scripted step on both sites under `baseline` and `fix`, with its pairs in [`interaction-pairs/`](evidence/menubar/interaction-pairs/) and [`baseline/interaction-pairs/`](evidence/menubar/baseline/interaction-pairs/).

## Example inventory

Before this batch, the public page led with Basic, a bar of File, Edit, View and a disabled Share, and had none of the reference's Checkbox, Radio, Submenu, With Icons and RTL examples. Now every reference example has its own, in the reference's order. Basic, Sides, Vertical and Controlled follow as RemixCN's own, so the public page's `#example-basic` still lands on Basic.

| Reference | Before: public RemixCN | After: this batch | At rest, after: 1280 light, 1280 dark, 390 light, 390 dark | Scripted, after, at 1280 |
| --- | --- | --- | --- | --- |
| Lead preview | `MenubarBasic` | `MenubarDemo` | [1280 light](evidence/menubar/pairs/lead-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/lead-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/lead-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/lead-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/lead-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/lead-desktop-keyboard.webp), [hover](evidence/menubar/interaction-pairs/lead-desktop-hover.webp), [submenu](evidence/menubar/interaction-pairs/lead-desktop-submenu.webp), [switched](evidence/menubar/interaction-pairs/lead-desktop-switched.webp), [end](evidence/menubar/interaction-pairs/lead-desktop-end.webp), [chosen](evidence/menubar/interaction-pairs/lead-desktop-chosen.webp) |
| Checkbox | **Missing** | `MenubarCheckbox` | [1280 light](evidence/menubar/pairs/checkbox-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/checkbox-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/checkbox-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/checkbox-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/checkbox-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/checkbox-desktop-keyboard.webp), [hover](evidence/menubar/interaction-pairs/checkbox-desktop-hover.webp), [end](evidence/menubar/interaction-pairs/checkbox-desktop-end.webp), [chosen](evidence/menubar/interaction-pairs/checkbox-desktop-chosen.webp) |
| Radio | **Missing** | `MenubarRadio` | [1280 light](evidence/menubar/pairs/radio-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/radio-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/radio-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/radio-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/radio-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/radio-desktop-keyboard.webp), [hover](evidence/menubar/interaction-pairs/radio-desktop-hover.webp), [end](evidence/menubar/interaction-pairs/radio-desktop-end.webp), [radio](evidence/menubar/interaction-pairs/radio-desktop-radio.webp), [chosen](evidence/menubar/interaction-pairs/radio-desktop-chosen.webp) |
| Submenu | **Missing** | `MenubarSubmenu` | [1280 light](evidence/menubar/pairs/submenu-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/submenu-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/submenu-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/submenu-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/submenu-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/submenu-desktop-keyboard.webp), [submenu](evidence/menubar/interaction-pairs/submenu-desktop-submenu.webp), [end](evidence/menubar/interaction-pairs/submenu-desktop-end.webp), [chosen](evidence/menubar/interaction-pairs/submenu-desktop-chosen.webp) |
| With Icons | **Missing** | `MenubarWithIcons` | [1280 light](evidence/menubar/pairs/with-icons-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/with-icons-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/with-icons-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/with-icons-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/with-icons-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/with-icons-desktop-keyboard.webp), [hover](evidence/menubar/interaction-pairs/with-icons-desktop-hover.webp), [end](evidence/menubar/interaction-pairs/with-icons-desktop-end.webp), [chosen](evidence/menubar/interaction-pairs/with-icons-desktop-chosen.webp) |
| RTL | **Missing** | `MenubarRtl` | [1280 light](evidence/menubar/pairs/rtl-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/rtl-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/rtl-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/rtl-mobile-dark-rest.webp) | [open](evidence/menubar/interaction-pairs/rtl-desktop-open.webp), [keyboard](evidence/menubar/interaction-pairs/rtl-desktop-keyboard.webp), [hover](evidence/menubar/interaction-pairs/rtl-desktop-hover.webp), [submenu](evidence/menubar/interaction-pairs/rtl-desktop-submenu.webp), [switched](evidence/menubar/interaction-pairs/rtl-desktop-switched.webp), [end](evidence/menubar/interaction-pairs/rtl-desktop-end.webp), [chosen](evidence/menubar/interaction-pairs/rtl-desktop-chosen.webp) |
| None | `MenubarBasic` | `MenubarBasic` | [1280 light](evidence/menubar/pairs/basic-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/basic-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/basic-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/basic-mobile-dark-rest.webp) | none: no reference counterpart |
| None | `MenubarSides` | `MenubarSides` | [1280 light](evidence/menubar/pairs/sides-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/sides-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/sides-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/sides-mobile-dark-rest.webp) | none: no reference counterpart |
| None | `MenubarVertical` | `MenubarVertical` | [1280 light](evidence/menubar/pairs/vertical-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/vertical-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/vertical-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/vertical-mobile-dark-rest.webp) | none: no reference counterpart |
| None | `MenubarControlled` | `MenubarControlled` | [1280 light](evidence/menubar/pairs/controlled-desktop-light-rest.webp), [1280 dark](evidence/menubar/pairs/controlled-desktop-dark-rest.webp), [390 light](evidence/menubar/pairs/controlled-mobile-light-rest.webp), [390 dark](evidence/menubar/pairs/controlled-mobile-dark-rest.webp) | none: no reference counterpart |

## Findings

Each finding is a measurement in the files above. It held at both window sizes, and in both themes for the captures at rest, unless it says otherwise.

1. **Examples (fixed).** Before: RemixCN's lead bar was File, Edit, View and a disabled Share, and five reference examples had no counterpart. After: File, Edit, View and Profiles, as on the reference, with the same items, shortcuts, submenus, checkboxes and radios, and the same accessibility tree in every example at both sizes.
2. **Opening and placement (same).** A click on a trigger opens its menu below it, aligned with its start, on both sites; in right-to-left text both align it with the trigger's right edge. Focus goes to the menu on both. Escape closes it and returns focus to the trigger.
3. **Switching menus (same).** With File's menu open, Arrow Right opens Edit's on both sites; RemixCN focuses its first item, and the reference focuses the menu itself, so its next Arrow Down reaches the first item. A hover on the third trigger switches to View on both. In right-to-left text, Arrow Right on File, the first menu, moves to Profiles, the last, on both. **Fixed since by [#1488](#nova-comparison):** focus goes to the menu itself, as on the reference.
4. **Submenus (same, with a follow-up).** A hover on Share opens its submenu to the right on both, and to the left in right-to-left text. Arrow Right moves into it, and Arrow Left returns focus to Share. After Arrow Left, the reference's submenu closes; RemixCN's stays open while the pointer still rests on Share. See the follow-ups. **Fixed since by [#1488](#nova-comparison):** the submenu stays closed.
5. **Keys (differs for accessibility).** Arrow Down, Home and End move through the items on both. End skips a disabled item on RemixCN: in the Checkbox example, it lands on Reload, and the reference's on the disabled Force Reload. RemixCN keeps disabled items out of the key order, as its other menus do. **Fixed since by [#1488](#nova-comparison):** End and the arrow keys reach a disabled item.
6. **Choosing (same).** Choosing an item closes the menu and returns focus to its trigger. Choosing a checkbox or a radio keeps the menu open on both, now that the examples' radios set `closeOnClick={false}`. In Radio, choosing Andy, which wasn't checked, moves the check from Benoit to Andy on both, with the menu still open (`chooseRadio`, pairs `radio`).
7. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference's menus run a 100ms `enter` animation. RemixCN's fade their opacity over 100ms, with no transform, since they sit in the top layer with CSS anchor positioning, and a transform would move the box it measures. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the menus fade in, grow from 95% and slide 8px in 100ms, and fade and shrink out, as the reference's do ([Popups](popups.md#what-changed)).
8. **Default look (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** Fixed by #260: the bar is 288px wide at 1280 with a 10px radius on both, and the menus have a 10px radius, 4px padding and 28px items with 14px text and 4px by 6px padding on both. Still differing, in the shared styles that #410 checks: the bar is 38px tall against 32px, with 4px padding and gaps against 3px and 2px, and a white background and a small shadow against none; its triggers are 28px tall with an 8px radius and 4px by 8px padding, against 24px, 6px and 2px by 6px. The menus have a 128px minimum width against 144px, so Radio's is 128px wide against 144px. The reference wraps a long item onto two lines; RemixCN's menu widens instead, to 164px in the lead's File menu and 178px in the right-to-left demo, against 144px. At 390 the bar is 288px wide against 260px, since the site's preview is wider there. The font family differs throughout.

## Follow-ups

These come from the shared menu parts, which this batch doesn't change. They go to the PM to route:

- A submenu opened by hover stays open after Arrow Left while the pointer still rests on its trigger, as Context Menu's does. **Fixed since by [#1488](#nova-comparison):** it stays closed.
- Radio items close their menu by default, as `closeOnClick` defaults to true; Base UI's keep it open. The examples set it themselves for now. **Fixed since by [#1488](#nova-comparison):** they keep it open by default.

## Checks that don't apply

- Basic, Sides, Vertical and Controlled have no reference counterpart, so they're measured on RemixCN only, at rest.
- The scripted steps use a mouse and keys. `test/menus.test.e2e.ts` covers touch.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
