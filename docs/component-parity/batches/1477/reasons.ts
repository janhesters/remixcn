// The components of #1477's family, and why each place that no kept record
// explains still differs on combined main.
import { unreviewed } from '../../style-records.ts'
import { kept as keptBy1518 } from '../1518/kept.ts'

/** Reasons that take the place of the recorded one, which left part of the difference out. */
export const revised = ['day-press']

export const family =
  'button button-group calendar checkbox combobox command date-picker field input input-group input-otp label native-select questionnaire radio-group select slider spinner switch textarea toggle toggle-group'.split(
    ' ',
  )

/** The pull request that made each issue's repair. */
export const repairs: Record<number, number> = {
  1482: 1552,
  1487: 1524,
  1488: 1567,
  1489: 1532,
  1490: 1526,
  1491: 1527,
  1492: 1570,
  1493: 1565,
  1494: 1559,
  1495: 1574,
  1496: 1579,
  1497: 1571,
  1498: 1555,
  1499: 1581,
  1500: 1529,
  1501: 1541,
  1502: 1531,
  1503: 1542,
  1504: 1566,
  1516: 1580,
  1517: 1583,
  1518: 1578,
  1533: 1564,
}

export interface Disposition {
  result: 'Keep' | 'No difference' | 'Pending'
  text: string
  /** Markdown, from the evidence folder. */
  evidence: string
}

const keep = (text: string, evidence: string): Disposition => ({ result: 'Keep', text, evidence })
const same = (text: string, evidence: string): Disposition => ({ result: 'No difference', text, evidence })
const page = (name: string, anchor: string) => `[Record](../../../${name}.md#${anchor})`

