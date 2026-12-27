# Batch #1666: Questionnaire's fills under the mouse in dark beside Nova

[#1666](https://github.com/janhesters/remixcn/issues/1666) keeps a choice's own fill under the mouse in dark, as on shadcn's page. Before, an unpicked choice took a hover fill there, and a picked one went to half its fill.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`fills.ts`](fills.ts) and [#1658's `taps.ts`](../1658/taps.ts), in headless Chromium 156.0.8078.4, with motion on |
| Reference | https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `a5fd88e07`, main without this change |
| After | A static build of `5b7f775de`, this change's code |
| Windows | 1280×800 with a mouse and the keyboard, and 390×844 with touch |

[`fills.md`](../../evidence/questionnaire/1666/fills.md) lists every reading under the mouse, and [`summary.md`](../../evidence/questionnaire/1666/summary.md) every tap, click and key. [`fills.json`](../../evidence/questionnaire/1666/fills.json) and [`taps.json`](../../evidence/questionnaire/1666/taps.json) hold the values.

## Results

The hover fill is now a `light-dark()` value, as the resting fill already was: half the muted color in light, and the choice's own fill in dark. It still sits inside `@media (hover: hover)`, and still leaves out a disabled choice. The radios are the lead's and the checkboxes Multiple Selection's.

### Under the mouse, at 1280×800

`fills.ts` follows one choice each over its row, its text and its control: at rest, under the mouse, without it, clicked with the mouse still there, without it, under it again, and without it.

| Choice | Theme | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Unpicked, at rest and once the mouse left | Light | None | None | None |
| | Dark | `rgba(255, 255, 255, 0.03)` | The same | The same |
| Unpicked, under the mouse | Light | `rgba(245, 245, 245, 0.5)` | The same | The same |
| | Dark | `rgba(255, 255, 255, 0.03)` | `rgba(38, 38, 38, 0.5)` | **`rgba(255, 255, 255, 0.03)`** |
| Picked, once the mouse left | Light | `rgb(245, 245, 245)` | The same | The same |
| | Dark | `rgb(38, 38, 38)` | The same | The same |
| Picked, clicked with the mouse still there, or under it again | Light | `rgba(245, 245, 245, 0.5)` | The same | The same |
| | Dark | `rgb(38, 38, 38)` | `rgba(38, 38, 38, 0.5)` | **`rgb(38, 38, 38)`** |

- **All of it:** of 168 readings, 36 differed from shadcn's before, all in dark under the mouse. **None does now.** A radio and a checkbox read the same, and so do the row, the text and the control.
- **The page's theme against the device's:** each theme was measured twice, once from the device and once as the reader's saved pick on a device set to the other one. Both give the same values.
- **The hand** shows over the row, the text and the control of every enabled choice, as in [#1637](../1637/README.md).

### What stays the same

`taps.ts` read 22 states in each window and theme.

| State | Before and after |
| --- | --- |
| Touch, 390×844 | All 44 readings are the same, and none keeps a hover fill, as [#1658](../1658/README.md#after-a-tap-at-390844) left it: a tap picks a radio, another radio takes over from it, and a second tap clears a checkbox |
| Mouse and keyboard, 1280×800, light | All 22 readings are the same |
| Mouse and keyboard, 1280×800, dark | Only the 12 readings under the mouse changed, and only in their fill |
| Invalid | The red border on every choice |
| Focused and picked by the keyboard | The ring's color on the border, and the 2px outline |
| Disabled, also after a tap or click | 50% opacity, its resting fill, and nothing picked |

### What still differs

Only what RemixCN keeps on purpose, as [#1658](../1658/README.md#what-still-differs) lists it: an invalid radio or checkbox is red itself (row 98), focus is a 2px outline against a 3px ring (row 5), the font (row 9), and the Neutral theme's own colors. No new difference turned up.

### What it couldn't reach

- Only Chromium was measured beside shadcn's page. `test/touch-hover.test.e2e.ts` checks the fills under the mouse in Chromium, Firefox and WebKit.
- Only Chromium's touch emulation reports a screen that can't hover, so taps are measured there alone. No real phone was used.
- shadcn's page shows no disabled choice to compare with.

## Pictures

Each picture shows shadcn, before and after at one scale. At 1280×800 the mouse stays on the second choice.

| State | Light | Dark |
| --- | --- | --- |
| A radio choice, unpicked, under the mouse, 1280×800 | [picture](../../evidence/questionnaire/1666/pairs/radio-pointer-desktop-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/radio-pointer-desktop-dark.webp) |
| A radio choice, picked by a click, 1280×800 | [picture](../../evidence/questionnaire/1666/pairs/radio-picked-desktop-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/radio-picked-desktop-dark.webp) |
| A checkbox choice, unpicked, under the mouse, 1280×800 | [picture](../../evidence/questionnaire/1666/pairs/checkbox-pointer-desktop-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/checkbox-pointer-desktop-dark.webp) |
| A checkbox choice, picked by a click, 1280×800 | [picture](../../evidence/questionnaire/1666/pairs/checkbox-picked-desktop-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/checkbox-picked-desktop-dark.webp) |
| A radio choice after one tap, 390×844 | [picture](../../evidence/questionnaire/1666/pairs/radio-picked-phone-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/radio-picked-phone-dark.webp) |
| A checkbox choice after one tap, 390×844 | [picture](../../evidence/questionnaire/1666/pairs/checkbox-picked-phone-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/checkbox-picked-phone-dark.webp) |
| A checkbox choice after two taps, 390×844 | [picture](../../evidence/questionnaire/1666/pairs/checkbox-cleared-phone-light.webp) | [picture](../../evidence/questionnaire/1666/pairs/checkbox-cleared-phone-dark.webp) |

The invalid and focused choices read as they did before, so [#1658's pictures](../1658/README.md#pictures) still show them.

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4971 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4972 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1666/fills.ts --before http://localhost:4971 --after http://localhost:4972 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1658/taps.ts --before http://localhost:4971 --after http://localhost:4972 --before-ref <commit> --after-ref <commit> --issue 1666 --out <another scratch folder>
```

Both reach ui.shadcn.com, so no check lane runs them. `test/touch-hover.test.e2e.ts` keeps the repair: in light a choice takes its hover fill under the mouse, in dark it keeps its own, picked or not, also where the page's theme isn't the device's, and in Chromium a tap leaves none.

## For the shared records

This change updates Questionnaire's row in [`rows/255.json`](../../rows/255.json) itself, as [#1666](https://github.com/janhesters/remixcn/issues/1666) asks: it was the last pending one, and 66 of 66 now differ only on purpose. The rest is for the next combined update, and `bun run parity` passes with both JSON blocks in place.

The finding, for `outstanding.json`:

```json
{
  "measured": "1658-choice-dark-hover",
  "owner": 1666,
  "kind": "fix",
  "part": "A choice's fill under the mouse in dark",
  "components": ["questionnaire"],
  "evidence": ["batches/1658/README.md#what-still-differs"]
}
```

Its resolution, for `resolved/1666.json`:

```json
{
  "rows": [
    {
      "finding": "1658-choice-dark-hover",
      "components": ["questionnaire"],
      "outcome": "fixed",
      "summary": "In dark, a choice keeps its own fill under the mouse, picked or not, as at shadcn. In light, both take the half-muted hover fill, as before.",
      "evidence": ["batches/1666/README.md#results", "evidence/questionnaire/1666/fills.md"],
      "fix": ["https://github.com/janhesters/remixcn/pull/1667"]
    }
  ]
}
```

| File | Proposed |
| --- | --- |
| `batches/1660/README.md` | Say under Still open that #1666 settled its one row, so nothing is pending |
| `README.md` and `states.md` | Their links to what's open now lead to #1660's table: say that #1666 settled it |
