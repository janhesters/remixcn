// Says where each row of style-differences.md about the display, layout
// and content family stands now (#1479): what `parity:styles` measured of
// both live sites, beside the recorded difference, and what becomes of it. It
// changes no record. --out writes rows.json and rows.md.
//
// Usage: node docs/component-parity/batches/1479/dispositions.ts --from <folder of parity:styles --out> --ref <commit> [--out <folder>]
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
  options: { from: { type: 'string' }, out: { type: 'string' }, ref: { type: 'string' } },
})
if (!values.from || !values.ref) throw new Error('Name --from and --ref')
const from = resolve(values.from)
const family =
  'alert aspect-ratio attachment avatar badge bubble card carousel chart code-block data-table direction empty item kbd marker message message-scroller progress resizable separator skeleton table trace typography'.split(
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

/** The repairs assigned after the record was written, where they aren't the record's own owner. */
const assigned: [repairs: number[], ids: string][] = [
  [[1534], 'alert-8eed4 alert-22dfd'],
  [[1528], 'attachment-8cb79'],
  [[1535], 'badge-8baae badge-abef6'],
  [
    [1536],
    'card-ee206 card-07082 card-11388 card-f7b09 card-47c52 card-0c128 card-5212a card-e6a7b skeleton-d3e4d skeleton-04c80',
  ],
  [[1491], 'card-b0177 card-8303e card-b5617 card-89867 direction-bd6dd direction-a3b45 direction-ee18d'],
  [[1537], 'code-block-7e36e code-block-bf220 code-block-b810f'],
  [
    [1538],
    'empty-e6de3 empty-06c1e empty-c8a01 empty-9f214 empty-462da empty-329a3 empty-4ac40 empty-de021 empty-ff5a6 empty-f79b6 empty-d60aa',
  ],
  [[1492], 'empty-efe19 empty-eda88 empty-cd8d4 message-scroller-719e6'],
  [
    [1539],
    'message-scroller-31c23 message-scroller-3bdb1 message-scroller-3f574 message-scroller-70968 message-scroller-103af message-scroller-6823b message-scroller-63fb6 message-scroller-ad700 message-scroller-975d0',
  ],
  [[1540], 'progress-097b7 progress-b0b44'],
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
    ['alert-22dfd'],
    'Fixed',
    "The same 2px between the lines. RemixCN's has no gap between columns, and there is one column",
  ],
  [
    ['badge-8baae', 'badge-abef6'],
    'Kept',
    `The badge is 20px tall on both. shadcn's 2px above and below sit inside its fixed height. RemixCN's grows with long text. ${page('badge.md', 'Badge')}`,
  ],
  [
    ['bubble-71ccd', 'bubble-12be7', 'bubble-793bb', 'bubble-aba5e'],
    'Kept',
    `shadcn's page draws its Rhea style, with 2px more above and below, ${decisions([38])}. ${page('bubble.md#nova-comparison', 'Beside Nova')} they match`,
  ],
  [
    'card-ee206 card-07082 card-11388 card-92fe0 card-0c128 card-5212a'.split(' '),
    'Kept',
    `Only the 1px border above and below is left, ${decisions([10])}. ${page('batches/1536/README.md', 'Card')}`,
  ],
  [
    ['card-f7b09', 'card-e6a7b'],
    'Kept',
    `The border adds 2px, and the picture inside it is 2px narrower, so 1.12px shorter, ${decisions([10])}`,
  ],
  [
    ['carousel-6a63e'],
    'Fixed',
    `One slide starts 135px after the last on both: RemixCN's 131px and a gap, against padding inside 135px. ${page('carousel.md', 'Carousel')}`,
  ],
  [
    ['carousel-87ed8', 'carousel-b2df1', 'carousel-e53a4'],
    'Kept',
    `The slide's Card has a 1px border above and below, ${decisions([10])}`,
  ],
  [
    ['carousel-799c9'],
    'Fixed',
    "Pressed, Vertical's button moves 1px down and stays where it is across, on both. shadcn's rule names the -50% that centers it, RemixCN's doesn't need one",
  ],
  [
    ['carousel-180bb', 'carousel-c81f7'],
    'Fixed',
    `The capture finds no such part on shadcn's page. ${page('carousel.md', 'Measured by hand')}: 352px at 1280 and 224px at 390, on both`,
  ],
  [['chart-c626a'], 'Kept', `The header paints nothing at its corners, so nothing shows. ${page('chart.md', 'Chart')}`],
  [
    ['code-block-7e36e'],
    'Fixed',
    `Wrap shows both blocks, and Diff and RTL their copy button and icon. The capture still misses the parts whose names or language differ. ${page('code-block.md#what-changed', 'Code Block')}`,
  ],
  [
    ['code-block-ce723', 'code-block-400d7', 'code-block-29eaa'],
    'Kept',
    `RemixCN's code has other lines, and shadcn's page draws its Rhea style with more room, ${decisions([38])}. ${page('code-block.md#nova-comparison', 'Beside Nova')} with the same words they match`,
  ],
  [
    ['data-table-fa4b9', 'data-table-44b30'],
    'Kept',
    'The rows are 41px apart on both. The browser gives the half pixel of the shared line to another row',
  ],
  [
    ['data-table-d5b67', 'data-table-abe95', 'empty-e6de3'],
    'Kept',
    `Button's padding: a label that wraps has room, and the button is as tall as shadcn's, ${decisions([14])}`,
  ],
  [
    ['data-table-2a134'],
    'Fixed, then kept',
    `The footer, the filter and the checkboxes are there. What's left are parts under another name: the named scroll area, ${decisions([69])}, the sort button on Amount and the menus named after their row, ${decisions([19, 51])}`,
  ],
  [
    ['data-table-19c6e', 'data-table-673c1'],
    'Nothing differs',
    'The capture pairs cells by place. A checkbox cell and a text cell have the same padding as their own counterpart',
  ],
  [
    ['empty-9f214', 'empty-462da', 'empty-329a3'],
    'Kept',
    `The capture reads the first words: shadcn's title, and the initials RemixCN shows for a photo, ${decisions([21])}. Titles and initials match. ${page('empty.md#what-stays-different', 'Empty')}`,
  ],
  [
    ['empty-de021', 'empty-ff5a6', 'empty-f79b6'],
    'Fixed',
    `At least as large to press as shadcn's. ${page('empty.md#nova-comparison', 'Empty')}`,
  ],
  [
    'item-6049f item-1edb0 item-e4bf8 item-8bb21 item-476ea item-5378f item-cc339 item-7e212 item-9131d item-40d8b item-bcbf9'.split(
      ' ',
    ),
    'Kept',
    `The text wraps in Inter at another word, ${decisions([9])}, and Header's shows whole, where shadcn's cuts it, ${decisions([88])}. The padding, gaps and line heights match. ${page('item.md', 'Item')}`,
  ],
  [['item-2a82d'], 'Fixed', 'The button is 28px tall on both and answers from its top edge to its bottom edge'],
  [
    ['message-scroller-3bdb1', 'message-scroller-3f574', 'message-scroller-103af'],
    'Kept',
    `Reset stays a Tab stop while it's off, so its tooltip can be read, ${decisions([85])}. ${page('message-scroller.md', 'Message Scroller')}`,
  ],
  [
    ['message-scroller-70968'],
    'Kept',
    `The transcript rests at its end, so its end button is off. ${page('message-scroller.md', 'Message Scroller')}`,
  ],
  [
    ['message-scroller-6823b'],
    'Kept',
    `The thread opens at the last question, with more below it, so its end button is on, ${decisions([57])}`,
  ],
  [['message-scroller-ad700'], 'Kept', "Tab reaches the outline's questions. At shadcn it leaves them"],
  [
    ['message-scroller-16f0e'],
    'Fixed',
    `The capture reads the track. A press works on a larger area than shadcn's. ${page('slider.md', 'Slider')}`,
  ],
  [
    ['progress-097b7', 'progress-b0b44'],
    'Kept',
    `One named slider, against two without a name on top of each other. The keys do the same. ${page('progress.md', 'Progress')}`,
  ],
  [
    ['resizable-fe3c4', 'resizable-fec69', 'resizable-bd69f', 'resizable-7fd19', 'resizable-cae24'],
    'Kept',
    `The same 1px line in both themes, drawn as a border so that forced colors keep it, ${decisions([10])}`,
  ],
  [
    ['separator-89ec3', 'separator-109b8', 'separator-2bf1a', 'separator-eaf11'],
    'Kept',
    `The same 1px line in both themes, drawn as a border so that forced colors keep it, ${decisions([10])}`,
  ],
  [
    ['skeleton-d3e4d', 'skeleton-04c80'],
    'Kept',
    `The Card around it has a 1px border, so the picture's shape is 2px narrower and 1.12px shorter, ${decisions([10])}`,
  ],
  [
    ['trace-78a1d'],
    'Kept',
    `The chevron is there, drawn in the trigger's \`::after\`, which the capture can't read. ${page('trace.md', 'Trace')}`,
  ],
  [['trace-7d16b'], 'Kept', `Nova's small button, against Rhea's, ${decisions([38])}. ${page('trace.md', 'Trace')}`],
  [
    ['trace-99c79'],
    'Kept',
    `Both frames are 260px wide now. shadcn cuts the commit's lines there, and RemixCN wraps them, ${decisions([88])}`,
  ],
  [
    'typography-9f3c6 typography-101d0 typography-61854 typography-e5220 typography-89f75 typography-97649'.split(' '),
    'Kept',
    `shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. ${page('batches/1510/README.md', 'Batch 1510')}`,
  ],
  [
    'typography-57f3e typography-da06d typography-2a1ba typography-6f61e typography-d17a8 typography-d2372 typography-1422c typography-d8446 typography-1131c'.split(
      ' ',
    ),
    'Nothing differs',
    `The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. ${page('batches/1510/README.md', 'Batch 1510')}`,
  ],
  [
    ['typography-f1fd7', 'typography-55266'],
    'Kept',
    `The docs draw text at 18.9px on a phone, as shadcn's docs do, and shadcn's Typography view stands outside its docs. ${page('batches/1510/README.md', 'Batch 1510')}`,
  ],
]
const settlement = new Map(settled.flatMap(([ids, what, why]) => ids.map((id) => [id, { what, why }] as const)))

