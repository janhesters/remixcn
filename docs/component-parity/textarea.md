# Textarea

**Result: Pending.** Before #253, the public RemixCN page lacked the reference's Button and RTL examples, and its Field and Invalid examples said other things. #253 ports all six of the reference's examples, in its order, and they now show the same content and layout. On the build with #260's shared styles, the corner radius and the Button example's button match the reference too. What still differs is the shared look: shadow, Field spacing, the backgrounds and the colors. Those belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies. This batch's own differences are fixed or have their reason below. The row stays Pending until that sweep.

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

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's 10px corner radius and the Button example's 32px button. These differences remain in every example and both themes on that build. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks:

- a `shadow-xs` the reference doesn't have;
- Field's gap 12px against 8px, so each field is 4px to 8px taller;
- the dark background of the control: 30% neutral against 4% white, and the disabled control's: none against 50% muted;
- the invalid control: no 3px destructive ring at rest;
- the button's 4px block padding at the same 32px height, which #260 keeps so a long label wraps;
- text `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps, and type size and line height in the docs' text around it.

At 390 the reference's preview leaves 260px for the example and RemixCN's 308px, because the preview's own padding differs. The docs renderer owns that, not this batch.