/** The reasons this comparison adds to the ones the records already hold. */
export const dispositions: Record<string, Disposition> = {
  'spinner-side': keep(
    "The tighter side is the spinner's, as With Icon has it on both sites. shadcn pads the text's side less here.",
    page('button', 'nova-measures-1490'),
  ),
  'group-pairs': same(
    'The comparison names a group by its first text, so it pairs the outer group of one site with the inner one of the other. Both draw 8px between the groups and none inside.',
    page('button-group', 'nova-measures-1490'),
  ),
  'translated-name': same(
    "The control is there on both sites. RemixCN's has a name in the example's own language, so the comparison doesn't find it by its English one.",
    '[Trials](decisions.md)',
  ),
  'label-in-target': same(
    "The control's own reach is shadcn's. At Nova's 8px gap it touches the control's own label, which the check then counts too. Clicks on the label and in the gap toggle the control on both sites.",
    '[Record](../../../batches/1499/README.md#the-measured-differences)',
  ),
  'native-disabled': keep(
    "RemixCN's disabled control is a native disabled input: it stays off without JavaScript, posts nothing and isn't a Tab stop. shadcn's takes the focus and does nothing.",
    '[Record](../../../batches/1499/README.md#the-measured-differences)',
  ),
  'error-text': keep(
    'The invalid example says what is wrong in text below the control, since a state cannot rest on color alone (decision 90).',
    page('checkbox', 'what-still-differs'),
  ),
  'field-padding': same(
    "The field is as tall as shadcn's and its text sits at the same height. The browser centers the text in it, so the padding above and below changes nothing.",
    '[Input](../../../input.md#what-still-differs), [Combobox](../../../combobox.md#nova-measures-1496), [Input Group](../../../input-group.md#nova-comparison)',
  ),
  'chevron-stop': keep(
    'Tab stops once, on the input. The arrow keys open the same list from there, so the chevron needs no stop of its own (decision 71).',
    '[Moves](../../combobox/1496/moves.md)',
  ),
  'form-value': keep(
    "shadcn renders a second, hidden input for the form. RemixCN's native select holds the value and works without JavaScript.",
    page('combobox', 'nova-measures-1496'),
  ),
  'pressed-chevron': keep(
    'The list opens as the mouse comes up, so the hover fill stays until then. With the list open, both chevrons look the same.',
    page('combobox', 'nova-measures-1496'),
  ),
  'named-control': same(
    "The control is there on both sites. RemixCN's has a name, so the comparison doesn't find it as an unnamed one.",
    page('combobox', 'nova-measures-1496'),
  ),
  'last-pixel': same(
    "Both boxes are 312px tall. RemixCN's list fills the box to its last pixel, and shadcn's ends with its content, 1px earlier.",
    page('command', 'what-stays-different'),
  ),
  'hidden-check': same(
    'shadcn puts a hidden check mark in every command, which the comparison counts as an icon. Both lists show the same six icons.',
    page('command', 'what-the-records-missed'),
  ),
  'heading-text': same(
    "The heading is there on both sites, 28px tall. RemixCN draws it from the group's label, so the comparison doesn't find an element for it.",
    page('command', 'what-the-records-missed'),
  ),
  'one-run': same(
    "shadcn's page answered another way in this one run. In the recorded one it did what RemixCN does: the dialog closed, and the tapped thumb kept the focus. Pages settle at the machine's speed.",
    '[Recorded comparison](../../../style-differences-reference.md)',
  ),
  'written-field': keep(
    "RemixCN's date button says that its calendar is open, and Escape or a press outside takes the focus back to the text field it belongs to, so the reader goes on typing (rows 104 and 151).",
    page('date-picker', 'what-still-differs'),
  ),
  'example-name': same(
    "The example is there, as `DatePickerNaturalLanguage`. The shared comparison doesn't look it up under that name yet, so #1504's own script compares it.",
    '[Natural Language](../../../batches/1477/README.md#date-pickers-natural-language)',
  ),
  'text-color': same(
    "The fill under the pointer is shadcn's. The text is the Neutral theme's near-black, and shadcn's docs page paints its own black (row 8).",
    page('date-picker', 'what-still-differs'),
  ),
  'toggle-border': keep(
    'A toggle without a visible border has a clear 1px one inside the same size. An invalid toggle and forced colors draw it, and nothing moves. The pixels are the same at rest.',
    page('toggle', 'nova-measures-1498'),
  ),
  'day-press': {
    result: 'Pending',
    text: "A day moves down 1px while it's pressed at shadcn, as every button does on both sites. RemixCN's days don't. The recorded comparison kept these rows for the focus ring alone, which shadcn also shows on a press (row 5).",
    evidence: '[#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner. Proposed: Fix',
  },
  'other-today': same(
    "The two pages mark different days as today: shadcn's the 15th, when its server rendered, and RemixCN's the capture's own 22nd. With one today on both, they match.",
    page('calendar', 'what-changed'),
  ),
  'bold-today': keep(
    'Today shows by its bold number too, not by its fill alone (row 102).',
    page('calendar', 'what-still-differs'),
  ),
  'last-arrow': keep(
    "The arrow keeps its Tab stop at the last month, so a keyboard reader who gets there keeps the focus. shadcn's leaves the Tab order (row 102).",
    page('calendar', 'what-still-differs'),
  ),
  'picked-hover': keep(
    "A picked day keeps its fill under the pointer in dark, so a click shows at once that it picked the day. shadcn's turns to the faint fill of any other day (row 102).",
    page('calendar', 'what-still-differs'),
  ),
  'persian-name': same(
    "The example is there, as `CalendarPersian`. The shared comparison doesn't look it up under that name yet, so #1503's own script compared it.",
    page('calendar', 'persian-calendar'),
  ),
  'chosen-weight': keep(
    "One weight stays chosen in Custom, so a press on it changes nothing, and Tab lands on it. shadcn's can be released, which leaves its hint without a weight (row 83).",
    page('toggle-group', 'nova-measures-1498'),
  ),
  'group-wrap': keep(
    "On the phone, Custom's four 64px squares need 280px and the example has 260px. RemixCN's group wraps onto a second row. shadcn's runs 20px past the example. A group that wraps still fits a narrower window or larger text.",
    '[Source](../../../../../registry/lib/toggle-group-mixins.ts)',
  ),
  'arabic-height': same(
    "The toggles are the same 28px. shadcn's page loads an Arabic font whose letters reach 2px above the box, and a press there counts too. RemixCN loads no font (row 9).",
    page('toggle', 'nova-measures-1498'),
  ),
  'taller-font': keep(
    "shadcn's docs font, Geist, has a taller line than Inter, so a part as tall as its text is 1 to 3px taller there. In one font both sites measure the same (row 9).",
    '[Input OTP](../../../input-otp.md#what-stays-different), [Input Group](../../../input-group.md#what-changed)',
  ),
  'code-width': keep(
    "shadcn's right-to-left code stretches its clear input over the whole field, past its six slots. RemixCN's ends with the slots, as every other code does on both sites. The slots take the same presses.",
    page('input-otp', 'nova-comparison'),
  ),
  'font-wrap': same(
    'One line of text wraps on one site and not on the other, since the docs pages load different fonts (row 9). In one font the parts are equally tall.',
    '[Record](../../../batches/1499/README.md#the-measured-differences), [Questionnaire](../../../questionnaire.md#what-stays-different)',
  ),
  'select-padding': keep(
    'The trigger is 32px tall on both sites and its text starts at the same place. RemixCN keeps the end free for the chevron it draws itself, and lets a long value or large text wrap.',
    page('select', 'nova-measures-1494'),
  ),
  'item-gap': same(
    "An icon is 8px from its text on both sites. shadcn's 6px is the room before the check, which sits outside the row.",
    page('select', 'nova-measures-1494'),
  ),
  'radio-gap': keep(
    'Two radios share the gap between them, so a press chooses the nearer one. At shadcn the later one wins, which 4 of 22 presses show.',
    '[Every pixel](../../field/1499/radios.md)',
  ),
  'group-title': keep(
    "RemixCN's group titles are legends, which name their group. shadcn's are labels that name nothing. They look the same.",
    '[Record](../../../batches/1499/README.md#the-measured-differences)',
  ),
  'group-name': same(
    'The comparison pairs a group by its first text, which holds other words on the two sites, so it pairs other groups. The groups look the same.',
    page('input-group', 'what-stays-different'),
  ),
  'info-button': keep(
    "RemixCN's info button is the popover's own trigger, so it's one Tab stop with one name. shadcn's is a button inside another.",
    page('input-group', 'the-info-button-and-the-growing-field'),
  ),
  'choice-cursor': {
    result: 'Pending',
    text: "Over a choice, both sites show the hand. Over the radio or checkbox inside it, RemixCN shows the arrow, since the control is the browser's own. shadcn's clear input covers the whole choice, so the hand stays. [#1490](https://github.com/janhesters/remixcn/issues/1490) owned the row, but settled only Button's cursors.",
    evidence: '[#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner. Proposed: Fix',
  },
  'addon-end': keep(
    "An addon with a button or key ends inside the group. shadcn's reaches past the edge, where it would take presses from a neighbor and make a flush container scroll sideways. The button sits in the same place.",
    page('input-group', 'what-stays-different'),
  ),
  'native-enter': keep(
    "RemixCN's switch is a native checkbox, which Space toggles and whose Enter sends its form, as in every form on the web. That's part of the native inputs that decision 48 keeps.",
    '[Decision 48](../../../prior-decisions.md#decisions)',
  ),
  'invalid-border': {
    result: 'Pending',
    text: "An invalid Select shows the plain border while it's pressed, and while a highlighted option has the keys. shadcn's stays red. The rules that hide the focus ring in `registry/lib/select-mixins.tsx` set the border back too, and win over the invalid one.",
    evidence: '[#1547](https://github.com/janhesters/remixcn/issues/1547) gives it an owner. Proposed: Fix',
  },
  'slider-reach': same(
    "The thumb is taken up to 13px off its middle on both sites, in every direction. RemixCN's slider takes the pointer for its thumbs, so the comparison, which reads the element under the pointer, sees only the thumb's own 12px.",
    page('slider', 'what-changed'),
  ),
  'native-thumb': same(
    "The native input draws the thumb, so there's no element for it. Its painted pixels match.",
    page('slider', 'the-recorded-catalog-comparison'),
  ),
  'link-box': same(
    "The link's box is 21.5px tall and holds the room for presses itself, so none lies beyond it. shadcn's is 18.5px, with 2px beyond.",
    '[Record](../../../batches/1499/README.md#the-measured-differences)',
  ),
  'equal-shares': keep(
    "In a row, the text and the control get equal shares, so the controls of several rows line up. shadcn's input takes what the text leaves.",
    '[Record](../../../batches/1499/README.md#other-readings)',
  ),
  'card-edge': keep(
    "Card's edge is a 1px border, which forced colors keep and which adds 2px to its height. shadcn's is a ring that takes no room (row 10).",
    page('questionnaire', 'what-stays-different'),
  ),
  'view-code-pointer': {
    result: 'Pending',
    text: "The hand shows over View Code, and shadcn's keeps the default cursor. In RemixCN the whole folded code opens on a press, and the hand shows where. No recorded decision keeps it, and [#1482](https://github.com/janhesters/remixcn/issues/1482), which owned the row, is closed.",
    evidence: '[#1547](https://github.com/janhesters/remixcn/issues/1547) settles it. Proposed: Keep',
  },
  'docs-page-1518': keep(
    "Equal to the eye, larger to press, or a value the two pages can't share. #1518's record gives the reason of each row.",
    '[#1518’s record](../../docs-pages/1518/dispositions.json)',
  ),
  'code-frame': same(
    "The line, corners and fill of the open code sit on another element: shadcn's code box, RemixCN's disclosure around it. The preview's 40px sit on the box itself instead of one inside it. The frames look the same.",
    '[Frames](../../../frames.md)',
  ),
  'copy-button': keep(
    "The button is 28 by 28px on both sites. RemixCN's keeps a transparent border for forced colors, moves 1px while it's pressed, as its other buttons do, and takes the Neutral theme's colors.",
    '[Frames](../../../frames.md#what-stays-different)',
  ),
  'code-colors': keep(
    "RemixCN colors its own source, which starts with other words than shadcn's, so the first colored piece is another one.",
    '[Frames](../../../frames.md#what-stays-different)',
  ),
}