const only =
  (component: string, places: RegExp, properties?: RegExp) =>
  (name: string, { at, property }: Difference) =>
    name === component && at.every((where) => places.test(where)) && (!properties || properties.test(property))

/** Why a difference has no recorded reason yet. The first rule that fits names it. */
const notes: [fits: (component: string, difference: Difference) => boolean, disposition: string, why: string][] = [
  [(_, { property }) => property === 'focus ring', 'Kept', `The focus is an outline, ${decisions([5])}`],
  [
    (_, { property, at }) => property === 'box-shadow' && at[0]!.includes('input'),
    'Kept',
    `The field has the focus, drawn as an outline, ${decisions([5])}`,
  ],
  [
    (_, { property, at }) => property === 'padding' && at[0]!.includes('input'),
    'Kept',
    `Input's own. The field is 32px tall on both, and its text starts at the same place. ${issue(1491)}`,
  ],
  [
    (component, { property }) => ['card', 'data-table', 'empty', 'item'].includes(component) && property === 'padding',
    'Kept',
    `Button's padding: a label that wraps has room, and the button is as tall as shadcn's, ${decisions([14])}`,
  ],
  [
    (component, { property }) => ['card', 'skeleton'].includes(component) && property === 'height',
    'Kept',
    `Card's 1px border above and below, ${decisions([10])}`,
  ],
  [
    (component, { property }) => component === 'attachment' && property === 'cursor',
    'Kept',
    `The picture opens in a dialog, so its trigger is a button. shadcn's is a link, ${decisions([87])}`,
  ],
  [
    (component) => component === 'attachment',
    'Kept',
    `A long name shows whole on a second line, where shadcn cuts it, ${decisions([88])}`,
  ],
  [
    (component, { property }) => component === 'bubble' && ['outline', 'padding'].includes(property),
    'Kept',
    'It shows only in forced colors, where the bubble and its reactions keep an edge',
  ],
  [
    (component) => ['bubble', 'message'].includes(component),
    'Kept',
    `shadcn's page draws its Rhea style, with 2px more above and below each bubble, ${decisions([38])}. A line may wrap at another word in Inter, ${decisions([9])}`,
  ],
  [
    only('carousel', /Orientation · (item|card)/),
    'Kept',
    `The slides are 135px apart on both, and the Card has a 1px border, ${decisions([10])}`,
  ],
  [
    only('carousel', /Orientation · control/),
    'Nothing differs',
    "Both buttons are 28px and answer from edge to edge. The capture can't press shadcn's Previous, which is off, and reads its Next 2px too tall",
  ],
  [only('carousel', /Plugins · control: Start/), 'Kept', `Autoplay can be stopped and started, ${decisions([105])}`],
  [
    only('carousel', /Plugins/),
    'Kept',
    `With reduced motion RemixCN's slides wait at the first one, and Previous stays focusable while it's off, ${decisions([105])}. shadcn's move on by themselves`,
  ],
  [
    (component) => component === 'chart',
    'Kept',
    `The label's color is the theme's quieter text, and its font Inter, ${decisions([8, 9])}. Other labels were read before`,
  ],
  [
    only('code-block', /Diff/, /padding|border-radius|hover/),
    'Kept',
    `Diff's copy button shows now. It's Nova's icon button, against Rhea's, ${decisions([14, 38])}`,
  ],
  [
    (component, { property }) => component === 'code-block' && property === 'tap',
    'Nothing differs',
    "The two pages name the row's commands differently, so the capture pressed other rows. A press opens and closes a row on both",
  ],
  [
    (component, { property }) => component === 'code-block' && property.startsWith('target'),
    'Kept',
    'A press works on at least the same area, so it is as easy to hit',
  ],
  [
    (component, { property }) => component === 'code-block' && property === 'height',
    'Kept',
    `Rhea's room around the code, ${decisions([38])}, and other words in the block: RemixCN's examples show Remix code, ${decisions([21])}. ${page('code-block.md#nova-comparison', 'With the same words')} it's as tall as Nova's`,
  ],
  [
    (component) => component === 'code-block',
    'Kept',
    `shadcn's page draws its Rhea style, ${decisions([38])}. ${page('code-block.md#nova-comparison', 'Beside Nova')} they match`,
  ],
  [
    (component, { property }) => component === 'data-table' && property.startsWith('target'),
    'Nothing differs',
    `The capture finds no area to press on shadcn's page, where both buttons are off. They're 28px tall on both, ${decisions([51])}`,
  ],
  [
    (component) => component === 'empty',
    'Kept',
    `A press works on a larger area than shadcn's. ${page('empty.md#nova-comparison', 'Empty')}`,
  ],
  [
    (component) => component === 'item',
    'Kept',
    `The text wraps in Inter at another word, ${decisions([9])}, and Header's shows whole, where shadcn's cuts it, ${decisions([88])}`,
  ],
  [
    only('message-scroller', /control: last-anchor/, /^(click|tap)$/),
    'Kept',
    "The same presses work on both. The tab is already the selected one and keeps the focus on both. shadcn's draws its transcript again, so the capture reads a change there",
  ],
  [
    only('message-scroller', /./, /^(click|edge click|keys|Space|tap)$/),
    'Kept',
    `The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, ${decisions([85])}`,
  ],
  [
    only('message-scroller', /./, /^(hover|pressed)$/),
    'Kept',
    `Rhea's colors for the same buttons, ${decisions([38])}, or a button the scrolled transcript covered or uncovered as the capture reached it`,
  ],
  [only('message-scroller', /./, /^target/), 'Kept', 'A press works on a larger area, so the tabs are easier to hit'],
  [
    (component) => component === 'message-scroller',
    'Kept',
    `Rhea's corners and composer, ${decisions([38])}, change what is left for the transcript. The card is as tall on both`,
  ],
  [
    (component, { property }) => component === 'table' && property === 'label',
    'Kept',
    `Each menu is named after its row, ${decisions([19])}`,
  ],
  [
    (component) => component === 'table',
    'Nothing differs',
    "The capture didn't reach shadcn's button. Its first two match",
  ],
  [
    only('trace', /panel/, /height/),
    'Kept',
    `The panel holds a code block with Nova's room, against Rhea's, ${decisions([38])}, and its lines wrap, where shadcn cuts them, ${decisions([88])}`,
  ],
  [(component) => component === 'trace', 'Kept', `A long line wraps, where shadcn cuts it, ${decisions([88])}`],
  [
    (component) => component === 'typography',
    'Kept',
    `The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. ${page('batches/1510/README.md', 'Batch 1510')}`,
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
    `[\`dispositions.ts\`](../../../batches/1479/dispositions.ts) wrote this page from what \`bun run parity:styles\` measured on shadcn's live pages and on main [\`${values.ref}\`](https://github.com/janhesters/remixcn/tree/${values.ref}), at 1280×800 and 390×844 in light and dark. IDs name the rows of [the recorded comparison](../../../style-differences.md). Values read shadcn → RemixCN. [The batch](../../../batches/1479/README.md) sums them up.`,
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
if (missing.length || failures.length)
  throw new Error(
    `Measure these again first: ${[...missing.map((name) => `${name} is missing`), ...failures].join('; ')}`,
  )
if (values.out) {
  let line = (one: unknown) => `  ${JSON.stringify(one)}`
  let list = (all: unknown[]) => `[\n${all.map(line).join(',\n')}\n]`
  writeFileSync(
    join(resolve(values.out), 'rows.json'),
    `{"rows": ${list(rows.map((row) => ({ ...row, text: undefined })))},\n"fresh": ${list(fresh)}}\n`,
  )
  writeFileSync(join(resolve(values.out), 'rows.md'), markdown())
}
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
