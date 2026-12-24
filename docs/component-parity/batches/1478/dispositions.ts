// Says where each row of style-differences.md about the overlay, disclosure
// and navigation family stands now (#1478): what `parity:styles` measured of
// both live sites, beside the recorded difference, and what becomes of it. It
// changes no record. --out writes rows.json and rows.md.
//
// Usage: node docs/component-parity/batches/1478/dispositions.ts --from <folder of parity:styles --out> [--ref <commit>] [--out <folder>]
// Without --out, it prints the totals and what still needs a disposition, which it does with --out too.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { styleSpecs } from '../../style-specs.ts'
import {
  alignSides,
  checkCandidate,
  flatten,
  readRecords,
  reasonOf,
  refreshRecord,
  sameValue,
  unreviewed,
} from '../../style-records.ts'
import type { Difference, StyleRecord } from '../../style-records.ts'
import { recommendationOf, rowId, ticketOf } from '../../style-table.ts'
import type { ComponentCapture } from '../../styles.ts'

const { values } = parseArgs({
  options: { from: { type: 'string' }, out: { type: 'string' }, ref: { type: 'string', default: 'cc7b3a12b' } },
})
const from = resolve(values.from!)
const family =
  'accordion alert-dialog breadcrumb collapsible context-menu dialog drawer dropdown-menu hover-card menubar navigation-menu pagination popover scroll-area sheet sidebar tabs toast tooltip'.split(
    ' ',
  )

export interface Row {
  id: string
  component: string
  recommendation: 'fix' | 'keep'
  status: string
  /** The issues that repaired a Fix, or will. */
  repairs: number[]
  /** Why the record keeps or fixes it, and the rows of prior-decisions.md it names. */
  text: string
  decisions: number[]
  property: string
  at: string[]
  was: [shadcn: string, remixcn: string]
  cells: number
  matching: number
  /** What still differs, as "shadcn → RemixCN", with its number of cells. */
  left: Record<string, number>
  now: 'matches' | 'same difference' | 'partly' | 'another difference' | 'not measured'
}

/** Every measured cell an exception covers: an impossible expected value makes the check report them all. */
function cellsOf(record: StyleRecord, row: Difference, remixcn: ComponentCapture) {
  let probe = { ...record, differences: [{ ...row, remixcn: '\u0000' }] }
  return checkCandidate(probe, remixcn.styles).filter(
    (finding) => finding.kind === 'converged' || (finding.kind === 'changed' && finding.expected === '\u0000'),
  )
}

/**
 * The repairs #1478's brief assigned after the record was written, where they
 * aren't the record's own owner. Dialog's height had three parts.
 */
const assigned: [repairs: number[], ids: string][] = [
  [[1491], 'dialog-b27f8 popover-b27f8 sheet-b27f8 collapsible-0c3de collapsible-de37c'],
  [[1543, 1499, 1491], 'dialog-7af5b dialog-dc674'],
  [[1544], 'breadcrumb-e7cde'],
  [
    [1545],
    'pagination-274eb pagination-427f7 pagination-49954 pagination-5ab2e pagination-66ca2 pagination-7a959 pagination-815f1 pagination-95230 pagination-97d0c pagination-9a36f pagination-9c958 pagination-af486 pagination-b5369 pagination-e3301 pagination-f2cc1 pagination-ff1ad',
  ],
  [[1590], 'pagination-8f755'],
]
const repairs = new Map(assigned.flatMap(([numbers, ids]) => ids.split(' ').map((id) => [id, numbers] as const)))

