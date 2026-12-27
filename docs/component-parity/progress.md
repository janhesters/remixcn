# Progress

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a press moves the controlled example's slider, where shadcn's stays at 50 (row 62), and the track keeps an edge in forced colors (row 95).

**Its own batch.** #246 matched the examples to the reference: the demo leads and fills from 13 to 66, then Label, Controlled with a slider, and RTL, at the reference's widths on Nova's 4px track. RemixCN's other four examples follow them. The scripted steps give the reference's values. Since [#1501](slider.md#nova-comparison) and [#1540](#nova-comparison), the Controlled example takes every key, press and touch at least as well as the reference's. What remained after #246 was the theme's colors, font and motion timing, which stay after [#232](https://github.com/janhesters/remixcn/issues/232), and the docs preview's padding, which the shared page renderer owns. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks the colors, font and timing.

*Settled since:* [#1518](https://github.com/janhesters/remixcn/issues/1518) gave the page shadcn's text, 15px on a 26.25px line at 1280 and 18.9px on 33.075px at 390, so an example no longer differs by the text it inherits.

## Nova comparison

[#1540](https://github.com/janhesters/remixcn/issues/1540) compared the Controlled example with shadcn's live docs page, which draws it in Nova. shadcn's has two controls and RemixCN's has one. The second control adds nothing, so RemixCN keeps its one named slider, and the example's code stays as it was. Slider's repair in [#1501](slider.md#nova-comparison) already fixed what was worse here.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T10:27:41.616Z` |
| Reference | https://ui.shadcn.com/docs/components/base/progress, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, the one the [recorded comparison](style-differences.md#inputs) measured |
| RemixCN | Static builds of `c5c950b82`, before, which the recorded comparison measured too, and `36cbe1784`, after, which has #1501 |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1540/`](batches/1540/README.md) |

[`summary.md`](evidence/progress/1540/summary.md) lists every step and every look, and [`progress.json`](evidence/progress/1540/progress.json) every reading. Each picture shows the reference, before and after side by side at one scale: at rest, with keyboard focus, with the mouse on the thumb on the desktop, and after a press or tap at 90% of the track. In the last row, shadcn's stays at 50.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](evidence/progress/1540/pairs/desktop-light.webp) | [picture](evidence/progress/1540/pairs/desktop-dark.webp) | [picture](evidence/progress/1540/pairs/mobile-light.webp) | [picture](evidence/progress/1540/pairs/mobile-dark.webp) |

### Why shadcn's has two controls

[shadcn's example](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/progress-controlled.tsx) gives its Slider the plain number 50. [That Slider](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/slider.tsx) draws one thumb per entry of a list, and two when it gets no list. So it draws two thumbs at the same place, for one value.

### The recorded differences

| Measured difference | shadcn Nova | RemixCN | Disposition |
| --- | --- | --- | --- |
| `progress-b0b44`: the two unnamed controls | Two sliders without a name, on top of each other. All eight keys give the same values on either | One slider named "Set the progress". The same keys give the same values | Keep. One control does all that the two do, and has a name |
| `progress-097b7`: the focus order | 1, 2 | 1 | Keep. The second Tab stop sets the same value again |

### Every way to set the value

Each step starts at 50. The bar's `aria-valuenow`, its fill and the slider gave the same number after every step on RemixCN.

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Arrow Right or Up, Arrow Left or Down | 51, 49 | 51, 49 | 51, 49 |
| Page Up, Page Down, Home, End | 60, 40, 0, 100 | 60, 40, 0, 100 | 60, 40, 0, 100 |
| Mouse drag from the thumb, 93px right, 93px left | 75, 25 | 75, 25 | 75, 25 |
| Mouse drag from 11px beside its middle, 93px right | 75 | 78 | 75 |
| Mouse press at a quarter and at 90% of the track | 50, 50 | 24, 91 | 24, 91 |
| Tap at 90% of the track | 50 | 92 | 92 |
| Touch drag, a quarter of the way, level and at 30° | 75, 75 | 75, 75 | 75, 75 |
| Touch drag, a quarter of the way, at 60° | 75 | 50, and the page scrolls | 75 |
| Touch from the thumb, straight up | 50, and the page stays | 50, and the page scrolls | 50, and the page stays |

Without JavaScript, RemixCN's page still has the slider with its name. shadcn's shows none.

### Looks

| Part | shadcn Nova | RemixCN, before and after |
| --- | --- | --- |
| Bar's and slider's tracks at 1280 | 384×4px each, full corners, no border | The same |
| Tracks at 390 | 260×4px | 308×4px |
| Between the two tracks | 16px | The same |
| Tracks' color | `rgb(245, 245, 245)` light, `rgb(38, 38, 38)` dark | The same |
| Bar's fill and slider's range | `rgb(0, 0, 0)` light, `rgb(229, 229, 229)` dark | `rgb(23, 23, 23)` light, the same in dark |
| Thumb | 12px, white, with a 1px border, `rgb(161, 161, 161)` light, `rgb(115, 115, 115)` dark | The same |
| Thumb under the mouse | A 3px halo | The same |
| Thumb with keyboard focus | No change | A 2px outline |
| Fill's motion | 0.15s, also with reduced motion | 0.15s, and 0s with reduced motion |
| Forced colors | The fill is as white as its track | The track has a border and the fill the system's highlight |
| More contrast | As at rest | As at rest |

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| A press or tap on the track moves the slider (row 62) | It improves on one that does nothing | Kept here. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns the row |
| Keyboard focus shows (row 5) | It has to be visible | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The fill is `rgb(23, 23, 23)` in light (row 8) | It's the Neutral theme's. shadcn's docs use a black primary | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The tracks are 308px wide at 390 | The docs preview's padding | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| File list's padding and gap (row 29) | They're Item's | [#1509](https://github.com/janhesters/remixcn/issues/1509) |

The shared records still list both IDs as fixes. [The batch's README](batches/1540/README.md#changes-to-the-shared-records) holds the changes to them, which [#1547](https://github.com/janhesters/remixcn/issues/1547) makes once for all the batches. So the row stays Pending.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Reference | https://ui.shadcn.com/docs/components/base/progress, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (`base-nova`, Lucide) in a fresh context | The same page, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`, captured on 6 December 2026 |
| RemixCN | https://remixcn.com/docs/components/progress/, the deployed site of 2 December 2026 | Commit [`24ea431`](https://github.com/janhesters/remixcn/commit/24ea4311f6d1d1fc8dd9e00c465ddd25b8bae4ba), on main at [`a25fd26`](https://github.com/janhesters/remixcn/commit/a25fd2654bcff192d73e5816335605c0863c6114), built with `bun run build:site` and served by `bun run preview:site` at http://localhost:4461/. The later commits change only this folder and the generated `docs/conformance.md`. After the rebase onto that main, both sites were captured again: every scripted step reads as before, and the examples both sites have measure as before apart from the font stack, which names Inter first since #232. |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The capture is #240's [`capture.ts`](capture.ts) with this batch's entries at the end of [`specs.ts`](specs.ts). [`batches/246/README.md`](batches/246/README.md) gives the exact commands for both runs. [`batches/246/interactions.ts`](batches/246/interactions.ts) scripts the demo's timing and the controlled slider on both sites and screenshots each changed state. The evidence:

- After the fix: [`evidence/progress/summary.md`](evidence/progress/summary.md), [`capture.json`](evidence/progress/capture.json) and the pairs in [`evidence/progress/pairs/`](evidence/progress/pairs/).
- Before the fix: [`evidence/progress/baseline/summary.md`](evidence/progress/baseline/summary.md), its `capture.json` and pairs.
- Scripted steps, before and after: [`evidence/progress/interactions.json`](evidence/progress/interactions.json), with each changed state side by side in [`evidence/progress/interaction-pairs/`](evidence/progress/interaction-pairs/) and [`evidence/progress/baseline/interaction-pairs/`](evidence/progress/baseline/interaction-pairs/).

## Example inventory

Before, RemixCN led with Values and had no counterpart for the reference's demo or RTL example. Now it shows the reference's lead and three examples in its order, then its own four.

| Reference | RemixCN | 1280, light: before, after | 390, dark: before, after |
| --- | --- | --- | --- |
| Lead preview | `ProgressDemo` (new) | [before](evidence/progress/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/progress/pairs/lead-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/lead-mobile-dark-rest.webp), [after](evidence/progress/pairs/lead-mobile-dark-rest.webp) |
| Label | `ProgressWithLabel` | [before](evidence/progress/baseline/pairs/label-desktop-light-rest.webp), [after](evidence/progress/pairs/label-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/label-mobile-dark-rest.webp), [after](evidence/progress/pairs/label-mobile-dark-rest.webp) |
| Controlled | `ProgressControlled`, now a bar with a slider | [before](evidence/progress/baseline/pairs/controlled-desktop-light-rest.webp), [after](evidence/progress/pairs/controlled-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/controlled-mobile-dark-rest.webp), [after](evidence/progress/pairs/controlled-mobile-dark-rest.webp) |
| RTL | `ProgressRtl` (new) | [before](evidence/progress/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/progress/pairs/rtl-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/rtl-mobile-dark-rest.webp), [after](evidence/progress/pairs/rtl-mobile-dark-rest.webp) |
| None | `ProgressValues` (RemixCN only) | [before](evidence/progress/baseline/pairs/values-desktop-light-rest.webp), [after](evidence/progress/pairs/values-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/values-mobile-dark-rest.webp), [after](evidence/progress/pairs/values-mobile-dark-rest.webp) |
| None | `ProgressIndeterminate` (RemixCN only) | [before](evidence/progress/baseline/pairs/indeterminate-desktop-light-rest.webp), [after](evidence/progress/pairs/indeterminate-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/indeterminate-mobile-dark-rest.webp), [after](evidence/progress/pairs/indeterminate-mobile-dark-rest.webp) |
| None | `ProgressFormatted` (RemixCN only) | [before](evidence/progress/baseline/pairs/formatted-desktop-light-rest.webp), [after](evidence/progress/pairs/formatted-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/formatted-mobile-dark-rest.webp), [after](evidence/progress/pairs/formatted-mobile-dark-rest.webp) |
| None | `ProgressFileList` (RemixCN only) | [before](evidence/progress/baseline/pairs/file-list-desktop-light-rest.webp), [after](evidence/progress/pairs/file-list-desktop-light-rest.webp) | [before](evidence/progress/baseline/pairs/file-list-mobile-dark-rest.webp), [after](evidence/progress/pairs/file-list-mobile-dark-rest.webp) |

The summaries link the other two combinations of each.

## Changed states

The scripted steps screenshot each state they reach on both sites, shadcn on the left and RemixCN on the right, with what each reads above it. The page's clock stays paused until the demo's first screenshot, so it shows both bars at 13 before their 500ms timers move them. Then the replay runs the clock 600ms, past each timer, lets it run on and waits 1.5 seconds more before the last screenshot, so that frame shows the settled state: `aria-valuenow` 66 and a fill of 66% of the track on both sites, well after the reference's 0.15s and RemixCN's 0.1s transitions end. The pairs' captions and the `after1500ms` key of `interactions.json` name only the last wait. In light, at both widths:

| Example | State | Width | Pairs |
| --- | --- | --- | --- |
| Lead preview | At first | 1280 | [before](evidence/progress/baseline/interaction-pairs/lead-desktop-start.webp), [after](evidence/progress/interaction-pairs/lead-desktop-start.webp) |
| Lead preview | Settled at 66 | 1280 | [before](evidence/progress/baseline/interaction-pairs/lead-desktop-filled.webp), [after](evidence/progress/interaction-pairs/lead-desktop-filled.webp) |
| Controlled | After five Arrow Right presses and End | 1280 | [before](evidence/progress/baseline/interaction-pairs/controlled-desktop-end.webp), [after](evidence/progress/interaction-pairs/controlled-desktop-end.webp) |
| Controlled | Then a press at a quarter of the slider's track | 1280 | [before](evidence/progress/baseline/interaction-pairs/controlled-desktop-pressed.webp), [after](evidence/progress/interaction-pairs/controlled-desktop-pressed.webp) |
| Lead preview | At first | 390 | [before](evidence/progress/baseline/interaction-pairs/lead-mobile-start.webp), [after](evidence/progress/interaction-pairs/lead-mobile-start.webp) |
| Lead preview | Settled at 66 | 390 | [before](evidence/progress/baseline/interaction-pairs/lead-mobile-filled.webp), [after](evidence/progress/interaction-pairs/lead-mobile-filled.webp) |
| Controlled | After five Arrow Right presses and End | 390 | [before](evidence/progress/baseline/interaction-pairs/controlled-mobile-end.webp), [after](evidence/progress/interaction-pairs/controlled-mobile-end.webp) |
| Controlled | Then a press at a quarter of the slider's track | 390 | [before](evidence/progress/baseline/interaction-pairs/controlled-mobile-pressed.webp), [after](evidence/progress/interaction-pairs/controlled-mobile-pressed.webp) |

## What the fix changed

Each value is from the capture's computed styles or the scripted steps.

1. **The demo.** The reference's lead starts at 13 and moves to 66 after half a second, 60% of the preview wide. RemixCN had no such example. Now it does: both read `aria-valuenow` 13 at first and settle at 66, with the same 66% fill.
2. **The track.** Nova's track is 4px tall (`h-1`), as `style-nova.css` at the pinned shadcn commit writes it. RemixCN's was 6px. Now both are 4px, with a full radius.
3. **Width.** The reference's Label, Controlled and RTL examples are at most 384px wide (`max-w-sm`), centered. RemixCN's were 590px at 1280. Now Label, Controlled and RTL are 384px wide on both sites, with no width difference at 1280.
4. **Controlled.** The reference pairs a bar with a slider that sets it. RemixCN's showed a bar labeled "Monthly goal" with its percentage over a plain, labeled range input. Its keys already gave the reference's values, 55 and 100. Now it's the bar and RemixCN's Slider, 16px apart where they're drawn, as the reference's `gap-4` leaves them. Both start at 50; five Arrow Right presses give 55 and End 100 on both sites.
5. **RTL.** The reference has a right-to-left example with an Arabic label and value. Now RemixCN has one too, with the same text and Arabic digits (`%٥٦`).

## What remains

6. **Colors, type and motion (not this batch's).** The indicator is `rgb(0, 0, 0)` on the reference and `rgb(23, 23, 23)` on RemixCN in the light theme, the `--primary` token. The text is Geist at 15px against RemixCN's stack at 16px, which names Inter first since #232 and loads no font, so the system font draws it. The reference's indicator moves with `transition: all 0.15s`. RemixCN's moves its width in `--duration-fast`, 0.1s then and 0.15s since [#1487](https://github.com/janhesters/remixcn/issues/1487), so reduced motion can stop it. They stay after [#232](https://github.com/janhesters/remixcn/issues/232), which closed on 3 December, and the tokens are outside this batch's files. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks them, so the row stays Pending until it does.
7. **The preview (not this batch's).** The demo is 60% of the preview's width on both sites: 334.8px on the reference and 354px on RemixCN at 1280, because RemixCN's preview leaves more room. At 390 the reference leaves 260px and RemixCN 308px. The shared preview in `apps/docs/app/ui.tsx` sets that padding, outside this batch's files.
8. **Names (accessibility).** RemixCN names the bars without a visible label, such as "Monthly goal", and the controlled slider "Set the progress". The reference's have no name. Otherwise both render the same parts and `data-slot` names. Base UI adds an empty `span role="presentation"`.
9. **A press on the controlled slider.** On the reference, a press at a quarter of the controlled demo's track left the value where it was, at 100 after End, and at 50 on a fresh page. Its keys worked. RemixCN's slider moves to 24 there, as both sites' standalone sliders do for the same press. This is the reference's behavior in headless Chromium; RemixCN keeps its slider's. [#1540](#nova-comparison) measured it again. The "press" pairs in Changed states show both bars after it.

## Install, Usage and code panes

#181's install tabs and #233's colored code panes landed on main before this capture, so the rebased build was checked again, and again after the rebase onto `a25fd26`. The page's Installation offers Command and Manual. Command leads with shadcn's `npx shadcn@latest add @remixcn/progress`, as main shows it since the rebase, then `remixcn add progress` for npm, pnpm, yarn and bun, each colored. Usage and all 8 examples' View Code panes are colored on load. The Manual panel's 5 files show as plain text until a reader opens one, as the site shows long files since #233; opening `progress.tsx` colors it, with 380 tokens. This batch changes no install or Usage text. The catalog install test renders every changed example in clean Remix apps, and `test/site-code.test.e2e.ts`, `test/site-install.test.e2e.ts` and `test/site-previews.test.e2e.ts` pass on this commit in Chromium. The theme's colors and font that [#232](https://github.com/janhesters/remixcn/issues/232) left as they are stay under What remains.

## Checks that don't apply

- `ProgressValues`, `ProgressIndeterminate`, `ProgressFormatted` and `ProgressFileList` have no reference counterpart, so they're measured on RemixCN only.
- A progress bar has no trigger to open, so the capture's open and focus states don't apply.
