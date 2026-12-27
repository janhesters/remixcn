# Batch #1658: The fill of a Questionnaire choice after a tap beside Nova

[#1658](https://github.com/janhesters/remixcn/issues/1658) gives a choice its own fill back as the finger lifts, as on shadcn's page. Before, the hover fill stayed until the next tap elsewhere. An unpicked choice looked hovered, and a picked one showed only half its fill.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`taps.ts`](taps.ts), in headless Chromium 156.0.8078.4, in light and dark, with motion on |
| Reference | https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `54a7e50c1`, main without this change |
| After | A static build of `be5502ab7`, this change's code |
| Windows | 390×844 with touch, and 1280×800 with a mouse and the keyboard |

[`summary.md`](../../evidence/questionnaire/1658/summary.md) lists every state, and [`taps.json`](../../evidence/questionnaire/1658/taps.json) holds every reading.

## Results

The hover fill now sits inside `@media (hover: hover)`, as Button's does and as shadcn's `hover:` classes do. The radios are the lead's and the checkboxes Multiple Selection's.

### After a tap, at 390×844

The script reads a choice 700ms after the tap, then moves the pointer away and reads it again. What differs is what the tap left behind. No second tap comes in between.

| State | shadcn | Before, light | Before, dark | After, both |
| --- | --- | --- | --- | --- |
| Radio, picked by a tap on its text or its control | Its picked fill | Half of it, `rgba(245, 245, 245, 0.5)` | Half of it, `rgba(38, 38, 38, 0.5)` | **Its picked fill**, `rgb(245, 245, 245)` or `rgb(38, 38, 38)` |
| Checkbox, picked by a tap on its text or its control | Its picked fill | Half of it | Half of it | **Its picked fill** |
| Checkbox, cleared by a second tap on its text or its control | Its resting fill | `rgba(245, 245, 245, 0.5)` | `rgba(38, 38, 38, 0.5)` | **Its resting fill**: none, or `rgba(255, 255, 255, 0.03)` in dark |
| Radio, unpicked again by a tap on another | Its resting fill | Its resting fill | Its resting fill | Its resting fill |
| Radio or checkbox, unpicked, a pointer left on its text or its control | Its resting fill | `rgba(245, 245, 245, 0.5)` | `rgba(38, 38, 38, 0.5)` | **Its resting fill** |
| The same, invalid | Its resting fill, red border | The hover fill, red border | The hover fill, red border | **Its resting fill, red border** |

In each theme, 12 of the 22 states kept a hover fill before, and **0 of 22** do now. shadcn's page has 20 of them, since it shows no disabled choice, and none keeps one.

A tap on a radio always picks it, so the unpicked radio is read with a mouse left on it on the same touch screen, before any tap. That gives the look a finger leaves for certain.

### What stays the same

| State | shadcn | RemixCN, before and after |
| --- | --- | --- |
| Picked | Muted fill, a 40% primary border | The same |
| Invalid | Red border on every choice | The same |
| Focused by the keyboard | The ring's color on the border, and a 3px ring | The same border, and a 2px outline |
| Disabled, also after a tap or click | Its page shows none | 50% opacity, its resting fill, and nothing picked |
| Under the mouse at 1280×800, light, over the text and over the control | `rgba(245, 245, 245, 0.5)`, the hand | The same |
| Under the mouse at 1280×800, dark | [No hover fill](#what-still-differs), the hand | `rgba(38, 38, 38, 0.5)`, the hand |

At 1280×800, all 22 states read the same before and after, in both themes. The controls are still the browser's own, and the hand of [#1637](../1637/README.md) shows over the choice, its text and its control.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| **New:** in dark, under a mouse, RemixCN's choice gets a hover fill, `rgba(38, 38, 38, 0.5)`, and a picked one goes to half its fill. shadcn's keeps its fill, picked or not. In light, both sites do the same | shadcn's `dark:` fills win over its `hover:` one. RemixCN's hover rule wins in both themes. It was there before this change, and it needs a mouse, so it isn't part of this repair | None yet |
| An invalid radio or checkbox is red itself, with a red ring. shadcn's stays gray inside its red row | The controls are the browser's own ([Nova comparison](../../questionnaire.md#nova-comparison), row 98) | Kept |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5) | Kept |
| Fonts, and near-black against black | The font (row 9) and the Neutral theme's own colors | Kept |

### What it couldn't reach

Only Chromium's touch emulation reports a screen that can't hover, so the tap is measured there alone. No real phone was used.

## Pictures

Each picture shows shadcn, before and after at one scale. At 390×844 a press is a tap, and at 1280×800 a click whose mouse stays on the choice.

| State | 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- | --- |
| A radio choice, unpicked, the pointer left on it | [picture](../../evidence/questionnaire/1658/pairs/radio-pointer-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-pointer-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-pointer-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-pointer-desktop-dark.webp) |
| A radio choice after one press | [picture](../../evidence/questionnaire/1658/pairs/radio-picked-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-picked-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-picked-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-picked-desktop-dark.webp) |
| A checkbox choice, unpicked, the pointer left on it | [picture](../../evidence/questionnaire/1658/pairs/checkbox-pointer-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-pointer-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-pointer-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-pointer-desktop-dark.webp) |
| A checkbox choice after one press | [picture](../../evidence/questionnaire/1658/pairs/checkbox-picked-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-picked-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-picked-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-picked-desktop-dark.webp) |
| A checkbox choice after two presses, cleared | [picture](../../evidence/questionnaire/1658/pairs/checkbox-cleared-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-cleared-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-cleared-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-cleared-desktop-dark.webp) |
| Radio choices after a refused Next | [picture](../../evidence/questionnaire/1658/pairs/radio-invalid-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-invalid-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-invalid-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-invalid-desktop-dark.webp) |
| Checkbox choices after a refused submit | [picture](../../evidence/questionnaire/1658/pairs/checkbox-invalid-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-invalid-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-invalid-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-invalid-desktop-dark.webp) |
| A radio choice picked from the keyboard | [picture](../../evidence/questionnaire/1658/pairs/radio-focus-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-focus-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-focus-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/radio-focus-desktop-dark.webp) |
| A checkbox choice picked from the keyboard | [picture](../../evidence/questionnaire/1658/pairs/checkbox-focus-phone-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-focus-phone-dark.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-focus-desktop-light.webp) | [picture](../../evidence/questionnaire/1658/pairs/checkbox-focus-desktop-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4971 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4972 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1658/taps.ts --before http://localhost:4971 --after http://localhost:4972 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it. `test/touch-hover.test.e2e.ts` keeps the repair: each choice takes its hover fill under the mouse, and in Chromium none after a tap.

## For the shared records

Everything below is for the combined update, [#1660](https://github.com/janhesters/remixcn/issues/1660). `bun run parity` passes with both JSON blocks in place.

The finding, for `outstanding.json`:

```json
{
  "measured": "1637-choice-fill",
  "owner": 1658,
  "kind": "fix",
  "part": "An unpicked choice's hover fill stays after a tap",
  "components": ["questionnaire"],
  "evidence": ["batches/1637/README.md#what-still-differs"]
}
```

Its resolution, for `resolved/1658.json`:

```json
{
  "rows": [
    {
      "finding": "1637-choice-fill",
      "components": ["questionnaire"],
      "outcome": "fixed",
      "summary": "After a tap, an unpicked choice is back to its resting fill and a picked one shows its whole fill, in light and dark, as at shadcn.",
      "evidence": ["batches/1658/README.md#results", "evidence/questionnaire/1658/summary.md"],
      "fix": ["https://github.com/janhesters/remixcn/pull/1661"]
    }
  ]
}
```

| File | Proposed | Evidence | Still open |
| --- | --- | --- | --- |
| `rows/255.json`, Questionnaire | Say that a choice's hover fill no longer stays after a tap (#1658), and drop `batches/1637/README.md#what-still-differs` from its findings. Add the results here to its evidence and PR #1661 to its fixes | [Results](#results) | The next line |
| `rows/255.json`, Questionnaire | **Pending** until someone decides on the hover fill in dark: a fix, or a kept difference with its reason. Then it differs only on purpose | [What still differs](#what-still-differs) | An owner |
