# Batch #1499: Field's gaps and Select example beside Nova

[#1499](https://github.com/janhesters/remixcn/issues/1499) gives Field the gaps of shadcn's Nova style and shows RemixCN's Select in Field's Select example. [`field.md`](../../field.md#nova-comparison) has the results. [`evidence/field/1499/`](../../evidence/field/1499/) has the measurements and pictures: [`records.md`](../../evidence/field/1499/records.md) for every recorded difference, and [`live.md`](../../evidence/field/1499/live.md) for the gaps on every page with fields and for presses, taps and keys.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`field.ts`](field.ts) and `bun run parity:styles`, in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/field and the 20 other pages `field.ts` names, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | A static build of `240986e79`, main's commit this change starts from |
| After | A static build of `e0795bee9`, this change's code. A comment and a test changed after the build, and no style |

## Results

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Field: label, control and description | 8px | 12px | 8px |
| Field group: between fields | 20px | 28px | 20px |
| Field set: between its parts | 16px | 24px | 16px |
| Field content: title and description | 2px | 4px | 2px |
| Choice card: padding | 10px | 10px, since [#1500](https://github.com/janhesters/remixcn/issues/1500) | 10px |
| Choice card: size at 1280 and 390 | 320×65px and 260×86px | 320×66.25px and 260×87.25px | 320×65px and 260×86px |
| Select example: control | Select, 320×32px, 1px border, 10px corner | Native Select, 262×32px | Select, 320×32px, 1px border, 10px corner |
| Select example: placeholder | Muted | The text's color | Muted |
| Description's link: room a press reaches | 91×18.5px | 93×17.5px | 93×21.5px |

[`live.md`](../../evidence/field/1499/live.md) has the gaps on all 21 pages of row 27. For the pages whose fields sit in a popup, it opens each popup first.

Pictures, each with shadcn, before and after at one scale:

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Payment form, Input, Fieldset, RTL and Responsive Layout | [picture](../../evidence/field/1499/pairs/forms-desktop-light.webp) | [picture](../../evidence/field/1499/pairs/forms-desktop-dark.webp) | [picture](../../evidence/field/1499/pairs/forms-mobile-light.webp) | [picture](../../evidence/field/1499/pairs/forms-mobile-dark.webp) |
| Textarea, Select, Slider, Checkbox, Radio, Switch, Choice Card and Field Group | [picture](../../evidence/field/1499/pairs/controls-desktop-light.webp) | [picture](../../evidence/field/1499/pairs/controls-desktop-dark.webp) | [picture](../../evidence/field/1499/pairs/controls-mobile-light.webp) | [picture](../../evidence/field/1499/pairs/controls-mobile-dark.webp) |
| Select focused and open, a choice card focused and the next one chosen | [picture](../../evidence/field/1499/pairs/states-desktop-light.webp) | [picture](../../evidence/field/1499/pairs/states-desktop-dark.webp) | [picture](../../evidence/field/1499/pairs/states-mobile-light.webp) | [picture](../../evidence/field/1499/pairs/states-mobile-dark.webp) |

Three smaller changes came with it. Select, Slider and Radio take the 320px shadcn's previews give them. The Slider example takes back the room its taller press area adds, so its track sits 8px under the description, as shadcn's does. Field Group's legends leave the same room below them as shadcn's labels.

## The measured differences

The [catalog comparison](../../style-differences.md) gave this issue 101 differences on Field's and Label's pages. [`records.md`](../../evidence/field/1499/records.md) has the value of each, before and after:

- **51 are fixed here.**
- **12 matched before**, through [#1487](https://github.com/janhesters/remixcn/issues/1487), [#1491](https://github.com/janhesters/remixcn/issues/1491), [#1494](https://github.com/janhesters/remixcn/issues/1494) and [#1500](https://github.com/janhesters/remixcn/issues/1500).
- **38 still read differently**, below.

| IDs | What | Result |
| --- | --- | --- |
| `field-5dbee`, `field-df925`, `field-b5da2`, `field-ee4f8`, `label-53efe`, `label-36220` | Room a press reaches on a checkbox and a switch, and beside a radio | **Fixed.** The controls match since #1500: 39×31px for a checkbox. At Nova's 8px gap, that room touches the control's own label, which the check then counts as part of it, so it reads up to 460px wide. Real clicks do the same on both pages: the far end of the label and the gap both toggle the box |
| `field-bcdd9`, `field-052fd`, and Lifetime in `field-df925` and `field-b5da2` | Room a press reaches above and below the Radio example's plans | **Keep**, as [#1500 decided for Radio Group](../../radio-group.md#pointer-keyboard-and-touch). Lifetime reads 29px tall against 31px, with 6px above it against 8px. Those 2px choose Yearly, which is nearer. [The presses](#the-radio-examples-plans) show it |
| `field-12b6f` | Room a press reaches on a description's link | **Fixed.** It's 21.5px tall against 18.5px. The link's box now holds that room, so none lies beyond it |
| `field-9580b`, `field-c46c3`, `field-7bd99`, `field-79405`, `field-9a1f4`, `field-bd4ec`, `field-12ec2` | Select example: click, tap, Space, Enter and ArrowDown | **Fixed.** Each opens the list, as at shadcn. **Keep** the focus on the trigger, which names the highlighted option for screen readers, as [Select's behavior map](../../../components/select.md) says |
| `field-bb64c` | Field Group: titles | **Keep.** shadcn titles each group with a `label` that names nothing. RemixCN's are legends, which name their group. They look the same |
| `field-154cd`, `field-4fe2f`, `field-3d3b5`, `field-cd294`, `field-be762`, `field-78af3`, `field-1e47b`, `field-8a2ea`, `field-1a67a`, `field-5e89a`, `field-c5eea` | Heights of parts with text | **Fixed** as far as the gaps go. What's left is one line of text, 19.25px or 21px, that wraps on one page and not on the other. The docs' fonts differ in width (row 8 of the [earlier decisions](../../prior-decisions.md)) |
| `field-866b1` | RTL: Month and Year | **Keep.** RemixCN's placeholder for the month is in Arabic, so the check finds no field of shadcn's name. The gap is 8px on both pages |
| `field-f5a0e`, `field-892ea` | Select's padding | **Keep.** The trigger is 32px tall on both pages and its text starts 10px in. RemixCN reserves the end for the chevron it draws in the trigger itself |
| `field-12259`, `field-2919f`, `field-e5d1a`, `field-4c64d`, `field-4a432`, `field-65366`, `field-26760` | Field Group: the disabled checkbox takes no focus | **Keep**, open with [#1477](https://github.com/janhesters/remixcn/issues/1477). RemixCN's is a native disabled checkbox, so it stays off without JavaScript, posts nothing and isn't a Tab stop |

### The Radio example's plans

At shadcn, the areas of two radios overlap between them and the later one wins. RemixCN's meet in the middle, so a press chooses the nearer plan. [`radios.md`](../../evidence/field/1499/radios.md) has a real click and a real tap on each pixel:

| Clicks at 1280×800 | shadcn | Before | After |
| --- | --- | --- | --- |
| Above Monthly, the first | 8px | 8px | 8px |
| Between Yearly and Lifetime | 3px choose Yearly, 8px Lifetime | 6px and 5px | 6px and 5px |
| Below Lifetime, the last | 7px | 7px | 7px |
| Presses between two plans that choose the farther one | 4 of 22 | 0 of 22 | 0 of 22 |

No pixel between two plans is lost, on either page: each one chooses a plan. With taps, 3 of 22 choose the farther plan at shadcn, and none in RemixCN before or after. Beside each radio, the room before it, the gap to its label and the label's far end choose it, as at shadcn.

### Other readings

In Responsive Layout, RemixCN's input is 252px wide against shadcn's 213px. That is Field's own rule: a row's text and its control get equal shares, so the controls of several rows line up. In Inter, the description then takes a second line.

Three other pages of row 27 have a reading of their own:

- **Drawer.** shadcn's preview there is in its Rhea style, with 12px between a field's parts and 16px card padding ([row 38](../../prior-decisions.md)). RemixCN has Nova's 8px and 10px there too.
- **Input.** One group's gap is 16px before and after. That example sets it itself.
- **Native Select.** Only RemixCN shows a field on that page, with Nova's 8px.

## What a reader does with it

Real clicks at 1280×800 and taps at 390×844, at coordinates on the page, and real keys:

- **Select** opens from its middle and from 2px inside its edges, and Escape closes it. A click on Design chooses it. Enter, ArrowDown and Enter choose the same department as at shadcn, and typing "fin" chooses Finance.
- **Its name and description** are read as `combobox "Department"`, described by "Select your department or area of work." shadcn's has neither. A click on the label focuses it, which shadcn's doesn't.
- **Before its script runs**, and without one, the example shows a native select with the same name, description and departments.
- **The plans in the Radio example** take a press all around, and between two of them the nearer one wins. At shadcn, the later one does.
- **Choice cards** take a press anywhere inside, 3px from the edge too, and the arrow keys move between them, as at shadcn.
- **The payment forms** still send nothing and keep the card details on the page.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both. Pick ports nothing else uses, and check that each serves its own build:

```sh
PORT=<before port> node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=<after port> node --import remix/node-tsx apps/docs/preview.ts <after folder>
bun run parity:styles field label --remixcn http://localhost:<before port> --out <measured before>
bun run parity:styles field label --remixcn http://localhost:<after port> --out <measured after>
node docs/component-parity/batches/1499/field.ts --part records --measured-before <measured before> --measured-after <measured after> --out <scratch folder>
node docs/component-parity/batches/1499/field.ts --part live --before http://localhost:<before port> --after http://localhost:<after port> --out <scratch folder>
node docs/component-parity/batches/1499/field.ts --part radios --before http://localhost:<before port> --after http://localhost:<after port> --out <scratch folder>
node docs/component-parity/batches/1499/field.ts --part pictures --before http://localhost:<before port> --after http://localhost:<after port> --out <scratch folder>
```

The build before has its Select example under the name `FieldNativeSelects`. `field.ts` knows that. For `parity:styles`, put that name into `specs.ts` while it measures the build before.

`parity:styles` exits with 1 while the shared record is older than the page. All of them reach ui.shadcn.com, so no check lane runs them.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, decision 27, "Field's gaps" | 27 | The 21 it lists | Settled in [`resolved/1499.json`](../../resolved/1499.json) | [`live.md`](../../evidence/field/1499/live.md) | None |
| `outstanding.json`, decision 49 | 49 | field | Settled in [`resolved/1499.json`](../../resolved/1499.json) | [What a reader does with it](#what-a-reader-does-with-it) | None |
| `outstanding.json`, decision 23 | 23 | field, label | Settle it for both: neither has a Vega measure left | [The measured differences](#the-measured-differences) | None |
| `outstanding.json`, decision 17 | 17 | field | It lists no form control yet. Add `field` as a Keep of #1477: a native disabled checkbox takes no focus, with the reason in [The measured differences](#the-measured-differences) | [`records.md`](../../evidence/field/1499/records.md) | #1477 |
| `rows/247.json`: `field` | 23, 27, 49 | field | Keep it pending. Drop Field's Vega gaps and the Native Select example from `summary`. Add this evidence, and this change's pull request to `fix` | [Results](#results) | Rows 5, 8, 9 and 17: #1477 |
| `rows/247.json`: `checkbox`, `radio-group`, `switch`, `label` | 27 | checkbox, radio-group, switch, label | Drop Field's Vega gaps from `summary`, and add this evidence | [`live.md`](../../evidence/field/1499/live.md) | #1477 |
| `rows/253.json`: `input`, `textarea`, `input-otp` | 27 | input, textarea, input-otp | The same | [`live.md`](../../evidence/field/1499/live.md) | #1477 |
| `rows/251.json`: `dialog`, `drawer`, and `rows/251-dialog-drawer-sheet-sidebar.md` | 27 | dialog, drawer | The same. The forms in their popups lose the height Field's gaps added | [`live.md`](../../evidence/field/1499/live.md) | #1478 |
| `styles/field.json`, `style-reasons.json` | 153 | field, radio-group | Give `field-ff217`, `field-99ed5`, `field-ffd77` and the other plans' heights the reason #1500 has for Radio Group: two radios share their gap, so a press chooses the nearer one. Keep | [`radios.md`](../../evidence/field/1499/radios.md) | #1477 |
| `style-differences.md`, `styles/field.json`, `styles/label.json`, `style-reasons.json` | The 101 above | field, label | Compare again after the batch, with the results above. The reason `other-select` has no use left. Give a control that touches its label a reason of its own | [`records.md`](../../evidence/field/1499/records.md) | None |
| `prior-decisions.md`, rows 23, 27 and 49 | 23, 27, 49 | field and the 20 others of row 27 | Say that Field has Nova's gaps and its Select example shows Select since #1499 | [Results](#results) | None |
| `sweep-410.md`, the rows of Checkbox, Date Picker, Field, Radio Group, Switch and Textarea | 27, 49 | checkbox, date-picker, field, radio-group, switch, textarea | Drop Field's gaps, and Field's Native Select | [Results](#results) | None |
| `checkbox.md`, `radio-group.md`, `switch.md`, `input.md`, `textarea.md`, `input-otp.md`, `date-picker.md`, `dialog.md` | 27 | The same eight | Where they name #1499 as open, say it's done and link [`live.md`](../../evidence/field/1499/live.md) | [`live.md`](../../evidence/field/1499/live.md) | None |

`specs.ts` changes in this batch, by one name: the Select example's export is `FieldSelect` now, and the comparison looks it up by that name.