const records = new Map(readRecords().map((record) => [record.component, record]))
export const rows: Row[] = []
export const fresh: { component: string; difference: Difference }[] = []
const missing: string[] = []
const failures: string[] = []
for (let component of family) {
  let [shadcn, remixcn] = (['shadcn', 'remixcn'] as const).map((side) => {
    let file = join(from, `${component}.${side}.json`)
    return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as ComponentCapture) : null
  })
  let record = records.get(component)
  if (!shadcn || !remixcn || !record || !styleSpecs.some(({ name }) => name === component)) {
    missing.push(component)
    continue
  }
  failures.push(...shadcn.failures, ...remixcn.failures)
  let live = flatten(alignSides(shadcn.styles, remixcn.styles)[0])
  for (let difference of record.differences) {
    let reason = reasonOf(record, difference.reason)!
    let cells = cellsOf(record, difference, remixcn)
    let matching = 0
    let left: Record<string, number> = {}
    for (let finding of cells) {
      if (!('measured' in finding)) continue
      let reference = live.get(finding.cell)?.value ?? difference.shadcn
      if (sameValue(difference.property, reference, finding.measured)) matching++
      else {
        let pair = `${reference} → ${finding.measured}`
        left[pair] = (left[pair] ?? 0) + 1
      }
    }
    let same = left[`${difference.shadcn} → ${difference.remixcn}`] ?? 0
    let id = rowId(component, difference)
    let recommendation = recommendationOf(reason)
    let ticket = ticketOf(component, reason)
    rows.push({
      id,
      component,
      recommendation,
      status: reason.status,
      repairs: recommendation === 'fix' ? (repairs.get(id) ?? (ticket ? [ticket] : [])) : [],
      text: reason.text,
      decisions: reason.decisions ?? [],
      property: difference.property,
      at: difference.at,
      was: [difference.shadcn, difference.remixcn],
      cells: cells.length,
      matching,
      left,
      now: !cells.length
        ? 'not measured'
        : matching === cells.length
          ? 'matches'
          : same === cells.length
            ? 'same difference'
            : matching
              ? 'partly'
              : 'another difference',
    })
  }
  let next = refreshRecord(record, record, shadcn.styles, remixcn.styles)
  for (let difference of next.differences) if (difference.reason === unreviewed) fresh.push({ component, difference })
}

const issue = (number: number) => `[#${number}](https://github.com/janhesters/remixcn/issues/${number})`
const page = (file: string, text: string) => `[${text}](../../../${file})`
const decisions = (numbers: number[]) =>
  numbers.length
    ? `${page('prior-decisions.md#decisions', numbers.length > 1 ? 'rows' : 'row')} ${numbers.join(', ')}`
    : ''

/** What becomes of a recorded Fix that still measures a difference. */
const settled: [ids: string[], disposition: string, why: string][] = [
  [
    ['accordion-be82f', 'accordion-c0179'],
    'Fixed, then kept',
    `The disabled question takes focus now, as at shadcn. Its focus is an outline, ${decisions([5])}`,
  ],
  [
    ['accordion-a13f2', 'accordion-99b80'],
    'Kept',
    `The same padding, text size and line height. Inter is wider than Geist, so the answer takes one more line, ${decisions([9])}`,
  ],
  [
    ['accordion-846f3'],
    'Fixed',
    `The trigger draws the 16px chevron in its \`::after\`, which the capture can't read. ${page('accordion.md#nova-comparison', 'Measured by hand')}`,
  ],
  [
    ['accordion-069d7', 'accordion-bcff2'],
    'Kept',
    `Both previews are 260px wide now (${issue(1482)}). Other questions wrap in Inter, which leaves room for the chevron, ${decisions([9, 54])}`,
  ],
  [
    ['collapsible-7858c'],
    'Kept',
    `The buttons show the default cursor now. The File Tree's files are links, which keep the pointer. ${page('collapsible.md#what-still-differs', 'Collapsible')}`,
  ],
  [
    ['dropdown-menu-7af5b', 'dropdown-menu-dc674'],
    'Kept',
    `The menu takes the room its trigger's place on the page leaves. With the same room it's 2px taller, for its border, ${decisions([10])}. ${page('dropdown-menu.md#nova-comparison', 'Dropdown Menu')}`,
  ],
  [
    ['hover-card-317da', 'menubar-317da', 'popover-317da'],
    'Kept',
    `Only the 1px border on each side is left, ${decisions([10])}`,
  ],
  [
    ['menubar-70aa5'],
    'Kept',
    `The label takes one line, as it did on shadcn's page at 1280. At 390 shadcn's Arabic web font is too wide for one line, ${decisions([9])}`,
  ],
  [['navigation-menu-6cfec'], 'Kept', `The same shadow. Its color comes from the text color, ${decisions([8])}`],
  [
    ['pagination-274eb', 'pagination-af486', 'pagination-ff1ad', 'pagination-427f7', 'pagination-5ab2e'],
    'Kept',
    `The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, ${decisions([70])}`,
  ],
  [
    ['pagination-97d0c', 'pagination-e3301'],
    'Kept',
    `The example shows Select now. The focus stays on the control, ${decisions([70])}`,
  ],
  [
    ['pagination-7a959', 'pagination-f08dd'],
    'Kept',
    `The demo starts on its first page, so the link to the previous one is off: Tab skips it and it shows the default cursor. ${page('pagination.md#findings', 'Pagination')}`,
  ],
  [
    ['pagination-8f755'],
    'Open',
    `The capture finds no matching part in RemixCN's list. ${page('evidence/family/1478/family.md', 'Measured on both sites')}: 35.08px → 39px on a phone, in light and dark. Finding 6 of ${page('batches/1478/README.md#what-needs-a-repair', 'this batch')}`,
  ],
  [
    ['sidebar-abfda', 'sidebar-dc557', 'sidebar-9a940', 'sidebar-ebb99'],
    'Kept',
    `The capture reads the account's initials, which stand where shadcn has a photo, ${decisions([111])}. The name and address match. ${page('batches/1507/shared-records.md', 'Batch 1507')}`,
  ],
  [
    ['sidebar-6010b'],
    'Kept',
    `Rows are 32px tall on both. The smaller padding lets a long label wrap inside its row, ${decisions([89])}`,
  ],
  [
    ['sidebar-62dc7'],
    'Fixed',
    `Both paint rgb(38, 38, 38) at 50% behind rgb(250, 250, 250) text. shadcn's text changes to that color on hover, RemixCN's has it at rest. ${page('batches/1507/shared-records.md', 'Batch 1507')}`,
  ],
  [
    ['tabs-afab7', 'tabs-c9330', 'tabs-bd9d9'],
    'Kept',
    `The Card in the panel draws its edge as a 1px border on each side, ${decisions([10])}. ${page('batches/1536/README.md', 'Card')}`,
  ],
  [
    ['tabs-2f4af'],
    'Kept',
    `The Card's border takes 2px, and the list's second line on a phone 24px. The list wraps so that every tab stays inside a narrow box. shadcn's is 305px wide in its 260px box`,
  ],
  [['tabs-b628e'], 'Fixed', 'A press works 3px before the tab, as at shadcn, and 4px after it too'],
  [
    ['tabs-f7d2a', 'tabs-0c81e'],
    'Fixed, then kept',
    `The disabled tab takes focus now, as at shadcn. Its focus is an outline, ${decisions([5])}`,
  ],
  [
    ['tooltip-7e969'],
    'Kept',
    `Tab reaches the disabled button, so the keyboard can read its tooltip, ${decisions([81])}`,
  ],
]
settled.push([
  ['dialog-7af5b', 'dialog-dc674'],
  'Fixed',
  `Both sites measure the same. The edge was 2px of it (${issue(1543)}), Field's gaps 16px (${issue(1499)}) and the inputs 8px (${issue(1491)}). ${page('dialog.md#where-the-forms-height-comes-from', 'Dialog')}`,
])
const settlement = new Map(settled.flatMap(([ids, what, why]) => ids.map((id) => [id, { what, why }] as const)))

