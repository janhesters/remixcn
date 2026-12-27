# Toast

**Result: Pending.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: F6 goes to the toast itself (row 84).

**Its own batch.** The lead, Types and Promise now show the reference's toasts, in its order and with its text. The toasts slide in the same way, stack at the same place, expand on hover, stay at three, and close on their own. F6 focuses the newest toast instead of the region, and an action gives focus back to where it was, as RemixCN's behavior map documents. Since #260, the toast's radius and padding match; its shadow and text color still differ. That default look belongs to the shared styles, [#232](https://github.com/janhesters/remixcn/issues/232), which [#260](https://github.com/janhesters/remixcn/pull/260) delivered. Under R-1302 this batch was compared again on the current base styles, with #260 on main, and the row stays Pending until the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies it. The RemixCN-only Sonner page works: its preview, install and Usage.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Captured | 2026-12-03 00:48 Europe/Zurich (`2026-12-02T23:48:02Z`) | 2026-12-04 01:30 Europe/Zurich (`2026-12-04T00:30:30Z`); the interactions, with Promise's named states, ran from 01:50 (`2026-12-04T00:50:40Z`), and the Sonner check at 01:54 (`2026-12-04T00:54:02Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/toast, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, in a fresh context without cookies or storage | the same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage |
| RemixCN | https://remixcn.com/docs/components/toast/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | the Pages build of `33bfba3a`, rebased on main with the shared styles of #260, for the capture, the interactions and the Sonner check, served by `bun run preview:site` |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | the same |
| Windows | 1280×800 and 390×844, device scale 1 | the same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | the same |
| Motion | `prefers-reduced-motion: no-preference`, so the animations run | the same |
| Reproduce | `bun run parity:capture toast`, then the batch's [`interactions.ts`](batches/252/interactions.ts) and [`sonner.ts`](batches/252/sonner.ts), as [the batch README](batches/252/README.md) shows | the same, with `--remixcn` and `--ref` |

The evidence is in [`evidence/toast/`](evidence/toast/). [`baseline/summary.md`](evidence/toast/baseline/summary.md) and [`summary.md`](evidence/toast/summary.md) hold the shared capture before and after: each button at rest, its styles, structure, accessibility tree and focus order. [`interactions.json`](evidence/toast/interactions.json) holds every scripted step under `baseline` and `fix`: each toast's box, computed styles, structure and accessibility tree, focus, the frames of its entry, and when it closed. A toast counts as shown only while it's painted, so a transparent toast past the limit doesn't count. Promise's step holds both of its named states under `promise`: `loading` and `settled`, each with the painted toasts' `data-type` before and after its screenshot. [`sonner-baseline.json`](evidence/toast/sonner-baseline.json) and [`sonner.json`](evidence/toast/sonner.json) hold the Sonner checks.

## Example inventory

The reference has a lead preview and two examples, Types and Promise. Its Action section between them is a code snippet without a preview, so it has no pair; RemixCN's lead shows the same `actionProps` Undo.

| Reference | RemixCN before | RemixCN after | First toast, at 1280 in light | Hovered stack | At 390 in dark |
| --- | --- | --- | --- | --- | --- |
| Lead preview | Basic: "Invoice sent" | Basic: Show Toast, "Event created" with Undo | [first](evidence/toast/interaction-pairs/lead-desktop-light-first.webp) | [hover](evidence/toast/interaction-pairs/lead-desktop-light-hover.webp) | [first](evidence/toast/interaction-pairs/lead-mobile-dark-first.webp) |
| Types | Types: Success, Info, Warning, Error, Loading | Types: Default, Success, Info, Warning, Error | [first](evidence/toast/interaction-pairs/types-desktop-light-first.webp), [stack](evidence/toast/interaction-pairs/types-desktop-light-stack.webp) | [hover](evidence/toast/interaction-pairs/types-desktop-light-hover.webp) | [stack](evidence/toast/interaction-pairs/types-mobile-dark-stack.webp) |
| Promise | With action third, Promise fourth: "Send invoice" | Promise third: Create Event, "Creating event…", then "Event created." | [loading](evidence/toast/interaction-pairs/promise-desktop-light-loading.webp), [settled](evidence/toast/interaction-pairs/promise-desktop-light-settled.webp) | [hover](evidence/toast/interaction-pairs/promise-desktop-light-hover.webp) | [loading](evidence/toast/interaction-pairs/promise-mobile-dark-loading.webp), [settled](evidence/toast/interaction-pairs/promise-mobile-dark-settled.webp) |
| None | With action, Persistent, Deduplicated, Close all, Own viewport, Right to left (RemixCN only) | the same, after the reference's | n/a | | |

The before pairs are in [`baseline/interaction-pairs/`](evidence/toast/baseline/interaction-pairs/), and the buttons at rest in [`baseline/pairs/`](evidence/toast/baseline/pairs/) and [`pairs/`](evidence/toast/pairs/).

## Findings

