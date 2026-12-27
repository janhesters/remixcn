# Bubble

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: shadcn's page draws its Rhea style, with 4px more in each bubble (row 38). Beside Nova they match.

**Its own batch.** RemixCN's Bubble page now has shadcn's lead preview and its eight examples in its order, with Tooltip and Popover added, and the links, reactions, Show more, the tooltip on hover and focus, and the popover behave as shadcn's do, and the Tooltip button has a name for screen readers. Bubble's sizes, spacing, corners, colors and cursors match shadcn's Nova style since [#1511](#nova-comparison). The row stayed Pending then for the differences that other issues own, such as Button's cursor and the focus outline.

The sections from the capture inputs to the findings date from the first batch. They compare shadcn's live Base UI page with RemixCN's page as [PR #287](https://github.com/janhesters/remixcn/pull/287) builds it on the current main, at commit `033636f5`, with RemixCN's current base styles.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | `2026-12-03T16:51:41.620Z`; scripted steps `2026-12-03T16:56:32.107Z` |
| Reference | https://ui.shadcn.com/docs/components/base/bubble, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage |
| RemixCN | `docs/components/bubble/` of the static site that `bun run build:site` built at `033636f5`, served by `bun run preview:site` as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview, and all 48 screenshot pairs match the theme they ask for |
| Motion | `prefers-reduced-motion: no-preference`, so the animations run |
| Reproduce | `bun run build:site`, `bun run preview:site`, then `bun run parity:capture bubble --remixcn http://localhost:4441 --ref <commit>` and `node docs/component-parity/steps-254.ts bubble --remixcn http://localhost:4441 --ref <commit>`. [`specs.ts`](specs.ts) maps the examples and parts, and [`steps-254.ts`](steps-254.ts) holds the scripted steps |

The evidence is in [`evidence/bubble/`](evidence/bubble/). [`summary.md`](evidence/bubble/summary.md) has the inventory, the structure, accessibility tree and focus order per example, and a pair per example and combination; [`capture.json`](evidence/bubble/capture.json) has every measured style and tree. [`steps.md`](evidence/bubble/steps.md) has each scripted interaction's outcome on both sites with its pairs, 36 in all, and [`steps.json`](evidence/bubble/steps.json) the full outcomes.

## Example inventory

The reference has a lead preview and eight examples. RemixCN has the same lead and the same eight, in the same order, with shadcn's text. Sizes, Reaction buttons and Right to left stay as extras after them.

| Reference | RemixCN | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- | --- |
| Lead preview | `BubbleDemo` | [rest](evidence/bubble/pairs/lead-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/lead-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/lead-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/lead-mobile-dark-rest.webp) |
| [Variants](https://ui.shadcn.com/docs/components/base/bubble#variants) | `BubbleVariants` | [rest](evidence/bubble/pairs/variants-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/variants-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/variants-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/variants-mobile-dark-rest.webp) |
| [Alignment](https://ui.shadcn.com/docs/components/base/bubble#alignment) | `BubbleAlignment` | [rest](evidence/bubble/pairs/alignment-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/alignment-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/alignment-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/alignment-mobile-dark-rest.webp) |
| [Bubble Group](https://ui.shadcn.com/docs/components/base/bubble#bubble-group) | `BubbleGrouped` | [rest](evidence/bubble/pairs/group-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/group-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/group-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/group-mobile-dark-rest.webp) |
| [Links and Buttons](https://ui.shadcn.com/docs/components/base/bubble#links-and-buttons) | `BubbleLinksAndButtons` | [rest](evidence/bubble/pairs/links-and-buttons-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/links-and-buttons-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/links-and-buttons-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/links-and-buttons-mobile-dark-rest.webp) |
| [Reactions](https://ui.shadcn.com/docs/components/base/bubble#reactions) | `BubbleWithReactions` | [rest](evidence/bubble/pairs/reactions-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/reactions-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/reactions-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/reactions-mobile-dark-rest.webp) |
| [Show More / Collapsible](https://ui.shadcn.com/docs/components/base/bubble#show-more--collapsible) | `BubbleShowMore` | [rest](evidence/bubble/pairs/show-more-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/show-more-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/show-more-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/show-more-mobile-dark-rest.webp) |
| [Tooltip](https://ui.shadcn.com/docs/components/base/bubble#tooltip) | `BubbleTooltip` | [rest](evidence/bubble/pairs/tooltip-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/tooltip-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/tooltip-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/tooltip-mobile-dark-rest.webp) |
| [Popover](https://ui.shadcn.com/docs/components/base/bubble#popover) | `BubblePopover` | [rest](evidence/bubble/pairs/popover-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/popover-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/popover-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/popover-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `BubbleSizes` | [rest](evidence/bubble/pairs/sizes-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/sizes-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/sizes-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/sizes-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `BubbleReactionButtons` | [rest](evidence/bubble/pairs/reaction-buttons-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/reaction-buttons-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/reaction-buttons-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/reaction-buttons-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `BubbleRtl` | [rest](evidence/bubble/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/bubble/pairs/rtl-desktop-dark-rest.webp) | [rest](evidence/bubble/pairs/rtl-mobile-light-rest.webp) | [rest](evidence/bubble/pairs/rtl-mobile-dark-rest.webp) |

## Scripted interactions

Each example's steps run in order on both sites, at both sizes in both themes, on a fresh page per example, against the static build at `033636f5`. “Same outcome” counts the sizes and themes whose recorded outcomes match exactly: focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. [`steps.md`](evidence/bubble/steps.md) lists each outcome at 1280 in light and links every pair. Each step that differs says what differs and why.

| Example | Step | Same outcome | What differs, and why | Pairs |
| --- | --- | --- | --- | --- |
| Links and Buttons | Click I forgot my password | yes, in all 4 |  | [desktop-light](evidence/bubble/steps/links-and-buttons-1-desktop-light.webp), [desktop-dark](evidence/bubble/steps/links-and-buttons-1-desktop-dark.webp), [mobile-light](evidence/bubble/steps/links-and-buttons-1-mobile-light.webp), [mobile-dark](evidence/bubble/steps/links-and-buttons-1-mobile-dark.webp) |
| Reactions | Click Yes, run it | yes, in all 4 |  | [desktop-light](evidence/bubble/steps/reactions-1-desktop-light.webp), [desktop-dark](evidence/bubble/steps/reactions-1-desktop-dark.webp), [mobile-light](evidence/bubble/steps/reactions-1-mobile-light.webp), [mobile-dark](evidence/bubble/steps/reactions-1-mobile-dark.webp) |
| Show More / Collapsible | Enter on Show more | yes, in all 4 |  | [desktop-light](evidence/bubble/steps/show-more-1-desktop-light.webp), [desktop-dark](evidence/bubble/steps/show-more-1-desktop-dark.webp), [mobile-light](evidence/bubble/steps/show-more-1-mobile-light.webp), [mobile-dark](evidence/bubble/steps/show-more-1-mobile-dark.webp) |
| Tooltip | Hover the bubble button | no | Both open the same text, “Read on Jan 5, 2026 at 4:32 PM”, under the resting pointer. RemixCN's tooltip has `role=tooltip`, where Base UI's popup has only its `tooltip-content` slot, and RemixCN's button is named “Read” with `aria-label`, where shadcn's has no name. The tooltip's pill shape and the blue bubble are Rhea's, against RemixCN's base style; #410 rechecks it. | [desktop-light](evidence/bubble/steps/tooltip-1-desktop-light.webp), [desktop-dark](evidence/bubble/steps/tooltip-1-desktop-dark.webp), [mobile-light](evidence/bubble/steps/tooltip-1-mobile-light.webp), [mobile-dark](evidence/bubble/steps/tooltip-1-mobile-dark.webp) |
| Tooltip | Move the pointer away | no | Both close the tooltip. Only the button's name differs, as in the step before. | [desktop-light](evidence/bubble/steps/tooltip-2-desktop-light.webp), [desktop-dark](evidence/bubble/steps/tooltip-2-desktop-dark.webp), [mobile-light](evidence/bubble/steps/tooltip-2-mobile-light.webp), [mobile-dark](evidence/bubble/steps/tooltip-2-mobile-dark.webp) |
| Tooltip | Focus the bubble button | no | Both open the same tooltip on keyboard focus. Focus is on the same button, named “Read” on RemixCN and unnamed on shadcn; the tooltip's role differs as on hover. | [desktop-light](evidence/bubble/steps/tooltip-3-desktop-light.webp), [desktop-dark](evidence/bubble/steps/tooltip-3-desktop-dark.webp), [mobile-light](evidence/bubble/steps/tooltip-3-mobile-light.webp), [mobile-dark](evidence/bubble/steps/tooltip-3-mobile-dark.webp) |
| Tooltip | Escape | no | Both close the tooltip and keep focus on the button. Only the button's name differs. | [desktop-light](evidence/bubble/steps/tooltip-4-desktop-light.webp), [desktop-dark](evidence/bubble/steps/tooltip-4-desktop-dark.webp), [mobile-light](evidence/bubble/steps/tooltip-4-mobile-light.webp), [mobile-dark](evidence/bubble/steps/tooltip-4-mobile-dark.webp) |
| Popover | Enter on Show error details | no | Both open the popover “Command failed with exit code 1” with focus in it. Base UI renders it in a portal outside the example; RemixCN shows it as a native popover in the top layer from where it sits. | [desktop-light](evidence/bubble/steps/popover-1-desktop-light.webp), [desktop-dark](evidence/bubble/steps/popover-1-desktop-dark.webp), [mobile-light](evidence/bubble/steps/popover-1-mobile-light.webp), [mobile-dark](evidence/bubble/steps/popover-1-mobile-dark.webp) |
| Popover | Escape | yes, in all 4 |  | [desktop-light](evidence/bubble/steps/popover-2-desktop-light.webp), [desktop-dark](evidence/bubble/steps/popover-2-desktop-dark.webp), [mobile-light](evidence/bubble/steps/popover-2-mobile-light.webp), [mobile-dark](evidence/bubble/steps/popover-2-mobile-dark.webp) |

## Nova comparison

[#1511](https://github.com/janhesters/remixcn/issues/1511) compared Bubble with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1525](https://github.com/janhesters/remixcn/pull/1525)). shadcn's docs page draws Bubble in Rhea, so the reference is shadcn's own example page with the default preset.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T06:05:57.830Z` |
| Reference | https://ui.shadcn.com/preview/base/bubble-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its classes are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L1459-L1517)'s |
| RemixCN | Static builds of `ac6133cc5`, before, and `eb7bd461a`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1511/`](batches/1511/README.md) |

[`summary.md`](evidence/bubble/1511/summary.md) lists every value that changed or still differs, and [`bubble.json`](evidence/bubble/1511/bubble.json) every reading. Each picture shows the reference, before and after side by side at one scale. Bubble's own parts are beside Nova, and the opened examples beside shadcn's docs page, in Rhea.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/bubble/1511/pairs/rest-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/rest-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/rest-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/rest-mobile-dark.webp) |
| Under the pointer and with keyboard focus | [picture](evidence/bubble/1511/pairs/states-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/states-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/states-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/states-mobile-dark.webp) |
| Forced colors | [picture](evidence/bubble/1511/pairs/forced-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/forced-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/forced-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/forced-mobile-dark.webp) |
| Tooltip, open | [picture](evidence/bubble/1511/pairs/tooltip-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/tooltip-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/tooltip-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/tooltip-mobile-dark.webp) |
| Popover, open | [picture](evidence/bubble/1511/pairs/popover-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/popover-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/popover-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/popover-mobile-dark.webp) |
| Show more, open | [picture](evidence/bubble/1511/pairs/show-more-desktop-light.webp) | [picture](evidence/bubble/1511/pairs/show-more-desktop-dark.webp) | [picture](evidence/bubble/1511/pairs/show-more-mobile-light.webp) | [picture](evidence/bubble/1511/pairs/show-more-mobile-dark.webp) |

### What changed

Every value reads the same at both sizes in both themes, unless the table says otherwise.

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 35 | Height of a reaction row | 24px | 26px | 24px |
| 35 | Reaction row with one emoji | 29×24px | 31×26px | 29×24px |
| 35 | Reaction row that holds a button | 24×24px | 26×26px | 24×24px |
| 35 | Border of a reaction row | None | 1px, transparent | None |
| 35 | Area that takes a reaction button's press, 1280 wide | 560px² | 571px² | 560px² |
| 15 | Cursor over a bubble that is a button | The arrow | The hand | The arrow |
| 23 | Ghost bubble, one line | 163.09×24.75px | 161.09×22.75px | 163.09×24.75px |
| 23 | Area that takes a ghost button's press, 1280 wide | 3,458px² | 3,144px² | 3,458px² |
| 23 | The same, 390 wide | 3,325px² | 3,013px² | 3,325px² |

The fills, text colors, corners, padding and borders of the other six variants matched Nova before and still do, at rest and under the pointer: Bubble's classes are the same in Nova as in Vega, which it was ported from.

### Pointer, keyboard and touch

- A click, or a tap on the phone, works in the middle and one pixel inside each edge of every button and link bubble and of the reaction button, 5 of 5 on all three. Enter works on each, and Space on each button.
- The scripted steps above, run again on `eb7bd461a`, end as they did in all 36 cases. The tooltip opens on hover and on keyboard focus and closes with Escape, the popover opens with Enter and gives focus back, and Show more expands with Enter.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Focus shows as a 2px outline, against a 3px ring and a colored border | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A ghost bubble's 1px is padding, against a transparent border | It looks the same. In forced colors shadcn frames the plain text, and RemixCN doesn't (row 95) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A reaction row has a transparent 1px outline, against none | It's invisible and takes no room. In forced colors, which drop the row's fill and ring, it still has an edge, and shadcn's has none (row 95) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| shadcn's docs page draws Bubble in Rhea | RemixCN installs Nova, shadcn's default (row 38) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The read receipt's button is named, and its tooltip describes it | A screen reader announces both (row 81, finding 5) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| The hand shows over a reaction button, whose padding is 4px 0, against 0 | Button sets both. The button is the same size | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| The tooltip's and popover's own looks | Those components own them | [#1489](https://github.com/janhesters/remixcn/issues/1489) |

### The recorded catalog comparison

[Its record of Bubble](https://github.com/janhesters/remixcn/blob/72e95aaac3b8eda950bf144e5420bd6a1eced89c/docs/component-parity/styles/bubble.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) measured shadcn's docs page, in Rhea, and names each difference by its state, part and property.

| Measured difference | Disposition |
| --- | --- |
| `rest` / `reactions` / `height`, `border-width`, `border-style`, `border-color` | Fixed here |
| `rest` / `content` / `height`, `padding`, `border-radius`, `background-color`; `rest` / `root` / `height`; `rest` / `bubble` / `height` | Rhea's. RemixCN's values are Nova's: 40.75px, 8px 12px, 14px and the Neutral primary |
| `rest` / `root`, `bubble`, `content`, `reactions` / `font-family` | Not Bubble's: RemixCN names Inter, shadcn's default font, and shadcn's docs load Geist |
| `rest` / `root`, `bubble` / `font-size` | Not Bubble's: shadcn's docs page sets its own text size around the example. The bubble's own text is 14px on both |

## Findings

1. **Fixed in this batch: examples and order.** Before this batch, RemixCN had no Tooltip or Popover example, and its lead and order didn't follow shadcn's. Now every reference example has its counterpart, in order (the inventory above).
2. **Fixed in this batch: the link's destination.** Right to left's link pointed to `#bubble-help`, which no element has. It now points to `#example-right-to-left`, its own heading. `apps/docs/app/content/components/conversation.test.ts` checks every fragment link on the page.
3. **Fixed in this batch: where the toasts show.** The page's Toaster now shows at the top center, where shadcn's docs show theirs. It showed at the bottom right before.
4. **The same: the scripted interactions.** “I forgot my password” and “Yes, run it” show the same toast and keep focus on the button. Enter on Show more expands it to Show less, with `aria-expanded=true`. Resting the pointer on the Tooltip button opens the same text, “Read on Jan 5, 2026 at 4:32 PM”, and moving it away closes it; focusing the button opens it too, and Escape closes it. Enter on “Show error details” opens the popover with focus in it, and Escape closes it and returns focus to the button, on both sites. shadcn renders the popover in a portal outside the example. RemixCN shows it as a native popover in the top layer, from where it sits, so the steps table reads “no” for that placement. The tooltip steps read “no” only for the tooltip's role and the button's name (finding 5).
5. **Differs for accessibility: the Tooltip button's name.** shadcn's bubble button has no accessible name; its only content is an icon. RemixCN names it “Read”, so a screen reader announces the button and the tooltip describes it. RemixCN's tooltip also has `role=tooltip`.
6. **Fixed in [#1511](#nova-comparison): the reactions row.** RemixCN's reactions row drew a transparent 1px border to keep an edge in forced colors, which made it 26px tall against 24px. A transparent outline, which takes no room, keeps that edge now.
7. **Differs for accessibility: Show more's trigger.** shadcn wraps Show more in a Collapsible without a panel, so its trigger (`data-slot=collapsible-trigger`) has `aria-expanded` but controls no element ([source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/bubble-collapsible.tsx)). RemixCN's is a link Button with `aria-expanded` and `aria-controls` naming the text it expands. Both read “Show more”, then “Show less”, and turn the chevron up. Popover's trigger carries `data-slot=popover-trigger`, where shadcn's keeps Button's `button`. Those slots are the only differences in the focus order.
8. **Another style: shadcn's docs previews.** shadcn's docs draw Bubble in Rhea: 22px corners, 10px by 12px padding, a blue primary bubble and Geist. RemixCN follows Nova, shadcn's default style, and matches it: 14px corners, 8px by 12px padding and the Neutral primary ([Nova comparison](#nova-comparison)). The heights and widths that differ from the docs page follow from its style. Structure and the accessibility tree match in every shared example, and the focus order apart from the names and slots above.

## Checks that don't apply

- Sizes, Reaction buttons and Right to left have no reference counterpart, so they're measured on RemixCN only.
- Bubbles open nothing at rest, so the capture's open and closed states don't apply; the scripted steps cover the tooltip, the popover, Show more and the buttons.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
