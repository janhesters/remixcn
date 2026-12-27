# Textarea

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: nothing of its own beside Button's padding (row 14).

**Its own batch.** Before #253, the public RemixCN page lacked the reference's Button and RTL examples, and its Field and Invalid examples said other things. #253 ports all six of the reference's examples, in its order, and they now show the same content and layout. On the build with #260's shared styles, the corner radius and the Button example's button match the reference too. What still differed then was the shared look: shadow, Field spacing, the backgrounds and the colors. Those belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies. This batch's own differences are fixed or have their reason below. The row stayed Pending then until that sweep.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

## Nova comparison

[#1493](https://github.com/janhesters/remixcn/issues/1493) compared Textarea with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1565](https://github.com/janhesters/remixcn/pull/1565)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T12:35:46.897Z` |
| Reference | https://ui.shadcn.com/preview/base/textarea-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its classes are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L1337-L1339)'s |
| RemixCN | Static builds of `50ad1aae5`, before, and `1d12526ab`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1493/`](batches/1493/README.md) |

[`summary.md`](evidence/textarea/1493/summary.md) lists every value that changed or still differs, and [`textarea.json`](evidence/textarea/1493/textarea.json) every reading. Each picture shows the reference, before and after side by side at one scale. The docs examples stand beside shadcn's docs page, which loads Geist.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest, every state | [picture](evidence/textarea/1493/pairs/rest-desktop-light.webp) | [picture](evidence/textarea/1493/pairs/rest-desktop-dark.webp) | [picture](evidence/textarea/1493/pairs/rest-mobile-light.webp) | [picture](evidence/textarea/1493/pairs/rest-mobile-dark.webp) |
| With keyboard focus | [picture](evidence/textarea/1493/pairs/focus-desktop-light.webp) | [picture](evidence/textarea/1493/pairs/focus-desktop-dark.webp) | [picture](evidence/textarea/1493/pairs/focus-mobile-light.webp) | [picture](evidence/textarea/1493/pairs/focus-mobile-dark.webp) |
| The docs page's six examples | [picture](evidence/textarea/1493/pairs/docs-examples-desktop-light.webp) | [picture](evidence/textarea/1493/pairs/docs-examples-desktop-dark.webp) | [picture](evidence/textarea/1493/pairs/docs-examples-mobile-light.webp) | [picture](evidence/textarea/1493/pairs/docs-examples-mobile-dark.webp) |

### What changed

Row numbers are those of the [earlier decisions](prior-decisions.md#decisions), and the ID is the [recorded comparison](style-differences.md)'s.

| Row or ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 25, `textarea-851dd` | Shadow at rest | None | Black at 5%, 0 1px 2px | None |
| 23 | What fades over 150ms | Text, fill and border | Text, border and shadow | Text, fill and border |

At rest, all 10 copies paint every pixel as Nova's do, in the same font: a placeholder, a text, five lines, six rows, read-only, disabled with and without text, invalid, invalid and disabled, and right to left. Before, the shadow showed in light on every one but the invalid two.

### What already matched

| Row | Part | Nova and both builds |
| --- | --- | --- |
| 23 | Size | At least 64px tall, 118px (138px on the phone) with five lines |
| 23 | Padding, corners and border | 8px 10px, 10px and 1px |
| 23 | Text | 16px on 24px on the phone, 14px on 20px from 768px |
| 15 | Cursor of a disabled one | Not-allowed. [#1487](states.md) settled it |
| 16 | A disabled one | `--input` at 50% in light and 80% in dark, all of it dimmed to 50%. [#1487](states.md) settled it |
| 11 | An invalid one | A destructive border, half as strong in dark, and a 3px ring. [#1487](states.md) settled it |

### Pointer, keyboard, touch and forms

These are the same on all three builds.

- A click, or a tap on the phone, reaches the textarea in the middle and one pixel inside each edge, 5 of 5, also when it's invalid or read-only. A disabled one takes none.
- The corner handle resizes it up and down only: 40px down and 60px to the side gives 104px at the same width, and far up stops at 64px.
- Enter starts a new line, the box grows with the lines, and Tab moves on. A read-only one takes no typing.
- In a form, a required empty one stops the submit, a disabled one sends nothing, and a reset brings back the first text.
- With 32px text, it grows to 162px.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows, and shadcn's focused textarea has no ring there (row 5) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| With more contrast, the border is stronger | Only readers who ask for it get it. The default border is shadcn's (row 1) | Settled in [#1481](colors.md) |
| Field's gap is 12px against 8px | Field sets it (row 27) | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| At 390, an example is 308px wide against 260px (`textarea-d974c`) | The docs preview's own padding | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| Colors and font of shadcn's docs page | Its own theme and Geist (rows 8 and 9) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

`textarea-f3f6d`, the pointer over the Button example's button, is Button's, and [#1490](https://github.com/janhesters/remixcn/issues/1490) settled it.

### Other pages with a textarea

The plain textareas on the Button Group, Field, Input Group, Label and Textarea pages, the five that row 25 names, have no shadow anymore. An Input Group draws its own box around its control, and [#1492](https://github.com/janhesters/remixcn/issues/1492) owns that box's shadow.

## Capture inputs

| Input | Value |
| --- | --- |
| Baseline | 2026-12-03 00:37 Europe/Zurich (`2026-12-02T23:37:37Z`): the live sites. RemixCN at https://remixcn.com/docs/components/textarea/, last modified Wed, 02 Dec 2026 21:04:25 GMT |
| Fix | 2026-12-03 22:10 Europe/Zurich (`2026-12-03T21:10:23Z`): the Pages build of commit `22b0af3c`, this branch on main after #260's shared styles and #307's Badge and Kbd sizes landed, from `bun run build:site`, served as GitHub Pages serves it |
| Scripted steps | Round 5, after #260 and #307 landed: 2026-12-03 from 22:05 Europe/Zurich. The baseline ran on the live sites, and the fix on the Pages build of commit `22b0af3c`. See [`interactions.json`](evidence/textarea/interactions.json) for each run's time |
| Reference | https://ui.shadcn.com/docs/components/base/textarea, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` for the baseline and `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` for the fix: the uncustomized Base UI view, in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each theme was read back from the preview |
| Motion | `prefers-reduced-motion: no-preference` |
| Commits | Commit IDs before `22b0af3c` name this branch's commits before it was rebased onto main: early on 3 December 2026, after #260 merged that evening, and after #307 merged later that evening. None changed #253's examples or fixtures. The second kept the wait main added to the pressed-slot test, pointed at the fixture's code, and the third kept #307's source credit and comparison entries beside #253's. `22b0af3c` itself is this branch before its history was cleaned into three commits and rebased onto main after [#320](https://github.com/janhesters/remixcn/pull/320), the Dialog, Drawer, Sheet and Sidebar batch, [#418](https://github.com/janhesters/remixcn/pull/418) and [#308](https://github.com/janhesters/remixcn/pull/308), the Checkbox, Radio Group, Switch, Label and Field batch, merged late on 3 December 2026 and early on 4 December. That rebase changed none of #253's examples, nor the components and preview styles they use; #308 dropped the shadow of Checkbox, Radio Group and Switch, which these examples don't use. It kept #320's and #308's source credit and #308's example list for Field beside #253's, and recaptured `docs/images/field/`, whose fixture shows both batches' examples. The branch was rebased onto main once more after [#306](https://github.com/janhesters/remixcn/pull/306), the Card, Empty, Separator, Skeleton and Spinner batch, merged on 4 December 2026; it changed Card and Empty, which this page's examples don't use, so this page's comparison on `22b0af3c` stands. |
| Reproduce | [`batches/253/README.md`](batches/253/README.md); [`batches/253/specs.ts`](batches/253/specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/textarea/`](evidence/textarea/):

- [`summary.md`](evidence/textarea/summary.md) and [`capture.json`](evidence/textarea/capture.json) hold the fix's screenshot pairs, computed styles, HTML, ARIA, `data-slot` and focus order.
- [`baseline/`](evidence/textarea/baseline/) holds the same for the public site before the fix.
- [`interactions.json`](evidence/textarea/interactions.json) holds the scripted steps on both sites, in both runs. They are hover, Tab, the focus ring, typing, and four more lines with the size change. Their screenshots are in `interaction-pairs/` and `baseline/interaction-pairs/`.

## Example inventory

The reference has a lead preview and five examples: Field, Disabled, Invalid, Button and RTL.

| Reference | Before: public site | After | At 1280 in light: before, after | Scripted at 1280 in light, after | At 390 in dark, after |
| --- | --- | --- | --- | --- | --- |
| Lead preview | TextareaBasic | TextareaBasic | [before](evidence/textarea/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/textarea/pairs/lead-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/lead-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/lead-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/lead-mobile-dark-rest.webp) |
| Field | TextareaWithDescription | TextareaField | [before](evidence/textarea/baseline/pairs/field-desktop-light-rest.webp), [after](evidence/textarea/pairs/field-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/field-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/field-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/field-mobile-dark-rest.webp) |
| Disabled | TextareaDisabled | TextareaDisabled | [before](evidence/textarea/baseline/pairs/disabled-desktop-light-rest.webp), [after](evidence/textarea/pairs/disabled-desktop-light-rest.webp) |  | [rest](evidence/textarea/pairs/disabled-mobile-dark-rest.webp) |
| Invalid | TextareaInvalid | TextareaInvalid | [before](evidence/textarea/baseline/pairs/invalid-desktop-light-rest.webp), [after](evidence/textarea/pairs/invalid-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/invalid-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/invalid-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/invalid-mobile-dark-rest.webp) |
| Button | **Missing** | TextareaButton | [before](evidence/textarea/baseline/pairs/button-desktop-light-rest.webp), [after](evidence/textarea/pairs/button-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/button-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/button-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/button-mobile-dark-rest.webp) |
| RTL | **Missing** | TextareaRtl | [before](evidence/textarea/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/textarea/pairs/rtl-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/rtl-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/rtl-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/rtl-mobile-dark-rest.webp) |
| None | TextareaWithLabel | TextareaWithLabel (RemixCN only) | [before](evidence/textarea/baseline/pairs/with-label-desktop-light-rest.webp), [after](evidence/textarea/pairs/with-label-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/with-label-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/with-label-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/with-label-mobile-dark-rest.webp) |
| None | Not shown | TextareaWithDescription (RemixCN only) | [after](evidence/textarea/pairs/with-description-desktop-light-rest.webp) | [focus](evidence/textarea/interaction-pairs/with-description-desktop-light-focus.webp), [typed](evidence/textarea/interaction-pairs/with-description-desktop-light-typed.webp) | [rest](evidence/textarea/pairs/with-description-mobile-dark-rest.webp) |

Each pair is shadcn on the left and RemixCN on the right. `rest` is each page as it loads; the scripted pairs show the control after Tab (`focus`), after typing (`typed`) and, where one opens, with its popup open (`popup-open`). [The fix summary](evidence/textarea/summary.md) and [the baseline summary](evidence/textarea/baseline/summary.md) link every pair in all four combinations.

## Scripted steps

The same steps ran on both sites for each of the six shared examples in all four combinations, 24 runs on each site ([`interactions.json`](evidence/textarea/interactions.json)):

- Hover changed nothing on either site.
- Tab from just before each example reached its textarea on both.
- Typing "Hello 123" and four more lines gave the same value on both sites. Each textarea grew by the same height, such as 64px to 118px in the lead. Neither the preview nor the page moved. Disabled takes no typing on either site.
- None of the reference's examples has a form or a submit button, and typing submitted nothing on either site.
- The script counts only the animations on the example. Typing ran none on either site.
- The focus ring differs, as [below](#kept-on-purpose-remix-or-accessibility) says.

## Fixed

1. **Examples and their order.** The lead shows the bare textarea, then Field, Disabled, Invalid, Button and RTL follow, as on the reference. Button and RTL were missing before. Field had RemixCN's own text, and Invalid had another label and no description. RemixCN's With label and With description follow the reference's examples. Every earlier example keeps its link.
2. **Width.** The examples now take the reference's 20rem, 320px at 1280. Before, they shrank to their content, 180px to 278px wide.

## Kept on purpose: Remix or accessibility

1. **Names.** The reference's lead and Button textareas have no label: only their placeholder names them. RemixCN names them with `aria-label="Message"` and keeps the placeholder. Descriptions are tied to their control with `aria-describedby`.
2. **Focus ring.** The reference draws a 3px ring with a box shadow. RemixCN draws a 2px outline, which stays visible in forced colors (contributor guide, Conventions).
3. **Border tone.** The light border is `rgb(134, 134, 134)` against the reference's `rgb(229, 229, 229)`. That keeps control borders at 3:1 or more ([`theme.test.ts`](../../registry/lib/theme.test.ts), WCAG 2.2 AA).
4. **Fonts.** RemixCN names Inter first, shadcn's default theme font, and loads no font (R-1228), so the capture machine, without Inter, drew the system font. The reference's docs site sets Geist and Noto Sans Arabic for itself.
5. **RTL.** The reference sets `dir="rtl"` on each part; RemixCN sets it once on the field, and the parts inherit it.

## Still open: the shared look

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's 10px corner radius and the Button example's 32px button. This list describes the first batch's build, and [the Nova comparison](#nova-comparison) says what's left of it. These differences remain in every example and both themes on that build. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks:

- a `shadow-xs` the reference doesn't have;
- Field's gap 12px against 8px, so each field is 4px to 8px taller;
- the dark background of the control: 30% neutral against 4% white, and the disabled control's: none against 50% muted;
- the invalid control: no 3px destructive ring at rest;
- the button's 4px block padding at the same 32px height, which #260 keeps so a long label wraps;
- text `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps, and type size and line height in the docs' text around it.

At 390 the reference's preview leaves 260px for the example and RemixCN's 308px, because the preview's own padding differs. The docs renderer owns that, not this batch.