Each finding is a measurement in `interactions.json` or `capture.json` after the fix, in all four theme and window combinations unless it says otherwise.

1. **Examples (fixed).** The lead shows the reference's "Event created" toast with its date and Undo. Types has the reference's five buttons and texts, Default first, and Promise its Create Event task, which shows "Creating event…" and then "Event created.". Promise now comes before With action. Before the fix, the texts were RemixCN's invoices, Types had a Loading button instead of Default, and Promise came fourth.
2. **Where the toasts show (same).** At 1280 both put the lead's toast at the bottom right, 384×78 at the same place, and on the phone-sized window 358 wide, 16px from each side. Both slide it up into place in about 550ms, along the same curve. Hovering the stack expands it on both.
3. **The limit (same).** Five Types toasts leave three painted on both, and the captions count only those ([pair](evidence/toast/interaction-pairs/types-desktop-light-stack.webp)). The reference hides the older ones; RemixCN keeps them limited, transparent and `inert`, until newer ones close.
4. **Closing on their own (same).** In light, at both widths, the Types and Promise toasts closed by themselves on both sites, 3.6 to 5.5 seconds after the script stopped hovering. The lead's toast closes through its Undo first (finding 6). The dark runs record the open states and Promise's two states only.
5. **F6 (differs, accessibility).** F6 focuses the reference's region, named Notifications. RemixCN's F6 focuses the newest toast, so the focus ring shows on something a keyboard user can act on, as [its behavior map](../components/toast.md) documents.
6. **Focus after an action (differs, accessibility).** After Undo closes the lead's toast, focus falls to the page on the reference and goes back to the Show Toast button on RemixCN, where it was before. The behavior map documents that a closing toast hands focus to the next toast or back to where it was.
7. **Names (differs, accessibility).** A toast with a description only, as in Types and Promise, has no name on the reference and is named by that description on RemixCN, so a screen reader announces each dialog with its text. The reference's front toast in Types is also `aria-hidden` while it shows; RemixCN's isn't.
8. **The default look (Pending, shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** Both now have an 18px radius, and the Types and Promise toasts are 62px tall on both. The text is `rgb(0, 0, 0)` against `rgb(10, 10, 10)` in light. The reference draws its shadow with extra transparent ring layers, RemixCN the same two drop shadows alone. At 390, the Types toast "The event cannot start before…" wraps to two lines on the reference (74px) and fits one on RemixCN (62px), since Geist and Inter set it at different widths. The buttons share Button's 32px height and 10px radius, and differ in their padding and font.
9. **Promise's states (same).** In both themes and at both widths, the script reads and shoots each named state once it shows on both sites. Loading: one painted toast of type `loading`, a spinner and "Creating event…", still loading after its screenshot, which ended 1.4 to 1.6 seconds after the press ([1280 light](evidence/toast/interaction-pairs/promise-desktop-light-loading.webp), [1280 dark](evidence/toast/interaction-pairs/promise-desktop-dark-loading.webp), [390 light](evidence/toast/interaction-pairs/promise-mobile-light-loading.webp), [390 dark](evidence/toast/interaction-pairs/promise-mobile-dark-loading.webp)). Settled: the same toast turns to type `success`, a check and "Event created.", 2.0 to 2.1 seconds after the press ([1280 light](evidence/toast/interaction-pairs/promise-desktop-light-settled.webp), [1280 dark](evidence/toast/interaction-pairs/promise-desktop-dark-settled.webp), [390 light](evidence/toast/interaction-pairs/promise-mobile-light-settled.webp), [390 dark](evidence/toast/interaction-pairs/promise-mobile-dark-settled.webp)). Each screenshot and its measurements come from the same state on both sites. Before this round, the dark runs stopped at loading and the 390 light hover step compared loading against success.

## Sonner

Sonner is a RemixCN-only entry that keeps Sonner's `Toaster` and `toast()` names on RemixCN's Toast. The reference's Base UI Sonner URL, https://ui.shadcn.com/docs/components/base/sonner, now leads to its Toast page, so there's no page to compare. [`sonner.ts`](batches/252/sonner.ts) checked RemixCN's page on the deployed site and on the fix's build, with the same result:

- **Previews.** The lead is Basic, followed by With description, Types, With action and Custom. Each of their nine buttons shows a toast in the Notifications (Alt+T) region.
- **Install.** The Command tab shows `npx remixcn add sonner`, and Manual lists the eight files it installs, from the license texts to `sonner.tsx`.
- **Usage.** The Usage snippet imports `Toaster` and `toast` from `#remixcn/ui/sonner.tsx`, nine lines.

This batch changed no Sonner file.

## Checks that don't apply

- With action, Persistent, Deduplicated, Close all, Own viewport and Right to left have no reference counterpart, so they're measured on RemixCN only, in its own browser tests.
- Swipe needs touch, which the script doesn't emulate. `test/toast.test.e2e.ts` covers it.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633). [Still open](batches/1547/README.md#still-open) says what it fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
