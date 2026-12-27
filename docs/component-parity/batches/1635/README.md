# Batch #1635: An invalid Select's border while its list is open

[#1635](https://github.com/janhesters/remixcn/issues/1635) keeps the border of an invalid Select red while it's pressed and while a key highlights an option, as shadcn's does. It turned gray.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`invalid.ts`](invalid.ts), in headless Chromium 156.0.8078.4 |
| Reference | https://ui.shadcn.com/docs/components/base/select, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `e4e493acd`, #1547's accepted commit this change builds on. Its components are those of main at `ece713a2c` |
| After | A static build of `55f76b51b`, this change's code |
| Windows | 1280×800 with a mouse and 390×844 with touch, in light, dark, more contrast and forced colors, with reduced motion |

[`summary.md`](../../evidence/select/1635/summary.md) lists every value, and [`invalid.json`](../../evidence/select/1635/invalid.json) has every reading.

## Results

The border of the Invalid example:

| State | Theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Pressed with the mouse, or tapped open | Light | `rgb(231, 0, 11)` | `rgb(229, 229, 229)` | **`rgb(231, 0, 11)`** |
| | Dark | `rgb(255, 100, 102)` at 50% | White at 15% | **`rgb(255, 100, 102)` at 50%** |
| A key highlighted an option | Light | `rgb(231, 0, 11)` | `rgb(229, 229, 229)` | **`rgb(231, 0, 11)`** |
| | Dark | `rgb(255, 100, 102)` at 50% | White at 15% | **`rgb(255, 100, 102)` at 50%** |
| Opened and highlighted with keys alone | Light | `rgb(231, 0, 11)` | `rgb(229, 229, 229)` | **`rgb(231, 0, 11)`** |
| | Dark | `rgb(255, 100, 102)` at 50% | White at 15% | **`rgb(255, 100, 102)` at 50%** |
| At rest, closed with a press outside or Escape, and with a choice | Both | Red | Red | Red |

Both windows read the same. These are the only readings that changed: 12 of 170.

**Why it turned gray.** While an option is highlighted, the trigger hides its focus outline and gives its border the normal color. That rule sits in a media query, which leaves out more contrast and forced colors, and Remix writes a rule's media queries after its other states. So it beat the invalid border. It now sets the normal color only on a trigger that isn't invalid.

### What stays the same

| What | Result |
| --- | --- |
| The 3px ring around an invalid select | The same as shadcn's in every state, before and after |
| A valid select, the lead example | The same before and after: the normal border while its list is open, and the focus color once a key closed it |
| The focus outline | Hidden while an option is highlighted, and back once a key closes the list |
| More contrast | The stronger red in every state, before and after, with the outline while a key has an option highlighted |
| Forced colors | The system's colors and the outline, before and after |
| A choice, by mouse or touch | Works on all three sites |

The Invalid example is always invalid, so its border stays red after a choice, on shadcn's page too. [`select.test.e2e.ts`](../../../../test/select.test.e2e.ts) checks a required select instead: a refused form turns its border red, it stays red while the list is open, and a valid choice gives the normal border back.

### What still differs

| Difference | shadcn | RemixCN | Why |
| --- | --- | --- | --- |
| Focus on an invalid select, after a key closed its list | Only the 3px ring it has at rest | A 2px red outline too | Kept: the shared focus outline (row 5) |
| The error | Text | Text with an icon | Kept: a state can't rest on color alone (row 90) |
| With touch, a list closed by a tap outside after a key moved in it | No focus mark | The focus outline, and on a valid select the focus color on its border | Not new, and not part of this issue. With a mouse, neither site shows a mark |

## Pictures

Each picture shows shadcn, before and after at one scale: at rest, open, with an option a key highlighted, closed both ways, and with a choice. With a mouse, the list opens over the select and covers its border, so those pictures also show each open state without the list.

| Window | Light | Dark |
| --- | --- | --- |
| 1280×800 | [picture](../../evidence/select/1635/pairs/desktop-light.webp) | [picture](../../evidence/select/1635/pairs/desktop-dark.webp) |
| 390×844 | [picture](../../evidence/select/1635/pairs/phone-light.webp) | [picture](../../evidence/select/1635/pairs/phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4635 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4636 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1635/invalid.ts --before http://localhost:4635 --after http://localhost:4636 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1635.json`](../../resolved/1635.json) settles `1477-invalid-select`, the finding `outstanding.json` gives this issue. This batch leaves the shared records as they are and proposes:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| `rows/249.json`, `select` | `1477-invalid-select` | Take the pending border out of the summary, and link this batch and [PR #1643](https://github.com/janhesters/remixcn/pull/1643). It was the only fix that held Select back | [Results](#results) | The next line |
| `outstanding.json` | New: the focus mark after a tap outside | For the PM to route: a fix, or kept with a reason | [What still differs](#what-still-differs) | No open issue found |
