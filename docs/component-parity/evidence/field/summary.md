# field: capture summary

Captured 2026-12-03T21:42:41.545Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture field`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/field, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4441/docs/components/field/, 6e344452fcb8859c29725e26671b2d9c14b85fe1, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Input | #input | FieldInputs |  |
| Textarea | #textarea | FieldTextareas |  |
| Select | #select | FieldNativeSelects |  |
| Slider | #slider | FieldSliders |  |
| Fieldset | #fieldset-1 | FieldFieldset |  |
| Checkbox | #checkbox | FieldCheckboxes |  |
| Radio | #radio | FieldRadios |  |
| Switch | #switch | FieldSwitches |  |
| Choice Card | #choice-card | FieldChoiceCard |  |
| Field Group | #field-group | FieldGroupExample |  |
| RTL | #rtl | FieldRtl |  |
| Responsive Layout | #responsive-layout | FieldResponsive |  |
| Horizontal | None | FieldHorizontal |  |
| Sign in | None | FieldSignIn |  |
| Invoice form | None | FieldInvoiceForm |  |
| Recipients | None | FieldRecipients |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Input | desktop | no | yes | yes | yes |
| Input | mobile | no | yes | yes | yes |
| Textarea | desktop | no | yes | yes | yes |
| Textarea | mobile | no | yes | yes | yes |
| Select | desktop | no | no | no | yes |
| Select | mobile | no | no | no | yes |
| Slider | desktop | no | no | no | yes |
| Slider | mobile | no | no | no | yes |
| Fieldset | desktop | no | yes | yes | yes |
| Fieldset | mobile | no | yes | yes | yes |
| Checkbox | desktop | no | no | no | yes |
| Checkbox | mobile | no | no | no | yes |
| Radio | desktop | no | yes | no | yes |
| Radio | mobile | no | yes | no | yes |
| Switch | desktop | no | yes | no | yes |
| Switch | mobile | no | yes | no | yes |
| Choice Card | desktop | no | no | no | yes |
| Choice Card | mobile | no | no | no | yes |
| Field Group | desktop | no | no | no | yes |
| Field Group | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Responsive Layout | desktop | no | yes | yes | yes |
| Responsive Layout | mobile | no | yes | yes | yes |
| Horizontal | desktop | n/a | n/a | n/a | n/a |
| Horizontal | mobile | n/a | n/a | n/a | n/a |
| Sign in | desktop | n/a | n/a | n/a | n/a |
| Sign in | mobile | n/a | n/a | n/a | n/a |
| Invoice form | desktop | n/a | n/a | n/a | n/a |
| Invoice form | mobile | n/a | n/a | n/a | n/a |
| Recipients | desktop | n/a | n/a | n/a | n/a |
| Recipients | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 41, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 49, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 42, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Input | desktop-light | [rest](pairs/input-desktop-light-rest.webp) | light / light | 30, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Input | desktop-dark | [rest](pairs/input-desktop-dark-rest.webp) | dark / dark | 25, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Input | mobile-light | [rest](pairs/input-mobile-light-rest.webp) | light / light | 37, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Input | mobile-dark | [rest](pairs/input-mobile-dark-rest.webp) | dark / dark | 32, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Textarea | desktop-light | [rest](pairs/textarea-desktop-light-rest.webp) | light / light | 29, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Textarea | desktop-dark | [rest](pairs/textarea-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Textarea | mobile-light | [rest](pairs/textarea-mobile-light-rest.webp) | light / light | 36, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Textarea | mobile-dark | [rest](pairs/textarea-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Select | desktop-light | [rest](pairs/select-desktop-light-rest.webp) | light / light | 25, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Select | desktop-dark | [rest](pairs/select-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Select | mobile-light | [rest](pairs/select-mobile-light-rest.webp) | light / light | 25, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Select | mobile-dark | [rest](pairs/select-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Slider | desktop-light | [rest](pairs/slider-desktop-light-rest.webp) | light / light | 21, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Slider | desktop-dark | [rest](pairs/slider-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Slider | mobile-light | [rest](pairs/slider-mobile-light-rest.webp) | light / light | 21, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Slider | mobile-dark | [rest](pairs/slider-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Fieldset | desktop-light | [rest](pairs/fieldset-desktop-light-rest.webp) | light / light | 33, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Fieldset | desktop-dark | [rest](pairs/fieldset-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Fieldset | mobile-light | [rest](pairs/fieldset-mobile-light-rest.webp) | light / light | 40, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Fieldset | mobile-dark | [rest](pairs/fieldset-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Checkbox | desktop-light | [rest](pairs/checkbox-desktop-light-rest.webp) | light / light | 43, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Checkbox | desktop-dark | [rest](pairs/checkbox-desktop-dark-rest.webp) | dark / dark | 36, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Checkbox | mobile-light | [rest](pairs/checkbox-mobile-light-rest.webp) | light / light | 48, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Checkbox | mobile-dark | [rest](pairs/checkbox-mobile-dark-rest.webp) | dark / dark | 41, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Radio | desktop-light | [rest](pairs/radio-desktop-light-rest.webp) | light / light | 32, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Radio | desktop-dark | [rest](pairs/radio-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Radio | mobile-light | [rest](pairs/radio-mobile-light-rest.webp) | light / light | 33, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Radio | mobile-dark | [rest](pairs/radio-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Switch | desktop-light | [rest](pairs/switch-desktop-light-rest.webp) | light / light | 16, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Switch | desktop-dark | [rest](pairs/switch-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Switch | mobile-light | [rest](pairs/switch-mobile-light-rest.webp) | light / light | 16, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Switch | mobile-dark | [rest](pairs/switch-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Choice Card | desktop-light | [rest](pairs/choice-card-desktop-light-rest.webp) | light / light | 37, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Choice Card | desktop-dark | [rest](pairs/choice-card-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Choice Card | mobile-light | [rest](pairs/choice-card-mobile-light-rest.webp) | light / light | 43, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Choice Card | mobile-dark | [rest](pairs/choice-card-mobile-dark-rest.webp) | dark / dark | 27, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Field Group | desktop-light | [rest](pairs/field-group-desktop-light-rest.webp) | light / light | 37, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Field Group | desktop-dark | [rest](pairs/field-group-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Field Group | mobile-light | [rest](pairs/field-group-mobile-light-rest.webp) | light / light | 43, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Field Group | mobile-dark | [rest](pairs/field-group-mobile-dark-rest.webp) | dark / dark | 33, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 41, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 49, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 42, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Responsive Layout | desktop-light | [rest](pairs/responsive-desktop-light-rest.webp) | light / light | 40, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Responsive Layout | desktop-dark | [rest](pairs/responsive-desktop-dark-rest.webp) | dark / dark | 33, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Responsive Layout | mobile-light | [rest](pairs/responsive-mobile-light-rest.webp) | light / light | 45, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Responsive Layout | mobile-dark | [rest](pairs/responsive-mobile-dark-rest.webp) | dark / dark | 38, n/a | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open | n/a: field has no trigger to open |
| Horizontal | desktop-light | [rest](pairs/horizontal-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Horizontal | desktop-dark | [rest](pairs/horizontal-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Horizontal | mobile-light | [rest](pairs/horizontal-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Horizontal | mobile-dark | [rest](pairs/horizontal-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Sign in | desktop-light | [rest](pairs/sign-in-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Sign in | desktop-dark | [rest](pairs/sign-in-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Sign in | mobile-light | [rest](pairs/sign-in-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Sign in | mobile-dark | [rest](pairs/sign-in-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Invoice form | desktop-light | [rest](pairs/invoice-form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Invoice form | desktop-dark | [rest](pairs/invoice-form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Invoice form | mobile-light | [rest](pairs/invoice-form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Invoice form | mobile-dark | [rest](pairs/invoice-form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Recipients | desktop-light | [rest](pairs/recipients-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Recipients | desktop-dark | [rest](pairs/recipients-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Recipients | mobile-light | [rest](pairs/recipients-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |
| Recipients | mobile-dark | [rest](pairs/recipients-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: field has no trigger to open | n/a | n/a: field has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Textarea | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Select | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Select | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Select | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Select | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Slider | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Slider | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Slider | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Slider | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Fieldset | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Switch | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Switch | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Switch | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Switch | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Choice Card | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Field Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive Layout | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive Layout | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive Layout | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive Layout | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Horizontal | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Horizontal | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sign in | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sign in | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sign in | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sign in | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoice form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoice form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoice form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoice form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Recipients | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Recipients | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Recipients | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Recipients | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
