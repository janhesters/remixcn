# Marker

**Result: Pending.** RemixCN's Marker page now has shadcn's lead preview and its seven examples in its order, with the same structure, data slots, accessibility tree and focus order, and Revert shows the same toast. The link differs as the docs guard requires: shadcn's follows its fragment, and RemixCN's stays on the page and says where it goes. What remains is the shared look: the font and the muted gray, which [#410](https://github.com/janhesters/remixcn/issues/410) rechecks against the shared styles once [#260](https://github.com/janhesters/remixcn/pull/260) lands.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the marker shadcn's muted gray and its shimmer shadcn's highlight, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the muted gray.

This compares shadcn's live Base UI page with RemixCN's page as [PR #287](https://github.com/janhesters/remixcn/pull/287) builds it on the current main, at commit `033636f5`, with RemixCN's current base styles.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | `2026-12-03T16:50:02.051Z`; scripted steps `2026-12-03T16:51:40.702Z` |
| Reference | https://ui.shadcn.com/docs/components/base/marker, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage |
| RemixCN | `docs/components/marker/` of the static site that `bun run build:site` built at `033636f5`, served by `bun run preview:site` as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview, and all 36 screenshot pairs match the theme they ask for |
| Motion | `prefers-reduced-motion: no-preference`, so the animations run |
| Reproduce | `bun run build:site`, `bun run preview:site`, then `bun run parity:capture marker --remixcn http://localhost:4441 --ref <commit>` and `node docs/component-parity/steps-254.ts marker --remixcn http://localhost:4441 --ref <commit>`. [`specs.ts`](specs.ts) maps the examples and parts, and [`steps-254.ts`](steps-254.ts) holds the scripted steps |

The evidence is in [`evidence/marker/`](evidence/marker/). [`summary.md`](evidence/marker/summary.md) has the inventory, the structure, accessibility tree and focus order per example, and a pair per example and combination; [`capture.json`](evidence/marker/capture.json) has every measured style and tree. [`steps.md`](evidence/marker/steps.md) has each scripted interaction's outcome on both sites with its pairs, 8 in all, and [`steps.json`](evidence/marker/steps.json) the full outcomes.

## Example inventory

The reference has a lead preview and seven examples. RemixCN has the same lead and the same seven, in the same order, with shadcn's text and icons, and keeps Right to left as an extra after them.

| Reference | RemixCN | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- | --- |
| Lead preview | `MarkerDemo` | [rest](evidence/marker/pairs/lead-desktop-light-rest.webp) | [rest](evidence/marker/pairs/lead-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/lead-mobile-light-rest.webp) | [rest](evidence/marker/pairs/lead-mobile-dark-rest.webp) |
| [Variants](https://ui.shadcn.com/docs/components/base/marker#variants) | `MarkerVariants` | [rest](evidence/marker/pairs/variants-desktop-light-rest.webp) | [rest](evidence/marker/pairs/variants-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/variants-mobile-light-rest.webp) | [rest](evidence/marker/pairs/variants-mobile-dark-rest.webp) |
| [Status](https://ui.shadcn.com/docs/components/base/marker#status) | `MarkerStatus` | [rest](evidence/marker/pairs/status-desktop-light-rest.webp) | [rest](evidence/marker/pairs/status-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/status-mobile-light-rest.webp) | [rest](evidence/marker/pairs/status-mobile-dark-rest.webp) |
| [Shimmer](https://ui.shadcn.com/docs/components/base/marker#shimmer) | `MarkerShimmer` | [rest](evidence/marker/pairs/shimmer-desktop-light-rest.webp) | [rest](evidence/marker/pairs/shimmer-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/shimmer-mobile-light-rest.webp) | [rest](evidence/marker/pairs/shimmer-mobile-dark-rest.webp) |
| [Separator](https://ui.shadcn.com/docs/components/base/marker#separator) | `MarkerSeparator` | [rest](evidence/marker/pairs/separator-desktop-light-rest.webp) | [rest](evidence/marker/pairs/separator-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/separator-mobile-light-rest.webp) | [rest](evidence/marker/pairs/separator-mobile-dark-rest.webp) |
| [Border](https://ui.shadcn.com/docs/components/base/marker#border) | `MarkerBorder` | [rest](evidence/marker/pairs/border-desktop-light-rest.webp) | [rest](evidence/marker/pairs/border-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/border-mobile-light-rest.webp) | [rest](evidence/marker/pairs/border-mobile-dark-rest.webp) |
| [With Icon](https://ui.shadcn.com/docs/components/base/marker#with-icon) | `MarkerWithIcon` | [rest](evidence/marker/pairs/with-icon-desktop-light-rest.webp) | [rest](evidence/marker/pairs/with-icon-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/with-icon-mobile-light-rest.webp) | [rest](evidence/marker/pairs/with-icon-mobile-dark-rest.webp) |
| [Links and Buttons](https://ui.shadcn.com/docs/components/base/marker#links-and-buttons) | `MarkerLinksAndButtons` | [rest](evidence/marker/pairs/links-and-buttons-desktop-light-rest.webp) | [rest](evidence/marker/pairs/links-and-buttons-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/links-and-buttons-mobile-light-rest.webp) | [rest](evidence/marker/pairs/links-and-buttons-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MarkerRtl` | [rest](evidence/marker/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/marker/pairs/rtl-desktop-dark-rest.webp) | [rest](evidence/marker/pairs/rtl-mobile-light-rest.webp) | [rest](evidence/marker/pairs/rtl-mobile-dark-rest.webp) |

## Scripted interactions

Each example's steps run in order on both sites, at both sizes in both themes, on a fresh page per example, against the static build at `033636f5`. “Same outcome” counts the sizes and themes whose recorded outcomes match exactly: focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. [`steps.md`](evidence/marker/steps.md) lists each outcome at 1280 in light and links every pair. Each step that differs says what differs and why.

| Example | Step | Same outcome | What differs, and why | Pairs |
| --- | --- | --- | --- | --- |
| Links and Buttons | Enter on View the pull request | no | shadcn's link goes to `#links-and-buttons`, its own heading, and focus falls to the page. RemixCN's link names `#example-links-and-buttons`, its own heading; the docs guard keeps a preview's links on the page and says so in a status, so focus stays on the link. | [desktop-light](evidence/marker/steps/links-and-buttons-1-desktop-light.webp), [desktop-dark](evidence/marker/steps/links-and-buttons-1-desktop-dark.webp), [mobile-light](evidence/marker/steps/links-and-buttons-1-mobile-light.webp), [mobile-dark](evidence/marker/steps/links-and-buttons-1-mobile-dark.webp) |
| Links and Buttons | Enter on Revert this change | no | Both show the toast “You clicked the revert button” with focus on the button. The URL fragment and the guard's status stay from the previous step on each site. | [desktop-light](evidence/marker/steps/links-and-buttons-2-desktop-light.webp), [desktop-dark](evidence/marker/steps/links-and-buttons-2-desktop-dark.webp), [mobile-light](evidence/marker/steps/links-and-buttons-2-mobile-light.webp), [mobile-dark](evidence/marker/steps/links-and-buttons-2-mobile-dark.webp) |

## Findings

1. **Fixed in this batch: examples and order.** Before this batch, RemixCN's lead and examples didn't follow shadcn's. Now every reference example has its counterpart, in order (the inventory above).
2. **Fixed in this batch: the link's destination.** Links and Buttons' link now points to `#example-links-and-buttons`, the heading RemixCN renders for that example, as shadcn's points to its own `#links-and-buttons` heading. `apps/docs/app/content/components/conversation.test.ts` checks that every fragment link on the five pages has its target. On the reference, Enter follows the fragment. RemixCN's docs preview keeps every example link on the page and says where it goes in a status, as for every component, since the site's examples can't navigate the static site. The [step pairs](evidence/marker/steps.md) show both.
3. **The same: structure, accessibility tree and focus order.** Every example renders `marker`, `marker-icon` and `marker-content` with the same roles and names in the same focus order, in both themes. The icons differ in two ways: RemixCN draws its own icons instead of loading Lucide, as the contributor guide requires, and marks each drawn SVG `aria-hidden` inside the already hidden icon slot. In Status, shadcn's spinner carries `role=status` with the label Loading inside that hidden slot, so no screen reader hears it, and it's 18px against RemixCN's 16px.
4. **The same: Revert.** Enter on Revert shows the same toast, “You clicked the revert button”, at the top center, and keeps focus on the button on both sites. Before this batch, RemixCN's page showed the toast at the bottom right; its Toaster now sits where shadcn's docs put theirs.
5. **Pending on the shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410): the shared look.** The reference uses Geist, and RemixCN the system font stack, so each marker's text is a few pixels narrower. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font. In the light theme the muted text is `rgb(115, 115, 115)` against RemixCN's `rgb(110, 111, 111)`. The dark theme's colors match. At 390 the preview's content box is 260px against 308px, which comes from the shared page renderer, not the component. These are measured on RemixCN's current base styles, as R-1302 asks. They belong to the shared styles, not to this component, so the row stays Pending: the single post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies them once the shared styles of [#260](https://github.com/janhesters/remixcn/pull/260) land.

## Checks that don't apply

- Right to left has no reference counterpart, so it's measured on RemixCN only.
- Markers open nothing, so the capture's open and closed states don't apply; the scripted steps cover the link and the button.

## What completes this row

The sweep in [#410](https://github.com/janhesters/remixcn/issues/410). Under R-1302 this batch compared against RemixCN's current base styles, and every difference left is either decided for Remix or accessibility above or belongs to the shared styles. Those shared-style differences keep the row Pending until the single post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410) recaptures this page once [#260](https://github.com/janhesters/remixcn/pull/260) lands and verifies them. This batch recaptures nothing more.
