# Marker

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: separators keep their lines in forced colors.

**Its own batch.** RemixCN's Marker page now has shadcn's lead preview and its seven examples in its order, with the same structure, data slots, accessibility tree and focus order, and Revert shows the same toast. Since [#1515](#nova-comparison), its link goes to its heading as shadcn's does, its icons are Lucide's, and its parts paint the same pixels as Nova's at rest. What remains is the shared look: the font and the muted gray, which [#410](https://github.com/janhesters/remixcn/issues/410) rechecks against the shared styles once [#260](https://github.com/janhesters/remixcn/pull/260) lands.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the marker shadcn's muted gray and its shimmer shadcn's highlight, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the muted gray.

This compares shadcn's live Base UI page with RemixCN's page as [PR #287](https://github.com/janhesters/remixcn/pull/287) builds it on the current main, at commit `033636f5`, with RemixCN's current base styles.

## Nova comparison

[#1515](https://github.com/janhesters/remixcn/issues/1515) compared Marker with shadcn's Nova style, the style RemixCN installs, before and after its change. At rest, the two now paint the same pixels.

| Input | Value |
| --- | --- |
| Captured | `2026-12-24T16:19:34.179Z` |
| Reference | https://ui.shadcn.com/preview/base/marker-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova with the Neutral theme |
| RemixCN | Static builds of `a14838045`, before, and `0792968ea`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1515/`](batches/1515/README.md) |

[`summary.md`](evidence/marker/1515/summary.md) lists every value that changed or still differs, and [`marker.json`](evidence/marker/1515/marker.json) every reading. Each picture shows the reference, before and after side by side at one scale. Marker's parts are beside Nova in one font, and the whole examples beside shadcn's docs page, in Rhea.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/marker/1515/pairs/rest-desktop-light.webp) | [picture](evidence/marker/1515/pairs/rest-desktop-dark.webp) | [picture](evidence/marker/1515/pairs/rest-mobile-light.webp) | [picture](evidence/marker/1515/pairs/rest-mobile-dark.webp) |
| Under the pointer and with keyboard focus; on the phone, focus | [picture](evidence/marker/1515/pairs/states-desktop-light.webp) | [picture](evidence/marker/1515/pairs/states-desktop-dark.webp) | [picture](evidence/marker/1515/pairs/states-mobile-light.webp) | [picture](evidence/marker/1515/pairs/states-mobile-dark.webp) |
| Forced colors | [picture](evidence/marker/1515/pairs/forced-desktop-light.webp) | [picture](evidence/marker/1515/pairs/forced-desktop-dark.webp) | [picture](evidence/marker/1515/pairs/forced-mobile-light.webp) | [picture](evidence/marker/1515/pairs/forced-mobile-dark.webp) |
| With Icon | [picture](evidence/marker/1515/pairs/with-icon-desktop-light.webp) | [picture](evidence/marker/1515/pairs/with-icon-desktop-dark.webp) | [picture](evidence/marker/1515/pairs/with-icon-mobile-light.webp) | [picture](evidence/marker/1515/pairs/with-icon-mobile-dark.webp) |
| Links and Buttons | [picture](evidence/marker/1515/pairs/links-and-buttons-desktop-light.webp) | [picture](evidence/marker/1515/pairs/links-and-buttons-desktop-dark.webp) | [picture](evidence/marker/1515/pairs/links-and-buttons-mobile-light.webp) | [picture](evidence/marker/1515/pairs/links-and-buttons-mobile-dark.webp) |

Every icon large, beside shadcn's: [light](evidence/marker/1515/pairs/icons-light.webp), [dark](evidence/marker/1515/pairs/icons-dark.webp).

### What changed

Every value reads the same at both sizes in both themes.

| Row | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 22 | The branch, file, open book and revert icons of the examples | Lucide's | RemixCN's own | Lucide's, with the same shapes |
| 15, `marker-27c88` | Cursor over a marker that is a button | The arrow | The hand | The arrow |
| 45 | A click, a tap or Enter on View the pull request | Goes to the example's heading | Stays | Goes to the example's heading |
| | Pixels that differ from Nova at rest, at two per CSS pixel | | 1,028 to 1,036 | None |

Size, spacing, borders and colors matched Nova before and still do: a marker of one line is 20px high, its 16px icon sits 8px before the text, a border is 1px thick and 8px below the text, and the text is `rgb(115, 115, 115)` in light and `rgb(161, 161, 161)` in dark.

### Pointer, keyboard and touch

- A click, or a tap on the phone, works in the middle and one pixel inside each edge of the link and the button, 5 of 5 on all three, and the area that takes the press is the same. Enter works on each, and Space on the button.
- After the link, the heading sits below the header, and Tab goes on from there to the example's own link, as on shadcn's page. RemixCN leaves 96px above the heading, as its outline's links do, and shadcn 24px.
- The same holds for Attachment's Content only link and Bubble's link to Right to left. Both used to stay. A link without a heading, such as Navigation Menu's `#docs`, still stays and says where it goes.

### What still differs

| Difference | Decision | Why | Owner |
| --- | --- | --- | --- |
| Focus shows as a 2px outline in the full ring color, against shadcn's thinner, half-transparent one | Keep | The theme draws one ring for every control, and forced colors keep it ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| In forced colors, a separator keeps its lines, and shadcn's lose them | Keep | Without the lines, nothing separates the two sides ([row 95](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Fonts | Keep | RemixCN names Inter and loads no font (row 9) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The link's width on a phone, `marker-fdd20` | Open | The docs site's shared preview owns it | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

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
| Links and Buttons | Enter on View the pull request | no | shadcn's link goes to `#links-and-buttons`, its own heading, and focus falls to the page. RemixCN's link names `#example-links-and-buttons`, its own heading; the docs guard kept a preview's links on the page then and said so in a status, so focus stayed on the link. Since [#1515](#nova-comparison) it goes to its heading. | [desktop-light](evidence/marker/steps/links-and-buttons-1-desktop-light.webp), [desktop-dark](evidence/marker/steps/links-and-buttons-1-desktop-dark.webp), [mobile-light](evidence/marker/steps/links-and-buttons-1-mobile-light.webp), [mobile-dark](evidence/marker/steps/links-and-buttons-1-mobile-dark.webp) |
| Links and Buttons | Enter on Revert this change | no | Both show the toast “You clicked the revert button” with focus on the button. The URL fragment and the guard's status stay from the previous step on each site. | [desktop-light](evidence/marker/steps/links-and-buttons-2-desktop-light.webp), [desktop-dark](evidence/marker/steps/links-and-buttons-2-desktop-dark.webp), [mobile-light](evidence/marker/steps/links-and-buttons-2-mobile-light.webp), [mobile-dark](evidence/marker/steps/links-and-buttons-2-mobile-dark.webp) |

## Findings

1. **Fixed in this batch: examples and order.** Before this batch, RemixCN's lead and examples didn't follow shadcn's. Now every reference example has its counterpart, in order (the inventory above).
2. **Fixed in this batch: the link's destination.** Links and Buttons' link now points to `#example-links-and-buttons`, the heading RemixCN renders for that example, as shadcn's points to its own `#links-and-buttons` heading. `apps/docs/app/content/components/conversation.test.ts` checks that every fragment link on the five pages has its target. On the reference, Enter follows the fragment. RemixCN's docs preview kept every example link on the page, as the [step pairs](evidence/marker/steps.md) show. Since [#1515](#nova-comparison), a link to a heading on the page goes there, and the preview keeps only the others.
3. **The same: structure, accessibility tree and focus order.** Every example renders `marker`, `marker-icon` and `marker-content` with the same roles and names in the same focus order, in both themes. RemixCN drew its own icons until [#1515](#nova-comparison), and draws Lucide's paths since. It also marks each drawn SVG `aria-hidden` inside the already hidden icon slot. In Status, shadcn's spinner carries `role=status` with the label Loading inside that hidden slot, so no screen reader hears it, and it's 18px against RemixCN's 16px.
4. **The same: Revert.** Enter on Revert shows the same toast, “You clicked the revert button”, at the top center, and keeps focus on the button on both sites. Before this batch, RemixCN's page showed the toast at the bottom right; its Toaster now sits where shadcn's docs put theirs.
5. **Pending on the shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410): the shared look.** The reference uses Geist, and RemixCN the system font stack, so each marker's text is a few pixels narrower. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font. In the light theme the muted text is `rgb(115, 115, 115)` against RemixCN's `rgb(110, 111, 111)`. The dark theme's colors match. At 390 the preview's content box is 260px against 308px, which comes from the shared page renderer, not the component. These are measured on RemixCN's current base styles, as R-1302 asks. They belong to the shared styles, not to this component, so the row stays Pending: the single post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies them once the shared styles of [#260](https://github.com/janhesters/remixcn/pull/260) land.

## Checks that don't apply

- Right to left has no reference counterpart, so it's measured on RemixCN only.
- Markers open nothing, so the capture's open and closed states don't apply; the scripted steps cover the link and the button.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