export interface Row {
  id: string
  where: string
  property: string
  shadcn: string
  remixcn: string
}
type Rule = [reason: string, matches: (row: Row, component: string) => boolean]

const px = (text: string) => (text.match(/-?[\d.]+(?=px)/g) ?? []).map(Number)
const reaches = ({ property, shadcn, remixcn }: Row) => {
  let [left, right] = [px(shadcn), px(remixcn)]
  return (
    property.startsWith('target') && left.length === right.length && left.every((value, side) => right[side] >= value)
  )
}
/** How much farther than shadcn's a press reaches, at most on one side. */
const extra = ({ shadcn, remixcn }: Row) => Math.max(...px(remixcn).map((value, side) => value - px(shadcn)[side]))
const isOff = (text: string) => /^(takes no focus|not there)$/.test(text)

/** The rows of one component whose record already gives the reason, by ID. */
const ids = (list: string) => {
  let cut = list.split(' ')[0].lastIndexOf('-') + 1
  let named = list
    .slice(cut)
    .split(' ')
    .map((id) => list.slice(0, cut) + id)
  return ({ id }: Row) => named.includes(id)
}

const rules: Rule[] = [
  [
    'day-press',
    ({ property, shadcn, remixcn }, on) =>
      on === 'calendar' && property === 'pressed' && shadcn.endsWith('translate 0px 1px') && remixcn === 'no change',
  ],
  ['persian-name', ids('calendar-6ecf3')],
  ['last-arrow', ids('calendar-52099 baba5')],
  ['picked-hover', ids('calendar-6fcff cb0aa 9ceb5')],
  ['bold-today', ({ property }, on) => on === 'calendar' && property === 'font-weight'],
  [
    'other-today',
    ({ where, property }, on) =>
      on === 'calendar' &&
      /day: (15|22)\b|December (15th|22nd)|ديسمبر (15|22)/.test(where) &&
      /^(color|background-color|hover)$/.test(property),
  ],
  // The names the recorded comparison gives the same behavior in Calendar's other examples.
  [
    'month-number',
    ({ where, shadcn, remixcn }, on) =>
      on === 'calendar' && where.includes('Choose the Month') && shadcn.replace('value 11', 'value 12') === remixcn,
  ],
  ['content', ({ property }, on) => on === 'calendar' && property === 'label'],
  ['docs-tokens', ({ property }, on) => on === 'calendar' && property === 'hover'],
  ['day-keys', ({ property }, on) => on === 'calendar' && property.startsWith('Arrow')],
  [
    'day-kept',
    ({ property, remixcn }, on) =>
      on === 'calendar' && /click|tap|Space|Enter/.test(property) && remixcn.endsWith('focus on itself'),
  ],
  ['translated-name', ids('field-866b1')],
  ['group-wrap', ids('toggle-group-e3e04')],
  [
    'chosen-weight',
    ({ where, property }, on) =>
      on === 'toggle-group' &&
      where.startsWith('Custom ·') &&
      (property === 'focus order' || /click|tap|Space|Enter/.test(property)),
  ],
  ['arabic-height', ids('toggle-2c839')],
  [
    'toggle-border',
    ({ property, shadcn, remixcn }, on) =>
      on.startsWith('toggle') && property === 'padding' && shadcn === '0px 10px' && remixcn === '0px 9px',
  ],
  ['link-box', ids('field-12b6f')],
  ['equal-shares', ids('field-c1728')],
  ['card-edge', ids('questionnaire-81591 60a2c')],
  ['docs-tokens', ({ property, shadcn }) => property === 'hover' && shadcn === 'background-color rgb(229, 229, 229)'],
  ['spinner-side', ({ where, property }) => property === 'padding' && where === 'Spinner · button: Downloading'],
  [
    'button-padding',
    ({ property, shadcn, remixcn }) => property === 'padding' && remixcn === shadcn.replace(/^0px/, '1px'),
  ],
  [
    'group-pairs',
    ({ where, property }, on) => on === 'button-group' && property === 'gap' && where.startsWith('Select · group'),
  ],
  ['translated-name', ({ where }, on) => on === 'button-group' && where === 'RTL · back button: #1'],
  ['tooltip-timing', ({ property, shadcn, remixcn }) => property === 'Enter' && remixcn === `closes, ${shadcn}`],
  [
    'active-option',
    ({ shadcn, remixcn }) => shadcn === 'opens; focus on the popup' && /^opens; focus on (?!the popup)/.test(remixcn),
  ],
  [
    'native-disabled',
    ({ remixcn }, on) => ['checkbox', 'field', 'label', 'radio-group', 'switch'].includes(on) && isOff(remixcn),
  ],
  [
    'label-in-target',
    (row, on) =>
      ['checkbox', 'field', 'label', 'radio-group', 'switch'].includes(on) && reaches(row) && extra(row) > 20,
  ],
  [
    'focus-outline',
    ({ where, property, shadcn, remixcn }) =>
      (property === 'focus ring' && remixcn.startsWith('outline 2px') && /^(shadow|outline 1px auto)/.test(shadcn)) ||
      (property === 'box-shadow' &&
        where.startsWith('focus · ') &&
        remixcn === 'none' &&
        shadcn.endsWith('0px 0px 0px 3px')),
  ],
  [
    'hairline-height',
    ({ where, property, shadcn, remixcn }) =>
      property === 'height' && /popup|content/.test(where) && px(remixcn)[0] - px(shadcn)[0] === 2,
  ],
  [
    'field-padding',
    ({ where, property, shadcn, remixcn }, on) =>
      property === 'padding' &&
      on !== 'textarea' &&
      /input|textbox|control/.test(where) &&
      (remixcn.replaceAll(/\b[04]px /g, '') === shadcn.replaceAll(/\b[04]px /g, '') || remixcn === `${shadcn} 0px`),
  ],
  ['chevron-stop', ({ property }, on) => on === 'combobox' && property === 'focus order'],
  [
    'form-value',
    ({ property, where, remixcn }, on) =>
      on === 'combobox' && property === 'presence' && where.includes('input: #2') && remixcn === 'missing',
  ],
  [
    'named-control',
    ({ property, where, remixcn }) =>
      property === 'presence' && where.includes('control: unnamed') && remixcn === 'missing',
  ],
  [
    'pressed-chevron',
    ({ property, where }, on) => on === 'combobox' && property === 'pressed' && where.includes('control: unnamed'),
  ],
  [
    'disabled-reach',
    ({ property, where, shadcn }) => property.startsWith('target') && shadcn === 'not there' && /disabled/i.test(where),
  ],
  ['docs-text-size', ({ where, property }, on) => on === 'command' && property === 'font-size' && /icon/i.test(where)],
  ['last-pixel', ({ where, property }, on) => on === 'command' && property === 'height' && /list/.test(where)],
  ['hidden-check', ({ where, property }, on) => on === 'command' && property === 'presence' && /itemIcon/.test(where)],
  ['heading-text', ({ where }, on) => on === 'command' && /heading/.test(where)],
  [
    'one-run',
    ({ where, property, shadcn }, on) =>
      on === 'command' && /outside/.test(property + where) && shadcn.startsWith('nothing; focus on nothing'),
  ],
  [
    'button-padding',
    ({ where, property }, on) =>
      on === 'date-picker' && property === 'padding' && where === 'Range Picker · trigger: #1',
  ],
  [
    'written-field',
    ({ where, property }, on) =>
      on === 'date-picker' && where === 'Input · control: Select date' && /click|tap|Space|Enter/.test(property),
  ],
  [
    'text-color',
    ({ where, property }, on) => on === 'date-picker' && property === 'hover' && where.startsWith('Input'),
  ],
  ['example-name', ({ where }, on) => on === 'date-picker' && where === 'Natural Language Picker · example'],
  [
    'taller-font',
    ({ where, property }, on) =>
      on === 'input-otp' && /^target (height|beyond)/.test(property) && /Contact support|no longer/.test(where),
  ],
  [
    'code-width',
    ({ where, property }, on) => on === 'input-otp' && property === 'target width' && where.startsWith('RTL'),
  ],
  ['font-wrap', ids('field-154cd 4fe2f 3d3b5 cd294 be762 78af3 1e47b 8a2ea 1a67a 5e89a c5eea')],
  ['font-wrap', ids('questionnaire-bfcc0 15c70 72bdd d3fb6')],
  ['select-padding', ids('select-dfa97 ce17e')],
  ['select-padding', ids('field-f5a0e 892ea')],
  ['item-gap', ids('select-f8cfa')],
  ['radio-gap', ids('field-bcdd9 052fd ff217 99ed5 ffd77')],
  ['group-title', ids('field-bb64c')],
  ['active-option', ids('field-9580b c46c3 7bd99 79405 9a1f4 bd4ec 12ec2')],
  ['info-button', ids('input-group-b40f6 2e5e0')],
  ['group-name', ids('input-group-b9717 f6c5e 09158')],
  ['choice-cursor', ({ property }, on) => on === 'questionnaire' && property === 'cursor'],
  [
    'addon-end',
    ({ where, property }, on) => on === 'input-group' && property === 'padding' && where.includes('· addon'),
  ],
  [
    'taller-font',
    ({ where, property }, on) =>
      on === 'input-group' && property === 'height' && /^block-(start|end) · (group|control)/.test(where),
  ],
  ['disabled-reach', ids('questionnaire-57eb3')],
  ['font', ({ property, shadcn, remixcn }) => property === 'font-family' && shadcn === 'Geist' && remixcn === 'Inter'],
  [
    'font-wrap',
    ({ where, property }, on) => on === 'questionnaire' && property === 'height' && where === 'Card · description: #1',
  ],
  ['native-enter', ({ property, shadcn }) => property === 'Enter' && /^now (un)?checked/.test(shadcn)],
  [
    'select-padding',
    ({ where, property }, on) =>
      ['select', 'field'].includes(on) && property === 'padding' && /trigger|select:/.test(where),
  ],
  [
    'invalid-border',
    ({ where, property }, on) => on === 'select' && property === 'pressed' && where.startsWith('Invalid ·'),
  ],
  ['native-thumb', ({ where, property }, on) => on === 'slider' && property === 'presence' && where.endsWith('thumb')],
  ['slider-reach', ({ property }, on) => on === 'slider' && property.startsWith('target')],
  [
    'one-run',
    ({ property, shadcn, remixcn }) =>
      property === 'tap' && shadcn === 'nothing; focus on nothing' && remixcn === 'nothing; focus on itself',
  ],
  [
    'group-title',
    ({ where, property }, on) => on === 'field' && property === 'presence' && where.startsWith('Field Group · label'),
  ],
  [
    'font-wrap',
    ({ where, property }, on) =>
      on === 'field' && property === 'height' && /· (label|description|field): #1/.test(where),
  ],
  [
    'disabled-reach',
    ({ where, property }, on) => on === 'spinner' && property.startsWith('target') && where.startsWith('Input Group ·'),
  ],
  [
    'slider-reach',
    ({ where, property }, on) => on === 'field' && property.startsWith('target') && where.startsWith('Slider ·'),
  ],
  ['larger-target', reaches],
  ['radio-gap', ({ property }, on) => ['radio-group', 'field'].includes(on) && property.startsWith('target')],
  [
    'docs-tokens',
    ({ property, shadcn, remixcn }) =>
      /color/.test(property) && shadcn === 'rgb(0, 0, 0)' && /^rgb\((10, 10, 10|23, 23, 23)\)$/.test(remixcn),
  ],
  ['error-text', ({ where, property }) => property === 'height' && where.startsWith('Invalid State · root')],
]

