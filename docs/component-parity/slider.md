# Slider

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: native inputs (row 48), a 24px band to press, and thumbs that meet (row 61).

**Its own batch.** #246 matched the examples to the reference: the same seven examples in its order, 320px wide and centered, on Nova's 4px track with a 12px white thumb, and the lead at 75. Every scripted key and pointer step on the lead now gives the reference's values, and since C-3624 a dragged thumb pushes its neighbours as the reference's do: the Range replay from `[25, 50]` with the lower thumb to 80 reads `[80, 80]` on both sites. Since [#1501](#nova-comparison), a thumb takes the mouse and a finger as far off its middle as Nova's, and a slanted touch drags it. Two things remained after #246: the theme's colors and font, which stay after [#232](https://github.com/janhesters/remixcn/issues/232), and the docs preview's padding, which the shared page renderer owns. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks the colors and font. So the row stays Pending, and out of the identical count.

## Nova comparison

[#1501](https://github.com/janhesters/remixcn/issues/1501) compared Slider with shadcn's live docs page, which draws it in Nova, before and after its fix ([PR #1541](https://github.com/janhesters/remixcn/pull/1541)).

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T07:41:56.413Z` |
| Reference | https://ui.shadcn.com/docs/components/base/slider, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| RemixCN | Static builds of `2cc648d39`, before, and `a5adc5a30`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1501/`](batches/1501/README.md) |

[`summary.md`](evidence/slider/1501/summary.md) lists every step and every look, and [`slider.json`](evidence/slider/1501/slider.json) every reading. Each picture shows the reference, before and after side by side at one scale: the seven examples, then the lead with keyboard focus, with the mouse on its thumb, and with the mouse 11px off the thumb's middle.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](evidence/slider/1501/pairs/desktop-light.webp) | [picture](evidence/slider/1501/pairs/desktop-dark.webp) | [picture](evidence/slider/1501/pairs/mobile-light.webp) | [picture](evidence/slider/1501/pairs/mobile-dark.webp) |

### What changed

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 93 | How far off its middle a thumb is taken in place, left and right | 13px, 12px | 0px, 0px | 13px, 13px |
| 93 | The same, up and down | 13px, 12px | 12px, 10px | 13px, 12px |
| 93 | The same, up and right, and down and left | 12px, 12px | 0px, 0px | 13px, 12px |
| 93 | A press 5px right of the middle at 75, then 30px left | 75, then 65 | 77, then 67 | 75, then 65 |
| 93 | A vertical thumb at 50, pressed 10px off its middle, then 37px up | 50, then 75 | 43, then 68 | 50, then 75 |
| 93 | The thumb's halo with the mouse 11px off its middle | 3px | None | 3px |
| 154 | A touch from the thumb, 80px at 60° | Drags | The page scrolls | Drags |
| 154 | A touch from the thumb, straight down, or steep and then level | The page stays | The page scrolls | The page stays |
| 154 | A touch from the track, at 45° and steeper | Drags | The page scrolls | Drags |
| 15 | Cursor over a disabled slider | default | not-allowed | default |

The presses were 6, 10, 12, 13, 14 and 15px off the middle, so the 1px between the sites is one step of the measure. The track, the thumb's size, border and fill, the halo's color and the disabled opacity matched before and still do.

**The slider on other pages**, by touch, 11px off its middle and then 80px at 60°:

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| Field, from 200 | 200, then 360 | 250, then the page scrolls | 200, then 390 |
| Progress, from 50 | 50, then 66 | 54, then the page scrolls | 50, then 64 |
| Message Scroller, from 64 | The page scrolls | 75, then the page scrolls | 64, then 103 |

shadcn's Message Scroller page draws its slider in another style, with a 16px thumb and no area around it, so a finger 11px off its middle misses it. RemixCN's has Nova's area there too. The other two end apart because their tracks have different widths.

### The same before and after

