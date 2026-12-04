# questionnaire: capture summary

Captured 2026-12-03T21:13:24.712Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture questionnaire`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4757/docs/components/questionnaire/, 4c617bda9f754ad45bcae036ac6d69e88ddf8c84, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Multiple Selection | #multiple-selection | QuestionnaireMultiple |  |
| Freeform Answer | #freeform-answer | QuestionnaireFreeform |  |
| Explicit Skip | #explicit-skip | QuestionnaireSkipExample |  |
| Shortcuts | #shortcuts | QuestionnaireShortcuts |  |
| Custom Validation | #custom-validation | QuestionnaireValidation |  |
| Controlled | #controlled | QuestionnaireControlled |  |
| Resume | #resume | QuestionnaireResume |  |
| Conditional Items | #conditional-items | QuestionnaireConditional |  |
| Navigation State | #navigation-state | QuestionnaireNavigationState |  |
| Custom Progress | #custom-progress | QuestionnaireCustomProgress |  |
| Animated Items | #animated-items | QuestionnaireAnimated |  |
| Card | #card | QuestionnaireCard |  |
| Dialog | None | QuestionnaireDialog | The reference renders the questionnaire only once its dialog opens. batches/255/interactions.ts compares the open dialog. |
| Async Validation | None | QuestionnaireAsyncValidation |  |
| Submitting | None | QuestionnaireSubmitting |  |
| Disabled | None | QuestionnaireDisabled |  |
| Native Form | None | QuestionnaireNativeForm |  |
| Right to Left | None | QuestionnaireRightToLeft |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Multiple Selection | desktop | no | no | yes | yes |
| Multiple Selection | mobile | no | no | yes | yes |
| Freeform Answer | desktop | no | no | yes | yes |
| Freeform Answer | mobile | no | no | yes | yes |
| Explicit Skip | desktop | no | no | yes | yes |
| Explicit Skip | mobile | no | no | yes | yes |
| Shortcuts | desktop | no | no | yes | yes |
| Shortcuts | mobile | no | no | yes | yes |
| Custom Validation | desktop | no | no | yes | yes |
| Custom Validation | mobile | no | no | yes | yes |
| Controlled | desktop | no | no | yes | yes |
| Controlled | mobile | no | no | yes | yes |
| Resume | desktop | no | no | yes | yes |
| Resume | mobile | no | no | yes | yes |
| Conditional Items | desktop | no | no | yes | yes |
| Conditional Items | mobile | no | no | yes | yes |
| Navigation State | desktop | no | no | yes | yes |
| Navigation State | mobile | no | no | yes | yes |
| Custom Progress | desktop | no | no | yes | yes |
| Custom Progress | mobile | no | no | yes | yes |
| Animated Items | desktop | no | no | yes | yes |
| Animated Items | mobile | no | no | yes | yes |
| Card | desktop | no | no | yes | yes |
| Card | mobile | no | no | yes | yes |
| Dialog | desktop | n/a | n/a | n/a | n/a |
| Dialog | mobile | n/a | n/a | n/a | n/a |
| Async Validation | desktop | n/a | n/a | n/a | n/a |
| Async Validation | mobile | n/a | n/a | n/a | n/a |
| Submitting | desktop | n/a | n/a | n/a | n/a |
| Submitting | mobile | n/a | n/a | n/a | n/a |
| Disabled | desktop | n/a | n/a | n/a | n/a |
| Disabled | mobile | n/a | n/a | n/a | n/a |
| Native Form | desktop | n/a | n/a | n/a | n/a |
| Native Form | mobile | n/a | n/a | n/a | n/a |
| Right to Left | desktop | n/a | n/a | n/a | n/a |
| Right to Left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 30, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 30, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 24, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Multiple Selection | desktop-light | [rest](pairs/multiple-selection-desktop-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Multiple Selection | desktop-dark | [rest](pairs/multiple-selection-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Multiple Selection | mobile-light | [rest](pairs/multiple-selection-mobile-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Multiple Selection | mobile-dark | [rest](pairs/multiple-selection-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Freeform Answer | desktop-light | [rest](pairs/freeform-answer-desktop-light-rest.webp) | light / light | 26, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Freeform Answer | desktop-dark | [rest](pairs/freeform-answer-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Freeform Answer | mobile-light | [rest](pairs/freeform-answer-mobile-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Freeform Answer | mobile-dark | [rest](pairs/freeform-answer-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Explicit Skip | desktop-light | [rest](pairs/explicit-skip-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Explicit Skip | desktop-dark | [rest](pairs/explicit-skip-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Explicit Skip | mobile-light | [rest](pairs/explicit-skip-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Explicit Skip | mobile-dark | [rest](pairs/explicit-skip-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Shortcuts | desktop-light | [rest](pairs/shortcuts-desktop-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Shortcuts | desktop-dark | [rest](pairs/shortcuts-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Shortcuts | mobile-light | [rest](pairs/shortcuts-mobile-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Shortcuts | mobile-dark | [rest](pairs/shortcuts-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Validation | desktop-light | [rest](pairs/custom-validation-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Validation | desktop-dark | [rest](pairs/custom-validation-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Validation | mobile-light | [rest](pairs/custom-validation-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Validation | mobile-dark | [rest](pairs/custom-validation-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | light / light | 30, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Resume | desktop-light | [rest](pairs/resume-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Resume | desktop-dark | [rest](pairs/resume-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Resume | mobile-light | [rest](pairs/resume-mobile-light-rest.webp) | light / light | 26, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Resume | mobile-dark | [rest](pairs/resume-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Conditional Items | desktop-light | [rest](pairs/conditional-items-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Conditional Items | desktop-dark | [rest](pairs/conditional-items-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Conditional Items | mobile-light | [rest](pairs/conditional-items-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Conditional Items | mobile-dark | [rest](pairs/conditional-items-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Navigation State | desktop-light | [rest](pairs/navigation-state-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Navigation State | desktop-dark | [rest](pairs/navigation-state-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Navigation State | mobile-light | [rest](pairs/navigation-state-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Navigation State | mobile-dark | [rest](pairs/navigation-state-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Progress | desktop-light | [rest](pairs/custom-progress-desktop-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Progress | desktop-dark | [rest](pairs/custom-progress-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Progress | mobile-light | [rest](pairs/custom-progress-mobile-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Custom Progress | mobile-dark | [rest](pairs/custom-progress-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Animated Items | desktop-light | [rest](pairs/animated-items-desktop-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Animated Items | desktop-dark | [rest](pairs/animated-items-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Animated Items | mobile-light | [rest](pairs/animated-items-mobile-light-rest.webp) | light / light | 28, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Animated Items | mobile-dark | [rest](pairs/animated-items-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Card | desktop-light | [rest](pairs/card-desktop-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Card | desktop-dark | [rest](pairs/card-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Card | mobile-light | [rest](pairs/card-mobile-light-rest.webp) | light / light | 25, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Card | mobile-dark | [rest](pairs/card-mobile-dark-rest.webp) | dark / dark | 21, n/a | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open | n/a: questionnaire has no trigger to open |
| Dialog | desktop-light | [rest](pairs/dialog-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Dialog | desktop-dark | [rest](pairs/dialog-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Dialog | mobile-light | [rest](pairs/dialog-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Dialog | mobile-dark | [rest](pairs/dialog-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Async Validation | desktop-light | [rest](pairs/async-validation-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Async Validation | desktop-dark | [rest](pairs/async-validation-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Async Validation | mobile-light | [rest](pairs/async-validation-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Async Validation | mobile-dark | [rest](pairs/async-validation-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Submitting | desktop-light | [rest](pairs/submitting-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Submitting | desktop-dark | [rest](pairs/submitting-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Submitting | mobile-light | [rest](pairs/submitting-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Submitting | mobile-dark | [rest](pairs/submitting-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Native Form | desktop-light | [rest](pairs/native-form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Native Form | desktop-dark | [rest](pairs/native-form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Native Form | mobile-light | [rest](pairs/native-form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Native Form | mobile-dark | [rest](pairs/native-form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Right to Left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Right to Left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Right to Left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |
| Right to Left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: questionnaire has no trigger to open | n/a | n/a: questionnaire has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Selection | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Selection | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Selection | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Selection | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Freeform Answer | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Freeform Answer | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Freeform Answer | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Freeform Answer | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Explicit Skip | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Explicit Skip | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Explicit Skip | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Explicit Skip | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Validation | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Validation | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Validation | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Validation | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Resume | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Resume | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Resume | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Resume | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Conditional Items | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Conditional Items | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Conditional Items | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Conditional Items | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Navigation State | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Navigation State | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Navigation State | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Navigation State | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Progress | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Progress | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Progress | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Progress | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animated Items | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animated Items | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animated Items | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animated Items | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dialog | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Dialog | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async Validation | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async Validation | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async Validation | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async Validation | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Submitting | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Submitting | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Submitting | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Submitting | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Native Form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Native Form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Native Form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Native Form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to Left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to Left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to Left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to Left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
