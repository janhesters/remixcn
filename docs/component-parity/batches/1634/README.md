# Batch #1634: A press in Command's list before the search has focus

[#1634](https://github.com/janhesters/remixcn/issues/1634) gives the list the keyboard after a press on a command while the search field has no focus, as shadcn's page does. Before, the press left the focus on nothing, and the arrow keys did nothing.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`press.ts`](press.ts), in headless Chromium 156.0.8078.4, in light and dark, with reduced motion |
| Reference | https://ui.shadcn.com/docs/components/base/command, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `e4e493acd`, the accepted commit of [PR #1641](https://github.com/janhesters/remixcn/pull/1641) this change builds on. Its Command is main's at `ece713a2c` |
| After | A static build of `f1d4f67b6`, this change's code |
| Windows | 1280×800 with a mouse, 390×844 with touch |

[`summary.md`](../../evidence/command/1634/summary.md) lists every value, and [`press.json`](../../evidence/command/1634/press.json) has every reading.

## Results

Each step follows the one above it, in the lead example. They read the same in both windows and themes.

| Step | shadcn | Before | After |
| --- | --- | --- | --- |
| A press on Profile | The list has focus, Profile is highlighted | Nothing has focus | **As shadcn** |
| Arrow Up | Search Emoji, past the disabled Calculator | Stays on Profile | **As shadcn** |
| Arrow Down twice | Billing | Stays on Profile | **As shadcn** |
| Space | Runs nothing, Billing stays | Runs nothing | **As shadcn** |
| Escape | Nothing changes | Nothing changes | As shadcn |
| A letter | Goes nowhere | Goes nowhere | As shadcn |
| End, then Home | Settings, then Calendar | Stays on Profile | **As shadcn** |

| Another start | shadcn | Before | After |
| --- | --- | --- | --- |
| A press on the disabled Calculator | The list has focus, and Calendar stays highlighted. Arrow Down twice leads to Profile | Nothing has focus, and the keys do nothing | **As shadcn** |
| A search for "s", then a press on Search Emoji without focus in the search | The list has focus. Arrow Down leads to Settings, the next match | Nothing has focus, and the keys do nothing | **As shadcn** |
| Basic's dialog without focus in its search, then a press on Search Emoji | The list has focus. Arrow Up leads to Calendar. Escape closes the dialog, and Open Menu has focus | Nothing has focus, and Arrow Up does nothing. Escape does the same | **As shadcn** |
| A tap on Profile, then one 3px above the field's bottom, at 390px | The search has focus | The same | The same |

shadcn's page shows nothing when a command runs, so [Command's tests](../../../../test/command.test.e2e.ts) check RemixCN's own selection: a press and Enter run the command, and Space, Escape and a press on a disabled one run nothing. They also cover forced colors and Firefox.

### Pictures

Each shows shadcn, before and after at one scale.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Profile pressed | [picture](../../evidence/command/1634/pairs/pressed-desktop-light.webp) | [picture](../../evidence/command/1634/pairs/pressed-desktop-dark.webp) | [picture](../../evidence/command/1634/pairs/pressed-mobile-light.webp) | [picture](../../evidence/command/1634/pairs/pressed-mobile-dark.webp) |
| After Arrow Up and two Arrow Downs | [picture](../../evidence/command/1634/pairs/arrow-keys-desktop-light.webp) | [picture](../../evidence/command/1634/pairs/arrow-keys-desktop-dark.webp) | [picture](../../evidence/command/1634/pairs/arrow-keys-mobile-light.webp) | [picture](../../evidence/command/1634/pairs/arrow-keys-mobile-dark.webp) |
| A search for "s", Search Emoji pressed, then Arrow Down | [picture](../../evidence/command/1634/pairs/filtered-desktop-light.webp) | [picture](../../evidence/command/1634/pairs/filtered-desktop-dark.webp) | [picture](../../evidence/command/1634/pairs/filtered-mobile-light.webp) | [picture](../../evidence/command/1634/pairs/filtered-mobile-dark.webp) |

### Unchanged

The pressed command is 366×32px at 1280px and 242×32px at 390px on all three. Its fill is the same before and after.

### What still differs

| Difference | Why |
| --- | --- |
| A press on a command while the search has focus leaves it there. shadcn's list takes it | Kept: typing goes on after a choice (row 72 of the [earlier decisions](../../prior-decisions.md#decisions)) |
| The highlighted command shows a 2px outline while the list has focus. shadcn shows its fill alone | Kept: it's the outline it already shows while the search has focus, and part of the focus outline every component keeps |
| Space scrolls shadcn's page. RemixCN's stays | The list keeps its scrolling from reaching the page, with `overscroll-behavior: contain`, as before |
| With a mouse, a press 3px above the field's bottom focuses the box around shadcn's command. RemixCN focuses the search | As before ([#1533](../1533/README.md)) |
| A search for "s" finds Billing too | As before: the example gives Billing keywords, and shadcn's has none |
| The list is 266px tall, against 265px | As before |

## For the shared records

[`resolved/1634.json`](../../resolved/1634.json) settles this issue's finding. The combined update has these left:

| File | Proposed | Evidence | Still open |
| --- | --- | --- | --- |
| [`rows/249.json`](../../rows/249.json), `command` | Leave the press out of what's pending, and add this batch to the evidence and its PR to `fix` | [Results](#results) | [#1633](https://github.com/janhesters/remixcn/issues/1633), Button's hover fill after a tap |

## Rerun it

Serve a build of each commit with `bun run preview:site <folder>`, then name both and a scratch folder:

```sh
PORT=4651 bun run preview:site <build of the commit before>
PORT=4652 bun run preview:site dist/site
node docs/component-parity/batches/1634/press.ts --before http://localhost:4651 --after http://localhost:4652 --out <dir>
```

It opens shadcn's live page, so no check lane runs it.