/** Why a difference has no recorded reason yet. The first rule that fits names it. */
const notes: [fits: (component: string, difference: Difference) => boolean, disposition: string, why: string][] = [
  [
    (_, { property }) => property === 'font-size',
    'Kept',
    `The box inherits the docs page's size and holds no text of its own, ${decisions([40])}`,
  ],
  [
    (component, { property }) => component === 'alert-dialog' && property === 'background-color',
    'Nothing differs',
    'Read while the tap that opened the dialog still changed the color. At rest both are white in light and 4.5% white in dark',
  ],
  [
    (component, { at }) => component === 'accordion' && at[0]!.startsWith('Disabled') && !at[0]!.includes('trigger'),
    'Kept',
    `The disabled question takes focus and a press now, as at shadcn. Its focus is an outline and its text wraps in Inter, ${decisions([5, 9])}`,
  ],
  [
    (component, { property }) => component === 'accordion' && property === 'padding',
    'Kept',
    "The panel has the padding shadcn's gives to the box inside it. The text starts at the same place",
  ],
  [
    (component) => component === 'accordion',
    'Kept',
    `Inter wraps a question or an answer at another word, and a question leaves room for the chevron, ${decisions([9, 54])}`,
  ],
  [
    (component, { at }) => component === 'collapsible' && at[0]!.startsWith('RTL'),
    'Kept',
    `The trigger has an Arabic name, against an English one, ${decisions([20])}`,
  ],
  [
    (component, { property }) => component === 'collapsible' && property.startsWith('target'),
    'Kept',
    'A press works 4px above and below the small button too, so it is easier to hit',
  ],
  [
    (component, { property }) => ['collapsible', 'popover'].includes(component) && property === 'padding',
    'Kept',
    `Button's padding: a label that wraps has room, and the button is as tall as shadcn's, ${decisions([14])}`,
  ],
  [
    (component, { property }) => component === 'tabs' && property === 'line-height',
    'Kept',
    `The box holds no text of its own, ${decisions([40])}`,
  ],
  [
    (component, { property }) => component === 'tabs' && property === 'focus ring',
    'Kept',
    `The disabled tab takes focus now, as at shadcn. Its focus is an outline, ${decisions([5])}`,
  ],
  [
    (component, { property, viewports, at }) =>
      component === 'tabs' &&
      viewports.join() === 'mobile' &&
      at.some((where) => where.startsWith('Lead')) &&
      property !== 'target beyond box',
    'Kept',
    "The list wraps onto a second line, so every tab stays inside the 260px box. shadcn's list is 305px wide there and sticks out of it",
  ],
  [
    (component) => component === 'tabs',
    'Kept',
    'A press works a few pixels above and below the tab too, so it is easier to hit',
  ],
  [
    (component, { property }) => component === 'toast' && property === 'padding',
    'Kept',
    `Button's padding: a label that wraps has room, and the button is as tall as shadcn's, ${decisions([14])}`,
  ],
  [
    (_, { property, at }) => property === 'padding' && at[0]!.includes('input'),
    'Kept',
    `Input's own. The field is 32px tall on both. ${issue(1477)} owns it`,
  ],
  [
    (_, { property, at }) => property === 'box-shadow' && at[0]!.includes('input'),
    'Kept',
    `The field has the focus, drawn as an outline, ${decisions([5])}`,
  ],
  [
    (_, { property }) => property === 'box-shadow',
    'Kept',
    `The same ring. Its color comes from the text color, ${decisions([8])}`,
  ],
  [
    (component) => component === 'drawer',
    'Kept',
    `shadcn's page draws its Rhea style, with larger parts, ${decisions([38])}`,
  ],
  [
    (component) => component === 'dropdown-menu',
    'Kept',
    `The room its trigger's place on the page leaves, and 2px of border, ${decisions([10])}`,
  ],
  [
    (component, { at }) => component === 'menubar' && at[0]!.startsWith('RTL'),
    'Kept',
    `The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, ${decisions([9])}`,
  ],
  [
    (component, { property, shadcn, remixcn }) =>
      property === 'height' && parseFloat(remixcn) - parseFloat(shadcn) === 2 && component !== 'accordion',
    'Kept',
    `The 1px border on each side, ${decisions([10])}`,
  ],
  [
    (component, { property }) => component === 'pagination' && property === 'line-height',
    'Kept',
    'The hidden label of a link that shows only its icon on a phone. It draws no text',
  ],
  [
    (component, { property }) => component === 'pagination' && property === 'height',
    'Open',
    `The hidden labels move the links' baseline, so the list is 4.92px taller on a phone. Finding 6 of ${page('batches/1478/README.md#what-needs-a-repair', 'this batch')}, which ${issue(1590)} owns`,
  ],
  [
    (component) => component === 'pagination',
    'Kept',
    `The list opens the same way. The focus stays on the control, which names the current option, ${decisions([70])}`,
  ],
]
const dispositionOf = (row: Row) =>
  settlement.get(row.id) ??
  (row.now === 'matches' ? { what: 'Fixed', why: 'Both sites measure the same' } : { what: 'Undecided', why: '' })