- A press on the track moves the nearest thumb there: 75 to 88, then 78 after 30px left, on all three.
- Range from `[25, 50]` with the lower thumb to 80 reads `[80, 80]`, and the arrows, Page Up, Page Down, Home and End after it give the same values on all three.
- Slider's Controlled example goes from `0.3, 0.7` to `0.3, 0.9` on all three, and a disabled slider ignores a press.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| The root is 24px across, against 4px, and a press on that band moves the thumb, where shadcn's does nothing. A label above sits farther from the track | WCAG 2.2's minimum target size ([row 93](prior-decisions.md#decisions)'s band, kept) | [#1476](https://github.com/janhesters/remixcn/issues/1476) |
| From that band, a swipe at 45° and steeper scrolls the page | shadcn's slider doesn't react there at all, and its page scrolls too | Kept here |
| A press on Progress's Controlled moves the slider, 50 to 91. shadcn's stays at 50 | A press that works improves on one that does nothing (row 62) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Focus shows as a 2px outline. shadcn's thumb shows no change on keyboard focus | It has to be visible (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The filled range is `rgb(23, 23, 23)` in light, against `rgb(0, 0, 0)` | RemixCN's is the Neutral theme's. shadcn's docs use a black primary (row 8) | [#1476](https://github.com/janhesters/remixcn/issues/1476) |
| At 390, the track is 308px wide, against 260px | The docs preview's padding | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| The thumb is the native input's own, with no element around it | It works without JavaScript (row 48). It looks the same | [#1476](https://github.com/janhesters/remixcn/issues/1476) |

What's left of row 23, the Vega measures, isn't in Slider: its track, thumb and halo have Nova's sizes. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns that row and settles it.

### The recorded catalog comparison

[Its table](https://github.com/janhesters/remixcn/pull/1520) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) lists 13 differences for this issue. It measured an earlier build.

| Measured difference | Disposition |
| --- | --- |
| `slider-cf47c`, `slider-d250d`, `slider-8842e`, `slider-2af08`, `slider-1fb97`, `slider-6ddf5`, `slider-bff32`: the area that takes the thumb, 27px against 12px | Fixed here |
| `field-a5e08`, `field-9599b`, `field-27d28`: the same for Field's slider | Fixed here |
| `message-scroller-16f0e`: the same for Message Scroller's, 16px against 12px high | Fixed here. The area is now larger than shadcn's |
| `slider-53141`: the disabled cursor | Fixed here |
| `slider-65732`: shadcn has a thumb element, RemixCN doesn't | Kept. The native input draws the thumb, and its painted pixels match |

The table reads the area from the elements under the pointer. RemixCN's root takes the pointer for its thumbs, so a rerun may still read the thumb's own box. The presses above show what a user gets.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Reference | https://ui.shadcn.com/docs/components/base/slider, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (`base-nova`, Lucide) in a fresh context | The same page, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`, captured on 6 December 2026 |
| RemixCN | https://remixcn.com/docs/components/slider/, the deployed site of 2 December 2026 | Commit [`24ea431`](https://github.com/janhesters/remixcn/commit/24ea4311f6d1d1fc8dd9e00c465ddd25b8bae4ba), on main at [`a25fd26`](https://github.com/janhesters/remixcn/commit/a25fd2654bcff192d73e5816335605c0863c6114), built with `bun run build:site` and served by `bun run preview:site` at http://localhost:4461/. The later commits change only this folder and the generated `docs/conformance.md`. After the rebase onto that main, both sites were captured again: every scripted step reads as before, and the examples both sites have measure as before apart from the font stack, which names Inter first since #232. |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The capture is #240's [`capture.ts`](capture.ts) with this batch's entries at the end of [`specs.ts`](specs.ts). [`batches/246/README.md`](batches/246/README.md) gives the exact commands for both runs. [`batches/246/interactions.ts`](batches/246/interactions.ts) scripts the steps the capture can't, such as keys and drags, on both sites and screenshots each changed state. The evidence:

- After the fix: [`evidence/slider/summary.md`](evidence/slider/summary.md), [`capture.json`](evidence/slider/capture.json) and the pairs in [`evidence/slider/pairs/`](evidence/slider/pairs/).
- Before the fix: [`evidence/slider/baseline/summary.md`](evidence/slider/baseline/summary.md), its `capture.json` and pairs.
- Scripted steps, before and after: [`evidence/slider/interactions.json`](evidence/slider/interactions.json), with each changed state side by side in [`evidence/slider/interaction-pairs/`](evidence/slider/interaction-pairs/) and [`evidence/slider/baseline/interaction-pairs/`](evidence/slider/baseline/interaction-pairs/).

## Example inventory

The reference has a lead preview and seven examples. RemixCN shows the same ones in the same order, and adds Price form at the end.

| Reference | RemixCN | 1280, light: before, after | 390, dark: before, after |
| --- | --- | --- | --- |
| Lead preview | `SliderBasic` | [before](evidence/slider/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/slider/pairs/lead-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/lead-mobile-dark-rest.webp), [after](evidence/slider/pairs/lead-mobile-dark-rest.webp) |
| Range | `SliderRange` | [before](evidence/slider/baseline/pairs/range-desktop-light-rest.webp), [after](evidence/slider/pairs/range-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/range-mobile-dark-rest.webp), [after](evidence/slider/pairs/range-mobile-dark-rest.webp) |
| Multiple Thumbs | `SliderMultiple` | [before](evidence/slider/baseline/pairs/multiple-desktop-light-rest.webp), [after](evidence/slider/pairs/multiple-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/multiple-mobile-dark-rest.webp), [after](evidence/slider/pairs/multiple-mobile-dark-rest.webp) |
| Vertical | `SliderVertical` | [before](evidence/slider/baseline/pairs/vertical-desktop-light-rest.webp), [after](evidence/slider/pairs/vertical-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/vertical-mobile-dark-rest.webp), [after](evidence/slider/pairs/vertical-mobile-dark-rest.webp) |
| Controlled | `SliderControlled` | [before](evidence/slider/baseline/pairs/controlled-desktop-light-rest.webp), [after](evidence/slider/pairs/controlled-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/controlled-mobile-dark-rest.webp), [after](evidence/slider/pairs/controlled-mobile-dark-rest.webp) |
| Disabled | `SliderDisabled` | [before](evidence/slider/baseline/pairs/disabled-desktop-light-rest.webp), [after](evidence/slider/pairs/disabled-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/disabled-mobile-dark-rest.webp), [after](evidence/slider/pairs/disabled-mobile-dark-rest.webp) |
| RTL | `SliderRtl` | [before](evidence/slider/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/slider/pairs/rtl-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/rtl-mobile-dark-rest.webp), [after](evidence/slider/pairs/rtl-mobile-dark-rest.webp) |
| None | `SliderPriceForm` (RemixCN only) | [before](evidence/slider/baseline/pairs/price-form-desktop-light-rest.webp), [after](evidence/slider/pairs/price-form-desktop-light-rest.webp) | [before](evidence/slider/baseline/pairs/price-form-mobile-dark-rest.webp), [after](evidence/slider/pairs/price-form-mobile-dark-rest.webp) |

The summaries link the other two combinations of each.

## Changed states

The scripted steps screenshot each state they reach on both sites, shadcn on the left and RemixCN on the right, with what each reads above it. In light, at both widths:

| Example | State | Width | Pairs |
| --- | --- | --- | --- |
| Lead preview | After a press at a quarter of the track | 1280 | [before](evidence/slider/baseline/interaction-pairs/lead-desktop-pressed.webp), [after](evidence/slider/interaction-pairs/lead-desktop-pressed.webp) |
| Lead preview | After a drag to 80% | 1280 | [before](evidence/slider/baseline/interaction-pairs/lead-desktop-dragged.webp), [after](evidence/slider/interaction-pairs/lead-desktop-dragged.webp) |
| Lead preview | Keyboard focus after the keys and End | 1280 | [before](evidence/slider/baseline/interaction-pairs/lead-desktop-focused.webp), [after](evidence/slider/interaction-pairs/lead-desktop-focused.webp) |
| Range | After a press at a quarter of the track | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-desktop-pressed.webp), [after](evidence/slider/interaction-pairs/range-desktop-pressed.webp) |
| Range | After a drag to 80% | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-desktop-dragged.webp), [after](evidence/slider/interaction-pairs/range-desktop-dragged.webp) |
| Range | Keyboard focus after the keys and End | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-desktop-focused.webp), [after](evidence/slider/interaction-pairs/range-desktop-focused.webp) |
| Lead preview | After a press at a quarter of the track | 390 | [before](evidence/slider/baseline/interaction-pairs/lead-mobile-pressed.webp), [after](evidence/slider/interaction-pairs/lead-mobile-pressed.webp) |
| Lead preview | After a drag to 80% | 390 | [before](evidence/slider/baseline/interaction-pairs/lead-mobile-dragged.webp), [after](evidence/slider/interaction-pairs/lead-mobile-dragged.webp) |
| Lead preview | Keyboard focus after the keys and End | 390 | [before](evidence/slider/baseline/interaction-pairs/lead-mobile-focused.webp), [after](evidence/slider/interaction-pairs/lead-mobile-focused.webp) |
| Range | After a press at a quarter of the track | 390 | [before](evidence/slider/baseline/interaction-pairs/range-mobile-pressed.webp), [after](evidence/slider/interaction-pairs/range-mobile-pressed.webp) |
| Range | After a drag to 80% | 390 | [before](evidence/slider/baseline/interaction-pairs/range-mobile-dragged.webp), [after](evidence/slider/interaction-pairs/range-mobile-dragged.webp) |
| Range | Keyboard focus after the keys and End | 390 | [before](evidence/slider/baseline/interaction-pairs/range-mobile-focused.webp), [after](evidence/slider/interaction-pairs/range-mobile-focused.webp) |
| Range | Lower thumb dragged from 25 to 80 | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-desktop-pushed.webp), [after](evidence/slider/interaction-pairs/range-collisions-desktop-pushed.webp) |
| Range | Both thumbs moved by keys after the push | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-desktop-keys-after-push.webp), [after](evidence/slider/interaction-pairs/range-collisions-desktop-keys-after-push.webp) |
| Range | Lower thumb dragged to 80, then back to 30 | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-desktop-reversed.webp), [after](evidence/slider/interaction-pairs/range-collisions-desktop-reversed.webp) |
| Range | Upper thumb dragged from 50 to 10 | 1280 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-desktop-pushed-down.webp), [after](evidence/slider/interaction-pairs/range-collisions-desktop-pushed-down.webp) |
| Multiple Thumbs | First thumb dragged from 10 to 90 | 1280 | [before](evidence/slider/baseline/interaction-pairs/multiple-desktop-pushed.webp), [after](evidence/slider/interaction-pairs/multiple-desktop-pushed.webp) |
| Multiple Thumbs | Last thumb dragged from 70 to 0 | 1280 | [before](evidence/slider/baseline/interaction-pairs/multiple-desktop-pushed-down.webp), [after](evidence/slider/interaction-pairs/multiple-desktop-pushed-down.webp) |
| Range | Lower thumb dragged from 25 to 80 | 390 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-mobile-pushed.webp), [after](evidence/slider/interaction-pairs/range-collisions-mobile-pushed.webp) |
| Range | Both thumbs moved by keys after the push | 390 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-mobile-keys-after-push.webp), [after](evidence/slider/interaction-pairs/range-collisions-mobile-keys-after-push.webp) |
| Range | Lower thumb dragged to 80, then back to 30 | 390 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-mobile-reversed.webp), [after](evidence/slider/interaction-pairs/range-collisions-mobile-reversed.webp) |
| Range | Upper thumb dragged from 50 to 10 | 390 | [before](evidence/slider/baseline/interaction-pairs/range-collisions-mobile-pushed-down.webp), [after](evidence/slider/interaction-pairs/range-collisions-mobile-pushed-down.webp) |
| Multiple Thumbs | First thumb dragged from 10 to 90 | 390 | [before](evidence/slider/baseline/interaction-pairs/multiple-mobile-pushed.webp), [after](evidence/slider/interaction-pairs/multiple-mobile-pushed.webp) |
| Multiple Thumbs | Last thumb dragged from 70 to 0 | 390 | [before](evidence/slider/baseline/interaction-pairs/multiple-mobile-pushed-down.webp), [after](evidence/slider/interaction-pairs/multiple-mobile-pushed-down.webp) |