export const reasonFor = (component: string, row: Row): string =>
  rules.find(([, matches]) => matches(row, component))?.[0] ?? unreviewed

const docsRows: Record<string, string> = {
  'docs-tokens': '0fe11',
  'copy-button': '39019 2b27e a5b37 3d52c 4e547',
  'code-frame': 'f0b44 1a4dd c106e 169a0 46e84 475e9 b7a01 d06ab f841b 697be',
  'code-colors': 'c262c 3bbcd 5340b f47ff',
  'view-code-pointer': '367fe',
}
const docsReasons = new Map([
  ...keptBy1518.flatMap(({ ids }) => ids.map((id) => [id, 'docs-page-1518'] as const)),
  ...Object.entries(docsRows).flatMap(([reason, ids]) =>
    ids.split(' ').map((id) => [`docs-pages-${id}`, reason] as const),
  ),
])

/** The reason of a row of the docs pages, by its recorded ID. */
export const docsReasonOf = (id: string): string => docsReasons.get(id) ?? unreviewed

type SettingRow = { where: string[]; property: string; shadcn: string; remixcn: string }

/** Why a value differs only for readers who ask for more contrast, or only in forced colors. */
export function settingReasonOf(setting: string, row: SettingRow): string | undefined {
  let { where, property, shadcn, remixcn } = row
  let every = (kind: RegExp) => where.every((place) => kind.test(place))
  if (property === 'outline' && shadcn === 'none' && every(/^focus|open/))
    return 'Focus is an outline in RemixCN. It stays in forced colors, where shadcn’s shadow is dropped, and gets stronger with more contrast.'
  if (setting === 'more contrast')
    return /color|outline|shadow|fill|background-image/.test(property)
      ? 'RemixCN takes its stronger colors for readers who ask for more contrast: 3:1 for borders and focus, 4.5:1 for text. shadcn’s stay as they are.'
      : undefined
  if (
    every(/^(rest|focus) · mark$/) ||
    (every(/ · (control|checkbox|checked|disabled)$/) && property.startsWith('border'))
  )
    return 'In forced colors, RemixCN hands the checkbox back to the browser, which draws its box and its mark in the reader’s own colors.'
  if (property === 'outline' && shadcn.startsWith('2px solid') && every(/item|option|command|day|focused/))
    return 'In forced colors, shadcn outlines every item of a list. RemixCN outlines only the current one, inside its edge.'
  if (property === 'outline' && shadcn.startsWith('2px solid') && every(/ · (input|popup)$/))
    return 'shadcn hides this outline with a clear color, which forced colors turn solid, so it shows at rest and focused alike. RemixCN draws the focus around the whole search field, and a popup’s edge as its border.'
  if (every(/ · dropdown$/) && /^(border|outline)/.test(property))
    return 'The month and year selects are native selects over the visible label. In forced colors, RemixCN’s have a border and its own focus outline, where shadcn’s show no edge at rest and the browser’s thin outline (row 148).'
  if (property === 'background-image' && every(/ · select$/))
    return 'Forced colors drop RemixCN’s drawn chevron, so the browser shows its own arrow in the reader’s own colors.'
  if (every(/ · (track|range|thumb)$/) && /^(height|border|background-color)/.test(property))
    return 'Forced colors replace fills. RemixCN draws the slider’s track and the switch’s thumb as borders and the slider’s range in the highlight color, so the value and the state still show.'
  if (every(/ · icon$/) && /^(height|border)/.test(property))
    return 'In forced colors, RemixCN draws its chevrons as border lines, which take the reader’s own color.'
  if (remixcn === 'not there' && every(/ · trigger$/))
    return 'Combobox’s chevron takes no focus of its own (decision 71), so it has no focused look to compare.'
  if (property === 'border-color' && every(/^open · previous$/))
    return 'Opening a calendar focuses the picked day or today in RemixCN, and the previous arrow at shadcn (decision 104).'
  if (/^border-|background-color/.test(property) && every(/separator|popup|content/))
    return 'RemixCN draws the edge as a border, which takes the reader’s own color. shadcn’s shadow edge is dropped, and its filled line fades into the page.'
  return undefined
}
