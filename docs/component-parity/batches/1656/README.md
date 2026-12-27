# Batch #1656: A panel's parts stay in place while it closes

[#1656](https://github.com/janhesters/remixcn/issues/1656) keeps the layout of Sheet, Trace's sheet, Dialog and Alert Dialog until the panel is gone, as shadcn's do. Before, the parts jumped as soon as the panel started to close, while it still slid or faded out: Sheet's column turned into a row, and Dialog's and Alert Dialog's lost the space between their parts. It repairs `1653-panel-layout`, which [#1653](../1653/README.md#still-open) measured.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`closing.ts`](closing.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `54a7e50c1`, main before this change |
| After | A static build of `94870d830`, this change's code. Its commit message changed after the build, and its files didn't |
| Windows | 390×844 and 1280×800 |
| Closed with | Escape, and a press: outside the panel, or on Cancel for Alert Dialog, which a press outside doesn't close |

[`summary.md`](../../evidence/family/1656/summary.md) lists every reading, and [`closing.json`](../../evidence/family/1656/closing.json) has each part's place.

## The change

A `<dialog>` loses `open` as its exit starts, and with it whatever is written for `&[open]`. Sheet's direction and gap, and Dialog's tracks and gap, are now part of the panel itself. `&[open]` keeps only `display` and the motion, so the browser still hides a closed panel once its exit ends.

Command's dialog wrote its column the same way, so it has the same repair (see [Command](#command)).

## Results

Each value is the furthest any part moved inside its panel, over every frame that showed the closing panel. The panel's own slide and scale don't count. Light and dark, Escape and a press read the same.

| Panel | Window | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Sheet, With form | 390×844 | 0px | 860px | **0px** |
| | 1280×800 | 0px | 816px | **0px** |
| Sheet, Sides: Left and Right | 390×844 | 0px | 860px | **0px** |
| | 1280×800 | 0px | 816px | **0px** |
| Sheet, Sides: Top and Bottom | 390×844 | 0px | 437px | **0px** |
| | 1280×800 | 0px | 1240px | **0px** |
| Trace's sheet | 390×844 | 0px | 860px | **0px** |
| | 1280×800 | 0px | 816px | **0px** |
| Dialog | Both | 0px | 32px | **0px** |
| Alert Dialog | Both | 0px | 16px | **0px** |

That's 76 closings on each of the three, Sidebar's and Command's included, with 6 to 33 closing frames each and none missing: 1,199 frames on shadcn's pages, 982 before and 1,012 after. No part changed its size either, after; before, Sheet's did, by up to 1,209px.

| Also checked | Result |
| --- | --- |
| Once it's closed | In all 228 readings, the panel takes no space and no press, and its trigger has focus |
| A press on the panel while it closes | It reaches the page behind RemixCN's, before and after. shadcn's closing panel takes it |
| Opened again on its way out | Every part is in its place, on all three |
| Reduced motion | RemixCN's closes at once, before and after. shadcn's still plays its exit |

### Sidebar

On a phone, Sidebar opens its rows in a Sheet, whose panel holds a single part.

| Window | shadcn | Before | After |
| --- | --- | --- | --- |
| 390×844 | 0px | 0px | 0px |

It never jumped, and this change moves nothing. No change to its row is proposed. At 1280×800 it opens no sheet.

### Command

The dialog of the Basic example, beside shadcn's.

| Window | shadcn | Before | After |
| --- | --- | --- | --- |
| Both | 0px | 0px | 0px |

It never jumped on its page, since the parts beside the command are visually hidden there. No change to its row is proposed. With a second part you can see below the command, such as a status, the dialog did jump: the new test in [`command.test.e2e.ts`](../../../../test/command.test.e2e.ts) fails on the code before and passes now. shadcn's page has no such example, so there's nothing to compare that with.

### Pictures

Each shows shadcn, before and after at one scale, open and on its way out.

| Panel | 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- | --- |
| Sheet, With form | [picture](../../evidence/family/1656/pairs/sheet-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/sheet-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-desktop-dark.webp) |
| Sheet, Right | [picture](../../evidence/family/1656/pairs/sheet-right-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-right-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/sheet-right-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-right-desktop-dark.webp) |
| Sheet, Left | [picture](../../evidence/family/1656/pairs/sheet-left-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-left-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/sheet-left-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-left-desktop-dark.webp) |
| Sheet, Top | [picture](../../evidence/family/1656/pairs/sheet-top-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-top-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/sheet-top-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-top-desktop-dark.webp) |
| Sheet, Bottom | [picture](../../evidence/family/1656/pairs/sheet-bottom-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-bottom-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/sheet-bottom-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/sheet-bottom-desktop-dark.webp) |
| Trace's sheet | [picture](../../evidence/family/1656/pairs/trace-phone-light.webp) | [picture](../../evidence/family/1656/pairs/trace-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/trace-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/trace-desktop-dark.webp) |
| Dialog | [picture](../../evidence/family/1656/pairs/dialog-phone-light.webp) | [picture](../../evidence/family/1656/pairs/dialog-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/dialog-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/dialog-desktop-dark.webp) |
| Alert Dialog | [picture](../../evidence/family/1656/pairs/alert-dialog-phone-light.webp) | [picture](../../evidence/family/1656/pairs/alert-dialog-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/alert-dialog-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/alert-dialog-desktop-dark.webp) |
| Sidebar | [picture](../../evidence/family/1656/pairs/sidebar-phone-light.webp) | [picture](../../evidence/family/1656/pairs/sidebar-phone-dark.webp) | — | — |
| Command | [picture](../../evidence/family/1656/pairs/command-phone-light.webp) | [picture](../../evidence/family/1656/pairs/command-phone-dark.webp) | [picture](../../evidence/family/1656/pairs/command-desktop-light.webp) | [picture](../../evidence/family/1656/pairs/command-desktop-dark.webp) |

### The tests

`test/closing.ts` holds a closing panel at its first frame, halfway and near its end. It checks that every part has its open place and size and that a press reaches the page, then that nothing of the panel is left and its trigger has focus. [`dialog.test.e2e.ts`](../../../../test/dialog.test.e2e.ts) runs it for Dialog, Alert Dialog and Sheet on each edge, with the keyboard and a press, and [`command.test.e2e.ts`](../../../../test/command.test.e2e.ts) for Command's dialog. They run offline. Firefox plays no exit on a closing `<dialog>`, so there they check only what's left once it's closed.

### What still differs

| Difference | Why |
| --- | --- |
| The focus ring leaves the panel as it starts to close. shadcn's stays on it until it's gone | As before: RemixCN gives focus back to the trigger at once |
| RemixCN's edge is a border, so its parts have 2px less room in Alert Dialog | As before: row 10 of the [earlier decisions](../../prior-decisions.md#decisions) |

Nothing new is open, for these four or for Sidebar and Command.

## For the shared records

This batch leaves them all to the combined update, [#1660](https://github.com/janhesters/remixcn/issues/1660). Both blocks below are ready to copy, and they go in together: the parity check takes a settled finding only when `outstanding.json` lists it. Every result in them was measured, so nothing is pending.

Add this finding to `findings` in [`outstanding.json`](../../outstanding.json):

```json
{"measured": "1653-panel-layout", "owner": 1656, "kind": "fix", "part": "A panel's layout while it closes", "components": ["sheet", "trace", "dialog", "alert-dialog"], "evidence": ["batches/1653/README.md#still-open", "evidence/family/1653/panels.json"]}
```

Write this as `resolved/1656.json`:

```json
{
  "rows": [
    {
      "finding": "1653-panel-layout",
      "components": ["sheet", "trace", "dialog", "alert-dialog"],
      "outcome": "fixed",
      "summary": "While a panel closes, its parts stay where they are, as shadcn's do: 0px in every closing frame, on each edge, in both windows and themes. Before, they moved by 437 to 1240px in Sheet and Trace's sheet, 32px in Dialog and 16px in Alert Dialog.",
      "evidence": ["batches/1656/README.md#results", "evidence/family/1656/summary.md", "evidence/family/1656/closing.json"],
      "fix": ["https://github.com/janhesters/remixcn/pull/1662"]
    }
  ]
}
```

Then these are left:

| File | Proposed | Evidence | Still open |
| --- | --- | --- | --- |
| [`rows/251.json`](../../rows/251.json), `sheet` | `justified`. Replace the pending sentence with "its parts stay in place while it closes (#1656)" under what's fixed since, drop `findings`, add this batch to the evidence and its PR to `fix` | [Results](#results) | Nothing |
| [`rows/251.json`](../../rows/251.json), `dialog` | The same | [Results](#results) | Nothing |
| [`rows/235.json`](../../rows/235.json), `alert-dialog` | The same | [Results](#results) | Nothing |
| [`rows/255.json`](../../rows/255.json), `trace` | The same, for the sheet of its example | [Results](#results) | Nothing |
| [`sheet.md`](../../sheet.md), [`dialog.md`](../../dialog.md), [`alert-dialog.md`](../../alert-dialog.md), [`trace.md`](../../trace.md) | The result line follows the rows. This batch already wrote what changed there | [Results](#results) | Nothing |
| [`rows/251.json`](../../rows/251.json), `sidebar` | No change | [Sidebar](#sidebar) | Nothing |
| [`rows/249.json`](../../rows/249.json), `command` | No change | [Command](#command) | Nothing |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4956 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4957 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1656/closing.ts --before http://localhost:4956 --after http://localhost:4957 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

Add `--only dialog` to read one panel. It reaches ui.shadcn.com, so no check lane runs it.
