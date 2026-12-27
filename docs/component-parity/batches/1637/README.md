# Batch #1637: The pointer over Questionnaire's radios and checkboxes beside Nova

[#1637](https://github.com/janhesters/remixcn/issues/1637) shows the hand over the whole of an enabled choice, as shadcn's page does. Over the radio or checkbox in it, the arrow showed.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`pointer.ts`](pointer.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `e4e493acd`, #1547's accepted commit this change builds on |
| After | A static build of `e90e651af`, this change's code |
| Windows | 1280×800, and 390×844 with touch |

[`summary.md`](../../evidence/questionnaire/1637/summary.md) lists every value, and [`pointer.json`](../../evidence/questionnaire/1637/pointer.json) has every reading.

## Results

The script asks every second pixel of each choice which cursor it shows. These are the same in light and dark:

| Finding | Where | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| `1477-choice-cursor` | Lead's radios, 1280px | The hand everywhere | The arrow over 4.4% | **The hand everywhere** |
| `1477-choice-cursor` | Lead's radios, 390px | The hand everywhere | The arrow over 4.8% | **The hand everywhere** |
| `1477-checkbox-cursor` | Multiple Selection's checkboxes, 1280px | The hand everywhere | The arrow over 6.2% | **The hand everywhere** |
| `1477-checkbox-cursor` | Multiple Selection's checkboxes, 390px | The hand everywhere | The arrow over 9.0% | **The hand everywhere** |

The other 11 shared examples that show a choice, and RemixCN's Submitting, Disabled, Native Form and Right to Left, had the same arrow and show the hand everywhere now too. Dialog shows no choice until it opens, and its choices use the same style.

**Why the arrow showed.** The browser sets an arrow on its own radio and checkbox, so the hand of the choice around them stopped there. It covered the control and the area around it that takes a press. shadcn lays a clear input with the hand over the whole choice. The fix gives an enabled control the cursor of its choice.

### What stays the same

| What | shadcn | RemixCN, before and after |
| --- | --- | --- |
| A click, or a tap at 390px, on a radio or on its choice's text | Picks it, with one change. Again: no change | The same |
| A click, or a tap at 390px, on a checkbox or on its choice's text | Picks it, with one change. Again: takes it back, with one change | The same |
| Up and Down on the radios, Space on a checkbox | One change each | The same |
| A disabled choice | Its page shows none | Not allowed over the choice, the arrow over its radio. A click or tap does nothing |

### Themes, forced colors and motion

- **Forced colors, and without reduced motion:** the hand shows over the radio and the checkbox, as over the rest.
- **An app's own cursor:** `cursor: help` on the choices now reaches their radios and checkboxes too. Before, they kept the arrow. A cursor set on the control itself still wins.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| On a touch screen, an unpicked choice keeps its hover fill after a tap. shadcn's goes back | The choice's `&:hover` isn't limited to `@media (hover: hover)`, as Button's isn't. It was there before this change | None yet. New, found here |
| The radio and checkbox are the browser's own | Forced colors and assistive technology get the system's control (row 48) | Kept |
| Fonts, and near-black against black | The font (row 9) and the Neutral theme's own colors | Kept |

## Pictures

Each picture shows shadcn, before and after at one scale. A headless browser draws no cursor, so the script moves the mouse there and draws the one the page asks for.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Over the radio, in the lead | [picture](../../evidence/questionnaire/1637/pairs/radio-desktop-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-desktop-dark.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-phone-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-phone-dark.webp) |
| Over that choice's text | [picture](../../evidence/questionnaire/1637/pairs/radio-text-desktop-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-text-desktop-dark.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-text-phone-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/radio-text-phone-dark.webp) |
| Over the checkbox, in Multiple Selection | [picture](../../evidence/questionnaire/1637/pairs/checkbox-desktop-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-desktop-dark.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-phone-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-phone-dark.webp) |
| Over that choice's text | [picture](../../evidence/questionnaire/1637/pairs/checkbox-text-desktop-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-text-desktop-dark.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-text-phone-light.webp) | [picture](../../evidence/questionnaire/1637/pairs/checkbox-text-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1637/pointer.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1637.json`](../../resolved/1637.json) settles this issue's two findings. The rest waits for the next combined update:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| `rows/255.json`, Questionnaire | `1477-choice-cursor` and `1477-checkbox-cursor` | Drop #1637 from what's open. The row stays Pending | [Results](#results) | [#1633](https://github.com/janhesters/remixcn/issues/1633), and the next line |
| `outstanding.json` | New: a choice keeps its hover fill after a tap | Fix, once an issue owns it | [What still differs](#what-still-differs) | An owner |