## What the fix changed

Each value is from the capture's computed styles or the scripted steps.

1. **Width and place.** Before, every example spanned the preview, 590px at 1280. The reference's are at most 320px wide (`max-w-xs`), centered. After, both are 320px at 1280. Multiple Thumbs' filled range is 184.797px on the reference and 184.812px on RemixCN.
2. **Track and thumb.** Before, the track was 6px and the thumb 16px with a shadow. Nova's are a 4px track and a 12px white thumb with a 1px border in `--ring` and no shadow, as `style-nova.css` at the pinned shadcn commit writes them. After, RemixCN draws the same. Its hover and drag halo is Nova's 3px ring in `--ring` at 50%, drawn on the thumb's pseudo-element, which the scripted step can't read.
3. **The lead's value.** The reference starts at 75, RemixCN started at 50. Now both start at 75.
4. **Keys and pointer.** On the lead at 1280, both sites give the same values for every step: start 75, a press at a quarter 24, a drag to 80% 81, then the arrows, Page Up and Page Down, Shift with an arrow, Home and End. The filled range has the same left edge and width after each one, such as 480px and 255px after the drag.
5. **Thumb collisions (C-3624).** Before, a dragged thumb stopped at its neighbour. Base UI's default `thumbCollisionBehavior` is `push`, and RemixCN's Slider now pushes by default too, on the pointer only. The replay reads the same values on both sites, at 1280 and 390:

   | Step | Reference | Before | After |
   | --- | --- | --- | --- |
   | Range from `[25, 50]`, the lower thumb to 80 | `[80, 80]` | `[50, 50]` | `[80, 80]` |
   | The same, then back to 30 in one drag | `[30, 80]` | `[30, 50]` | `[30, 80]` |
   | Range from `[25, 50]`, the upper thumb to 10 | `[10, 10]` | `[25, 25]` | `[10, 10]` |
   | Multiple Thumbs from `[10, 20, 70]`, the first to 90 | `[90, 90, 90]` | `[10, 20, 70]` | `[90, 90, 90]` |
   | Multiple Thumbs from `[10, 20, 70]`, the last to 0 | `[0, 0, 0]` | `[10, 20, 30]` | `[0, 0, 0]` |

   After the push to `[80, 80]`, both labelled thumbs take the keys as the reference's do, each stopping at its neighbour: the lower thumb's ArrowRight and End stay at 80, then ArrowLeft, Page Down, Page Up and Home give 75, 65, 75 and 0; the upper thumb's Home, ArrowLeft, ArrowRight, Page Down and End give 0, 0, 5, 0 and 100. Multiple Thumbs dropped its one-step spacing, so it starts and pushes like the reference's. The reference's examples have no minimum spacing, so a range with it is checked on RemixCN only: the component tests push `[20, 60]` with a five-step gap to `[90, 95]` and three thumbs to `[90, 95, 100]` and `[0, 5, 10]`, and the Price form's 50 apart, in the e2e test, gives `$900 – $950`, submits both values in order under one name, resets to `$200 – $800`, and in Chromium restores both on a canceled touch without a commit.

