# Questionnaire

**Result: Pending.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results), and its choices no hover fill since [#1658](batches/1658/README.md#results). Still open: in dark, a choice under a mouse gets a hover fill that shadcn's doesn't ([What still differs](batches/1658/README.md#what-still-differs)). The hand now shows over a choice's radio and checkbox too, as at shadcn: see [#1637's batch](batches/1637/README.md). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the dialog has a name (row 98), and the choices are native inputs (row 48).

**Its own batch.** RemixCN's Questionnaire page shows the reference's lead and its 13 examples in its order and at its width, and Next, Skip and the dialog move focus and progress the same way on both sites. The questionnaire now follows the spacing of the reference's `base-nova` style, and the dialog keeps Cancel and the navigation on one row. This comparison runs on main with [#232](https://github.com/janhesters/remixcn/issues/232)'s default look: the radius, the dialog's width and its footer band now match. What still differed then was Geist, which RemixCN doesn't load, the choices' borders, which keep RemixCN's 3:1 contrast, and, until [#1516](https://github.com/janhesters/remixcn/issues/1516), the placement of the previews. Since then, each questionnaire sits at the end of its preview, and its buttons, typed answers and keys measure as in Nova: see the [Nova comparison](#nova-comparison). The font belongs to the shared styles, so, as [#255's brief](https://github.com/janhesters/remixcn/issues/255) asks under R-1302, it's recorded here for the shared sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The result stays pending until it's settled.

## Nova comparison

[#1516](https://github.com/janhesters/remixcn/issues/1516) compared the lead and its 13 examples with shadcn's Nova style before and after its fix ([PR #1580](https://github.com/janhesters/remixcn/pull/1580)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23T18:16:50.060Z |
| Reference | https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `26a2302d8`, main with [#1482](https://github.com/janhesters/remixcn/issues/1482)'s frames and [#1495](https://github.com/janhesters/remixcn/issues/1495)'s select, before, and `f8810261b`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1516/`](batches/1516/README.md) |

The [summary](evidence/questionnaire/1516/summary.md) has every value that changed or still differs, and [`previews.json`](evidence/questionnaire/1516/previews.json) all of them. Each picture shows shadcn, before and after at one scale.

| State | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| Lead, at rest | [picture](evidence/questionnaire/1516/pairs/demo-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/demo-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/demo-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/demo-phone-dark.webp) |
| Lead, Next pressed without an answer | [picture](evidence/questionnaire/1516/pairs/demo-error-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/demo-error-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/demo-error-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/demo-error-phone-dark.webp) |
| Shortcuts | [picture](evidence/questionnaire/1516/pairs/shortcuts-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/shortcuts-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/shortcuts-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/shortcuts-phone-dark.webp) |
| Card | [picture](evidence/questionnaire/1516/pairs/card-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/card-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/card-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/card-phone-dark.webp) |
| Dialog, closed | [picture](evidence/questionnaire/1516/pairs/dialog-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-phone-dark.webp) |
| Dialog, open | [picture](evidence/questionnaire/1516/pairs/dialog-open-desktop-light.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-open-desktop-dark.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-open-phone-light.webp) | [picture](evidence/questionnaire/1516/pairs/dialog-open-phone-dark.webp) |

### What changed

Row numbers are those of the [earlier decisions](prior-decisions.md#decisions), and the IDs are the [recorded comparison](style-differences.md)'s, without their `questionnaire-` prefix. The values hold in both themes.

| Row or ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 41 | Where each example sits at 1280 | At the bottom, 32px above the edge | In the middle: the lead had 72.3px below it | At the bottom, 32px above the edge |
| 41 | Where each example sits at 390 | At the top, 16px from the edge | In the middle: the lead had 43.4px above it | At the top, 16px from the edge |
| 41 | Shortcuts and Controlled | The select or note at the top of the preview, the question at the bottom | Together in the middle | As in Nova |
| 41 | Dialog's preview | 320px tall | 520px | 320px |
| 36, `cce1f`, `7513f` | Row of buttons | 32px, and 44px on the phone | 36px | 32px, and 44px on the phone |
| 36 | Next and the other buttons on the phone | 44px | 32px | 44px |
| `cc820`, `68e24` | Typed answer | 32px, and 44px on the phone | 32px | 32px, and 44px on the phone |
| `7fe48`, `0c731` | Lead: a choice with a description | 62.5px, and 81.8px on the phone | 60.5px, 79.8px | 62.5px, 81.8px |
| None | Key beside a choice, from the row's top | 12.8px | 7.9px | 12.8px |
| None | Error, below the choices | 8px of room | None | 8px |
| `afab7`, `98ada`, `2f4af`, `3872f` | Lead | 381.5px, and 463.3px on the phone | 415.5px, 473.3px, with the status line under it | 381.5px, 463.3px |
| `84b17`, `9e483`, `e72ee`, `0d6b7`, `60fd4`, `2d1b0`, `e9e5f`, `053a0`, `db73d`, `8a963`, `2230b`, `39527`, `88bd6`, `73317`, `fc0db` | The other examples, apart from Custom Validation and Card | See the summary | 36 to 40px taller at 1280 and 16 to 36px on the phone, with the status line. Shortcuts and Controlled were shorter, since their parts sat together | The same height as Nova's, in both windows |
| `cb6c1` | Card: the question and its help in the card's header | The questionnaire's own title and description | The card's | Both the card's and the questionnaire's, with the same type and color |
| None | Dialog, open: room between the progress and the question | 8px | 24px, with the heading's own margin | 8px |
| None | Dialog, open: its size, and on the phone | 384 × 355px on a desktop and 358 × 407px on a phone | 384 × 375px and 358 × 415px | 384 × 355px and 358 × 407px |
| `4afed` | Shortcuts: the select | 32px | 32px, since [#1495](https://github.com/janhesters/remixcn/issues/1495) | 32px |

### Presses, keys and touch

- **Next.** A click or tap one pixel inside its top edge counts on both sites, and without an answer it shows the error and focuses the first choice. On the phone, Next now takes presses on 44px, against 32px before. Space, then Enter on that choice, goes to the second question.
- **Submit** (`2980e`). An answer and Confirm action show the toast "Next action selected", with the same text as shadcn's. Before, a line under the example changed.
- **Reset changes** (`b1145`, `e1fca`, `0dd34`, `34942`, `c71cb`, `33c4f`). It shows the toast "Saved answers restored" and keeps focus on the button. Before, it moved focus to the question it already showed.

### What stays different

| Row or ID | Difference | Why | Owner |
| --- | --- | --- | --- |
| `bfcc0`, `15c70` | Card is 309px tall against 327px, and 363px against 381px on the phone | Its progress is `14ch` wide on both sites. In shadcn's font that's 126px, against 93px, so shadcn's description wraps to one more line. The card's own edge accounts for 2px | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 9, and Card's edge in [PR #1575](https://github.com/janhesters/remixcn/pull/1575) |
| `81591`, `60a2c` | Custom Validation is 257px tall against 255px, and 291px against 289px on the phone | Card draws a 1px border inside its size, where shadcn's draws a ring | [PR #1575](https://github.com/janhesters/remixcn/pull/1575) |
| 9 | Open clarification is 130.2px wide against 142px | shadcn's font is wider | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| None | Text is `rgb(10, 10, 10)` and Next `rgb(23, 23, 23)`, both black on shadcn's page | Those are Neutral's colors. shadcn's site sets its own | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| 98 | The dialog is named "Clarify the task". shadcn's takes the name of its second question while the first one shows | The name says what the dialog is for | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| 98 | The radios are the browser's own, and an invalid one is red | Forced colors and assistive technology get the system's control | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| None | After a tap, Next keeps its lighter hover color | shadcn's shows it only where a pointer can hover. The rule is Button's | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| None | The error has an icon | It doesn't rely on color alone | Kept here |

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 3 December 2026, 22:13 Europe/Zurich, by `bun run parity:capture questionnaire`, with the ready check [the batch's README](batches/255/README.md) describes, and its steps at 22:28 by the batch's script, both from this checkout |
| Reference | https://ui.shadcn.com/docs/components/base/questionnaire, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, as the page ships, in a fresh context. Its previews render `base-nova` with `align="end"` and minimum heights of 320 to 560px in [its source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/questionnaire.mdx) |
| RemixCN | The Pages build of commit `4c617bda9f754ad45bcae036ac6d69e88ddf8c84`, from `bun run build:site` and `bun run preview:site`, at http://localhost:4757/docs/components/questionnaire/ |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background |
| Motion | `prefers-reduced-motion: no-preference` |
| Before | The public site, https://remixcn.com/docs/components/questionnaire/, last modified 3 December 2026, 21:19 Europe/Zurich, captured the same way at 22:13 into [`evidence/questionnaire/baseline/`](evidence/questionnaire/baseline/summary.md) |

The evidence is in [`evidence/questionnaire/`](evidence/questionnaire/): [`summary.md`](evidence/questionnaire/summary.md) with every pair, [`capture.json`](evidence/questionnaire/capture.json) with every measured value, and [`interactions.json`](evidence/questionnaire/interactions.json) with the scripted steps and their [pairs](evidence/questionnaire/interaction-pairs/).

## Example inventory

| Reference | Before | After | At 1280 in light | At 390 in dark |
| --- | --- | --- | --- | --- |
| Lead preview: what to build next | Demo: what to prototype next ([public](evidence/questionnaire/baseline/pairs/lead-desktop-light-rest.webp)) | Lead preview: `QuestionnaireDemo` | [rest](evidence/questionnaire/pairs/lead-desktop-light-rest.webp), [next](evidence/questionnaire/interaction-pairs/lead-desktop-light-next-item.webp) | [rest](evidence/questionnaire/pairs/lead-mobile-dark-rest.webp), [next](evidence/questionnaire/interaction-pairs/lead-mobile-dark-next-item.webp) |
| Multiple Selection | Multiple ([public](evidence/questionnaire/baseline/pairs/multiple-selection-desktop-light-rest.webp)) | Multiple | [rest](evidence/questionnaire/pairs/multiple-selection-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/multiple-selection-mobile-dark-rest.webp) |
| Freeform Answer | Freeform ([public](evidence/questionnaire/baseline/pairs/freeform-answer-desktop-light-rest.webp)) | Freeform | [rest](evidence/questionnaire/pairs/freeform-answer-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/freeform-answer-mobile-dark-rest.webp) |
| Explicit Skip | Skip example ([public](evidence/questionnaire/baseline/pairs/explicit-skip-desktop-light-rest.webp)) | Explicit skip | [rest](evidence/questionnaire/pairs/explicit-skip-desktop-light-rest.webp), [skipped](evidence/questionnaire/interaction-pairs/explicit-skip-desktop-light-skipped.webp) | [rest](evidence/questionnaire/pairs/explicit-skip-mobile-dark-rest.webp), [skipped](evidence/questionnaire/interaction-pairs/explicit-skip-mobile-dark-skipped.webp) |
| Shortcuts | Shortcuts, without the select ([public](evidence/questionnaire/baseline/pairs/shortcuts-desktop-light-rest.webp)) | Shortcuts, with the reference's select | [rest](evidence/questionnaire/pairs/shortcuts-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/shortcuts-mobile-dark-rest.webp) |
| Custom Validation | Validation: an async project-code lookup, followed by Submitting ([public](evidence/questionnaire/baseline/pairs/custom-validation-desktop-light-rest.webp)) | Custom validation, refusing a public summary | [rest](evidence/questionnaire/pairs/custom-validation-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/custom-validation-mobile-dark-rest.webp) |
| Controlled | Controlled ([public](evidence/questionnaire/baseline/pairs/controlled-desktop-light-rest.webp)) | Controlled | [rest](evidence/questionnaire/pairs/controlled-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/controlled-mobile-dark-rest.webp) |
| Resume | Resume ([public](evidence/questionnaire/baseline/pairs/resume-desktop-light-rest.webp)) | Resume | [rest](evidence/questionnaire/pairs/resume-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/resume-mobile-dark-rest.webp) |
| Conditional Items | Conditional ([public](evidence/questionnaire/baseline/pairs/conditional-items-desktop-light-rest.webp)) | Conditional | [rest](evidence/questionnaire/pairs/conditional-items-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/conditional-items-mobile-dark-rest.webp) |
| Navigation State | Navigation state ([public](evidence/questionnaire/baseline/pairs/navigation-state-desktop-light-rest.webp)) | Navigation state | [rest](evidence/questionnaire/pairs/navigation-state-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/navigation-state-mobile-dark-rest.webp) |
| Custom Progress | Custom progress ([public](evidence/questionnaire/baseline/pairs/custom-progress-desktop-light-rest.webp)) | Custom progress | [rest](evidence/questionnaire/pairs/custom-progress-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/custom-progress-mobile-dark-rest.webp) |
| Animated Items | Animated ([public](evidence/questionnaire/baseline/pairs/animated-items-desktop-light-rest.webp)) | Animated | [rest](evidence/questionnaire/pairs/animated-items-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/animated-items-mobile-dark-rest.webp) |
| Card | A card per question ([public](evidence/questionnaire/baseline/pairs/card-desktop-light-rest.webp)) | Both questions in one card | [rest](evidence/questionnaire/pairs/card-desktop-light-rest.webp) | [rest](evidence/questionnaire/pairs/card-mobile-dark-rest.webp) |
| Dialog | Dialog ([public](evidence/questionnaire/baseline/pairs/dialog-desktop-light-rest.webp)) | Dialog, with the progress, title and description of each question | [open](evidence/questionnaire/interaction-pairs/dialog-desktop-light-open.webp), [Escape](evidence/questionnaire/interaction-pairs/dialog-desktop-light-closed-escape.webp), [Cancel](evidence/questionnaire/interaction-pairs/dialog-desktop-light-closed-cancel.webp) | [open](evidence/questionnaire/interaction-pairs/dialog-mobile-dark-open.webp), [Escape](evidence/questionnaire/interaction-pairs/dialog-mobile-dark-closed-escape.webp), [Cancel](evidence/questionnaire/interaction-pairs/dialog-mobile-dark-closed-cancel.webp) |
| None | Disabled, Native form, Right to left | Async validation, Submitting, Disabled, Native form, Right to left, after the reference's examples | RemixCN only | RemixCN only |

Each capture pair shows the example as each page ships it (`rest`). A questionnaire has no trigger that opens a panel, so the shared capture records no open or focus states; the batch's script answers the first question and presses Next, answers, presses Next and Skips, and opens the dialog and closes it with Escape and with Cancel, on both sites. The [summary](evidence/questionnaire/summary.md) links every pair. Each Before cell links the public site's pair from the baseline. The public site has neither the Dialog example's trigger nor Skip on its second question, so the baseline records those steps as failed.

## Findings

Each finding is a measurement in the evidence. It held in both themes and both windows unless it says otherwise.

1. **Examples (fixed).** The public page led with its own demo, mixed Submitting into the reference's examples and used an async lookup as Validation. Now the lead and the 13 examples use the reference's questions, answers, buttons and order, and RemixCN's own examples follow them.
2. **Width (fixed).** The reference holds each questionnaire to `max-w-md`. Every root is now 448px at 1280 and 308px at 390 on both sites (`width` has no root difference in [`capture.json`](evidence/questionnaire/capture.json)).
3. **Spacing (fixed).** RemixCN followed the `base-vega` style: 24px between progress, question and actions, 20px inside a question, 12px between choices, choices of 14 by 16px padding with a shadow, and a semibold title. The reference's `base-nova` style uses 16px, 16px and 8px, 10 by 12px padding without a shadow, and a medium title of 22px line height, and so does RemixCN now. The roots' heights now differ by 16px or less in every example, against 23 to 78px before; the type of finding 9 makes up the rest.
4. **Custom Validation's progress (fixed).** The reference lets its "1 / 2" shrink with `min-w-0`, so the title keeps one line. RemixCN's kept the progress's 14ch, which wrapped the title and made the card 35px taller. Commit `0f93a04d` gives it `minWidth: 0`: the progress is now 23px wide and the title one 22px line at 1280, and the card 268px tall against the reference's 255px, and 290px against 289px at 390.
5. **Dialog footer (fixed).** RemixCN's Dialog footer wraps, so the questionnaire's full-width actions fell below Cancel at 1280. The example now lets the actions share the row from 40rem, as the reference's do ([open](evidence/questionnaire/interaction-pairs/dialog-desktop-light-open.webp)). Below 40rem both sites stack them with Cancel last.
6. **Behavior (same).** Answering the first question and pressing Next moves focus to the second question's fieldset and the progress to "Question 2 of 3" on both sites. Answering, Next and Skip reaches "Question 3 of 3" with focus on its fieldset. Opening the dialog focuses the first choice on both. Escape and Cancel each close it and return focus to Open clarification on both sites, in both themes and windows. The focus order at rest is the same in every shared example.
7. **Dialog name (Differs: accessibility).** The reference names its dialog by its second question, "How much verification is needed?", while the first one shows. RemixCN names it "Clarify the task", with a description, for screen readers, as [the component's map](../components/questionnaire.md) records.
8. **Structure (Differs: accessibility).** Both render the same `data-slot` parts for the questionnaire, its items, title, description, choices, input, error, progress and actions. RemixCN draws a visible native radio or checkbox in `questionnaire-choice-control` instead of an invisible input over a drawn dot or check, so forced colors keep the system's control, and adds a hidden, disabled `questionnaire-default-button` that keeps Enter in a field from submitting before the script runs. [The component's map](../components/questionnaire.md) records both. Its examples added a status line, `questionnaire-example-result`, where the reference shows a toast. Since [#1516](https://github.com/janhesters/remixcn/issues/1516), the reference's examples show a toast too.
9. **Look.** Since [#232](https://github.com/janhesters/remixcn/issues/232), a choice's radius, the title's and choices' type, the dialog's 384px width and the footers' muted band match. The reference uses Geist; RemixCN names Inter first, as [R-1228](../../AGENTS.md#accepted-decisions) decided, and loads no font, a shared-style difference recorded for the sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The page around the reference's previews sets 15px with a 26.25px line height, RemixCN's 16px and 24px. A choice's border is `rgb(229, 229, 229)` against `rgb(134, 134, 134)` in light and 15% white against `rgb(115, 115, 115)` in dark, which keeps RemixCN's 3:1 contrast for control borders (Differs: accessibility), and text is `rgb(0, 0, 0)` against `rgb(10, 10, 10)`.
10. **Preview placement (fixed since).** [#1516](https://github.com/janhesters/remixcn/issues/1516) places each example as the reference does: see the [Nova comparison](#nova-comparison). When this was captured, the reference's previews aligned the questionnaire to their end and were 320 to 560px tall, so it sat low in its panel. RemixCN's shared preview centered it and had no end alignment.

## Checks that don't apply

- The reference renders the Dialog example's questionnaire only once its dialog opens, so the shared capture has nothing to measure at rest; the batch's script compares the open and closed dialog.
- The RemixCN-only examples have no reference to compare with.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

A decision on a choice's hover fill in dark, under a mouse, which shadcn's page doesn't show and which no issue owns yet. [#1658's batch](batches/1658/README.md#what-still-differs) describes it, and settled the fill that stayed after a tap. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.
