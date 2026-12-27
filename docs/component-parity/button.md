# Button

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: 4px of block padding, so a long label can wrap (row 14).

**Its own batch.** Every reference example now has its counterpart, in the reference's order. Buttons have the reference's heights, radii and padding, and the same hover, Tab order, menu and submenu. What still differed then was the default look, the font and colors, which [#410](https://github.com/janhesters/remixcn/issues/410) verifies after [#260](https://github.com/janhesters/remixcn/pull/260), and the menu's motion, Dropdown Menu's own row ([#250](https://github.com/janhesters/remixcn/issues/250)). Under R-1302 this batch's comparison is finished on these base styles, and the row stays Pending until then.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the buttons shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker border and destructive text.

**Sizes and cursor since then:** [#1490](https://github.com/janhesters/remixcn/issues/1490) gave buttons shadcn's cursor, a small button's line height, the As Link corner and an open button's dark fill. [Nova measures](#nova-measures-1490) has the comparison.

## Nova measures (#1490)

[#1490](https://github.com/janhesters/remixcn/issues/1490) settles rows 15, 37 and 58 of the [earlier decisions](prior-decisions.md#decisions) for Button, and replaces findings 6 and, for a small button's text, 2 below.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1490/sizes.ts`](batches/1490/sizes.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/button, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `ac6133cc5`, main's commit this change starts from |
| After | `0855fbd81` of [#1526](https://github.com/janhesters/remixcn/pull/1526) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark |

Pictures of shadcn, before and after at one scale: [desktop light](evidence/button/1490/pairs/button-desktop-light.webp), [desktop dark](evidence/button/1490/pairs/button-desktop-dark.webp), [phone light](evidence/button/1490/pairs/button-mobile-light.webp), [phone dark](evidence/button/1490/pairs/button-mobile-dark.webp).

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Height of xs, sm, default and lg | 24, 28, 32, 36px | the same | the same |
| Cursor over a button that works | default | pointer | default |
| Line height of a small button, on a page at 1.75 | 22.4px | 18.29px | 22.4px |
| Line height of a small button, on a page at 1.5 | 19.2px | 18.29px | 19.2px |
| Corners of As Link's Login | 10px | 8px | 10px |
| Line height of As Link's Login | 18.29px | 18.29px | 18.29px |
| Fill of an outline button whose menu is open, light | rgb(245, 245, 245) | the same | the same |
| Fill of an outline button whose menu is open, dark | rgb(255, 255, 255) at 4% | rgb(38, 38, 38) | rgb(255, 255, 255) at 4% |
| Block padding of default and lg, sm, xs | 0, 0, 0px | 4, 2, 2px | 4, 1, 2px |

- **Every page.** [`catalog.md`](evidence/button/1490/catalog.md) reads each button on all 66 component pages. The pointer showed over 654 buttons before and shows over 4 after, all four Sidebar's own ([#1507](https://github.com/janhesters/remixcn/issues/1507)). Every link with Button's look keeps it. Small buttons take the line height around them on every page.
- **Pointer, touch and keyboard.** Each button of Size and As Link answers a click, or on the phone a tap, on the first whole pixel inside each of its four edges, on all three sites. Enter and Space press a button once each, and Enter alone follows the Login link, as links do. A press moves a button down by 1px on all three.
- **More contrast, forced colors, reduced motion.** An open outline button keeps its solid muted fill for a reader who asks for more contrast. Forced colors keep the border and the 2px outline, and reduced motion takes 0s.

What still differs, with the difference's name in [#1520](https://github.com/janhesters/remixcn/pull/1520)'s record of Button:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Block padding (`button-padding`, row 14) | 0px | 4px, 2px on xs, 1px on sm | Better: a long label wraps and stays inside its button, where shadcn's runs over the edge. One line has shadcn's height | [#1477](https://github.com/janhesters/remixcn/issues/1477) records the Keep |
| Focus (`focus-outline`, row 5) | A 3px ring at 50% | A 2px outline, 2px away | The shared focus style | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Default fill and text, light (row 8) | rgb(0, 0, 0) | rgb(23, 23, 23), text rgb(10, 10, 10) | The theme's Neutral tokens | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Font (`font`, row 9) | Geist | Inter, where it's installed | RemixCN loads no font | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Spinner after a label, side padding | 10px, 8px | 8px, 10px | Better: the tighter side is the spinner's, as With Icon has it on both sites | Kept here |

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-04 00:07 Europe/Zurich (`2026-12-03T23:07:54.694Z`); interactions 00:16 (`2026-12-03T23:16:37.440Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/button, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `2761ae9d` of #346's branch, on main at `44eea64`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture button --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/batches/242/interactions.ts --remixcn http://localhost:4441 --ref <commit> --evidence docs/component-parity/evidence --phase fix --only button`; [`specs.ts`](specs.ts) holds the example map and the measured parts |

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `ButtonDemo` | [desktop-light](evidence/button/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/lead-mobile-dark-rest.webp) | Same sizes; font: #410 |
| Size | `ButtonSize` | [desktop-light](evidence/button/pairs/size-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/size-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/size-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/size-mobile-dark-rest.webp) | Same heights and radii |
| Default | `ButtonDefault` | [desktop-light](evidence/button/pairs/default-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/default-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/default-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/default-mobile-dark-rest.webp) | Same size and radius |
| Outline | `ButtonOutline` | [desktop-light](evidence/button/pairs/outline-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/outline-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/outline-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/outline-mobile-dark-rest.webp) | Same size and radius |
| Secondary | `ButtonSecondary` | [desktop-light](evidence/button/pairs/secondary-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/secondary-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/secondary-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/secondary-mobile-dark-rest.webp) | Same size and radius |
| Ghost | `ButtonGhost` | [desktop-light](evidence/button/pairs/ghost-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/ghost-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/ghost-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/ghost-mobile-dark-rest.webp) | Same size and radius |
| Destructive | `ButtonDestructive` | [desktop-light](evidence/button/pairs/destructive-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/destructive-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/destructive-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/destructive-mobile-dark-rest.webp) | Same size and radius |
| Link | `ButtonLink` | [desktop-light](evidence/button/pairs/link-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/link-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/link-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/link-mobile-dark-rest.webp) | Same size |
| Icon | `ButtonIcon` | [desktop-light](evidence/button/pairs/icon-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/icon-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/icon-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/icon-mobile-dark-rest.webp) | Same size; named for accessibility |
| With Icon | `ButtonWithIcon` | [desktop-light](evidence/button/pairs/with-icon-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/with-icon-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/with-icon-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/with-icon-mobile-dark-rest.webp) | Same size and icon padding |
| Rounded | `ButtonRounded` | [desktop-light](evidence/button/pairs/rounded-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/rounded-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/rounded-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/rounded-mobile-dark-rest.webp) | Same pill; icon button named |
| Spinner | `ButtonSpinner` | [desktop-light](evidence/button/pairs/spinner-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/spinner-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/spinner-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/spinner-mobile-dark-rest.webp) | Same size |
| Button Group | `ButtonInGroup` | [desktop-light](evidence/button/pairs/button-group-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/button-group-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/button-group-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/button-group-mobile-dark-rest.webp) | Fixed: trigger corners; menu same, motion differs |
| As Link | `ButtonLogin` | [desktop-light](evidence/button/pairs/as-link-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/as-link-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/as-link-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/as-link-mobile-dark-rest.webp) | Fixed: example, titled Login link; Small's 8px radius |
| RTL | `ButtonRtl` | [desktop-light](evidence/button/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/rtl-mobile-dark-rest.webp) | Same, mirrored; Arabic names |
| None | `ButtonVariantsAndSizes` (RemixCN only) | [desktop-light](evidence/button/pairs/variants-and-sizes-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/variants-and-sizes-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/variants-and-sizes-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/variants-and-sizes-mobile-dark-rest.webp) |  |
| None | `ButtonIconOnly` (RemixCN only) | [desktop-light](evidence/button/pairs/icon-only-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/icon-only-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/icon-only-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/icon-only-mobile-dark-rest.webp) |  |
| None | `ButtonAsLink` (RemixCN only) | [desktop-light](evidence/button/pairs/links-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/links-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/links-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/links-mobile-dark-rest.webp) |  |
| None | `ButtonWithIcons` (RemixCN only) | [desktop-light](evidence/button/pairs/with-icons-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/with-icons-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/with-icons-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/with-icons-mobile-dark-rest.webp) |  |
| None | `ButtonLoading` (RemixCN only) | [desktop-light](evidence/button/pairs/loading-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/loading-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/loading-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/loading-mobile-dark-rest.webp) |  |
| None | `ButtonInvalid` (RemixCN only) | [desktop-light](evidence/button/pairs/invalid-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/invalid-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/invalid-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/invalid-mobile-dark-rest.webp) |  |
| None | `ButtonDisabled` (RemixCN only) | [desktop-light](evidence/button/pairs/disabled-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/disabled-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/disabled-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/disabled-mobile-dark-rest.webp) |  |
| None | `ButtonForm` (RemixCN only) | [desktop-light](evidence/button/pairs/form-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/form-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/form-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/form-mobile-dark-rest.webp) |  |
| None | `ButtonOverrides` (RemixCN only) | [desktop-light](evidence/button/pairs/overrides-desktop-light-rest.webp), [desktop-dark](evidence/button/pairs/overrides-desktop-dark-rest.webp), [mobile-light](evidence/button/pairs/overrides-mobile-light-rest.webp), [mobile-dark](evidence/button/pairs/overrides-mobile-dark-rest.webp) |  |

The evidence is in [`evidence/button/`](evidence/button/). [`summary.md`](evidence/button/summary.md) has a table per example and combination with links to every pair. [`capture.json`](evidence/button/capture.json) holds every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`interactions.json`](evidence/button/interactions.json) holds the scripted interactions on both sites under `fix`, with their pairs in [`interaction-pairs/`](evidence/button/interaction-pairs/): hover, the focus ring and Tab order, a press by pointer, Space and Enter, opening and closing each menu, select and popover by pointer, Enter and Escape with the trigger's corners, and, where an example has them, a submenu opened by keyboard and hover and closed by keyboard, a tooltip on hover and on Tab, a currency chosen by pointer and keyboard, and the voice toggle with the field it changes. Under `baseline`, [`interactions.json`](evidence/button/interactions.json) and [`baseline/`](evidence/button/baseline/) hold the deployed site before this change.

## Findings

Each finding below is a measurement in [`capture.json`](evidence/button/capture.json) or [`interactions.json`](evidence/button/interactions.json), in all four theme and window combinations unless it says otherwise.

1. **Fixed: examples.** The deployed page led with a grid of every variant and showed 4 of the reference's 14 examples. It now leads with the reference's demo, an outline button beside an icon button. Size, Default, Outline, Secondary, Ghost, Destructive, Link, Icon, With Icon, Rounded, Spinner, Button Group, As Link and RTL follow in the reference's order. Variants and sizes, Icon only, As link, With icons, Loading, Invalid, Disabled, Form and Overrides stay last, as RemixCN's own. The reference's As Link is RemixCN's Login link, with its own `#example-login-link`, so the published `#example-as-link` still opens RemixCN's own As link example, the invoice links it opened before.
2. **Same: sizes.** Every compared button has the reference's height, radius, side padding and icon padding: 24, 28, 32 and 36px for xs, sm, default and lg, with the same icon buttons. The 4px block padding RemixCN keeps inside those heights lets a long label wrap and doesn't change a one-line button. Rounded draws a full pill on both sites.
3. **Same: behavior.** On both sites, hover changes only the background, or the underline for Link. Tab reaches the same buttons in the same order. The Button Group example's menu opens 4px below its button with the same width and edges. That button ends its group with 10px outer corners on both sites, which `corners` records under its popup step. Its menu's Label As... submenu opens the same way on both sites: five Down Arrow presses reach it, Right Arrow opens it beside the menu with Personal checked and focused, Left Arrow closes it and focuses Label As... again, and Escape closes the menu and focuses the button. Hover opens it too, and Escape then closes only the submenu. On the first build of this branch it drew 0px, because the group counted the menu after it as another part ([#410](https://github.com/janhesters/remixcn/issues/410)). The pointer focuses the menu and Enter its first item, and Escape gives focus back to the button. In the compared examples, no press moves the preview or the button.
4. **Fixed: reflow.** On the first build of this branch, With Icon and Spinner kept their two buttons on one line, so the page scrolled sideways at 320px with text at 200%. Those rows now wrap, and at 1280 and 390 they still show on one line, as the reference's do.
5. **Differs for accessibility: names.** Icon buttons that the reference leaves unnamed have names, such as "Upgrade" and "Scroll to top". The RTL example's icon button is named in Arabic, "إضافة", where the reference's is "Add". Borders are 3:1 against the background, as `theme.test.ts` requires, and focus is the theme's 2px outline instead of a 3px translucent ring.
6. **Differs for the reference's link: As Link's corners.** The reference's "Login" link is 28px tall with 10px corners, from a `rounded-lg` in its classes. Its own Small button, the same size, draws 8px corners. RemixCN's link takes Button's sm styles, so it draws 8px, as the reference's Small button does. [#1490](#nova-measures-1490) gave it the 10px corners.
7. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference's menu grows and slides in over 100ms, where RemixCN's fades in, Dropdown Menu's own row. Transitions run for the theme's 100ms against the reference's 150ms. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the menu grows and slides in and shrinks out, as the reference's does ([Popups](popups.md#what-changed)), and since [#1487](https://github.com/janhesters/remixcn/issues/1487) colors change over 150ms on both.
8. **Differs for the default look ([#410](https://github.com/janhesters/remixcn/issues/410)).** The reference uses Geist, and RemixCN loads no font, so labels and with them buttons are a few pixels narrower. Colors differ by the theme's token values.
