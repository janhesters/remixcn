# Attachment

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: long names wrap (row 88), a picture opens in a dialog (row 87), and shadcn's page draws its Rhea style (row 38).

**Its own batch.** RemixCN's Attachment page now has shadcn's lead preview and its five examples in its order, at shadcn's 24rem width, with the same focus order in States, Sizes and Group. Image opens each picture in a dialog where shadcn opens a photo in a new tab, since RemixCN's invented pictures are data URLs. Group's Remove removes the card and hands focus to the next one, where shadcn's Remove does nothing. Attachment's sizes, spacing, corners, colors and cursors match shadcn's Nova style since [#1528](#nova-comparison), apart from the differences listed there. Its examples draw Lucide's icons, as shadcn's do, since [#1606](batches/1606/README.md). The row stayed Pending then for the differences that other issues own, such as the focus outline.

The sections from the capture inputs to the findings date from the first batch. They compare shadcn's live Base UI page with RemixCN's page as [PR #287](https://github.com/janhesters/remixcn/pull/287) builds it on the current main, at commit `3d39a458`, with RemixCN's current base styles.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | `2026-12-03T17:06:44.537Z`; scripted steps `2026-12-03T17:09:27.259Z` |
| Reference | https://ui.shadcn.com/docs/components/base/attachment, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage |
| RemixCN | `docs/components/attachment/` of the static site that `bun run build:site` built at `3d39a458`, served by `bun run preview:site` as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview, and all 52 screenshot pairs match the theme they ask for |
| Motion | `prefers-reduced-motion: no-preference`, so the animations run |
| Reproduce | `bun run build:site`, `bun run preview:site`, then `bun run parity:capture attachment --remixcn http://localhost:4441 --ref <commit>` and `node docs/component-parity/steps-254.ts attachment --remixcn http://localhost:4441 --ref <commit>`. [`specs.ts`](specs.ts) maps the examples and parts, and [`steps-254.ts`](steps-254.ts) holds the scripted steps |

The evidence is in [`evidence/attachment/`](evidence/attachment/). [`summary.md`](evidence/attachment/summary.md) has the inventory, the structure, accessibility tree and focus order per example, and a pair per example and combination; [`capture.json`](evidence/attachment/capture.json) has every measured style and tree. [`steps.md`](evidence/attachment/steps.md) has each scripted interaction's outcome on both sites with its pairs, 20 in all, and [`steps.json`](evidence/attachment/steps.json) the full outcomes.

## Example inventory

The reference has a lead preview and five examples. RemixCN has the same lead and the same five, in the same order, with shadcn's text. Files, Content only, Image picker, Untrusted, Composer, Upload and Right to left stay as extras after them.

| Reference | RemixCN | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- | --- |
| Lead preview | `AttachmentDemo` | [rest](evidence/attachment/pairs/lead-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/lead-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/lead-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/lead-mobile-dark-rest.webp) |
| [Image](https://ui.shadcn.com/docs/components/base/attachment#image) | `AttachmentImages` | [rest](evidence/attachment/pairs/image-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/image-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/image-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/image-mobile-dark-rest.webp) |
| [States](https://ui.shadcn.com/docs/components/base/attachment#states) | `AttachmentStates` | [rest](evidence/attachment/pairs/states-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/states-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/states-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/states-mobile-dark-rest.webp) |
| [Sizes](https://ui.shadcn.com/docs/components/base/attachment#sizes) | `AttachmentSizes` | [rest](evidence/attachment/pairs/sizes-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/sizes-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/sizes-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/sizes-mobile-dark-rest.webp) |
| [Group](https://ui.shadcn.com/docs/components/base/attachment#group) | `AttachmentScrollableGroup` | [rest](evidence/attachment/pairs/group-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/group-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/group-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/group-mobile-dark-rest.webp) |
| [Trigger](https://ui.shadcn.com/docs/components/base/attachment#trigger) | `AttachmentTriggers` | [rest](evidence/attachment/pairs/trigger-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/trigger-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/trigger-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/trigger-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentFiles` | [rest](evidence/attachment/pairs/files-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/files-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/files-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/files-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentContentOnly` | [rest](evidence/attachment/pairs/content-only-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/content-only-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/content-only-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/content-only-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentImagePicker` | [rest](evidence/attachment/pairs/image-picker-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/image-picker-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/image-picker-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/image-picker-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentUntrusted` | [rest](evidence/attachment/pairs/untrusted-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/untrusted-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/untrusted-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/untrusted-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentComposer` | [rest](evidence/attachment/pairs/composer-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/composer-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/composer-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/composer-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentUpload` | [rest](evidence/attachment/pairs/upload-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/upload-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/upload-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/upload-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `AttachmentRtl` | [rest](evidence/attachment/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/attachment/pairs/rtl-desktop-dark-rest.webp) | [rest](evidence/attachment/pairs/rtl-mobile-light-rest.webp) | [rest](evidence/attachment/pairs/rtl-mobile-dark-rest.webp) |

## Scripted interactions

Each example's steps run in order on both sites, at both sizes in both themes, on a fresh page per example, against the static build at `3d39a458`. “Same outcome” counts the sizes and themes whose recorded outcomes match exactly: focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. [`steps.md`](evidence/attachment/steps.md) lists each outcome at 1280 in light and links every pair. Each step that differs says what differs and why.

| Example | Step | Same outcome | What differs, and why | Pairs |
| --- | --- | --- | --- | --- |
| Image | Enter on Open workspace.png | no | shadcn's card is a link that opens its Unsplash photo in a new tab. RemixCN's pictures are invented data URLs, which browsers won't open as a page, so its card is a button that opens the picture in a dialog and moves focus to Close. Decided in round 1 of the review. | [desktop-light](evidence/attachment/steps/image-1-desktop-light.webp), [desktop-dark](evidence/attachment/steps/image-1-desktop-dark.webp), [mobile-light](evidence/attachment/steps/image-1-mobile-light.webp), [mobile-dark](evidence/attachment/steps/image-1-mobile-dark.webp) |
| Image | Escape | no | Both leave focus on the card: a link on shadcn, a button on RemixCN. RemixCN's card is the dialog's button, so it reports `aria-expanded=false`; shadcn's link has no such state. | [desktop-light](evidence/attachment/steps/image-2-desktop-light.webp), [desktop-dark](evidence/attachment/steps/image-2-desktop-dark.webp), [mobile-light](evidence/attachment/steps/image-2-mobile-light.webp), [mobile-dark](evidence/attachment/steps/image-2-mobile-dark.webp) |
| Group | Enter on Remove workspace.png | no | RemixCN removes the card, as its example keeps state, and moves focus to the next card's Remove, “Remove customers.csv”; shadcn's static example removes nothing, so focus stays on Remove. | [desktop-light](evidence/attachment/steps/group-1-desktop-light.webp), [desktop-dark](evidence/attachment/steps/group-1-desktop-dark.webp), [mobile-light](evidence/attachment/steps/group-1-mobile-light.webp), [mobile-dark](evidence/attachment/steps/group-1-mobile-dark.webp) |
| Trigger | Enter on Preview research-summary.pdf | no | The same dialog opens with focus on Close. Base UI renders it in a portal outside the example and labels it `dialog`; RemixCN's native dialog sits inside the example, labeled by its `dialog-content` slot. Both are modal dialogs to screen readers. | [desktop-light](evidence/attachment/steps/trigger-1-desktop-light.webp), [desktop-dark](evidence/attachment/steps/trigger-1-desktop-dark.webp), [mobile-light](evidence/attachment/steps/trigger-1-mobile-light.webp), [mobile-dark](evidence/attachment/steps/trigger-1-mobile-dark.webp) |
| Trigger | Escape | yes, in all 4 |  | [desktop-light](evidence/attachment/steps/trigger-2-desktop-light.webp), [desktop-dark](evidence/attachment/steps/trigger-2-desktop-dark.webp), [mobile-light](evidence/attachment/steps/trigger-2-mobile-light.webp), [mobile-dark](evidence/attachment/steps/trigger-2-mobile-dark.webp) |

## Nova comparison

[#1528](https://github.com/janhesters/remixcn/issues/1528) compared Attachment with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1549](https://github.com/janhesters/remixcn/pull/1549)). shadcn's docs page draws Attachment in Rhea, so the reference is shadcn's own example page with the default preset.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T09:16:38.005Z` |
| Reference | https://ui.shadcn.com/preview/base/attachment-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its classes are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L1520-L1573)'s |
| RemixCN | Static builds of `350627548`, before, and `4216e7510`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1528/`](batches/1528/README.md) |

[`summary.md`](evidence/attachment/1528/summary.md) lists every value that changed or still differs, and [`attachment.json`](evidence/attachment/1528/attachment.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/attachment/1528/pairs/rest-desktop-light.webp) | [picture](evidence/attachment/1528/pairs/rest-desktop-dark.webp) | [picture](evidence/attachment/1528/pairs/rest-mobile-light.webp) | [picture](evidence/attachment/1528/pairs/rest-mobile-dark.webp) |
| Under the pointer, at 1280 only, and with keyboard focus | [picture](evidence/attachment/1528/pairs/states-desktop-light.webp) | [picture](evidence/attachment/1528/pairs/states-desktop-dark.webp) | [picture](evidence/attachment/1528/pairs/states-mobile-light.webp) | [picture](evidence/attachment/1528/pairs/states-mobile-dark.webp) |
| Forced colors | [picture](evidence/attachment/1528/pairs/forced-desktop-light.webp) | [picture](evidence/attachment/1528/pairs/forced-desktop-dark.webp) | [picture](evidence/attachment/1528/pairs/forced-mobile-light.webp) | [picture](evidence/attachment/1528/pairs/forced-mobile-dark.webp) |

### What changed

Every value reads the same at both sizes in both themes, unless the table says otherwise. Row numbers are those of the [earlier decisions](prior-decisions.md#decisions).

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 15 | Cursor over a trigger that is a button | The arrow | The hand | The arrow |
| 23 | Padding of a card with media, default size | 8px | 8px 10px | 8px |
| 23 | The same, `sm` | 6px | 6px 8px | 6px |
| 23 | The same, `xs` | 4px | 4px 6px | 4px |
| 23 | Vertical card | 120×163.5px | 120×159.5px | 120×163.5px |
| 23 | Media of a vertical card | 102×102px | 98×98px | 102×102px |
| 23 | Padding of a group | 4px 0 | 4px | 4px 0 |
| 23 | Where a group's first card starts | 0px | 4px | 0px |
| 23 | Surface behind a vertical card's actions, over an icon | None | The card's color, 8px corners | None |
| 23 | Corners of the trigger | Square | The card's, 14px | Square |
| 23 | Area of a horizontal card's trigger that takes a press, 1280 wide | 21,206px² | 21,038px² | 21,206px² |
| 23 | The same, 390 wide | 19,724px² | 19,556px² | 19,724px² |
| 23 | The same on a vertical card with an image | 18,653px² | 18,077px² | 18,701px² |

The media's 40, 32 and 28px, the gaps, the text sizes, the fills, the borders of all five states, the corners and the padding of a card without media matched Nova before and still do. An image's dimming no longer fades in and out, as Nova's doesn't; that comes from the source, not from the capture.

### Pointer, keyboard and touch

- A click, or a tap on the phone, works in the middle and one pixel inside each edge of each trigger, 5 of 5 on all three. Enter works on each, and Space on each button. A press on the action beside it reaches only the action. These were measured on copies of the cards in one column on each page.
- On the docs pages' own Trigger example, a press in the middle or 2px inside the start edge, Enter and Space each open the dialog, Escape gives focus back to the card, and Copy link leaves the dialog closed, on all three.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Focus shows as a 2px outline, against a 1px ring at 50%. In a group it sits inside the card, so the row doesn't clip it | Forced colors keep outlines and drop shadows: there, shadcn's card shows no focus at all ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A row with keyboard focus in it stops fading at its ends | So no focus ring fades. shadcn's keeps fading | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Vertical actions keep a surface in the card's color over an image | The icon stays visible on any photo. shadcn's black X is hard to see on a dark one. Its round corners leave the trigger 38 to 48px² more to press | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A long name wraps, against an ellipsis | No text is lost (row 88) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Error text is darker in light and lighter in dark, only with more contrast | It reaches 4.5:1 for readers who ask for it | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A group keeps a thin scrollbar, which headless Chromium doesn't draw, so the pictures don't show it | Where nothing fades, it shows that the row scrolls | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Image's trigger is a button that opens a dialog, against a link to another site | RemixCN's pictures are data URLs, which browsers don't open as a page (row 87) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| An action's padding is 4px 0, against 0 | Button sets it, and the action is the same size (row 14) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| shadcn's docs page draws Attachment in Rhea | RemixCN installs Nova, shadcn's default (row 38) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

The examples' own icons, which this comparison found, are Lucide's since [#1606](batches/1606/README.md): at rest, the copied cards now paint the same pixels as Nova's.

A link trigger's own text color differs too, but it has no text, so nothing shows. Row 23, the whole move to Nova, stays open until [#1479](https://github.com/janhesters/remixcn/issues/1479) has measured the family.

### The recorded catalog comparison

[Its record of Attachment](https://github.com/janhesters/remixcn/blob/72e95aaac3b8eda950bf144e5420bd6a1eced89c/docs/component-parity/styles/attachment.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) measured shadcn's docs page, in Rhea, and names each difference by its part and property.

| Measured difference | Disposition |
| --- | --- |
| `cursor` | The trigger's is fixed here. The actions' was Button's, which [#1490](button.md#nova-measures-1490) settled |
| `target beyond box` of the Trigger example's button | The same area on both, as the record says |
| `padding` of `root`, 4px against 4px 0px, and of `attachment` with media, in all three sizes | Fixed here. Nova's values are the same as Rhea's |
| `height` of `media`, 98px against 102px | Fixed here, with the card's padding |
| `border-radius` of `attachment`, 14px against 18px, and 10px against 14px for `xs` | Rhea's. RemixCN's values are Nova's |
| `height` of `root`, `attachment`, `content` and `title`, and `target height` of Image's triggers | The wrapping name. The 4px that the media lacked is fixed here |
| `focus ring`, `outline` and `box-shadow` | Kept: the focus outline above |
| `padding` of `action`, and its `border-radius` | Button's padding, above, and Rhea's corners |
| `role`, presses and keys of Image's triggers and Group's Remove | Kept: Image opens a dialog, and Group's Remove works (findings 2 and 5) |
| `focus order`, `presence` | Kept: the named, focusable group and RemixCN's extra examples (findings 4 and 6) |
| `font-family`, `font-size` of `root`, `target width` | Not Attachment's: shadcn's docs load Geist, and set their own text size and preview width |

## Findings

1. **Fixed in this batch: examples, order and width.** Before this batch, RemixCN's lead and examples didn't follow shadcn's. Now every reference example has its counterpart, in order, in a 24rem column as on the reference (the inventory above).
2. **Fixed in this batch: Image's trigger.** Each Image card's “Open …” trigger pointed to a fragment no element has. Now it's a button that opens a Dialog with the picture, its name, type and size, and Escape returns focus to the card's trigger. Remove stays its own control and opens nothing. shadcn's trigger opens its Unsplash photo in a new tab ([source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/attachment-image.tsx)). RemixCN's pictures are invented inline SVG data URLs, as the contributor guide asks, and browsers don't open a data URL as a page, so a dialog shows the picture instead. The [step pairs](evidence/attachment/steps.md) show both.
3. **Fixed in this batch: Content only's link.** It pointed to `#attachment`, which no element has. It now points to `#example-content-only`, its own heading. `apps/docs/app/content/components/conversation.test.ts` checks every fragment link on the page.
4. **The same: Trigger.** Enter on “Preview research-summary.pdf” opens the dialog “research-summary.pdf” with focus on Close on both sites, and Escape closes it and returns focus to the card's trigger. shadcn renders the dialog in a portal outside the example; RemixCN's is a native dialog in the top layer. RemixCN's Trigger keeps a second card after shadcn's, which opens a file from a link and downloads it, so its focus order has three more stops.
5. **Fixed in this batch: Group's Remove.** shadcn's Remove buttons have no handler, so a press changes nothing and focus stays on the button ([source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/attachment-group.tsx)). RemixCN's Group removes the card, as its examples keep state. Focus fell to the page; now it moves to the next card's Remove, or the previous one at the end, and to the named group once it's empty, as the Files example does. The reviewer's follow-up from [PR #287](https://github.com/janhesters/remixcn/pull/287#pullrequestreview-6160203122), logged in [#315](https://github.com/janhesters/remixcn/issues/315), and `test/conversation.test.e2e.ts` covers it.
6. **Differs for accessibility.** RemixCN hides decorative icons from screen readers, where shadcn's Lucide icons show as unnamed images. It names the scrolling group “Attached files” and makes it a Tab stop, so the keyboard can scroll it; that's the extra first stop in the lead's focus order. Long names and descriptions wrap instead of being cut off, so the remove action stays in view; that makes the Image cards' text 53px tall against 35.5px. Error text mixes red with 25% of the foreground to reach 4.5:1. Each image media keeps a hidden icon behind the picture, which shows if it fails to load.
7. **Since settled in the [Nova comparison](#nova-comparison): the style of shadcn's previews.** This comparison measured shadcn's examples in the Rhea style they're drawn in: 18px corners, 8px padding and 102px image cards, where RemixCN had 10px, 8px by 10px and 98px. RemixCN follows Nova, whose corners are 14px, and its padding and image cards match Nova since [#1528](https://github.com/janhesters/remixcn/issues/1528). At 390 the preview's content box is 260px against 308px, which comes from the shared page renderer.

## Checks that don't apply

- Files, Content only, Image picker, Untrusted, Composer, Upload and Right to left have no reference counterpart, so they're measured on RemixCN only.
- Only Image and Trigger open something; the scripted steps cover them and Group's Remove.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