const noteOf = (component: string, difference: Difference) =>
  notes.find(([fits]) => fits(component, difference))?.slice(1) ?? ['Undecided', '']

const plural = (number: number, one: string) => `${number} ${one}${number === 1 ? '' : 's'}`
const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
const short = (at: string[]) => cell(at.slice(0, 2).join('; ') + (at.length > 2 ? `; ${at.length - 2} more` : ''))
const nowOf = (row: Row) =>
  row.now === 'matches'
    ? 'The same'
    : cell(
        Object.keys(row.left).slice(0, 2).join('; ') || "Not measured: the part isn't on both pages, or has no element",
      )

function markdown() {
  let lines = [
    "# The family's recorded differences, measured again",
    '',
    `[\`dispositions.ts\`](../../../batches/1478/dispositions.ts) wrote this page from what \`bun run parity:styles\` measured on shadcn's live pages and on main [\`${values.ref}\`](https://github.com/janhesters/remixcn/tree/${values.ref}), at 1280×800 and 390×844 in light and dark. IDs name the rows of [the recorded comparison](../../../style-differences.md). Values read shadcn → RemixCN. [The batch](../../../batches/1478/README.md) sums them up.`,
    '',
    '| Component | Fix rows that match now | Other Fix rows | Keep rows that match now | Keep rows that still differ | Not measured | Differences no row records |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  ]
  for (let component of family) {
    let mine = rows.filter((row) => row.component === component)
    let fixes = mine.filter((row) => row.recommendation === 'fix')
    let keeps = mine.filter((row) => row.recommendation === 'keep')
    let matching = (list: Row[]) => list.filter((row) => row.now === 'matches').length
    let unread = keeps.filter((row) => row.now === 'not measured').length
    lines.push(
      `| [${component}](#${component}) | ${matching(fixes)} | ${fixes.length - matching(fixes)} | ${matching(keeps)} | ${keeps.length - matching(keeps) - unread} | ${unread} | ${fresh.filter((one) => one.component === component).length} |`,
    )
  }
  for (let component of family) {
    let mine = rows.filter((row) => row.component === component)
    let fixes = mine.filter((row) => row.recommendation === 'fix')
    lines.push('', `## ${component}`)
    if (fixes.length)
      lines.push(
        '',
        '| Fix row | What | Where | Recorded | Now | Disposition | Repair |',
        '| --- | --- | --- | --- | --- | --- | --- |',
        ...fixes.map((row) => {
          let { what, why } = dispositionOf(row)
          return `| \`${row.id}\` | ${row.property} | ${short(row.at)} | ${cell(row.was.join(' → '))} | ${nowOf(row)} | **${what}.** ${why} | ${row.repairs.map(issue).join(', ')} |`
        }),
      )
    let groups = Map.groupBy(
      mine.filter((row) => row.recommendation === 'keep'),
      (row) => row.text,
    )
    if (groups.size) {
      lines.push(
        '',
        '| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |',
        '| --- | --- | --- | --- | --- |',
      )
      for (let [text, group] of groups) {
        let ids = (now: (row: Row) => boolean) =>
          group
            .filter(now)
            .map((row) => `\`${row.id.slice(component.length)}\``)
            .join(', ')
        lines.push(
          `| ${cell(text)} | ${decisions(group[0]!.decisions)} | ${ids((row) => !['matches', 'not measured'].includes(row.now))} | ${ids((row) => row.now === 'matches')} | ${ids((row) => row.now === 'not measured')} |`,
        )
      }
    }
    let mineFresh = fresh.filter((one) => one.component === component)
    if (mineFresh.length)
      lines.push(
        '',
        '| No row records | Where | Size | shadcn → RemixCN | Disposition |',
        '| --- | --- | --- | --- | --- |',
        ...mineFresh.map(({ difference }) => {
          let [what, why] = noteOf(component, difference)
          let sizes = difference.viewports.length > 1 ? 'Both' : difference.viewports[0] === 'mobile' ? '390' : '1280'
          let where = `${sizes}${difference.themes.length > 1 ? '' : `, ${difference.themes[0]}`}`
          return `| ${difference.property} | ${short(difference.at)} | ${where} | ${cell(`${difference.shadcn} → ${difference.remixcn}`)} | **${what}.** ${why} |`
        }),
      )
  }
  return `${lines.join('\n')}\n`
}

const count = (of: (row: Row) => string) => {
  let counts: Record<string, number> = {}
  for (let row of rows) counts[of(row)] = (counts[of(row)] ?? 0) + 1
  return counts
}
if (values.out) {
  let line = (one: unknown) => `  ${JSON.stringify(one)}`
  let list = (all: unknown[]) => `[\n${all.map(line).join(',\n')}\n]`
  writeFileSync(
    join(resolve(values.out), 'rows.json'),
    `{"rows": ${list(rows.map((row) => ({ ...row, text: undefined })))},\n"fresh": ${list(fresh)}}\n`,
  )
  writeFileSync(join(resolve(values.out), 'rows.md'), markdown())
}
console.log({ missing, failures })
console.table(count((row) => `${row.recommendation} ${row.now}`))
console.log(`${plural(fresh.length, 'difference')} without a recorded reason`)
let undecided = [
  ...rows
    .filter((row) => row.recommendation === 'fix' && dispositionOf(row).what === 'Undecided')
    .map((row) => `${row.id} ${row.property}: ${nowOf(row)}`),
  ...fresh
    .filter(({ component, difference }) => noteOf(component, difference)[0] === 'Undecided')
    .map(({ component, difference: d }) => `${component} ${d.property} at ${short(d.at)}: ${d.shadcn} → ${d.remixcn}`),
]
if (undecided.length) console.log(`Still undecided:\n${undecided.join('\n')}`)
