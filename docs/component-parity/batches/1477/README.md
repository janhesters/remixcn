# Batch #1477: form controls and selection beside Nova

[#1477](https://github.com/janhesters/remixcn/issues/1477) compares the 22 form and selection components with shadcn's live pages once every repair of the family is on main. It changes no component. It records what is equal, what stays different and why, and what is still open. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes the [proposals](#proposals-for-1547) into the shared records.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24 |
| Reference | https://ui.shadcn.com/docs/components/base, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova`, the same one the [recorded comparison](../../style-differences.md) measured |
| RemixCN | `cc7b3a12b`, main with every repair below, built by `bun run build:site` |
| Browser | Chromium 156.0.8078.4, headless, 1280×800 with a mouse and 390×844 with touch, light and dark |

The evidence is in [`evidence/form-controls/1477/`](../../evidence/form-controls/1477/):

- [`records.md`](../../evidence/form-controls/1477/records.md): every measured value that the comparison said to fix, before and now, and every value that still differs, each with its reason. It covers sizes, spacing, colors, corners, states, press areas and what the mouse, touch and keys do, in every variant and size the pages show.
- [`settings.md`](../../evidence/form-controls/1477/settings.md): what differs only with more contrast or in forced colors, and why.
- [`natural-language.md`](../../evidence/form-controls/1477/natural-language.md): Date Picker's Natural Language example, which the shared comparison doesn't look up yet.
- [`decisions.md`](../../evidence/form-controls/1477/decisions.md): the kept behavior of the earlier decisions, tried again on both sites.
- Pictures of every main demo beside shadcn's: 1280, light [1](../../evidence/form-controls/1477/pairs/demos-1-desktop-light.webp) [2](../../evidence/form-controls/1477/pairs/demos-2-desktop-light.webp) [3](../../evidence/form-controls/1477/pairs/demos-3-desktop-light.webp); 1280, dark [1](../../evidence/form-controls/1477/pairs/demos-1-desktop-dark.webp) [2](../../evidence/form-controls/1477/pairs/demos-2-desktop-dark.webp) [3](../../evidence/form-controls/1477/pairs/demos-3-desktop-dark.webp); 390, light [1](../../evidence/form-controls/1477/pairs/demos-1-mobile-light.webp) [2](../../evidence/form-controls/1477/pairs/demos-2-mobile-light.webp) [3](../../evidence/form-controls/1477/pairs/demos-3-mobile-light.webp); 390, dark [1](../../evidence/form-controls/1477/pairs/demos-1-mobile-dark.webp) [2](../../evidence/form-controls/1477/pairs/demos-2-mobile-dark.webp) [3](../../evidence/form-controls/1477/pairs/demos-3-mobile-dark.webp).

## Results

119,818 of 136,899 compared values are equal. More than half of the rest is the font, the text color, the focus outline and the names of the examples' own controls. Of the 514 differences that the recorded comparison gave this family to fix, 345 read the same now. The other 169 still read differently, and each has its reason in [`records.md`](../../evidence/form-controls/1477/records.md). 168 of them are a kept difference or none a reader can see, and one, Questionnaire's cursor, is open. Of the 219 differences of the docs pages around them, 166 read the same now, 52 are kept or none, and one is open: View Code's hand.

| Component | Equal values | Recorded fixes that read the same now | Proposed result | Own repair, credits |
| --- | --- | --- | --- | --- |
| [Button](../../button.md) | 3,683 of 4,144 | 3 of 5 | Justified | [#1490](https://github.com/janhesters/remixcn/issues/1490), [PR #1526](https://github.com/janhesters/remixcn/pull/1526); [credits](../../../../SOURCES.md#adapted-files) |
| [Button Group](../../button-group.md) | 4,936 of 5,639 | 9 of 14 | Justified | [#1490](https://github.com/janhesters/remixcn/issues/1490), [PR #1526](https://github.com/janhesters/remixcn/pull/1526); [credits](../../../../sources/entries/button-group.md) |
| [Calendar](../../calendar.md) | 39,735 of 47,056 | 26 of 44 | **Pending**: [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1503](https://github.com/janhesters/remixcn/issues/1503), [PR #1542](https://github.com/janhesters/remixcn/pull/1542); [credits](../../../../sources/entries/calendar.md) |
| [Checkbox](../../checkbox.md) | 5,733 of 6,379 | 18 of 30 | Justified | [#1500](https://github.com/janhesters/remixcn/issues/1500), [PR #1529](https://github.com/janhesters/remixcn/pull/1529); [credits](../../../../sources/entries/checkbox.md) |
| [Combobox](../../combobox.md) | 3,130 of 3,515 | 42 of 46 | **Pending**: [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1496](https://github.com/janhesters/remixcn/issues/1496), [PR #1579](https://github.com/janhesters/remixcn/pull/1579); [credits](../../../../sources/entries/combobox.md) |
| [Command](../../command.md) | 4,282 of 4,872 | 9 of 11 | **Pending**: [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1533](https://github.com/janhesters/remixcn/issues/1533), [PR #1564](https://github.com/janhesters/remixcn/pull/1564); [credits](../../../../sources/entries/command.md) |
| [Date Picker](../../date-picker.md) | 1,014 of 1,254 | 8 of 11 | **Pending**: [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1504](https://github.com/janhesters/remixcn/issues/1504), [PR #1566](https://github.com/janhesters/remixcn/pull/1566); [credits](../../../../sources/entries/date-picker.md) |
| [Field](../../field.md) | 12,813 of 14,415 | 68 of 109 | Justified | [#1499](https://github.com/janhesters/remixcn/issues/1499), [PR #1581](https://github.com/janhesters/remixcn/pull/1581); [credits](../../../../sources/entries/field.md) |
| [Input](../../input.md) | 3,964 of 4,498 | 11 of 11 | Justified | [#1491](https://github.com/janhesters/remixcn/issues/1491), [PR #1527](https://github.com/janhesters/remixcn/pull/1527); [credits](../../../../SOURCES.md#adapted-files) |
| [Input Group](../../input-group.md) | 9,236 of 9,959 | 34 of 46 | Justified | [#1492](https://github.com/janhesters/remixcn/issues/1492), [PR #1570](https://github.com/janhesters/remixcn/pull/1570); [credits](../../../../sources/entries/input-group.md) |
| [Input OTP](../../input-otp.md) | 4,252 of 4,331 | 7 of 9 | Justified | [#1497](https://github.com/janhesters/remixcn/issues/1497), [PR #1571](https://github.com/janhesters/remixcn/pull/1571); [credits](../../../../sources/entries/input-otp.md) |
| [Label](../../label.md) | 1,195 of 1,360 | 6 of 8 | Justified | [#1499](https://github.com/janhesters/remixcn/issues/1499), [PR #1581](https://github.com/janhesters/remixcn/pull/1581); [credits](../../../../SOURCES.md#adapted-files) |
| [Native Select](../../native-select.md) | 521 of 637 | 3 of 3 | Justified | [#1495](https://github.com/janhesters/remixcn/issues/1495), [PR #1574](https://github.com/janhesters/remixcn/pull/1574); [credits](../../../../sources/entries/native-select.md) |
| [Questionnaire](../../questionnaire.md) | 8,854 of 10,240 | 36 of 44 | **Pending**: [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1516](https://github.com/janhesters/remixcn/issues/1516), [PR #1580](https://github.com/janhesters/remixcn/pull/1580); [credits](../../../../sources/entries/questionnaire.md) |
| [Radio Group](../../radio-group.md) | 4,285 of 4,831 | 9 of 25 | Justified | [#1500](https://github.com/janhesters/remixcn/issues/1500), [PR #1529](https://github.com/janhesters/remixcn/pull/1529); [credits](../../../../sources/entries/radio-group.md) |
| [Select](../../select.md) | 1,881 of 2,228 | 14 of 19 | **Pending**: [#1587](https://github.com/janhesters/remixcn/issues/1587), [#1547](https://github.com/janhesters/remixcn/issues/1547) | [#1494](https://github.com/janhesters/remixcn/issues/1494), [PR #1559](https://github.com/janhesters/remixcn/pull/1559); [credits](../../../../sources/entries/select.md) |
| [Slider](../../slider.md) | 1,568 of 1,869 | 1 of 9 | Justified | [#1501](https://github.com/janhesters/remixcn/issues/1501), [PR #1541](https://github.com/janhesters/remixcn/pull/1541); [credits](../../../../sources/entries/slider.md) |
| [Spinner](../../spinner.md) | 1,043 of 1,114 | 2 of 2 | Justified | [#1502](https://github.com/janhesters/remixcn/issues/1502), [PR #1531](https://github.com/janhesters/remixcn/pull/1531); [credits](../../../../SOURCES.md#adapted-files) |
| [Switch](../../switch.md) | 1,905 of 2,086 | 7 of 20 | Justified | [#1500](https://github.com/janhesters/remixcn/issues/1500), [PR #1529](https://github.com/janhesters/remixcn/pull/1529); [credits](../../../../sources/entries/switch.md) |
| [Textarea](../../textarea.md) | 705 of 792 | 3 of 3 | Justified | [#1493](https://github.com/janhesters/remixcn/issues/1493), [PR #1565](https://github.com/janhesters/remixcn/pull/1565); [credits](../../../../SOURCES.md#adapted-files) |
| [Toggle](../../toggle.md) | 1,299 of 1,461 | 11 of 12 | Justified | [#1498](https://github.com/janhesters/remixcn/issues/1498), [PR #1555](https://github.com/janhesters/remixcn/pull/1555); [credits](../../../../sources/entries/toggle.md) |
| [Toggle Group](../../toggle-group.md) | 3,784 of 4,219 | 18 of 33 | Justified | [#1498](https://github.com/janhesters/remixcn/issues/1498), [PR #1555](https://github.com/janhesters/remixcn/pull/1555); [credits](../../../../sources/entries/toggle-group.md) |

A result here is a proposal. Every row also waits for [#1547](https://github.com/janhesters/remixcn/issues/1547) to settle View Code's hand, which all docs pages share. No component is proposed as identical: each keeps at least the outline that shows its focus.

The recorded comparison ends with an error, as it should: `parity:styles` compares with the shared records, which are older than the repairs. shadcn's pages haven't changed since that record. The few values that read differently there come from the speed of the run, such as a press area cut by a turning spinner.

## Still open

| Finding | Components | shadcn | RemixCN | Owner |
| --- | --- | --- | --- | --- |
| A press on the article's text while the list is open | Select, and [Pagination](../1545/README.md) outside this family | The focus returns to the control, and Tab goes on from there | At 1280, the focus lands on the page's `<main>`, and Tab starts again at the top of the docs | [#1587](https://github.com/janhesters/remixcn/issues/1587) repairs both. Evidence: [#1478's comparison](https://github.com/janhesters/remixcn/blob/61c236f439add5367185bed3e4fde2c4f618e432/docs/component-parity/batches/1478/README.md#focus-after-a-press-outside) |
| The same press while the calendar is open | Date Picker | The focus returns to the button, and Tab goes on from there | The focus lands on `<main>`, on the phone too | [#1547](https://github.com/janhesters/remixcn/issues/1547) keeps it pending until the press is measured again. [#1587](https://github.com/janhesters/remixcn/issues/1587) is likely to repair it, but its checks cover five other examples |
| The same press while the list is open | Combobox | The focus leaves the field for the page | The focus leaves the field for `<main>`, so the next Tab stop differs | The same as Date Picker's: pending with [#1547](https://github.com/janhesters/remixcn/issues/1547) until it's measured again |
| A press on a command before the search field has focus | Command | The list takes the focus, and the arrow keys go on | Nothing has the focus, and the arrow keys scroll the page | New. [#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner |
| An invalid Select while it's pressed, or while a key has highlighted an option | Select | The border stays red | The border turns gray, and only the faint red ring stays | New. [#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner |
| A day while it's pressed | Calendar, Date Picker | It moves down 1px, as a button does | Nothing changes | New. [#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner |
| The pointer over the radio or checkbox inside a choice, `questionnaire-c4755` | Questionnaire | The hand, as over the rest of the choice | The arrow, on the control alone | [#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner. [#1490](https://github.com/janhesters/remixcn/issues/1490), which had the row, is closed |
| The side where the country list opens, `1489-list-placement` | Combobox | See [Combobox](../../combobox.md#nova-measures-1496) | The alignment and gap are fixed. The side is a proposed Keep | [#1547](https://github.com/janhesters/remixcn/issues/1547) splits the finding |
| The pointer over View Code, `docs-pages-367fe` | All, through the docs page | The arrow | The hand | [#1547](https://github.com/janhesters/remixcn/issues/1547). Proposed: Keep |

This batch repairs none of them, since it changes no component.

The other components of this family show some of these controls in their examples, such as the select on Field's page. They have no finding of their own, so the one of the control covers them.

## Earlier decisions

[`resolved/1477.json`](../../resolved/1477.json) settles every row of the [earlier decisions](../../prior-decisions.md#decisions) that `outstanding.json` gives to #1477 for these components, each with its evidence.

`outstanding.json` gives 84 of its findings to components of this family. All but `1489-list-placement` are settled in [`resolved/`](../../resolved/), each with its evidence and the pull request that made the repair. These are the ones that #1477 owns:

| Row | Components | Result | What stays, or what changed |
| --- | --- | --- | --- |
| 5 | All 22 | Keep | Focus shows as a 2px outline in --ring, where shadcn draws a 3px translucent shadow. The outline stays in forced colors, where shadcn's shadow is dropped, and is stronger for readers who ask for more contrast. |
| 8 | All 22 | Keep | Text, fills and rings take the Neutral theme's own values, where shadcn's docs site sets black over them. The mixed hover fills differ by up to two of 255 steps for the same reason. |
| 9 | All 22 | Keep | Inter first and no font file, where shadcn's docs site loads Geist. Text widths differ by a few pixels and some lines wrap elsewhere. |
| 10 | combobox, command, select | Keep | The lists draw a 1px border where shadcn's draw a ring shadow. The border stays in forced colors, where shadcn's ring is dropped. |
| 14 | button, input, textarea | Keep | A button keeps 4px of block padding, or 1px when small, and lets a long label wrap. One-line buttons are as tall as shadcn's. |
| 23 | All 22 | Fixed | Nova's sizes, spacing, corners and type everywhere. No Vega measure is left in this family. The component's own row in the file names the repair. |
| 18 | All 22 | Keep | Decorative icons are hidden from assistive technology. Nothing changes on screen. |
| 19 | All 22 | Keep | Fields, groups and icon buttons have names where shadcn's have none or only a placeholder. |
| 20 | All 22 | Keep | Right-to-left examples name the language of their text, where shadcn's stay English. The reader picks Arabic, Hebrew or English on both sites. |
| 21 | All 22 | Keep | The examples keep invented people, pictures and addresses, since the repository is public. |
| 43 | All 22 | Keep | shadcn's examples come first and in its order. RemixCN's own follow them. |
| 44 | All 22 | Keep | A sentence under each example's title stays, as #1476 asks. |
| 45 | input-otp | Keep | The preview keeps a submit on the page, since the example's route doesn't exist on a static site. |
| 46 | field, label | Keep | The payment forms send nothing and say so. Every field still takes text. |
| 48 | checkbox, input-otp, questionnaire, radio-group, slider, switch | Keep | The controls are native inputs, so labels, keys, forms and validation work without JavaScript. They look the same. |
| 50 | input, input-otp | Keep | Submit and Reset belong to their forms and work, where shadcn's do nothing. |
| 55 | command | Keep | Equal matches keep the example's order. |
| 59 | spinner | Keep | The spinner stops for readers who ask for less motion, where shadcn's keeps turning. Without that setting both turn in one second. |
| 61 | slider | Fixed | A dragged thumb pushes its neighbor. Every measured drag gives shadcn's values at both widths. |
| 62 | slider | Keep | shadcn's controlled slider moves with a press now too, so both go from 0.7 to 0.9 at the same place. Nothing is left to differ. |
| 63 | All 22 | Keep | Native elements and mixins on the caller's element, where shadcn's wrap Base UI's parts. It changes nothing on screen. |
| 72 | command | Keep | After a press on a command, the focus stays in the search field, so a letter filters the list at once. shadcn's list takes the focus, and the letter goes nowhere. Tried again on both sites. A press before the field has focus is a finding of its own. |
| 83 | toggle-group | Keep | Down and Up move the focus in a vertical group, where shadcn's do nothing. Custom keeps its chosen weight, where shadcn's releases it. Tried again on both sites in all four configurations. |
| 90 | checkbox, field, input-otp, radio-group, switch | Keep | Invalid examples say what's wrong in text, and choice cards take their title as the name. |
| 91 | field, input | Keep | Legends name field sets, and the asterisk stays out of the name. |
| 94 | input-group | Keep | The info button is one Tab stop, where shadcn's is two, and Custom Input grows without a library. |
| 98 | questionnaire | Keep | The dialog is named "Clarify the task", where shadcn's takes its second question, and the native radios stay visible. |
| 102 | calendar | Keep | Today's number is bold, and the next-month button stays a Tab stop when it's off. The arrow keys move the picked day, where shadcn's main demo stays on it. Tried again on both sites. |
| 104 | date-picker | Keep | Dates are written without ordinals. Opening with the keyboard focuses the picked day, so the first arrow key moves it, where shadcn's starts on the previous-month button. Tried again on both sites. |
| 148 | calendar | Keep | The month and year selects are 24px tall against 20px, the smallest target WCAG 2.2 AA allows, and have a border in forced colors. |
| 150 | date-picker | Keep | A button empties the field, and the day is written out below it. |
| 151 | date-picker | Keep | Every trigger says its calendar is open, where four of shadcn's say it's closed. |

## Greater contrast and forced colors

With more contrast, 6,379 of 7,584 values are equal, and 92 pairs of values differ only there. In forced colors, 6,434 of 7,584 values are equal, and 142 pairs of values differ only there. Each difference has its reason in [`settings.md`](../../evidence/form-controls/1477/settings.md):

- **With more contrast**, RemixCN takes stronger borders, fills, text and focus rings, 3:1 for control borders and focus and 4.5:1 for text. shadcn's page looks the same as before. This is for readers who ask their system for it, and the default look stays shadcn's.
- **In forced colors**, the browser drops shadows and fills. RemixCN's focus is an outline and its popups and separators have borders, so they stay visible. shadcn's focus and popup edges are shadows, so they go.
- **In forced colors**, RemixCN hands the checkbox back to the browser, and draws its chevrons as lines in the reader's own color.
- **In forced colors**, shadcn outlines every item of a list, since the clear outline it hides turns solid. RemixCN outlines only the current one, so a reader sees where the keys are.

## Credits

Each component's rows in `sources/entries/` were compared with [Nova's stylesheet](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css) at the pinned commit. Checkbox, Radio Group, Switch and Questionnaire's mixins still named Vega's stylesheet as the source of measures that are Nova's now. This batch corrects those rows and the two component guides that repeated them. The other entries were right.

## Date Picker's Natural Language

The shared comparison looks an example up by its name, and doesn't know `DatePickerNaturalLanguage`. [#1504's script](../1504/date-picker.ts) does, so it read this example again on the same build: [`natural-language.md`](../../evidence/form-controls/1477/natural-language.md). Its size, field, calendar and days match. What differs is in [Date Picker's record](../../date-picker.md#what-still-differs): dates that name no single day are errors, the focus returns to the text field, and the first arrow key moves the day.

For that run, a scratch copy of the script skipped the button About the translations, which [#1517](https://github.com/janhesters/remixcn/issues/1517) added beside the Arabic example since, and read this example alone.

## Proposals for #1547

This batch leaves `states.md`, `popups.md`, `colors.md`, `outstanding.json`, `prior-decisions.md`, every file in `rows/`, the style records and `style-differences*.md` as they are on main. The component batches' own proposals still stand: [#1492](../1492/README.md#shared-records-left-to-1547), [#1493](../1493/README.md#shared-records-left-to-1547), [#1494](../1494/README.md), [#1495](../1495/README.md#shared-records-left-to-1547), [#1496](../1496/README.md), [#1497](../1497/README.md#shared-records-left-to-1547), [#1498](../1498/README.md), [#1499](../1499/README.md#for-the-shared-records), [#1503](../1503/README.md#changes-left-to-1547), [#1504](../1504/README.md#changes-left-to-1547), [#1516](../1516/README.md#shared-records-left-to-1547), [#1533](../1533/README.md#shared-records-left-to-1547) and [#1482](../1482/README.md#changes-left-to-1547). These come on top, or confirm them on main:

| Record | Finding | Components | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/242.json`, `243`, `244`, `246`, `247`, `249`, `253` and `255` | The family's results | all 22 | The result in [Results](#results), with its row's evidence and repair | [`records.md`](../../evidence/form-controls/1477/records.md) | As the table says |
| `outstanding.json` | 23 and the other rows of #1477 | all 22 | No edit: [`resolved/1477.json`](../../resolved/1477.json) settles them. #1503 and #1504 proposed to move Calendar's and Date Picker's rows to their own issues, which isn't needed any more | The same file | Nobody |
| `outstanding.json` | `1489-list-placement` | combobox | Split it: the list's alignment and gap are fixed, and its side is a `keep` | [Combobox](../../combobox.md#nova-measures-1496) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | New: a press on the article while the list is open | select, pagination | Add it as one shared `fix`. It goes away when the page's `<main>` no longer takes the focus of a press | [Trials](../../evidence/form-controls/1477/decisions.md#select), [Pagination](../1545/README.md), [#1478's comparison](https://github.com/janhesters/remixcn/blob/61c236f439add5367185bed3e4fde2c4f618e432/docs/component-parity/batches/1478/README.md#focus-after-a-press-outside) | [#1587](https://github.com/janhesters/remixcn/issues/1587) |
| `outstanding.json` | New: the same press while the calendar is open | date-picker | Add it as a `fix` of its own. [#1587](https://github.com/janhesters/remixcn/issues/1587)'s checks don't cover Date Picker, so measure it again once that repair is in | [Trials](../../evidence/form-controls/1477/decisions.md#date-picker) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it's measured |
| `outstanding.json` | New: the same press while the list is open | combobox | Add it as a `fix` of its own, and measure it again in the same way | [Trials](../../evidence/form-controls/1477/decisions.md#combobox) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it's measured |
| `outstanding.json` | New: a press on a command before the search field has focus | command | Add it as a `fix` with an owner | [Trials](../../evidence/form-controls/1477/decisions.md#command) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it has an owner |
| `outstanding.json` | New: an invalid Select's border while it's pressed or a key has highlighted an option, `select-6332d` and `select-4ce88` | select | Add it as a `fix` with an owner. In `select-mixins.tsx`, the trigger's pointer and highlight rules set the plain border after `invalidState` | [`records.md`](../../evidence/form-controls/1477/records.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it has an owner |
| `outstanding.json` | The arrow over the radio or checkbox inside a choice, `questionnaire-c4755` | questionnaire | Add it as a `fix` with an owner | [`records.md`](../../evidence/form-controls/1477/records.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it has an owner |
| `outstanding.json`, `styles/calendar.json` | New: a pressed day doesn't move, `calendar-a884f`, `aca1f`, `12f45` and `88243` | calendar, date-picker | Add it as a `fix` with an owner. The record keeps these rows as `focus-outline`, which explains only the ring in them | [`records.md`](../../evidence/form-controls/1477/records.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547), until it has an owner |
| `style-differences-keep.md` | Enter on a switch, `switch-39679` and its rows on other pages | switch, field, select | Keep, under decision 48: a native checkbox leaves Enter to its form, which it submits | [Switch](../../switch.md#nova-comparison) | Nobody |
| `style-differences-keep.md` | New: Custom's squares wrap onto a second row on the phone, `toggle-group-e3e04` | toggle-group | Keep: shadcn's row runs 20px past the example. It shows since the squares got shadcn's 64px in #1498 | [`records.md`](../../evidence/form-controls/1477/records.md) | Nobody |
| `styles/docs-pages.json`, `style-differences.md` | `docs-pages-367fe`, the hand over View Code | every page | Keep: the whole folded code opens on a press, and the hand shows where. The tabs, the theme button and Copy, which shared the row, show the default cursor now | [`records.md`](../../evidence/form-controls/1477/records.md#the-docs-pages-around-them) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json`, decision 17 | A native disabled control takes no focus | checkbox, field, radio-group, switch | Add them as a `keep`, as [#1499 proposed](../1499/README.md#for-the-shared-records) for Field | [`records.md`](../../evidence/form-controls/1477/records.md#reasons) | Nobody |
| `prior-decisions.md` | 62, the press on the controlled demo | slider | Settled: shadcn's slider moves too now, so nothing differs | [Trials](../../evidence/form-controls/1477/decisions.md#slider) | Nobody |
| `prior-decisions.md` | 59, 72, 83, 90, 102, 104 | spinner, command, toggle-group, checkbox, radio-group, switch, calendar, date-picker | Say that #1477 tried them again on both sites, and they hold | [Trials](../../evidence/form-controls/1477/decisions.md) | Nobody |
| `style-differences.md`, `style-differences-keep.md`, `styles/*.json`, `style-reasons.json` | Every row [`records.md`](../../evidence/form-controls/1477/records.md) lists | all 22 | Write the records again on main. Take the reasons that are new from [`reasons.ts`](reasons.ts) | [`records.md`](../../evidence/form-controls/1477/records.md) | Nobody |
| `states.md`, What still differs | The small shadow | textarea, input-group, input-otp, select, native-select, combobox, toggle | Remove the row: none of them has it | [`records.md`](../../evidence/form-controls/1477/records.md) | Nobody |
| `states.md`, What still differs | Combobox's and Calendar's cursors, the booked day, and Input Group's disabled button | combobox, calendar, input-group | Fixed by [#1496](https://github.com/janhesters/remixcn/issues/1496) and [#1503](https://github.com/janhesters/remixcn/issues/1503). The button is kept, as [#1492](https://github.com/janhesters/remixcn/issues/1492) measured it | [Combobox](../../combobox.md#nova-measures-1496), [Calendar](../../calendar.md#nova-comparison), [Input Group](../../input-group.md#what-stays-different) | Nobody |
| `popups.md`, What still differs | Select's list size and focus, Combobox's list and its country list | select, combobox | The sizes are fixed. Focus on the trigger and the side are kept | [Select](../../select.md#nova-measures-1494), [Combobox](../../combobox.md#nova-measures-1496) | Nobody |
| `colors.md`, What still differs | The small shadow, and the option that stays highlighted | input, select | Fixed by [#1491](https://github.com/janhesters/remixcn/issues/1491) and [#1494](https://github.com/janhesters/remixcn/issues/1494) | [Input](../../input.md#nova-comparison), [Select](../../select.md#nova-measures-1494) | Nobody |
| `SOURCES.md`, Adapted files | The rows of `registry/ui/label.tsx` and `registry/ui/textarea.tsx` name Vega's stylesheet | label, textarea | Name `style-nova.css`. Label's rule is the same in both, and Textarea's measures are Nova's since [#1493](https://github.com/janhesters/remixcn/issues/1493) | [Textarea](../../textarea.md#nova-comparison) | Nobody |
| `SOURCES.md`, the text above the table, and `AGENTS.md`, R-1228 | They say that other components still have Vega's measures | all | Correct both once [#1478](https://github.com/janhesters/remixcn/issues/1478) and [#1479](https://github.com/janhesters/remixcn/issues/1479) are done too. This family has none left | [Results](#results) | [#1478](https://github.com/janhesters/remixcn/issues/1478), [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `specs.ts`, the shared comparison | `DatePickerNaturalLanguage` and `CalendarPersian` aren't in the list of examples it looks up | date-picker, calendar | Add both names, so the shared command reads the examples too | [`natural-language.md`](../../evidence/form-controls/1477/natural-language.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |

## Rerun it

```sh
bun run build:site
bun run parity:styles button button-group calendar checkbox combobox command date-picker field input input-group input-otp label native-select questionnaire radio-group select slider spinner switch textarea toggle toggle-group --local --out <measured>
node docs/component-parity/batches/1477/records.ts --measured <measured> --ref <commit> --out <scratch folder>
node docs/component-parity/batches/1477/settings.ts --out <settings>
node docs/component-parity/batches/1477/decisions.ts --out <decisions>
node docs/component-parity/batches/1477/tables.ts --measured <measured> --settings <settings> --decisions <decisions> --ref <commit> --out <scratch folder>
```

The whole family takes about an hour on a busy machine. Name fewer components, and run several commands side by side, to split it. `records.ts` takes the same names. `records.ts --from <records.json> --out <folder>` writes the report again from saved results, without measuring.

`parity:styles`, `settings.ts` and `decisions.ts` reach ui.shadcn.com, so no check lane runs them. `parity:styles` exits with 1 while the shared records are older than the page. `records.ts` and `tables.ts` open no page and exit with 1 when something differs without a reason.
