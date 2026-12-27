# Batch #1659: Select's focus mark after a tap outside its open list

[#1659](https://github.com/janhesters/remixcn/issues/1659) clears the focus mark a tap outside left on Select's trigger once a key had moved in the list, as shadcn's does. It settles the finding `1635-select-touch-dismissal`, which [#1635](../1635/README.md#what-still-differs) measured. After the tap, a valid trigger is back at rest, and an invalid one keeps its red border and loses the outline. The next key brings the outline back.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`invalid.ts`](../1635/invalid.ts), unchanged from #1635, and [`dismissal.ts`](dismissal.ts), in headless Chromium 156.0.8078.4 |
| Reference | https://ui.shadcn.com/docs/components/base/select, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `54a7e50c1`, main without this change |
| After | A static build of `58e293005`, this change's code |
| Windows | 390×844 with touch and 1280×800 with a mouse, in light, dark, more contrast and forced colors, with reduced motion |

[`invalid.md`](../../evidence/select/1659/invalid.md) and [`invalid.json`](../../evidence/select/1659/invalid.json) hold the readings of `invalid.ts`, and [`summary.md`](../../evidence/select/1659/summary.md) and [`dismissal.json`](../../evidence/select/1659/dismissal.json) those of `dismissal.ts`, which also reads what has focus.

## Results

The trigger at 390×844: tapped open, ArrowDown, then a tap outside.

| Trigger | Theme | What | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| Valid | Light | Border | `rgb(229, 229, 229)` | `rgb(161, 161, 161)` | **`rgb(229, 229, 229)`** |
| | | Shadow | None | None | None |
| | | Outline | None | 2px `rgb(161, 161, 161)` | **None** |
| | Dark | Border | White at 15% | `rgb(115, 115, 115)` | **White at 15%** |
| | | Shadow | None | None | None |
| | | Outline | None | 2px `rgb(115, 115, 115)` | **None** |
| Invalid | Light | Border | `rgb(231, 0, 11)` | `rgb(231, 0, 11)` | `rgb(231, 0, 11)` |
| | | Shadow | 3px `rgb(230, 0, 10)` at 20% | The same | The same |
| | | Outline | None | 2px `rgb(231, 0, 11)` | **None** |
| | Dark | Border | `rgb(255, 100, 102)` at 50% | The same | The same |
| | | Shadow | 3px `rgb(255, 100, 103)` at 40% | The same | The same |
| | | Outline | None | 2px `rgb(255, 100, 103)` | **None** |

Focus is on the trigger after that tap on all three.

**Only a tap outside changed.** In `invalid.ts`, 10 of 170 readings differ between the builds: "Closed with a press outside" at 390×844, for both triggers in all five modes. In `dismissal.ts`, 26 of 182 differ, all at 390×844 and after a tap outside. No reading at 1280×800 differs.

**Why it stayed.** A mouse press outside takes focus off the trigger, and Select gives it back with a mark that hides the keyboard's outline. A tap outside leaves focus where it is, so nothing set that mark. Now a press outside that closes the list sets it in both cases, and the next key on the trigger, or focus that leaves it, removes it.

### What stays the same

| What | Result |
| --- | --- |
| Escape, and the keys after it | The outline shows, also on an invalid trigger, as [row 5](../../prior-decisions.md) keeps it |
| Tab to the next control and Shift+Tab back after a tap outside | The mark goes with the focus, and the outline shows on the way back |
| A press outside with the mouse, at 1280×800 | No mark, and focus back on the trigger, before and after |
| Pressed open again after a press outside | Opens, and in light and dark looks the same before and after |
| More contrast and forced colors | The stronger borders and the system's colors stay. The outline goes after a tap outside, as after a mouse press, and is back after the next key |
| The error message | The same text, with its icon |

The sites have no select that cancels its close, so [`select.test.browser.tsx`](../../../../registry/ui/select.test.browser.tsx) checks these on a select of its own: a canceled close leaves the list open and marks nothing, an owner that closes the list later still gets the resting trigger, unless a key came in between, and focus on another control stays there.

### What still differs

| Difference | shadcn | RemixCN | Status |
| --- | --- | --- | --- |
| Focus from the keyboard | A 3px ring | A 2px outline | Kept: the shared focus outline (row 5) |
| A list pressed open and closed with a press outside, without a key in between, after keys were used earlier on the page | A valid trigger shows the 3px ring and the focus border, with touch and with a mouse | The resting trigger | Proposed to keep. Found here: the issue asks that an outside tap clears the mark, so this change does it here too. With a mouse, RemixCN did so before. Before any key, neither shows a mark |
| More contrast and forced colors, opened again by touch after a tap outside | No outline | No outline. Before, it showed | The same as shadcn now, and as RemixCN's first tap and mouse press. An arrow key brings it back |

In Firefox, a key after a plain tap draws no outline until Tab moves the focus, before and after this change: Firefox doesn't count focus from a tap as the keyboard's. Its trigger also showed no mark after a tap outside then. A trigger the keyboard focused first did, and `select.test.e2e.ts` checks that case in every engine.

## Pictures

Each picture shows shadcn, before and after at one scale: both triggers at rest, with an option a key highlighted, closed with a press outside, and closed with Escape. With a mouse, the list opens over the trigger.

| Window | Light | Dark |
| --- | --- | --- |
| 390×844 | [picture](../../evidence/select/1659/pairs/phone-light.webp) | [picture](../../evidence/select/1659/pairs/phone-dark.webp) |
| 1280×800 | [picture](../../evidence/select/1659/pairs/desktop-light.webp) | [picture](../../evidence/select/1659/pairs/desktop-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1635/invalid.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1659/dismissal.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <another scratch folder>
```

Both reach ui.shadcn.com, so no check lane runs them. `invalid.ts` names #1635 in its summary's title, which `invalid.md` corrects. `test/select.test.e2e.ts` keeps the repair.

## For the shared records

This batch leaves the shared records to [#1660](https://github.com/janhesters/remixcn/issues/1660). Everything below is verified, and nothing is pending.

For `findings` in `outstanding.json`:

```json
{
  "measured": "1635-select-touch-dismissal",
  "owner": 1659,
  "kind": "fix",
  "part": "The focus mark after a tap outside the open list, once a key moved in it",
  "components": ["select"],
  "evidence": ["batches/1635/README.md#what-still-differs", "evidence/select/1635/summary.md"]
}
```

`resolved/1659.json`:

```json
{
  "rows": [
    {
      "finding": "1635-select-touch-dismissal",
      "components": ["select"],
      "outcome": "fixed",
      "summary": "A tap outside the open list leaves a valid trigger at rest, as shadcn's. An invalid one keeps its red border, and the next key brings the outline back.",
      "evidence": ["batches/1659/README.md#results", "evidence/select/1659/invalid.md", "evidence/select/1659/summary.md"],
      "fix": ["https://github.com/janhesters/remixcn/pull/1664"]
    }
  ]
}
```

| File | Proposed |
| --- | --- |
| `rows/249.json`, `select` | Result `justified`: this was the last fix that held Select back. Take the pending tap out of the summary, and say that a tap outside leaves the trigger at rest (#1659). Add `batches/1659/README.md#results` to `evidence` and [PR #1664](https://github.com/janhesters/remixcn/pull/1664) to `fix`, and empty `findings` |
| `rows/249.json`, `select` | Kept, for the summary: after keys were used earlier on the page, a list opened and closed by presses alone leaves RemixCN's trigger at rest, where shadcn's shows its ring ([What still differs](#what-still-differs)) |
