# Input

**Result: Pending.** Before #253, the public RemixCN page lacked 8 of the reference's 14 examples, and most of the rest said other things. #253 ports all 14 and the reference's lead preview, in its order, and they now show the same content and layout. On the build with #260's shared styles, the corner radius and the buttons' height match the reference too, and on the build with [#307](https://github.com/janhesters/remixcn/pull/307)'s Badge sizes, so does the badge's height. What still differs is the shared look: control height, shadow, Field spacing and the colors. Those belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies. This batch's own differences are fixed or have their reason below. The row stays Pending until that sweep.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the input shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker border, fill and muted text.

## Capture inputs

| Input | Value |
| --- | --- |
| Baseline | 2026-12-03 00:38 Europe/Zurich (`2026-12-02T23:38:17Z`): the live sites. RemixCN at https://remixcn.com/docs/components/input/, last modified Wed, 02 Dec 2026 21:04:25 GMT |
| Fix | 2026-12-03 22:05 Europe/Zurich (`2026-12-03T21:05:21Z`): the Pages build of commit `22b0af3c`, this branch on main after #260's shared styles and #307's Badge and Kbd sizes landed, from `bun run build:site`, served as GitHub Pages serves it |
| Scripted steps | Round 5, after #260 and #307 landed: 2026-12-03 from 22:05 Europe/Zurich. The baseline ran on the live sites, and the fix on the Pages build of commit `22b0af3c`. See [`interactions.json`](evidence/input/interactions.json) for each run's time |
| Reference | https://ui.shadcn.com/docs/components/base/input, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` for the baseline and `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` for the fix: the uncustomized Base UI view, in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each theme was read back from the preview |
| Motion | `prefers-reduced-motion: no-preference` |
| Commits | Commit IDs before `22b0af3c` name this branch's commits before it was rebased onto main: early on 3 December 2026, after #260 merged that evening, and after #307 merged later that evening. None changed #253's examples or fixtures. The second kept the wait main added to the pressed-slot test, pointed at the fixture's code, and the third kept #307's source credit and comparison entries beside #253's. `22b0af3c` itself is this branch before its history was cleaned into three commits and rebased onto main after [#320](https://github.com/janhesters/remixcn/pull/320), the Dialog, Drawer, Sheet and Sidebar batch, [#418](https://github.com/janhesters/remixcn/pull/418) and [#308](https://github.com/janhesters/remixcn/pull/308), the Checkbox, Radio Group, Switch, Label and Field batch, merged late on 3 December 2026 and early on 4 December. That rebase changed none of #253's examples, nor the components and preview styles they use; #308 dropped the shadow of Checkbox, Radio Group and Switch, which these examples don't use. It kept #320's and #308's source credit and #308's example list for Field beside #253's, and recaptured `docs/images/field/`, whose fixture shows both batches' examples. The branch was rebased onto main once more after [#306](https://github.com/janhesters/remixcn/pull/306), the Card, Empty, Separator, Skeleton and Spinner batch, merged on 4 December 2026; it changed Card and Empty, which this page's examples don't use, so this page's comparison on `22b0af3c` stands. |
| Reproduce | [`batches/253/README.md`](batches/253/README.md); [`batches/253/specs.ts`](batches/253/specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/input/`](evidence/input/):

- [`summary.md`](evidence/input/summary.md) and [`capture.json`](evidence/input/capture.json) hold the fix's screenshot pairs, computed styles of the input, label, description, button, badge and group, and the HTML, ARIA, `data-slot` and focus order.
- [`baseline/`](evidence/input/baseline/) holds the same for the public site before the fix.
- [`interactions.json`](evidence/input/interactions.json) holds the scripted steps on both sites, in both runs: hover, Tab, the focus ring, typing, the Form's country select opened, closed with Escape and where focus went, and the submits and resets of Field Group and Form. Their screenshots are in `interaction-pairs/` and `baseline/interaction-pairs/`.

## Example inventory

The reference has a lead preview and 14 examples.

| Reference | Before: public site | After | At 1280 in light: before, after | Scripted at 1280 in light, after | At 390 in dark, after |
| --- | --- | --- | --- | --- | --- |
| Lead preview | InputBasic | InputDemo | [before](evidence/input/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/input/pairs/lead-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/lead-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/lead-desktop-light-typed.webp) | [rest](evidence/input/pairs/lead-mobile-dark-rest.webp) |
| Basic | InputBasic | InputBasic | [before](evidence/input/baseline/pairs/basic-desktop-light-rest.webp), [after](evidence/input/pairs/basic-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/basic-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/basic-desktop-light-typed.webp) | [rest](evidence/input/pairs/basic-mobile-dark-rest.webp) |
| Field | InputWithDescription | InputField | [before](evidence/input/baseline/pairs/field-desktop-light-rest.webp), [after](evidence/input/pairs/field-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/field-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/field-desktop-light-typed.webp) | [rest](evidence/input/pairs/field-mobile-dark-rest.webp) |
| Field Group | **Missing** | InputFieldGroup | [before](evidence/input/baseline/pairs/field-group-desktop-light-rest.webp), [after](evidence/input/pairs/field-group-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/field-group-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/field-group-desktop-light-typed.webp), [submitted](evidence/input/interaction-pairs/field-group-desktop-light-submitted.webp), [reset](evidence/input/interaction-pairs/field-group-desktop-light-reset.webp) | [rest](evidence/input/pairs/field-group-mobile-dark-rest.webp) |
| Disabled | InputDisabled | InputDisabled | [before](evidence/input/baseline/pairs/disabled-desktop-light-rest.webp), [after](evidence/input/pairs/disabled-desktop-light-rest.webp) |  | [rest](evidence/input/pairs/disabled-mobile-dark-rest.webp) |
| Invalid | InputInvalid | InputInvalid | [before](evidence/input/baseline/pairs/invalid-desktop-light-rest.webp), [after](evidence/input/pairs/invalid-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/invalid-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/invalid-desktop-light-typed.webp) | [rest](evidence/input/pairs/invalid-mobile-dark-rest.webp) |
| File | **Missing** | InputFile | [before](evidence/input/baseline/pairs/file-desktop-light-rest.webp), [after](evidence/input/pairs/file-desktop-light-rest.webp) |  | [rest](evidence/input/pairs/file-mobile-dark-rest.webp) |
| Inline | InputWithButton | InputInline | [before](evidence/input/baseline/pairs/inline-desktop-light-rest.webp), [after](evidence/input/pairs/inline-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/inline-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/inline-desktop-light-typed.webp) | [rest](evidence/input/pairs/inline-mobile-dark-rest.webp) |
| Grid | **Missing** | InputGrid | [before](evidence/input/baseline/pairs/grid-desktop-light-rest.webp), [after](evidence/input/pairs/grid-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/grid-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/grid-desktop-light-typed.webp) | [rest](evidence/input/pairs/grid-mobile-dark-rest.webp) |
| Required | **Missing** | InputRequired | [before](evidence/input/baseline/pairs/required-desktop-light-rest.webp), [after](evidence/input/pairs/required-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/required-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/required-desktop-light-typed.webp) | [rest](evidence/input/pairs/required-mobile-dark-rest.webp) |
| Badge | **Missing** | InputBadge | [before](evidence/input/baseline/pairs/badge-desktop-light-rest.webp), [after](evidence/input/pairs/badge-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/badge-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/badge-desktop-light-typed.webp) | [rest](evidence/input/pairs/badge-mobile-dark-rest.webp) |
| Input Group | **Missing** | InputInputGroup | [before](evidence/input/baseline/pairs/input-group-desktop-light-rest.webp), [after](evidence/input/pairs/input-group-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/input-group-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/input-group-desktop-light-typed.webp) | [rest](evidence/input/pairs/input-group-mobile-dark-rest.webp) |
| Button Group | **Missing** | InputButtonGroup | [before](evidence/input/baseline/pairs/button-group-desktop-light-rest.webp), [after](evidence/input/pairs/button-group-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/button-group-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/button-group-desktop-light-typed.webp) | [rest](evidence/input/pairs/button-group-mobile-dark-rest.webp) |
| Form | InputForm | InputForm | [before](evidence/input/baseline/pairs/form-desktop-light-rest.webp), [after](evidence/input/pairs/form-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/form-desktop-light-focus.webp), [popup-open](evidence/input/interaction-pairs/form-desktop-light-popup-open.webp), [typed](evidence/input/interaction-pairs/form-desktop-light-typed.webp), [submitted](evidence/input/interaction-pairs/form-desktop-light-submitted.webp), [reset](evidence/input/interaction-pairs/form-desktop-light-reset.webp) | [rest](evidence/input/pairs/form-mobile-dark-rest.webp) |
| RTL | **Missing** | InputRtl | [before](evidence/input/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/input/pairs/rtl-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/rtl-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/rtl-desktop-light-typed.webp) | [rest](evidence/input/pairs/rtl-mobile-dark-rest.webp) |
| None | InputWithLabel | InputWithLabel (RemixCN only) | [before](evidence/input/baseline/pairs/with-label-desktop-light-rest.webp), [after](evidence/input/pairs/with-label-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/with-label-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/with-label-desktop-light-typed.webp) | [rest](evidence/input/pairs/with-label-mobile-dark-rest.webp) |
| None | Not shown | InputWithDescription (RemixCN only) | [after](evidence/input/pairs/with-description-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/with-description-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/with-description-desktop-light-typed.webp) | [rest](evidence/input/pairs/with-description-mobile-dark-rest.webp) |
| None | InputReadOnly | InputReadOnly (RemixCN only) | [before](evidence/input/baseline/pairs/read-only-desktop-light-rest.webp), [after](evidence/input/pairs/read-only-desktop-light-rest.webp) |  | [rest](evidence/input/pairs/read-only-mobile-dark-rest.webp) |
| None | InputTypes | InputTypes (RemixCN only) | [before](evidence/input/baseline/pairs/types-desktop-light-rest.webp), [after](evidence/input/pairs/types-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/types-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/types-desktop-light-typed.webp) | [rest](evidence/input/pairs/types-mobile-dark-rest.webp) |
| None | InputWithDatalist | InputWithDatalist (RemixCN only) | [before](evidence/input/baseline/pairs/with-datalist-desktop-light-rest.webp), [after](evidence/input/pairs/with-datalist-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/with-datalist-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/with-datalist-desktop-light-typed.webp) | [rest](evidence/input/pairs/with-datalist-mobile-dark-rest.webp) |
| None | Not shown | InputWithButton (RemixCN only) | [after](evidence/input/pairs/with-button-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/with-button-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/with-button-desktop-light-typed.webp) | [rest](evidence/input/pairs/with-button-mobile-dark-rest.webp) |
| None | InputWithNativeSelect | InputWithNativeSelect (RemixCN only) | [before](evidence/input/baseline/pairs/with-native-select-desktop-light-rest.webp), [after](evidence/input/pairs/with-native-select-desktop-light-rest.webp) | [focus](evidence/input/interaction-pairs/with-native-select-desktop-light-focus.webp), [typed](evidence/input/interaction-pairs/with-native-select-desktop-light-typed.webp) | [rest](evidence/input/pairs/with-native-select-mobile-dark-rest.webp) |

Each pair is shadcn on the left and RemixCN on the right. `rest` is each page as it loads. Where an example has a form, `submitted` and `reset` show it after its submit and reset button. The other scripted pairs show the control after Tab (`focus`), after typing (`typed`) and, where one opens, with its popup open (`popup-open`). [The fix summary](evidence/input/summary.md) and [the baseline summary](evidence/input/baseline/summary.md) link every pair in all four combinations.

## Scripted steps

The same steps ran on both sites for each of the 15 shared previews in all four combinations, 60 runs on each site ([`interactions.json`](evidence/input/interactions.json)):

- Hover changed nothing on either site.
- Tab from just before each example reached the same control on both.
- Typing "Hello 123" gave the same value on both sites and moved neither the preview nor the page. Disabled and File take no typing on either site.
- In the Input Group example, a press on the `https://` addon focused the input on both sites.
- In Form, the country Select opened on both sites with United States, United Kingdom and Canada. Escape closed it, and focus was on its trigger again. While it's open, the reference moves focus into the list, and RemixCN keeps it on the trigger.
- Typing submitted nothing on either site.
- In Field Group and Form, the script filled the fields with valid made-up values, pressed Submit, then Reset or Cancel. The reference's Field Group buttons belong to no form, so neither did anything. Its Form's Submit fired a submit that carried no named field, and its Cancel left every value. On RemixCN, Submit sends each named field, `name` and `email`, or `name`, `email`, `phone`, `country` and `address`, and Reset or Cancel empties the fields. On the static site, the preview's guard stops the send, and its status line under the example says what it would have sent, such as "It would send name=Ada Lovelace, email=ada@example.com." The pairs show each form [after Submit](evidence/input/interaction-pairs/form-desktop-light-submitted.webp) and [after Cancel](evidence/input/interaction-pairs/form-desktop-light-reset.webp). [Below](#kept-on-purpose-remix-or-accessibility) says why.
- The script counts only the animations on the example and on a popup it opened. Opening the Select changed its trigger's border over 150ms on the reference and 100ms on RemixCN, or at once, as the frame it read allowed.
- The focus ring differs, as [below](#kept-on-purpose-remix-or-accessibility) says.

## Fixed

1. **Examples and their order.** The lead is the reference's API key field. Basic, Field, Field Group, Disabled, Invalid, File, Inline, Grid, Required, Badge, Input Group, Button Group, Form and RTL follow, as on the reference. Field Group, File, Grid, Required, Badge, Input Group, Button Group and RTL were missing before. Basic, Field, Disabled, Invalid, Inline and Form had RemixCN's own content. RemixCN's With label, With description, Read only, Types, With datalist, With button and With native select follow the reference's examples. Every earlier example keeps its link.
2. **Width.** The examples now take the reference's 20rem, or 24rem for Grid and Form: 320px and 384px at 1280. Before, they shrank to their content, 203px to 263px wide.
3. **Button Group.** In this batch's first fix capture, the Search button wrapped below the field, since Input fills its container and the group shrinks to its content. The example now lets the group fill the field and the input take the room the button leaves, as on the reference. Making Input do this in any group is a [follow-up](#still-open-the-shared-look).
4. **Form.** It is the reference's contact form: name, email with its description, phone and country side by side, address, then Cancel and Submit. Its country is the reference's Select.

## Kept on purpose: Remix or accessibility

1. **Names.** The reference's Basic and Inline inputs have no label: only their placeholder names them. RemixCN names them with `aria-label`, "Text" and "Search", and keeps the placeholder. Descriptions are tied to their control with `aria-describedby`.
2. **Required.** The asterisk is `aria-hidden`, so the field's name is "Required Field", not "Required Field \*".
3. **Icons.** The Input Group example's info icon is hidden from assistive technology; the reference exposes it as an unnamed image.
4. **Form's Select.** Before its script runs, RemixCN's Select is a native select, so the form works without JavaScript. Its trigger's name is "United States", without the reference's "▼". Opened, the reference moves focus into the list and RemixCN keeps it on the trigger. On both, Escape closes the list and focus is on the trigger again. The Select row owns how Select behaves.
5. **Forms that work.** The reference's Field Group buttons belong to no form, and its Form's Submit carries no named field and its Cancel resets nothing. RemixCN's are native forms, as Remix forms are: Submit sends the named fields, also without JavaScript, and Reset or Cancel is a reset button. Both send with GET.
6. **Focus ring.** The reference draws a 3px ring with a box shadow. RemixCN draws a 2px outline, which stays visible in forced colors (contributor guide, Conventions).
7. **Border tone.** The light border is `rgb(134, 134, 134)` against the reference's `rgb(229, 229, 229)`. That keeps control borders at 3:1 or more ([`theme.test.ts`](../../registry/lib/theme.test.ts), WCAG 2.2 AA).
8. **Fonts.** RemixCN names Inter first, shadcn's default theme font, and loads no font (R-1228), so the capture machine, without Inter, drew the system font. The reference's docs site sets Geist and Noto Sans Arabic for itself.

## Still open: the shared look

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's corner radius, 10px on inputs, buttons and the input group, and its 32px buttons. [PR #307](https://github.com/janhesters/remixcn/pull/307) then brought Badge's 20px height, which the Badge example now matches; its 999px radius and the reference's 26px both draw a full pill on a 20px badge. These differences remain in every example and both themes on that build. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks:

- the input 36px tall against 32px, and the file input 38px;
- a `shadow-xs` on the input and the input group that the reference doesn't have;
- Field's gap 12px against 8px, and Field Group's spacing, so Field Group is 256px tall against 220px, and Form 446px against 378px;
- the Button Group's button 36px tall against 32px, because it stretches to the input beside it;
- the buttons' 4px block padding at the same 32px height, which #260 keeps so a long label wraps;
- the disabled input's background: none against 50% muted;
- the invalid input: no 3px destructive ring at rest;
- text `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps.

At 390 the reference's preview leaves 260px for the example and RemixCN's 308px, because the preview's own padding differs. The docs renderer owns that, not this batch.

Input itself fills its container, so in a Button Group that shrinks to its content, it wraps below its neighbors. This page's Button Group example works around it at the call site. A fix in Input or Button Group belongs to the shared styles, and the sweep in #410 checks it.

## Form companion page

Form is a RemixCN-only companion recipe to shadcn's [Forms guide](https://ui.shadcn.com/docs/forms), so it has no reference to compare with. [`batches/253/form-companion.ts`](batches/253/form-companion.ts) checked its page on the Pages build of `22b0af3c`, on main after #260 and #307, in light and dark at 1280×800 and 390×844. [`evidence/form/form-companion.json`](evidence/form/form-companion.json) has the results:

- Its one example, InvoiceForm, renders with its 8 controls. Once the page's scripts run, neither its preview nor anything inside it, the canvas included, is `inert`.
- Filled with valid made-up values, Create invoice submits once, with all six fields: customer, email, amount, currency, due and note. The preview's guard cancels the submit, as on every example of the static site, so the page stays where it is.
- Reset then empties every field and puts the currency back to CHF.
- The install command reads `remixcn add form`, and Usage is on the page.
- View Code opens the example's source.
- A direct link to `#examples` lands on the example in view.
- The page logs no console errors.

Screenshots: [light at 1280](evidence/form/pairs/InvoiceForm-desktop-light.png), [dark at 1280](evidence/form/pairs/InvoiceForm-desktop-dark.png), [light at 390](evidence/form/pairs/InvoiceForm-mobile-light.png), [dark at 390](evidence/form/pairs/InvoiceForm-mobile-dark.png). The batch changes no file the Form recipe uses.
