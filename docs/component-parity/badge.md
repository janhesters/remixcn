# Badge

**Result: Pending.** Every reference example now has its counterpart, in the reference's order, and the badges measure the same: 20px tall, 8px and 6px side padding, 12px icons and the same gaps. What still differs is the default look: the font, the colors and the corner radius token, which [#232](https://github.com/janhesters/remixcn/issues/232) owns ([#260](https://github.com/janhesters/remixcn/pull/260)). Under R-1302 this batch's comparison is finished on these base styles, and [#410](https://github.com/janhesters/remixcn/issues/410) verifies the default look after #260 lands. The row stays Pending until then.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 03:38 Europe/Zurich (`2026-12-03T02:38:02Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/badge, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `28d3012` of #241's branch, on main at `bf38388`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture badge --remixcn http://localhost:4441 --ref <commit>`; [`specs.ts`](specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/badge/`](evidence/badge/): [`summary.md`](evidence/badge/summary.md) has a table per example and combination with links to every pair, and [`capture.json`](evidence/badge/capture.json) every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order.

A baseline of the deployed site, taken the same evening before the change, found the missing examples and the style differences this batch fixed. It stays in scratch; the numbers below quote it.

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `BadgeDemo` | [desktop-light](evidence/badge/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/lead-mobile-dark-rest.webp) | Fixed: example; font: #232 |
| Variants | `BadgeVariants` | [desktop-light](evidence/badge/pairs/variants-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/variants-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/variants-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/variants-mobile-dark-rest.webp) | Fixed: height |
| With Icon | `BadgeWithIcons` | [desktop-light](evidence/badge/pairs/with-icon-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/with-icon-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/with-icon-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/with-icon-mobile-dark-rest.webp) | Fixed: height; icons hidden |
| With Spinner | `BadgeWithSpinner` | [desktop-light](evidence/badge/pairs/with-spinner-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/with-spinner-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/with-spinner-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/with-spinner-mobile-dark-rest.webp) | Fixed: height and spinner size |
| Link | `BadgeAsLink` | [desktop-light](evidence/badge/pairs/link-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/link-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/link-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/link-mobile-dark-rest.webp) | Fixed: height |
| Custom Colors | `BadgeCustomColors` | [desktop-light](evidence/badge/pairs/custom-colors-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/custom-colors-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/custom-colors-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/custom-colors-mobile-dark-rest.webp) | Same colors |
| RTL | `BadgeRtl` | [desktop-light](evidence/badge/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/rtl-mobile-dark-rest.webp) | Fixed: missing |
| None | `BadgeLongText` (RemixCN only) | [desktop-light](evidence/badge/pairs/long-text-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/long-text-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/long-text-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/long-text-mobile-dark-rest.webp) |  |
| None | `BadgeInvalid` (RemixCN only) | [desktop-light](evidence/badge/pairs/invalid-desktop-light-rest.webp), [desktop-dark](evidence/badge/pairs/invalid-desktop-dark-rest.webp), [mobile-light](evidence/badge/pairs/invalid-mobile-light-rest.webp), [mobile-dark](evidence/badge/pairs/invalid-mobile-dark-rest.webp) |  |

## Findings

Each finding below is a measurement in [`capture.json`](evidence/badge/capture.json), in all four theme and window combinations unless it says otherwise.

1. **Fixed: examples.** The deployed page had no RTL example and showed its own lead. It now leads with the reference's demo (Badge, Secondary, Destructive, Outline), and Variants, With Icon, With Spinner, Link, Custom Colors and RTL follow in the reference's order, with the same labels and colors. Long text and Invalid stay last, as RemixCN's own.
2. **Fixed: height and icons.** The baseline badge was 22px tall against the reference's 20px, and the spinner in With Spinner 16px against 12px. A badge now has no block padding and a 20px minimum height, and its icons take 12px over their own size, as the reference's `size-3!` does. Both now measure 20px and 12px. The reference's 2px block padding sits inside its fixed 20px height. RemixCN keeps a minimum height instead, so long text wraps rather than being clipped, and pads nothing above and below, so one line is 20px too.
3. **Same.** Structure, accessibility tree and focus order match in the lead, Variants and Custom Colors. The badge's side padding, gap, text size and weight match everywhere.
4. **Differs for accessibility: icons and spinners.** The reference leaves its Lucide icons in the accessibility tree as unnamed images, and each spinner as a status named "Loading" beside the text that says the same. RemixCN hides decorative icons (`aria-hidden="true"`), and a spinner next to text that says what loads, so a screen reader reads "Deleting" once. The link badge's arrow is hidden the same way; the link keeps its name, "Open Link".
5. **Differs for the default look ([#232](https://github.com/janhesters/remixcn/issues/232)).** The reference uses Geist at 15px in its preview; RemixCN the system font stack at 16px. So a badge's text, and with it its width, differs by a few pixels. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font. The reference's radius is 26px on a 20px badge and RemixCN's 999px: both draw a full pill. Colors differ by the theme's token values in the light theme.