## What remains

6. **Colors, type and the preview (not this batch's).** The filled range is `rgb(0, 0, 0)` on the reference and `rgb(23, 23, 23)` on RemixCN in the light theme, the `--primary` token. The text is Geist at 15px against RemixCN's stack at 16px, which names Inter first since #232 and loads no font, so the system font draws it. Both stay after [#232](https://github.com/janhesters/remixcn/issues/232), which closed on 3 December, and the tokens are outside this batch's files. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks them, so the row stays Pending until it does. At 390, the reference's preview leaves 260px for the slider and RemixCN's 308px, so a press or drag at the same share of the track lands one step apart: 82 against 81 after the lead's drag, and `[85, 85]` against `[80, 80]` after Range's. The collision replay drags each thumb until it reads its target, so its values match at 390 too. The shared preview in `apps/docs/app/ui.tsx` sets that padding, outside this batch's files.
7. **The thumb is a native range input (Remix).** RemixCN draws the thumb on each `input type="range"` through `::-webkit-slider-thumb` and `::-moz-range-thumb`, so it works and submits without JavaScript. The capture's computed styles read the input, which spans the track: 320×12px. The reference's thumb is a `div` with a hidden input inside. The browser tests measure RemixCN's drawn thumb at 12px.
8. **A 24px press band (accessibility).** RemixCN's control is 24px tall around the 4px track, WCAG 2.2's minimum target size, so the root measures 24px against the reference's 4px. The track and thumb sit in its middle, so the pairs look the same.
9. **Focus (accessibility).** The reference shows the 3px halo at 50% on keyboard focus, which doesn't reach 3:1 against the background. RemixCN draws the theme's 2px outline in `--ring` on the thumb, as every focusable part does. The scripted step reads the input, so it shows no outline there; the e2e tests check the ring.
10. **Names and structure (accessibility).** Each RemixCN example names its slider, such as "Volume". The reference's have no name and sit in a `group`. The parts carry the same `data-slot` and `data-orientation` attributes. RemixCN's disabled slider showed the `not-allowed` cursor until [#1501](#nova-comparison) removed it.

## Install, Usage and code panes

#181's install tabs and #233's colored code panes landed on main before this capture, so the rebased build was checked again, and again after the rebase onto `a25fd26`. The page's Installation offers Command and Manual. Command leads with shadcn's `npx shadcn@latest add @remixcn/slider`, as main shows it since the rebase, then `remixcn add slider` for npm, pnpm, yarn and bun, each colored. Usage and all 8 examples' View Code panes are colored on load. The Manual panel's 5 files show as plain text until a reader opens one, as the site shows long files since #233; opening `slider.tsx` colors it, with 1193 tokens. This batch changes no install or Usage text. The catalog install test renders every changed example in clean Remix apps, and `test/site-code.test.e2e.ts`, `test/site-install.test.e2e.ts` and `test/site-previews.test.e2e.ts` pass on this commit in Chromium. The theme's colors and font that [#232](https://github.com/janhesters/remixcn/issues/232) left as they are stay under What remains.

## Checks that don't apply

- Price form has no reference counterpart, so it's measured on RemixCN only.
- The capture has no trigger to open for a slider, so its open and focus states don't apply. The scripted steps cover the keys, pointer and focus instead.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch; [#1501's](#nova-comparison) does.
