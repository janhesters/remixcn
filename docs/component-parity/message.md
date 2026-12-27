# Message

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: shadcn's page draws its Rhea style (row 38), and Copy, Like and Dislike say what they did (row 86).

**Its own batch.** RemixCN's Message page now has shadcn's lead preview and its five examples in its order, with the same accessibility tree and focus order apart from the actions, which do what their labels say where shadcn's are static. The sizes and colors follow the Rhea style and the theme of shadcn's previews, which [#410](https://github.com/janhesters/remixcn/issues/410) rechecks against the shared styles once [#260](https://github.com/janhesters/remixcn/pull/260) lands.

This compares shadcn's live Base UI page with RemixCN's page as [PR #287](https://github.com/janhesters/remixcn/pull/287) builds it on the current main, at commit `033636f5`, with RemixCN's current base styles.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | `2026-12-03T16:56:33.129Z`; scripted steps `2026-12-03T16:58:27.499Z` |
| Reference | https://ui.shadcn.com/docs/components/base/message, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage |
| RemixCN | `docs/components/message/` of the static site that `bun run build:site` built at `033636f5`, served by `bun run preview:site` as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview, and all 44 screenshot pairs match the theme they ask for |
| Motion | `prefers-reduced-motion: no-preference`, so the animations run |
| Reproduce | `bun run build:site`, `bun run preview:site`, then `bun run parity:capture message --remixcn http://localhost:4441 --ref <commit>` and `node docs/component-parity/steps-254.ts message --remixcn http://localhost:4441 --ref <commit>`. [`specs.ts`](specs.ts) maps the examples and parts, and [`steps-254.ts`](steps-254.ts) holds the scripted steps |

The evidence is in [`evidence/message/`](evidence/message/). [`summary.md`](evidence/message/summary.md) has the inventory, the structure, accessibility tree and focus order per example, and a pair per example and combination; [`capture.json`](evidence/message/capture.json) has every measured style and tree. [`steps.md`](evidence/message/steps.md) has each scripted interaction's outcome on both sites with its pairs, 12 in all, and [`steps.json`](evidence/message/steps.json) the full outcomes.

## Example inventory

The reference has a lead preview and five examples. RemixCN has the same lead and the same five, in the same order, with shadcn's text. Default, Group chat, Status, Untrusted and Right to left stay as extras after them.

| Reference | RemixCN | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- | --- |
| Lead preview | `MessageDemo` | [rest](evidence/message/pairs/lead-desktop-light-rest.webp) | [rest](evidence/message/pairs/lead-desktop-dark-rest.webp) | [rest](evidence/message/pairs/lead-mobile-light-rest.webp) | [rest](evidence/message/pairs/lead-mobile-dark-rest.webp) |
| [Avatar](https://ui.shadcn.com/docs/components/base/message#avatar) | `MessageWithAvatar` | [rest](evidence/message/pairs/avatar-desktop-light-rest.webp) | [rest](evidence/message/pairs/avatar-desktop-dark-rest.webp) | [rest](evidence/message/pairs/avatar-mobile-light-rest.webp) | [rest](evidence/message/pairs/avatar-mobile-dark-rest.webp) |
| [Group](https://ui.shadcn.com/docs/components/base/message#group) | `MessageGroupExample` | [rest](evidence/message/pairs/group-desktop-light-rest.webp) | [rest](evidence/message/pairs/group-desktop-dark-rest.webp) | [rest](evidence/message/pairs/group-mobile-light-rest.webp) | [rest](evidence/message/pairs/group-mobile-dark-rest.webp) |
| [Header and Footer](https://ui.shadcn.com/docs/components/base/message#header-and-footer) | `MessageHeaderFooter` | [rest](evidence/message/pairs/header-and-footer-desktop-light-rest.webp) | [rest](evidence/message/pairs/header-and-footer-desktop-dark-rest.webp) | [rest](evidence/message/pairs/header-and-footer-mobile-light-rest.webp) | [rest](evidence/message/pairs/header-and-footer-mobile-dark-rest.webp) |
| [Actions](https://ui.shadcn.com/docs/components/base/message#actions) | `MessageActions` | [rest](evidence/message/pairs/actions-desktop-light-rest.webp) | [rest](evidence/message/pairs/actions-desktop-dark-rest.webp) | [rest](evidence/message/pairs/actions-mobile-light-rest.webp) | [rest](evidence/message/pairs/actions-mobile-dark-rest.webp) |
| [Attachment](https://ui.shadcn.com/docs/components/base/message#attachment) | `MessageAttachment` | [rest](evidence/message/pairs/attachment-desktop-light-rest.webp) | [rest](evidence/message/pairs/attachment-desktop-dark-rest.webp) | [rest](evidence/message/pairs/attachment-mobile-light-rest.webp) | [rest](evidence/message/pairs/attachment-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MessageDefault` | [rest](evidence/message/pairs/default-desktop-light-rest.webp) | [rest](evidence/message/pairs/default-desktop-dark-rest.webp) | [rest](evidence/message/pairs/default-mobile-light-rest.webp) | [rest](evidence/message/pairs/default-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MessageGroupChat` | [rest](evidence/message/pairs/group-chat-desktop-light-rest.webp) | [rest](evidence/message/pairs/group-chat-desktop-dark-rest.webp) | [rest](evidence/message/pairs/group-chat-mobile-light-rest.webp) | [rest](evidence/message/pairs/group-chat-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MessageStatus` | [rest](evidence/message/pairs/status-desktop-light-rest.webp) | [rest](evidence/message/pairs/status-desktop-dark-rest.webp) | [rest](evidence/message/pairs/status-mobile-light-rest.webp) | [rest](evidence/message/pairs/status-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MessageUntrusted` | [rest](evidence/message/pairs/untrusted-desktop-light-rest.webp) | [rest](evidence/message/pairs/untrusted-desktop-dark-rest.webp) | [rest](evidence/message/pairs/untrusted-mobile-light-rest.webp) | [rest](evidence/message/pairs/untrusted-mobile-dark-rest.webp) |
| **None** (RemixCN only) | `MessageRtl` | [rest](evidence/message/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/message/pairs/rtl-desktop-dark-rest.webp) | [rest](evidence/message/pairs/rtl-mobile-light-rest.webp) | [rest](evidence/message/pairs/rtl-mobile-dark-rest.webp) |

## Scripted interactions

Each example's steps run in order on both sites, at both sizes in both themes, on a fresh page per example, against the static build at `033636f5`. “Same outcome” counts the sizes and themes whose recorded outcomes match exactly: focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. [`steps.md`](evidence/message/steps.md) lists each outcome at 1280 in light and links every pair. Each step that differs says what differs and why.

| Example | Step | Same outcome | What differs, and why | Pairs |
| --- | --- | --- | --- | --- |
| Actions | Click Copy | no | RemixCN's Copy copies the text, renames itself “Copied” and says so in a hidden status; shadcn's buttons do nothing. The example's other status, the second message's “Failed to send”, is recorded because it's a status too. | [desktop-light](evidence/message/steps/actions-1-desktop-light.webp), [desktop-dark](evidence/message/steps/actions-1-desktop-dark.webp), [mobile-light](evidence/message/steps/actions-1-mobile-light.webp), [mobile-dark](evidence/message/steps/actions-1-mobile-dark.webp) |
| Actions | Click Like | no | RemixCN's Like toggles `aria-pressed=true`; shadcn's buttons have no state. The statuses are the ones from the previous step. | [desktop-light](evidence/message/steps/actions-2-desktop-light.webp), [desktop-dark](evidence/message/steps/actions-2-desktop-dark.webp), [mobile-light](evidence/message/steps/actions-2-mobile-light.webp), [mobile-dark](evidence/message/steps/actions-2-mobile-dark.webp) |
| Attachment | Click Download | yes, in all 4 |  | [desktop-light](evidence/message/steps/attachment-1-desktop-light.webp), [desktop-dark](evidence/message/steps/attachment-1-desktop-dark.webp), [mobile-light](evidence/message/steps/attachment-1-mobile-light.webp), [mobile-dark](evidence/message/steps/attachment-1-mobile-dark.webp) |

## Findings

1. **Fixed in this batch: examples and order.** Before this batch, RemixCN's lead and examples didn't follow shadcn's. Now every reference example has its counterpart, in order (the inventory above).
2. **Fixed in this batch: the avatar and its picture.** The demo, Avatar and Group run in the browser now, so the picture names the avatar, as on the reference, and the footer is measured, so the avatar lines up with the bubble. The captures ran on the built site after that change.
3. **The same: structure, accessibility tree and focus order** in the lead, Avatar, Group and Header and Footer, in both themes and at both sizes; the avatars are named “@me” and “@avatar” on both sites. In Attachment, RemixCN's image keeps a hidden icon behind it, which shows if the picture fails to load, as Attachment's behavior map says. Download keeps focus and changes nothing on both sites.
4. **Differs for accessibility: working actions.** shadcn's Actions example renders Copy, Like and Dislike without handlers, so a press changes nothing ([source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/message-actions.tsx)). RemixCN's Copy writes the reply to the clipboard and its name and a status say “Copied”, Like and Dislike are toggles with `aria-pressed`, and the failed message's status says “Failed to send” in a live region. Its icons are hidden from screen readers, where shadcn's Lucide icons show as unnamed images inside each button. The [step pairs](evidence/message/steps.md) show both.
5. **Pending on the shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410): the style and theme of shadcn's previews.** shadcn's examples import the Rhea style (`@/styles/base-rhea/ui/button`), use Geist at 15px, and at 390 scale the text to 18.9px. RemixCN ports the registry's Vega style on its own theme with the system font at 16px. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and RemixCN has Nova's measures since ([#1479's comparison](batches/1479/README.md#results-by-component)), so the values below are the older ones. What stays is that shadcn's page draws Rhea (row 38). So bubbles are 4px shorter, the Actions footer is 36px tall against 32px, light text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and widths differ by a few pixels. At 390 the preview's content box is 260px against 308px, which comes from the shared page renderer. These are measured on RemixCN's current base styles, as R-1302 asks. They belong to the shared styles, not to this component, so the row stays Pending: the single post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies them once the shared styles of [#260](https://github.com/janhesters/remixcn/pull/260) land.

## Nova comparison

[#1605](https://github.com/janhesters/remixcn/issues/1605) compared the icons of the Actions and Attachment examples with shadcn's Nova style on 24 December 2026, before and after it replaced RemixCN's own drawings with Lucide's. At rest, under the mouse and in forced colors, the buttons and attachments now paint exactly what Nova does, at both sizes and in both themes. With keyboard focus, only RemixCN's outline differs, which stays (row 5 of the [earlier decisions](prior-decisions.md#decisions)). The buttons, their names and the icon behind a failed image work as before.

[`batches/1605/`](batches/1605/README.md) has the results, the pictures and how to rerun it, and [`evidence/message/1605/`](evidence/message/1605/summary.md) the measurements.

The row stays Pending until [#1479](https://github.com/janhesters/remixcn/issues/1479) checks the whole family on the combined main.

## Checks that don't apply

- Default, Group chat, Status, Untrusted and Right to left have no reference counterpart, so they're measured on RemixCN only.
- Messages open nothing, so the capture's open and closed states don't apply; the scripted steps cover the action buttons.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
